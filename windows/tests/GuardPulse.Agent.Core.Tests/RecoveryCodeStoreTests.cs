namespace GuardPulse.Agent.Core.Tests;

using GuardPulse.Agent.Core;
using Xunit;

public sealed class RecoveryCodeStoreTests
{
    [Fact]
    public void GenerateNewSet_ProducesFiveUniqueTenCharCodes_AndPersistsHashes()
    {
        var secrets = new InMemorySecretStore();
        var store = new RecoveryCodeStore(secrets);

        var (plainCodes, publicHashes) = store.GenerateNewSet();

        Assert.Equal(5, plainCodes.Count);
        Assert.Equal(5, publicHashes.Count);
        Assert.Equal(5, plainCodes.Distinct(StringComparer.Ordinal).Count());
        Assert.All(plainCodes, code => Assert.Equal(10, code.Length));
        Assert.All(publicHashes, hash => Assert.Contains(':', hash));
        Assert.NotNull(secrets.Get(RecoveryCodeStore.SecretStoreKey));
        Assert.Equal(5, store.RemainingCount);
    }

    [Fact]
    public void VerifyAndConsume_ConsumesCodeOnce_AndRejectsReuse()
    {
        var secrets = new InMemorySecretStore();
        var store = new RecoveryCodeStore(secrets);
        var (plainCodes, _) = store.GenerateNewSet();

        var first = plainCodes[0];
        var formatted = $"{first[..5].ToLowerInvariant()}-{first[5..].ToLowerInvariant()}";

        Assert.True(store.VerifyAndConsume(formatted));
        Assert.Equal(4, store.RemainingCount);

        // Second use of the same code must fail.
        Assert.False(store.VerifyAndConsume(first));
        Assert.Equal(4, store.RemainingCount);
    }

    [Fact]
    public void VerifyAndConsume_RejectsInvalidCandidates_WithoutConsumingValidCodes()
    {
        var secrets = new InMemorySecretStore();
        var store = new RecoveryCodeStore(secrets);
        store.GenerateNewSet();

        Assert.False(store.VerifyAndConsume(null));
        Assert.False(store.VerifyAndConsume(""));
        Assert.False(store.VerifyAndConsume("SHORT"));
        Assert.False(store.VerifyAndConsume("INVALID000"));
        Assert.Equal(5, store.RemainingCount);
    }

    [Fact]
    public void VerifyAndConsume_AllFiveCodes_ClearsSecretStoreKey()
    {
        var secrets = new InMemorySecretStore();
        var store = new RecoveryCodeStore(secrets);
        var (plainCodes, _) = store.GenerateNewSet();

        foreach (var code in plainCodes)
        {
            Assert.True(store.VerifyAndConsume(code));
        }

        Assert.Equal(0, store.RemainingCount);
        Assert.Null(secrets.Get(RecoveryCodeStore.SecretStoreKey));
    }

    private sealed class InMemorySecretStore : ISecretStore
    {
        private readonly Dictionary<string, string> _data = new(StringComparer.Ordinal);

        public string? Get(string key) => _data.TryGetValue(key, out var value) ? value : null;

        public void Set(string key, string value) => _data[key] = value;

        public void SetMany(IReadOnlyDictionary<string, string?> entries)
        {
            foreach (var (k, v) in entries)
            {
                if (v is null) _data.Remove(k);
                else _data[k] = v;
            }
        }

        public void Delete(string key) => _data.Remove(key);
    }
}
