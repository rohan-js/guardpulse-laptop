namespace GuardPulse.Agent.Core;

using System.Numerics;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using GuardPulse.Protocol;

/// <summary>
/// Pure .NET 10, NativeAOT-compatible end-to-end encryption using
/// RFC 7748 X25519 key agreement + HKDF-SHA256 + AES-256-GCM.
/// Zero external DLLs.
/// </summary>
public static class E2eeCrypto
{
    public const int CurrentVersion = 1;
    public const string AlgorithmName = "X25519-HKDF-SHA256-AES-256-GCM";
    public const int KeySizeBytes = 32;
    public const int NonceSizeBytes = 12;
    public const int TagSizeBytes = 16;

    private static readonly byte[] HkdfInfo = Encoding.UTF8.GetBytes("GuardPulse-E2EE-v1");
    private static readonly byte[] ZeroSalt = new byte[KeySizeBytes];
    private static readonly byte[] BasePointU = CreateBasePoint();
    private static readonly BigInteger FieldPrime = (BigInteger.One << 255) - 19;
    private static readonly BigInteger A24 = 121665;

    /// <summary>Generates a clamped X25519 private key and its corresponding 32-byte public key.</summary>
    public static (byte[] PrivateKey, byte[] PublicKey) GenerateKeyPair()
    {
        var privateKey = RandomNumberGenerator.GetBytes(KeySizeBytes);
        ClampScalar(privateKey);
        var publicKey = X25519(privateKey, BasePointU);
        return (privateKey, publicKey);
    }

    /// <summary>Computes the RFC 7748 X25519 scalar multiplication on Curve25519.</summary>
    public static byte[] X25519(ReadOnlySpan<byte> scalar, ReadOnlySpan<byte> uCoordinate)
    {
        if (scalar.Length != KeySizeBytes)
        {
            throw new ArgumentException("X25519 scalar must be 32 bytes.", nameof(scalar));
        }

        if (uCoordinate.Length != KeySizeBytes)
        {
            throw new ArgumentException("X25519 u-coordinate must be 32 bytes.", nameof(uCoordinate));
        }

        Span<byte> kBytes = stackalloc byte[KeySizeBytes];
        scalar.CopyTo(kBytes);
        ClampScalar(kBytes);

        Span<byte> uBytes = stackalloc byte[KeySizeBytes];
        uCoordinate.CopyTo(uBytes);
        uBytes[31] &= 0x7F; // RFC 7748: mask unused high bit of u-coordinate.

        var k = new BigInteger(kBytes, isUnsigned: true, isBigEndian: false);
        var x1 = new BigInteger(uBytes, isUnsigned: true, isBigEndian: false) % FieldPrime;

        var x2 = BigInteger.One;
        var z2 = BigInteger.Zero;
        var x3 = x1;
        var z3 = BigInteger.One;
        var swap = BigInteger.Zero;

        for (var t = 254; t >= 0; t--)
        {
            var kt = (k >> t) & BigInteger.One;
            swap ^= kt;
            CSwap(swap, ref x2, ref x3);
            CSwap(swap, ref z2, ref z3);
            swap = kt;

            var a = ModAdd(x2, z2);
            var aa = ModMul(a, a);
            var b = ModSub(x2, z2);
            var bb = ModMul(b, b);
            var e = ModSub(aa, bb);
            var c = ModAdd(x3, z3);
            var d = ModSub(x3, z3);
            var da = ModMul(d, a);
            var cb = ModMul(c, b);

            var daPlusCb = ModAdd(da, cb);
            var daMinusCb = ModSub(da, cb);
            x3 = ModMul(daPlusCb, daPlusCb);
            z3 = ModMul(x1, ModMul(daMinusCb, daMinusCb));
            x2 = ModMul(aa, bb);
            z2 = ModMul(e, ModAdd(aa, ModMul(A24, e)));
        }

        CSwap(swap, ref x2, ref x3);
        CSwap(swap, ref z2, ref z3);

        var result = ModMul(x2, ModPow(z2, FieldPrime - 2));
        var output = new byte[KeySizeBytes];
        result.TryWriteBytes(output, out _, isUnsigned: true, isBigEndian: false);
        return output;
    }

    /// <summary>Encrypts <paramref name="plaintext"/> to <paramref name="recipientPublicKey"/> using an ephemeral X25519 keypair.</summary>
    public static E2eeEnvelope Encrypt(
        string plaintext,
        ReadOnlySpan<byte> recipientPublicKey,
        ReadOnlySpan<byte> aad = default)
    {
        ArgumentNullException.ThrowIfNull(plaintext);
        if (recipientPublicKey.Length != KeySizeBytes)
        {
            throw new ArgumentException("Recipient public key must be 32 bytes.", nameof(recipientPublicKey));
        }

        var (ephemeralPriv, ephemeralPub) = GenerateKeyPair();
        var sharedSecret = X25519(ephemeralPriv, recipientPublicKey);
        CryptographicOperations.ZeroMemory(ephemeralPriv);

        EnsureNonZeroSharedSecret(sharedSecret);

        var aesKey = HKDF.DeriveKey(HashAlgorithmName.SHA256, sharedSecret, KeySizeBytes, salt: ZeroSalt, info: HkdfInfo);
        CryptographicOperations.ZeroMemory(sharedSecret);

        var nonce = RandomNumberGenerator.GetBytes(NonceSizeBytes);
        var plaintextBytes = Encoding.UTF8.GetBytes(plaintext);
        var ciphertext = new byte[plaintextBytes.Length];
        var tag = new byte[TagSizeBytes];

        using (var aes = new AesGcm(aesKey, TagSizeBytes))
        {
            aes.Encrypt(nonce, plaintextBytes, ciphertext, tag, aad);
        }

        CryptographicOperations.ZeroMemory(aesKey);

        return new E2eeEnvelope
        {
            Version = CurrentVersion,
            Algorithm = AlgorithmName,
            SenderPublicKey = Convert.ToBase64String(ephemeralPub),
            Nonce = Convert.ToBase64String(nonce),
            Ciphertext = Convert.ToBase64String(ciphertext),
            Tag = Convert.ToBase64String(tag),
            Aad = aad.Length > 0 ? Convert.ToBase64String(aad) : null,
        };
    }

    /// <summary>Decrypts an <see cref="E2eeEnvelope"/> using <paramref name="recipientPrivateKey"/>.</summary>
    public static string Decrypt(E2eeEnvelope envelope, ReadOnlySpan<byte> recipientPrivateKey)
    {
        ArgumentNullException.ThrowIfNull(envelope);
        if (recipientPrivateKey.Length != KeySizeBytes)
        {
            throw new ArgumentException("Recipient private key must be 32 bytes.", nameof(recipientPrivateKey));
        }

        if (envelope.Version != CurrentVersion
            || !string.Equals(envelope.Algorithm, AlgorithmName, StringComparison.Ordinal))
        {
            throw new CryptographicException($"Unsupported E2EE envelope version/algorithm: {envelope.Version}/{envelope.Algorithm}.");
        }

        var senderPub = Convert.FromBase64String(envelope.SenderPublicKey);
        var nonce = Convert.FromBase64String(envelope.Nonce);
        var ciphertext = Convert.FromBase64String(envelope.Ciphertext);
        var tag = Convert.FromBase64String(envelope.Tag);
        var aad = string.IsNullOrEmpty(envelope.Aad) ? Array.Empty<byte>() : Convert.FromBase64String(envelope.Aad);

        var sharedSecret = X25519(recipientPrivateKey, senderPub);
        EnsureNonZeroSharedSecret(sharedSecret);

        var aesKey = HKDF.DeriveKey(HashAlgorithmName.SHA256, sharedSecret, KeySizeBytes, salt: ZeroSalt, info: HkdfInfo);
        CryptographicOperations.ZeroMemory(sharedSecret);

        var plaintext = new byte[ciphertext.Length];
        using (var aes = new AesGcm(aesKey, TagSizeBytes))
        {
            aes.Decrypt(nonce, ciphertext, tag, plaintext, aad);
        }

        CryptographicOperations.ZeroMemory(aesKey);
        return Encoding.UTF8.GetString(plaintext);
    }

    public static string SerializeEnvelope(E2eeEnvelope envelope)
        => JsonSerializer.Serialize(envelope, CoreJsonContext.Default.E2eeEnvelope);

    public static E2eeEnvelope? DeserializeEnvelope(string json)
        => JsonSerializer.Deserialize(json, CoreJsonContext.Default.E2eeEnvelope);

    /// <summary>
    /// Encrypts raw <paramref name="plaintext"/> bytes to <paramref name="recipientPublicKey"/>
    /// using the canonical cross-platform v0.4.0 wire format:
    /// HKDF-SHA256(salt=32 zero bytes, info="GuardPulse-E2EE-v1"), AES-256-GCM (no AAD),
    /// unpadded base64url <c>epk</c>, <c>iv</c>, and <c>enc</c> (<c>ciphertext||tag</c>).
    /// </summary>
    public static CanonicalEnvelope EncryptCanonical(
        ReadOnlySpan<byte> plaintext,
        ReadOnlySpan<byte> recipientPublicKey)
    {
        if (recipientPublicKey.Length != KeySizeBytes)
        {
            throw new ArgumentException("Recipient public key must be 32 bytes.", nameof(recipientPublicKey));
        }

        var (ephemeralPriv, ephemeralPub) = GenerateKeyPair();
        var sharedSecret = X25519(ephemeralPriv, recipientPublicKey);
        CryptographicOperations.ZeroMemory(ephemeralPriv);

        EnsureNonZeroSharedSecret(sharedSecret);

        var aesKey = HKDF.DeriveKey(HashAlgorithmName.SHA256, sharedSecret, KeySizeBytes, salt: ZeroSalt, info: HkdfInfo);
        CryptographicOperations.ZeroMemory(sharedSecret);

        var iv = RandomNumberGenerator.GetBytes(NonceSizeBytes);
        var combined = new byte[plaintext.Length + TagSizeBytes];
        var ciphertext = combined.AsSpan(0, plaintext.Length);
        var tag = combined.AsSpan(plaintext.Length, TagSizeBytes);

        using (var aes = new AesGcm(aesKey, TagSizeBytes))
        {
            aes.Encrypt(iv, plaintext, ciphertext, tag);
        }

        CryptographicOperations.ZeroMemory(aesKey);

        return new CanonicalEnvelope
        {
            Epk = ToBase64Url(ephemeralPub),
            Iv = ToBase64Url(iv),
            Enc = ToBase64Url(combined),
        };
    }

    private static string ToBase64Url(ReadOnlySpan<byte> bytes)
        => Convert.ToBase64String(bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_');

    private static byte[] FromBase64Url(string value)
    {
        var s = value.Trim().Replace('-', '+').Replace('_', '/');
        switch (s.Length % 4)
        {
            case 2: s += "=="; break;
            case 3: s += "="; break;
        }

        return Convert.FromBase64String(s);
    }

    /// <summary>Decrypts a canonical <see cref="CanonicalEnvelope"/> into raw plaintext bytes.</summary>
    public static byte[] DecryptCanonical(CanonicalEnvelope envelope, ReadOnlySpan<byte> recipientPrivateKey)
    {
        ArgumentNullException.ThrowIfNull(envelope);
        if (recipientPrivateKey.Length != KeySizeBytes)
        {
            throw new ArgumentException("Recipient private key must be 32 bytes.", nameof(recipientPrivateKey));
        }

        var senderPub = FromBase64Url(envelope.Epk);
        var iv = FromBase64Url(envelope.Iv);
        var combined = FromBase64Url(envelope.Enc);
        if (combined.Length < TagSizeBytes)
        {
            throw new CryptographicException("E2EE canonical ciphertext is shorter than authentication tag.");
        }

        var sharedSecret = X25519(recipientPrivateKey, senderPub);
        EnsureNonZeroSharedSecret(sharedSecret);

        var aesKey = HKDF.DeriveKey(HashAlgorithmName.SHA256, sharedSecret, KeySizeBytes, salt: ZeroSalt, info: HkdfInfo);
        CryptographicOperations.ZeroMemory(sharedSecret);

        var cipherLen = combined.Length - TagSizeBytes;
        var plaintext = new byte[cipherLen];
        using (var aes = new AesGcm(aesKey, TagSizeBytes))
        {
            aes.Decrypt(iv, combined.AsSpan(0, cipherLen), combined.AsSpan(cipherLen, TagSizeBytes), plaintext);
        }

        CryptographicOperations.ZeroMemory(aesKey);
        return plaintext;
    }

    public static string SerializeCanonicalEnvelope(CanonicalEnvelope envelope)
        => JsonSerializer.Serialize(envelope, CoreJsonContext.Default.CanonicalEnvelope);

    public static CanonicalEnvelope? DeserializeCanonicalEnvelope(string json)
        => JsonSerializer.Deserialize(json, CoreJsonContext.Default.CanonicalEnvelope);

    private static void EnsureNonZeroSharedSecret(ReadOnlySpan<byte> sharedSecret)
    {
        byte orAll = 0;
        for (var i = 0; i < sharedSecret.Length; i++)
        {
            orAll |= sharedSecret[i];
        }

        if (orAll == 0)
        {
            throw new CryptographicException("X25519 shared secret is all-zero (low-order peer public key).");
        }
    }

    private static byte[] CreateBasePoint()
    {
        var bp = new byte[KeySizeBytes];
        bp[0] = 9;
        return bp;
    }

    private static void ClampScalar(Span<byte> scalar)
    {
        scalar[0] &= 248;
        scalar[31] &= 127;
        scalar[31] |= 64;
    }

    private static void CSwap(BigInteger swap, ref BigInteger a, ref BigInteger b)
    {
        if (swap == BigInteger.One)
        {
            (a, b) = (b, a);
        }
    }

    private static BigInteger ModAdd(BigInteger a, BigInteger b)
    {
        var sum = a + b;
        return sum >= FieldPrime ? sum - FieldPrime : sum;
    }

    private static BigInteger ModSub(BigInteger a, BigInteger b)
    {
        var diff = a - b;
        return diff < BigInteger.Zero ? diff + FieldPrime : diff;
    }

    private static BigInteger ModMul(BigInteger a, BigInteger b) => (a * b) % FieldPrime;

    private static BigInteger ModPow(BigInteger value, BigInteger exponent)
        => BigInteger.ModPow(value, exponent, FieldPrime);

    /// <summary>Canonical cross-platform v0.4.0 E2EE wire envelope (unpadded base64url).</summary>
    public sealed class CanonicalEnvelope
    {
        [JsonPropertyName("epk")]
        public string Epk { get; set; } = string.Empty;

        [JsonPropertyName("iv")]
        public string Iv { get; set; } = string.Empty;

        [JsonPropertyName("enc")]
        public string Enc { get; set; } = string.Empty;
    }

    /// <summary>JSON-serializable E2EE envelope transported over RTDB or IPC.</summary>
    public sealed class E2eeEnvelope
    {
        public int Version { get; set; }
        public string Algorithm { get; set; } = string.Empty;
        public string SenderPublicKey { get; set; } = string.Empty;
        public string Nonce { get; set; } = string.Empty;
        public string Ciphertext { get; set; } = string.Empty;
        public string Tag { get; set; } = string.Empty;
        public string? Aad { get; set; }
    }
}
