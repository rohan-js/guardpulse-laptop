using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Runtime.Versioning;
using GuardPulse.Agent.Service;
using Microsoft.Win32;
using Xunit;

[SupportedOSPlatform("windows")]
public class BrowserPolicyManagerTests
{
    [Fact]
    public void ToBrowserPattern_PreservesPath()
    {
        Assert.Equal("youtube.com/shorts", BrowserPolicyManager.ToBrowserPattern("youtube.com/shorts"));
    }

    [Fact]
    public void ToBrowserPattern_LowercasesHostOnlyAndPreservesPathAndQueryCase()
    {
        Assert.Equal(
            "youtube.com/Watch?v=AbCdEf",
            BrowserPolicyManager.ToBrowserPattern("HTTPS://YouTube.COM/Watch?v=AbCdEf"));
        Assert.Equal(
            "example.com/Shorts/MyVideo",
            BrowserPolicyManager.ToBrowserPattern("https://EXAMPLE.COM/Shorts/MyVideo/"));
        Assert.Equal(
            "example.com?Foo=Bar",
            BrowserPolicyManager.ToBrowserPattern("EXAMPLE.COM?Foo=Bar"));
    }

    [Fact]
    public void ToBrowserPattern_KeepsWholeDomain()
    {
        Assert.Equal("youtube.com", BrowserPolicyManager.ToBrowserPattern("youtube.com"));
    }

    [Fact]
    public void ToBrowserPatterns_WholeSite_EmitsBareHost()
    {
        var patterns = BrowserPolicyManager.ToBrowserPatterns("Facebook.COM", exactHost: false);
        Assert.Equal(new[] { "facebook.com" }, patterns);
    }

    [Fact]
    public void ToBrowserPatterns_ExactHost_EmitsDotPrefixedApexAndWww()
    {
        var patterns = BrowserPolicyManager.ToBrowserPatterns("YouTube.com", exactHost: true);
        Assert.Equal(new[] { ".youtube.com", ".www.youtube.com" }, patterns);

        var wwwPatterns = BrowserPolicyManager.ToBrowserPatterns("www.youtube.com", exactHost: true);
        Assert.Equal(new[] { ".www.youtube.com" }, wwwPatterns);
    }

    [Fact]
    public void ToFirefoxPatterns_WholeSite_And_ExactHost()
    {
        Assert.Equal(
            new[] { "*://*.facebook.com/*", "*://facebook.com/*" },
            BrowserPolicyManager.ToFirefoxPatterns("facebook.com", exactHost: false));

        Assert.Equal(
            new[] { "*://youtube.com/*", "*://www.youtube.com/*" },
            BrowserPolicyManager.ToFirefoxPatterns("youtube.com", exactHost: true));
    }

    [Fact]
    public void WriteFirefoxWebsiteFilter_UsesExceptionsSubKey_DeletesLegacyMultiSzAndAllow_AndCapsAt1000()
    {
        var keyPath = $@"Software\GuardPulseTests_{Guid.NewGuid():N}";
        try
        {
            using var ffBase = Registry.CurrentUser.CreateSubKey(keyPath);
            using (var legacyFilter = ffBase.CreateSubKey("WebsiteFilter"))
            {
                legacyFilter.SetValue("Block", new[] { "*://legacy.example/*" }, RegistryValueKind.MultiString);
                legacyFilter.SetValue("Allow", new[] { "*://legacy-allow.example/*" }, RegistryValueKind.MultiString);
                using var staleAllowSub = legacyFilter.CreateSubKey("Allow");
                staleAllowSub.SetValue("1", "*://stale.example/*", RegistryValueKind.String);
            }

            var blockEntries = Enumerable.Range(1, 1_050).Select(i => $"*://site{i}.example/*").ToList();
            var allowEntries = new[] { "*://allowed.example/*" };

            var changed = BrowserPolicyManager.WriteFirefoxWebsiteFilter(ffBase, blockEntries, allowEntries);
            Assert.True(changed);

            using var filter = ffBase.OpenSubKey("WebsiteFilter", writable: false);
            Assert.NotNull(filter);
            Assert.Null(filter!.GetValue("Block"));
            Assert.Null(filter.GetValue("Allow"));
            Assert.Null(filter.GetValue("Exceptions"));
            Assert.Null(filter.OpenSubKey("Allow", writable: false));

            using var blockSub = filter.OpenSubKey("Block", writable: false);
            Assert.NotNull(blockSub);
            Assert.Equal(BrowserPolicyManager.FirefoxMaxFilterEntries, blockSub!.ValueCount);
            Assert.Equal(RegistryValueKind.String, blockSub.GetValueKind("1"));
            Assert.Equal("*://site1.example/*", blockSub.GetValue("1") as string);
            Assert.Equal("*://site1000.example/*", blockSub.GetValue("1000") as string);

            using var exceptionsSub = filter.OpenSubKey("Exceptions", writable: false);
            Assert.NotNull(exceptionsSub);
            Assert.Equal(1, exceptionsSub!.ValueCount);
            Assert.Equal(RegistryValueKind.String, exceptionsSub.GetValueKind("1"));
            Assert.Equal("*://allowed.example/*", exceptionsSub.GetValue("1") as string);
        }
        finally
        {
            Registry.CurrentUser.DeleteSubKeyTree(keyPath, throwOnMissingSubKey: false);
        }
    }

    [Fact]
    public void PolicyOwnershipStore_PreservesAndRestoresPreExistingValues_WithoutTouchingUnowned()
    {
        var tempDir = Path.Combine(Path.GetTempPath(), $"gp-ownership-{Guid.NewGuid():N}");
        var keyPath = $@"Software\GuardPulseTests_{Guid.NewGuid():N}";
        Directory.CreateDirectory(tempDir);
        try
        {
            var storePath = Path.Combine(tempDir, "policy-ownership.json");
            var store = new PolicyOwnershipStore(storePath);

            using (var key = Registry.CurrentUser.CreateSubKey(keyPath))
            {
                key.SetValue("DnsOverHttpsMode", "secure", RegistryValueKind.String);
                key.SetValue("UnrelatedEnterprisePolicy", "keep-me", RegistryValueKind.String);

                var dohId = PolicyOwnershipStore.MakeValueKey("HKCU", keyPath, "DnsOverHttpsMode");
                var quicId = PolicyOwnershipStore.MakeValueKey("HKCU", keyPath, "QuicAllowed");

                Assert.True(store.SaveValueBaselineIfUnowned(dohId, key, "DnsOverHttpsMode"));
                Assert.True(store.SaveValueBaselineIfUnowned(quicId, key, "QuicAllowed"));

                // GuardPulse writes overrides
                key.SetValue("DnsOverHttpsMode", "off", RegistryValueKind.String);
                key.SetValue("QuicAllowed", 0, RegistryValueKind.DWord);

                // Calling save again must NOT overwrite original baseline
                Assert.False(store.SaveValueBaselineIfUnowned(dohId, key, "DnsOverHttpsMode"));
            }

            // Reload from disk to confirm persistence
            var reloaded = new PolicyOwnershipStore(storePath);
            Assert.True(reloaded.RestoreAndReleaseValue(
                PolicyOwnershipStore.MakeValueKey("HKCU", keyPath, "DnsOverHttpsMode"),
                Registry.CurrentUser, keyPath, "DnsOverHttpsMode"));
            Assert.True(reloaded.RestoreAndReleaseValue(
                PolicyOwnershipStore.MakeValueKey("HKCU", keyPath, "QuicAllowed"),
                Registry.CurrentUser, keyPath, "QuicAllowed"));
            Assert.False(reloaded.RestoreAndReleaseValue(
                PolicyOwnershipStore.MakeValueKey("HKCU", keyPath, "UnrelatedEnterprisePolicy"),
                Registry.CurrentUser, keyPath, "UnrelatedEnterprisePolicy"));

            using var verify = Registry.CurrentUser.OpenSubKey(keyPath, writable: false);
            Assert.NotNull(verify);
            Assert.Equal("secure", verify!.GetValue("DnsOverHttpsMode") as string);
            Assert.Null(verify.GetValue("QuicAllowed"));
            Assert.Equal("keep-me", verify.GetValue("UnrelatedEnterprisePolicy") as string);
            Assert.Equal(0, reloaded.OwnedCount);
        }
        finally
        {
            Registry.CurrentUser.DeleteSubKeyTree(keyPath, throwOnMissingSubKey: false);
            try { Directory.Delete(tempDir, recursive: true); } catch { }
        }
    }

    [Fact]
    public void UnsupportedBrowserGuard_ClassifiesKnownAndMetadataCorrectly()
    {
        // Supported browsers are never flagged
        Assert.False(UnsupportedBrowserGuard.IsUnsupportedBrowserByMetadata("chrome.exe", "chrome.exe", "Google Chrome", "Google Chrome"));
        Assert.False(UnsupportedBrowserGuard.IsUnsupportedBrowserByMetadata("msedge.exe", "msedge.exe", "Microsoft Edge", "Microsoft Edge"));
        Assert.False(UnsupportedBrowserGuard.IsUnsupportedBrowserByMetadata("brave.exe", "brave.exe", "Brave Browser", "Brave"));
        Assert.False(UnsupportedBrowserGuard.IsUnsupportedBrowserByMetadata("vivaldi.exe", "vivaldi.exe", "Vivaldi", "Vivaldi"));
        Assert.False(UnsupportedBrowserGuard.IsUnsupportedBrowserByMetadata("firefox.exe", "firefox.exe", "Firefox", "Mozilla Firefox"));

        // Known unsupported/portable browsers
        foreach (var exe in new[]
        {
            "opera.exe", "tor.exe", "waterfox.exe", "librewolf.exe", "arc.exe", "zen.exe",
            "thorium.exe", "ungoogled-chromium.exe", "yandex.exe", "maxthon.exe", "duckduckgo.exe",
            "floorp.exe", "palemoon.exe", "chromium.exe", "cent.exe", "sleipnir.exe", "slimjet.exe",
        })
        {
            Assert.True(UnsupportedBrowserGuard.IsUnsupportedBrowserByMetadata(exe, null, null, null));
        }

        // Renamed portable copy of chrome.exe is caught via OriginalFilename
        Assert.True(UnsupportedBrowserGuard.IsUnsupportedBrowserByMetadata("portable-b.exe", "chrome.exe", "My Tool", "My Tool"));

        // Non-browser Chromium/WebView hosts are excluded
        Assert.False(UnsupportedBrowserGuard.IsUnsupportedBrowserByMetadata("msedgewebview2.exe", "msedgewebview2.exe", "Microsoft Edge WebView2", "Edge"));
        Assert.False(UnsupportedBrowserGuard.IsUnsupportedBrowserByMetadata("discord.exe", "Discord.exe", "Discord", "Discord"));
        Assert.False(UnsupportedBrowserGuard.IsUnsupportedBrowserByMetadata("zcode.exe", "zcode.exe", "ZCode", "ZCode"));
    }

    [Fact]
    public void BrowserPolicyManager_ValidatesExtensionIdsAndUpdateUrls()
    {
        Assert.False(BrowserPolicyManager.IsValidChromiumExtensionId(BrowserPolicyManager.LegacyLoopbackExtensionId));
        Assert.False(BrowserPolicyManager.IsValidChromiumExtensionId("too-short"));
        Assert.True(BrowserPolicyManager.IsValidChromiumExtensionId("abcdefghijklmnopabcdefghijklmnop"));

        Assert.False(BrowserPolicyManager.IsValidUpdateUrl("https://127.0.0.1:37846/updates.xml"));
        Assert.False(BrowserPolicyManager.IsValidUpdateUrl("https://localhost/updates.xml"));
        Assert.False(BrowserPolicyManager.IsValidUpdateUrl("http://clients2.google.com/service/update2/crx"));
        Assert.True(BrowserPolicyManager.IsValidUpdateUrl("https://clients2.google.com/service/update2/crx"));
    }

    [Fact]
    public void ApplyUrlBlocklistDetailed_AllowlistOnly_AntiEscapeLocks_NoDohQuic_And_Restore()
    {
        var tempDir = Path.Combine(Path.GetTempPath(), $"gp-bpm-{Guid.NewGuid():N}");
        var rootSubKey = $@"Software\GuardPulseTests_{Guid.NewGuid():N}";
        Directory.CreateDirectory(tempDir);
        try
        {
            using var testRoot = Registry.CurrentUser.CreateSubKey(rootSubKey);
            var store = new PolicyOwnershipStore(Path.Combine(tempDir, "ownership.json"));

            // Seed a pre-existing admin DoH policy on Chrome (must remain untouched)
            // and legacy GuardPulse overrides on Edge (must be removed) + Firefox (must be removed).
            using (var chromePre = testRoot.CreateSubKey(@"SOFTWARE\Policies\Google\Chrome"))
            {
                chromePre.SetValue("DnsOverHttpsMode", "secure", RegistryValueKind.String);
            }
            using (var edgeLegacy = testRoot.CreateSubKey(@"SOFTWARE\Policies\Microsoft\Edge"))
            {
                edgeLegacy.SetValue("DnsOverHttpsMode", "off", RegistryValueKind.String);
                edgeLegacy.SetValue("QuicAllowed", 0, RegistryValueKind.DWord);
            }
            using (var ffLegacy = testRoot.CreateSubKey(@"SOFTWARE\Policies\Mozilla\Firefox"))
            {
                using var legacyDoh = ffLegacy.CreateSubKey("DNSOverHTTPS");
                legacyDoh.SetValue("Enabled", 0, RegistryValueKind.DWord);
                legacyDoh.SetValue("Locked", 1, RegistryValueKind.DWord);
                using var legacyAllow = ffLegacy.CreateSubKey(@"WebsiteFilter\Allow");
                legacyAllow.SetValue("1", "*://old.example/*", RegistryValueKind.String);
            }

            var validExtId = "abcdefghijklmnopabcdefghijklmnop";
            var res = BrowserPolicyManager.ApplyUrlBlocklistDetailed(
                rules: Array.Empty<BrowserPolicyManager.BrowserSiteRulePattern>(),
                options: new BrowserPolicyManager.BrowserPolicyOptions(
                    FilteringActive: true,
                    WebsiteAllowlistOnly: true,
                    AllowUrls: new[] { "khanacademy.org" },
                    BlockOtherExtensions: true,
                    ChromiumExtensionId: validExtId),
                rootKeyOverride: testRoot,
                hiveLabel: "HKCU_TEST",
                ownershipStoreOverride: store);

            Assert.True(res.AllOk);

            using (var chrome = testRoot.OpenSubKey(@"SOFTWARE\Policies\Google\Chrome", writable: false))
            {
                Assert.NotNull(chrome);
                // Admin DoH value preserved; QuicAllowed never written.
                Assert.Equal("secure", chrome!.GetValue("DnsOverHttpsMode") as string);
                Assert.Null(chrome.GetValue("QuicAllowed"));
                Assert.Equal(1, chrome.GetValue("IncognitoModeAvailability"));
                Assert.Equal(0, chrome.GetValue("BrowserAddPersonEnabled"));
                Assert.Equal(0, chrome.GetValue("BrowserGuestModeEnabled"));
                Assert.Equal(1, chrome.GetValue("ExtensionDeveloperModeSettings"));
                Assert.Equal(0, chrome.GetValue("DeveloperToolsAvailability"));
                Assert.Equal(1, chrome.GetValue("NativeHostsExecutablesLaunchDirectly"));

                using var block = chrome.OpenSubKey("URLBlocklist", writable: false);
                Assert.Equal("*", block?.GetValue("1") as string);

                using var allow = chrome.OpenSubKey("URLAllowlist", writable: false);
                Assert.NotNull(allow);
                var allowValues = allow!.GetValueNames().Select(n => allow.GetValue(n) as string).ToList();
                Assert.Equal("khanacademy.org", allow.GetValue("1") as string);
                Assert.Contains("clients2.google.com", allowValues);
                Assert.Contains("edge.microsoft.com", allowValues);
                Assert.Contains("addons.mozilla.org", allowValues);

                using var extBlock = chrome.OpenSubKey("ExtensionInstallBlocklist", writable: false);
                Assert.Equal("*", extBlock?.GetValue("1") as string);

                using var extAllow = chrome.OpenSubKey("ExtensionInstallAllowlist", writable: false);
                Assert.Equal(validExtId, extAllow?.GetValue("1") as string);
            }

            using (var edge = testRoot.OpenSubKey(@"SOFTWARE\Policies\Microsoft\Edge", writable: false))
            {
                Assert.NotNull(edge);
                Assert.Null(edge!.GetValue("DnsOverHttpsMode"));
                Assert.Null(edge.GetValue("QuicAllowed"));
                Assert.Null(edge.GetValue("IncognitoModeAvailability"));
                Assert.Equal(1, edge.GetValue("InPrivateModeAvailability"));
                Assert.Equal(0, edge.GetValue("BrowserAddProfileEnabled"));
                Assert.Equal(0, edge.GetValue("BrowserGuestModeEnabled"));
                Assert.Equal(1, edge.GetValue("ExtensionDeveloperModeSettings"));
                Assert.Equal(0, edge.GetValue("DeveloperToolsAvailability"));
                Assert.Equal(1, edge.GetValue("NativeHostsExecutablesLaunchDirectly"));
            }

            using (var brave = testRoot.OpenSubKey(@"SOFTWARE\Policies\BraveSoftware\Brave", writable: false))
            {
                Assert.NotNull(brave);
                Assert.Equal(1, brave!.GetValue("IncognitoModeAvailability"));
                Assert.Equal(0, brave.GetValue("BrowserAddPersonEnabled"));
                Assert.Equal(1, brave.GetValue("TorDisabled"));
                Assert.Equal(1, brave.GetValue("BraveVPNDisabled"));
            }

            using (var ff = testRoot.OpenSubKey(@"SOFTWARE\Policies\Mozilla\Firefox", writable: false))
            {
                Assert.NotNull(ff);
                Assert.Null(ff!.OpenSubKey("DNSOverHTTPS", writable: false));
                Assert.Null(ff.GetValue("DNSOverHTTPS"));
                Assert.Equal(1, ff.GetValue("DisablePrivateBrowsing"));
                Assert.Equal(1, ff.GetValue("DisableSafeMode"));
                Assert.Equal(1, ff.GetValue("BlockAboutConfig"));
                Assert.Equal(1, ff.GetValue("BlockAboutProfiles"));
                Assert.Equal(0, ff.GetValue("IPProtectionAvailable"));
                Assert.Null(ff.OpenSubKey(@"WebsiteFilter\Allow", writable: false));
                using var ffBlock = ff.OpenSubKey(@"WebsiteFilter\Block", writable: false);
                Assert.Equal("*://*/*", ffBlock?.GetValue("1") as string);
                using var ffExceptions = ff.OpenSubKey(@"WebsiteFilter\Exceptions", writable: false);
                Assert.NotNull(ffExceptions);
                var ffExceptionValues = ffExceptions!.GetValueNames().Select(n => ffExceptions.GetValue(n) as string).ToList();
                Assert.Equal("*://*.khanacademy.org/*", ffExceptions.GetValue("1") as string);
                Assert.Equal("*://khanacademy.org/*", ffExceptions.GetValue("2") as string);
                Assert.Contains("*://*.addons.mozilla.org/*", ffExceptionValues);
                Assert.Contains("*://addons.mozilla.org/*", ffExceptionValues);
            }

            // Disable filtering: pre-existing Chrome DnsOverHttpsMode preserved, GuardPulse keys cleared.
            var disableRes = BrowserPolicyManager.ApplyUrlBlocklistDetailed(
                rules: Array.Empty<BrowserPolicyManager.BrowserSiteRulePattern>(),
                options: new BrowserPolicyManager.BrowserPolicyOptions(
                    FilteringActive: false,
                    WebsiteAllowlistOnly: false,
                    BlockOtherExtensions: false),
                rootKeyOverride: testRoot,
                hiveLabel: "HKCU_TEST",
                ownershipStoreOverride: store);

            Assert.True(disableRes.AllOk);

            using (var chromeAfter = testRoot.OpenSubKey(@"SOFTWARE\Policies\Google\Chrome", writable: false))
            {
                Assert.Equal("secure", chromeAfter?.GetValue("DnsOverHttpsMode") as string);
                Assert.Null(chromeAfter?.GetValue("QuicAllowed"));
                Assert.Null(chromeAfter?.GetValue("IncognitoModeAvailability"));
                Assert.Null(chromeAfter?.GetValue("BrowserAddPersonEnabled"));
                Assert.Null(chromeAfter?.GetValue("BrowserGuestModeEnabled"));
                Assert.Null(chromeAfter?.GetValue("ExtensionDeveloperModeSettings"));
                Assert.Null(chromeAfter?.GetValue("DeveloperToolsAvailability"));
                Assert.Null(chromeAfter?.GetValue("NativeHostsExecutablesLaunchDirectly"));
                Assert.Null(chromeAfter?.OpenSubKey("URLBlocklist", writable: false));
                Assert.Null(chromeAfter?.OpenSubKey("URLAllowlist", writable: false));
                Assert.Null(chromeAfter?.OpenSubKey("ExtensionInstallBlocklist", writable: false));
            }

            using (var ffAfter = testRoot.OpenSubKey(@"SOFTWARE\Policies\Mozilla\Firefox", writable: false))
            {
                Assert.Null(ffAfter?.GetValue("DisablePrivateBrowsing"));
                Assert.Null(ffAfter?.GetValue("DisableSafeMode"));
                Assert.Null(ffAfter?.GetValue("BlockAboutConfig"));
                Assert.Null(ffAfter?.GetValue("BlockAboutProfiles"));
                Assert.Null(ffAfter?.GetValue("IPProtectionAvailable"));
                Assert.Null(ffAfter?.OpenSubKey("WebsiteFilter", writable: false));
            }
        }
        finally
        {
            Registry.CurrentUser.DeleteSubKeyTree(rootSubKey, throwOnMissingSubKey: false);
            try { Directory.Delete(tempDir, recursive: true); } catch { }
        }
    }

    [Fact]
    public void WriteFirefoxExtensionSettingsValue_DeletesSubKeyBeforeWritingSingleLineJson()
    {
        var keyPath = $@"Software\GuardPulseTests_{Guid.NewGuid():N}";
        try
        {
            using var ffBase = Registry.CurrentUser.CreateSubKey(keyPath);
            using (var conflictingSub = ffBase.CreateSubKey("ExtensionSettings"))
            {
                conflictingSub.SetValue("dummy", "value", RegistryValueKind.String);
            }

            var changed = BrowserPolicyManager.WriteFirefoxExtensionSettingsValue(
                ffBase,
                "guardpulse@example.org",
                "https://addons.mozilla.org/firefox/downloads/latest/guardpulse/latest.xpi");

            Assert.True(changed);
            Assert.Null(ffBase.OpenSubKey("ExtensionSettings", writable: false));
            Assert.Equal(RegistryValueKind.String, ffBase.GetValueKind("ExtensionSettings"));
            var json = ffBase.GetValue("ExtensionSettings") as string;
            Assert.NotNull(json);
            Assert.DoesNotContain("\n", json!);
            Assert.Contains("force_installed", json!);
            Assert.Contains("guardpulse@example.org", json!);
        }
        finally
        {
            Registry.CurrentUser.DeleteSubKeyTree(keyPath, throwOnMissingSubKey: false);
        }
    }

    [Fact]
    public void ScrubUserLevelNativeHostHijacks_DeletesRogueEntries()
    {
        var rootSubKey = $@"Software\GuardPulseTests_{Guid.NewGuid():N}";
        try
        {
            using var userRoot = Registry.CurrentUser.CreateSubKey(rootSubKey);
            userRoot.CreateSubKey($@"SOFTWARE\Google\Chrome\NativeMessagingHosts\{BrowserPolicyManager.NativeMessagingHostName}")?.Dispose();
            userRoot.CreateSubKey($@"SOFTWARE\Mozilla\NativeMessagingHosts\{BrowserPolicyManager.NativeMessagingHostName}")?.Dispose();
            userRoot.CreateSubKey(@"SOFTWARE\Google\Chrome\NativeMessagingHosts\com.unrelated.host")?.Dispose();

            var count = BrowserPolicyManager.ScrubUserLevelNativeHostHijacks(userRoot);
            Assert.Equal(2, count);
            Assert.Null(userRoot.OpenSubKey($@"SOFTWARE\Google\Chrome\NativeMessagingHosts\{BrowserPolicyManager.NativeMessagingHostName}"));
            Assert.Null(userRoot.OpenSubKey($@"SOFTWARE\Mozilla\NativeMessagingHosts\{BrowserPolicyManager.NativeMessagingHostName}"));
            Assert.NotNull(userRoot.OpenSubKey(@"SOFTWARE\Google\Chrome\NativeMessagingHosts\com.unrelated.host"));
        }
        finally
        {
            Registry.CurrentUser.DeleteSubKeyTree(rootSubKey, throwOnMissingSubKey: false);
        }
    }

    [Theory]
    [InlineData("chrome.exe", "\"C:\\Program Files\\Google\\Chrome\\chrome.exe\" --disable-extensions", true)]
    [InlineData("msedge.exe", "msedge.exe --disable-extensions-except=C:\\foo", true)]
    [InlineData("brave.exe", "brave.exe --load-extension=C:\\evil", true)]
    [InlineData("vivaldi.exe", "vivaldi.exe --remote-debugging-port=9222", true)]
    [InlineData("chrome.exe", "chrome.exe --proxy-server=http://127.0.0.1:8080", true)]
    [InlineData("firefox.exe", "firefox.exe -safe-mode", true)]
    [InlineData("firefox.exe", "firefox.exe --safe-mode", true)]
    [InlineData("chrome.exe", "chrome.exe https://example.com/?q=disable-extensions", false)]
    [InlineData("chrome.exe", null, false)]
    [InlineData("ZCode.exe", "ZCode.exe --remote-debugging-port=9222", false)]
    [InlineData("chrome.exe", "chrome.exe --profile-directory=Default", false)]
    public void EtwProcessMonitor_IsManagedBrowserTamperLaunch_ClassifiesCorrectly(string exe, string? cmdLine, bool expected)
    {
        Assert.Equal(expected, EtwProcessMonitor.IsManagedBrowserTamperLaunch(exe, cmdLine));
    }
}
