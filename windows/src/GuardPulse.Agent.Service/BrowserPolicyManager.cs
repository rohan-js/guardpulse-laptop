namespace GuardPulse.Agent.Service;

using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Runtime.Versioning;
using System.Security.Principal;
using System.Text.Json.Nodes;
using Microsoft.Extensions.Logging;
using Microsoft.Win32;

/// <summary>
/// Manages enterprise URLBlocklist policies for modern browsers (Chrome, Edge, Brave, Firefox)
/// in HKLM\SOFTWARE\Policies to block granular URL paths (like youtube.com/shorts) natively.
/// </summary>
[SupportedOSPlatform("windows")]
public static class BrowserPolicyManager
{
    public static ILogger? Logger { get; set; }

    private const string LegacyLoopbackExtensionEntry =
        "aicnmgfclmnfpjfbefmbcfjbgeandfjl;https://127.0.0.1:37846/updates.xml";

    private static readonly (string Path, string BrowserKey)[] ChromiumPolicyTargets =
    {
        (@"SOFTWARE\Policies\Google\Chrome", "chrome"),
        (@"SOFTWARE\Policies\Microsoft\Edge", "edge"),
        (@"SOFTWARE\Policies\BraveSoftware\Brave", "brave"),
        (@"SOFTWARE\Policies\Opera Software", "opera"),
        (@"SOFTWARE\Policies\Vivaldi", "vivaldi"),
    };

    private static readonly string[] ChromiumPolicyPaths = ChromiumPolicyTargets.Select(t => t.Path).ToArray();

    private static bool IsBrowserConnected(IReadOnlySet<string>? connectedExtensionBrowsers, string browserKey)
    {
        if (connectedExtensionBrowsers is null || connectedExtensionBrowsers.Count == 0)
        {
            return false;
        }

        if (connectedExtensionBrowsers.Contains(browserKey)
            || connectedExtensionBrowsers.Contains(browserKey + ".exe"))
        {
            return true;
        }

        if (browserKey == "edge" && (connectedExtensionBrowsers.Contains("msedge") || connectedExtensionBrowsers.Contains("msedge.exe")))
        {
            return true;
        }

        return false;
    }

    private static bool SetStringIfChanged(RegistryKey key, string name, string value)
    {
        var existing = key.GetValue(name) as string;
        if (string.Equals(existing, value, StringComparison.Ordinal))
        {
            return false;
        }

        key.SetValue(name, value, RegistryValueKind.String);
        return true;
    }

    private static bool SetDWordIfChanged(RegistryKey key, string name, int value)
    {
        var existing = key.GetValue(name);
        if (existing is int i && i == value)
        {
            return false;
        }

        key.SetValue(name, value, RegistryValueKind.DWord);
        return true;
    }

    /// <summary>Removes any orphaned 127.0.0.1:37846 ExtensionInstallForcelist entry from Chromium policies.</summary>
    public static void RemoveOrphanedExtensionForcelist()
    {
        var changed = false;
        foreach (var basePath in ChromiumPolicyPaths)
        {
            try
            {
                using var forceKey = Registry.LocalMachine.OpenSubKey($@"{basePath}\ExtensionInstallForcelist", writable: true);
                if (forceKey == null) continue;

                foreach (var valName in forceKey.GetValueNames())
                {
                    if (forceKey.GetValue(valName) is string s
                        && (string.Equals(s, LegacyLoopbackExtensionEntry, StringComparison.OrdinalIgnoreCase)
                            || s.Contains("127.0.0.1:37846", StringComparison.OrdinalIgnoreCase)))
                    {
                        forceKey.DeleteValue(valName, throwOnMissingValue: false);
                        changed = true;
                    }
                }
            }
            catch (Exception ex)
            {
                Logger?.LogDebug(ex, "RemoveOrphanedExtensionForcelist failed for {Path}", basePath);
            }
        }

        if (changed)
        {
            TryRefreshPolicy();
        }
    }

    public static void ApplyUrlBlocklist(
        IEnumerable<string> rawUrls,
        IReadOnlySet<string>? connectedExtensionBrowsers = null)
    {
        var patterns = rawUrls
            .SelectMany(ToBrowserPatterns)
            .Where(p => !string.IsNullOrWhiteSpace(p))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();

        var changed = false;

        // 1. Apply to Chromium browsers (Chrome, Edge, Brave, Opera, Vivaldi)
        foreach (var (basePath, browserKey) in ChromiumPolicyTargets)
        {
            try
            {
                // Clear URLBlocklist/DoH/QUIC when either there are no patterns OR the live MV3
                // extension owns enforcement for this browser.
                var clearForBrowser = patterns.Count == 0 || IsBrowserConnected(connectedExtensionBrowsers, browserKey);
                if (clearForBrowser)
                {
                    using var existingBase = Registry.LocalMachine.OpenSubKey(basePath, writable: true);
                    if (existingBase == null) continue;

                    if (existingBase.GetValue("DnsOverHttpsMode") != null)
                    {
                        existingBase.DeleteValue("DnsOverHttpsMode", throwOnMissingValue: false);
                        changed = true;
                    }
                    if (existingBase.GetValue("QuicAllowed") != null)
                    {
                        existingBase.DeleteValue("QuicAllowed", throwOnMissingValue: false);
                        changed = true;
                    }

                    using var existingBlock = existingBase.OpenSubKey("URLBlocklist", writable: false);
                    if (existingBlock != null)
                    {
                        existingBlock.Dispose();
                        existingBase.DeleteSubKeyTree("URLBlocklist", throwOnMissingSubKey: false);
                        changed = true;
                    }

                    continue;
                }

                using var baseKey = Registry.LocalMachine.CreateSubKey(basePath);
                if (baseKey == null) continue;

                // Force the system resolver and disable QUIC only while actively enforcing
                // OS-level blocks for this browser so normal browsing/HTTP3/DoH is unaffected.
                changed |= SetStringIfChanged(baseKey, "DnsOverHttpsMode", "off");
                changed |= SetDWordIfChanged(baseKey, "QuicAllowed", 0);

                using var blockKey = baseKey.CreateSubKey("URLBlocklist");
                if (blockKey == null) continue;

                var existingNames = blockKey.GetValueNames();
                var matches = existingNames.Length == patterns.Count;
                if (matches)
                {
                    for (var i = 0; i < patterns.Count; i++)
                    {
                        if (!string.Equals(blockKey.GetValue((i + 1).ToString()) as string, patterns[i], StringComparison.Ordinal))
                        {
                            matches = false;
                            break;
                        }
                    }
                }

                if (!matches)
                {
                    foreach (var valName in existingNames)
                    {
                        blockKey.DeleteValue(valName, false);
                    }

                    for (var i = 0; i < patterns.Count; i++)
                    {
                        blockKey.SetValue((i + 1).ToString(), patterns[i], RegistryValueKind.String);
                    }

                    changed = true;
                }
            }
            catch (Exception ex)
            {
                Logger?.LogDebug(ex, "ApplyUrlBlocklist failed for {Path}", basePath);
            }
        }

        // 2. Apply to Mozilla Firefox (WebsiteFilter + DoH off only while actively enforcing)
        try
        {
            var ffPatterns = rawUrls
                .SelectMany(ToFirefoxPatterns)
                .Where(p => !string.IsNullOrWhiteSpace(p))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToArray();

            var clearFirefox = ffPatterns.Length == 0 || IsBrowserConnected(connectedExtensionBrowsers, "firefox");
            if (clearFirefox)
            {
                using var ffBase = Registry.LocalMachine.OpenSubKey(@"SOFTWARE\Policies\Mozilla\Firefox", writable: true);
                if (ffBase != null)
                {
                    if (ffBase.GetValue("DNSOverHTTPS") != null)
                    {
                        ffBase.DeleteValue("DNSOverHTTPS", throwOnMissingValue: false);
                        changed = true;
                    }

                    using var existingDoh = ffBase.OpenSubKey("DNSOverHTTPS", writable: false);
                    if (existingDoh != null)
                    {
                        existingDoh.Dispose();
                        ffBase.DeleteSubKeyTree("DNSOverHTTPS", throwOnMissingSubKey: false);
                        changed = true;
                    }

                    using var existingFilter = ffBase.OpenSubKey("WebsiteFilter", writable: false);
                    if (existingFilter != null)
                    {
                        existingFilter.Dispose();
                        ffBase.DeleteSubKeyTree("WebsiteFilter", throwOnMissingSubKey: false);
                        changed = true;
                    }
                }
            }
            else
            {
                using var ffBase = Registry.LocalMachine.CreateSubKey(@"SOFTWARE\Policies\Mozilla\Firefox");
                if (ffBase != null)
                {
                    // Mozilla's policy schema maps DNSOverHTTPS to an object subkey with
                    // Enabled=0 and Locked=1 (REG_DWORD); a top-level value is ignored.
                    if (ffBase.GetValue("DNSOverHTTPS") != null)
                    {
                        ffBase.DeleteValue("DNSOverHTTPS", throwOnMissingValue: false);
                        changed = true;
                    }

                    using var dohKey = ffBase.CreateSubKey("DNSOverHTTPS");
                    if (dohKey != null)
                    {
                        changed |= SetDWordIfChanged(dohKey, "Enabled", 0);
                        changed |= SetDWordIfChanged(dohKey, "Locked", 1);
                    }

                    using var filterKey = ffBase.CreateSubKey("WebsiteFilter");
                    if (filterKey != null)
                    {
                        var existing = filterKey.GetValue("Block") as string[];
                        if (existing is null || !existing.SequenceEqual(ffPatterns, StringComparer.Ordinal))
                        {
                            filterKey.SetValue("Block", ffPatterns, RegistryValueKind.MultiString);
                            changed = true;
                        }
                    }
                }
            }
        }
        catch (Exception ex)
        {
            Logger?.LogDebug(ex, "ApplyUrlBlocklist failed for Firefox");
        }

        // Notify running Chromium browsers to reload machine Group Policy only when changed.
        if (changed)
        {
            TryRefreshPolicy();
        }
    }

    private static void TryRefreshPolicy()
    {
        try
        {
            NativeMethods.RefreshPolicyEx(true, NativeMethods.RP_FORCE);
        }
        catch (Exception ex)
        {
            Logger?.LogDebug(ex, "RefreshPolicyEx failed");
        }
    }

    /// <summary>
    /// Sets or clears DisableTaskMgr under HKU\&lt;SID&gt;\Software\Microsoft\Windows\CurrentVersion\Policies\System
    /// ONLY for non-admin interactive sessions.
    /// </summary>
    public static void ApplyTaskManagerPolicy(bool disableForStandardUsers, IReadOnlyDictionary<int, bool> sessionIsAdmin)
    {
        foreach (var (sessionId, isAdmin) in sessionIsAdmin)
        {
            if (isAdmin) continue;
            if (!NativeMethods.WTSQueryUserToken(sessionId, out var token) || token == IntPtr.Zero) continue;

            try
            {
                using var identity = new WindowsIdentity(token);
                var sid = identity.User?.Value;
                if (string.IsNullOrWhiteSpace(sid)) continue;

                var subKeyPath = $@"{sid}\Software\Microsoft\Windows\CurrentVersion\Policies\System";
                if (disableForStandardUsers)
                {
                    using var key = Registry.Users.CreateSubKey(subKeyPath);
                    key?.SetValue("DisableTaskMgr", 1, RegistryValueKind.DWord);
                }
                else
                {
                    using var key = Registry.Users.OpenSubKey(subKeyPath, writable: true);
                    key?.DeleteValue("DisableTaskMgr", throwOnMissingValue: false);
                }
            }
            catch { }
            finally
            {
                NativeMethods.CloseHandle(token);
            }
        }
    }

    /// <summary>
    /// Chromium URLBlocklist grammar (components/url_matcher/url_util.cc, verified in
    /// source 2026-11-14): a BARE host sets match_subdomains=true (host + ALL subdomains),
    /// while a LEADING DOT sets match_subdomains=false → HOST_EQUALS (exact host only).
    /// So parent-typed domains emit dot-prefixed exact patterns for the apex and the
    /// canonical www host — blocking youtube.com must not take down music.youtube.com.
    /// Path entries (youtube.com/shorts) intentionally keep bare-host subtree matching.
    /// </summary>
    public static IReadOnlyList<string> ToBrowserPatterns(string raw)
    {
        var s = ToBrowserPattern(raw);
        if (string.IsNullOrWhiteSpace(s)) return Array.Empty<string>();
        if (!s.Contains('/'))
        {
            return s.StartsWith("www.", StringComparison.OrdinalIgnoreCase)
                ? new[] { "." + s }
                : new[] { "." + s, ".www." + s };
        }
        return s.EndsWith("/*", StringComparison.Ordinal) ? new[] { s } : new[] { s, s + "/*" };
    }

    /// <summary>
    /// Firefox WebsiteFilter\Block requires WebExtension Match Patterns:
    /// *://host/*, *://www.host/* for domains, and *://host/path* for path rules.
    /// </summary>
    public static IReadOnlyList<string> ToFirefoxPatterns(string raw)
    {
        var s = ToBrowserPattern(raw);
        if (string.IsNullOrWhiteSpace(s)) return Array.Empty<string>();
        if (!s.Contains('/'))
        {
            return s.StartsWith("www.", StringComparison.OrdinalIgnoreCase)
                ? new[] { $"*://{s}/*" }
                : new[] { $"*://{s}/*", $"*://www.{s}/*" };
        }
        return s.EndsWith("*", StringComparison.Ordinal)
            ? new[] { $"*://{s}" }
            : new[] { $"*://{s}*" };
    }

    public static string ToBrowserPattern(string raw)
    {
        var s = raw.Trim();
        if (string.IsNullOrWhiteSpace(s)) return "";

        if (s.StartsWith("http://", StringComparison.OrdinalIgnoreCase)) s = s.Substring(7);
        else if (s.StartsWith("https://", StringComparison.OrdinalIgnoreCase)) s = s.Substring(8);

        s = s.TrimStart('*', '.', '/').TrimEnd('/');
        if (string.IsNullOrWhiteSpace(s)) return "";

        // Patterns land in HKLM policies; keep them canonical lowercase like every
        // other site rule surface (hosts, tab rules, the phone's normalizer).
        return s.ToLowerInvariant();
    }

    /// <summary>
    /// Builds the per-tab rule set for the session agent's real-time UIA tab-close
    /// enforcement, in three groups: parent-typed domains are EXACT (host equality,
    /// www-canonical — the agent must not suffix-walk them); curated category lists
    /// stay whole-domain rules (subdomains covered by the agent's suffix walk);
    /// parent-typed path entries keep their host/prefix prefix matching.
    /// </summary>
    public static (IReadOnlyList<string> ExactDomains, IReadOnlyList<string> Domains, IReadOnlyList<string> Paths)
        BuildTabRules(IEnumerable<string> customEntries, IEnumerable<string> categoryDomains)
    {
        var exactDomains = new SortedSet<string>(StringComparer.OrdinalIgnoreCase);
        var domains = new SortedSet<string>(StringComparer.OrdinalIgnoreCase);
        var paths = new SortedSet<string>(StringComparer.OrdinalIgnoreCase);

        foreach (var raw in customEntries ?? Enumerable.Empty<string>())
        {
            if (string.IsNullOrWhiteSpace(raw)) continue;
            var entry = raw.Trim();
            if (entry.StartsWith("http://", StringComparison.OrdinalIgnoreCase)) entry = entry[7..];
            else if (entry.StartsWith("https://", StringComparison.OrdinalIgnoreCase)) entry = entry[8..];
            var slash = entry.IndexOf('/');
            var host = (slash >= 0 ? entry[..slash] : entry).TrimEnd('.').TrimStart('.').ToLowerInvariant();
            var prefix = slash >= 0 ? entry[slash..] : "";
            var q = prefix.IndexOf('?');
            if (q >= 0) prefix = prefix[..q];
            if (prefix.Length <= 1) prefix = "";
            if (host.Length == 0 || host.Length > 253 || host.Contains("..", StringComparison.Ordinal)) continue;
            if (!HostCharsValid(host)) continue;
            if (prefix.Length > 0)
            {
                // Path entries keep prefix matching (their intent is a subtree, not a site);
                // the agent's path rules still walk subdomains for these.
                paths.Add(host + prefix);
            }
            else
            {
                exactDomains.Add(host);
            }
        }

        foreach (var raw in categoryDomains ?? Enumerable.Empty<string>())
        {
            var host = raw.Trim().TrimEnd('.').ToLowerInvariant();
            if (host.Length == 0 || host.Length > 253) continue;
            if (!HostCharsValid(host)) continue;
            domains.Add(host);
        }

        return (exactDomains.ToList(), domains.ToList(), paths.ToList());
    }

    private static bool HostCharsValid(string host)
    {
        foreach (var ch in host)
        {
            if (!((ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9') || ch == '-' || ch == '.')) return false;
        }

        return true;
    }

    private const string DoTRuleName = "GuardPulse_Block_DoT";

    /// <summary>
    /// Creates or deletes the outbound Windows Firewall rule blocking DNS-over-TLS
    /// (TCP/UDP port 853) so system-level DoT cannot bypass hosts-file site blocks.
    /// </summary>
    public static void ApplyNetworkDoTBlock(bool active)
    {
        RunNetsh($"advfirewall firewall delete rule name=\"{DoTRuleName}\"");
        if (!active)
        {
            return;
        }

        RunNetsh($"advfirewall firewall add rule name=\"{DoTRuleName}\" dir=out action=block protocol=TCP remoteport=853");
        RunNetsh($"advfirewall firewall add rule name=\"{DoTRuleName}\" dir=out action=block protocol=UDP remoteport=853");
    }

    /// <summary>
    /// Enforces or clears Google SafeSearch (<c>ForceGoogleSafeSearch = 1</c>) and YouTube
    /// Restricted Mode (<c>ForceYouTubeRestrict = 1</c>) across Chromium-based browsers
    /// (Chrome, Edge, Brave, Opera, Vivaldi) in HKLM\SOFTWARE\Policies, then refreshes policy.
    /// </summary>
    public static void ApplySafeSearchPolicies(bool enabled)
    {
        var changed = false;
        foreach (var basePath in ChromiumPolicyPaths)
        {
            try
            {
                if (enabled)
                {
                    using var baseKey = Registry.LocalMachine.CreateSubKey(basePath);
                    if (baseKey == null) continue;
                    changed |= SetDWordIfChanged(baseKey, "ForceGoogleSafeSearch", 1);
                    changed |= SetDWordIfChanged(baseKey, "ForceYouTubeRestrict", 1);
                }
                else
                {
                    using var baseKey = Registry.LocalMachine.OpenSubKey(basePath, writable: true);
                    if (baseKey == null) continue;
                    if (baseKey.GetValue("ForceGoogleSafeSearch") != null)
                    {
                        baseKey.DeleteValue("ForceGoogleSafeSearch", throwOnMissingValue: false);
                        changed = true;
                    }
                    if (baseKey.GetValue("ForceYouTubeRestrict") != null)
                    {
                        baseKey.DeleteValue("ForceYouTubeRestrict", throwOnMissingValue: false);
                        changed = true;
                    }
                }
            }
            catch (Exception ex)
            {
                Logger?.LogDebug(ex, "ApplySafeSearchPolicies failed for {Path}", basePath);
            }
        }

        if (changed)
        {
            TryRefreshPolicy();
        }
    }

    public const string NativeMessagingHostName = "com.guardpulse.laptop.host";

    /// <summary>
    /// Applies browser extension force-install, native messaging allowlist, and anti-bypass
    /// hardening policies (incognito/InPrivate/guest/DevTools/Brave VPN) across Chromium
    /// browsers and writes Firefox <c>policies.json</c> when a Firefox extension ID is supplied.
    /// Safe to call with null/empty extension IDs (leaves URLBlocklist untouched).
    /// </summary>
    public static void ApplyExtensionPolicies(
        string? chromiumExtensionId,
        string? edgeExtensionId,
        string? firefoxExtensionId,
        string? firefoxInstallUrl = null,
        string? chromiumUpdateUrl = null,
        string? edgeUpdateUrl = null)
    {
        var defaultChromiumUpdateUrl = string.IsNullOrWhiteSpace(chromiumUpdateUrl)
            ? "https://clients2.google.com/service/update2/crx"
            : chromiumUpdateUrl.Trim();
        var defaultEdgeUpdateUrl = string.IsNullOrWhiteSpace(edgeUpdateUrl)
            ? "https://edge.microsoft.com/extensionwebstorebase/v1/crx"
            : edgeUpdateUrl.Trim();

        foreach (var basePath in ChromiumPolicyPaths)
        {
            try
            {
                using var baseKey = Registry.LocalMachine.CreateSubKey(basePath);
                if (baseKey == null) continue;

                var isEdge = basePath.Contains("Microsoft\\Edge", StringComparison.OrdinalIgnoreCase);
                var isBrave = basePath.Contains("BraveSoftware", StringComparison.OrdinalIgnoreCase);
                var extId = isEdge ? (edgeExtensionId ?? chromiumExtensionId) : chromiumExtensionId;
                var updateUrl = isEdge ? defaultEdgeUpdateUrl : defaultChromiumUpdateUrl;

                // Anti-bypass browser hardening
                baseKey.SetValue("IncognitoModeAvailability", 1, RegistryValueKind.DWord);
                if (isEdge)
                {
                    baseKey.SetValue("InPrivateModeAvailability", 1, RegistryValueKind.DWord);
                }

                baseKey.SetValue("BrowserGuestModeEnabled", 0, RegistryValueKind.DWord);
                baseKey.SetValue("DeveloperToolsAvailability", 2, RegistryValueKind.DWord);
                if (isBrave)
                {
                    baseKey.SetValue("BraveVPNDisabled", 1, RegistryValueKind.DWord);
                }

                // Native Messaging host allowlist
                using (var nmKey = baseKey.CreateSubKey("NativeMessagingAllowlist"))
                {
                    nmKey?.SetValue("1", NativeMessagingHostName, RegistryValueKind.String);
                }

                // ExtensionInstallForcelist
                if (!string.IsNullOrWhiteSpace(extId))
                {
                    using var forceKey = baseKey.CreateSubKey("ExtensionInstallForcelist");
                    forceKey?.SetValue("1", $"{extId.Trim()};{updateUrl}", RegistryValueKind.String);
                }
            }
            catch { }
        }

        // Firefox enterprise policies.json helper
        ApplyFirefoxPoliciesJson(firefoxExtensionId, firefoxInstallUrl);

        try
        {
            NativeMethods.RefreshPolicyEx(true, NativeMethods.RP_FORCE);
        }
        catch { }
    }

    private static void ApplyFirefoxPoliciesJson(string? firefoxExtensionId, string? firefoxInstallUrl)
    {
        try
        {
            string[] candidateDirs =
            [
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "Mozilla Firefox", "distribution"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), "Mozilla Firefox", "distribution"),
            ];

            var policies = new JsonObject
            {
                ["DisablePrivateBrowsing"] = true,
                ["DisableDeveloperTools"] = true,
                ["DNSOverHTTPS"] = new JsonObject
                {
                    ["Enabled"] = false,
                    ["Locked"] = true,
                },
            };

            if (!string.IsNullOrWhiteSpace(firefoxExtensionId))
            {
                var settings = new JsonObject
                {
                    ["installation_mode"] = "force_installed",
                };
                if (!string.IsNullOrWhiteSpace(firefoxInstallUrl))
                {
                    settings["install_url"] = firefoxInstallUrl.Trim();
                }

                policies["ExtensionSettings"] = new JsonObject
                {
                    [firefoxExtensionId.Trim()] = settings,
                };
            }

            var root = new JsonObject { ["policies"] = policies };
            var json = root.ToJsonString(ServiceJsonContext.RelaxedOptions);

            foreach (var dir in candidateDirs)
            {
                var parent = Path.GetDirectoryName(dir);
                if (string.IsNullOrEmpty(parent) || !Directory.Exists(parent))
                {
                    continue;
                }

                Directory.CreateDirectory(dir);
                GuardPulse.Agent.Core.AtomicFile.WriteAllText(Path.Combine(dir, "policies.json"), json);
            }
        }
        catch
        {
            // best-effort Firefox policy deployment
        }
    }

    private static void RunNetsh(string arguments)
    {
        try
        {
            using var process = Process.Start(new ProcessStartInfo
            {
                FileName = "netsh",
                Arguments = arguments,
                CreateNoWindow = true,
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
            });
            process?.WaitForExit(5_000);
        }
        catch
        {
            // best-effort firewall rule management
        }
    }
}
