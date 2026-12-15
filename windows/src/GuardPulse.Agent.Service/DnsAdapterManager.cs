namespace GuardPulse.Agent.Service;

using System.Diagnostics;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Runtime.Versioning;
using System.Text.Json;
using GuardPulse.Agent.Core;
using Microsoft.Extensions.Logging;

/// <summary>
/// Backs up active IPv4 adapter DNS settings to <c>dns-backup.json</c> before switching them
/// to <c>127.0.0.1</c> for <see cref="LocalDnsProxy"/>, manages the
/// <c>GuardPulse_Block_ExternalDns</c> firewall rule, and safely restores original DNS settings.
/// </summary>
[SupportedOSPlatform("windows")]
internal sealed class DnsAdapterManager
{
    public const string FirewallRuleName = "GuardPulse_Block_ExternalDns";
    private const string BackupFileName = "dns-backup.json";

    private static readonly JsonSerializerOptions JsonOpts = new()
    {
        WriteIndented = true,
    };

    private readonly string _backupPath;
    private readonly ILogger _logger;
    private readonly SemaphoreSlim _gate = new(1, 1);

    public DnsAdapterManager(string stateDir, ILogger logger)
    {
        _backupPath = Path.Combine(stateDir, BackupFileName);
        _logger = logger;
    }

    /// <summary>
    /// Saves active IPv4 adapter DNS configuration to <c>dns-backup.json</c> (if not already backed up),
    /// points active adapters to <c>127.0.0.1</c>, and applies the outbound port-53 firewall rule
    /// exempting <paramref name="serviceExePath"/>. Never throws.
    /// </summary>
    public async Task<bool> ApplyLoopbackDnsAsync(string? serviceExePath = null, CancellationToken ct = default)
    {
        await _gate.WaitAsync(ct).ConfigureAwait(false);
        try
        {
            var adapters = GetActiveIpv4Adapters();
            if (adapters.Count == 0)
            {
                return false;
            }

            if (!File.Exists(_backupPath))
            {
                var backups = new List<AdapterDnsBackup>(adapters.Count);
                foreach (var name in adapters)
                {
                    var backup = await ReadAdapterDnsAsync(name, ct).ConfigureAwait(false);
                    if (backup is not null)
                    {
                        backups.Add(backup);
                    }
                }

                if (backups.Count > 0)
                {
                    AtomicFile.WriteAllText(_backupPath, JsonSerializer.Serialize(backups, JsonOpts));
                }
            }

            foreach (var name in adapters)
            {
                await RunNetshAsync($"interface ipv4 set dnsservers name=\"{name}\" static 127.0.0.1 primary", ct)
                    .ConfigureAwait(false);
            }

            await ApplyFirewallRuleAsync(serviceExePath, ct).ConfigureAwait(false);
            return true;
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger.LogWarning(ex, "Failed to apply loopback DNS configuration");
            return false;
        }
        finally
        {
            _gate.Release();
        }
    }

    /// <summary>
    /// Restores original static or DHCP DNS settings from <c>dns-backup.json</c> and removes the
    /// <c>GuardPulse_Block_ExternalDns</c> firewall rule. Always safe and non-throwing.
    /// </summary>
    public async Task RestoreAsync(CancellationToken ct = default)
    {
        try
        {
            await _gate.WaitAsync(ct).ConfigureAwait(false);
        }
        catch
        {
            return;
        }

        try
        {
            await RunNetshAsync($"advfirewall firewall delete rule name=\"{FirewallRuleName}\"", ct)
                .ConfigureAwait(false);

            if (!File.Exists(_backupPath))
            {
                return;
            }

            List<AdapterDnsBackup>? backups = null;
            try
            {
                var json = File.ReadAllText(_backupPath);
                backups = JsonSerializer.Deserialize<List<AdapterDnsBackup>>(json);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Could not parse {BackupPath}; skipping adapter restore", _backupPath);
            }

            if (backups is { Count: > 0 })
            {
                foreach (var entry in backups)
                {
                    if (string.IsNullOrWhiteSpace(entry.Name))
                    {
                        continue;
                    }

                    if (entry.IsDhcp || entry.Servers is not { Count: > 0 })
                    {
                        await RunNetshAsync($"interface ipv4 set dnsservers name=\"{entry.Name}\" dhcp", ct)
                            .ConfigureAwait(false);
                    }
                    else
                    {
                        await RunNetshAsync(
                            $"interface ipv4 set dnsservers name=\"{entry.Name}\" static {entry.Servers[0]} primary",
                            ct).ConfigureAwait(false);

                        for (var i = 1; i < entry.Servers.Count; i++)
                        {
                            await RunNetshAsync(
                                $"interface ipv4 add dnsservers name=\"{entry.Name}\" {entry.Servers[i]} index={i + 1}",
                                ct).ConfigureAwait(false);
                        }
                    }
                }
            }

            try
            {
                File.Delete(_backupPath);
            }
            catch
            {
                // best-effort cleanup
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "DNS adapter restore failed");
        }
        finally
        {
            _gate.Release();
        }
    }

    private async Task ApplyFirewallRuleAsync(string? serviceExePath, CancellationToken ct)
    {
        await RunNetshAsync($"advfirewall firewall delete rule name=\"{FirewallRuleName}\"", ct)
            .ConfigureAwait(false);

        if (!string.IsNullOrWhiteSpace(serviceExePath) && File.Exists(serviceExePath))
        {
            await RunNetshAsync(
                $"advfirewall firewall add rule name=\"{FirewallRuleName}\" dir=out action=allow program=\"{serviceExePath}\" protocol=UDP remoteport=53",
                ct).ConfigureAwait(false);
            await RunNetshAsync(
                $"advfirewall firewall add rule name=\"{FirewallRuleName}\" dir=out action=allow program=\"{serviceExePath}\" protocol=TCP remoteport=53",
                ct).ConfigureAwait(false);
        }

        await RunNetshAsync(
            $"advfirewall firewall add rule name=\"{FirewallRuleName}\" dir=out action=block protocol=UDP remoteport=53",
            ct).ConfigureAwait(false);
        await RunNetshAsync(
            $"advfirewall firewall add rule name=\"{FirewallRuleName}\" dir=out action=block protocol=TCP remoteport=53",
            ct).ConfigureAwait(false);
    }

    private static List<string> GetActiveIpv4Adapters()
    {
        var names = new List<string>();
        try
        {
            foreach (var nic in NetworkInterface.GetAllNetworkInterfaces())
            {
                if (nic.OperationalStatus != OperationalStatus.Up) continue;
                if (nic.NetworkInterfaceType is NetworkInterfaceType.Loopback or NetworkInterfaceType.Tunnel) continue;
                if (!nic.Supports(NetworkInterfaceComponent.IPv4)) continue;
                if (!string.IsNullOrWhiteSpace(nic.Name))
                {
                    names.Add(nic.Name);
                }
            }
        }
        catch
        {
            // non-fatal
        }

        return names;
    }

    private async Task<AdapterDnsBackup?> ReadAdapterDnsAsync(string adapterName, CancellationToken ct)
    {
        var (exitCode, output) = await RunNetshCaptureAsync(
            $"interface ipv4 show dnsservers name=\"{adapterName}\"", ct).ConfigureAwait(false);
        if (exitCode != 0 && string.IsNullOrWhiteSpace(output))
        {
            return null;
        }

        var isDhcp = output.Contains("DHCP", StringComparison.OrdinalIgnoreCase);
        var servers = new List<string>();
        if (!isDhcp)
        {
            foreach (var token in output.Split([' ', '\r', '\n', '\t'], StringSplitOptions.RemoveEmptyEntries))
            {
                if (IPAddress.TryParse(token, out var ip) && ip.AddressFamily == AddressFamily.InterNetwork)
                {
                    var s = ip.ToString();
                    if (!string.Equals(s, "127.0.0.1", StringComparison.Ordinal) && !servers.Contains(s))
                    {
                        servers.Add(s);
                    }
                }
            }
        }

        return new AdapterDnsBackup(adapterName, isDhcp, servers);
    }

    private async Task RunNetshAsync(string arguments, CancellationToken ct)
    {
        _ = await RunNetshCaptureAsync(arguments, ct).ConfigureAwait(false);
    }

    private async Task<(int ExitCode, string StdOut)> RunNetshCaptureAsync(string arguments, CancellationToken ct)
    {
        try
        {
            using var process = Process.Start(new ProcessStartInfo
            {
                FileName = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System), "netsh.exe"),
                Arguments = arguments,
                CreateNoWindow = true,
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
            });
            if (process is null)
            {
                return (-1, "");
            }

            var stdOutTask = process.StandardOutput.ReadToEndAsync(ct);
            using var timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(ct);
            timeoutCts.CancelAfter(TimeSpan.FromSeconds(5));
            try
            {
                await process.WaitForExitAsync(timeoutCts.Token).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                try { process.Kill(entireProcessTree: true); } catch { }
                return (-1, "");
            }

            var output = await stdOutTask.ConfigureAwait(false);
            return (process.ExitCode, output);
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger.LogDebug(ex, "netsh invocation failed: {Args}", arguments);
            return (-1, "");
        }
    }

    private sealed record AdapterDnsBackup(string Name, bool IsDhcp, List<string> Servers);
}
