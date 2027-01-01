namespace GuardPulse.Agent.Core;

using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text;
using GuardPulse.Protocol;

public enum WebsiteRuleType
{
    Domain,
    Path,
}

public enum WebsiteRuleScope
{
    WholeSite,
    ExactHost,
}

public enum WebsiteRuleAction
{
    Block,
    Allow,
    Limit,
}

public sealed record NormalizedWebsiteInput(
    WebsiteRuleType Type,
    string Host,
    string? Path,
    string CanonicalKey);

public sealed record CanonicalWebsiteRule(
    WebsiteRuleType Type,
    string Host,
    string? Path = null,
    WebsiteRuleScope Scope = WebsiteRuleScope.WholeSite,
    WebsiteRuleAction Action = WebsiteRuleAction.Block,
    int? DailyLimitMinutes = null,
    int? StartMinute = null,
    int? EndMinute = null)
{
    public string CanonicalKey => Path is null ? Host : Host + Path;
}

public sealed record CompiledExtensionWebsiteRules(
    IReadOnlyList<string> ExactDomains,
    IReadOnlyList<string> Domains,
    IReadOnlyList<string> Paths,
    IReadOnlyList<string> AllowDomains,
    bool WebsiteAllowlistOnly);

public sealed record CompiledWebsitePolicy(
    IReadOnlyList<CanonicalWebsiteRule> CanonicalRules,
    IReadOnlyList<string> ChromiumBlocklist,
    IReadOnlyList<string> ChromiumAllowlist,
    IReadOnlyList<string> FirefoxBlockPatterns,
    IReadOnlyList<string> FirefoxAllowPatterns,
    IReadOnlyList<string> HostsExactCustomDomains,
    CompiledExtensionWebsiteRules ExtensionRules,
    bool WebsiteAllowlistOnly);

public sealed record WebsiteMatchResult(
    bool Matched,
    WebsiteRuleAction? Action,
    string? Reason,
    CanonicalWebsiteRule? Rule = null);

/// <summary>
/// Canonical, pure, deterministic website rule normalizer, compiler, and matcher shared across
/// hosts-file, Chromium enterprise policies, Firefox WebsiteFilter, and MV3 extension rule export.
/// </summary>
public static class WebsiteRuleEngine
{
    private static readonly IdnMapping Idn = new() { AllowUnassigned = false, UseStd3AsciiRules = true };

    private static readonly string[] ChromiumLoopbackAllowlist =
    [
        "localhost",
        "127.0.0.1",
        "[::1]",
    ];

    private static readonly string[] FirefoxLoopbackAllowlist =
    [
        "*://localhost/*",
        "*://127.0.0.1/*",
        "*://[::1]/*",
    ];

    /// <summary>
    /// Normalizes a parent-entered domain/URL rule.
    /// Lowercases only the hostname (IDN-to-punycode safe), preserves path/query case,
    /// strips scheme, port, fragment, trailing dot, and leading <c>www.</c> prefix,
    /// and rejects invalid domains, non-http(s) schemes, userinfo, and wildcards.
    /// </summary>
    public static NormalizedWebsiteInput? NormalizeInput(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw))
        {
            return null;
        }

        var s = raw.Trim();
        var schemeSep = s.IndexOf("://", StringComparison.Ordinal);
        if (schemeSep >= 0)
        {
            var scheme = s[..schemeSep];
            if (!string.Equals(scheme, "http", StringComparison.OrdinalIgnoreCase)
                && !string.Equals(scheme, "https", StringComparison.OrdinalIgnoreCase))
            {
                return null;
            }

            s = s[(schemeSep + 3)..];
        }

        if (s.Length == 0 || ContainsWhitespaceOrControl(s))
        {
            return null;
        }

        // Split authority from path/query/fragment.
        var delimIdx = s.IndexOfAny(['/', '?', '#']);
        var authority = delimIdx >= 0 ? s[..delimIdx] : s;
        var rest = delimIdx >= 0 ? s[delimIdx..] : "";

        // Reject userinfo (@) and brackets/wildcards in authority.
        if (authority.Length == 0
            || authority.Contains('@', StringComparison.Ordinal)
            || authority.Contains('*', StringComparison.Ordinal)
            || authority.Contains('[', StringComparison.Ordinal)
            || authority.Contains(']', StringComparison.Ordinal))
        {
            return null;
        }

        // Strip optional numeric port, rejecting scheme prefixes like "javascript:alert(1)".
        var hostPart = authority;
        var colonIdx = authority.IndexOf(':');
        if (colonIdx >= 0)
        {
            if (authority.IndexOf(':', colonIdx + 1) >= 0)
            {
                return null;
            }

            var portPart = authority[(colonIdx + 1)..];
            hostPart = authority[..colonIdx];
            if (!int.TryParse(portPart, NumberStyles.None, CultureInfo.InvariantCulture, out var port)
                || port < 1
                || port > 65535)
            {
                return null;
            }
        }

        var host = NormalizeHost(hostPart);
        if (host is null)
        {
            return null;
        }

        // Strip fragment from rest while preserving exact path/query case.
        var hashIdx = rest.IndexOf('#');
        if (hashIdx >= 0)
        {
            rest = rest[..hashIdx];
        }

        if (rest.Length == 0 || rest == "/")
        {
            return new NormalizedWebsiteInput(WebsiteRuleType.Domain, host, null, host);
        }

        string normalizedPath;
        if (rest[0] == '?')
        {
            normalizedPath = "/" + rest;
        }
        else
        {
            var qIdx = rest.IndexOf('?');
            var pathOnly = qIdx >= 0 ? rest[..qIdx] : rest;
            var queryOnly = qIdx >= 0 ? rest[qIdx..] : "";
            pathOnly = CollapseConsecutiveSlashes(pathOnly);
            if (pathOnly.Length > 1 && pathOnly.EndsWith('/'))
            {
                pathOnly = pathOnly.TrimEnd('/');
            }

            if (pathOnly.Length == 0)
            {
                pathOnly = "/";
            }

            normalizedPath = pathOnly + queryOnly;
        }

        if (normalizedPath == "/")
        {
            return new NormalizedWebsiteInput(WebsiteRuleType.Domain, host, null, host);
        }

        return new NormalizedWebsiteInput(WebsiteRuleType.Path, host, normalizedPath, host + normalizedPath);
    }

    /// <summary>
    /// Compiles a <see cref="ControlSnapshotV2"/> and optional curated category domains into
    /// canonical rules plus browser/hosts/extension policy outputs.
    /// </summary>
    public static CompiledWebsitePolicy BuildCompiledPolicy(
        ControlSnapshotV2 snapshot,
        IEnumerable<string>? categoryDomains = null)
    {
        ArgumentNullException.ThrowIfNull(snapshot);

        var websiteAllowlistOnly = snapshot.GuardFlags?.WebsiteAllowlistOnly == true;
        var entries = new List<(CanonicalWebsiteRule Rule, bool IsCategory)>();
        var customKeys = new HashSet<string>(StringComparer.Ordinal);

        if (snapshot.SiteRules is { Count: > 0 } siteRules)
        {
            foreach (var rawRule in siteRules.Values)
            {
                var norm = NormalizeInput(rawRule.Domain);
                if (norm is null)
                {
                    continue;
                }

                var scope = rawRule.ExactHost ? WebsiteRuleScope.ExactHost : WebsiteRuleScope.WholeSite;
                var action = rawRule.Blocked
                    ? WebsiteRuleAction.Block
                    : (rawRule.DailyLimitMinutes.HasValue || (rawRule.StartMinute.HasValue && rawRule.EndMinute.HasValue))
                        ? WebsiteRuleAction.Limit
                        : WebsiteRuleAction.Allow;

                var canonical = new CanonicalWebsiteRule(
                    norm.Type,
                    norm.Host,
                    norm.Path,
                    scope,
                    action,
                    rawRule.DailyLimitMinutes,
                    rawRule.StartMinute,
                    rawRule.EndMinute);

                customKeys.Add(norm.CanonicalKey);
                entries.Add((canonical, false));
            }
        }

        if (snapshot.CustomBlockedDomains?.Domains is { Count: > 0 } customDomains)
        {
            foreach (var raw in customDomains)
            {
                var norm = NormalizeInput(raw);
                if (norm is null || customKeys.Contains(norm.CanonicalKey))
                {
                    continue;
                }

                customKeys.Add(norm.CanonicalKey);
                entries.Add((
                    new CanonicalWebsiteRule(
                        norm.Type,
                        norm.Host,
                        norm.Path,
                        WebsiteRuleScope.WholeSite,
                        WebsiteRuleAction.Block),
                    false));
            }
        }

        if (categoryDomains is not null)
        {
            foreach (var raw in categoryDomains)
            {
                var norm = NormalizeInput(raw);
                if (norm is null || norm.Type != WebsiteRuleType.Domain)
                {
                    continue;
                }

                entries.Add((
                    new CanonicalWebsiteRule(
                        WebsiteRuleType.Domain,
                        norm.Host,
                        null,
                        WebsiteRuleScope.WholeSite,
                        WebsiteRuleAction.Block),
                    true));
            }
        }

        return CompileEntries(entries, websiteAllowlistOnly);
    }

    /// <summary>
    /// Compiles canonical website rules directly (used by tests and callers operating on
    /// canonical rules without a full snapshot).
    /// </summary>
    public static CompiledWebsitePolicy BuildCompiledPolicy(
        IEnumerable<CanonicalWebsiteRule> rules,
        IEnumerable<string>? categoryDomains = null,
        bool websiteAllowlistOnly = false)
    {
        ArgumentNullException.ThrowIfNull(rules);

        var entries = new List<(CanonicalWebsiteRule Rule, bool IsCategory)>();
        foreach (var rule in rules)
        {
            var norm = NormalizeInput(rule.Path is null ? rule.Host : rule.Host + rule.Path);
            if (norm is null)
            {
                continue;
            }

            entries.Add((
                rule with
                {
                    Type = norm.Type,
                    Host = norm.Host,
                    Path = norm.Path,
                },
                false));
        }

        if (categoryDomains is not null)
        {
            foreach (var raw in categoryDomains)
            {
                var norm = NormalizeInput(raw);
                if (norm is null || norm.Type != WebsiteRuleType.Domain)
                {
                    continue;
                }

                entries.Add((
                    new CanonicalWebsiteRule(
                        WebsiteRuleType.Domain,
                        norm.Host,
                        null,
                        WebsiteRuleScope.WholeSite,
                        WebsiteRuleAction.Block),
                    true));
            }
        }

        return CompileEntries(entries, websiteAllowlistOnly);
    }

    /// <summary>
    /// Evaluates a candidate URL against a compiled policy.
    /// Precedence: explicit <c>allow</c> &gt; explicit <c>block</c> &gt; active <c>limit</c> window &gt; Allow-Only default block (with loopback always permitted).
    /// Host matching is case-insensitive; path/query matching is case-sensitive with strict segment boundaries.
    /// </summary>
    public static WebsiteMatchResult Matches(
        CompiledWebsitePolicy policy,
        string? url,
        int? currentMinute = null)
    {
        ArgumentNullException.ThrowIfNull(policy);

        if (!TryParseCandidateUrl(url, out var rawHost, out var bareHost, out var path, out var query))
        {
            return new WebsiteMatchResult(false, null, null);
        }

        // 1. Explicit allow rules always take precedence (beats block rules, categories, and Allow-Only).
        foreach (var rule in policy.CanonicalRules)
        {
            if (rule.Action != WebsiteRuleAction.Allow)
            {
                continue;
            }

            if (RuleMatchesUrl(rule, rawHost, bareHost, path, query))
            {
                return new WebsiteMatchResult(true, WebsiteRuleAction.Allow, $"allow:{rule.CanonicalKey}", rule);
            }
        }

        // 2. Explicit block rules (custom, siteRules, and curated categories).
        foreach (var rule in policy.CanonicalRules)
        {
            if (rule.Action != WebsiteRuleAction.Block)
            {
                continue;
            }

            if (!RuleMatchesUrl(rule, rawHost, bareHost, path, query))
            {
                continue;
            }

            var reason = rule.Type == WebsiteRuleType.Path
                ? $"path:{rule.CanonicalKey}"
                : rule.Scope == WebsiteRuleScope.ExactHost
                    ? $"exact:{rule.Host}"
                    : $"host:{rule.Host}";

            return new WebsiteMatchResult(true, WebsiteRuleAction.Block, reason, rule);
        }

        // 3. Limit rules with an active schedule window check.
        if (currentMinute.HasValue)
        {
            foreach (var rule in policy.CanonicalRules)
            {
                if (rule.Action != WebsiteRuleAction.Limit
                    || !rule.StartMinute.HasValue
                    || !rule.EndMinute.HasValue)
                {
                    continue;
                }

                if (!RuleMatchesUrl(rule, rawHost, bareHost, path, query))
                {
                    continue;
                }

                if (!IsMinuteInWindow(currentMinute.Value, rule.StartMinute.Value, rule.EndMinute.Value))
                {
                    return new WebsiteMatchResult(true, WebsiteRuleAction.Limit, $"window:{rule.CanonicalKey}", rule);
                }
            }
        }

        // 4. Allow-Only mode blocks everything except approved sites (already checked) and loopback.
        if (policy.WebsiteAllowlistOnly)
        {
            if (IsLoopbackHost(rawHost))
            {
                return new WebsiteMatchResult(false, WebsiteRuleAction.Allow, "allowlist:loopback");
            }

            return new WebsiteMatchResult(true, WebsiteRuleAction.Block, "allowlist:notApproved");
        }

        return new WebsiteMatchResult(false, null, null);
    }

    private static CompiledWebsitePolicy CompileEntries(
        List<(CanonicalWebsiteRule Rule, bool IsCategory)> rawEntries,
        bool websiteAllowlistOnly)
    {
        var canonicalRules = new List<CanonicalWebsiteRule>();
        var dedupe = new HashSet<(WebsiteRuleType, string, string?, WebsiteRuleScope, WebsiteRuleAction)>();

        var chromiumBlocklist = new List<string>();
        var chromiumBlockSet = new HashSet<string>(StringComparer.Ordinal);
        var chromiumAllowlist = new List<string>();
        var chromiumAllowSet = new HashSet<string>(StringComparer.Ordinal);

        var firefoxBlock = new List<string>();
        var firefoxBlockSet = new HashSet<string>(StringComparer.Ordinal);
        var firefoxAllow = new List<string>();
        var firefoxAllowSet = new HashSet<string>(StringComparer.Ordinal);

        var hostsCustomDomains = new List<string>();
        var hostsCustomSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        var extExactDomains = new List<string>();
        var extExactSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var extDomains = new List<string>();
        var extDomainSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var extPaths = new List<string>();
        var extPathSet = new HashSet<string>(StringComparer.Ordinal);
        var extAllowDomains = new List<string>();
        var extAllowSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

        if (websiteAllowlistOnly)
        {
            AddUnique(chromiumBlocklist, chromiumBlockSet, "*");
            AddUnique(firefoxBlock, firefoxBlockSet, "*://*/*");
            foreach (var loopback in ChromiumLoopbackAllowlist)
            {
                AddUnique(chromiumAllowlist, chromiumAllowSet, loopback);
            }

            foreach (var loopback in FirefoxLoopbackAllowlist)
            {
                AddUnique(firefoxAllow, firefoxAllowSet, loopback);
            }
        }

        foreach (var (rule, isCategory) in rawEntries)
        {
            var key = (rule.Type, rule.Host, rule.Path, rule.Scope, rule.Action);
            if (!dedupe.Add(key))
            {
                continue;
            }

            canonicalRules.Add(rule);

            if (rule.Action == WebsiteRuleAction.Block)
            {
                if (!websiteAllowlistOnly)
                {
                    foreach (var p in ToChromiumPatterns(rule))
                    {
                        AddUnique(chromiumBlocklist, chromiumBlockSet, p);
                    }

                    foreach (var p in ToFirefoxPatterns(rule))
                    {
                        AddUnique(firefoxBlock, firefoxBlockSet, p);
                    }
                }

                if (rule.Type == WebsiteRuleType.Path)
                {
                    AddUnique(extPaths, extPathSet, rule.CanonicalKey);
                }
                else if (rule.Scope == WebsiteRuleScope.ExactHost)
                {
                    AddUnique(extExactDomains, extExactSet, rule.Host);
                }
                else
                {
                    AddUnique(extDomains, extDomainSet, rule.Host);
                }

                if (!isCategory && rule.Type == WebsiteRuleType.Domain)
                {
                    var baseHost = StripLeadingWww(rule.Host);
                    foreach (var candidate in new[] { baseHost, "www." + baseHost })
                    {
                        if (!HostsFileRewriter.NeverBlockDomains.Contains(candidate))
                        {
                            AddUnique(hostsCustomDomains, hostsCustomSet, candidate);
                        }
                    }
                }
            }
            else if (rule.Action == WebsiteRuleAction.Allow)
            {
                foreach (var p in ToChromiumPatterns(rule))
                {
                    AddUnique(chromiumAllowlist, chromiumAllowSet, p);
                }

                foreach (var p in ToFirefoxPatterns(rule))
                {
                    AddUnique(firefoxAllow, firefoxAllowSet, p);
                }

                if (rule.Type == WebsiteRuleType.Domain)
                {
                    AddUnique(extAllowDomains, extAllowSet, rule.Host);
                }
            }
        }

        return new CompiledWebsitePolicy(
            canonicalRules,
            chromiumBlocklist,
            chromiumAllowlist,
            firefoxBlock,
            firefoxAllow,
            hostsCustomDomains,
            new CompiledExtensionWebsiteRules(
                extExactDomains,
                extDomains,
                extPaths,
                extAllowDomains,
                websiteAllowlistOnly),
            websiteAllowlistOnly);
    }

    private static IReadOnlyList<string> ToChromiumPatterns(CanonicalWebsiteRule rule)
    {
        if (rule.Type == WebsiteRuleType.Domain)
        {
            if (rule.Scope == WebsiteRuleScope.ExactHost)
            {
                var baseHost = StripLeadingWww(rule.Host);
                return ["." + baseHost, ".www." + baseHost];
            }

            return [rule.Host];
        }

        var path = rule.Path!;
        var hasQuery = path.Contains('?', StringComparison.Ordinal);
        if (rule.Scope == WebsiteRuleScope.ExactHost)
        {
            var baseHost = StripLeadingWww(rule.Host);
            if (hasQuery)
            {
                return ["." + baseHost + path, ".www." + baseHost + path];
            }

            return
            [
                "." + baseHost + path,
                "." + baseHost + path + "/*",
                ".www." + baseHost + path,
                ".www." + baseHost + path + "/*",
            ];
        }

        if (hasQuery)
        {
            return [rule.Host + path];
        }

        return [rule.Host + path, rule.Host + path + "/*"];
    }

    private static IReadOnlyList<string> ToFirefoxPatterns(CanonicalWebsiteRule rule)
    {
        if (rule.Type == WebsiteRuleType.Domain)
        {
            if (rule.Scope == WebsiteRuleScope.ExactHost)
            {
                var baseHost = StripLeadingWww(rule.Host);
                return [$"*://{baseHost}/*", $"*://www.{baseHost}/*"];
            }

            return [$"*://*.{rule.Host}/*", $"*://{rule.Host}/*"];
        }

        var path = rule.Path!;
        var hasQuery = path.Contains('?', StringComparison.Ordinal);
        var hosts = rule.Scope == WebsiteRuleScope.ExactHost
            ? new[] { StripLeadingWww(rule.Host), "www." + StripLeadingWww(rule.Host) }
            : new[] { "*." + rule.Host, rule.Host };

        var patterns = new List<string>(hosts.Length * 3);
        foreach (var h in hosts)
        {
            if (hasQuery)
            {
                patterns.Add($"*://{h}{path}");
                patterns.Add($"*://{h}{path}&*");
            }
            else
            {
                patterns.Add($"*://{h}{path}");
                patterns.Add($"*://{h}{path}/*");
                patterns.Add($"*://{h}{path}?*");
            }
        }

        return patterns;
    }

    private static bool RuleMatchesUrl(
        CanonicalWebsiteRule rule,
        string rawHost,
        string bareHost,
        string urlPath,
        string urlQuery)
    {
        var hostMatched = rule.Scope == WebsiteRuleScope.ExactHost
            ? string.Equals(bareHost, rule.Host, StringComparison.Ordinal)
            : string.Equals(rawHost, rule.Host, StringComparison.Ordinal)
              || rawHost.EndsWith("." + rule.Host, StringComparison.Ordinal);

        if (!hostMatched)
        {
            return false;
        }

        if (rule.Type == WebsiteRuleType.Domain || rule.Path is null)
        {
            return true;
        }

        return PathMatches(urlPath, urlQuery, rule.Path);
    }

    private static bool PathMatches(string urlPath, string urlQuery, string rulePath)
    {
        var qIdx = rulePath.IndexOf('?');
        var rulePathPart = qIdx >= 0 ? rulePath[..qIdx] : rulePath;
        var ruleQueryPart = qIdx >= 0 ? rulePath[(qIdx + 1)..] : "";

        if (rulePathPart.Length > 1 && rulePathPart.EndsWith('/'))
        {
            rulePathPart = rulePathPart.TrimEnd('/');
        }

        var normalizedUrlPath = urlPath.Length > 1 && urlPath.EndsWith('/')
            ? urlPath.TrimEnd('/')
            : urlPath;

        var pathMatched = rulePathPart == "/"
            || string.Equals(normalizedUrlPath, rulePathPart, StringComparison.Ordinal)
            || normalizedUrlPath.StartsWith(rulePathPart + "/", StringComparison.Ordinal);

        if (!pathMatched)
        {
            return false;
        }

        if (ruleQueryPart.Length == 0)
        {
            return true;
        }

        var strippedUrlQuery = urlQuery.StartsWith('?') ? urlQuery[1..] : urlQuery;
        if (strippedUrlQuery.Length == 0)
        {
            return false;
        }

        var urlParams = strippedUrlQuery.Split('&', StringSplitOptions.RemoveEmptyEntries);
        var ruleParams = ruleQueryPart.Split('&', StringSplitOptions.RemoveEmptyEntries);
        foreach (var rp in ruleParams)
        {
            var found = false;
            foreach (var up in urlParams)
            {
                if (string.Equals(up, rp, StringComparison.Ordinal))
                {
                    found = true;
                    break;
                }
            }

            if (!found)
            {
                return false;
            }
        }

        return true;
    }

    private static bool TryParseCandidateUrl(
        string? url,
        out string rawHost,
        out string bareHost,
        out string path,
        out string query)
    {
        rawHost = "";
        bareHost = "";
        path = "/";
        query = "";

        if (string.IsNullOrWhiteSpace(url))
        {
            return false;
        }

        var candidate = url.Trim();
        while (candidate.StartsWith("view-source:", StringComparison.OrdinalIgnoreCase))
        {
            candidate = candidate["view-source:".Length..].TrimStart();
        }

        if (candidate.Length == 0)
        {
            return false;
        }

        if (!candidate.Contains("://", StringComparison.Ordinal))
        {
            if (ContainsWhitespaceOrControl(candidate))
            {
                return false;
            }

            var firstColon = candidate.IndexOf(':');
            var firstDelim = candidate.IndexOfAny(['/', '?', '#']);
            if (firstColon >= 0 && (firstDelim < 0 || firstColon < firstDelim))
            {
                var afterColon = candidate[(firstColon + 1)..];
                var portEnd = firstDelim >= 0 ? firstDelim - firstColon - 1 : afterColon.Length;
                var maybePort = afterColon[..portEnd];
                if (!int.TryParse(maybePort, NumberStyles.None, CultureInfo.InvariantCulture, out _))
                {
                    return false;
                }
            }

            candidate = "https://" + candidate;
        }

        if (!Uri.TryCreate(candidate, UriKind.Absolute, out var uri))
        {
            return false;
        }

        if (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps)
        {
            return false;
        }

        string hostValue;
        if (uri.HostNameType == UriHostNameType.IPv6)
        {
            hostValue = uri.Host.ToLowerInvariant();
        }
        else
        {
            hostValue = uri.IdnHost.ToLowerInvariant().TrimEnd('.');
            if (uri.HostNameType == UriHostNameType.Dns && hostValue.Length > 0)
            {
                try
                {
                    hostValue = Idn.GetAscii(hostValue).ToLowerInvariant().TrimEnd('.');
                }
                catch (ArgumentException)
                {
                    // Keep lowercased hostValue with trailing dots stripped.
                }
            }
        }

        if (hostValue.Length == 0)
        {
            return false;
        }

        rawHost = hostValue;
        bareHost = StripLeadingWww(hostValue);
        path = CollapseConsecutiveSlashes(SafeDecodePercentPath(uri.AbsolutePath));
        if (path.Length == 0)
        {
            path = "/";
        }

        query = uri.Query;
        return true;
    }

    private static string? NormalizeHost(string rawHost)
    {
        if (string.IsNullOrEmpty(rawHost))
        {
            return null;
        }

        var h = rawHost.ToLowerInvariant();
        if (h.StartsWith('.') || h.StartsWith('-') || h.Contains("..", StringComparison.Ordinal))
        {
            return null;
        }

        if (h.EndsWith('.'))
        {
            h = h[..^1];
        }

        if (h.Length == 0 || h.EndsWith('.'))
        {
            return null;
        }

        h = StripLeadingWww(h);

        string ascii;
        try
        {
            ascii = Idn.GetAscii(h).ToLowerInvariant();
        }
        catch (ArgumentException)
        {
            return null;
        }

        if (ascii.Length == 0 || ascii.Length > 253)
        {
            return null;
        }

        var labels = ascii.Split('.');
        if (labels.Length < 2)
        {
            return null;
        }

        foreach (var label in labels)
        {
            if (label.Length == 0 || label.Length > 63)
            {
                return null;
            }

            if (label[0] == '-' || label[^1] == '-')
            {
                return null;
            }

            foreach (var ch in label)
            {
                if (!((ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9') || ch == '-'))
                {
                    return null;
                }
            }
        }

        var tld = labels[^1];
        if (tld.Length < 2)
        {
            return null;
        }

        if (tld.StartsWith("xn--", StringComparison.Ordinal))
        {
            if (tld.Length <= 4)
            {
                return null;
            }
        }
        else
        {
            foreach (var ch in tld)
            {
                if (ch < 'a' || ch > 'z')
                {
                    return null;
                }
            }
        }

        return ascii;
    }

    private static string StripLeadingWww(string host)
    {
        if (host.StartsWith("www.", StringComparison.Ordinal)
            && host.Length > 4
            && host.IndexOf('.', 4) >= 0)
        {
            return host[4..];
        }

        return host;
    }

    private static bool IsLoopbackHost(string host)
    {
        return string.Equals(host, "localhost", StringComparison.Ordinal)
            || string.Equals(host, "127.0.0.1", StringComparison.Ordinal)
            || string.Equals(host, "::1", StringComparison.Ordinal)
            || string.Equals(host, "[::1]", StringComparison.Ordinal);
    }

    private static bool IsMinuteInWindow(int minute, int startMinute, int endMinute)
    {
        if (startMinute == endMinute)
        {
            return true;
        }

        if (startMinute < endMinute)
        {
            return minute >= startMinute && minute < endMinute;
        }

        return minute >= startMinute || minute < endMinute;
    }

    private static bool ContainsWhitespaceOrControl(string value)
    {
        foreach (var ch in value)
        {
            if (char.IsWhiteSpace(ch) || char.IsControl(ch))
            {
                return true;
            }
        }

        return false;
    }

    private static string CollapseConsecutiveSlashes(string path)
    {
        if (!path.Contains("//", StringComparison.Ordinal))
        {
            return path;
        }

        var sb = new StringBuilder(path.Length);
        var prevSlash = false;
        foreach (var ch in path)
        {
            if (ch == '/')
            {
                if (prevSlash)
                {
                    continue;
                }

                prevSlash = true;
            }
            else
            {
                prevSlash = false;
            }

            sb.Append(ch);
        }

        return sb.ToString();
    }

    private static string SafeDecodePercentPath(string path)
    {
        if (!path.Contains('%', StringComparison.Ordinal))
        {
            return path;
        }

        var bytes = new List<byte>(path.Length);
        for (var i = 0; i < path.Length; i++)
        {
            var ch = path[i];
            if (ch == '%' && i + 2 < path.Length
                && TryHexDigit(path[i + 1], out var hi)
                && TryHexDigit(path[i + 2], out var lo))
            {
                bytes.Add((byte)((hi << 4) | lo));
                i += 2;
            }
            else if (ch < 128)
            {
                bytes.Add((byte)ch);
            }
            else
            {
                var utf8 = Encoding.UTF8.GetBytes(new[] { ch });
                bytes.AddRange(utf8);
            }
        }

        try
        {
            return Encoding.UTF8.GetString(bytes.ToArray());
        }
        catch
        {
            return path;
        }
    }

    private static bool TryHexDigit(char c, out int value)
    {
        if (c >= '0' && c <= '9') { value = c - '0'; return true; }
        if (c >= 'a' && c <= 'f') { value = c - 'a' + 10; return true; }
        if (c >= 'A' && c <= 'F') { value = c - 'A' + 10; return true; }
        value = 0;
        return false;
    }

    private static void AddUnique(List<string> list, HashSet<string> seen, string value)
    {
        if (seen.Add(value))
        {
            list.Add(value);
        }
    }
}
