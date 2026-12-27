namespace GuardPulse.Agent.Core;

using System.Security.Cryptography;
using System.Text;
using System.Text.Json;

/// <summary>
/// Generates, hashes, persists, and atomically consumes one-time 10-character recovery codes
/// backed by <see cref="ISecretStore"/>.
/// </summary>
public sealed class RecoveryCodeStore
{
    /// <summary>Key under which salted recovery code hashes are persisted in <see cref="ISecretStore"/>.</summary>
    public const string SecretStoreKey = "recovery.hashes";

    /// <summary>Number of one-time recovery codes generated per set.</summary>
    public const int CodeCount = 5;

    /// <summary>Length of each generated recovery code in characters.</summary>
    public const int CodeLength = 10;

    private const int SaltLengthBytes = 16;
    private const string Alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

    private readonly ISecretStore _secretStore;
    private readonly object _gate = new();

    /// <summary>
    /// Initializes a new <see cref="RecoveryCodeStore"/> backed by <paramref name="secretStore"/>.
    /// </summary>
    public RecoveryCodeStore(ISecretStore secretStore)
    {
        _secretStore = secretStore ?? throw new ArgumentNullException(nameof(secretStore));
    }

    /// <summary>Gets the number of unconsumed recovery codes currently stored.</summary>
    public int RemainingCount
    {
        get
        {
            lock (_gate)
            {
                return LoadEntriesUnsafe().Count;
            }
        }
    }

    /// <summary>
    /// Generates a fresh set of 5 one-time 10-character recovery codes, persists their salted
    /// SHA-256 hashes in <see cref="ISecretStore"/> under <see cref="SecretStoreKey"/>, and returns
    /// both the plaintext codes (for one-time display) and the public salted hashes.
    /// </summary>
    public (IReadOnlyList<string> PlainCodes, IReadOnlyList<string> PublicHashes) GenerateNewSet()
    {
        var plainCodes = new List<string>(CodeCount);
        var entries = new List<StoredRecoveryEntry>(CodeCount);
        var publicHashes = new List<string>(CodeCount);

        for (var i = 0; i < CodeCount; i++)
        {
            var code = GenerateCode();
            var saltBytes = new byte[SaltLengthBytes];
            RandomNumberGenerator.Fill(saltBytes);
            var salt = ToBase64Url(saltBytes);
            var hash = ComputeSaltedHash(code, salt);

            plainCodes.Add(code);
            entries.Add(new StoredRecoveryEntry(salt, hash));
            publicHashes.Add($"{salt}:{hash}");
        }

        lock (_gate)
        {
            SaveEntriesUnsafe(entries);
        }

        return (plainCodes, publicHashes);
    }

    /// <summary>
    /// Verifies <paramref name="candidate"/> against the stored salted hashes and, if valid,
    /// atomically burns the matching code so it cannot be reused.
    /// </summary>
    /// <param name="candidate">Recovery code entered by the parent (case-insensitive; hyphens/spaces ignored).</param>
    /// <returns><see langword="true"/> if a matching code was found and consumed; otherwise <see langword="false"/>.</returns>
    public bool VerifyAndConsume(string? candidate)
    {
        var normalized = NormalizeCandidate(candidate);
        if (normalized.Length != CodeLength)
        {
            return false;
        }

        lock (_gate)
        {
            var entries = LoadEntriesUnsafe();
            if (entries.Count == 0)
            {
                return false;
            }

            var matchedIndex = -1;
            for (var i = 0; i < entries.Count; i++)
            {
                var entry = entries[i];
                if (string.IsNullOrWhiteSpace(entry.Salt) || string.IsNullOrWhiteSpace(entry.Hash))
                {
                    continue;
                }

                var actualHash = ComputeSaltedHash(normalized, entry.Salt);
                var actualBytes = Encoding.UTF8.GetBytes(actualHash);
                var expectedBytes = Encoding.UTF8.GetBytes(entry.Hash);

                if (actualBytes.Length == expectedBytes.Length
                    && CryptographicOperations.FixedTimeEquals(actualBytes, expectedBytes))
                {
                    matchedIndex = i;
                    break;
                }
            }

            if (matchedIndex < 0)
            {
                return false;
            }

            entries.RemoveAt(matchedIndex);
            SaveEntriesUnsafe(entries);
            return true;
        }
    }

    private List<StoredRecoveryEntry> LoadEntriesUnsafe()
    {
        var raw = _secretStore.Get(SecretStoreKey);
        if (string.IsNullOrWhiteSpace(raw))
        {
            return new List<StoredRecoveryEntry>();
        }

        try
        {
            return JsonSerializer.Deserialize(raw, CoreJsonContext.Default.ListStoredRecoveryEntry) ?? new List<StoredRecoveryEntry>();
        }
        catch
        {
            return new List<StoredRecoveryEntry>();
        }
    }

    private void SaveEntriesUnsafe(List<StoredRecoveryEntry> entries)
    {
        if (entries.Count == 0)
        {
            _secretStore.Delete(SecretStoreKey);
            return;
        }

        var json = JsonSerializer.Serialize(entries, CoreJsonContext.Default.ListStoredRecoveryEntry);
        _secretStore.Set(SecretStoreKey, json);
    }

    private static string GenerateCode()
    {
        Span<char> chars = stackalloc char[CodeLength];
        for (var i = 0; i < CodeLength; i++)
        {
            chars[i] = Alphabet[RandomNumberGenerator.GetInt32(Alphabet.Length)];
        }

        return new string(chars);
    }

    private static string ComputeSaltedHash(string normalizedCode, string salt)
    {
        var payload = Encoding.UTF8.GetBytes($"{salt}:{normalizedCode}");
        var digest = SHA256.HashData(payload);
        return ToBase64Url(digest);
    }

    private static string ToBase64Url(byte[] bytes)
        => Convert.ToBase64String(bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_');

    private static string NormalizeCandidate(string? candidate)
    {
        if (string.IsNullOrWhiteSpace(candidate))
        {
            return string.Empty;
        }

        var sb = new StringBuilder(candidate.Length);
        foreach (var ch in candidate)
        {
            if (char.IsWhiteSpace(ch) || ch == '-')
            {
                continue;
            }

            sb.Append(char.ToUpperInvariant(ch));
        }

        return sb.ToString();
    }

    internal sealed record StoredRecoveryEntry(string Salt, string Hash);
}
