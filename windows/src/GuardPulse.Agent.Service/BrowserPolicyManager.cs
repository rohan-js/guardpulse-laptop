namespace GuardPulse.Agent.Service;

using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Runtime.Versioning;
using System.Security.Principal;
using System.Text.Json;
using System.Text.Json.Nodes;
using Microsoft.Extensions.Logging;
using Microsoft.Win32;

/// <summary>
/// Manages enterprise URLBlocklist / WebsiteFilter policies for modern browsers
/// (Chrome, Edge, Brave, Vivaldi, Opera, Firefox) in HKLM\SOFTWARE\Policies as a
/// permanent OS-level baseline safety layer with ownership-tracked restore semantics.
/// </summary>
[SupportedOSPlatform("windows")]
public static class BrowserPolicyManager
{
    public const int FirefoxMaxFilterEntries = 1_000;
    public const string NativeMessagingHostName = "com.guardpulse.laptop.host";
    public const string LegacyLoopbackExtensionId = "aicnmgfclmnfpjfbefmbcfjbgeandfjl";

    private const string LegacyLoopbackExtensionEntry =
        "aicnmgfclmnfpjfbefmbcfjbgeandfjl;https://127.0.0.1:37846/updates.xml";

    public static ILogger? Logger { get; set; }
    public static PolicyOwnershipStore OwnershipStore { get; set; } = new();

    private static readonly (string Path, string BrowserKey)[] ChromiumPolicyTargets =
    {
        (@"SOFTWARE\Policies\Google\Chrome", "chrome"),
        (@"SOFTWARE\Policies\Microsoft\Edge", "edge"),
        (@"SOFTWARE\Policies\BraveSoftware\Brave", "brave"),
        (@"SOFTWARE\Policies\Opera Software", "opera"),
        (@"SOFTWARE\Policies\Vivaldi", "vivaldi"),
    };

    private static readonly string[] ChromiumPolicyPaths = ChromiumPolicyTargets.Select(t => t.Path).ToArray();

    private const string FirefoxPolicyPath = @"SOFTWARE\Policies\Mozilla\Firefox";
    private const string FirefoxDohSubKeyName = "DNSOverHTTPS";
    private const string FirefoxWebsiteFilterSubKeyName = "WebsiteFilter";

    private static readonly string[] StoreUpdateAllowDomains =
    [
        "clients2.google.com",
        "edge.microsoft.com",
        "addons.mozilla.org",
    ];

    private static readonly string[] UserNativeHostSubKeys =
    [
        $@"SOFTWARE\Google\Chrome\NativeMessagingHosts\{NativeMessagingHostName}",
        $@"SOFTWARE\Microsoft\Edge\NativeMessagingHosts\{NativeMessagingHostName}",
        $@"SOFTWARE\BraveSoftware\Brave-Browser\NativeMessagingHosts\{NativeMessagingHostName}",
        $@"SOFTWARE\Vivaldi\NativeMessagingHosts\{NativeMessagingHostName}",
        $@"SOFTWARE\Mozilla\NativeMessagingHosts\{NativeMessagingHostName}",
    ];

    /// <summary>A single site rule entry with explicit exact-host vs whole-site semantics.</summary>
    public sealed record BrowserSiteRulePattern(string Raw, bool ExactHost = true);

    /// <summary>Options controlling OS baseline policy enforcement and loophole lockdown.</summary>
    public sealed record BrowserPolicyOptions(
        bool FilteringActive = false,
        bool WebsiteAllowlistOnly = false,
        IReadOnlyList<string>? AllowUrls = null,
        bool BlockOtherExtensions = false,
        string? ChromiumExtensionId = null,
        string? EdgeExtensionId = null);

    /// <summary>Structured per-family apply result for honest protection telemetry and retry gating.</summary>
    public sealed record BrowserPolicyApplyResult(
        bool ChromiumOk,
        bool FirefoxOk,
        string? ErrorSummary)
    {
        public bool AllOk => ChromiumOk && FirefoxOk;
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

    private static bool SyncNumberedStringSubKey(RegistryKey parentKey, string subKeyName, IReadOnlyList<string> values)
    {
        if (values.Count == 0)
        {
            using var existingSub = parentKey.OpenSubKey(subKeyName, writable: false);
            if (existingSub is null)
            {
                return false;
            }

            existingSub.Dispose();
            parentKey.DeleteSubKeyTree(subKeyName, throwOnMissingSubKey: false);
            return true;
        }

        using var subKey = parentKey.CreateSubKey(subKeyName);
        if (subKey is null)
        {
            return false;
        }

        var existingNames = subKey.GetValueNames();
        var matches = existingNames.Length == values.Count;
        if (matches)
        {
            for (var i = 0; i < values.Count; i++)
            {
                if (!string.Equals(subKey.GetValue((i + 1).ToString()) as string, values[i], StringComparison.Ordinal))
                {
                    matches = false;
                    break;
                }
            }
        }

        if (matches)
        {
            return false;
        }

        foreach (var valName in existingNames)
        {
            subKey.DeleteValue(valName, throwOnMissingValue: false);
        }

        for (var i = 0; i < values.Count; i++)
        {
            subKey.SetValue((i + 1).ToString(), values[i], RegistryValueKind.String);
        }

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
                if (forceKey is null) continue;

                foreach (var valName in forceKey.GetValueNames())
                {
                    if (forceKey.GetValue(valName) is string s
                        && (string.Equals(s, LegacyLoopbackExtensionEntry, StringComparison.OrdinalIgnoreCase)
                            || s.Contains("127.0.0.1:37846", StringComparison.OrdinalIgnoreCase)
                            || s.Contains(LegacyLoopbackExtensionId, StringComparison.OrdinalIgnoreCase)))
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

    /// <summary>
    /// Backwards-compatible overload. OS baseline policies are kept permanently active
    /// even when a browser MV3 extension / NativeHost is connected.
    /// </summary>
    public static void ApplyUrlBlocklist(
        IEnumerable<string> rawUrls,
        IReadOnlySet<string>? connectedExtensionBrowsers = null)
    {
        _ = connectedExtensionBrowsers;
        var entries = (rawUrls ?? Enumerable.Empty<string>())
            .Where(u => !string.IsNullOrWhiteSpace(u))
            .Select(u => new BrowserSiteRulePattern(u, ExactHost: true))
            .ToList();

        _ = ApplyUrlBlocklistDetailed(
            entries,
            new BrowserPolicyOptions(FilteringActive: entries.Count > 0));
    }

    /// <summary>
    /// Applies permanent OS baseline browser policies (URLBlocklist/URLAllowlist, Firefox
    /// WebsiteFilter\Block and WebsiteFilter\Exceptions numbered REG_SZ subkeys, anti-escape
    /// lockdown, optional ExtensionInstallBlocklist) while tracking ownership of every
    /// pre-existing value in <see cref="PolicyOwnershipStore"/>. Never writes DoH/QUIC overrides
    /// and never clears policies just because NativeHost connected.
    /// </summary>
    public static BrowserPolicyApplyResult ApplyUrlBlocklistDetailed(
        IEnumerable<BrowserSiteRulePattern> rules,
        BrowserPolicyOptions options,
        RegistryKey? rootKeyOverride = null,
        string hiveLabel = "HKLM",
        PolicyOwnershipStore? ownershipStoreOverride = null)
    {
        var rootKey = rootKeyOverride ?? Registry.LocalMachine;
        var store = ownershipStoreOverride ?? OwnershipStore;
        var ruleList = (rules ?? Enumerable.Empty<BrowserSiteRulePattern>())
            .Where(r => !string.IsNullOrWhiteSpace(r.Raw))
            .ToList();
        var allowRaw = (options.AllowUrls ?? Array.Empty<string>())
            .Where(u => !string.IsNullOrWhiteSpace(u))
            .ToList();

        var chromiumBlockPatterns = options.WebsiteAllowlistOnly
            ? new List<string> { "*" }
            : ruleList
                .SelectMany(r => ToBrowserPatterns(r.Raw, r.ExactHost))
                .Where(p => !string.IsNullOrWhiteSpace(p))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();

        var chromiumAllowPatterns = allowRaw
            .SelectMany(u => ToBrowserPatterns(u, exactHost: false))
            .Where(p => !string.IsNullOrWhiteSpace(p))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();

        var firefoxBlockPatterns = options.WebsiteAllowlistOnly
            ? new List<string> { "*://*/*" }
            : ruleList
                .SelectMany(r => ToFirefoxPatterns(r.Raw, r.ExactHost))
                .Where(p => !string.IsNullOrWhiteSpace(p))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .Take(FirefoxMaxFilterEntries)
                .ToList();

        var firefoxAllowPatterns = allowRaw
            .SelectMany(u => ToFirefoxPatterns(u, exactHost: false))
            .Where(p => !string.IsNullOrWhiteSpace(p))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Take(FirefoxMaxFilterEntries)
            .ToList();

        var blocklistActive = options.WebsiteAllowlistOnly || chromiumBlockPatterns.Count > 0 || firefoxBlockPatterns.Count > 0;
        if (blocklistActive)
        {
            foreach (var storeDomain in StoreUpdateAllowDomains)
            {
                if (!chromiumAllowPatterns.Contains(storeDomain, StringComparer.OrdinalIgnoreCase))
                {
                    chromiumAllowPatterns.Add(storeDomain);
                }

                foreach (var ffPat in ToFirefoxPatterns(storeDomain, exactHost: false))
                {
                    if (!firefoxAllowPatterns.Contains(ffPat, StringComparer.OrdinalIgnoreCase)
                        && firefoxAllowPatterns.Count < FirefoxMaxFilterEntries)
                    {
                        firefoxAllowPatterns.Add(ffPat);
                    }
                }
            }
        }

        var filteringActive = options.FilteringActive
            || options.WebsiteAllowlistOnly
            || chromiumBlockPatterns.Count > 0
            || firefoxBlockPatterns.Count > 0
            || chromiumAllowPatterns.Count > 0
            || firefoxAllowPatterns.Count > 0;

        var changed = false;
        var chromiumOk = true;
        var firefoxOk = true;
        var errors = new List<string>();

        // 1. Apply to Chromium browsers (Chrome, Edge, Brave, Opera, Vivaldi)
        foreach (var (basePath, browserKey) in ChromiumPolicyTargets)
        {
            try
            {
                changed |= ApplyChromiumTarget(
                    rootKey,
                    hiveLabel,
                    store,
                    basePath,
                    browserKey,
                    filteringActive,
                    chromiumBlockPatterns,
                    chromiumAllowPatterns,
                    options);
            }
            catch (Exception ex)
            {
                chromiumOk = false;
                errors.Add($"{browserKey}: {ex.Message}");
                Logger?.LogWarning(ex, "ApplyUrlBlocklistDetailed failed for {Path}", basePath);
            }
        }

        // 2. Apply to Mozilla Firefox (WebsiteFilter\Block & Exceptions as numbered REG_SZ subkeys)
        try
        {
            changed |= ApplyFirefoxTarget(
                rootKey,
                hiveLabel,
                store,
                filteringActive,
                firefoxBlockPatterns,
                firefoxAllowPatterns);
        }
        catch (Exception ex)
        {
            firefoxOk = false;
            errors.Add($"firefox: {ex.Message}");
            Logger?.LogWarning(ex, "ApplyUrlBlocklistDetailed failed for Firefox");
        }

        if (changed && rootKeyOverride is null)
        {
            TryRefreshPolicy();
        }

        return new BrowserPolicyApplyResult(
            ChromiumOk: chromiumOk,
            FirefoxOk: firefoxOk,
            ErrorSummary: errors.Count > 0 ? string.Join("; ", errors) : null);
    }

    private static bool ReleaseLegacyChromiumNetworkPolicies(
        RegistryKey rootKey,
        string hiveLabel,
        PolicyOwnershipStore store,
        string basePath)
    {
        var changed = false;
        var dohKeyId = PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "DnsOverHttpsMode");
        var quicKeyId = PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "QuicAllowed");

        changed |= store.RestoreAndReleaseValue(dohKeyId, rootKey, basePath, "DnsOverHttpsMode");
        changed |= store.RestoreAndReleaseValue(quicKeyId, rootKey, basePath, "QuicAllowed");

        // If unowned leftovers match GuardPulse's historical values, remove them without
        // disturbing unrelated enterprise/admin settings.
        using var existing = rootKey.OpenSubKey(basePath, writable: true);
        if (existing is not null)
        {
            if (existing.GetValue("DnsOverHttpsMode") is string doh
                && string.Equals(doh, "off", StringComparison.OrdinalIgnoreCase))
            {
                existing.DeleteValue("DnsOverHttpsMode", throwOnMissingValue: false);
                changed = true;
            }

            if (existing.GetValue("QuicAllowed") is int quic && quic == 0)
            {
                existing.DeleteValue("QuicAllowed", throwOnMissingValue: false);
                changed = true;
            }
        }

        return changed;
    }

    private static bool ApplyChromiumTarget(
        RegistryKey rootKey,
        string hiveLabel,
        PolicyOwnershipStore store,
        string basePath,
        string browserKey,
        bool filteringActive,
        IReadOnlyList<string> blockPatterns,
        IReadOnlyList<string> allowPatterns,
        BrowserPolicyOptions options)
    {
        var changed = false;
        var isEdge = string.Equals(browserKey, "edge", StringComparison.OrdinalIgnoreCase);
        var isBrave = string.Equals(browserKey, "brave", StringComparison.OrdinalIgnoreCase);

        // Never write DnsOverHttpsMode or QuicAllowed — restore/remove any prior GuardPulse values.
        changed |= ReleaseLegacyChromiumNetworkPolicies(rootKey, hiveLabel, store, basePath);

        if (!filteringActive)
        {
            if (isEdge)
            {
                changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "IncognitoModeAvailability"), rootKey, basePath, "IncognitoModeAvailability");
                changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "InPrivateModeAvailability"), rootKey, basePath, "InPrivateModeAvailability");
                changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "BrowserAddProfileEnabled"), rootKey, basePath, "BrowserAddProfileEnabled");
            }
            else
            {
                changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "IncognitoModeAvailability"), rootKey, basePath, "IncognitoModeAvailability");
                changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "BrowserAddPersonEnabled"), rootKey, basePath, "BrowserAddPersonEnabled");
            }
            changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "BrowserGuestModeEnabled"), rootKey, basePath, "BrowserGuestModeEnabled");
            changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "ExtensionDeveloperModeSettings"), rootKey, basePath, "ExtensionDeveloperModeSettings");
            changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "DeveloperToolsAvailability"), rootKey, basePath, "DeveloperToolsAvailability");
            changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "NativeHostsExecutablesLaunchDirectly"), rootKey, basePath, "NativeHostsExecutablesLaunchDirectly");
            if (isBrave)
            {
                changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "TorDisabled"), rootKey, basePath, "TorDisabled");
                changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "BraveVPNDisabled"), rootKey, basePath, "BraveVPNDisabled");
            }
            changed |= store.RestoreAndReleaseSubKey(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, $@"{basePath}\URLBlocklist"), rootKey, $@"{basePath}\URLBlocklist");
            changed |= store.RestoreAndReleaseSubKey(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, $@"{basePath}\URLAllowlist"), rootKey, $@"{basePath}\URLAllowlist");
        }
        else
        {
            using var existingBase = rootKey.OpenSubKey(basePath, writable: false);
            if (isEdge)
            {
                store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "InPrivateModeAvailability"), existingBase, "InPrivateModeAvailability");
                store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "BrowserAddProfileEnabled"), existingBase, "BrowserAddProfileEnabled");
            }
            else
            {
                store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "IncognitoModeAvailability"), existingBase, "IncognitoModeAvailability");
                store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "BrowserAddPersonEnabled"), existingBase, "BrowserAddPersonEnabled");
            }
            store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "BrowserGuestModeEnabled"), existingBase, "BrowserGuestModeEnabled");
            store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "ExtensionDeveloperModeSettings"), existingBase, "ExtensionDeveloperModeSettings");
            store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "DeveloperToolsAvailability"), existingBase, "DeveloperToolsAvailability");
            store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "NativeHostsExecutablesLaunchDirectly"), existingBase, "NativeHostsExecutablesLaunchDirectly");
            if (isBrave)
            {
                store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "TorDisabled"), existingBase, "TorDisabled");
                store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "BraveVPNDisabled"), existingBase, "BraveVPNDisabled");
            }
            existingBase?.Dispose();

            store.SaveSubKeyBaselineIfUnowned(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, $@"{basePath}\URLBlocklist"), rootKey, $@"{basePath}\URLBlocklist");
            if (allowPatterns.Count > 0)
            {
                store.SaveSubKeyBaselineIfUnowned(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, $@"{basePath}\URLAllowlist"), rootKey, $@"{basePath}\URLAllowlist");
            }

            using var baseKey = rootKey.CreateSubKey(basePath);
            if (baseKey is null)
            {
                throw new InvalidOperationException($"Could not open/create registry key {hiveLabel}\\{basePath}");
            }

            // Anti-escape locks while website filtering is active (no DoH/QUIC overrides).
            changed |= SetDWordIfChanged(baseKey, "BrowserGuestModeEnabled", 0);
            changed |= SetDWordIfChanged(baseKey, "ExtensionDeveloperModeSettings", 1);
            changed |= SetDWordIfChanged(baseKey, "DeveloperToolsAvailability", 0);
            changed |= SetDWordIfChanged(baseKey, "NativeHostsExecutablesLaunchDirectly", 1);
            if (isEdge)
            {
                changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "IncognitoModeAvailability"), rootKey, basePath, "IncognitoModeAvailability");
                changed |= SetDWordIfChanged(baseKey, "InPrivateModeAvailability", 1);
                changed |= SetDWordIfChanged(baseKey, "BrowserAddProfileEnabled", 0);
            }
            else
            {
                changed |= SetDWordIfChanged(baseKey, "IncognitoModeAvailability", 1);
                changed |= SetDWordIfChanged(baseKey, "BrowserAddPersonEnabled", 0);
            }
            if (isBrave)
            {
                changed |= SetDWordIfChanged(baseKey, "TorDisabled", 1);
                changed |= SetDWordIfChanged(baseKey, "BraveVPNDisabled", 1);
            }

            changed |= SyncNumberedStringSubKey(baseKey, "URLBlocklist", blockPatterns);
            if (allowPatterns.Count > 0)
            {
                changed |= SyncNumberedStringSubKey(baseKey, "URLAllowlist", allowPatterns);
            }
            else
            {
                changed |= store.RestoreAndReleaseSubKey(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, $@"{basePath}\URLAllowlist"), rootKey, $@"{basePath}\URLAllowlist");
            }
        }

        // ExtensionInstallBlocklist (managed independently by blockOtherExtensions flag)
        var extBlockPath = $@"{basePath}\ExtensionInstallBlocklist";
        var extAllowPath = $@"{basePath}\ExtensionInstallAllowlist";
        var extId = isEdge ? (options.EdgeExtensionId ?? options.ChromiumExtensionId) : options.ChromiumExtensionId;
        var validExtId = IsValidChromiumExtensionId(extId) ? extId!.Trim() : null;

        if (options.BlockOtherExtensions)
        {
            store.SaveSubKeyBaselineIfUnowned(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, extBlockPath), rootKey, extBlockPath);
            using var baseKey = rootKey.CreateSubKey(basePath);
            if (baseKey is not null)
            {
                changed |= SyncNumberedStringSubKey(baseKey, "ExtensionInstallBlocklist", new[] { "*" });
                if (validExtId is not null)
                {
                    store.SaveSubKeyBaselineIfUnowned(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, extAllowPath), rootKey, extAllowPath);
                    changed |= EnsureValueInNumberedSubKey(baseKey, "ExtensionInstallAllowlist", validExtId);
                }
            }
        }
        else
        {
            changed |= store.RestoreAndReleaseSubKey(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, extBlockPath), rootKey, extBlockPath);
        }

        return changed;
    }

    private static bool EnsureValueInNumberedSubKey(RegistryKey parentKey, string subKeyName, string value)
    {
        using var subKey = parentKey.CreateSubKey(subKeyName);
        if (subKey is null) return false;

        var existingNames = subKey.GetValueNames();
        var maxIdx = 0;
        foreach (var name in existingNames)
        {
            if (string.Equals(subKey.GetValue(name) as string, value, StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }
            if (int.TryParse(name, out var idx) && idx > maxIdx)
            {
                maxIdx = idx;
            }
        }

        subKey.SetValue((maxIdx + 1).ToString(), value, RegistryValueKind.String);
        return true;
    }

    private static bool EnsureValueInForcelistAtIndex(RegistryKey parentKey, string subKeyName, int startIndex, string value)
    {
        using var subKey = parentKey.CreateSubKey(subKeyName);
        if (subKey is null) return false;

        var existingNames = subKey.GetValueNames();
        foreach (var name in existingNames)
        {
            if (string.Equals(subKey.GetValue(name) as string, value, StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }
        }

        var idx = startIndex;
        var existingSet = new HashSet<string>(existingNames, StringComparer.OrdinalIgnoreCase);
        while (existingSet.Contains(idx.ToString()))
        {
            idx++;
        }

        subKey.SetValue(idx.ToString(), value, RegistryValueKind.String);
        return true;
    }

    private static bool ReleaseLegacyFirefoxDohPolicy(
        RegistryKey rootKey,
        string hiveLabel,
        PolicyOwnershipStore store)
    {
        var changed = false;
        var dohSubKeyPath = $@"{FirefoxPolicyPath}\{FirefoxDohSubKeyName}";

        changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "DNSOverHTTPS"), rootKey, FirefoxPolicyPath, "DNSOverHTTPS");
        changed |= store.RestoreAndReleaseSubKey(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, dohSubKeyPath), rootKey, dohSubKeyPath);

        // Delete unowned legacy DNSOverHTTPS subkey only if it matches GuardPulse's historical values.
        using (var dohSub = rootKey.OpenSubKey(dohSubKeyPath, writable: false))
        {
            if (dohSub is not null
                && dohSub.GetValue("Enabled") is int enabled && enabled == 0
                && dohSub.GetValue("Locked") is int locked && locked == 1)
            {
                dohSub.Dispose();
                rootKey.DeleteSubKeyTree(dohSubKeyPath, throwOnMissingSubKey: false);
                changed = true;
            }
        }

        return changed;
    }

    private static bool ApplyFirefoxTarget(
        RegistryKey rootKey,
        string hiveLabel,
        PolicyOwnershipStore store,
        bool filteringActive,
        IReadOnlyList<string> blockPatterns,
        IReadOnlyList<string> allowPatterns)
    {
        var changed = false;
        var filterSubKeyPath = $@"{FirefoxPolicyPath}\{FirefoxWebsiteFilterSubKeyName}";
        var legacyAllowSubKeyPath = $@"{filterSubKeyPath}\Allow";
        var exceptionsSubKeyPath = $@"{filterSubKeyPath}\Exceptions";

        // Never write Firefox DNSOverHTTPS — restore/remove any prior GuardPulse values.
        changed |= ReleaseLegacyFirefoxDohPolicy(rootKey, hiveLabel, store);

        // Always migrate away from stale WebsiteFilter\Allow (Mozilla schema requires Exceptions).
        changed |= store.RestoreAndReleaseSubKey(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, legacyAllowSubKeyPath), rootKey, legacyAllowSubKeyPath);
        using (var staleAllow = rootKey.OpenSubKey(legacyAllowSubKeyPath, writable: false))
        {
            if (staleAllow is not null)
            {
                staleAllow.Dispose();
                rootKey.DeleteSubKeyTree(legacyAllowSubKeyPath, throwOnMissingSubKey: false);
                changed = true;
            }
        }

        if (!filteringActive)
        {
            changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "DisablePrivateBrowsing"), rootKey, FirefoxPolicyPath, "DisablePrivateBrowsing");
            changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "DisableSafeMode"), rootKey, FirefoxPolicyPath, "DisableSafeMode");
            changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "BlockAboutConfig"), rootKey, FirefoxPolicyPath, "BlockAboutConfig");
            changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "BlockAboutProfiles"), rootKey, FirefoxPolicyPath, "BlockAboutProfiles");
            changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "IPProtectionAvailable"), rootKey, FirefoxPolicyPath, "IPProtectionAvailable");
            changed |= store.RestoreAndReleaseSubKey(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, $@"{filterSubKeyPath}\Block"), rootKey, $@"{filterSubKeyPath}\Block");
            changed |= store.RestoreAndReleaseSubKey(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, exceptionsSubKeyPath), rootKey, exceptionsSubKeyPath);

            // Remove empty WebsiteFilter container only if no values or subkeys remain.
            using var filterCheck = rootKey.OpenSubKey(filterSubKeyPath, writable: false);
            if (filterCheck is not null && filterCheck.ValueCount == 0 && filterCheck.SubKeyCount == 0)
            {
                filterCheck.Dispose();
                rootKey.DeleteSubKey(filterSubKeyPath, throwOnMissingSubKey: false);
                changed = true;
            }

            return changed;
        }

        using var existingBase = rootKey.OpenSubKey(FirefoxPolicyPath, writable: false);
        store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "DisablePrivateBrowsing"), existingBase, "DisablePrivateBrowsing");
        store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "DisableSafeMode"), existingBase, "DisableSafeMode");
        store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "BlockAboutConfig"), existingBase, "BlockAboutConfig");
        store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "BlockAboutProfiles"), existingBase, "BlockAboutProfiles");
        store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, FirefoxPolicyPath, "IPProtectionAvailable"), existingBase, "IPProtectionAvailable");
        existingBase?.Dispose();

        store.SaveSubKeyBaselineIfUnowned(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, $@"{filterSubKeyPath}\Block"), rootKey, $@"{filterSubKeyPath}\Block");
        if (allowPatterns.Count > 0)
        {
            store.SaveSubKeyBaselineIfUnowned(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, exceptionsSubKeyPath), rootKey, exceptionsSubKeyPath);
        }

        using var ffBase = rootKey.CreateSubKey(FirefoxPolicyPath);
        if (ffBase is null)
        {
            throw new InvalidOperationException($"Could not open/create registry key {hiveLabel}\\{FirefoxPolicyPath}");
        }

        changed |= SetDWordIfChanged(ffBase, "DisablePrivateBrowsing", 1);
        changed |= SetDWordIfChanged(ffBase, "DisableSafeMode", 1);
        changed |= SetDWordIfChanged(ffBase, "BlockAboutConfig", 1);
        changed |= SetDWordIfChanged(ffBase, "BlockAboutProfiles", 1);
        changed |= SetDWordIfChanged(ffBase, "IPProtectionAvailable", 0);
        changed |= WriteFirefoxWebsiteFilter(ffBase, blockPatterns, allowPatterns);

        if (allowPatterns.Count == 0)
        {
            changed |= store.RestoreAndReleaseSubKey(PolicyOwnershipStore.MakeSubKeyKey(hiveLabel, exceptionsSubKeyPath), rootKey, exceptionsSubKeyPath);
        }

        return changed;
    }

    /// <summary>
    /// Writes Firefox <c>WebsiteFilter\Block</c> and <c>WebsiteFilter\Exceptions</c> as subkeys
    /// with numbered <c>REG_SZ</c> values (<c>"1"</c>, <c>"2"</c>, ...), capped at 1000 entries,
    /// deletes any stale <c>WebsiteFilter\Allow</c> subkey, and deletes any legacy
    /// <c>REG_MULTI_SZ</c> values directly under <c>WebsiteFilter</c>.
    /// </summary>
    public static bool WriteFirefoxWebsiteFilter(
        RegistryKey ffBaseKey,
        IReadOnlyList<string> blockPatterns,
        IReadOnlyList<string> allowPatterns)
    {
        var cappedBlock = (blockPatterns ?? Array.Empty<string>())
            .Where(p => !string.IsNullOrWhiteSpace(p))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Take(FirefoxMaxFilterEntries)
            .ToList();
        var cappedExceptions = (allowPatterns ?? Array.Empty<string>())
            .Where(p => !string.IsNullOrWhiteSpace(p))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .Take(FirefoxMaxFilterEntries)
            .ToList();

        var changed = false;
        using var existingFilter = ffBaseKey.OpenSubKey(FirefoxWebsiteFilterSubKeyName, writable: true);
        if (existingFilter is not null)
        {
            // Clean up legacy REG_MULTI_SZ Block/Allow/Exceptions values directly under WebsiteFilter.
            foreach (var legacyValue in new[] { "Block", "Allow", "Exceptions" })
            {
                if (existingFilter.GetValue(legacyValue) is not null)
                {
                    existingFilter.DeleteValue(legacyValue, throwOnMissingValue: false);
                    changed = true;
                }
            }

            // Delete stale WebsiteFilter\Allow subkey (replaced by Exceptions).
            using var staleAllow = existingFilter.OpenSubKey("Allow", writable: false);
            if (staleAllow is not null)
            {
                staleAllow.Dispose();
                existingFilter.DeleteSubKeyTree("Allow", throwOnMissingSubKey: false);
                changed = true;
            }

            if (cappedBlock.Count == 0 && cappedExceptions.Count == 0)
            {
                changed |= SyncNumberedStringSubKey(existingFilter, "Block", Array.Empty<string>());
                changed |= SyncNumberedStringSubKey(existingFilter, "Exceptions", Array.Empty<string>());
                if (existingFilter.ValueCount == 0 && existingFilter.SubKeyCount == 0)
                {
                    existingFilter.Dispose();
                    ffBaseKey.DeleteSubKey(FirefoxWebsiteFilterSubKeyName, throwOnMissingSubKey: false);
                    return true;
                }
                return changed;
            }
        }
        else if (cappedBlock.Count == 0 && cappedExceptions.Count == 0)
        {
            return false;
        }

        using var filterKey = ffBaseKey.CreateSubKey(FirefoxWebsiteFilterSubKeyName);
        if (filterKey is null)
        {
            return changed;
        }

        foreach (var legacyValue in new[] { "Block", "Allow", "Exceptions" })
        {
            if (filterKey.GetValue(legacyValue) is not null)
            {
                filterKey.DeleteValue(legacyValue, throwOnMissingValue: false);
                changed = true;
            }
        }

        using (var staleAllow = filterKey.OpenSubKey("Allow", writable: false))
        {
            if (staleAllow is not null)
            {
                staleAllow.Dispose();
                filterKey.DeleteSubKeyTree("Allow", throwOnMissingSubKey: false);
                changed = true;
            }
        }

        changed |= SyncNumberedStringSubKey(filterKey, "Block", cappedBlock);
        changed |= SyncNumberedStringSubKey(filterKey, "Exceptions", cappedExceptions);
        return changed;
    }

    private static void TryRefreshPolicy()
    {
        Logger?.LogDebug("Skipping RefreshPolicyEx; dynamic browser policies rely on browser IPC / natural refresh.");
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
    /// Chromium URLBlocklist grammar (components/url_matcher/url_util.cc):
    /// a BARE host sets match_subdomains=true (host + ALL subdomains), while a
    /// LEADING DOT sets match_subdomains=false (exact host only).
    /// </summary>
    public static IReadOnlyList<string> ToBrowserPatterns(string raw) =>
        ToBrowserPatterns(raw, exactHost: true);

    public static IReadOnlyList<string> ToBrowserPatterns(string raw, bool exactHost)
    {
        var s = ToBrowserPattern(raw);
        if (string.IsNullOrWhiteSpace(s)) return Array.Empty<string>();
        if (!s.Contains('/'))
        {
            if (!exactHost)
            {
                return new[] { s };
            }

            return s.StartsWith("www.", StringComparison.OrdinalIgnoreCase)
                ? new[] { "." + s }
                : new[] { "." + s, ".www." + s };
        }

        if (s.Contains('?'))
        {
            return new[] { s };
        }

        return s.EndsWith("/*", StringComparison.Ordinal) ? new[] { s } : new[] { s, s + "/*" };
    }

    /// <summary>
    /// Firefox WebsiteFilter match patterns:
    /// whole-site emits <c>*://*.host/*</c> and <c>*://host/*</c>;
    /// exact-host emits <c>*://host/*</c> and <c>*://www.host/*</c>.
    /// </summary>
    public static IReadOnlyList<string> ToFirefoxPatterns(string raw) =>
        ToFirefoxPatterns(raw, exactHost: true);

    public static IReadOnlyList<string> ToFirefoxPatterns(string raw, bool exactHost)
    {
        var s = ToBrowserPattern(raw);
        if (string.IsNullOrWhiteSpace(s)) return Array.Empty<string>();
        if (!s.Contains('/'))
        {
            if (exactHost)
            {
                return s.StartsWith("www.", StringComparison.OrdinalIgnoreCase)
                    ? new[] { $"*://{s}/*" }
                    : new[] { $"*://{s}/*", $"*://www.{s}/*" };
            }

            return s.StartsWith("www.", StringComparison.OrdinalIgnoreCase)
                ? new[] { $"*://{s}/*" }
                : new[] { $"*://*.{s}/*", $"*://{s}/*" };
        }

        return (s.EndsWith("*", StringComparison.Ordinal) || s.Contains('?'))
            ? new[] { $"*://{s}" }
            : new[] { $"*://{s}*" };
    }

    /// <summary>
    /// Normalizes a site/URL entry for browser policies: strips scheme and leading wildcards,
    /// lowercases ONLY the hostname segment (before the first <c>/</c> or <c>?</c>), and
    /// preserves path and query case verbatim.
    /// </summary>
    public static string ToBrowserPattern(string raw)
    {
        var s = raw.Trim();
        if (string.IsNullOrWhiteSpace(s)) return "";

        if (s.StartsWith("http://", StringComparison.OrdinalIgnoreCase)) s = s.Substring(7);
        else if (s.StartsWith("https://", StringComparison.OrdinalIgnoreCase)) s = s.Substring(8);

        s = s.TrimStart('*', '.', '/').TrimEnd('/');
        if (string.IsNullOrWhiteSpace(s)) return "";

        var splitIdx = s.IndexOfAny(['/', '?']);
        if (splitIdx < 0)
        {
            return s.TrimEnd('.').ToLowerInvariant();
        }

        var host = s[..splitIdx].TrimEnd('.').ToLowerInvariant();
        var rest = s[splitIdx..];
        if (string.IsNullOrEmpty(host)) return "";
        return host + rest;
    }

    /// <summary>
    /// Builds the per-tab rule set for real-time tab enforcement, separating exact-host
    /// custom domains, subdomain-walking domains, and case-preserving path entries.
    /// </summary>
    public static (IReadOnlyList<string> ExactDomains, IReadOnlyList<string> Domains, IReadOnlyList<string> Paths)
        BuildTabRules(IEnumerable<string> customEntries, IEnumerable<string> categoryDomains) =>
        BuildTabRules(customEntries, wholeSiteEntries: Array.Empty<string>(), categoryDomains);

    public static (IReadOnlyList<string> ExactDomains, IReadOnlyList<string> Domains, IReadOnlyList<string> Paths)
        BuildTabRules(
            IEnumerable<string> exactEntries,
            IEnumerable<string> wholeSiteEntries,
            IEnumerable<string> categoryDomains)
    {
        var exactDomains = new SortedSet<string>(StringComparer.OrdinalIgnoreCase);
        var domains = new SortedSet<string>(StringComparer.OrdinalIgnoreCase);
        var paths = new SortedSet<string>(StringComparer.OrdinalIgnoreCase);

        void AddEntry(string raw, bool exactHost)
        {
            if (string.IsNullOrWhiteSpace(raw)) return;
            var entry = raw.Trim();
            if (entry.StartsWith("http://", StringComparison.OrdinalIgnoreCase)) entry = entry[7..];
            else if (entry.StartsWith("https://", StringComparison.OrdinalIgnoreCase)) entry = entry[8..];
            var slash = entry.IndexOf('/');
            var host = (slash >= 0 ? entry[..slash] : entry).TrimEnd('.').TrimStart('.').ToLowerInvariant();
            var prefix = slash >= 0 ? entry[slash..] : "";
            var q = prefix.IndexOf('?');
            if (q >= 0) prefix = prefix[..q];
            if (prefix.Length <= 1) prefix = "";
            if (host.Length == 0 || host.Length > 253 || host.Contains("..", StringComparison.Ordinal)) return;
            if (!HostCharsValid(host)) return;
            if (prefix.Length > 0)
            {
                paths.Add(host + prefix);
            }
            else if (exactHost)
            {
                exactDomains.Add(host);
            }
            else
            {
                domains.Add(host);
            }
        }

        foreach (var raw in exactEntries ?? Enumerable.Empty<string>())
        {
            AddEntry(raw, exactHost: true);
        }

        foreach (var raw in wholeSiteEntries ?? Enumerable.Empty<string>())
        {
            AddEntry(raw, exactHost: false);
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
    /// Enforces or restores Google SafeSearch (<c>ForceGoogleSafeSearch = 1</c>) and YouTube
    /// Restricted Mode (<c>ForceYouTubeRestrict = 1</c>) across Chromium-based browsers
    /// using <see cref="PolicyOwnershipStore"/>. Returns true when all targets succeeded.
    /// </summary>
    public static bool ApplySafeSearchPolicies(
        bool enabled,
        RegistryKey? rootKeyOverride = null,
        string hiveLabel = "HKLM",
        PolicyOwnershipStore? ownershipStoreOverride = null)
    {
        var rootKey = rootKeyOverride ?? Registry.LocalMachine;
        var store = ownershipStoreOverride ?? OwnershipStore;
        var changed = false;
        var ok = true;

        foreach (var basePath in ChromiumPolicyPaths)
        {
            try
            {
                if (enabled)
                {
                    using var existing = rootKey.OpenSubKey(basePath, writable: false);
                    store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "ForceGoogleSafeSearch"), existing, "ForceGoogleSafeSearch");
                    store.SaveValueBaselineIfUnowned(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "ForceYouTubeRestrict"), existing, "ForceYouTubeRestrict");
                    existing?.Dispose();

                    using var baseKey = rootKey.CreateSubKey(basePath);
                    if (baseKey is null) continue;
                    changed |= SetDWordIfChanged(baseKey, "ForceGoogleSafeSearch", 1);
                    changed |= SetDWordIfChanged(baseKey, "ForceYouTubeRestrict", 1);
                }
                else
                {
                    changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "ForceGoogleSafeSearch"), rootKey, basePath, "ForceGoogleSafeSearch");
                    changed |= store.RestoreAndReleaseValue(PolicyOwnershipStore.MakeValueKey(hiveLabel, basePath, "ForceYouTubeRestrict"), rootKey, basePath, "ForceYouTubeRestrict");
                }
            }
            catch (Exception ex)
            {
                ok = false;
                Logger?.LogWarning(ex, "ApplySafeSearchPolicies failed for {Path}", basePath);
            }
        }

        if (changed && rootKeyOverride is null)
        {
            TryRefreshPolicy();
        }

        return ok;
    }

    /// <summary>Validates that a string is a 32-character Chromium extension ID and not the dead legacy loopback ID.</summary>
    public static bool IsValidChromiumExtensionId(string? id)
    {
        if (string.IsNullOrWhiteSpace(id)) return false;
        var trimmed = id.Trim();
        if (trimmed.Length != 32) return false;
        if (string.Equals(trimmed, LegacyLoopbackExtensionId, StringComparison.OrdinalIgnoreCase)) return false;
        foreach (var ch in trimmed)
        {
            if (ch is < 'a' or > 'p') return false;
        }
        return true;
    }

    /// <summary>Validates that an extension update URL is a non-loopback HTTPS URL.</summary>
    public static bool IsValidUpdateUrl(string? url)
    {
        if (string.IsNullOrWhiteSpace(url)) return false;
        if (!Uri.TryCreate(url.Trim(), UriKind.Absolute, out var uri)) return false;
        if (!string.Equals(uri.Scheme, "https", StringComparison.OrdinalIgnoreCase)) return false;
        if (uri.IsLoopback) return false;
        if (string.Equals(uri.Host, "127.0.0.1", StringComparison.OrdinalIgnoreCase)
            || string.Equals(uri.Host, "localhost", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }
        return true;
    }

    /// <summary>
    /// Attempts to read a real, non-legacy Chromium extension ID from the installed
    /// <c>com.guardpulse.laptop.host.chrome.json</c> Native Messaging manifest.
    /// </summary>
    public static string? TryReadInstalledChromiumExtensionId(string? baseDirectory = null)
    {
        try
        {
            var dir = string.IsNullOrWhiteSpace(baseDirectory) ? AppContext.BaseDirectory : baseDirectory;
            var manifestPath = Path.Combine(dir, "com.guardpulse.laptop.host.chrome.json");
            if (!File.Exists(manifestPath))
            {
                return null;
            }

            using var doc = JsonDocument.Parse(File.ReadAllText(manifestPath));
            if (!doc.RootElement.TryGetProperty("allowed_origins", out var origins) || origins.ValueKind != JsonValueKind.Array)
            {
                return null;
            }

            foreach (var originEl in origins.EnumerateArray())
            {
                if (originEl.ValueKind != JsonValueKind.String) continue;
                var origin = originEl.GetString() ?? "";
                const string prefix = "chrome-extension://";
                if (!origin.StartsWith(prefix, StringComparison.OrdinalIgnoreCase)) continue;
                var id = origin[prefix.Length..].TrimEnd('/');
                if (IsValidChromiumExtensionId(id))
                {
                    return id;
                }
            }
        }
        catch (Exception ex)
        {
            Logger?.LogDebug(ex, "TryReadInstalledChromiumExtensionId failed");
        }

        return null;
    }

    /// <summary>
    /// Applies browser extension force-install and native messaging allowlist policies across
    /// Chromium browsers (and Firefox <c>policies.json</c>) only when valid, non-legacy,
    /// non-loopback extension IDs/update URLs are supplied.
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

        var validChromeId = IsValidChromiumExtensionId(chromiumExtensionId) ? chromiumExtensionId!.Trim() : null;
        var validEdgeId = IsValidChromiumExtensionId(edgeExtensionId) ? edgeExtensionId!.Trim() : validChromeId;
        var chromeUrlOk = IsValidUpdateUrl(defaultChromiumUpdateUrl);
        var edgeUrlOk = IsValidUpdateUrl(defaultEdgeUpdateUrl);
        var changed = false;

        foreach (var basePath in ChromiumPolicyPaths)
        {
            try
            {
                var isEdge = basePath.Contains("Microsoft\\Edge", StringComparison.OrdinalIgnoreCase);
                var extId = isEdge ? validEdgeId : validChromeId;
                var updateUrl = isEdge ? defaultEdgeUpdateUrl : defaultChromiumUpdateUrl;
                var urlOk = isEdge ? edgeUrlOk : chromeUrlOk;

                if (extId is null || !urlOk)
                {
                    continue;
                }

                using var baseKey = Registry.LocalMachine.CreateSubKey(basePath);
                if (baseKey is null) continue;

                // Native Messaging host allowlist
                using (var nmKey = baseKey.CreateSubKey("NativeMessagingAllowlist"))
                {
                    if (nmKey is not null)
                    {
                        changed |= SetStringIfChanged(nmKey, "1", NativeMessagingHostName);
                    }
                }

                // Track ownership before writing ExtensionInstallForcelist at index "1000"
                // so GuardPulse never collides with user/admin index "1".
                var forcePath = $@"{basePath}\ExtensionInstallForcelist";
                OwnershipStore.SaveSubKeyBaselineIfUnowned(PolicyOwnershipStore.MakeSubKeyKey("HKLM", forcePath), Registry.LocalMachine, forcePath);
                changed |= EnsureValueInForcelistAtIndex(baseKey, "ExtensionInstallForcelist", 1000, $"{extId};{updateUrl}");
            }
            catch (Exception ex)
            {
                Logger?.LogDebug(ex, "ApplyExtensionPolicies failed for {Path}", basePath);
            }
        }

        // Firefox enterprise ExtensionSettings (registry REG_SZ + policies.json) only when a real install URL is configured.
        if (!string.IsNullOrWhiteSpace(firefoxExtensionId) && IsValidUpdateUrl(firefoxInstallUrl))
        {
            var extId = firefoxExtensionId.Trim();
            var installUrl = firefoxInstallUrl!.Trim();
            try
            {
                using var ffBase = Registry.LocalMachine.CreateSubKey(FirefoxPolicyPath);
                if (ffBase is not null)
                {
                    WriteFirefoxExtensionSettingsValue(ffBase, extId, installUrl);
                }
            }
            catch (Exception ex)
            {
                Logger?.LogDebug(ex, "WriteFirefoxExtensionSettingsValue failed");
            }
            ApplyFirefoxPoliciesJson(extId, installUrl);
        }

        if (changed)
        {
            TryRefreshPolicy();
        }
    }

    /// <summary>
    /// Writes Firefox <c>ExtensionSettings</c> as a single-line JSON <c>REG_SZ</c> value after
    /// deleting any conflicting <c>ExtensionSettings</c> subkey (Mozilla Bug 2048696).
    /// </summary>
    public static bool WriteFirefoxExtensionSettingsValue(
        RegistryKey ffBaseKey,
        string firefoxExtensionId,
        string firefoxInstallUrl)
    {
        var changed = false;
        using (var existingSub = ffBaseKey.OpenSubKey("ExtensionSettings", writable: false))
        {
            if (existingSub is not null)
            {
                existingSub.Dispose();
                ffBaseKey.DeleteSubKeyTree("ExtensionSettings", throwOnMissingSubKey: false);
                changed = true;
            }
        }

        var settingsObj = new JsonObject
        {
            [firefoxExtensionId] = new JsonObject
            {
                ["installation_mode"] = "force_installed",
                ["install_url"] = firefoxInstallUrl,
            },
        };
        var singleLineJson = settingsObj.ToJsonString(ServiceJsonContext.RelaxedOptions);
        changed |= SetStringIfChanged(ffBaseKey, "ExtensionSettings", singleLineJson);
        return changed;
    }

    /// <summary>
    /// Returns true only when a valid, non-legacy Chromium extension ID is both configured
    /// and actively force-installed in HKLM <c>ExtensionInstallForcelist</c>.
    /// </summary>
    public static bool IsExtensionForceInstallActive(RegistryKey? rootKeyOverride = null)
    {
        var configuredId = TryReadInstalledChromiumExtensionId();
        if (string.IsNullOrEmpty(configuredId))
        {
            return false;
        }

        var root = rootKeyOverride ?? Registry.LocalMachine;
        foreach (var basePath in ChromiumPolicyPaths)
        {
            try
            {
                using var forceKey = root.OpenSubKey($@"{basePath}\ExtensionInstallForcelist", writable: false);
                if (forceKey is null) continue;
                foreach (var name in forceKey.GetValueNames())
                {
                    if (forceKey.GetValue(name) is string val
                        && val.StartsWith(configuredId + ";", StringComparison.OrdinalIgnoreCase))
                    {
                        return true;
                    }
                }
            }
            catch
            {
                // ignore unreadable policy keys
            }
        }

        return false;
    }

    /// <summary>
    /// Deletes rogue user-level <c>NativeMessagingHosts\com.guardpulse.laptop.host</c> entries
    /// across loaded <c>HKEY_USERS\&lt;SID&gt;</c> hives so a standard user cannot hijack the bridge.
    /// </summary>
    public static int ScrubUserLevelNativeHostHijacks(RegistryKey? usersRootOverride = null)
    {
        var scrubbed = 0;
        var root = usersRootOverride ?? Registry.Users;

        string[] hiveNames;
        try
        {
            hiveNames = usersRootOverride is null
                ? root.GetSubKeyNames()
                : [""];
        }
        catch (Exception ex)
        {
            Logger?.LogDebug(ex, "ScrubUserLevelNativeHostHijacks could not enumerate user hives");
            return 0;
        }

        foreach (var hiveName in hiveNames)
        {
            if (usersRootOverride is null)
            {
                if (hiveName.EndsWith("_Classes", StringComparison.OrdinalIgnoreCase)
                    || string.Equals(hiveName, ".DEFAULT", StringComparison.OrdinalIgnoreCase)
                    || string.Equals(hiveName, "S-1-5-18", StringComparison.OrdinalIgnoreCase)
                    || string.Equals(hiveName, "S-1-5-19", StringComparison.OrdinalIgnoreCase)
                    || string.Equals(hiveName, "S-1-5-20", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }
            }

            foreach (var relativePath in UserNativeHostSubKeys)
            {
                var fullPath = string.IsNullOrEmpty(hiveName) ? relativePath : $@"{hiveName}\{relativePath}";
                try
                {
                    using var existing = root.OpenSubKey(fullPath, writable: false);
                    if (existing is null)
                    {
                        continue;
                    }

                    existing.Dispose();
                    root.DeleteSubKeyTree(fullPath, throwOnMissingSubKey: false);
                    scrubbed++;
                    Logger?.LogWarning("Scrubbed rogue user-level NativeMessagingHosts entry: {Path}", fullPath);
                }
                catch (Exception ex)
                {
                    Logger?.LogDebug(ex, "ScrubUserLevelNativeHostHijacks skipped {Path}", fullPath);
                }
            }
        }

        return scrubbed;
    }

    private static void ApplyFirefoxPoliciesJson(string firefoxExtensionId, string firefoxInstallUrl)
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
                ["ExtensionSettings"] = new JsonObject
                {
                    [firefoxExtensionId] = new JsonObject
                    {
                        ["installation_mode"] = "force_installed",
                        ["install_url"] = firefoxInstallUrl,
                    },
                },
            };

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
        catch (Exception ex)
        {
            Logger?.LogDebug(ex, "ApplyFirefoxPoliciesJson failed");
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
