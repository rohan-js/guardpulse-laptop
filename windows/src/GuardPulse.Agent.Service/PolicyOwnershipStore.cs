namespace GuardPulse.Agent.Service;

using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Runtime.Versioning;
using System.Text.Json;
using GuardPulse.Agent.Core;
using Microsoft.Extensions.Logging;
using Microsoft.Win32;

/// <summary>
/// Persists the pre-existing state of browser enterprise policy registry values and subkeys
/// before GuardPulse writes them, so disabling protection restores the machine's original
/// values cleanly without wiping unrelated enterprise/admin policies.
/// </summary>
[SupportedOSPlatform("windows")]
public sealed class PolicyOwnershipStore
{
    public const int CurrentVersion = 1;

    private readonly string _path;
    private readonly ILogger? _logger;
    private readonly object _gate = new();
    private PolicyOwnershipSnapshot? _state;

    public static string DefaultPath => Path.Combine(StatePaths.Root, "private", "policy-ownership.json");

    public PolicyOwnershipStore(string? path = null, ILogger? logger = null)
    {
        _path = string.IsNullOrWhiteSpace(path) ? DefaultPath : path;
        _logger = logger;
    }

    public string FilePath => _path;

    public int OwnedCount
    {
        get
        {
            lock (_gate)
            {
                var state = LoadLocked();
                return state.Values.Count + state.SubKeys.Count;
            }
        }
    }

    public static string MakeValueKey(string hiveLabel, string subKeyPath, string valueName) =>
        $"{hiveLabel}:{subKeyPath}::{valueName}";

    public static string MakeSubKeyKey(string hiveLabel, string subKeyPath) =>
        $"{hiveLabel}:{subKeyPath}";

    public bool IsValueOwned(string keyId)
    {
        lock (_gate)
        {
            return LoadLocked().Values.ContainsKey(keyId);
        }
    }

    public bool IsSubKeyOwned(string keyId)
    {
        lock (_gate)
        {
            return LoadLocked().SubKeys.ContainsKey(keyId);
        }
    }

    /// <summary>
    /// Records the pre-existing value state the FIRST time GuardPulse claims <paramref name="keyId"/>.
    /// Subsequent calls are no-ops so GuardPulse never overwrites the original baseline with its own value.
    /// </summary>
    public bool SaveValueBaselineIfUnowned(string keyId, RegistryKey? parentKey, string valueName)
    {
        lock (_gate)
        {
            var state = LoadLocked();
            if (state.Values.ContainsKey(keyId))
            {
                return false;
            }

            state.Values[keyId] = CaptureValue(parentKey, valueName);
            SaveLocked(state);
            return true;
        }
    }

    /// <summary>
    /// Restores a previously owned registry value to its saved baseline (or deletes it if it did not exist)
    /// and releases ownership. Returns false if GuardPulse does not own <paramref name="keyId"/>.
    /// </summary>
    public bool RestoreAndReleaseValue(string keyId, RegistryKey rootKey, string subKeyPath, string valueName)
    {
        lock (_gate)
        {
            var state = LoadLocked();
            if (!state.Values.TryGetValue(keyId, out var backup))
            {
                return false;
            }

            var modified = false;
            if (!backup.Existed)
            {
                using var existing = rootKey.OpenSubKey(subKeyPath, writable: true);
                if (existing is not null && existing.GetValue(valueName) is not null)
                {
                    existing.DeleteValue(valueName, throwOnMissingValue: false);
                    modified = true;
                }
            }
            else
            {
                using var key = rootKey.CreateSubKey(subKeyPath);
                if (key is not null)
                {
                    ApplyValueBackup(key, valueName, backup);
                    modified = true;
                }
            }

            state.Values.Remove(keyId);
            SaveLocked(state);
            return modified;
        }
    }

    /// <summary>
    /// Records the pre-existing subkey state (existence + all direct values) the FIRST time GuardPulse
    /// claims <paramref name="keyId"/>. Subsequent calls are no-ops.
    /// </summary>
    public bool SaveSubKeyBaselineIfUnowned(string keyId, RegistryKey rootKey, string subKeyPath)
    {
        lock (_gate)
        {
            var state = LoadLocked();
            if (state.SubKeys.ContainsKey(keyId))
            {
                return false;
            }

            var values = new Dictionary<string, RegistryValueBackup>(StringComparer.OrdinalIgnoreCase);
            using var existing = rootKey.OpenSubKey(subKeyPath, writable: false);
            var existed = existing is not null;
            if (existing is not null)
            {
                foreach (var name in existing.GetValueNames())
                {
                    values[name] = CaptureValue(existing, name);
                }
            }

            state.SubKeys[keyId] = new RegistrySubKeyBackup(existed, values);
            SaveLocked(state);
            return true;
        }
    }

    /// <summary>
    /// Restores a previously owned subkey to its saved baseline (or deletes the subkey tree if it did not exist)
    /// and releases ownership. Returns false if GuardPulse does not own <paramref name="keyId"/>.
    /// </summary>
    public bool RestoreAndReleaseSubKey(string keyId, RegistryKey rootKey, string subKeyPath)
    {
        lock (_gate)
        {
            var state = LoadLocked();
            if (!state.SubKeys.TryGetValue(keyId, out var backup))
            {
                return false;
            }

            var modified = false;
            if (!backup.Existed)
            {
                using var existing = rootKey.OpenSubKey(subKeyPath, writable: false);
                if (existing is not null)
                {
                    existing.Dispose();
                    rootKey.DeleteSubKeyTree(subKeyPath, throwOnMissingSubKey: false);
                    modified = true;
                }
            }
            else
            {
                using var key = rootKey.CreateSubKey(subKeyPath);
                if (key is not null)
                {
                    foreach (var currentName in key.GetValueNames())
                    {
                        if (!backup.Values.ContainsKey(currentName))
                        {
                            key.DeleteValue(currentName, throwOnMissingValue: false);
                            modified = true;
                        }
                    }

                    foreach (var (name, valBackup) in backup.Values)
                    {
                        ApplyValueBackup(key, name, valBackup);
                        modified = true;
                    }
                }
            }

            state.SubKeys.Remove(keyId);
            SaveLocked(state);
            return modified;
        }
    }

    private PolicyOwnershipSnapshot LoadLocked()
    {
        if (_state is not null)
        {
            return _state;
        }

        try
        {
            if (File.Exists(_path))
            {
                var json = File.ReadAllText(_path);
                var parsed = JsonSerializer.Deserialize(json, ServiceJsonContext.Relaxed.PolicyOwnershipSnapshot);
                if (parsed is not null)
                {
                    _state = new PolicyOwnershipSnapshot(
                        Version: parsed.Version > 0 ? parsed.Version : CurrentVersion,
                        Values: new Dictionary<string, RegistryValueBackup>(
                            parsed.Values ?? new Dictionary<string, RegistryValueBackup>(),
                            StringComparer.OrdinalIgnoreCase),
                        SubKeys: new Dictionary<string, RegistrySubKeyBackup>(
                            parsed.SubKeys ?? new Dictionary<string, RegistrySubKeyBackup>(),
                            StringComparer.OrdinalIgnoreCase));
                    return _state;
                }
            }
        }
        catch (Exception ex)
        {
            _logger?.LogWarning(ex, "PolicyOwnershipStore failed to read {Path}; starting fresh", _path);
        }

        _state = new PolicyOwnershipSnapshot(
            CurrentVersion,
            new Dictionary<string, RegistryValueBackup>(StringComparer.OrdinalIgnoreCase),
            new Dictionary<string, RegistrySubKeyBackup>(StringComparer.OrdinalIgnoreCase));
        return _state;
    }

    private void SaveLocked(PolicyOwnershipSnapshot state)
    {
        try
        {
            var json = JsonSerializer.Serialize(state, ServiceJsonContext.Relaxed.PolicyOwnershipSnapshot);
            AtomicFile.WriteAllTextPrivate(_path, json);
        }
        catch (Exception ex)
        {
            _logger?.LogWarning(ex, "PolicyOwnershipStore failed to write {Path}", _path);
        }
    }

    private static RegistryValueBackup CaptureValue(RegistryKey? key, string valueName)
    {
        if (key is null)
        {
            return new RegistryValueBackup(false, null, null, null, null, null, null);
        }

        var raw = key.GetValue(valueName, defaultValue: null, RegistryValueOptions.DoNotExpandEnvironmentNames);
        if (raw is null)
        {
            return new RegistryValueBackup(false, null, null, null, null, null, null);
        }

        var kind = key.GetValueKind(valueName);
        return kind switch
        {
            RegistryValueKind.String => new RegistryValueBackup(true, "String", raw as string ?? "", null, null, null, null),
            RegistryValueKind.ExpandString => new RegistryValueBackup(true, "ExpandString", raw as string ?? "", null, null, null, null),
            RegistryValueKind.DWord => new RegistryValueBackup(true, "DWord", null, raw is int i ? i : Convert.ToInt32(raw), null, null, null),
            RegistryValueKind.QWord => new RegistryValueBackup(true, "QWord", null, null, raw is long l ? l : Convert.ToInt64(raw), null, null),
            RegistryValueKind.MultiString => new RegistryValueBackup(true, "MultiString", null, null, null, raw as string[] ?? Array.Empty<string>(), null),
            RegistryValueKind.Binary => new RegistryValueBackup(true, "Binary", null, null, null, null, Convert.ToBase64String(raw as byte[] ?? Array.Empty<byte>())),
            _ => new RegistryValueBackup(true, "String", raw.ToString() ?? "", null, null, null, null),
        };
    }

    private static void ApplyValueBackup(RegistryKey key, string valueName, RegistryValueBackup backup)
    {
        switch (backup.Kind)
        {
            case "String":
                key.SetValue(valueName, backup.StringData ?? "", RegistryValueKind.String);
                break;
            case "ExpandString":
                key.SetValue(valueName, backup.StringData ?? "", RegistryValueKind.ExpandString);
                break;
            case "DWord":
                key.SetValue(valueName, backup.DwordData ?? 0, RegistryValueKind.DWord);
                break;
            case "QWord":
                key.SetValue(valueName, backup.QwordData ?? 0L, RegistryValueKind.QWord);
                break;
            case "MultiString":
                key.SetValue(valueName, backup.MultiStringData ?? Array.Empty<string>(), RegistryValueKind.MultiString);
                break;
            case "Binary":
                key.SetValue(valueName, Convert.FromBase64String(backup.BinaryBase64 ?? ""), RegistryValueKind.Binary);
                break;
            default:
                if (backup.StringData is not null)
                {
                    key.SetValue(valueName, backup.StringData, RegistryValueKind.String);
                }
                break;
        }
    }
}

public sealed record PolicyOwnershipSnapshot(
    int Version,
    Dictionary<string, RegistryValueBackup> Values,
    Dictionary<string, RegistrySubKeyBackup> SubKeys);

public sealed record RegistryValueBackup(
    bool Existed,
    string? Kind,
    string? StringData,
    int? DwordData,
    long? QwordData,
    string[]? MultiStringData,
    string? BinaryBase64);

public sealed record RegistrySubKeyBackup(
    bool Existed,
    Dictionary<string, RegistryValueBackup> Values);
