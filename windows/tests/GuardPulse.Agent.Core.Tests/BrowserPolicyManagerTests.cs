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
    public void WriteFirefoxWebsiteFilter_UsesNumberedSubKeys_DeletesLegacyMultiSz_AndCapsAt1000()
    {
        var keyPath = $@"Software\GuardPulseTests_{Guid.NewGuid():N}";
        try
        {
            using var ffBase = Registry.CurrentUser.CreateSubKey(keyPath);
            using (var legacyFilter = ffBase.CreateSubKey("WebsiteFilter"))
            {
                legacyFilter.SetValue("Block", new[] { "*://legacy.example/*" }, RegistryValueKind.MultiString);
                legacyFilter.SetValue("Allow", new[] { "*://legacy-allow.example/*" }, RegistryValueKind.MultiString);
            }

            var blockEntries = Enumerable.Range(1, 1_050).Select(i => $"*://site{i}.example/*").ToList();
            var allowEntries = new[] { "*://allowed.example/*" };

            var changed = BrowserPolicyManager.WriteFirefoxWebsiteFilter(ffBase, blockEntries, allowEntries);
            Assert.True(changed);

            using var filter = ffBase.OpenSubKey("WebsiteFilter", writable: false);
            Assert.NotNull(filter);
            Assert.Null(filter!.GetValue("Block"));
            Assert.Null(filter.GetValue("Allow"));

            using var blockSub = filter.OpenSubKey("Block", writable: false);
            Assert.NotNull(blockSub);
            Assert.Equal(BrowserPolicyManager.FirefoxMaxFilterEntries, blockSub!.ValueCount);
            Assert.Equal(RegistryValueKind.String, blockSub.GetValueKind("1"));
            Assert.Equal("*://site1.example/*", blockSub.GetValue("1") as string);
            Assert.Equal("*://site1000.example/*", blockSub.GetValue("1000") as string);

            using var allowSub = filter.OpenSubKey("Allow", writable: false);
            Assert.NotNull(allowSub);
            Assert.Equal(1, allowSub!.ValueCount);
            Assert.Equal(RegistryValueKind.String, allowSub.GetValueKind("1"));
            Assert.Equal("*://allowed.example/*", allowSub.GetValue("1") as string);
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
    public void ApplyUrlBlocklistDetailed_AllowlistOnly_LoopholeLockdown_And_Restore()
    {
        var tempDir = Path.Combine(Path.GetTempPath(), $"gp-bpm-{Guid.NewGuid():N}");
        var rootSubKey = $@"Software\GuardPulseTests_{Guid.NewGuid():N}";
        Directory.CreateDirectory(tempDir);
        try
        {
            using var testRoot = Registry.CurrentUser.CreateSubKey(rootSubKey);
            var store = new PolicyOwnershipStore(Path.Combine(tempDir, "ownership.json"));

            // Seed a pre-existing enterprise policy on Chrome
            using (var chromePre = testRoot.CreateSubKey(@"SOFTWARE\Policies\Google\Chrome"))
            {
                chromePre.SetValue("DnsOverHttpsMode", "secure", RegistryValueKind.String);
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
                Assert.Equal("off", chrome!.GetValue("DnsOverHttpsMode") as string);
                Assert.Equal(0, chrome.GetValue("QuicAllowed"));
                Assert.Equal(1, chrome.GetValue("IncognitoModeAvailability"));
                Assert.Equal(0, chrome.GetValue("BrowserGuestModeEnabled"));

                using var block = chrome.OpenSubKey("URLBlocklist", writable: false);
                Assert.Equal("*", block?.GetValue("1") as string);

                using var allow = chrome.OpenSubKey("URLAllowlist", writable: false);
                Assert.Equal("khanacademy.org", allow?.GetValue("1") as string);

                using var extBlock = chrome.OpenSubKey("ExtensionInstallBlocklist", writable: false);
                Assert.Equal("*", extBlock?.GetValue("1") as string);

                using var extAllow = chrome.OpenSubKey("ExtensionInstallAllowlist", writable: false);
                Assert.Equal(validExtId, extAllow?.GetValue("1") as string);
            }

            using (var edge = testRoot.OpenSubKey(@"SOFTWARE\Policies\Microsoft\Edge", writable: false))
            {
                Assert.Equal(1, edge?.GetValue("InPrivateModeAvailability"));
            }

            using (var brave = testRoot.OpenSubKey(@"SOFTWARE\Policies\BraveSoftware\Brave", writable: false))
            {
                Assert.Equal(1, brave?.GetValue("TorDisabled"));
            }

            using (var ff = testRoot.OpenSubKey(@"SOFTWARE\Policies\Mozilla\Firefox", writable: false))
            {
                Assert.NotNull(ff);
                Assert.Equal(1, ff!.GetValue("DisablePrivateBrowsing"));
                using var ffBlock = ff.OpenSubKey(@"WebsiteFilter\Block", writable: false);
                Assert.Equal("*://*/*", ffBlock?.GetValue("1") as string);
                using var ffAllow = ff.OpenSubKey(@"WebsiteFilter\Allow", writable: false);
                Assert.Equal("*://*.khanacademy.org/*", ffAllow?.GetValue("1") as string);
                Assert.Equal("*://khanacademy.org/*", ffAllow?.GetValue("2") as string);
            }

            // Disable filtering: pre-existing Chrome DnsOverHttpsMode must be restored, GuardPulse keys cleared.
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
                Assert.Null(chromeAfter?.OpenSubKey("URLBlocklist", writable: false));
                Assert.Null(chromeAfter?.OpenSubKey("URLAllowlist", writable: false));
                Assert.Null(chromeAfter?.OpenSubKey("ExtensionInstallBlocklist", writable: false));
            }
        }
        finally
        {
            Registry.CurrentUser.DeleteSubKeyTree(rootSubKey, throwOnMissingSubKey: false);
            try { Directory.Delete(tempDir, recursive: true); } catch { }
        }
    }
}
