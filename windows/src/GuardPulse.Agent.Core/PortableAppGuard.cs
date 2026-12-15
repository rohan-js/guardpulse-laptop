namespace GuardPulse.Agent.Core;

using System.Runtime.Versioning;
using Microsoft.Win32;

/// <summary>
/// Evaluates and enforces restrictions on portable executables launched from user-writable
/// staging folders (Downloads, Desktop, Temp) and removable USB storage.
/// </summary>
public static class PortableAppGuard
{
    private const string RemovableStoragePolicySubKey =
        @"SOFTWARE\Policies\Microsoft\Windows\RemovableStorageDevices\{53f5630d-b6bf-11d0-94f2-00a0c91efb8b}";

    private const string DenyExecuteValueName = "Deny_Execute";

    /// <summary>
    /// Determines whether an executable at <paramref name="exePath"/> should be blocked under
    /// portable-app or removable-USB execution rules.
    /// </summary>
    /// <param name="exePath">Full path to the candidate executable.</param>
    /// <param name="blockPortableApps">When <see langword="true"/>, blocks executables inside Downloads, Desktop, or Temp unless explicitly allowed.</param>
    /// <param name="blockUsbExecution">When <see langword="true"/>, blocks executables residing on a <see cref="DriveType.Removable"/> drive.</param>
    /// <param name="explicitlyAllowedKeys">Optional set of lowercased/canonical app keys exempted from portable-app blocking.</param>
    public static bool IsBlockedUserSpaceOrUsb(
        string? exePath,
        bool blockPortableApps,
        bool blockUsbExecution,
        IReadOnlySet<string>? explicitlyAllowedKeys = null)
        => IsBlockedUserSpaceOrUsb(exePath, blockPortableApps, blockUsbExecution, explicitlyAllowedKeys, driveTypeResolver: null);

    internal static bool IsBlockedUserSpaceOrUsb(
        string? exePath,
        bool blockPortableApps,
        bool blockUsbExecution,
        IReadOnlySet<string>? explicitlyAllowedKeys,
        Func<string, DriveType>? driveTypeResolver)
    {
        if (string.IsNullOrWhiteSpace(exePath))
        {
            return false;
        }

        var normalizedPath = NormalizePath(exePath);
        if (string.IsNullOrEmpty(normalizedPath))
        {
            return false;
        }

        if (blockUsbExecution && IsOnRemovableDrive(normalizedPath, driveTypeResolver))
        {
            return true;
        }

        if (blockPortableApps && IsInBlockedUserSpace(normalizedPath) && !IsExplicitlyAllowed(normalizedPath, explicitlyAllowedKeys))
        {
            return true;
        }

        return false;
    }

    /// <summary>
    /// Applies or removes the Windows Group Policy registry value that blocks execution from
    /// removable storage devices (<c>Deny_Execute = 1</c>). Safe no-op returning
    /// <see langword="false"/> on non-Windows hosts or when lacking registry write permissions.
    /// </summary>
    public static bool ApplyUsbExecuteRegistryPolicy(bool denyExecute)
    {
        if (!OperatingSystem.IsWindows())
        {
            return false;
        }

        return ApplyUsbExecuteRegistryPolicyWindows(denyExecute);
    }

    [SupportedOSPlatform("windows")]
    private static bool ApplyUsbExecuteRegistryPolicyWindows(bool denyExecute)
    {
        try
        {
            if (denyExecute)
            {
                using var key = Registry.LocalMachine.CreateSubKey(RemovableStoragePolicySubKey, writable: true);
                if (key is null)
                {
                    return false;
                }

                key.SetValue(DenyExecuteValueName, 1, RegistryValueKind.DWord);
                return true;
            }

            using var existing = Registry.LocalMachine.OpenSubKey(RemovableStoragePolicySubKey, writable: true);
            existing?.DeleteValue(DenyExecuteValueName, throwOnMissingValue: false);
            return true;
        }
        catch
        {
            return false;
        }
    }

    private static bool IsExplicitlyAllowed(string normalizedPath, IReadOnlySet<string>? explicitlyAllowedKeys)
    {
        if (explicitlyAllowedKeys is null || explicitlyAllowedKeys.Count == 0)
        {
            return false;
        }

        var lowerKey = normalizedPath.ToLowerInvariant();
        if (explicitlyAllowedKeys.Contains(lowerKey) || explicitlyAllowedKeys.Contains(normalizedPath))
        {
            return true;
        }

        foreach (var allowed in explicitlyAllowedKeys)
        {
            if (string.Equals(allowed, lowerKey, StringComparison.OrdinalIgnoreCase))
            {
                return true;
            }
        }

        return false;
    }

    private static bool IsInBlockedUserSpace(string normalizedPath)
    {
        var withTrailingSlash = EnsureTrailingBackslash(normalizedPath);

        if (ContainsSegment(withTrailingSlash, @"\downloads\")
            || ContainsSegment(withTrailingSlash, @"\desktop\")
            || ContainsSegment(withTrailingSlash, @"\appdata\local\temp\"))
        {
            return true;
        }

        foreach (var root in GetTempRoots())
        {
            if (IsUnderDirectory(normalizedPath, root))
            {
                return true;
            }
        }

        var desktop = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
        if (!string.IsNullOrWhiteSpace(desktop) && IsUnderDirectory(normalizedPath, desktop))
        {
            return true;
        }

        return false;
    }

    private static IEnumerable<string> GetTempRoots()
    {
        var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        void TryAdd(string? raw, List<string> list)
        {
            if (string.IsNullOrWhiteSpace(raw))
            {
                return;
            }

            var normalized = NormalizePath(raw);
            if (!string.IsNullOrEmpty(normalized) && seen.Add(normalized))
            {
                list.Add(normalized);
            }
        }

        var roots = new List<string>();
        TryAdd(Path.GetTempPath(), roots);
        TryAdd(Environment.GetEnvironmentVariable("TEMP"), roots);
        TryAdd(Environment.GetEnvironmentVariable("TMP"), roots);
        return roots;
    }

    private static bool IsOnRemovableDrive(string normalizedPath, Func<string, DriveType>? driveTypeResolver)
    {
        try
        {
            var root = Path.GetPathRoot(normalizedPath);
            if (string.IsNullOrWhiteSpace(root) || root.StartsWith(@"\\", StringComparison.Ordinal))
            {
                return false;
            }

            var driveType = driveTypeResolver is not null
                ? driveTypeResolver(root)
                : new DriveInfo(root).DriveType;

            return driveType == DriveType.Removable;
        }
        catch
        {
            return false;
        }
    }

    private static bool ContainsSegment(string path, string segment)
        => path.Contains(segment, StringComparison.OrdinalIgnoreCase);

    private static bool IsUnderDirectory(string candidatePath, string directoryPath)
    {
        var dir = EnsureTrailingBackslash(NormalizePath(directoryPath));
        if (dir.Length <= 1)
        {
            return false;
        }

        return candidatePath.StartsWith(dir, StringComparison.OrdinalIgnoreCase);
    }

    private static string NormalizePath(string path)
    {
        try
        {
            var trimmed = path.Trim().Trim('"');
            if (string.IsNullOrEmpty(trimmed))
            {
                return string.Empty;
            }

            return Path.GetFullPath(trimmed).Replace(Path.AltDirectorySeparatorChar, Path.DirectorySeparatorChar);
        }
        catch
        {
            return path.Trim().Trim('"').Replace(Path.AltDirectorySeparatorChar, Path.DirectorySeparatorChar);
        }
    }

    private static string EnsureTrailingBackslash(string path)
        => path.EndsWith(Path.DirectorySeparatorChar) ? path : path + Path.DirectorySeparatorChar;
}
