namespace GuardPulse.Agent.Core;

using System.Buffers.Binary;
using System.Diagnostics;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;

/// <summary>
/// Multi-signal executable identity captured to resist simple rename evasion.
/// </summary>
public sealed record AppIdentityInfo(
    string FilePath,
    string FileName,
    string? OriginalFilename,
    string? ProductName,
    string? PublisherSubject,
    string? PublisherThumbprint,
    string Digest,
    long FileSizeBytes,
    long LastWriteTimeUtcTicks,
    bool IsPartialDigest);

/// <summary>
/// Resolves multi-signal executable identity with a bounded LRU cache keyed by
/// (normalized path, file size, lastWriteTimeUtcTicks).
/// Files up to 64 MB use a full SHA-256 digest; larger executables use a fast
/// SHA-256 over (size + head 1 MB + middle 1 MB + tail 1 MB).
/// </summary>
public sealed class AppIdentityResolver
{
    public const long FullDigestThresholdBytes = 64L * 1024 * 1024;
    private const int PartialChunkBytes = 1024 * 1024;
    private const int DefaultMaxCacheEntries = 512;

    private readonly int _maxCacheEntries;
    private readonly object _gate = new();
    private readonly Dictionary<CacheKey, LinkedListNode<CacheEntry>> _cache = new();
    private readonly LinkedList<CacheEntry> _lru = new();

    public AppIdentityResolver(int maxCacheEntries = DefaultMaxCacheEntries)
    {
        if (maxCacheEntries <= 0)
        {
            throw new ArgumentOutOfRangeException(nameof(maxCacheEntries), "Cache capacity must be positive.");
        }

        _maxCacheEntries = maxCacheEntries;
    }

    /// <summary>Resolves identity signals for <paramref name="filePath"/>, returning null if inaccessible.</summary>
    public AppIdentityInfo? Resolve(string? filePath)
    {
        if (string.IsNullOrWhiteSpace(filePath))
        {
            return null;
        }

        FileInfo info;
        string normalizedPath;
        try
        {
            normalizedPath = Path.GetFullPath(filePath);
            info = new FileInfo(normalizedPath);
            if (!info.Exists)
            {
                return null;
            }
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException or ArgumentException or NotSupportedException)
        {
            return null;
        }

        var key = new CacheKey(normalizedPath, info.Length, info.LastWriteTimeUtc.Ticks);
        lock (_gate)
        {
            if (_cache.TryGetValue(key, out var existing))
            {
                _lru.Remove(existing);
                _lru.AddFirst(existing);
                return existing.Value.Identity;
            }
        }

        var computed = ComputeIdentity(normalizedPath, info);
        if (computed is null)
        {
            return null;
        }

        lock (_gate)
        {
            if (_cache.TryGetValue(key, out var existing))
            {
                _lru.Remove(existing);
                _lru.AddFirst(existing);
                return existing.Value.Identity;
            }

            while (_cache.Count >= _maxCacheEntries && _lru.Last is not null)
            {
                var tail = _lru.Last;
                _lru.RemoveLast();
                _cache.Remove(tail.Value.Key);
            }

            var node = _lru.AddFirst(new CacheEntry(key, computed));
            _cache[key] = node;
        }

        return computed;
    }

    /// <summary>Clears the in-memory LRU cache.</summary>
    public void ClearCache()
    {
        lock (_gate)
        {
            _cache.Clear();
            _lru.Clear();
        }
    }

    /// <summary>Computes full SHA-256 (≤ 64 MB) or fast size+head+middle+tail SHA-256 (> 64 MB).</summary>
    public static (string DigestHex, bool IsPartial) ComputeFileDigest(string filePath, long fileSizeBytes)
    {
        using var stream = new FileStream(filePath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete);
        if (fileSizeBytes <= FullDigestThresholdBytes)
        {
            var full = SHA256.HashData(stream);
            return (Convert.ToHexString(full).ToLowerInvariant(), false);
        }

        using var hasher = IncrementalHash.CreateHash(HashAlgorithmName.SHA256);
        Span<byte> sizeBytes = stackalloc byte[8];
        BinaryPrimitives.WriteInt64LittleEndian(sizeBytes, fileSizeBytes);
        hasher.AppendData(sizeBytes);

        var buffer = new byte[PartialChunkBytes];

        // Head
        stream.Seek(0, SeekOrigin.Begin);
        AppendChunk(stream, hasher, buffer, PartialChunkBytes);

        // Middle
        var middleOffset = Math.Max(0, (fileSizeBytes / 2) - (PartialChunkBytes / 2));
        stream.Seek(middleOffset, SeekOrigin.Begin);
        AppendChunk(stream, hasher, buffer, PartialChunkBytes);

        // Tail
        var tailOffset = Math.Max(0, fileSizeBytes - PartialChunkBytes);
        stream.Seek(tailOffset, SeekOrigin.Begin);
        AppendChunk(stream, hasher, buffer, PartialChunkBytes);

        return (Convert.ToHexString(hasher.GetCurrentHash()).ToLowerInvariant(), true);
    }

    private static AppIdentityInfo? ComputeIdentity(string normalizedPath, FileInfo info)
    {
        string digest;
        bool isPartial;
        try
        {
            (digest, isPartial) = ComputeFileDigest(normalizedPath, info.Length);
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            return null;
        }

        string? originalFilename = null;
        string? productName = null;
        try
        {
            var versionInfo = FileVersionInfo.GetVersionInfo(normalizedPath);
            originalFilename = NormalizeMetadata(versionInfo.OriginalFilename);
            productName = NormalizeMetadata(versionInfo.ProductName);
        }
        catch
        {
            // Non-PE or unreadable version resource.
        }

        var (publisherSubject, publisherThumbprint) = TryReadAuthenticodeSigner(normalizedPath);

        return new AppIdentityInfo(
            FilePath: normalizedPath,
            FileName: Path.GetFileName(normalizedPath),
            OriginalFilename: originalFilename,
            ProductName: productName,
            PublisherSubject: publisherSubject,
            PublisherThumbprint: publisherThumbprint,
            Digest: digest,
            FileSizeBytes: info.Length,
            LastWriteTimeUtcTicks: info.LastWriteTimeUtc.Ticks,
            IsPartialDigest: isPartial);
    }

    private static (string? Subject, string? Thumbprint) TryReadAuthenticodeSigner(string filePath)
    {
        try
        {
            var contentType = X509Certificate2.GetCertContentType(filePath);
            if (contentType != X509ContentType.Authenticode)
            {
                return (null, null);
            }

#pragma warning disable SYSLIB0057 // Authenticode PE signature extraction on Windows has no X509CertificateLoader overload in .NET 10.
            using var baseCert = X509Certificate.CreateFromSignedFile(filePath);
#pragma warning restore SYSLIB0057
            using var cert2 = new X509Certificate2(baseCert);
            return (NormalizeMetadata(cert2.Subject), NormalizeMetadata(cert2.Thumbprint));
        }
        catch
        {
            return (null, null);
        }
    }

    private static void AppendChunk(Stream stream, IncrementalHash hasher, byte[] buffer, int maxBytes)
    {
        var remaining = maxBytes;
        while (remaining > 0)
        {
            var read = stream.Read(buffer, 0, Math.Min(buffer.Length, remaining));
            if (read <= 0)
            {
                break;
            }

            hasher.AppendData(buffer, 0, read);
            remaining -= read;
        }
    }

    private static string? NormalizeMetadata(string? value)
        => string.IsNullOrWhiteSpace(value) ? null : value.Trim();

    private readonly record struct CacheKey(string NormalizedPath, long FileSizeBytes, long LastWriteTimeUtcTicks)
    {
        public bool Equals(CacheKey other)
            => FileSizeBytes == other.FileSizeBytes
               && LastWriteTimeUtcTicks == other.LastWriteTimeUtcTicks
               && string.Equals(NormalizedPath, other.NormalizedPath, StringComparison.OrdinalIgnoreCase);

        public override int GetHashCode()
            => HashCode.Combine(
                StringComparer.OrdinalIgnoreCase.GetHashCode(NormalizedPath),
                FileSizeBytes,
                LastWriteTimeUtcTicks);
    }

    private readonly record struct CacheEntry(CacheKey Key, AppIdentityInfo Identity);
}
