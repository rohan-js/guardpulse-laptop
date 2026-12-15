namespace GuardPulse.Agent.Core.Tests;

using System.Net.Http;
using System.Threading.Tasks;
using Xunit;

public sealed class BlockPageServerTests
{
    [Fact]
    public async Task ServesBlockedHtmlAndDynamicSiteStatus()
    {
        using var server = new BlockPageServer(preferredPort: 0);
        var blocked = true;
        server.UpdateRuleChecker(_ => blocked);

        Assert.True(server.TryStart());
        Assert.True(server.IsRunning);
        Assert.True(server.Port > 0);

        using var http = new HttpClient();
        var baseUrl = $"http://127.0.0.1:{server.Port}";

        var html = await http.GetStringAsync($"{baseUrl}/blocked?url=https%3A%2F%2Fyoutube.com%2F&rule=exact%3Ayoutube.com");
        Assert.Contains("youtube.com", html);
        Assert.Contains("/api/site-status", html);

        var statusBlocked = await http.GetStringAsync($"{baseUrl}/api/site-status?url=https%3A%2F%2Fyoutube.com%2F");
        Assert.Equal("{\"blocked\":true}", statusBlocked);

        blocked = false;
        var statusAllowed = await http.GetStringAsync($"{baseUrl}/api/site-status?url=https%3A%2F%2Fyoutube.com%2F");
        Assert.Equal("{\"blocked\":false}", statusAllowed);
    }

    [Fact]
    public async Task RejectsUnsafeSchemes()
    {
        using var server = new BlockPageServer(preferredPort: 0);
        server.UpdateRuleChecker(_ => true);
        Assert.True(server.TryStart());

        using var http = new HttpClient();
        var baseUrl = $"http://127.0.0.1:{server.Port}";

        var status = await http.GetStringAsync($"{baseUrl}/api/site-status?url=javascript%3Aalert(1)");
        Assert.Equal("{\"blocked\":false}", status);

        var html = await http.GetStringAsync($"{baseUrl}/blocked?url=javascript%3Aalert(1)");
        Assert.DoesNotContain("javascript:alert(1)", html);
    }
}
