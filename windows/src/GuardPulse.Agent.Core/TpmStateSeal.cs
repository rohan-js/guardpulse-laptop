namespace GuardPulse.Agent.Core;

using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

/// <summary>
/// HMAC-SHA256 integrity envelope for local state JSON files (policy-cache, usage, offsets,
/// blocks, uninstall-pin). The 256-bit HMAC key is protected using TPM 2.0
/// (Microsoft Platform Crypto Provider) when available on Windows, and gracefully falls back
/// to SYSTEM-scoped CurrentUser DPAPI on VMs or non-TPM hardware without throwing.
/// </summary>
public sealed class TpmStateSeal
{
    public const int CurrentEnvelopeVersion = 1;
    public const string AlgorithmName = "HMAC-SHA256";
    public const string DefaultKeyFileName = "state-seal.key";

    private const int CryptProtectUiForbidden = 0x1;
    private const int KeyLengthBytes = 32;
    private const string TpmProviderName = "Microsoft Platform Crypto Provider";
    private const string TpmKeyName = "GuardPulse.StateSeal.HmacRoot";

    private readonly byte[] _key;

    /// <summary>True when the sealing key is anchored by the Windows TPM 2.0 CNG provider.</summary>
    public bool IsTpmBacked { get; }

    /// <summary>Stable short identifier of the active sealing key (first 16 hex chars of SHA-256).</summary>
    public string KeyId { get; }

    /// <summary>
    /// Creates or loads a sealing key from <paramref name="stateDirectory"/>.
    /// When <paramref name="allowTpm"/> is true on Windows, attempts to anchor the key via TPM 2.0
    /// and silently falls back to CurrentUser DPAPI if unavailable.
    /// </summary>
    public TpmStateSeal(
        string stateDirectory,
        string keyFileName = DefaultKeyFileName,
        bool allowTpm = true,
        Action<string>? diagnostics = null)
    {
        if (string.IsNullOrWhiteSpace(stateDirectory))
        {
            throw new ArgumentException("State directory must be provided.", nameof(stateDirectory));
        }

        Directory.CreateDirectory(stateDirectory);
        var keyPath = Path.Combine(stateDirectory, keyFileName);
        var (key, isTpmBacked) = LoadOrCreateKey(keyPath, allowTpm, diagnostics);
        _key = key;
        IsTpmBacked = isTpmBacked;
        KeyId = Convert.ToHexString(SHA256.HashData(_key))[..16].ToLowerInvariant();
    }

    /// <summary>Creates a seal using an explicit caller-supplied key (useful for deterministic tests).</summary>
    public TpmStateSeal(byte[] rawKey, bool isTpmBacked = false)
    {
        ArgumentNullException.ThrowIfNull(rawKey);
        if (rawKey.Length < 16)
        {
            throw new ArgumentException("Sealing key must be at least 16 bytes.", nameof(rawKey));
        }

        _key = rawKey.ToArray();
        IsTpmBacked = isTpmBacked;
        KeyId = Convert.ToHexString(SHA256.HashData(_key))[..16].ToLowerInvariant();
    }

    /// <summary>Wraps a JSON payload string in a signed <see cref="SealedEnvelope"/> serialized as JSON.</summary>
    public string Seal(string jsonPayload, long? sealedAtMs = null)
    {
        ArgumentNullException.ThrowIfNull(jsonPayload);
        var timestamp = sealedAtMs ?? DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        var mac = ComputeMac(CurrentEnvelopeVersion, AlgorithmName, KeyId, timestamp, jsonPayload);
        var envelope = new SealedEnvelope
        {
            Version = CurrentEnvelopeVersion,
            Algorithm = AlgorithmName,
            KeyId = KeyId,
            Payload = jsonPayload,
            Mac = mac,
            SealedAtMs = timestamp,
        };
        return JsonSerializer.Serialize(envelope, CoreJsonContext.Default.SealedEnvelope);
    }

    /// <summary>
    /// Verifies and unwraps a sealed JSON envelope.
    /// Returns <see langword="false"/> if the envelope is malformed, signed with a different key,
    /// or its HMAC fails verification (<paramref name="wasTampered"/> is set to <see langword="true"/>).
    /// </summary>
    public bool TryUnseal(string? sealedJson, out string jsonPayload, out bool wasTampered)
    {
        jsonPayload = string.Empty;
        wasTampered = false;
        if (string.IsNullOrWhiteSpace(sealedJson))
        {
            return false;
        }

        SealedEnvelope? envelope;
        try
        {
            envelope = JsonSerializer.Deserialize(sealedJson, CoreJsonContext.Default.SealedEnvelope);
        }
        catch (JsonException)
        {
            return false;
        }

        if (envelope is null
            || envelope.Version != CurrentEnvelopeVersion
            || !string.Equals(envelope.Algorithm, AlgorithmName, StringComparison.Ordinal)
            || string.IsNullOrEmpty(envelope.Mac)
            || envelope.Payload is null)
        {
            return false;
        }

        var expectedMac = ComputeMac(envelope.Version, envelope.Algorithm, envelope.KeyId, envelope.SealedAtMs, envelope.Payload);
        byte[] actualBytes;
        byte[] expectedBytes;
        try
        {
            actualBytes = Convert.FromBase64String(envelope.Mac);
            expectedBytes = Convert.FromBase64String(expectedMac);
        }
        catch (FormatException)
        {
            wasTampered = true;
            return false;
        }

        if (actualBytes.Length != expectedBytes.Length
            || !CryptographicOperations.FixedTimeEquals(actualBytes, expectedBytes))
        {
            wasTampered = true;
            return false;
        }

        jsonPayload = envelope.Payload;
        return true;
    }

    /// <summary>Atomically writes <paramref name="jsonPayload"/> wrapped in a sealed envelope to <paramref name="path"/>.</summary>
    public void WriteSealedFile(string path, string jsonPayload)
    {
        var sealedJson = Seal(jsonPayload);
        AtomicFile.WriteAllText(path, sealedJson);
    }

    /// <summary>
    /// Reads and verifies a sealed file at <paramref name="path"/>.
    /// Returns <see langword="null"/> if the file does not exist or fails verification.
    /// </summary>
    public string? ReadSealedFile(string path, out bool wasTampered, bool allowLegacyUnsealed = false)
    {
        wasTampered = false;
        if (!File.Exists(path))
        {
            return null;
        }

        string raw;
        try
        {
            raw = File.ReadAllText(path);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            return null;
        }

        if (TryUnseal(raw, out var payload, out wasTampered))
        {
            return payload;
        }

        if (!wasTampered && allowLegacyUnsealed && !LooksLikeEnvelope(raw))
        {
            return raw;
        }

        return null;
    }

    private string ComputeMac(int version, string algorithm, string keyId, long sealedAtMs, string payload)
    {
        var payloadBytes = Encoding.UTF8.GetBytes(payload);
        var header = Encoding.UTF8.GetBytes($"{version}\n{algorithm}\n{keyId}\n{sealedAtMs}\n{payloadBytes.Length}\n");
        using var hmac = IncrementalHash.CreateHMAC(HashAlgorithmName.SHA256, _key);
        hmac.AppendData(header);
        hmac.AppendData(payloadBytes);
        return Convert.ToBase64String(hmac.GetCurrentHash());
    }

    private static bool LooksLikeEnvelope(string raw)
        => raw.Contains("\"Mac\"", StringComparison.Ordinal)
           && raw.Contains("\"Algorithm\"", StringComparison.Ordinal)
           && raw.Contains("\"Payload\"", StringComparison.Ordinal);

    private static (byte[] Key, bool IsTpmBacked) LoadOrCreateKey(
        string keyPath,
        bool allowTpm,
        Action<string>? diagnostics)
    {
        if (File.Exists(keyPath))
        {
            try
            {
                var blob = File.ReadAllBytes(keyPath);
                if (blob.Length > 1)
                {
                    var mode = blob[0];
                    var data = blob[1..];
                    if (mode == 2 && allowTpm && OperatingSystem.IsWindows())
                    {
                        var tpmKey = TryDecryptWithTpm(data, diagnostics);
                        if (tpmKey is { Length: >= KeyLengthBytes })
                        {
                            return (tpmKey, true);
                        }
                    }

                    if (mode == 1)
                    {
                        if (OperatingSystem.IsWindows())
                        {
                            var plain = DpapiUnprotect(data);
                            if (plain.Length >= KeyLengthBytes)
                            {
                                return (plain, false);
                            }
                        }
                        else if (data.Length >= KeyLengthBytes)
                        {
                            return (data, false);
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                diagnostics?.Invoke("TpmStateSeal key load failed; regenerating key: " + ex.Message);
            }
        }

        var rawKey = RandomNumberGenerator.GetBytes(KeyLengthBytes);
        if (allowTpm && OperatingSystem.IsWindows())
        {
            var tpmCipher = TryEncryptWithTpm(rawKey, diagnostics);
            if (tpmCipher is not null)
            {
                WriteKeyFile(keyPath, 2, tpmCipher);
                return (rawKey, true);
            }
        }

        var protectedBytes = OperatingSystem.IsWindows() ? DpapiProtect(rawKey) : rawKey;
        WriteKeyFile(keyPath, 1, protectedBytes);
        return (rawKey, false);
    }

    private static void WriteKeyFile(string keyPath, byte mode, byte[] body)
    {
        var buffer = new byte[1 + body.Length];
        buffer[0] = mode;
        Buffer.BlockCopy(body, 0, buffer, 1, body.Length);
        var tempPath = $"{keyPath}.{Guid.NewGuid():N}.tmp";
        try
        {
            using (var stream = new FileStream(tempPath, FileMode.CreateNew, FileAccess.Write, FileShare.None))
            {
                stream.Write(buffer, 0, buffer.Length);
                stream.Flush(flushToDisk: true);
            }

            File.Move(tempPath, keyPath, overwrite: true);
        }
        finally
        {
            try
            {
                if (File.Exists(tempPath))
                {
                    File.Delete(tempPath);
                }
            }
            catch
            {
                // best-effort cleanup
            }
        }
    }

    [System.Runtime.Versioning.SupportedOSPlatform("windows")]
    private static byte[]? TryEncryptWithTpm(byte[] plaintext, Action<string>? diagnostics)
    {
        try
        {
            var provider = new CngProvider(TpmProviderName);
            using var key = OpenOrCreateTpmRsaKey(provider);
            using var rsa = new RSACng(key);
            return rsa.Encrypt(plaintext, RSAEncryptionPadding.OaepSHA256);
        }
        catch (Exception ex)
        {
            diagnostics?.Invoke("TpmStateSeal TPM unavailable, falling back to DPAPI: " + ex.Message);
            return null;
        }
    }

    [System.Runtime.Versioning.SupportedOSPlatform("windows")]
    private static byte[]? TryDecryptWithTpm(byte[] ciphertext, Action<string>? diagnostics)
    {
        try
        {
            var provider = new CngProvider(TpmProviderName);
            if (!CngKey.Exists(TpmKeyName, provider))
            {
                return null;
            }

            using var key = CngKey.Open(TpmKeyName, provider);
            using var rsa = new RSACng(key);
            return rsa.Decrypt(ciphertext, RSAEncryptionPadding.OaepSHA256);
        }
        catch (Exception ex)
        {
            diagnostics?.Invoke("TpmStateSeal TPM decrypt failed: " + ex.Message);
            return null;
        }
    }

    [System.Runtime.Versioning.SupportedOSPlatform("windows")]
    private static CngKey OpenOrCreateTpmRsaKey(CngProvider provider)
    {
        if (CngKey.Exists(TpmKeyName, provider))
        {
            return CngKey.Open(TpmKeyName, provider);
        }

        var creation = new CngKeyCreationParameters
        {
            Provider = provider,
            ExportPolicy = CngExportPolicies.None,
            KeyUsage = CngKeyUsages.Decryption,
        };
        creation.Parameters.Add(new CngProperty("Length", BitConverter.GetBytes(2048), CngPropertyOptions.None));
        return CngKey.Create(CngAlgorithm.Rsa, TpmKeyName, creation);
    }

    private static byte[] DpapiProtect(byte[] data)
    {
        var input = ToBlob(data);
        try
        {
            if (!CryptProtectData(ref input, "GuardPulse.StateSeal", IntPtr.Zero, IntPtr.Zero, IntPtr.Zero, CryptProtectUiForbidden, out var output))
            {
                throw new CryptographicException($"CryptProtectData failed with error {Marshal.GetLastWin32Error()}.");
            }

            try
            {
                return FromBlob(output);
            }
            finally
            {
                LocalFree(output.Data);
            }
        }
        finally
        {
            FreeBlob(ref input);
        }
    }

    private static byte[] DpapiUnprotect(byte[] data)
    {
        var input = ToBlob(data);
        try
        {
            if (!CryptUnprotectData(ref input, out var desc, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero, CryptProtectUiForbidden, out var output))
            {
                throw new CryptographicException($"CryptUnprotectData failed with error {Marshal.GetLastWin32Error()}.");
            }

            try
            {
                return FromBlob(output);
            }
            finally
            {
                if (desc != IntPtr.Zero)
                {
                    LocalFree(desc);
                }

                LocalFree(output.Data);
            }
        }
        finally
        {
            FreeBlob(ref input);
        }
    }

    [StructLayout(LayoutKind.Sequential)]
    private struct DataBlob
    {
        public int Size;
        public IntPtr Data;
    }

    private static DataBlob ToBlob(byte[] data)
    {
        var pointer = Marshal.AllocHGlobal(data.Length);
        Marshal.Copy(data, 0, pointer, data.Length);
        return new DataBlob { Size = data.Length, Data = pointer };
    }

    private static void FreeBlob(ref DataBlob blob)
    {
        if (blob.Data != IntPtr.Zero)
        {
            Marshal.FreeHGlobal(blob.Data);
        }

        blob = default;
    }

    private static byte[] FromBlob(DataBlob blob)
    {
        var result = new byte[blob.Size];
        if (blob.Size > 0)
        {
            Marshal.Copy(blob.Data, result, 0, blob.Size);
        }

        return result;
    }

    [DllImport("crypt32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
    private static extern bool CryptProtectData(
        ref DataBlob dataIn,
        string? description,
        IntPtr optionalEntropy,
        IntPtr reserved,
        IntPtr promptStruct,
        int flags,
        out DataBlob dataOut);

    [DllImport("crypt32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
    private static extern bool CryptUnprotectData(
        ref DataBlob dataIn,
        out IntPtr description,
        IntPtr optionalEntropy,
        IntPtr reserved,
        IntPtr promptStruct,
        int flags,
        out DataBlob dataOut);

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern IntPtr LocalFree(IntPtr memory);

    /// <summary>Serialized integrity envelope persisted to disk.</summary>
    public sealed class SealedEnvelope
    {
        public int Version { get; set; }
        public string Algorithm { get; set; } = string.Empty;
        public string KeyId { get; set; } = string.Empty;
        public string Payload { get; set; } = string.Empty;
        public string Mac { get; set; } = string.Empty;
        public long SealedAtMs { get; set; }
    }
}
