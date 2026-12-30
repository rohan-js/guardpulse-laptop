using System.Collections.Concurrent;
using System.IO;
using System.Text.Json.Nodes;
using System.IO.Pipes;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Threading.Channels;

namespace GuardPulse.Agent.Session;

/// <summary>
/// Newline-delimited JSON client for the "guardpulse-laptop-agent" named pipe
/// owned by the GuardPulse Agent Service. Auto-reconnects until disposed.
/// Sends go through an unbounded outbound channel drained by a dedicated writer
/// task, so callers (foreground poll, keypad) can never block on a stalled pipe.
/// Message shapes are fixed by windows/CONTRACTS.md.
/// </summary>
public sealed class PipeClient : IDisposable
{
    private const string PipeName = "guardpulse-laptop-agent";
    private static readonly TimeSpan ReconnectDelay = TimeSpan.FromSeconds(2);

    private readonly CancellationTokenSource _cts = new();
    // Bounded with DropOldest: if the writer stalls, old messages are dropped in
    // favor of new ones instead of growing the queue without limit.
    // The envelope timestamp travels out-of-band (never on the wire) so the
    // CONTRACTS.md shapes stay exact; the reconnect filter uses it to drop only
    // stale telemetry.
    private sealed record QueuedMessage(string Json, string? T, long EnqueuedMs);

    private readonly Channel<QueuedMessage> _outbound = Channel.CreateBounded<QueuedMessage>(
        new BoundedChannelOptions(4096)
        {
            SingleReader = true,
            FullMode = BoundedChannelFullMode.DropOldest,
        });

    // Latest lock/unlock verdict, coalesced before dispatch: a pending "lock"
    // superseded by "unlock" must not flash the wall (and vice versa). The
    // raw JSON of the newest verdict is held here; older ones are dropped.
    private readonly object _verdictGate = new();
    private string? _pendingVerdictType;
    private JsonElement? _pendingVerdict;
    private bool _verdictFlushScheduled;
    private Task? _receiveLoop;
    private Task? _writerLoop;
    private NamedPipeClientStream? _stream;
    private StreamWriter? _writer;
    private readonly object _sendLock = new();
    private readonly ConcurrentDictionary<string, TaskCompletionSource<JsonElement?>> _pending = new();
    private long _lastForegroundSentAt;
    private string? _lastForegroundAppKey;

    public event Action<JsonElement>? MessageReceived;
    public event Action? Connected;
    public event Action? Disconnected;

    public bool IsConnected => _stream?.IsConnected == true;

    /// <summary>Optional engagement state provider (wired to <see cref="EngagementSensor"/>).</summary>
    public Func<bool>? EngagementProvider { get; set; }

    public void Start()
    {
        if (_receiveLoop != null) return;
        _writerLoop = Task.Run(() => RunWriterAsync(_cts.Token));
        _receiveLoop = Task.Run(() => RunAsync(_cts.Token));
    }

    private async Task RunWriterAsync(CancellationToken ct)
    {
        var reader = _outbound.Reader;
        while (!ct.IsCancellationRequested)
        {
            // Dequeue ONLY while the pipe has a writer: dequeuing while
            // disconnected consumed-and-dropped every message (a PIN the child
            // typed during an outage, an askParent), making the reconnect
            // retention filter in RunAsync dead code.
            NamedPipeClientStream? stream = null;
            while (stream is null)
            {
                lock (_sendLock)
                {
                    if (_writer is not null && _stream?.IsConnected == true)
                    {
                        stream = _stream;
                    }
                }

                if (stream is null)
                {
                    try
                    {
                        await Task.Delay(200, ct);
                    }
                    catch (OperationCanceledException)
                    {
                        return;
                    }
                }
            }

            QueuedMessage queued;
            try
            {
                queued = await reader.ReadAsync(ct);
            }
            catch (OperationCanceledException)
            {
                return;
            }

            var writeFailed = false;
            lock (_sendLock)
            {
                try
                {
                    // The writer may have died between the gate check and this
                    // send: requeue the message instead of consuming it so the
                    // reconnect retention pass decides its fate.
                    if (_writer is null)
                    {
                        _outbound.Writer.TryWrite(queued);
                        writeFailed = true;
                    }
                    else
                    {
                        _writer.WriteLine(queued.Json);
                    }
                }
                catch (Exception)
                {
                    // write failed (pipe down mid-send): requeue; the reconnect
                    // filter in RunAsync retains/drops this backlog
                    _outbound.Writer.TryWrite(queued);
                    writeFailed = true;
                }
            }

            if (writeFailed)
            {
                try
                {
                    await Task.Delay(100, ct);
                }
                catch (OperationCanceledException)
                {
                    return;
                }
            }
        }
    }

    private async Task RunAsync(CancellationToken ct)
    {
        while (!ct.IsCancellationRequested)
        {
            try
            {
                _stream = new NamedPipeClientStream(
                    ".", PipeName, PipeDirection.InOut, PipeOptions.Asynchronous);
                await _stream.ConnectAsync(15_000, ct);

                // Reconnect: retain pin/askParent control messages across the
                // reconnect (the user already typed the PIN / asked the parent —
                // dropping them would swallow the action), but drop only stale
                // foreground/browser telemetry older than 10s: it describes a
                // service/world state that no longer exists. The age travels in
                // the out-of-band queue envelope, never on the wire.
                lock (_sendLock)
                {
                    var kept = new List<QueuedMessage>();
                    var nowMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
                    while (_outbound.Reader.TryRead(out var queued))
                    {
                        var retainable = queued.T is "pin" or "askParent" or "recoveryCode" or "focusOverride";
                        var staleTelemetry = queued.T is "foreground" or "browser" or "tabClosed"
                            && nowMs - queued.EnqueuedMs > 10_000;
                        if (retainable || !staleTelemetry)
                        {
                            kept.Add(queued);
                        }
                    }

                    foreach (var item in kept) _outbound.Writer.TryWrite(item);

                    _writer = new StreamWriter(_stream, new UTF8Encoding(false))
                    {
                        AutoFlush = true,
                        NewLine = "\n"
                    };

                    // Write hello synchronously under _sendLock BEFORE unlocking
                    // RunWriterAsync so retained outbound messages never precede hello
                    // or get silently dropped by the server on reconnect.
                    var helloJson = JsonSerializer.Serialize(
                        new HelloMessage(
                            "hello",
                            Environment.ProcessId,
                            (uint)System.Diagnostics.Process.GetCurrentProcess().SessionId),
                        SessionJsonContext.Default.HelloMessage);
                    _writer.WriteLine(helloJson);
                }

                Connected?.Invoke();

                using var reader = new StreamReader(_stream, Encoding.UTF8, leaveOpen: true);
                while (!ct.IsCancellationRequested)
                {
                    var line = await reader.ReadLineAsync(ct);
                    if (line is null) break; // server closed
                    if (line.Length == 0) continue;
                    JsonElement element;
                    try
                    {
                        element = JsonSerializer.Deserialize(line, SessionJsonContext.Default.JsonElement);
                    }
                    catch (JsonException)
                    {
                        continue;
                    }
                    // Replies to SendRequestAsync are correlated by the "req" id
                    // the caller supplied; route them to the pending task, not
                    // MessageReceived. Server-initiated requests (e.g. captureSnapshot)
                    // also carry "req" and must fall through to MessageReceived.
                    var isServerRequest = element.ValueKind == JsonValueKind.Object &&
                        element.TryGetProperty("t", out var reqTypeEl) &&
                        reqTypeEl.GetString() is "captureSnapshot";
                    if (!isServerRequest &&
                        element.ValueKind == JsonValueKind.Object &&
                        element.TryGetProperty("req", out var reqElement) &&
                        reqElement.ValueKind == JsonValueKind.String &&
                        reqElement.GetString() is { } req)
                    {
                        if (_pending.TryRemove(req, out var pending))
                        {
                            pending.TrySetResult(element);
                        }

                        continue;
                    }

                    // Deliver the first lock/unlock verdict immediately (0ms) so the wall
                    // never waits on an artificial delay. Coalesce only bursts that arrive
                    // while a dispatch is already queued.
                    if (element.ValueKind == JsonValueKind.Object &&
                        element.TryGetProperty("t", out var typeEl) &&
                        typeEl.GetString() is "lock" or "unlock")
                    {
                        var verdict = typeEl.GetString();
                        bool deliverNow;
                        bool scheduleFlush = false;
                        lock (_verdictGate)
                        {
                            if (!_verdictFlushScheduled)
                            {
                                _verdictFlushScheduled = true;
                                _pendingVerdictType = null;
                                _pendingVerdict = null;
                                deliverNow = true;
                                scheduleFlush = true;
                            }
                            else
                            {
                                _pendingVerdictType = verdict;
                                _pendingVerdict = element;
                                deliverNow = false;
                            }
                        }

                        if (deliverNow)
                        {
                            DispatchOnUiThread(element);
                        }

                        if (scheduleFlush)
                        {
                            _ = Task.Delay(50, ct).ContinueWith(_ =>
                            {
                                JsonElement? held = null;
                                lock (_verdictGate)
                                {
                                    if (_pendingVerdict is { } h)
                                    {
                                        held = h;
                                        _pendingVerdictType = null;
                                        _pendingVerdict = null;
                                    }

                                    _verdictFlushScheduled = false;
                                }

                                if (held is { } heldEl) DispatchOnUiThread(heldEl);
                            }, ct, TaskContinuationOptions.NotOnCanceled, TaskScheduler.Default);
                        }

                        continue;
                    }

                    DispatchOnUiThread(element);
                }
            }
            catch (OperationCanceledException)
            {
                return;
            }
            catch (Exception)
            {
                // pipe not ready yet or connection dropped; retry shortly
            }
            finally
            {
                Disconnected?.Invoke();
                lock (_sendLock)
                {
                    _writer = null;
                }
                _stream?.Dispose();
                _stream = null;

                // A lost connection can never answer in-flight requests.
                foreach (var pending in _pending)
                {
                    pending.Value.TrySetResult(null);
                }
                _pending.Clear();
            }

            try
            {
                await Task.Delay(ReconnectDelay, ct);
            }
            catch (OperationCanceledException)
            {
                return;
            }
        }
    }

    private void DispatchOnUiThread(JsonElement element)
    {
        // Async marshal: the receive loop must keep draining the pipe even when
        // the UI thread is busy, otherwise server broadcasts would back up.
        var app = System.Windows.Application.Current;
        if (app?.Dispatcher is { } dispatcher)
        {
            dispatcher.BeginInvoke(() => MessageReceived?.Invoke(element));
        }
        else
        {
            MessageReceived?.Invoke(element);
        }
    }

    public void SendTabClosed(string url)
    {
        SendJson(
            JsonSerializer.Serialize(new TabClosedMessage("tabClosed", url), SessionJsonContext.Default.TabClosedMessage),
            "tabClosed");
    }

    public void SendForeground(string appKey, string exePath, string? windowTitle, bool? engaged = null)
    {
        var now = Environment.TickCount64;
        // Debounce identical rapid repeats (window churn) to 150ms.
        if (appKey == _lastForegroundAppKey && now - _lastForegroundSentAt < 150) return;
        _lastForegroundAppKey = appKey;
        _lastForegroundSentAt = now;

        var isEngaged = engaged ?? EngagementProvider?.Invoke();
        SendJson(
            JsonSerializer.Serialize(
                new ForegroundMessage("foreground", appKey, exePath, windowTitle, isEngaged),
                SessionJsonContext.Default.ForegroundMessage),
            "foreground");
    }

    /// <summary>Bypasses the foreground dedupe once so the service re-evaluates
    /// instantly on pipe (re)connect (Connected handler calls this — the hello
    /// alone does not carry the current foreground app).</summary>
    public void ForcePublishForeground()
    {
        _lastForegroundAppKey = null;
        _lastForegroundSentAt = 0;
    }

    /// <summary>Live browser tab state from <see cref="BrowserWatcher"/>; shape fixed by CONTRACTS.md.</summary>
    internal void SendBrowser(BrowserSnapshot snapshot)
    {
        var tabs = snapshot.Tabs
            .Select(t => new BrowserTabMessage(t.Title, t.Url))
            .ToArray();
        SendJson(
            JsonSerializer.Serialize(
                new BrowserMessage(
                    "browser",
                    snapshot.AppKey,
                    snapshot.Label,
                    snapshot.ActiveTab,
                    snapshot.ActiveUrl,
                    snapshot.TabCount,
                    tabs,
                    snapshot.UrlSource),
                SessionJsonContext.Default.BrowserMessage),
            "browser");
    }

    public void SendPin(string digits) =>
        SendJson(
            JsonSerializer.Serialize(new PinMessage("pin", digits), SessionJsonContext.Default.PinMessage),
            "pin");

    public void SendRecoveryCode(string code) =>
        SendJson(
            JsonSerializer.Serialize(new RecoveryCodeMessage("recoveryCode", code), SessionJsonContext.Default.RecoveryCodeMessage),
            "recoveryCode");

    public void SendFocusOverride(string phrase) =>
        SendJson(
            JsonSerializer.Serialize(new FocusOverrideMessage("focusOverride", phrase), SessionJsonContext.Default.FocusOverrideMessage),
            "focusOverride");

    public void SendSnapshotResult(string reqId, string? imageBase64) =>
        SendJson(
            JsonSerializer.Serialize(new SnapshotResultMessage("snapshotResult", reqId, imageBase64), SessionJsonContext.Default.SnapshotResultMessage),
            "snapshotResult");

    public void SendAskParent(string appKey, string? note = null)
    {
        var trimmed = note?.Trim();
        var noteValue = string.IsNullOrEmpty(trimmed) ? null : trimmed;
        SendJson(
            JsonSerializer.Serialize(new AskParentMessage("askParent", appKey, noteValue), SessionJsonContext.Default.AskParentMessage),
            "askParent");
    }

    public void SendSetupClosed() =>
        SendJson(
            JsonSerializer.Serialize(new SimpleTypeMessage("setupClosed"), SessionJsonContext.Default.SimpleTypeMessage),
            "setupClosed");

    public void SendAdminState(bool isAdmin) =>
        SendJson(
            JsonSerializer.Serialize(new AdminStateMessage("adminState", isAdmin), SessionJsonContext.Default.AdminStateMessage),
            "adminState");

    /// <summary>
    /// Sends a request with no extra payload and waits for the correlated reply.
    /// </summary>
    public Task<JsonElement?> SendRequestAsync(string t, TimeSpan timeout) =>
        SendRequestAsync(t, null, timeout);

    /// <summary>
    /// Sends a request and waits for the correlated reply, or null on timeout
    /// or if the pipe disconnects before the reply arrives. AOT-safe: merges
    /// properties only when <paramref name="payload"/> is a <see cref="JsonObject"/>.
    /// </summary>
    public async Task<JsonElement?> SendRequestAsync(string t, JsonObject? payload, TimeSpan timeout)
    {
        var req = Guid.NewGuid().ToString("N");

        var message = new JsonObject
        {
            ["t"] = t,
            ["req"] = req
        };
        if (payload is not null)
        {
            foreach (var prop in payload)
            {
                message[prop.Key] = prop.Value?.DeepClone();
            }
        }

        var tcs = new TaskCompletionSource<JsonElement?>(TaskCreationOptions.RunContinuationsAsynchronously);
        _pending[req] = tcs;

        SendJson(message.ToJsonString(), t);

        try
        {
            var winner = await Task.WhenAny(tcs.Task, Task.Delay(timeout));
            return winner == tcs.Task ? await tcs.Task : null;
        }
        finally
        {
            // Drop the entry on timeout; on completion the receive loop already
            // removed it, so this is a no-op then.
            _pending.TryRemove(req, out _);
        }
    }

    private void SendJson(string json, string? t)
    {
        // Never block callers on the pipe; the writer task drains the channel.
        _outbound.Writer.TryWrite(new QueuedMessage(json, t, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds()));
    }

    public void Dispose()
    {
        _cts.Cancel();
        try
        {
            // Join both loops before tearing down the stream/CTS: cancelling a pending
            // Delay surfaces as OperationCanceledException, but if we disposed the
            // stream/CTS first, a loop still inside Delay/read could throw an
            // unobserved ObjectDisposedException.
            Task.WaitAll(
                new[] { _receiveLoop, _writerLoop }.Where(t => t is not null).Cast<Task>().ToArray(),
                TimeSpan.FromSeconds(3));
        }
        catch (Exception)
        {
            // AggregateException from loop faults or the join timeout: shutdown races are fine
        }

        _cts.Dispose();
        _stream?.Dispose();
    }
}

internal sealed record HelloMessage(
    [property: JsonPropertyName("t")] string T,
    [property: JsonPropertyName("pid")] int Pid,
    [property: JsonPropertyName("session")] uint Session);

internal sealed record TabClosedMessage(
    [property: JsonPropertyName("t")] string T,
    [property: JsonPropertyName("url")] string Url);

internal sealed record ForegroundMessage(
    [property: JsonPropertyName("t")] string T,
    [property: JsonPropertyName("appKey")] string AppKey,
    [property: JsonPropertyName("exePath")] string ExePath,
    [property: JsonPropertyName("windowTitle")] string? WindowTitle,
    [property: JsonPropertyName("engaged")]
    [property: JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    bool? Engaged = null);

internal sealed record BrowserTabMessage(
    [property: JsonPropertyName("title")] string Title,
    [property: JsonPropertyName("url")]
    [property: JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    string? Url = null);

internal sealed record BrowserMessage(
    [property: JsonPropertyName("t")] string T,
    [property: JsonPropertyName("browser")] string Browser,
    [property: JsonPropertyName("label")] string Label,
    [property: JsonPropertyName("activeTab")] string? ActiveTab,
    [property: JsonPropertyName("activeUrl")] string? ActiveUrl,
    [property: JsonPropertyName("tabCount")] int TabCount,
    [property: JsonPropertyName("tabs")] BrowserTabMessage[] Tabs,
    [property: JsonPropertyName("urlSource")] string UrlSource);

internal sealed record PinMessage(
    [property: JsonPropertyName("t")] string T,
    [property: JsonPropertyName("digits")] string Digits);

internal sealed record RecoveryCodeMessage(
    [property: JsonPropertyName("t")] string T,
    [property: JsonPropertyName("code")] string Code);

internal sealed record FocusOverrideMessage(
    [property: JsonPropertyName("t")] string T,
    [property: JsonPropertyName("phrase")] string Phrase);

internal sealed record SnapshotResultMessage(
    [property: JsonPropertyName("t")] string T,
    [property: JsonPropertyName("req")] string Req,
    [property: JsonPropertyName("imageBase64")] string? ImageBase64);

internal sealed record AskParentMessage(
    [property: JsonPropertyName("t")] string T,
    [property: JsonPropertyName("appKey")] string AppKey,
    [property: JsonPropertyName("note")]
    [property: JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    string? Note = null);

internal sealed record SimpleTypeMessage(
    [property: JsonPropertyName("t")] string T);

internal sealed record AdminStateMessage(
    [property: JsonPropertyName("t")] string T,
    [property: JsonPropertyName("isAdmin")] bool IsAdmin);

[JsonSourceGenerationOptions(DefaultIgnoreCondition = JsonIgnoreCondition.Never)]
[JsonSerializable(typeof(HelloMessage))]
[JsonSerializable(typeof(TabClosedMessage))]
[JsonSerializable(typeof(ForegroundMessage))]
[JsonSerializable(typeof(BrowserTabMessage))]
[JsonSerializable(typeof(BrowserMessage))]
[JsonSerializable(typeof(PinMessage))]
[JsonSerializable(typeof(RecoveryCodeMessage))]
[JsonSerializable(typeof(FocusOverrideMessage))]
[JsonSerializable(typeof(SnapshotResultMessage))]
[JsonSerializable(typeof(AskParentMessage))]
[JsonSerializable(typeof(SimpleTypeMessage))]
[JsonSerializable(typeof(AdminStateMessage))]
[JsonSerializable(typeof(JsonElement))]
internal partial class SessionJsonContext : JsonSerializerContext
{
}
