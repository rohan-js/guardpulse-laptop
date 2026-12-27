namespace GuardPulse.Agent.Core;

using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

/// <summary>Outcome of <see cref="HashChainAuditLog.VerifyChain"/>.</summary>
public sealed record AuditChainVerificationResult(
    bool IsValid,
    long VerifiedCount,
    long? BrokenAtSeq = null,
    string? Reason = null);

/// <summary>
/// Append-only tamper-evident JSONL audit log where each entry commits to the previous hash:
/// <c>H_n = HMAC-SHA256(K, H_{n-1} | seq_n | timestamp_n | eventType_n | payload_n)</c>.
/// Serialized exclusively through <see cref="CoreJsonContext"/> for NativeAOT compatibility.
/// </summary>
public sealed class HashChainAuditLog
{
    public const string GenesisHash = "0000000000000000000000000000000000000000000000000000000000000000";

    private readonly string _logPath;
    private readonly byte[] _key;
    private readonly TimeProvider _time;
    private readonly object _gate = new();

    private long _nextSeq;
    private string _tailHash;

    public HashChainAuditLog(string logPath, byte[] hmacKey, TimeProvider? time = null)
    {
        if (string.IsNullOrWhiteSpace(logPath))
        {
            throw new ArgumentException("Log path must be provided.", nameof(logPath));
        }

        ArgumentNullException.ThrowIfNull(hmacKey);
        if (hmacKey.Length < 16)
        {
            throw new ArgumentException("HMAC key must be at least 16 bytes.", nameof(hmacKey));
        }

        _logPath = logPath;
        _key = hmacKey.ToArray();
        _time = time ?? TimeProvider.System;

        var directory = Path.GetDirectoryName(_logPath);
        if (!string.IsNullOrEmpty(directory))
        {
            Directory.CreateDirectory(directory);
        }

        (_nextSeq, _tailHash) = ReadTailState();
    }

    public string LogPath => _logPath;

    /// <summary>Appends a signed audit entry to the JSONL log and returns the persisted entry.</summary>
    public AuditEntry Append(string eventType, string payload, long? timestampMs = null)
    {
        ArgumentNullException.ThrowIfNull(eventType);
        ArgumentNullException.ThrowIfNull(payload);

        lock (_gate)
        {
            var seq = _nextSeq;
            var ts = timestampMs ?? _time.GetUtcNow().ToUnixTimeMilliseconds();
            var prevHash = _tailHash;
            var hash = ComputeHash(prevHash, seq, ts, eventType, payload);

            var entry = new AuditEntry
            {
                Seq = seq,
                TimestampMs = ts,
                EventType = eventType,
                Payload = payload,
                PrevHash = prevHash,
                Hash = hash,
            };

            var line = JsonSerializer.Serialize(entry, CoreJsonContext.Default.AuditEntry) + "\n";
            using (var stream = new FileStream(_logPath, FileMode.Append, FileAccess.Write, FileShare.Read))
            {
                var bytes = Encoding.UTF8.GetBytes(line);
                stream.Write(bytes, 0, bytes.Length);
                stream.Flush(flushToDisk: true);
            }

            _nextSeq = seq + 1;
            _tailHash = hash;
            return entry;
        }
    }

    /// <summary>Verifies the entire hash chain from genesis through the last line on disk.</summary>
    public AuditChainVerificationResult VerifyChain()
    {
        lock (_gate)
        {
            if (!File.Exists(_logPath))
            {
                return new AuditChainVerificationResult(true, 0);
            }

            var expectedPrev = GenesisHash;
            long expectedSeq = 0;
            long verified = 0;

            using var reader = new StreamReader(_logPath, Encoding.UTF8);
            string? line;
            while ((line = reader.ReadLine()) is not null)
            {
                if (string.IsNullOrWhiteSpace(line))
                {
                    continue;
                }

                AuditEntry? entry;
                try
                {
                    entry = JsonSerializer.Deserialize(line, CoreJsonContext.Default.AuditEntry);
                }
                catch (JsonException ex)
                {
                    return new AuditChainVerificationResult(false, verified, expectedSeq, $"Invalid JSON at seq {expectedSeq}: {ex.Message}");
                }

                if (entry is null)
                {
                    return new AuditChainVerificationResult(false, verified, expectedSeq, $"Null entry at seq {expectedSeq}.");
                }

                if (entry.Seq != expectedSeq)
                {
                    return new AuditChainVerificationResult(false, verified, expectedSeq, $"Sequence mismatch: expected {expectedSeq}, found {entry.Seq}.");
                }

                if (!string.Equals(entry.PrevHash, expectedPrev, StringComparison.OrdinalIgnoreCase))
                {
                    return new AuditChainVerificationResult(false, verified, entry.Seq, $"PrevHash mismatch at seq {entry.Seq}.");
                }

                var expectedHash = ComputeHash(entry.PrevHash, entry.Seq, entry.TimestampMs, entry.EventType, entry.Payload);
                var actualBytes = Encoding.UTF8.GetBytes(entry.Hash.ToLowerInvariant());
                var expectedBytes = Encoding.UTF8.GetBytes(expectedHash);
                if (actualBytes.Length != expectedBytes.Length
                    || !CryptographicOperations.FixedTimeEquals(actualBytes, expectedBytes))
                {
                    return new AuditChainVerificationResult(false, verified, entry.Seq, $"Hash verification failed at seq {entry.Seq}.");
                }

                expectedPrev = entry.Hash.ToLowerInvariant();
                expectedSeq++;
                verified++;
            }

            return new AuditChainVerificationResult(true, verified);
        }
    }

    private string ComputeHash(string prevHash, long seq, long timestampMs, string eventType, string payload)
    {
        var eventBytes = Encoding.UTF8.GetBytes(eventType);
        var payloadBytes = Encoding.UTF8.GetBytes(payload);
        var header = Encoding.UTF8.GetBytes($"{prevHash.ToLowerInvariant()}|{seq}|{timestampMs}|{eventBytes.Length}:");
        using var hmac = IncrementalHash.CreateHMAC(HashAlgorithmName.SHA256, _key);
        hmac.AppendData(header);
        hmac.AppendData(eventBytes);
        hmac.AppendData(Encoding.UTF8.GetBytes($"|{payloadBytes.Length}:"));
        hmac.AppendData(payloadBytes);
        return Convert.ToHexString(hmac.GetCurrentHash()).ToLowerInvariant();
    }

    private (long NextSeq, string TailHash) ReadTailState()
    {
        if (!File.Exists(_logPath))
        {
            return (0, GenesisHash);
        }

        try
        {
            string? lastNonEmpty = null;
            using var reader = new StreamReader(_logPath, Encoding.UTF8);
            string? line;
            while ((line = reader.ReadLine()) is not null)
            {
                if (!string.IsNullOrWhiteSpace(line))
                {
                    lastNonEmpty = line;
                }
            }

            if (lastNonEmpty is null)
            {
                return (0, GenesisHash);
            }

            var entry = JsonSerializer.Deserialize(lastNonEmpty, CoreJsonContext.Default.AuditEntry);
            if (entry is not null && !string.IsNullOrWhiteSpace(entry.Hash))
            {
                return (entry.Seq + 1, entry.Hash.ToLowerInvariant());
            }
        }
        catch
        {
            // Leave tail at genesis; VerifyChain() will surface corruption explicitly.
        }

        return (0, GenesisHash);
    }

    /// <summary>Single JSONL record in the tamper-evident audit log.</summary>
    public sealed class AuditEntry
    {
        public long Seq { get; set; }
        public long TimestampMs { get; set; }
        public string EventType { get; set; } = string.Empty;
        public string Payload { get; set; } = string.Empty;
        public string PrevHash { get; set; } = string.Empty;
        public string Hash { get; set; } = string.Empty;
    }
}
