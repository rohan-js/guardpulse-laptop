using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using GuardPulse.Agent.Core;
using Xunit;

public class UpdateCheckerTests
{
    [Fact]
    public void ParseManifest_ValidJson_ReturnsManifest()
    {
        var sha = new string('a', 64);
        var json = $"{{\"version\":\"0.2.47\",\"sha256\":\"{sha.ToUpperInvariant()}\",\"url\":\"https://example.com/setup.exe\"}}";

        var manifest = UpdateChecker.ParseManifest(json);

        Assert.NotNull(manifest);
        Assert.Equal("0.2.47", manifest.Version);
        Assert.Equal(sha, manifest.Sha256);
        Assert.Equal("https://example.com/setup.exe", manifest.Url);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("{not-json}")]
    [InlineData("{\"version\":\"0.2.47\",\"sha256\":\"short\",\"url\":\"https://example.com/setup.exe\"}")]
    [InlineData("{\"version\":\"0.2.47\",\"sha256\":\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\",\"url\":\"http://example.com/setup.exe\"}")]
    [InlineData("{\"version\":\"bad\",\"sha256\":\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\",\"url\":\"https://example.com/setup.exe\"}")]
    public void ParseManifest_InvalidInputs_ReturnsNull(string? json)
    {
        Assert.Null(UpdateChecker.ParseManifest(json));
    }

    [Theory]
    [InlineData("0.2.46", "0.2.47", true)]
    [InlineData("v0.2.46", "0.3.0", true)]
    [InlineData("0.2.47", "0.2.47", false)]
    [InlineData("0.2.47", "0.2.46", false)]
    [InlineData("0.2", "0.2.0", false)]
    [InlineData("0.2.46", "invalid", false)]
    public void IsNewerVersion_ComparesVersionsCorrectly(string current, string candidate, bool expected)
    {
        Assert.Equal(expected, UpdateChecker.IsNewerVersion(current, candidate));
    }

    [Fact]
    public void VerifySha256_MatchesExactDigestAndRejectsMismatch()
    {
        var tempFile = Path.GetTempFileName();
        try
        {
            var bytes = Encoding.UTF8.GetBytes("guardpulse-installer-payload");
            File.WriteAllBytes(tempFile, bytes);
            var expectedHex = Convert.ToHexString(SHA256.HashData(bytes)).ToLowerInvariant();

            Assert.True(UpdateChecker.VerifySha256(tempFile, expectedHex));
            Assert.True(UpdateChecker.VerifySha256(tempFile, expectedHex.ToUpperInvariant()));
            Assert.False(UpdateChecker.VerifySha256(tempFile, new string('0', 64)));
            Assert.False(UpdateChecker.VerifySha256(tempFile + ".missing", expectedHex));
        }
        finally
        {
            if (File.Exists(tempFile))
            {
                File.Delete(tempFile);
            }
        }
    }

    [Fact]
    public async Task CheckAndApplyAsync_NullManifestUrl_ReturnsNotConfiguredWithoutHttpCall()
    {
        var called = false;
        var handler = new StubHttpMessageHandler(_ =>
        {
            called = true;
            return new HttpResponseMessage(HttpStatusCode.OK);
        });
        using var client = new HttpClient(handler);
        var checker = new UpdateChecker(client, (_, _) => true);

        var result = await checker.CheckAndApplyAsync(null, "0.2.46");

        Assert.Equal(UpdateCheckStatus.NotConfigured, result.Status);
        Assert.False(called);
    }

    [Fact]
    public async Task CheckAndApplyAsync_HashMismatch_DoesNotLaunchInstaller()
    {
        var payload = Encoding.UTF8.GetBytes("tampered-binary");
        var wrongHash = new string('f', 64);
        var manifestJson = $"{{\"version\":\"0.2.47\",\"sha256\":\"{wrongHash}\",\"url\":\"https://updates.example.com/setup.exe\"}}";

        var handler = new StubHttpMessageHandler(req => req.RequestUri!.AbsoluteUri switch
        {
            "https://updates.example.com/manifest.json" => new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent(manifestJson, Encoding.UTF8, "application/json")
            },
            "https://updates.example.com/setup.exe" => new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new ByteArrayContent(payload)
            },
            _ => new HttpResponseMessage(HttpStatusCode.NotFound)
        });

        using var client = new HttpClient(handler);
        var launched = false;
        var checker = new UpdateChecker(client, (_, _) =>
        {
            launched = true;
            return true;
        });

        var result = await checker.CheckAndApplyAsync("https://updates.example.com/manifest.json", "0.2.46");

        Assert.Equal(UpdateCheckStatus.HashMismatch, result.Status);
        Assert.False(launched);
    }

    [Fact]
    public async Task CheckAndApplyAsync_ValidUpdate_LaunchesWithSilentArgs()
    {
        var payload = Encoding.UTF8.GetBytes("valid-installer-binary");
        var hash = Convert.ToHexString(SHA256.HashData(payload)).ToLowerInvariant();
        var manifestJson = $"{{\"version\":\"0.2.47\",\"sha256\":\"{hash}\",\"url\":\"https://updates.example.com/setup.exe\"}}";

        var handler = new StubHttpMessageHandler(req => req.RequestUri!.AbsoluteUri switch
        {
            "https://updates.example.com/manifest.json" => new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new StringContent(manifestJson, Encoding.UTF8, "application/json")
            },
            "https://updates.example.com/setup.exe" => new HttpResponseMessage(HttpStatusCode.OK)
            {
                Content = new ByteArrayContent(payload)
            },
            _ => new HttpResponseMessage(HttpStatusCode.NotFound)
        });

        using var client = new HttpClient(handler);
        string? launchedPath = null;
        string? launchedArgs = null;
        var checker = new UpdateChecker(client, (path, args) =>
        {
            launchedPath = path;
            launchedArgs = args;
            return true;
        });

        try
        {
            var result = await checker.CheckAndApplyAsync("https://updates.example.com/manifest.json", "0.2.46");

            Assert.Equal(UpdateCheckStatus.Launched, result.Status);
            Assert.Equal("0.2.47", result.TargetVersion);
            Assert.NotNull(launchedPath);
            Assert.True(File.Exists(launchedPath));
            Assert.Equal("/VERYSILENT /SUPPRESSMSGBOXES /NORESTART", launchedArgs);
        }
        finally
        {
            if (launchedPath is not null && File.Exists(launchedPath))
            {
                File.Delete(launchedPath);
            }
        }
    }

    private sealed class StubHttpMessageHandler(Func<HttpRequestMessage, HttpResponseMessage> responder) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
            => Task.FromResult(responder(request));
    }
}
