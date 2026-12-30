namespace GuardPulse.Watchdog;

using System.Diagnostics;
using System.IO.Pipes;
using System.Runtime.InteropServices;
using System.Security.Principal;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using GuardPulse.Agent.Core;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

[JsonSourceGenerationOptions(PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase)]
[JsonSerializable(typeof(WatchdogPingMessage))]
[JsonSerializable(typeof(WatchdogPongMessage))]
[JsonSerializable(typeof(WatchdogEventRecord))]
internal partial class WatchdogJsonContext : JsonSerializerContext
{
}

internal sealed record WatchdogPingMessage(string T);
internal sealed record WatchdogPongMessage(string T, bool Ok, int Pid, long UptimeMs, string? Version = null);
internal sealed record WatchdogEventRecord(string Type, string Message, long TimestampMs);

public sealed class WatchdogWorker(ILogger<WatchdogWorker> logger) : BackgroundService
{
    private const string TargetServiceName = "GuardPulseDeviceService";
    private const string WatchdogPipeName = "guardpulse-watchdog";
    private static readonly TimeSpan CheckInterval = TimeSpan.FromSeconds(2);
    private static readonly TimeSpan PipeTimeout = TimeSpan.FromSeconds(2);

    private readonly string _stateDir = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData),
        "GuardPulse", "Laptop");

    private const long MaxEventsBytes = 512 * 1024;
    private int _consecutiveUnhealthy;
    private long _lastRestartAttemptMs;
    private long _lastRollbackAttemptMs;

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        logger.LogInformation("GuardPulseWatchdogService started (target={TargetService})", TargetServiceName);

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                var (pipeHealthy, serviceVersion) = await PingServicePipeAsync(stoppingToken).ConfigureAwait(false);
                var scmRunning = IsServiceRunning(TargetServiceName);

                if (pipeHealthy && scmRunning)
                {
                    _consecutiveUnhealthy = 0;
                    HandleRollbackHealthPass(serviceVersion);
                }
                else
                {
                    _consecutiveUnhealthy++;
                    logger.LogWarning(
                        "Target service unhealthy (scmRunning={ScmRunning}, pipeHealthy={PipeHealthy}, streak={Streak})",
                        scmRunning, pipeHealthy, _consecutiveUnhealthy);

                    HandleRollbackCheck();

                    if (!scmRunning || _consecutiveUnhealthy >= 3)
                    {
                        TryRestartService();
                    }
                }
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                logger.LogWarning(ex, "Watchdog cycle error");
            }

            try
            {
                await Task.Delay(CheckInterval, stoppingToken).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                break;
            }
        }
    }

    private async Task<(bool Healthy, string? Version)> PingServicePipeAsync(CancellationToken ct)
    {
        try
        {
            using var pipe = new NamedPipeClientStream(".", WatchdogPipeName, PipeDirection.InOut, PipeOptions.Asynchronous);
            using var timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(ct);
            timeoutCts.CancelAfter(PipeTimeout);
            await pipe.ConnectAsync(timeoutCts.Token).ConfigureAwait(false);

            if (!VerifyPipeServerIsTrustedService(pipe, out var serverPid))
            {
                logger.LogWarning("Watchdog rejected untrusted server on pipe {Pipe} (pid={Pid})", WatchdogPipeName, serverPid);
                return (false, null);
            }

            using var writer = new StreamWriter(pipe, new UTF8Encoding(false), bufferSize: 256, leaveOpen: true) { AutoFlush = true };
            using var reader = new StreamReader(pipe, Encoding.UTF8, detectEncodingFromByteOrderMarks: false, bufferSize: 512, leaveOpen: true);

            var ping = JsonSerializer.Serialize(new WatchdogPingMessage("ping"), WatchdogJsonContext.Default.WatchdogPingMessage);
            await writer.WriteLineAsync(ping.AsMemory(), timeoutCts.Token).ConfigureAwait(false);

            var replyLine = await reader.ReadLineAsync(timeoutCts.Token).ConfigureAwait(false);
            if (string.IsNullOrWhiteSpace(replyLine))
            {
                return (false, null);
            }

            var pong = JsonSerializer.Deserialize(replyLine, WatchdogJsonContext.Default.WatchdogPongMessage);
            if (pong is not { Ok: true })
            {
                return (false, null);
            }

            var version = !string.IsNullOrWhiteSpace(pong.Version) ? pong.Version : TryReadProcessVersion(pong.Pid);
            return (true, version);
        }
        catch (Exception ex)
        {
            logger.LogDebug("Watchdog pipe ping failed: {Message}", ex.Message);
            return (false, null);
        }
    }

    private void HandleRollbackHealthPass(string? serviceVersion)
    {
        var meta = UpdateChecker.ReadRollbackMetadata(_stateDir);
        if (meta is null || meta.HealthCheckPassed)
        {
            return;
        }

        if (!string.IsNullOrWhiteSpace(meta.TargetVersion) &&
            !VersionMatchesTarget(serviceVersion, meta.TargetVersion))
        {
            logger.LogDebug(
                "Skipping rollback clear: responding service version {ActualVersion} does not yet match target {TargetVersion}",
                serviceVersion ?? "unknown", meta.TargetVersion);
            return;
        }

        // Service answered healthy on the mutual watchdog pipe with target version; clear rollback window.
        UpdateChecker.ClearRollbackMetadata(_stateDir);
        logger.LogInformation("OTA health check passed for version {TargetVersion}; cleared rollback metadata",
            meta.TargetVersion);
    }

    private static string? TryReadProcessVersion(int pid)
    {
        if (pid <= 0)
        {
            return null;
        }

        try
        {
            using var proc = Process.GetProcessById(pid);
            var exePath = proc.MainModule?.FileName;
            if (string.IsNullOrWhiteSpace(exePath) || !File.Exists(exePath))
            {
                return null;
            }

            var info = FileVersionInfo.GetVersionInfo(exePath);
            return !string.IsNullOrWhiteSpace(info.FileVersion) ? info.FileVersion : info.ProductVersion;
        }
        catch
        {
            return null;
        }
    }

    private static bool VersionMatchesTarget(string? actualVersion, string targetVersion)
    {
        if (string.IsNullOrWhiteSpace(actualVersion))
        {
            return false;
        }

        return string.Equals(NormalizeVersion(actualVersion), NormalizeVersion(targetVersion), StringComparison.OrdinalIgnoreCase);
    }

    private static string NormalizeVersion(string raw)
    {
        var trimmed = raw.Trim().TrimStart('v', 'V');
        var plusIdx = trimmed.IndexOf('+');
        if (plusIdx >= 0) trimmed = trimmed[..plusIdx];
        var dashIdx = trimmed.IndexOf('-');
        if (dashIdx >= 0) trimmed = trimmed[..dashIdx];
        if (Version.TryParse(trimmed, out var parsed))
        {
            return $"{parsed.Major}.{parsed.Minor}.{(parsed.Build >= 0 ? parsed.Build : 0)}";
        }

        return trimmed;
    }

    private void HandleRollbackCheck()
    {
        var meta = UpdateChecker.ReadRollbackMetadata(_stateDir);
        if (meta is null || meta.HealthCheckPassed)
        {
            return;
        }

        var nowMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        if (meta.HealthCheckDeadlineMs <= 0 || nowMs < meta.HealthCheckDeadlineMs)
        {
            return;
        }

        if (nowMs - _lastRollbackAttemptMs < 60_000)
        {
            return;
        }

        _lastRollbackAttemptMs = nowMs;
        logger.LogError(
            "OTA health check expired for {TargetVersion} (deadline {DeadlineMs}); triggering rollback to {PreviousVersion}",
            meta.TargetVersion, meta.HealthCheckDeadlineMs, meta.PreviousVersion);
        AppendEvent("otaRollback", $"Rolling back from {meta.TargetVersion} to {meta.PreviousVersion} after 60s health-check timeout.");

        if (!string.IsNullOrWhiteSpace(meta.PreviousInstallerPath) && File.Exists(meta.PreviousInstallerPath))
        {
            try
            {
                using var proc = Process.Start(new ProcessStartInfo
                {
                    FileName = meta.PreviousInstallerPath,
                    Arguments = UpdateChecker.SilentInstallerArgs,
                    UseShellExecute = false,
                    CreateNoWindow = true,
                });
                if (proc is not null && proc.WaitForExit(120_000) && proc.ExitCode == 0)
                {
                    UpdateChecker.ClearRollbackMetadata(_stateDir);
                    logger.LogInformation("Rollback installer exited 0; cleared rollback metadata for {TargetVersion}",
                        meta.TargetVersion);
                }
                else
                {
                    logger.LogError(
                        "Rollback installer did not confirm success (exitCode={ExitCode}); retaining rollback metadata",
                        proc is { HasExited: true } ? proc.ExitCode : -1);
                }
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Rollback installer launch failed; retaining rollback metadata");
            }
        }
        else
        {
            logger.LogError(
                "Rollback installer path missing or not found ({Path}); retaining rollback metadata",
                meta.PreviousInstallerPath ?? "<null>");
        }
    }

    private static bool IsServiceRunning(string serviceName)
    {
        var output = RunSc($"query \"{serviceName}\"");
        return output.Contains("RUNNING", StringComparison.OrdinalIgnoreCase)
            || output.Contains("START_PENDING", StringComparison.OrdinalIgnoreCase);
    }

    private void TryRestartService()
    {
        var now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        if (now - _lastRestartAttemptMs < 5_000)
        {
            return;
        }

        _lastRestartAttemptMs = now;
        _ = RunSc($"config \"{TargetServiceName}\" start= auto");
        _ = RunSc($"start \"{TargetServiceName}\"");
        AppendEvent("serviceRestartedByWatchdog", $"Restarted {TargetServiceName} after unhealthy check.");
    }

    private static string RunSc(string arguments)
    {
        try
        {
            var scPath = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System), "sc.exe");
            using var proc = Process.Start(new ProcessStartInfo
            {
                FileName = scPath,
                Arguments = arguments,
                CreateNoWindow = true,
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
            });
            if (proc is null) return "";
            var output = proc.StandardOutput.ReadToEnd();
            _ = proc.StandardError.ReadToEnd();
            if (!proc.WaitForExit(5_000))
            {
                try { proc.Kill(entireProcessTree: true); } catch { }
            }

            return output;
        }
        catch
        {
            return "";
        }
    }

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool GetNamedPipeServerProcessId(SafeHandle pipe, out uint serverProcessId);

    private static bool VerifyPipeServerIsTrustedService(NamedPipeClientStream pipe, out int serverPid)
    {
        serverPid = 0;
        if (!OperatingSystem.IsWindows())
        {
            return true;
        }

        try
        {
            if (!GetNamedPipeServerProcessId(pipe.SafePipeHandle, out var pid) || pid == 0)
            {
                return false;
            }

            serverPid = (int)pid;
            using var proc = Process.GetProcessById(serverPid);
            var exePath = proc.MainModule?.FileName;
            var expectedPath = Path.Combine(AppContext.BaseDirectory, "GuardPulse.Agent.Service.exe");
            if (string.IsNullOrWhiteSpace(exePath)
                || !string.Equals(Path.GetFullPath(exePath), Path.GetFullPath(expectedPath), StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }

            using var tokenHandle = OpenProcessTokenHandle(proc.Handle);
            if (tokenHandle is null)
            {
                return false;
            }

            using var serverIdentity = new WindowsIdentity(tokenHandle.DangerousGetHandle());
            return serverIdentity.User?.IsWellKnown(WellKnownSidType.LocalSystemSid) == true;
        }
        catch
        {
            return false;
        }
    }

    private const uint TokenQuery = 0x0008;

    [DllImport("advapi32.dll", SetLastError = true)]
    private static extern bool OpenProcessToken(IntPtr processHandle, uint desiredAccess, out Microsoft.Win32.SafeHandles.SafeAccessTokenHandle tokenHandle);

    private static Microsoft.Win32.SafeHandles.SafeAccessTokenHandle? OpenProcessTokenHandle(IntPtr processHandle)
    {
        return OpenProcessToken(processHandle, TokenQuery, out var handle) ? handle : null;
    }

    private void AppendEvent(string type, string message)
    {
        try
        {
            Directory.CreateDirectory(_stateDir);
            var eventsPath = Path.Combine(_stateDir, "sentinel-events.jsonl");
            RotateEventsIfNeeded(eventsPath);
            var record = new WatchdogEventRecord(type, message, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
            var line = JsonSerializer.Serialize(record, WatchdogJsonContext.Default.WatchdogEventRecord) + "\n";
            File.AppendAllText(eventsPath, line);
        }
        catch
        {
            // best-effort event logging
        }
    }

    private static void RotateEventsIfNeeded(string eventsPath)
    {
        try
        {
            var info = new FileInfo(eventsPath);
            if (!info.Exists || info.Length <= MaxEventsBytes)
            {
                return;
            }

            var keepBytes = (int)Math.Min(info.Length, MaxEventsBytes / 2);
            using var fs = new FileStream(eventsPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
            fs.Seek(-keepBytes, SeekOrigin.End);
            var buf = new byte[keepBytes];
            var read = fs.Read(buf, 0, keepBytes);
            fs.Close();

            var start = 0;
            for (var i = 0; i < read; i++)
            {
                if (buf[i] == (byte)'\n')
                {
                    start = i + 1;
                    break;
                }
            }

            if (start < read)
            {
                File.WriteAllBytes(eventsPath, buf[start..read]);
            }
            else
            {
                File.WriteAllText(eventsPath, string.Empty);
            }
        }
        catch
        {
            // best-effort rotation
        }
    }
}
