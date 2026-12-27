namespace GuardPulse.Watchdog;

using System.Diagnostics;
using System.IO.Pipes;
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
internal sealed record WatchdogPongMessage(string T, bool Ok, int Pid, long UptimeMs);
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

    private int _consecutiveUnhealthy;
    private long _lastRestartAttemptMs;

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        logger.LogInformation("GuardPulseWatchdogService started (target={TargetService})", TargetServiceName);

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                var pipeHealthy = await PingServicePipeAsync(stoppingToken).ConfigureAwait(false);
                var scmRunning = IsServiceRunning(TargetServiceName);

                if (pipeHealthy && scmRunning)
                {
                    _consecutiveUnhealthy = 0;
                    HandleRollbackHealthPass();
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

    private async Task<bool> PingServicePipeAsync(CancellationToken ct)
    {
        try
        {
            using var pipe = new NamedPipeClientStream(".", WatchdogPipeName, PipeDirection.InOut, PipeOptions.Asynchronous);
            using var timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(ct);
            timeoutCts.CancelAfter(PipeTimeout);
            await pipe.ConnectAsync(timeoutCts.Token).ConfigureAwait(false);

            using var writer = new StreamWriter(pipe, new UTF8Encoding(false), bufferSize: 256, leaveOpen: true) { AutoFlush = true };
            using var reader = new StreamReader(pipe, Encoding.UTF8, detectEncodingFromByteOrderMarks: false, bufferSize: 512, leaveOpen: true);

            var ping = JsonSerializer.Serialize(new WatchdogPingMessage("ping"), WatchdogJsonContext.Default.WatchdogPingMessage);
            await writer.WriteLineAsync(ping.AsMemory(), timeoutCts.Token).ConfigureAwait(false);

            var replyLine = await reader.ReadLineAsync(timeoutCts.Token).ConfigureAwait(false);
            if (string.IsNullOrWhiteSpace(replyLine))
            {
                return false;
            }

            var pong = JsonSerializer.Deserialize(replyLine, WatchdogJsonContext.Default.WatchdogPongMessage);
            return pong is { Ok: true };
        }
        catch
        {
            return false;
        }
    }

    private void HandleRollbackHealthPass()
    {
        var meta = UpdateChecker.ReadRollbackMetadata(_stateDir);
        if (meta is null || meta.HealthCheckPassed)
        {
            return;
        }

        // Service answered healthy on the mutual watchdog pipe; clear rollback window.
        UpdateChecker.ClearRollbackMetadata(_stateDir);
        logger.LogInformation("OTA health check passed for version {TargetVersion}; cleared rollback metadata",
            meta.TargetVersion);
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

        logger.LogError(
            "OTA health check expired for {TargetVersion} (deadline {DeadlineMs}); triggering rollback to {PreviousVersion}",
            meta.TargetVersion, meta.HealthCheckDeadlineMs, meta.PreviousVersion);
        AppendEvent("otaRollback", $"Rolling back from {meta.TargetVersion} to {meta.PreviousVersion} after 60s health-check timeout.");

        if (!string.IsNullOrWhiteSpace(meta.PreviousInstallerPath) && File.Exists(meta.PreviousInstallerPath))
        {
            try
            {
                Process.Start(new ProcessStartInfo
                {
                    FileName = meta.PreviousInstallerPath,
                    Arguments = UpdateChecker.SilentInstallerArgs,
                    UseShellExecute = false,
                    CreateNoWindow = true,
                });
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Rollback installer launch failed");
            }
        }

        UpdateChecker.ClearRollbackMetadata(_stateDir);
    }

    private static bool IsServiceRunning(string serviceName)
    {
        var output = RunSc($"query \"{serviceName}\"");
        return output.Contains("RUNNING", StringComparison.OrdinalIgnoreCase);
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

    private void AppendEvent(string type, string message)
    {
        try
        {
            Directory.CreateDirectory(_stateDir);
            var record = new WatchdogEventRecord(type, message, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
            var line = JsonSerializer.Serialize(record, WatchdogJsonContext.Default.WatchdogEventRecord) + "\n";
            File.AppendAllText(Path.Combine(_stateDir, "sentinel-events.jsonl"), line);
        }
        catch
        {
            // best-effort event logging
        }
    }
}
