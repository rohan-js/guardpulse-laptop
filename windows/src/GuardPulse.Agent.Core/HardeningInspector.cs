namespace GuardPulse.Agent.Core;

using System.Net.NetworkInformation;
using System.Runtime.Versioning;
using Microsoft.Win32;

/// <summary>
/// Snapshot of Windows host security hardening posture and active VPN/tunnel adapters.
/// </summary>
/// <param name="BitLockerActive">Whether BitLocker protection is active on the OS boot volume.</param>
/// <param name="SecureBootEnabled">Whether UEFI Secure Boot is enabled.</param>
/// <param name="UacEnabled">Whether User Account Control (EnableLUA) is enabled.</param>
/// <param name="StandardAccount">Whether the supervised Windows user runs as a Standard (non-admin) account.</param>
/// <param name="VpnAdapters">Active VPN or tunnel network adapter names/descriptions detected on the host.</param>
/// <param name="Score">Composite hardening score from 0 to 100.</param>
/// <param name="UpdatedAtMs">Unix epoch timestamp in milliseconds when the inspection ran.</param>
public sealed record HardeningReport(
    bool BitLockerActive,
    bool SecureBootEnabled,
    bool UacEnabled,
    bool StandardAccount,
    IReadOnlyList<string> VpnAdapters,
    int Score,
    long UpdatedAtMs);

/// <summary>
/// Performs non-throwing, read-only inspections of Windows host hardening controls
/// (BitLocker, Secure Boot, UAC, Standard Account, and active VPN/tunnel adapters).
/// </summary>
public static class HardeningInspector
{
    private static readonly string[] VpnIndicators =
    {
        "wireguard",
        "protonvpn",
        "proton vpn",
        "openvpn",
        "cloudflare",
        "warp",
        "wintun",
        "nordvpn",
        "mullvad",
        "tailscale",
        "zerotier",
        "tap-windows",
        "tap-",
        "tun",
        "vpn",
    };

    /// <summary>
    /// Inspects the current host hardening posture and returns a <see cref="HardeningReport"/>.
    /// Never throws; unreadable registry keys or network queries degrade safely to <see langword="false"/> / empty.
    /// </summary>
    /// <param name="standardAccountActive">Whether the active child Windows account is a Standard (non-admin) user.</param>
    public static HardeningReport Inspect(bool standardAccountActive)
        => Inspect(standardAccountActive, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());

    internal static HardeningReport Inspect(bool standardAccountActive, long updatedAtMs)
    {
        var bitLocker = OperatingSystem.IsWindows() && IsBitLockerActiveWindows();
        var secureBoot = OperatingSystem.IsWindows() && IsSecureBootEnabledWindows();
        var uac = OperatingSystem.IsWindows() && IsUacEnabledWindows();
        var vpnAdapters = DetectVpnAdapters();

        var score = ComputeScore(bitLocker, secureBoot, uac, standardAccountActive, vpnAdapters.Count == 0);
        return new HardeningReport(
            BitLockerActive: bitLocker,
            SecureBootEnabled: secureBoot,
            UacEnabled: uac,
            StandardAccount: standardAccountActive,
            VpnAdapters: vpnAdapters,
            Score: score,
            UpdatedAtMs: updatedAtMs);
    }

    /// <summary>
    /// Scans <see cref="NetworkInterface.GetAllNetworkInterfaces"/> for active (<see cref="OperationalStatus.Up"/>)
    /// TUN, TAP, WireGuard, ProtonVPN, OpenVPN, Cloudflare WARP, or other VPN adapters.
    /// </summary>
    public static IReadOnlyList<string> DetectVpnAdapters()
    {
        try
        {
            var interfaces = NetworkInterface.GetAllNetworkInterfaces();
            return DetectVpnAdapters(interfaces.Select(nic => (nic.Name, nic.Description, nic.OperationalStatus, nic.NetworkInterfaceType)));
        }
        catch
        {
            return Array.Empty<string>();
        }
    }

    internal static IReadOnlyList<string> DetectVpnAdapters(
        IEnumerable<(string Name, string Description, OperationalStatus Status, NetworkInterfaceType Type)> adapters)
    {
        var detected = new List<string>();
        foreach (var adapter in adapters)
        {
            if (adapter.Status != OperationalStatus.Up)
            {
                continue;
            }

            if (IsVpnAdapter(adapter.Name, adapter.Description, adapter.Type))
            {
                var label = string.IsNullOrWhiteSpace(adapter.Description)
                    ? adapter.Name
                    : string.IsNullOrWhiteSpace(adapter.Name)
                        ? adapter.Description
                        : $"{adapter.Name} ({adapter.Description})";
                detected.Add(label);
            }
        }

        return detected;
    }

    internal static int ComputeScore(
        bool bitLockerActive,
        bool secureBootEnabled,
        bool uacEnabled,
        bool standardAccount,
        bool noActiveVpn)
    {
        var score = 0;
        if (standardAccount) score += 25;
        if (uacEnabled) score += 25;
        if (secureBootEnabled) score += 20;
        if (bitLockerActive) score += 15;
        if (noActiveVpn) score += 15;
        return score;
    }

    private static bool IsVpnAdapter(string? name, string? description, NetworkInterfaceType type)
    {
        if (type == NetworkInterfaceType.Tunnel)
        {
            // Exclude built-in Windows Teredo/6to4/IPHTTPS transition adapters unless named as VPN/tunnel tools.
            if (ContainsVpnIndicator(name) || ContainsVpnIndicator(description))
            {
                return true;
            }

            return false;
        }

        return ContainsVpnIndicator(name) || ContainsVpnIndicator(description);
    }

    private static bool ContainsVpnIndicator(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return false;
        }

        foreach (var indicator in VpnIndicators)
        {
            if (value.Contains(indicator, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    [SupportedOSPlatform("windows")]
    private static bool IsBitLockerActiveWindows()
    {
        try
        {
            using var key = Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Control\BitLocker\Status");
            var bootStatus = key?.GetValue("BootStatus");
            return ConvertToInt32(bootStatus) > 0;
        }
        catch
        {
            return false;
        }
    }

    [SupportedOSPlatform("windows")]
    private static bool IsSecureBootEnabledWindows()
    {
        try
        {
            using var key = Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Control\SecureBoot\State");
            var enabled = key?.GetValue("UEFISecureBootEnabled");
            return ConvertToInt32(enabled) == 1;
        }
        catch
        {
            return false;
        }
    }

    [SupportedOSPlatform("windows")]
    private static bool IsUacEnabledWindows()
    {
        try
        {
            using var key = Registry.LocalMachine.OpenSubKey(@"SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System");
            var enableLua = key?.GetValue("EnableLUA");
            return ConvertToInt32(enableLua) == 1;
        }
        catch
        {
            return false;
        }
    }

    private static int ConvertToInt32(object? value)
    {
        return value switch
        {
            int i => i,
            long l => (int)l,
            byte[] bytes when bytes.Length >= 4 => BitConverter.ToInt32(bytes, 0),
            _ => 0,
        };
    }
}
