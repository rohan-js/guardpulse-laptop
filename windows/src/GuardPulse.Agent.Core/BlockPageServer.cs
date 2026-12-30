namespace GuardPulse.Agent.Core;

using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Logging;

/// <summary>
/// Lightweight loopback HTTP server serving an in-place "Site Blocked" page at
/// <c>http://127.0.0.1:&lt;port&gt;/blocked?url=...</c> and a live JSON status endpoint
/// <c>/api/site-status?url=...</c>. When the parent unblocks the site, the page
/// automatically reloads the original URL without restarting the browser or closing tabs.
/// </summary>
public sealed class BlockPageServer : IDisposable
{
    public const int DefaultPort = 47892;

    private readonly int _preferredPort;
    private readonly ILogger? _logger;
    private readonly object _lifecycleLock = new();
    private TcpListener? _listener;
    private CancellationTokenSource? _cts;
    private Task? _acceptTask;
    private volatile Func<string, bool> _isBlocked = static _ => false;
    private bool _disposed;

    public BlockPageServer(int preferredPort = DefaultPort, ILogger? logger = null)
    {
        _preferredPort = preferredPort;
        _logger = logger;
    }

    public int Port { get; private set; }
    public bool IsRunning => _listener is not null && _cts is { IsCancellationRequested: false };

    public void UpdateRuleChecker(Func<string, bool> isBlocked)
    {
        _isBlocked = isBlocked ?? (static _ => false);
    }

    public bool TryStart()
    {
        lock (_lifecycleLock)
        {
            if (_disposed) return false;
            if (IsRunning) return true;

            if (!TryBind(_preferredPort) && (_preferredPort == 0 || !TryBind(0)))
            {
                return false;
            }

            _cts = new CancellationTokenSource();
            _acceptTask = Task.Run(() => AcceptLoopAsync(_cts.Token));
            return true;
        }
    }

    private bool TryBind(int port)
    {
        try
        {
            var listener = new TcpListener(IPAddress.Loopback, port);
            listener.Start(backlog: 32);
            _listener = listener;
            Port = ((IPEndPoint)listener.LocalEndpoint).Port;
            return true;
        }
        catch (Exception ex)
        {
            _logger?.LogWarning(ex, "BlockPageServer could not bind loopback port {Port}.", port);
            return false;
        }
    }

    private async Task AcceptLoopAsync(CancellationToken ct)
    {
        var listener = _listener;
        if (listener is null) return;

        while (!ct.IsCancellationRequested)
        {
            try
            {
                var client = await listener.AcceptTcpClientAsync(ct).ConfigureAwait(false);
                _ = Task.Run(() => HandleClientAsync(client, ct), ct);
            }
            catch (OperationCanceledException)
            {
                break;
            }
            catch (ObjectDisposedException)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger?.LogDebug(ex, "BlockPageServer accept loop error.");
            }
        }
    }

    private async Task HandleClientAsync(TcpClient client, CancellationToken ct)
    {
        using (client)
        {
            try
            {
                client.ReceiveTimeout = 3000;
                client.SendTimeout = 3000;
                using var ioCts = CancellationTokenSource.CreateLinkedTokenSource(ct);
                ioCts.CancelAfter(TimeSpan.FromSeconds(3));
                var ioCt = ioCts.Token;

                using var stream = client.GetStream();
                using var reader = new StreamReader(stream, Encoding.ASCII, detectEncodingFromByteOrderMarks: false, bufferSize: 2048, leaveOpen: true);

                var requestLine = await reader.ReadLineAsync(ioCt).ConfigureAwait(false);
                if (string.IsNullOrWhiteSpace(requestLine)) return;

                // Drain headers up to the blank line so the browser doesn't see a reset.
                while (true)
                {
                    var line = await reader.ReadLineAsync(ioCt).ConfigureAwait(false);
                    if (string.IsNullOrEmpty(line)) break;
                }

                var parts = requestLine.Split(' ');
                if (parts.Length < 2 || !string.Equals(parts[0], "GET", StringComparison.OrdinalIgnoreCase))
                {
                    await WriteResponseAsync(stream, 405, "text/plain; charset=utf-8", "Method Not Allowed", ioCt).ConfigureAwait(false);
                    return;
                }

                var rawTarget = parts[1];
                var qIdx = rawTarget.IndexOf('?');
                var path = qIdx >= 0 ? rawTarget[..qIdx] : rawTarget;
                var query = qIdx >= 0 ? ParseQuery(rawTarget[(qIdx + 1)..]) : new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

                if (string.Equals(path, "/api/site-status", StringComparison.OrdinalIgnoreCase))
                {
                    query.TryGetValue("url", out var url);
                    var blocked = !string.IsNullOrWhiteSpace(url) && IsSafeHttpUrl(url) && _isBlocked(url);
                    var json = blocked ? "{\"blocked\":true}" : "{\"blocked\":false}";
                    await WriteResponseAsync(stream, 200, "application/json; charset=utf-8", json, ioCt).ConfigureAwait(false);
                    return;
                }

                if (string.Equals(path, "/blocked", StringComparison.OrdinalIgnoreCase))
                {
                    query.TryGetValue("url", out var url);
                    query.TryGetValue("rule", out var rule);
                    var safeUrl = IsSafeHttpUrl(url) ? url! : string.Empty;
                    var html = RenderBlockedHtml(safeUrl, rule);
                    await WriteResponseAsync(stream, 200, "text/html; charset=utf-8", html, ioCt).ConfigureAwait(false);
                    return;
                }

                await WriteResponseAsync(stream, 404, "text/plain; charset=utf-8", "Not Found", ioCt).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
            }
            catch (Exception ex)
            {
                _logger?.LogDebug(ex, "BlockPageServer request handling failed.");
            }
        }
    }

    internal static bool IsSafeHttpUrl(string? url)
    {
        if (string.IsNullOrWhiteSpace(url)) return false;
        if (!Uri.TryCreate(url, UriKind.Absolute, out var uri)) return false;
        return string.Equals(uri.Scheme, Uri.UriSchemeHttp, StringComparison.OrdinalIgnoreCase)
            || string.Equals(uri.Scheme, Uri.UriSchemeHttps, StringComparison.OrdinalIgnoreCase);
    }

    private static Dictionary<string, string> ParseQuery(string queryString)
    {
        var result = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        foreach (var pair in queryString.Split('&', StringSplitOptions.RemoveEmptyEntries))
        {
            var eq = pair.IndexOf('=');
            var keyRaw = eq >= 0 ? pair[..eq].Replace('+', ' ') : pair.Replace('+', ' ');
            var valRaw = eq >= 0 ? pair[(eq + 1)..].Replace('+', ' ') : string.Empty;
            string key;
            string val;
            try
            {
                key = Uri.UnescapeDataString(keyRaw);
                val = Uri.UnescapeDataString(valRaw);
            }
            catch (UriFormatException)
            {
                continue;
            }
            if (!string.IsNullOrEmpty(key)) result[key] = val;
        }
        return result;
    }

    private static async Task WriteResponseAsync(NetworkStream stream, int statusCode, string contentType, string body, CancellationToken ct)
    {
        var statusText = statusCode switch
        {
            200 => "OK",
            404 => "Not Found",
            405 => "Method Not Allowed",
            _ => "OK",
        };
        var bodyBytes = Encoding.UTF8.GetBytes(body);
        var header = $"HTTP/1.1 {statusCode} {statusText}\r\n" +
                     $"Content-Type: {contentType}\r\n" +
                     $"Content-Length: {bodyBytes.Length}\r\n" +
                     "Cache-Control: no-store, no-cache, must-revalidate\r\n" +
                     "Pragma: no-cache\r\n" +
                     "Connection: close\r\n\r\n";
        var headerBytes = Encoding.ASCII.GetBytes(header);
        await stream.WriteAsync(headerBytes, ct).ConfigureAwait(false);
        await stream.WriteAsync(bodyBytes, ct).ConfigureAwait(false);
    }

    internal static string RenderBlockedHtml(string safeUrl, string? rule)
    {
        var host = string.Empty;
        if (!string.IsNullOrEmpty(safeUrl) && Uri.TryCreate(safeUrl, UriKind.Absolute, out var uri))
        {
            host = uri.Host;
        }

        var displaySite = !string.IsNullOrEmpty(host) ? host : (!string.IsNullOrEmpty(rule) ? rule : "This site");
        var encodedSite = WebUtility.HtmlEncode(displaySite);
        var encodedRule = WebUtility.HtmlEncode(string.IsNullOrWhiteSpace(rule) ? displaySite : rule);
        var encodedUrl = WebUtility.HtmlEncode(safeUrl);
        var jsTargetUrl = JsonSerializer.Serialize(safeUrl, CoreJsonContext.Default.String);

        return $$"""
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{encodedSite}} — Blocked by GuardPulse</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: radial-gradient(circle at top, #1b2238 0%, #0d111a 70%);
    color: #f1f5f9;
  }
  .card {
    width: 100%;
    max-width: 480px;
    background: rgba(20, 26, 40, 0.92);
    border: 1px solid rgba(148, 163, 184, 0.18);
    border-radius: 18px;
    padding: 32px 28px;
    text-align: center;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 999px;
    background: rgba(239, 68, 68, 0.14);
    border: 1px solid rgba(239, 68, 68, 0.35);
    color: #fca5a5;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 18px;
  }
  h1 {
    margin: 0 0 10px;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .site {
    font-size: 16px;
    font-weight: 600;
    color: #93c5fd;
    word-break: break-all;
    margin-bottom: 10px;
  }
  .sub {
    margin: 0 0 22px;
    font-size: 14px;
    line-height: 1.5;
    color: #94a3b8;
  }
  .status {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 10px 14px;
    border-radius: 10px;
    background: rgba(15, 23, 42, 0.75);
    border: 1px solid rgba(148, 163, 184, 0.14);
    font-size: 13px;
    color: #cbd5e1;
    margin-bottom: 20px;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #f59e0b;
    animation: pulse 1.6s infinite ease-in-out;
  }
  @keyframes pulse {
    0%, 100% { opacity: 0.4; transform: scale(0.9); }
    50% { opacity: 1; transform: scale(1.15); }
  }
  .actions {
    display: flex;
    gap: 10px;
    justify-content: center;
    flex-wrap: wrap;
  }
  button {
    cursor: pointer;
    border: 0;
    border-radius: 10px;
    padding: 10px 18px;
    font-size: 14px;
    font-weight: 600;
    background: #2563eb;
    color: #fff;
  }
  button.secondary {
    background: rgba(148, 163, 184, 0.16);
    color: #e2e8f0;
  }
</style>
</head>
<body>
  <main class="card">
    <div class="badge">GuardPulse • Blocked</div>
    <h1>This site is blocked</h1>
    <div class="site">{{encodedSite}}</div>
    <p class="sub">Matched rule: <strong>{{encodedRule}}</strong><br>{{(string.IsNullOrEmpty(encodedUrl) ? "" : $"<span>{encodedUrl}</span>")}}</p>
    <div class="status"><span class="dot" id="dot"></span><span id="statusText">This tab will reload automatically once allowed.</span></div>
    <div class="actions">
      <button type="button" class="secondary" onclick="history.back()">Go Back</button>
      <button type="button" id="retryBtn" onclick="checkNow()">Check Now</button>
    </div>
  </main>
<script>
(function() {
  var targetUrl = {{jsTargetUrl}};
  var statusEl = document.getElementById('statusText');
  var dotEl = document.getElementById('dot');
  var checking = false;
  window.checkNow = function() {
    if (!targetUrl || checking) return;
    checking = true;
    fetch('/api/site-status?url=' + encodeURIComponent(targetUrl), { cache: 'no-store' })
      .then(function(r) { return r.json(); })
      .then(function(data) {
        if (data && data.blocked === false) {
          dotEl.style.background = '#22c55e';
          statusEl.textContent = 'Site allowed — reloading...';
          window.location.replace(targetUrl);
        }
      })
      .catch(function() {})
      .finally(function() { checking = false; });
  };
  if (targetUrl) {
    setInterval(window.checkNow, 800);
  }
})();
</script>
</body>
</html>
""";
    }

    public void Dispose()
    {
        CancellationTokenSource? cts;
        TcpListener? listener;
        lock (_lifecycleLock)
        {
            if (_disposed) return;
            _disposed = true;
            cts = _cts;
            listener = _listener;
            _cts = null;
            _listener = null;
        }

        try { cts?.Cancel(); } catch { }
        try { listener?.Stop(); } catch { }
        try { cts?.Dispose(); } catch { }
    }
}
