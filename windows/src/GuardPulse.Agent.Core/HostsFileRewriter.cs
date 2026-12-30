namespace GuardPulse.Agent.Core;

using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;

/// <summary>
/// Builds and rewrites the GuardPulse block inside the Windows hosts file. Pure string
/// logic so the marked-block replacement is unit-testable; the service applies the
/// result to C:\Windows\System32\drivers\etc\hosts (writable by SYSTEM only).
/// </summary>
public static class HostsFileRewriter
{
    public const string BeginMarker = "# BEGIN GUARDPULSE CONTENT FILTER";
    public const string EndMarker = "# END GUARDPULSE CONTENT FILTER";
    public const int DefaultMaxDomains = 5_000;

    /// <summary>Windows NCSI connectivity probe domains that must never be blocked in the hosts file.</summary>
    public static readonly IReadOnlySet<string> NeverBlockDomains =
        new HashSet<string>(StringComparer.OrdinalIgnoreCase)
        {
            "www.msftconnecttest.com",
            "dns.msftncsi.com",
        };

    public static readonly IReadOnlyList<string> DohBootstrapDomains = new[]
    {
        "dns.google",
        "cloudflare-dns.com",
        "mozilla.cloudflare-dns.com",
        "dns.quad9.net",
        "doh.opendns.com",
        "dns.adguard.com",
    };

    /// <summary>SafeSearch VIP mappings for Google, Bing, and YouTube Restricted Mode.</summary>
    public static readonly IReadOnlyDictionary<string, string> SafeSearchDomains =
        new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            ["google.com"] = "216.239.38.120",
            ["www.google.com"] = "216.239.38.120",
            ["bing.com"] = "204.79.197.220",
            ["www.bing.com"] = "204.79.197.220",
            ["youtube.com"] = "216.239.38.120",
            ["www.youtube.com"] = "216.239.38.120",
        };

    /// <summary>One domain per line; comments and blanks ignored. Missing files contribute nothing.</summary>
    public static IReadOnlyList<string> LoadDomains(string blocklistDirectory, string category)
    {
        var path = Path.Combine(blocklistDirectory, category + ".txt");
        try
        {
            if (!File.Exists(path))
            {
                return [];
            }

            return File.ReadAllLines(path)
                .Select(l => l.Trim())
                .Where(l => l.Length > 0 && !l.StartsWith("#", StringComparison.Ordinal))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            return [];
        }
    }

    /// <summary>The full marked block (markers included) redirecting every blocked domain to 0.0.0.0 and optionally enforcing SafeSearch VIPs. Line endings are LF; ApplyBlock re-emits with the hosts file's dominant ending.</summary>
    public static string BuildBlock(
        IReadOnlyDictionary<string, IEnumerable<string>> categoriesToDomains,
        bool includeSafeSearch = false,
        int maxDomains = DefaultMaxDomains)
    {
        return BuildBlock(categoriesToDomains, exactCustomDomains: null, includeSafeSearch, maxDomains);
    }

    /// <summary>
    /// Builds the marked hosts block with an optional set of exact host-only custom domains.
    /// Each exact custom domain emits <c>host</c> and <c>www.host</c> (never wildcard subdomains,
    /// never path entries, never <see cref="NeverBlockDomains"/>), respecting <paramref name="maxDomains"/>.
    /// </summary>
    public static string BuildBlock(
        IReadOnlyDictionary<string, IEnumerable<string>> categoriesToDomains,
        IEnumerable<string>? exactCustomDomains,
        bool includeSafeSearch = false,
        int maxDomains = DefaultMaxDomains)
    {
        if (maxDomains < 0)
        {
            throw new ArgumentOutOfRangeException(nameof(maxDomains), "maxDomains cannot be negative.");
        }

        var builder = new StringBuilder();
        builder.Append(BeginMarker).Append('\n');
        var blockedDomains = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var hasEntries = false;
        foreach (var (category, domains) in categoriesToDomains)
        {
            if (blockedDomains.Count >= maxDomains)
            {
                break;
            }

            var categoryEntries = new List<string>();
            foreach (var raw in domains)
            {
                if (blockedDomains.Count >= maxDomains)
                {
                    break;
                }

                var domain = raw?.Trim();
                if (string.IsNullOrEmpty(domain) || NeverBlockDomains.Contains(domain))
                {
                    continue;
                }

                if (blockedDomains.Add(domain))
                {
                    categoryEntries.Add(domain);
                }
            }

            if (categoryEntries.Count == 0)
            {
                continue;
            }

            hasEntries = true;
            builder.Append("# ").Append(category).Append('\n');
            foreach (var domain in categoryEntries)
            {
                builder.Append("0.0.0.0 ").Append(domain).Append('\n');
            }
        }

        if (exactCustomDomains is not null && blockedDomains.Count < maxDomains)
        {
            var customEntries = new List<string>();
            foreach (var raw in exactCustomDomains)
            {
                if (blockedDomains.Count >= maxDomains)
                {
                    break;
                }

                var host = raw?.Trim().ToLowerInvariant().TrimEnd('.');
                if (string.IsNullOrEmpty(host)
                    || host.Contains('/')
                    || host.Contains('*')
                    || host.StartsWith('.'))
                {
                    continue;
                }

                var baseHost = host.StartsWith("www.", StringComparison.Ordinal) ? host[4..] : host;
                if (string.IsNullOrEmpty(baseHost) || !baseHost.Contains('.'))
                {
                    continue;
                }

                foreach (var candidate in new[] { baseHost, "www." + baseHost })
                {
                    if (blockedDomains.Count >= maxDomains)
                    {
                        break;
                    }

                    if (!NeverBlockDomains.Contains(candidate) && blockedDomains.Add(candidate))
                    {
                        customEntries.Add(candidate);
                    }
                }
            }

            if (customEntries.Count > 0)
            {
                hasEntries = true;
                builder.Append("# custom\n");
                foreach (var domain in customEntries)
                {
                    builder.Append("0.0.0.0 ").Append(domain).Append('\n');
                }
            }
        }

        if (includeSafeSearch)
        {
            var safeSearchEntries = SafeSearchDomains
                .Where(kv => !blockedDomains.Contains(kv.Key) && !NeverBlockDomains.Contains(kv.Key))
                .ToList();
            if (safeSearchEntries.Count > 0)
            {
                hasEntries = true;
                builder.Append("# safesearch\n");
                foreach (var (domain, ip) in safeSearchEntries)
                {
                    builder.Append(ip).Append(' ').Append(domain).Append('\n');
                }
            }
        }

        if (hasEntries)
        {
            builder.Append("# doh-bypass\n");
            foreach (var domain in DohBootstrapDomains)
            {
                if (!NeverBlockDomains.Contains(domain))
                {
                    builder.Append("0.0.0.0 ").Append(domain).Append('\n');
                }
            }
        }

        builder.Append(EndMarker);
        return builder.ToString();
    }

    /// <summary>
    /// Replaces (or inserts/removes) the marked block in a hosts file's content. Idempotent:
    /// everything outside the markers is preserved byte-for-byte. Marker handling is
    /// corruption-robust: a stray BEGIN truncates to EOF, and a stray END also removes any
    /// orphaned block lines that precede it, so a half-written block can always be cleaned up.
    /// </summary>
    public static string ApplyBlock(string hostsContent, string? block)
    {
        // Parse on normalized \n but RE-EMIT with the file's dominant line
        // ending: silently rewriting every CRLF line to LF dirtied the whole
        // file on first apply (diff noise, some parsers care).
        var useCrLf = hostsContent.Contains("\r\n", StringComparison.Ordinal);
        var content = hostsContent.Replace("\r\n", "\n");
        var begin = content.IndexOf(BeginMarker, StringComparison.Ordinal);
        var end = content.IndexOf(EndMarker, StringComparison.Ordinal);
        if (begin >= 0 && end >= begin)
        {
            var after = content[(end + EndMarker.Length)..].TrimStart('\n');
            content = content[..begin].TrimEnd('\n') + (after.Length > 0 ? "\n" + after : "");
        }
        else if (end >= 0)
        {
            // Stray END without a BEGIN: remove the END marker plus any orphaned
            // 0.0.0.0 block lines (and blank separators) that precede it — the
            // original content sits above and is preserved.
            var start = end;
            while (start > 0)
            {
                // Skip line terminators immediately before the current boundary.
                var pos = start;
                while (pos > 0 && (content[pos - 1] == '\n' || content[pos - 1] == '\r'))
                {
                    pos--;
                }

                if (pos == 0)
                {
                    start = 0;
                    break;
                }

                var lineStart = content.LastIndexOf('\n', pos - 1);
                var line = content[(lineStart + 1)..pos].Trim();
                if (line.Length == 0)
                {
                    // A blank separator that is part of the orphaned block.
                    start = lineStart + 1;
                    continue;
                }

                var isBlockEntry = line.StartsWith("0.0.0.0 ", StringComparison.Ordinal)
                    || SafeSearchDomains.Values.Any(ip => line.StartsWith(ip + " ", StringComparison.Ordinal));
                // Category headers are "# " + a single bare word ("# social");
                // any other comment shape is user content and stops the scan.
                var isCategoryHeader = line.StartsWith("# ", StringComparison.Ordinal)
                    && !line[2..].Contains(' ');
                if (!isBlockEntry && !isCategoryHeader)
                {
                    break; // reached original content
                }

                start = lineStart + 1;
                if (lineStart < 0)
                {
                    start = 0;
                    break;
                }
            }

            content = content[..start].TrimEnd('\n');
        }
        else if (begin >= 0)
        {
            // Corrupted half-marker: drop everything from the stray BEGIN to the end.
            content = content[..begin].TrimEnd('\n');
        }

        content = content.TrimEnd('\n');
        var eol = useCrLf ? "\r\n" : "\n";
        var blockNormalized = block?.Replace("\n", eol);
        if (string.IsNullOrEmpty(blockNormalized))
        {
            return content.Length == 0 ? "" : content + eol;
        }

        return (content.Length == 0 ? "" : content + eol + eol) + blockNormalized + eol;
    }
}
