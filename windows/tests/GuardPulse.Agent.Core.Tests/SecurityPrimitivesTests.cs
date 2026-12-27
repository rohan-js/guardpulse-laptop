namespace GuardPulse.Agent.Core.Tests;

using System.Security.Cryptography;
using Xunit;

public sealed class SecurityPrimitivesTests
{
    [Fact]
    public void TpmStateSeal_RoundTripsAndDetectsTampering()
    {
        var key = RandomNumberGenerator.GetBytes(32);
        var seal = new TpmStateSeal(key, isTpmBacked: false);

        var sealedJson = seal.Seal("{\"usage\":42}", sealedAtMs: 1234567890L);
        Assert.True(seal.TryUnseal(sealedJson, out var payload, out var tampered));
        Assert.False(tampered);
        Assert.Equal("{\"usage\":42}", payload);

        var altered = sealedJson.Replace("42", "0");
        Assert.False(seal.TryUnseal(altered, out _, out var detectedTamper));
        Assert.True(detectedTamper);
    }

    [Fact]
    public void HashChainAuditLog_VerifiesValidChainAndDetectsEdit()
    {
        var dir = Path.Combine(Path.GetTempPath(), "gp-audit-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(dir);
        try
        {
            var logPath = Path.Combine(dir, "audit.jsonl");
            var key = RandomNumberGenerator.GetBytes(32);
            var log = new HashChainAuditLog(logPath, key);

            log.Append("serviceStart", "v0.3.0", timestampMs: 1000L);
            log.Append("enforcementLock", "dummy.exe", timestampMs: 2000L);
            log.Append("otaAttempt", "0.3.0", timestampMs: 3000L);

            var ok = log.VerifyChain();
            Assert.True(ok.IsValid);
            Assert.Equal(3, ok.VerifiedCount);

            var content = File.ReadAllText(logPath).Replace("dummy.exe", "other.exe");
            File.WriteAllText(logPath, content);

            var bad = log.VerifyChain();
            Assert.False(bad.IsValid);
            Assert.Equal(1, bad.BrokenAtSeq);
        }
        finally
        {
            if (Directory.Exists(dir)) Directory.Delete(dir, recursive: true);
        }
    }

    [Fact]
    public void E2eeCrypto_X25519EnvelopeRoundTrips()
    {
        var recipient = E2eeCrypto.GenerateKeyPair();
        var aad = "device-1|snapshot"u8.ToArray();

        var env = E2eeCrypto.Encrypt("hello-encrypted-world", recipient.PublicKey, aad);
        var json = E2eeCrypto.SerializeEnvelope(env);
        var parsed = E2eeCrypto.DeserializeEnvelope(json);
        Assert.NotNull(parsed);

        var plain = E2eeCrypto.Decrypt(parsed!, recipient.PrivateKey);
        Assert.Equal("hello-encrypted-world", plain);
    }
}
