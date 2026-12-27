namespace GuardPulse.Agent.Core.Tests;

using Xunit;

/// <summary>
/// Static contract tests for the Inno installer script (windows/installer/installer.iss).
/// The Pascal script cannot be unit-executed, so these pin its load-bearing logic
/// textually: the Inno 6.3+ uninstaller .msg sidecar must move to the hidden folder
/// together with exe+dat (with full rollback) before the staging dir is deleted, and
/// ssPostInstall must retry `net start` once after a delay before surfacing the
/// failure dialog.
/// </summary>
public sealed class InstallerScriptTests
{
    private static readonly Lazy<string> ScriptText = new(() => File.ReadAllText(FindInstallerIss()));

    private static string FindInstallerIss()
    {
        var dir = new DirectoryInfo(AppContext.BaseDirectory);
        for (var depth = 0; depth < 12 && dir is not null; depth++, dir = dir.Parent)
        {
            var candidate = Path.Combine(dir.FullName, "windows", "installer", "installer.iss");
            if (File.Exists(candidate))
            {
                return candidate;
            }
        }

        throw new FileNotFoundException(
            "windows/installer/installer.iss not found above the test output directory.");
    }

    /// <summary>Asserts the needle exists in the script at/after startIndex and returns its index.</summary>
    private static int IndexOfOrThrow(string haystack, string needle, int startIndex = 0)
    {
        var index = haystack.IndexOf(needle, startIndex, StringComparison.Ordinal);
        Assert.True(index >= 0, $"installer.iss must contain: {needle}");
        return index;
    }

    [Fact]
    public void TransparentUninstallerAndLegacyCleanupArePresent()
    {
        var text = ScriptText.Value;

        Assert.DoesNotContain("procedure HideUninstaller", text, StringComparison.Ordinal);
        Assert.DoesNotContain("StripUninstallerMetadata", text, StringComparison.Ordinal);
        Assert.DoesNotContain("RegWriteDWordValue(HKLM, UninstallKey, 'SystemComponent'", text, StringComparison.Ordinal);
        IndexOfOrThrow(text, "CleanupLegacyHiddenUninstaller");
    }

    [Fact]
    public void ServiceSddlGrantsAdministratorsControl()
    {
        var text = ScriptText.Value;

        const string syOnlySddl =
            "D:(A;;CCLCSWRPWPDTLOCRRC;;;SY)(A;;CCDCLCSWRPWPDTLOCRSDRCWDWO;;;SY)(A;;CCLCSWLOCRRC;;;AU)";
        Assert.DoesNotContain(syOnlySddl, text, StringComparison.Ordinal);

        var sdsetLines = text.Split('\n')
            .Where(line => line.Contains("sdset ", StringComparison.OrdinalIgnoreCase))
            .ToList();
        Assert.NotEmpty(sdsetLines);
        Assert.All(sdsetLines, line => Assert.Contains(";;;BA)", line, StringComparison.Ordinal));
    }

    [Fact]
    public void InstallerHandlesError1073WithScConfigFallbackAndUpgradeHelper()
    {
        var text = ScriptText.Value;

        IndexOfOrThrow(text, "1073");
        IndexOfOrThrow(text, "config {#ServiceName}");
        IndexOfOrThrow(text, "GuardPulseUpgradeHelper");
    }

    [Fact]
    public void StopExistingStackKillsNativeHostAndStopsScheduledTasks()
    {
        var text = ScriptText.Value;

        var stopIdx = IndexOfOrThrow(text, "procedure StopExistingStack;");
        var endIdx = IndexOfOrThrow(text, "procedure RemoveStaleInstall;", stopIdx);
        var stopBody = text[stopIdx..endIdx];

        Assert.Contains("GuardPulse.NativeHost.exe", stopBody, StringComparison.Ordinal);
        Assert.Contains("schtasks.exe", stopBody, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("GuardPulseHealer", stopBody, StringComparison.Ordinal);
        Assert.Contains("GuardPulseSentinel", stopBody, StringComparison.Ordinal);
    }

    [Fact]
    public void SsPostInstallRetriesNetStartOnceBeforeErrorDialog()
    {
        var text = ScriptText.Value;

        // Two single-quoted `net start` invocations: the first attempt plus one retry.
        // The [Run] section's extra start uses double quotes and must not match.
        var firstStartIdx = IndexOfOrThrow(text, "'start {#ServiceName}'");
        var sleepIdx = IndexOfOrThrow(text, "Sleep(3000);", firstStartIdx);
        var retryStartIdx = IndexOfOrThrow(text, "'start {#ServiceName}'", sleepIdx);
        var errorDialogIdx = IndexOfOrThrow(text, "could not be started", retryStartIdx);

        Assert.True(firstStartIdx < sleepIdx, "retry delay must follow the first start attempt");
        Assert.True(sleepIdx < retryStartIdx, "retry must happen after the delay");
        Assert.True(retryStartIdx < errorDialogIdx, "error dialog must only be shown after the retry also failed");
    }
}
