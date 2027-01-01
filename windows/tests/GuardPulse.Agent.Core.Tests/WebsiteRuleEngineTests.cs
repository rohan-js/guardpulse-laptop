namespace GuardPulse.Agent.Core.Tests;

using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json;
using GuardPulse.Protocol;
using Xunit;

public sealed class WebsiteRuleEngineTests
{
    private static string FindVectorsPath()
    {
        var dir = new DirectoryInfo(AppContext.BaseDirectory);
        while (dir is not null)
        {
            var candidate = Path.Combine(dir.FullName, "schema", "vectors", "website-rules-vectors.json");
            if (File.Exists(candidate))
            {
                return candidate;
            }

            dir = dir.Parent;
        }

        throw new FileNotFoundException("Could not locate schema/vectors/website-rules-vectors.json from " + AppContext.BaseDirectory);
    }

    private static JsonDocument LoadVectors() => JsonDocument.Parse(File.ReadAllText(FindVectorsPath()));

    private static CanonicalWebsiteRule ParseRule(JsonElement el)
    {
        var type = el.GetProperty("type").GetString() == "path"
            ? WebsiteRuleType.Path
            : WebsiteRuleType.Domain;
        var host = el.GetProperty("host").GetString()!;
        string? path = el.TryGetProperty("path", out var pathEl) && pathEl.ValueKind == JsonValueKind.String
            ? pathEl.GetString()
            : null;
        var scope = el.GetProperty("scope").GetString() == "exact_host"
            ? WebsiteRuleScope.ExactHost
            : WebsiteRuleScope.WholeSite;
        var action = el.GetProperty("action").GetString() switch
        {
            "allow" => WebsiteRuleAction.Allow,
            "limit" => WebsiteRuleAction.Limit,
            _ => WebsiteRuleAction.Block,
        };
        int? dailyLimit = el.TryGetProperty("dailyLimitMinutes", out var dl) && dl.ValueKind == JsonValueKind.Number
            ? dl.GetInt32()
            : null;
        int? startMin = el.TryGetProperty("startMinute", out var sm) && sm.ValueKind == JsonValueKind.Number
            ? sm.GetInt32()
            : null;
        int? endMin = el.TryGetProperty("endMinute", out var em) && em.ValueKind == JsonValueKind.Number
            ? em.GetInt32()
            : null;

        return new CanonicalWebsiteRule(type, host, path, scope, action, dailyLimit, startMin, endMin);
    }

    private static string[] ReadStringArray(JsonElement el) =>
        el.EnumerateArray().Select(x => x.GetString()!).ToArray();

    [Fact]
    public void NormalizationVectors_AllPass()
    {
        using var doc = LoadVectors();
        var vectors = doc.RootElement.GetProperty("normalizationVectors").EnumerateArray().ToList();
        Assert.NotEmpty(vectors);

        foreach (var v in vectors)
        {
            var name = v.GetProperty("name").GetString()!;
            var input = v.GetProperty("input").GetString()!;
            var expected = v.GetProperty("expected");
            var expectedValid = expected.GetProperty("valid").GetBoolean();

            var actual = WebsiteRuleEngine.NormalizeInput(input);
            if (!expectedValid)
            {
                Assert.True(actual is null, $"[{name}] expected invalid for '{input}', got {actual}");
                continue;
            }

            Assert.True(actual is not null, $"[{name}] expected valid for '{input}', got null");
            var expectedType = expected.GetProperty("type").GetString() == "path"
                ? WebsiteRuleType.Path
                : WebsiteRuleType.Domain;
            var expectedHost = expected.GetProperty("host").GetString()!;
            var expectedPath = expected.GetProperty("path").ValueKind == JsonValueKind.String
                ? expected.GetProperty("path").GetString()
                : null;
            var expectedKey = expected.GetProperty("canonicalKey").GetString()!;

            Assert.True(expectedType == actual!.Type, $"[{name}] type mismatch");
            Assert.True(expectedHost == actual.Host, $"[{name}] host mismatch: expected '{expectedHost}', got '{actual.Host}'");
            Assert.True(expectedPath == actual.Path, $"[{name}] path mismatch: expected '{expectedPath}', got '{actual.Path}'");
            Assert.True(expectedKey == actual.CanonicalKey, $"[{name}] canonicalKey mismatch: expected '{expectedKey}', got '{actual.CanonicalKey}'");
        }
    }

    [Fact]
    public void MatchingVectors_AllPass()
    {
        using var doc = LoadVectors();
        var vectors = doc.RootElement.GetProperty("matchingVectors").EnumerateArray().ToList();
        Assert.NotEmpty(vectors);

        foreach (var v in vectors)
        {
            var name = v.GetProperty("name").GetString()!;
            var allowOnly = v.GetProperty("websiteAllowlistOnly").GetBoolean();
            var rules = v.GetProperty("rules").EnumerateArray().Select(ParseRule).ToList();
            var url = v.GetProperty("url").GetString()!;
            var expectedMatched = v.GetProperty("expectedMatched").GetBoolean();
            WebsiteRuleAction? expectedAction = v.GetProperty("expectedAction").ValueKind == JsonValueKind.String
                ? v.GetProperty("expectedAction").GetString() switch
                {
                    "allow" => WebsiteRuleAction.Allow,
                    "limit" => WebsiteRuleAction.Limit,
                    _ => WebsiteRuleAction.Block,
                }
                : null;
            var expectedReason = v.GetProperty("expectedReason").ValueKind == JsonValueKind.String
                ? v.GetProperty("expectedReason").GetString()
                : null;

            var policy = WebsiteRuleEngine.BuildCompiledPolicy(rules, websiteAllowlistOnly: allowOnly);
            var actual = WebsiteRuleEngine.Matches(policy, url);

            Assert.True(expectedMatched == actual.Matched, $"[{name}] matched mismatch for '{url}': expected {expectedMatched}, got {actual.Matched} ({actual.Reason})");
            Assert.True(expectedAction == actual.Action, $"[{name}] action mismatch for '{url}': expected {expectedAction}, got {actual.Action}");
            Assert.True(expectedReason == actual.Reason, $"[{name}] reason mismatch for '{url}': expected '{expectedReason}', got '{actual.Reason}'");
        }
    }

    [Fact]
    public void CompiledPatternVectors_AllPass()
    {
        using var doc = LoadVectors();
        var vectors = doc.RootElement.GetProperty("compiledPatternVectors").EnumerateArray().ToList();
        Assert.NotEmpty(vectors);

        foreach (var v in vectors)
        {
            var name = v.GetProperty("name").GetString()!;
            var allowOnly = v.GetProperty("websiteAllowlistOnly").GetBoolean();
            var rules = v.GetProperty("rules").EnumerateArray().Select(ParseRule).ToList();

            var expectedChromiumBlock = ReadStringArray(v.GetProperty("chromiumBlocklist"));
            var expectedChromiumAllow = ReadStringArray(v.GetProperty("chromiumAllowlist"));
            var expectedFirefoxBlock = ReadStringArray(v.GetProperty("firefoxBlockPatterns"));
            var expectedFirefoxAllow = ReadStringArray(v.GetProperty("firefoxAllowPatterns"));

            var policy = WebsiteRuleEngine.BuildCompiledPolicy(rules, websiteAllowlistOnly: allowOnly);

            Assert.True(
                expectedChromiumBlock.SequenceEqual(policy.ChromiumBlocklist),
                $"[{name}] chromiumBlocklist mismatch:\n  expected: [{string.Join(", ", expectedChromiumBlock)}]\n  actual:   [{string.Join(", ", policy.ChromiumBlocklist)}]");
            Assert.True(
                expectedChromiumAllow.SequenceEqual(policy.ChromiumAllowlist),
                $"[{name}] chromiumAllowlist mismatch:\n  expected: [{string.Join(", ", expectedChromiumAllow)}]\n  actual:   [{string.Join(", ", policy.ChromiumAllowlist)}]");
            Assert.True(
                expectedFirefoxBlock.SequenceEqual(policy.FirefoxBlockPatterns),
                $"[{name}] firefoxBlockPatterns mismatch:\n  expected: [{string.Join(", ", expectedFirefoxBlock)}]\n  actual:   [{string.Join(", ", policy.FirefoxBlockPatterns)}]");
            Assert.True(
                expectedFirefoxAllow.SequenceEqual(policy.FirefoxAllowPatterns),
                $"[{name}] firefoxAllowPatterns mismatch:\n  expected: [{string.Join(", ", expectedFirefoxAllow)}]\n  actual:   [{string.Join(", ", policy.FirefoxAllowPatterns)}]");
        }
    }

    [Fact]
    public void BuildCompiledPolicy_FromSnapshot_SeparatesHostsExtensionAndCategories()
    {
        var snapshot = new ControlSnapshotV2(
            RevisionId: "rev-1",
            UpdatedAt: 1000L,
            UpdatedBy: "parent",
            Apps: new Dictionary<string, ControlAppRule>(),
            Modes: new Dictionary<string, ControlMode>(),
            ActiveMode: null,
            SafeMode: new ControlSafeMode(),
            Pin: null,
            CustomBlockedDomains: new ControlCustomBlockedDomains(new[]
            {
                "facebook.com",
                "youtube.com/shorts",
                "www.msftconnecttest.com",
            }),
            SiteRules: new Dictionary<string, ControlSiteRule>
            {
                ["youtube.com"] = new ControlSiteRule("youtube.com", Blocked: true, ExactHost: true),
                ["music.youtube.com"] = new ControlSiteRule("music.youtube.com", Blocked: false, ExactHost: true),
            },
            GuardFlags: new ControlGuardFlags(
                WebsiteAllowlistOnly: false,
                BlockOtherExtensions: true,
                BlockUnsupportedBrowsers: true));

        var policy = WebsiteRuleEngine.BuildCompiledPolicy(snapshot, new[] { "casino.example" });

        // NeverBlockDomains and paths must never land in HostsExactCustomDomains; categories stay separate.
        Assert.Contains("facebook.com", policy.HostsExactCustomDomains);
        Assert.Contains("www.facebook.com", policy.HostsExactCustomDomains);
        Assert.Contains("youtube.com", policy.HostsExactCustomDomains);
        Assert.Contains("www.youtube.com", policy.HostsExactCustomDomains);
        Assert.DoesNotContain("www.msftconnecttest.com", policy.HostsExactCustomDomains);
        Assert.DoesNotContain("casino.example", policy.HostsExactCustomDomains);
        Assert.DoesNotContain(policy.HostsExactCustomDomains, d => d.Contains('/'));

        // Extension rules split cleanly.
        Assert.Equal(new[] { "youtube.com" }, policy.ExtensionRules.ExactDomains);
        Assert.Contains("facebook.com", policy.ExtensionRules.Domains);
        Assert.Contains("casino.example", policy.ExtensionRules.Domains);
        Assert.Equal(new[] { "youtube.com/shorts" }, policy.ExtensionRules.Paths);
        Assert.Equal(new[] { "music.youtube.com" }, policy.ExtensionRules.AllowDomains);

        // Matching respects exact_host + explicit allow.
        Assert.True(WebsiteRuleEngine.Matches(policy, "https://www.youtube.com/watch").Matched);
        Assert.Equal(WebsiteRuleAction.Allow, WebsiteRuleEngine.Matches(policy, "https://music.youtube.com/").Action);
        Assert.True(WebsiteRuleEngine.Matches(policy, "https://m.facebook.com/").Matched);
        Assert.True(WebsiteRuleEngine.Matches(policy, "https://sub.casino.example/").Matched);
    }

    [Fact]
    public void BuildCompiledPolicy_AllowOnlyNeverPutsWildcardInHosts()
    {
        var snapshot = new ControlSnapshotV2(
            RevisionId: "rev-2",
            UpdatedAt: 2000L,
            UpdatedBy: "parent",
            Apps: new Dictionary<string, ControlAppRule>(),
            Modes: new Dictionary<string, ControlMode>(),
            ActiveMode: null,
            SafeMode: new ControlSafeMode(),
            Pin: null,
            SiteRules: new Dictionary<string, ControlSiteRule>
            {
                ["khanacademy.org"] = new ControlSiteRule("khanacademy.org", Blocked: false),
            },
            GuardFlags: new ControlGuardFlags(WebsiteAllowlistOnly: true));

        var policy = WebsiteRuleEngine.BuildCompiledPolicy(snapshot);

        Assert.Equal(new[] { "*" }, policy.ChromiumBlocklist);
        Assert.Contains("localhost", policy.ChromiumAllowlist);
        Assert.Contains("127.0.0.1", policy.ChromiumAllowlist);
        Assert.Contains("[::1]", policy.ChromiumAllowlist);
        Assert.Contains(".khanacademy.org", policy.ChromiumAllowlist);
        Assert.Contains(".www.khanacademy.org", policy.ChromiumAllowlist);
        Assert.Empty(policy.HostsExactCustomDomains);
        Assert.True(policy.ExtensionRules.WebsiteAllowlistOnly);
    }

    [Fact]
    public void Matches_LimitRuleWindowChecksCurrentMinute()
    {
        var policy = WebsiteRuleEngine.BuildCompiledPolicy(new[]
        {
            new CanonicalWebsiteRule(
                WebsiteRuleType.Domain,
                "reddit.com",
                Scope: WebsiteRuleScope.WholeSite,
                Action: WebsiteRuleAction.Limit,
                StartMinute: 15 * 60,
                EndMinute: 18 * 60),
        });

        Assert.False(WebsiteRuleEngine.Matches(policy, "https://www.reddit.com/", currentMinute: 16 * 60).Matched);
        var outside = WebsiteRuleEngine.Matches(policy, "https://www.reddit.com/", currentMinute: 20 * 60);
        Assert.True(outside.Matched);
        Assert.Equal(WebsiteRuleAction.Limit, outside.Action);
    }

    [Fact]
    public void BuildCompiledPolicy_StripsTrailingDotAndNormalizesIdnToPunycode()
    {
        var policy = WebsiteRuleEngine.BuildCompiledPolicy(new[]
        {
            new CanonicalWebsiteRule(WebsiteRuleType.Domain, "https://youtube.com./", Scope: WebsiteRuleScope.ExactHost),
            new CanonicalWebsiteRule(WebsiteRuleType.Domain, "bücher.example", Scope: WebsiteRuleScope.WholeSite),
        });

        Assert.Contains(".youtube.com", policy.ChromiumBlocklist);
        Assert.Contains(".www.youtube.com", policy.ChromiumBlocklist);
        Assert.Contains("xn--bcher-kva.example", policy.ChromiumBlocklist);
        Assert.DoesNotContain(policy.ChromiumBlocklist, p => p.EndsWith('.'));
        Assert.True(WebsiteRuleEngine.Matches(policy, "https://youtube.com./").Matched);
        Assert.False(WebsiteRuleEngine.Matches(policy, "https://music.youtube.com./").Matched);
        Assert.True(WebsiteRuleEngine.Matches(policy, "https://xn--bcher-kva.example/").Matched);
        Assert.True(WebsiteRuleEngine.Matches(policy, "https://bücher.example/").Matched);
    }

    [Fact]
    public void Matches_PathSegmentBoundaries_Strict()
    {
        var policy = WebsiteRuleEngine.BuildCompiledPolicy(new[]
        {
            new CanonicalWebsiteRule(WebsiteRuleType.Path, "youtube.com", "/shorts", WebsiteRuleScope.WholeSite),
        });

        Assert.True(WebsiteRuleEngine.Matches(policy, "https://youtube.com/shorts").Matched);
        Assert.True(WebsiteRuleEngine.Matches(policy, "https://youtube.com/shorts/").Matched);
        Assert.True(WebsiteRuleEngine.Matches(policy, "https://youtube.com/shorts/abc").Matched);
        Assert.True(WebsiteRuleEngine.Matches(policy, "https://youtube.com/shorts?x=1").Matched);
        Assert.False(WebsiteRuleEngine.Matches(policy, "https://youtube.com/shortsExtra").Matched);
    }
}
