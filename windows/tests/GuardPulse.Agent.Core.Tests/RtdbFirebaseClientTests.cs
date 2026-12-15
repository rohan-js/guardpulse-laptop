namespace GuardPulse.Agent.Core.Tests;

using System.Diagnostics;
using System.IO;
using System.Text.Json.Nodes;
using GuardPulse.Agent.Core;
using Xunit;

public class RtdbFirebaseClientTests
{
    [Fact]
    public async Task WaitForRetryDelayOrKickAsync_ReturnsImmediatelyWhenKicked()
    {
        var dir = Path.Combine(Path.GetTempPath(), "gp-rtdb-tests-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(dir);
        try
        {
            var config = new AgentConfig("test-key", "test-proj", "https://example.firebaseio.com");
            var secrets = new DpapiSecretStore("secrets.bin", directory: dir);
            var client = new RtdbFirebaseClient(config, secrets);

            var sw = Stopwatch.StartNew();
            var waitTask = client.WaitForRetryDelayOrKickAsync(TimeSpan.FromSeconds(30), CancellationToken.None);
            await Task.Delay(25);
            client.KickReconnect();
            var kicked = await waitTask;
            sw.Stop();

            Assert.True(kicked);
            Assert.True(sw.Elapsed < TimeSpan.FromSeconds(5), $"Expected fast kick wakeup, took {sw.Elapsed}");
        }
        finally
        {
            try { Directory.Delete(dir, recursive: true); } catch { }
        }
    }

    [Fact]
    public void MergePayload_NonRootPatch_MergesIntoExistingObjectInsteadOfReplacing()
    {
        JsonNode? root = JsonNode.Parse("""
        {
          "apps": {
            "a": { "dailyLimitMinutes": 30, "manualBlocked": false },
            "b": { "manualBlocked": false }
          }
        }
        """);

        RtdbFirebaseClient.MergePayload(
            isPatch: true,
            """{"path":"/apps/a","data":{"manualBlocked":true}}""",
            ref root);

        Assert.NotNull(root);
        Assert.Equal(30, root!["apps"]?["a"]?["dailyLimitMinutes"]?.GetValue<int>());
        Assert.True(root["apps"]?["a"]?["manualBlocked"]?.GetValue<bool>());
        Assert.False(root["apps"]?["b"]?["manualBlocked"]?.GetValue<bool>());
    }
}
