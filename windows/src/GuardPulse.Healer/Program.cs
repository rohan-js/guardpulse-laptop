// Native compiled scheduled-task healer replacing sentinel.ps1 (zero PowerShell / AMSI).
// Checks both GuardPulseDeviceService and GuardPulseWatchdogService exist, are set to
// auto-start, and are running; heals HKLM Run\DeviceServiceAgent and SafeBoot keys; logs
// interventions as JSONL to %ProgramData%\GuardPulse\Laptop\sentinel-events.jsonl.

using System.Diagnostics;
using System.Runtime.Versioning;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.Win32;

[assembly: SupportedOSPlatform("windows")]

namespace GuardPulse.Healer;

[JsonSourceGenerationOptions(PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase)]
[JsonSerializable(typeof(SentinelEvent))]
internal partial class HealerJsonContext : JsonSerializerContext
{
}

internal sealed record SentinelEvent(string Type, string Message, long TimestampMs);

internal static class Program
{
    private static readonly string[] Services =
    [
        "GuardPulseDeviceService",
        "GuardPulseWatchdogService",
    ];

    private static readonly string StateDir = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData),
        "GuardPulse", "Laptop");

    private const long MaxEventsBytes = 512 * 1024;
    private static readonly string EventsPath = Path.Combine(StateDir, "sentinel-events.jsonl");

    public static int Main(string[] args)
    {
        if (!OperatingSystem.IsWindows())
        {
            return 0;
        }

        if (args.Any(a => string.Equals(a, "--register", StringComparison.OrdinalIgnoreCase)
            || string.Equals(a, "-Register", StringComparison.OrdinalIgnoreCase)))
        {
            return RegisterSelfTask();
        }

        var healed = 0;

        foreach (var serviceName in Services)
        {
            if (HealService(serviceName))
            {
                healed++;
            }
        }

        if (HealRunKey())
        {
            healed++;
        }

        if (HealSafeBootKeys())
        {
            healed++;
        }

        return 0;
    }

    private static bool HealService(string serviceName)
    {
        var query = RunSystemTool("sc.exe", $"query \"{serviceName}\"");
        if (query.ExitCode != 0)
        {
            return TryRecreateDeletedService(serviceName);
        }

        var changed = false;
        var qc = RunSystemTool("sc.exe", $"qc \"{serviceName}\"");
        if (qc.Output.Contains("DISABLED", StringComparison.OrdinalIgnoreCase)
            || qc.Output.Contains("DEMAND_START", StringComparison.OrdinalIgnoreCase))
        {
            _ = RunSystemTool("sc.exe", $"config \"{serviceName}\" start= auto");
            LogEvent("serviceReenabled", $"Healer restored auto-start on {serviceName}.");
            changed = true;
        }

        if (!query.Output.Contains("RUNNING", StringComparison.OrdinalIgnoreCase)
            && !query.Output.Contains("START_PENDING", StringComparison.OrdinalIgnoreCase))
        {
            var exeName = serviceName switch
            {
                "GuardPulseDeviceService" => "GuardPulse.Agent.Service.exe",
                "GuardPulseWatchdogService" => "GuardPulse.Watchdog.exe",
                _ => string.Empty,
            };
            var exePath = string.IsNullOrEmpty(exeName) ? string.Empty : Path.Combine(AppContext.BaseDirectory, exeName);
            if (!string.IsNullOrEmpty(exePath) && !File.Exists(exePath))
            {
                LogEvent("serviceExeMissing", $"Healer skipped starting {serviceName}: missing {exePath}.");
                return changed;
            }

            _ = RunSystemTool("sc.exe", $"start \"{serviceName}\"");
            LogEvent("serviceRestarted", $"Healer restarted stopped service {serviceName}.");
            changed = true;
        }

        return changed;
    }

    private static bool TryRecreateDeletedService(string serviceName)
    {
        var (exeName, displayName, description) = serviceName switch
        {
            "GuardPulseDeviceService" => ("GuardPulse.Agent.Service.exe", "Device Service", "Device background service."),
            "GuardPulseWatchdogService" => ("GuardPulse.Watchdog.exe", "Device Service Watchdog", "Device service mutual watchdog."),
            _ => (string.Empty, string.Empty, string.Empty),
        };
        if (string.IsNullOrEmpty(exeName))
        {
            return false;
        }

        var exePath = Path.Combine(AppContext.BaseDirectory, exeName);
        if (!File.Exists(exePath))
        {
            return false;
        }

        var create = RunSystemTool("sc.exe", $"create \"{serviceName}\" binPath= \"\\\"{exePath}\\\"\" start= auto DisplayName= \"{displayName}\"");
        if (create.ExitCode != 0 && create.ExitCode != 1073)
        {
            return false;
        }

        _ = RunSystemTool("sc.exe", $"description \"{serviceName}\" \"{description}\"");
        _ = RunSystemTool("sc.exe", $"failure \"{serviceName}\" reset= 86400 actions= restart/5000/restart/5000/restart/30000");
        _ = RunSystemTool("sc.exe", $"sdset \"{serviceName}\" \"D:(A;;GA;;;SY)(A;;GA;;;BA)(A;;CCLCSWLOCRRC;;;AU)\"");
        _ = RunSystemTool("sc.exe", $"start \"{serviceName}\"");
        LogEvent("serviceRecreated", $"Healer recreated deleted service {serviceName} from {exePath}.");
        return true;
    }

    private static bool HealRunKey()
    {
        try
        {
            var exePath = Path.Combine(AppContext.BaseDirectory, "GuardPulse.Agent.Session.exe");
            if (!File.Exists(exePath))
            {
                return false;
            }

            const string runPath = @"SOFTWARE\Microsoft\Windows\CurrentVersion\Run";
            using var key = Registry.LocalMachine.CreateSubKey(runPath);
            if (key is null)
            {
                return false;
            }

            var expected = $"\"{exePath}\"";
            var current = key.GetValue("DeviceServiceAgent") as string;
            if (!string.Equals(current, expected, StringComparison.OrdinalIgnoreCase))
            {
                key.SetValue("DeviceServiceAgent", expected, RegistryValueKind.String);
                LogEvent("runKeyRestored", "Healer restored HKLM Run\\DeviceServiceAgent.");
                return true;
            }
        }
        catch
        {
            // best-effort registry heal
        }

        return false;
    }

    private static bool HealSafeBootKeys()
    {
        var changed = false;
        string[] safeBootRoots =
        [
            @"SYSTEM\CurrentControlSet\Control\SafeBoot\Minimal",
            @"SYSTEM\CurrentControlSet\Control\SafeBoot\Network",
        ];

        foreach (var serviceName in Services)
        {
            if (RunSystemTool("sc.exe", $"query \"{serviceName}\"").ExitCode != 0)
            {
                continue;
            }

            foreach (var root in safeBootRoots)
            {
                try
                {
                    var keyPath = $@"{root}\{serviceName}";
                    using var existing = Registry.LocalMachine.OpenSubKey(keyPath);
                    if (existing?.GetValue(null) is string val
                        && string.Equals(val, "Service", StringComparison.OrdinalIgnoreCase))
                    {
                        continue;
                    }

                    using var key = Registry.LocalMachine.CreateSubKey(keyPath);
                    key?.SetValue(null, "Service", RegistryValueKind.String);
                    LogEvent("safeBootRestored", $"Healer restored SafeBoot entry {keyPath}.");
                    changed = true;
                }
                catch
                {
                    // best-effort SafeBoot heal
                }
            }
        }

        return changed;
    }

    private static int RegisterSelfTask()
    {
        var selfPath = Environment.ProcessPath;
        if (string.IsNullOrWhiteSpace(selfPath))
        {
            return 1;
        }

        var args = $"/create /tn GuardPulseHealer /tr \"\\\"{selfPath}\\\"\" /sc minute /mo 5 /ru SYSTEM /rl HIGHEST /f";
        var result = RunSystemTool("schtasks.exe", args);
        return result.ExitCode;
    }

    private static (int ExitCode, string Output) RunSystemTool(string exeName, string arguments)
    {
        try
        {
            var fullPath = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System), exeName);
            using var proc = Process.Start(new ProcessStartInfo
            {
                FileName = fullPath,
                Arguments = arguments,
                CreateNoWindow = true,
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
            });
            if (proc is null)
            {
                return (-1, string.Empty);
            }

            var output = proc.StandardOutput.ReadToEnd();
            _ = proc.StandardError.ReadToEnd();
            if (!proc.WaitForExit(5_000))
            {
                try { proc.Kill(entireProcessTree: true); } catch { }
                return (-2, output);
            }

            return (proc.ExitCode, output);
        }
        catch
        {
            return (-1, string.Empty);
        }
    }

    private static void LogEvent(string type, string message)
    {
        try
        {
            Directory.CreateDirectory(StateDir);
            RotateEventsIfNeeded();
            var ev = new SentinelEvent(type, message, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
            var line = JsonSerializer.Serialize(ev, HealerJsonContext.Default.SentinelEvent) + "\n";
            File.AppendAllText(EventsPath, line);
        }
        catch
        {
            // logging must never fail the healer
        }
    }

    private static void RotateEventsIfNeeded()
    {
        try
        {
            var info = new FileInfo(EventsPath);
            if (!info.Exists || info.Length <= MaxEventsBytes)
            {
                return;
            }

            var keepBytes = (int)Math.Min(info.Length, MaxEventsBytes / 2);
            using var fs = new FileStream(EventsPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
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
                File.WriteAllBytes(EventsPath, buf[start..read]);
            }
            else
            {
                File.WriteAllText(EventsPath, string.Empty);
            }
        }
        catch
        {
            // best-effort rotation
        }
    }
}
