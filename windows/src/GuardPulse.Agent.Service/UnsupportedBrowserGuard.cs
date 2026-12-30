namespace GuardPulse.Agent.Service;

using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;

/// <summary>
/// Detects unsupported, third-party, or portable browser executables so GuardPulse
/// can app-block them when <c>blockUnsupportedBrowsers</c> is enabled and website
/// protection cannot be enforced via the supported browser set.
/// </summary>
public static class UnsupportedBrowserGuard
{
    public static readonly IReadOnlySet<string> SupportedBrowserExeNames =
        new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "chrome.exe",
            "msedge.exe",
            "brave.exe",
            "vivaldi.exe",
            "firefox.exe",
        };

    public static readonly IReadOnlySet<string> KnownUnsupportedBrowserExeNames =
        new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "opera.exe",
            "opera_gx.exe",
            "tor.exe",
            "waterfox.exe",
            "librewolf.exe",
            "arc.exe",
            "zen.exe",
            "thorium.exe",
            "ungoogled-chromium.exe",
            "yandex.exe",
            "maxthon.exe",
            "duckduckgo.exe",
            "floorp.exe",
            "palemoon.exe",
            "chromium.exe",
            "cent.exe",
            "sleipnir.exe",
            "slimjet.exe",
        };

    private static readonly HashSet<string> ExcludedNonBrowserExeNames =
        new(StringComparer.OrdinalIgnoreCase)
        {
            "msedgewebview2.exe",
            "webview2.exe",
            "steamwebhelper.exe",
            "cefsharp.browsersubprocess.exe",
            "electron.exe",
            "discord.exe",
            "zcode.exe",
            "spotify.exe",
            "code.exe",
            "slack.exe",
            "teams.exe",
            "ms-teams.exe",
        };

    private static readonly string[] BrowserDescriptionMarkers =
    [
        "web browser",
        "chromium",
        "firefox",
        "tor browser",
        "librewolf",
        "waterfox",
        "brave browser",
        "opera internet browser",
        "opera gx",
        "opera browser",
        "zen browser",
        "arc browser",
        "floorp",
        "pale moon",
        "yandex browser",
        "duckduckgo browser",
        "thorium",
        "slimjet",
        "maxthon",
        "sleipnir",
        "cent browser",
        "ungoogled-chromium",
    ];

    private static readonly string[] ExcludedDescriptionMarkers =
    [
        "webview2",
        "electron",
        "cefsharp",
        "guardpulse",
    ];

    private const int MaxCacheEntries = 512;
    private static readonly ConcurrentDictionary<string, bool> MetadataCache = new(StringComparer.OrdinalIgnoreCase);

    /// <summary>Returns true when <paramref name="exePathOrName"/> names one of the 5 supported browsers.</summary>
    public static bool IsSupportedBrowserExe(string? exePathOrName)
    {
        if (string.IsNullOrWhiteSpace(exePathOrName))
        {
            return false;
        }

        var fileName = SafeFileName(exePathOrName);
        return SupportedBrowserExeNames.Contains(fileName);
    }

    /// <summary>
    /// Returns true when the executable is an unsupported or portable browser (either by
    /// known filename or by FileVersionInfo metadata indicating a Chromium/Firefox/browser binary).
    /// </summary>
    public static bool IsUnsupportedBrowser(string? exePathOrName)
    {
        if (string.IsNullOrWhiteSpace(exePathOrName))
        {
            return false;
        }

        var trimmed = exePathOrName.Trim();
        var fileName = SafeFileName(trimmed);
        if (string.IsNullOrEmpty(fileName) || !fileName.EndsWith(".exe", StringComparison.OrdinalIgnoreCase))
        {
            return false;
        }

        if (SupportedBrowserExeNames.Contains(fileName))
        {
            return false;
        }

        if (fileName.StartsWith("guardpulse", StringComparison.OrdinalIgnoreCase)
            || ExcludedNonBrowserExeNames.Contains(fileName))
        {
            return false;
        }

        if (KnownUnsupportedBrowserExeNames.Contains(fileName))
        {
            return true;
        }

        try
        {
            if (!Path.IsPathRooted(trimmed) || !File.Exists(trimmed))
            {
                return false;
            }

            var ticks = File.GetLastWriteTimeUtc(trimmed).Ticks;
            var cacheKey = $"{trimmed}|{ticks}";
            if (MetadataCache.TryGetValue(cacheKey, out var cached))
            {
                return cached;
            }

            var info = FileVersionInfo.GetVersionInfo(trimmed);
            var detected = IsUnsupportedBrowserByMetadata(
                fileName,
                info.OriginalFilename,
                info.FileDescription,
                info.ProductName);

            if (MetadataCache.Count >= MaxCacheEntries)
            {
                MetadataCache.Clear();
            }

            MetadataCache[cacheKey] = detected;
            return detected;
        }
        catch
        {
            return false;
        }
    }

    /// <summary>Pure classification helper over executable filename and version metadata.</summary>
    public static bool IsUnsupportedBrowserByMetadata(
        string? exeName,
        string? originalFilename,
        string? fileDescription,
        string? productName)
    {
        var file = SafeFileName(exeName ?? "");
        if (string.IsNullOrEmpty(file))
        {
            return false;
        }

        if (SupportedBrowserExeNames.Contains(file))
        {
            return false;
        }

        if (file.StartsWith("guardpulse", StringComparison.OrdinalIgnoreCase)
            || ExcludedNonBrowserExeNames.Contains(file))
        {
            return false;
        }

        if (KnownUnsupportedBrowserExeNames.Contains(file))
        {
            return true;
        }

        var orig = SafeFileName(originalFilename ?? "");
        if (!string.IsNullOrEmpty(orig) && !ExcludedNonBrowserExeNames.Contains(orig))
        {
            if (KnownUnsupportedBrowserExeNames.Contains(orig) || SupportedBrowserExeNames.Contains(orig))
            {
                return true;
            }
        }

        var desc = (fileDescription ?? "").Trim();
        var prod = (productName ?? "").Trim();
        foreach (var marker in ExcludedDescriptionMarkers)
        {
            if (desc.Contains(marker, StringComparison.OrdinalIgnoreCase)
                || prod.Contains(marker, StringComparison.OrdinalIgnoreCase))
            {
                return false;
            }
        }

        foreach (var marker in BrowserDescriptionMarkers)
        {
            if (desc.Contains(marker, StringComparison.OrdinalIgnoreCase)
                || prod.Contains(marker, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    private static string SafeFileName(string pathOrName)
    {
        try
        {
            return Path.GetFileName(pathOrName.Trim());
        }
        catch
        {
            return pathOrName.Trim();
        }
    }
}
