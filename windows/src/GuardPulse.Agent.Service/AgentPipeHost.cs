// Named pipe host for service <-> session agent communication.
// Pipe name: guardpulse-laptop-agent (per CONTRACTS.md). Supports multiple concurrent
// agent connections (one per logon session); JSON lines in both directions; broadcasts
// go to every connected agent; agent->service messages raise events. Tracks the last
// hello per session. The pipe ACL grants Everyone read/write so per-user agents can connect.

using System.Collections.Concurrent;
using System.IO.Pipes;
using System.Runtime.InteropServices;
using System.Security.AccessControl;
using System.Security.Principal;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.Extensions.Logging;
using Microsoft.Win32.SafeHandles;

namespace GuardPulse.Agent.Service;

internal sealed class AgentPipeHost : IDisposable
{
    public const string PipeName = "guardpulse-laptop-agent";
    public const string NativeHostPipeName = "guardpulse-laptop-nativehost";
    public const string WatchdogPipeName = "guardpulse-watchdog";

    private readonly ILogger _logger;
    private readonly List<ClientConnection> _clients = [];
    private readonly List<ClientConnection> _nativeHostClients = [];
    private readonly Dictionary<int, (int Pid, DateTime SeenAt)> _lastHello = new();
    private readonly ConcurrentDictionary<string, TaskCompletionSource<string?>> _pendingSnapshots = new(StringComparer.Ordinal);
    private readonly object _gate = new();
    private Func<IReadOnlyCollection<int>>? _knownAgentPids;
    private CancellationTokenSource? _cts;
    private Task? _acceptLoop;
    private Task? _nativeHostAcceptLoop;
    private Task? _watchdogAcceptLoop;
    private readonly long _startedAtMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();

    public AgentPipeHost(ILogger logger)
    {
        _logger = logger;
    }

    /// <summary>Provides the set of legitimate agent PIDs (from the watchdog) so the hello handler can reject spoofed connections.</summary>
    public void SetKnownAgentPids(Func<IReadOnlyCollection<int>>? provider)
    {
        _knownAgentPids = provider;
    }

    /// <summary>(appKey, exePath, windowTitle, engaged) from a foreground message.</summary>
    public event Action<string, string?, string?, bool?>? ForegroundReceived;

    /// <summary>Live browser tab snapshot from the agent's BrowserWatcher or NativeHost.</summary>
    public event Action<PipeBrowserState>? BrowserReceived;

    public event Action<string>? TabClosedReceived;

    /// <summary>A browser NativeHost connected with verified parent browser image.</summary>
    public event Action<string>? NativeHostConnected;

    /// <summary>A browser NativeHost disconnected.</summary>
    public event Action<string>? NativeHostDisconnected;

    /// <summary>A verified browser NativeHost acked the current policy revision.</summary>
    public event Action<string, string>? NativeHostPolicyAcked;

    /// <summary>Returns the current active policy revision ID used to validate NativeHost acks.</summary>
    public event Func<string?>? CurrentPolicyRevisionRequest;

    /// <summary>Usage batch reported by a browser MV3 extension via NativeHost.</summary>
    public event Action<string, IReadOnlyList<NativeHostUsageEntry>>? UsageBatchReceived;

    /// <summary>PIN digits collected by the agent; the service verifies.</summary>
    public event Action<string>? PinReceived;

    /// <summary>One-time recovery code submitted by the user on the lock screen.</summary>
    public event Action<string>? RecoveryCodeReceived;

    /// <summary>Strict-focus override phrase submitted by the user on the lock screen.</summary>
    public event Action<string>? FocusOverrideReceived;

    /// <summary>Child asked for a parent unlock for an app, with optional trimmed note.</summary>
    public event Action<string, string?>? AskParentReceived;

    /// <summary>The agent's setup window was closed.</summary>
    public event Action? SetupClosedReceived;

    /// <summary>(session, pid) from a hello message.</summary>
    public event Action<int, int>? HelloReceived;

    /// <summary>(session, isAdmin) from an adminState message: whether the child's account holds administrator rights.</summary>
    public event Action<int, bool>? AdminStateReceived;

    /// <summary>
    /// A connected agent pipe dropped (End Task, crash, logoff or spoof-reject). The
    /// service kicks the watchdog on this so a killed agent is relaunched immediately
    /// instead of waiting for the next periodic scan.
    /// </summary>
    public event Action? AgentDisconnected;

    /// <summary>
    /// The setup window requested the pairing credentials ("deviceInfo" request).
    /// The handler receives the caller's req id and returns the complete reply JSON
    /// (embedding that req id), or null when the credentials are unavailable.
    /// </summary>
    public event Func<string, string?>? DeviceInfoRequest;

    public event Func<string?>? TabRulesRequest;

    public int ConnectedAgents
    {
        get { lock (_gate) return _clients.Count(c => c.IsConnected); }
    }

    public int ConnectedNativeHosts
    {
        get { lock (_gate) return _nativeHostClients.Count(c => c.IsConnected); }
    }

    public bool HasAnyConnectedNativeHost => ConnectedNativeHosts > 0;

    public bool IsBrowserExtensionConnected(string browserName)
    {
        if (string.IsNullOrWhiteSpace(browserName))
        {
            return false;
        }

        var normalized = NormalizeBrowserName(browserName);
        lock (_gate)
        {
            return _nativeHostClients.Any(c =>
                c.IsConnected
                && c.ParentBrowserVerified
                && string.Equals(c.BrowserName, normalized, StringComparison.OrdinalIgnoreCase));
        }
    }

    public IReadOnlySet<string> ConnectedExtensionBrowsers
    {
        get
        {
            lock (_gate)
            {
                var set = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                foreach (var c in _nativeHostClients)
                {
                    if (c.IsConnected && c.ParentBrowserVerified && !string.IsNullOrWhiteSpace(c.BrowserName))
                    {
                        set.Add(c.BrowserName);
                    }
                }
                return set;
            }
        }
    }

    /// <summary>
    /// Returns verified NativeHost connection and current-revision ack status for each
    /// supported browser (<c>chrome</c>, <c>edge</c>, <c>brave</c>, <c>vivaldi</c>, <c>firefox</c>).
    /// </summary>
    public IReadOnlyDictionary<string, NativeHostBrowserStatus> GetBrowserProtectionInputs(string? currentRevision)
    {
        var result = new Dictionary<string, NativeHostBrowserStatus>(StringComparer.OrdinalIgnoreCase)
        {
            ["chrome"] = new(false, null, false),
            ["edge"] = new(false, null, false),
            ["brave"] = new(false, null, false),
            ["vivaldi"] = new(false, null, false),
            ["firefox"] = new(false, null, false),
        };

        lock (_gate)
        {
            foreach (var c in _nativeHostClients)
            {
                if (!c.IsConnected || !c.ParentBrowserVerified || string.IsNullOrWhiteSpace(c.BrowserName))
                {
                    continue;
                }

                var browser = c.BrowserName;
                var ackedCurrent = !string.IsNullOrEmpty(currentRevision)
                    && string.Equals(c.LastAckRevision, currentRevision, StringComparison.Ordinal);

                if (result.TryGetValue(browser, out var existing))
                {
                    result[browser] = new NativeHostBrowserStatus(
                        Connected: true,
                        LastAckRevision: ackedCurrent ? currentRevision : (existing.LastAckRevision ?? c.LastAckRevision),
                        AckedCurrentRevision: existing.AckedCurrentRevision || ackedCurrent);
                }
                else
                {
                    result[browser] = new NativeHostBrowserStatus(true, c.LastAckRevision, ackedCurrent);
                }
            }
        }

        return result;
    }

    /// <summary>Maps a verified browser process image filename to its canonical GuardPulse browser key.</summary>
    public static string? MapVerifiedBrowserExecutable(string? exeFileName)
    {
        if (string.IsNullOrWhiteSpace(exeFileName))
        {
            return null;
        }

        return Path.GetFileName(exeFileName.Trim()).ToLowerInvariant() switch
        {
            "chrome.exe" => "chrome",
            "msedge.exe" => "edge",
            "brave.exe" => "brave",
            "vivaldi.exe" => "vivaldi",
            "firefox.exe" => "firefox",
            _ => null,
        };
    }

    /// <summary>Computes per-browser protection telemetry string.</summary>
    public static string ComputeBrowserProtectionStatus(bool osPolicyOk, bool verifiedConnected, bool ackedCurrentRevision)
    {
        if (!osPolicyOk)
        {
            return "not_protected";
        }

        return (verifiedConnected && ackedCurrentRevision) ? "protected" : "basic_only";
    }

    public IReadOnlyDictionary<int, (int Pid, DateTime SeenAt)> LastHelloBySession
    {
        get { lock (_gate) return new Dictionary<int, (int Pid, DateTime SeenAt)>(_lastHello); }
    }

    public void Start(CancellationToken ct)
    {
        _cts = CancellationTokenSource.CreateLinkedTokenSource(ct);
        _acceptLoop = Task.Run(() => AcceptLoopAsync(_cts.Token));
        _nativeHostAcceptLoop = Task.Run(() => AcceptNativeHostLoopAsync(_cts.Token));
        _watchdogAcceptLoop = Task.Run(() => AcceptWatchdogLoopAsync(_cts.Token));
        _logger.LogInformation("Pipe host listening on {PipeName}, {NativeHostPipeName}, {WatchdogPipeName}",
            PipeName, NativeHostPipeName, WatchdogPipeName);
    }

    public void Stop()
    {
        _cts?.Cancel();
        try
        {
            Task.WaitAll(
                new[] { _acceptLoop, _nativeHostAcceptLoop, _watchdogAcceptLoop }
                    .Where(t => t is not null)
                    .ToArray()!,
                TimeSpan.FromSeconds(3));
        }
        catch (AggregateException)
        {
            // shutdown races are fine
        }

        List<ClientConnection> toClose;
        List<ClientConnection> nativeToClose;
        lock (_gate)
        {
            toClose = [.. _clients];
            _clients.Clear();
            nativeToClose = [.. _nativeHostClients];
            _nativeHostClients.Clear();
        }

        foreach (var client in toClose)
        {
            client.Dispose();
        }

        foreach (var client in nativeToClose)
        {
            client.Dispose();
        }
    }

    private async Task AcceptLoopAsync(CancellationToken ct)
    {
        var firstInstance = true;
        while (!ct.IsCancellationRequested)
        {
            NamedPipeServerStream server;
            try
            {
                var security = CreateHardenedClientPipeSecurity(setLocalSystemOwner: false);
                var options = PipeOptions.Asynchronous | (firstInstance ? PipeOptions.FirstPipeInstance : PipeOptions.None);
                server = NamedPipeServerStreamAcl.Create(
                    PipeName, PipeDirection.InOut, 32,
                    PipeTransmissionMode.Byte, options,
                    inBufferSize: 0, outBufferSize: 0, pipeSecurity: security);
                firstInstance = false;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Could not create pipe server; retrying in 5s");
                await DelaySafe(TimeSpan.FromSeconds(5), ct);
                continue;
            }

            try
            {
                await server.WaitForConnectionAsync(ct);
            }
            catch (OperationCanceledException) when (ct.IsCancellationRequested)
            {
                server.Dispose();
                break;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Pipe accept failed");
                server.Dispose();
                await DelaySafe(TimeSpan.FromSeconds(1), ct);
                continue;
            }

            // Only our session agent may talk on this pipe: any local process can
            // connect (the DACL grants Everyone), so verify the client's image before
            // accepting a single message. Spoofed "foreground"/"pin" traffic is dropped.
            if (!IsSessionAgent(server.SafePipeHandle, out var clientPid, out var clientImage))
            {
                _logger.LogWarning(
                    "Dropping unauthorized pipe client {Pid} ({Image})", clientPid, clientImage);
                try
                {
                    server.Disconnect();
                }
                catch (Exception)
                {
                    // client may already be gone
                }

                server.Dispose();
                continue;
            }

            var client = new ClientConnection(server, unchecked((int)clientPid), _logger);
            lock (_gate)
            {
                _clients.Add(client);
            }

            _logger.LogInformation("Session agent connected (endpoint {Id}, {Count} connected)",
                client.Id, ConnectedAgents);
            _ = Task.Run(() => ClientLoopAsync(client, ct));
        }
    }

    private async Task ClientLoopAsync(ClientConnection client, CancellationToken ct)
    {
        var reader = new StreamReader(client.Stream, Encoding.UTF8, detectEncodingFromByteOrderMarks: false,
            bufferSize: 4096, leaveOpen: true);
        try
        {
            while (!ct.IsCancellationRequested && client.IsConnected)
            {
                var line = await reader.ReadLineAsync(ct);
                if (line is null)
                {
                    break;
                }

                if (line.Length == 0)
                {
                    continue;
                }

                HandleLine(client, line);
            }
        }
        catch (OperationCanceledException)
        {
            // stopping
        }
        catch (IOException)
        {
            // client went away
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Pipe client loop error");
        }
        finally
        {
            RemoveClient(client);
        }
    }

    private async Task AcceptNativeHostLoopAsync(CancellationToken ct)
    {
        var firstInstance = true;
        while (!ct.IsCancellationRequested)
        {
            NamedPipeServerStream server;
            try
            {
                var security = CreateHardenedClientPipeSecurity(setLocalSystemOwner: true);
                var options = PipeOptions.Asynchronous | (firstInstance ? PipeOptions.FirstPipeInstance : PipeOptions.None);
                server = NamedPipeServerStreamAcl.Create(
                    NativeHostPipeName, PipeDirection.InOut, 16,
                    PipeTransmissionMode.Byte, options,
                    inBufferSize: 0, outBufferSize: 0, pipeSecurity: security);
                firstInstance = false;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Could not create native-host pipe server; retrying in 5s");
                await DelaySafe(TimeSpan.FromSeconds(5), ct);
                continue;
            }

            try
            {
                await server.WaitForConnectionAsync(ct);
            }
            catch (OperationCanceledException) when (ct.IsCancellationRequested)
            {
                server.Dispose();
                break;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Native-host pipe accept failed");
                server.Dispose();
                await DelaySafe(TimeSpan.FromSeconds(1), ct);
                continue;
            }

            if (!IsExpectedBinary(server.SafePipeHandle, ExpectedNativeHostExePath, requireSystem: false, out var clientPid, out var clientImage))
            {
                _logger.LogWarning(
                    "Dropping unauthorized native-host pipe client {Pid} ({Image})", clientPid, clientImage);
                try { server.Disconnect(); } catch { }
                server.Dispose();
                continue;
            }

            if (!VerifyNativeHostParentBrowser(clientPid, out var parentPid, out var verifiedBrowser, out var parentImage))
            {
                _logger.LogWarning(
                    "Dropping unverified native-host pipe client {Pid}: parent {ParentPid} ({ParentImage}) is not a supported browser",
                    clientPid, parentPid, parentImage);
                try { server.Disconnect(); } catch { }
                server.Dispose();
                continue;
            }

            var client = new ClientConnection(server, unchecked((int)clientPid), _logger, isNativeHost: true)
            {
                IsAuthenticated = true,
                ParentBrowserVerified = true,
                BrowserName = verifiedBrowser,
            };
            lock (_gate)
            {
                _nativeHostClients.Add(client);
            }
            _logger.LogInformation("NativeHost connected (pid {Pid}, parent {ParentPid}, verified browser {Browser}, {Count} connected)",
                clientPid, parentPid, verifiedBrowser, ConnectedNativeHosts);
            _ = Task.Run(() => NativeHostClientLoopAsync(client, ct));
        }
    }

    private async Task NativeHostClientLoopAsync(ClientConnection client, CancellationToken ct)
    {
        var reader = new StreamReader(client.Stream, Encoding.UTF8, detectEncodingFromByteOrderMarks: false,
            bufferSize: 4096, leaveOpen: true);
        try
        {
            while (!ct.IsCancellationRequested && client.IsConnected)
            {
                var line = await reader.ReadLineAsync(ct);
                if (line is null) break;
                if (line.Length == 0) continue;
                HandleNativeHostLine(client, line);
            }
        }
        catch (OperationCanceledException) { }
        catch (IOException) { }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "NativeHost pipe loop error");
        }
        finally
        {
            string? browser;
            lock (_gate)
            {
                _nativeHostClients.Remove(client);
                browser = client.BrowserName;
            }
            _logger.LogInformation("NativeHost disconnected (pid {Pid}, browser {Browser})", client.ClientPid, browser ?? "unknown");
            if (!string.IsNullOrWhiteSpace(browser))
            {
                NativeHostDisconnected?.Invoke(browser);
            }
            client.Dispose();
        }
    }

    /// <summary>Returns the current canonical extension policy payload (invoked on NativeHost hello and policyGet).</summary>
    public event Func<ExtensionPolicyPayload?>? ExtensionPolicyRequest;

    private void HandleNativeHostLine(ClientConnection client, string line)
    {
        try
        {
            using var doc = JsonDocument.Parse(line);
            var root = doc.RootElement;
            if (root.ValueKind != JsonValueKind.Object) return;
            if (!root.TryGetProperty("t", out var typeEl) || typeEl.ValueKind != JsonValueKind.String) return;

            var msgType = typeEl.GetString();
            // Scoped strictly to canonical NativeHost messages — NEVER pin, recoveryCode,
            // focusOverride, askParent, deviceInfo, or adminState.
            switch (msgType)
            {
                case "hello":
                {
                    if (!client.ParentBrowserVerified || string.IsNullOrWhiteSpace(client.BrowserName))
                    {
                        _logger.LogWarning("Dropping NativeHost hello without verified parent browser (pid {Pid})", client.ClientPid);
                        break;
                    }

                    var claimedBrowser = NormalizeBrowserName(GetString(root, "browser"));
                    if (!string.IsNullOrEmpty(claimedBrowser)
                        && !string.Equals(claimedBrowser, client.BrowserName, StringComparison.OrdinalIgnoreCase))
                    {
                        _logger.LogWarning(
                            "NativeHost hello browser mismatch (pid {Pid}): claimed {Claimed}, verified parent {Verified}; using verified parent",
                            client.ClientPid, claimedBrowser, client.BrowserName);
                    }

                    var browser = client.BrowserName;
                    _logger.LogInformation("NativeHost hello: verified browser {Browser} pid {Pid}", browser, client.ClientPid);
                    NativeHostConnected?.Invoke(browser);
                    var policy = ExtensionPolicyRequest?.Invoke();
                    if (policy is not null)
                    {
                        client.Send(JsonSerializer.Serialize(policy, ServiceJsonContext.Relaxed.ExtensionPolicyPayload));
                    }
                    break;
                }
                case "ack":
                {
                    var revision = GetString(root, "revisionId");
                    if (string.IsNullOrEmpty(revision)) revision = GetString(root, "revision");
                    var currentRevision = CurrentPolicyRevisionRequest?.Invoke();
                    if (!string.IsNullOrEmpty(revision)
                        && !string.IsNullOrEmpty(currentRevision)
                        && string.Equals(revision, currentRevision, StringComparison.Ordinal)
                        && client.ParentBrowserVerified
                        && !string.IsNullOrWhiteSpace(client.BrowserName))
                    {
                        lock (_gate)
                        {
                            client.LastAckRevision = revision;
                        }
                        _logger.LogDebug("NativeHost ack matched current revision {Revision} for {Browser}", revision, client.BrowserName);
                        NativeHostPolicyAcked?.Invoke(client.BrowserName, revision);
                    }
                    else
                    {
                        _logger.LogDebug("NativeHost ack ignored for {Browser}: ack={Ack} current={Current}",
                            client.BrowserName ?? "unknown", revision, currentRevision ?? "");
                    }
                    break;
                }
                case "usageBatch":
                {
                    var browser = client.ParentBrowserVerified && !string.IsNullOrWhiteSpace(client.BrowserName)
                        ? client.BrowserName
                        : "unknown";
                    var entries = new List<NativeHostUsageEntry>();
                    JsonElement itemsEl = default;
                    var hasArray = (root.TryGetProperty("items", out itemsEl) && itemsEl.ValueKind == JsonValueKind.Array)
                        || (root.TryGetProperty("entries", out itemsEl) && itemsEl.ValueKind == JsonValueKind.Array);
                    if (hasArray)
                    {
                        foreach (var item in itemsEl.EnumerateArray())
                        {
                            if (item.ValueKind != JsonValueKind.Object) continue;
                            var domain = GetString(item, "host");
                            if (string.IsNullOrEmpty(domain)) domain = GetString(item, "domain");
                            long ms = 0L;
                            if (item.TryGetProperty("dwellMs", out var dwellEl) && dwellEl.ValueKind == JsonValueKind.Number && dwellEl.TryGetInt64(out var parsedDwell))
                            {
                                ms = parsedDwell;
                            }
                            else if (item.TryGetProperty("ms", out var msEl) && msEl.ValueKind == JsonValueKind.Number && msEl.TryGetInt64(out var parsedMs))
                            {
                                ms = parsedMs;
                            }
                            if (!string.IsNullOrWhiteSpace(domain) && ms > 0)
                            {
                                entries.Add(new NativeHostUsageEntry(domain, ms));
                            }
                        }
                    }
                    if (entries.Count > 0)
                    {
                        UsageBatchReceived?.Invoke(browser ?? "unknown", entries);
                    }
                    break;
                }
                case "browser":
                {
                    var snapshot = ParseBrowserState(root);
                    if (snapshot != null)
                    {
                        BrowserReceived?.Invoke(snapshot);
                    }
                    break;
                }
                case "tabClosed":
                {
                    var url = GetString(root, "url");
                    if (!string.IsNullOrEmpty(url))
                    {
                        TabClosedReceived?.Invoke(url);
                    }
                    break;
                }
                case "policyGet":
                case "tabRulesGet":
                {
                    var reqId = GetString(root, "req");
                    if (string.Equals(msgType, "policyGet", StringComparison.Ordinal))
                    {
                        var policy = ExtensionPolicyRequest?.Invoke();
                        if (policy is not null)
                        {
                            client.Send(JsonSerializer.Serialize(policy, ServiceJsonContext.Relaxed.ExtensionPolicyPayload));
                        }
                        break;
                    }
                    var rulesJson = TabRulesRequest?.Invoke();
                    if (string.IsNullOrEmpty(reqId) || string.IsNullOrEmpty(rulesJson)) break;
                    using var rulesDoc = JsonDocument.Parse(rulesJson);
                    var reply = new TabRulesReply("tabRules", reqId, rulesDoc.RootElement.Clone());
                    client.Send(JsonSerializer.Serialize(reply, ServiceJsonContext.Relaxed.TabRulesReply));
                    break;
                }
                default:
                    _logger.LogWarning("Dropping disallowed native-host message '{Type}' from pid {Pid}", msgType, client.ClientPid);
                    break;
            }
        }
        catch (JsonException)
        {
            _logger.LogDebug("Invalid native-host pipe message ignored");
        }
    }

    private static string NormalizeBrowserName(string raw)
    {
        var s = raw.Trim().ToLowerInvariant();
        if (s.EndsWith(".exe", StringComparison.Ordinal)) s = s[..^4];
        return s switch
        {
            "google chrome" or "chrome" => "chrome",
            "microsoft edge" or "edge" or "msedge" => "edge",
            "brave browser" or "brave" => "brave",
            "mozilla firefox" or "firefox" => "firefox",
            "opera" => "opera",
            "vivaldi" => "vivaldi",
            _ => s,
        };
    }

    private async Task AcceptWatchdogLoopAsync(CancellationToken ct)
    {
        var firstInstance = true;
        while (!ct.IsCancellationRequested)
        {
            NamedPipeServerStream server;
            try
            {
                var security = new PipeSecurity();
                var currentUser = WindowsIdentity.GetCurrent().User!;
                var systemSid = new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null);
                security.AddAccessRule(new PipeAccessRule(
                    currentUser,
                    PipeAccessRights.FullControl,
                    AccessControlType.Allow));
                if (!currentUser.Equals(systemSid))
                {
                    security.AddAccessRule(new PipeAccessRule(
                        systemSid,
                        PipeAccessRights.ReadWrite,
                        AccessControlType.Allow));
                }
                var options = PipeOptions.Asynchronous | (firstInstance ? PipeOptions.FirstPipeInstance : PipeOptions.None);
                server = NamedPipeServerStreamAcl.Create(
                    WatchdogPipeName, PipeDirection.InOut, 4,
                    PipeTransmissionMode.Byte, options,
                    inBufferSize: 0, outBufferSize: 0, pipeSecurity: security);
                firstInstance = false;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Could not create watchdog pipe server; retrying in 5s");
                await DelaySafe(TimeSpan.FromSeconds(5), ct);
                continue;
            }

            try
            {
                await server.WaitForConnectionAsync(ct);
            }
            catch (OperationCanceledException) when (ct.IsCancellationRequested)
            {
                server.Dispose();
                break;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Watchdog pipe accept failed");
                server.Dispose();
                await DelaySafe(TimeSpan.FromSeconds(1), ct);
                continue;
            }

            if (!IsExpectedBinary(server.SafePipeHandle, ExpectedWatchdogExePath, requireSystem: true, out var clientPid, out var clientImage))
            {
                _logger.LogWarning(
                    "Dropping unauthorized watchdog pipe client {Pid} ({Image})", clientPid, clientImage);
                try { server.Disconnect(); } catch { }
                server.Dispose();
                continue;
            }

            _ = Task.Run(() => HandleWatchdogConnectionAsync(server, ct));
        }
    }

    private async Task HandleWatchdogConnectionAsync(NamedPipeServerStream server, CancellationToken ct)
    {
        using (server)
        using (var reader = new StreamReader(server, Encoding.UTF8, detectEncodingFromByteOrderMarks: false, bufferSize: 1024, leaveOpen: true))
        using (var writer = new StreamWriter(server, new UTF8Encoding(false), bufferSize: 1024, leaveOpen: true) { AutoFlush = true })
        {
            try
            {
                while (!ct.IsCancellationRequested && server.IsConnected)
                {
                    var line = await reader.ReadLineAsync(ct);
                    if (line is null) break;
                    var uptimeMs = Math.Max(0, DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - _startedAtMs);
                    var version = typeof(AgentPipeHost).Assembly.GetName().Version?.ToString(3);
                    var reply = new System.Text.Json.Nodes.JsonObject
                    {
                        ["t"] = "pong",
                        ["ok"] = true,
                        ["pid"] = Environment.ProcessId,
                        ["uptimeMs"] = uptimeMs,
                    };
                    if (!string.IsNullOrEmpty(version))
                    {
                        reply["version"] = version;
                    }
                    await writer.WriteLineAsync(reply.ToJsonString(ServiceJsonContext.RelaxedOptions));
                }
            }
            catch (OperationCanceledException) { }
            catch (IOException) { }
        }
    }

    private void HandleLine(ClientConnection client, string line)
    {
        try
        {
            using var doc = JsonDocument.Parse(line);
            var root = doc.RootElement;
            if (root.ValueKind != JsonValueKind.Object)
            {
                return;
            }

            if (!root.TryGetProperty("t", out var typeEl) || typeEl.ValueKind != JsonValueKind.String)
            {
                return;
            }

            var msgType = typeEl.GetString();
            if (!client.IsAuthenticated && !string.Equals(msgType, "hello", StringComparison.Ordinal))
            {
                _logger.LogWarning("Dropping unauthenticated pipe message '{Type}' from pid {Pid}",
                    msgType, client.ClientPid);
                return;
            }

            switch (msgType)
            {
                case "hello":
                {
                    var pid = client.ClientPid;
                    var session = GetInt(root, "session");

                    // Accept only agents whose kernel-verified PID our watchdog has actually
                    // launched or observed. When the watchdog has not yet completed its first
                    // scan (known set is empty), allow the startup Run-key agent whose binary
                    // path was already verified by IsSessionAgent so it is never bounced.
                    var knownPids = _knownAgentPids?.Invoke();
                    if (knownPids != null && knownPids.Count > 0 && !knownPids.Contains(pid))
                    {
                        _logger.LogWarning("Rejecting pipe client with unknown pid {Pid}", pid);
                        client.Rejected = true;
                        client.Dispose();
                        break;
                    }

                    client.IsAuthenticated = true;
                    client.Session = session;
                    lock (_gate)
                    {
                        _lastHello[session] = (pid, DateTime.UtcNow);
                    }

                    _logger.LogInformation("Agent hello: session {Session} pid {Pid}", session, pid);
                    HelloReceived?.Invoke(session, pid);
                    break;
                }

                case "foreground":
                {
                    var appKey = GetString(root, "appKey");
                    var exePath = GetString(root, "exePath");
                    var windowTitle = GetString(root, "windowTitle");
                    bool? engaged = root.TryGetProperty("engaged", out var engEl)
                        ? engEl.ValueKind switch
                        {
                            JsonValueKind.True => true,
                            JsonValueKind.False => false,
                            _ => null,
                        }
                        : null;
                    if (!string.IsNullOrEmpty(appKey) || !string.IsNullOrEmpty(exePath))
                    {
                        ForegroundReceived?.Invoke(appKey ?? "", string.IsNullOrEmpty(exePath) ? null : exePath,
                            string.IsNullOrEmpty(windowTitle) ? null : windowTitle, engaged);
                    }

                    break;
                }

                case "browser":
                {
                    var snapshot = ParseBrowserState(root);
                    if (snapshot != null)
                    {
                        BrowserReceived?.Invoke(snapshot);
                    }

                    break;
                }

                case "pin":
                {
                    var digits = GetString(root, "digits");
                    if (!string.IsNullOrEmpty(digits))
                    {
                        PinReceived?.Invoke(digits);
                    }

                    break;
                }

                case "recoveryCode":
                {
                    var code = GetString(root, "code");
                    if (!string.IsNullOrEmpty(code))
                    {
                        RecoveryCodeReceived?.Invoke(code);
                    }

                    break;
                }

                case "focusOverride":
                {
                    var phrase = GetString(root, "phrase");
                    if (!string.IsNullOrEmpty(phrase))
                    {
                        FocusOverrideReceived?.Invoke(phrase);
                    }

                    break;
                }

                case "snapshotResult":
                {
                    var req = GetString(root, "req");
                    if (!string.IsNullOrEmpty(req) && _pendingSnapshots.TryRemove(req, out var tcs))
                    {
                        var imageBase64 = GetString(root, "imageBase64");
                        tcs.TrySetResult(string.IsNullOrEmpty(imageBase64) ? null : imageBase64);
                    }

                    break;
                }

                case "askParent":
                {
                    var appKey = GetString(root, "appKey");
                    if (!string.IsNullOrEmpty(appKey))
                    {
                        var rawNote = GetString(root, "note").Trim();
                        var note = rawNote.Length == 0
                            ? null
                            : (rawNote.Length > 120 ? rawNote[..120] : rawNote);
                        AskParentReceived?.Invoke(appKey, note);
                    }

                    break;
                }

                case "setupClosed":
                    SetupClosedReceived?.Invoke();
                    break;

                case "adminState":
                {
                    var isAdmin = root.TryGetProperty("isAdmin", out var adminEl)
                        && adminEl.ValueKind == JsonValueKind.True;
                    AdminStateReceived?.Invoke(client.Session, isAdmin);
                    break;
                }

                case "tabClosed":
                {
                    var url = root.TryGetProperty("url", out var turl)
                        && turl.ValueKind == JsonValueKind.String ? turl.GetString() : null;
                    if (!string.IsNullOrEmpty(url))
                    {
                        TabClosedReceived?.Invoke(url);
                    }

                    break;
                }

                case "tabRulesGet":
                {
                    var reqId = root.TryGetProperty("req", out var reqEl)
                        && reqEl.ValueKind == JsonValueKind.String ? reqEl.GetString() : null;
                    var handler = TabRulesRequest;
                    var rulesJson = handler?.Invoke();
                    if (string.IsNullOrEmpty(reqId) || string.IsNullOrEmpty(rulesJson))
                    {
                        break; // no rules or no correlation id: agent retries on next connect
                    }

                    using var rulesDoc = JsonDocument.Parse(rulesJson);
                    var reply = new TabRulesReply("tabRules", reqId, rulesDoc.RootElement.Clone());
                    client.Send(JsonSerializer.Serialize(reply, ServiceJsonContext.Relaxed.TabRulesReply));
                    break;
                }

                case "deviceInfo":
                {
                    // Setup window asking for the pairing credentials (deviceId + QR
                    // secret + code). The service answers from its secure store over
                    // the same connection, correlated by the caller's "req" id — the
                    // secret never touches the world-readable device.json.
                    var req = root.TryGetProperty("req", out var reqEl)
                        && reqEl.ValueKind == JsonValueKind.String ? reqEl.GetString() : null;
                    if (string.IsNullOrEmpty(req))
                    {
                        break;
                    }

                    var handler = DeviceInfoRequest;
                    var reply = handler?.Invoke(req!);
                    if (reply is null)
                    {
                        client.Send(ErrorResponse(req!, "device info unavailable", "deviceInfo"));
                    }
                    else
                    {
                        client.Send(reply);
                    }

                    break;
                }
            }
        }
        catch (JsonException)
        {
            _logger.LogDebug("Invalid pipe message ignored: {Line}", line);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Pipe message dispatch failed");
        }
    }

    private static PipeSecurity CreateHardenedClientPipeSecurity(bool setLocalSystemOwner)
    {
        var security = new PipeSecurity();
        var systemSid = new SecurityIdentifier(WellKnownSidType.LocalSystemSid, null);
        var adminsSid = new SecurityIdentifier(WellKnownSidType.BuiltinAdministratorsSid, null);
        var authUsersSid = new SecurityIdentifier(WellKnownSidType.AuthenticatedUserSid, null);
        var networkSid = new SecurityIdentifier(WellKnownSidType.NetworkSid, null);

        // Explicitly set owner to LocalSystemSid so non-elevated NativeHost clients
        // can reliably verify the pipe server owner as S-1-5-18 with zero OpenProcess calls.
        if (setLocalSystemOwner)
        {
            security.SetOwner(systemSid);
        }

        // Deny network logons outright, allow SYSTEM and Administrators full control,
        // and grant authenticated local users ReadWrite | ReadPermissions WITHOUT CreateNewInstance.
        security.AddAccessRule(new PipeAccessRule(
            networkSid,
            PipeAccessRights.FullControl,
            AccessControlType.Deny));
        security.AddAccessRule(new PipeAccessRule(
            systemSid,
            PipeAccessRights.FullControl,
            AccessControlType.Allow));
        security.AddAccessRule(new PipeAccessRule(
            adminsSid,
            PipeAccessRights.FullControl,
            AccessControlType.Allow));

        var currentUser = WindowsIdentity.GetCurrent().User;
        if (currentUser is not null && !currentUser.Equals(systemSid))
        {
            security.AddAccessRule(new PipeAccessRule(
                currentUser,
                PipeAccessRights.FullControl,
                AccessControlType.Allow));
        }

        const PipeAccessRights authenticatedClientRights =
            (PipeAccessRights.ReadWrite | PipeAccessRights.ReadPermissions) & ~PipeAccessRights.CreateNewInstance;
        security.AddAccessRule(new PipeAccessRule(
            authUsersSid,
            authenticatedClientRights,
            AccessControlType.Allow));

        return security;
    }

    private static string ErrorResponse(string req, string error, string t = "controlResult") =>
        JsonSerializer.Serialize(new ErrorReply(t, req, false, error), ServiceJsonContext.Relaxed.ErrorReply);

    // ------------------------------------------------------------ verification
    private static readonly string ExpectedAgentExePath =
        Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "GuardPulse.Agent.Session.exe"));
    private static readonly string ExpectedNativeHostExePath =
        Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "GuardPulse.NativeHost.exe"));
    private static readonly string ExpectedWatchdogExePath =
        Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "GuardPulse.Watchdog.exe"));

    private bool IsSessionAgent(SafePipeHandle pipe, out uint pid, out string image)
        => IsExpectedBinary(pipe, ExpectedAgentExePath, requireSystem: false, out pid, out image);

    private bool IsExpectedBinary(SafePipeHandle pipe, string expectedPath, bool requireSystem, out uint pid, out string image)
    {
        pid = 0;
        image = "";
        try
        {
            if (!GetNamedPipeClientProcessId(pipe, out pid))
            {
                return false;
            }

            if (requireSystem && !IsProcessLocalSystem(pid))
            {
                return false;
            }

            image = QueryImagePath(pid) ?? "";
            if (string.IsNullOrEmpty(image))
            {
                return false;
            }

            var canonicalImage = Path.GetFullPath(image);
            return string.Equals(canonicalImage, expectedPath, StringComparison.OrdinalIgnoreCase);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Pipe client verification failed for pid {Pid}", pid);
            return false;
        }
    }

    private static bool IsProcessLocalSystem(uint pid)
    {
        var handle = OpenProcess(ProcessQueryLimitedInformation, false, pid);
        if (handle == nint.Zero)
        {
            return false;
        }

        try
        {
            if (!NativeMethods.OpenProcessToken(handle, NativeMethods.TOKEN_QUERY, out var token))
            {
                return false;
            }

            try
            {
                using var identity = new WindowsIdentity(token);
                return identity.User?.IsWellKnown(WellKnownSidType.LocalSystemSid) == true;
            }
            finally
            {
                CloseHandle(token);
            }
        }
        catch
        {
            return false;
        }
        finally
        {
            CloseHandle(handle);
        }
    }

    private static string? QueryImagePath(uint pid)
    {
        var handle = OpenProcess(ProcessQueryLimitedInformation, false, pid);
        if (handle == nint.Zero)
        {
            return null;
        }

        try
        {
            var buffer = new StringBuilder(1024);
            var size = (uint)buffer.Capacity;
            return QueryFullProcessImageName(handle, 0, buffer, ref size) ? buffer.ToString() : null;
        }
        finally
        {
            CloseHandle(handle);
        }
    }

    private bool VerifyNativeHostParentBrowser(uint childPid, out uint parentPid, out string browserName, out string parentImage)
    {
        parentPid = 0;
        browserName = "";
        parentImage = "";

        var childHandle = OpenProcess(ProcessQueryLimitedInformation, false, childPid);
        if (childHandle == nint.Zero)
        {
            return false;
        }

        long childCreationTime;
        try
        {
            if (!TryGetCreationTime(childHandle, out childCreationTime))
            {
                return false;
            }

            var pbi = default(PROCESS_BASIC_INFORMATION);
            var status = NtQueryInformationProcess(
                childHandle,
                ProcessBasicInformationClass,
                ref pbi,
                (uint)Marshal.SizeOf<PROCESS_BASIC_INFORMATION>(),
                out _);
            if (status != 0)
            {
                return false;
            }

            var inheritedPid = pbi.InheritedFromUniqueProcessId.ToInt64();
            if (inheritedPid <= 0 || inheritedPid > uint.MaxValue)
            {
                return false;
            }

            parentPid = (uint)inheritedPid;
        }
        finally
        {
            CloseHandle(childHandle);
        }

        var parentHandle = OpenProcess(ProcessQueryLimitedInformation, false, parentPid);
        if (parentHandle == nint.Zero)
        {
            return false;
        }

        try
        {
            if (!TryGetCreationTime(parentHandle, out var parentCreationTime)
                || parentCreationTime > childCreationTime)
            {
                // Parent PID was likely reused after the original parent exited.
                return false;
            }

            var buffer = new StringBuilder(1024);
            var size = (uint)buffer.Capacity;
            if (!QueryFullProcessImageName(parentHandle, 0, buffer, ref size))
            {
                return false;
            }

            parentImage = buffer.ToString();
            var mapped = MapVerifiedBrowserExecutable(parentImage);
            if (string.IsNullOrEmpty(mapped))
            {
                return false;
            }

            browserName = mapped;
            return true;
        }
        finally
        {
            CloseHandle(parentHandle);
        }
    }

    private static bool TryGetCreationTime(nint processHandle, out long creationFileTime)
    {
        creationFileTime = 0;
        if (!GetProcessTimes(processHandle, out var creation, out _, out _, out _))
        {
            return false;
        }

        creationFileTime = creation;
        return true;
    }

    private const uint ProcessQueryLimitedInformation = 0x1000;
    private const int ProcessBasicInformationClass = 0;

    [StructLayout(LayoutKind.Sequential)]
    private struct PROCESS_BASIC_INFORMATION
    {
        public nint ExitStatus;
        public nint PebBaseAddress;
        public nuint AffinityMask;
        public nint BasePriority;
        public nint UniqueProcessId;
        public nint InheritedFromUniqueProcessId;
    }

    [DllImport("ntdll.dll")]
    private static extern int NtQueryInformationProcess(
        nint processHandle,
        int processInformationClass,
        ref PROCESS_BASIC_INFORMATION processInformation,
        uint processInformationLength,
        out uint returnLength);

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool GetProcessTimes(
        nint processHandle,
        out long creationTime,
        out long exitTime,
        out long kernelTime,
        out long userTime);

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool GetNamedPipeClientProcessId(SafePipeHandle pipe, out uint clientProcessId);

    [DllImport("kernel32.dll", SetLastError = true)]
    private static extern nint OpenProcess(uint access, bool inherit, uint pid);

    [DllImport("kernel32.dll", CharSet = CharSet.Unicode, SetLastError = true)]
    private static extern bool QueryFullProcessImageName(nint process, int flags,
        StringBuilder exeName, ref uint size);

    [DllImport("kernel32.dll")]
    private static extern bool CloseHandle(nint handle);

    // ------------------------------------------------------------- broadcasts
    public void BroadcastLock(string appKey, string appLabel, string reason, int? sessionId = null) =>
        SendToSessionOrAll(sessionId, JsonSerializer.Serialize(new LockBroadcast("lock", appKey, appLabel, reason), ServiceJsonContext.Relaxed.LockBroadcast));

    public void BroadcastUnlock(int? sessionId = null) =>
        SendToSessionOrAll(sessionId, JsonSerializer.Serialize(new SimpleTypeBroadcast("unlock"), ServiceJsonContext.Relaxed.SimpleTypeBroadcast));

    public void BroadcastPinState(bool configured, long blockedUntilMs, int? sessionId = null) =>
        SendToSessionOrAll(sessionId, JsonSerializer.Serialize(new PinStateBroadcast("pinState", configured, blockedUntilMs), ServiceJsonContext.Relaxed.PinStateBroadcast));

    public void BroadcastOpenSetup() =>
        BroadcastJson(JsonSerializer.Serialize(new SimpleTypeBroadcast("openSetup"), ServiceJsonContext.Relaxed.SimpleTypeBroadcast));

    public void BroadcastPairedState(bool paired) =>
        BroadcastJson(JsonSerializer.Serialize(new PairedStateBroadcast("pairedState", paired), ServiceJsonContext.Relaxed.PairedStateBroadcast));

    public void BroadcastActivity(string appLabel, string overlayState, string? remainingSummary = null) =>
        BroadcastJson(JsonSerializer.Serialize(new ActivityBroadcast("activity", appLabel, overlayState, remainingSummary), ServiceJsonContext.Relaxed.ActivityBroadcast));

    public void BroadcastWarningToast(string title, string message) =>
        BroadcastJson(JsonSerializer.Serialize(new WarningToastBroadcast("warningToast", title, message), ServiceJsonContext.Relaxed.WarningToastBroadcast));

    /// <summary>Pushes the per-tab blocked-site rules, loopback block-page port, and extension status to the session agent.</summary>
    public void BroadcastTabRules(
        IReadOnlyList<string> exactDomains,
        IReadOnlyList<string> domains,
        IReadOnlyList<string> paths,
        int blockPagePort = 0,
        bool extensionConnected = false) =>
        BroadcastJson(JsonSerializer.Serialize(new TabRulesBroadcast("tabRules", domains, exactDomains, paths, blockPagePort, extensionConnected), ServiceJsonContext.Relaxed.TabRulesBroadcast));

    /// <summary>Broadcasts canonical MV3 policy payload to all connected NativeHost clients.</summary>
    public void BroadcastPolicyToNativeHosts(ExtensionPolicyPayload payload)
    {
        var json = JsonSerializer.Serialize(payload, ServiceJsonContext.Relaxed.ExtensionPolicyPayload);
        List<ClientConnection> snapshot;
        lock (_gate)
        {
            snapshot = [.. _nativeHostClients];
        }

        foreach (var client in snapshot)
        {
            client.Send(json);
        }
    }

    public void BroadcastShowMessage(string text) =>
        BroadcastJson(JsonSerializer.Serialize(new ShowMessageBroadcast("showMessage", text), ServiceJsonContext.Relaxed.ShowMessageBroadcast));

    public void BroadcastFocusState(bool strictActive, long untilMs, bool challengeRequired, int? sessionId = null) =>
        SendToSessionOrAll(sessionId, JsonSerializer.Serialize(new FocusStateBroadcast("focusState", strictActive, untilMs, challengeRequired), ServiceJsonContext.Relaxed.FocusStateBroadcast));

    private void SendToSessionOrAll(int? sessionId, string json)
    {
        List<ClientConnection> snapshot;
        lock (_gate)
        {
            snapshot = sessionId.HasValue
                ? _clients.Where(c => c.Session == sessionId.Value).ToList()
                : [.. _clients];
        }

        foreach (var client in snapshot)
        {
            client.Send(json);
        }
    }

    public async Task<string?> RequestScreenSnapshotAsync(TimeSpan timeout, CancellationToken ct, bool showNotice = false)
    {
        if (ConnectedAgents == 0)
        {
            return null;
        }

        var req = Guid.NewGuid().ToString("N");
        var tcs = new TaskCompletionSource<string?>(TaskCreationOptions.RunContinuationsAsynchronously);
        _pendingSnapshots[req] = tcs;

        try
        {
            BroadcastJson(JsonSerializer.Serialize(
                new CaptureSnapshotBroadcast("captureSnapshot", req, showNotice),
                ServiceJsonContext.Relaxed.CaptureSnapshotBroadcast));
            using var timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(ct);
            timeoutCts.CancelAfter(timeout);
            using var reg = timeoutCts.Token.Register(() => tcs.TrySetResult(null));
            return await tcs.Task.ConfigureAwait(false);
        }
        finally
        {
            _pendingSnapshots.TryRemove(req, out _);
        }
    }

    private void BroadcastJson(string json)
    {
        List<ClientConnection> snapshot;
        lock (_gate)
        {
            snapshot = [.. _clients];
        }

        foreach (var client in snapshot)
        {
            client.Send(json);
        }
    }

    private void RemoveClient(ClientConnection client)
    {
        lock (_gate)
        {
            _clients.Remove(client);
        }

        _logger.LogInformation("Session agent disconnected (endpoint {Id}, {Count} connected)",
            client.Id, ConnectedAgents);
        if (!client.Rejected)
        {
            AgentDisconnected?.Invoke();
        }
        client.Dispose();
    }

    private static async Task DelaySafe(TimeSpan delay, CancellationToken ct)
    {
        try
        {
            await Task.Delay(delay, ct);
        }
        catch (OperationCanceledException)
        {
            // stopping
        }
    }

    private static string GetString(JsonElement element, string name)
    {
        if (element.ValueKind != JsonValueKind.Object)
        {
            return "";
        }

        if (element.TryGetProperty(name, out var value) && value.ValueKind == JsonValueKind.String)
        {
            return value.GetString() ?? "";
        }

        foreach (var property in element.EnumerateObject())
        {
            if (string.Equals(property.Name, name, StringComparison.OrdinalIgnoreCase)
                && property.Value.ValueKind == JsonValueKind.String)
            {
                return property.Value.GetString() ?? "";
            }
        }

        return "";
    }

    private static int GetInt(JsonElement element, string name)
    {
        if (element.ValueKind != JsonValueKind.Object)
        {
            return 0;
        }

        if (element.TryGetProperty(name, out var value))
        {
            if (value.ValueKind == JsonValueKind.Number && value.TryGetInt32(out var i))
            {
                return i;
            }
        }

        foreach (var property in element.EnumerateObject())
        {
            if (string.Equals(property.Name, name, StringComparison.OrdinalIgnoreCase)
                && property.Value.ValueKind == JsonValueKind.Number
                && property.Value.TryGetInt32(out var i))
            {
                return i;
            }
        }

        return 0;
    }

    private static PipeBrowserState? ParseBrowserState(JsonElement root)
    {
        var appKey = GetString(root, "browser");
        if (string.IsNullOrEmpty(appKey))
        {
            return null;
        }

        var tabs = new List<PipeBrowserTab>();
        if (root.TryGetProperty("tabs", out var tabsEl) && tabsEl.ValueKind == JsonValueKind.Array)
        {
            foreach (var tab in tabsEl.EnumerateArray())
            {
                if (tab.ValueKind != JsonValueKind.Object)
                {
                    continue;
                }

                var title = GetString(tab, "title");
                if (string.IsNullOrEmpty(title))
                {
                    continue;
                }

                var url = GetString(tab, "url");
                tabs.Add(new PipeBrowserTab(title, string.IsNullOrEmpty(url) ? null : url));
                if (tabs.Count >= 25)
                {
                    break; // matches the rules' intent; the agent already caps
                }
            }
        }

        var activeTab = GetString(root, "activeTab");
        var activeUrl = GetString(root, "activeUrl");
        var tabCount = GetInt(root, "tabCount");
        return new PipeBrowserState(
            AppKey: appKey,
            Label: string.IsNullOrWhiteSpace(GetString(root, "label")) ? null : GetString(root, "label"),
            ActiveTab: string.IsNullOrEmpty(activeTab) ? null : activeTab,
            ActiveUrl: string.IsNullOrEmpty(activeUrl) ? null : activeUrl,
            TabCount: tabCount > 0 ? tabCount : tabs.Count,
            Tabs: tabs,
            UrlSource: string.IsNullOrWhiteSpace(GetString(root, "urlSource")) ? null : GetString(root, "urlSource"));
    }

    public void Dispose() => Stop();

    // --------------------------------------------------------------- connection
    private sealed class ClientConnection : IDisposable
    {
        private readonly ILogger _logger;
        private readonly StreamWriter _writer;
        // Bounded with DropOldest: a wedged/non-reading client can never grow the
        // outbox without limit; stale broadcasts are dropped in favor of new ones.
        private readonly System.Threading.Channels.Channel<string> _outbox =
            System.Threading.Channels.Channel.CreateBounded<string>(
                new System.Threading.Channels.BoundedChannelOptions(4096)
                {
                    SingleReader = true,
                    FullMode = System.Threading.Channels.BoundedChannelFullMode.DropOldest,
                });

        public ClientConnection(NamedPipeServerStream stream, int clientPid, ILogger logger, bool isNativeHost = false)
        {
            Stream = stream;
            ClientPid = clientPid;
            _logger = logger;
            IsNativeHost = isNativeHost;
            _writer = new StreamWriter(stream, new UTF8Encoding(false));
            _ = WriterLoopAsync();
        }

        public NamedPipeServerStream Stream { get; }
        public int Id { get; } = Environment.TickCount;
        public int ClientPid { get; }
        public bool IsNativeHost { get; }
        public bool ParentBrowserVerified { get; set; }
        public string? BrowserName { get; set; }
        public string? LastAckRevision { get; set; }
        public bool IsAuthenticated { get; set; }
        public bool Rejected { get; set; }
        public int Session { get; set; }

        public bool IsConnected
        {
            get
            {
                try
                {
                    return Stream.IsConnected;
                }
                catch
                {
                    return false;
                }
            }
        }

        public void Send(string json)
        {
            if (!IsConnected)
            {
                return;
            }

            _outbox.Writer.TryWrite(json);
        }

        private async Task WriterLoopAsync()
        {
            await foreach (var json in _outbox.Reader.ReadAllAsync())
            {
                try
                {
                    if (!IsConnected)
                    {
                        break;
                    }

                    await _writer.WriteLineAsync(json);
                    await _writer.FlushAsync();
                }
                catch (Exception ex)
                {
                    _logger.LogDebug(ex, "Pipe write failed for endpoint {Id}", Id);
                    break;
                }
            }
        }

        public void Dispose()
        {
            _outbox.Writer.TryComplete();
            try
            {
                _writer.Dispose();
            }
            catch
            {
                // already closed
            }

            try
            {
                Stream.Dispose();
            }
            catch
            {
                // already closed
            }
        }
    }
}

/// <summary>One open browser tab as reported by the agent's BrowserWatcher.</summary>
internal sealed record PipeBrowserTab(string Title, string? Url);

/// <summary>One domain duration entry reported by the MV3 extension via NativeHost.</summary>
internal sealed record NativeHostUsageEntry(string Domain, long Ms);

/// <summary>Verified NativeHost connection and current-revision acknowledgement status for a browser.</summary>
internal sealed record NativeHostBrowserStatus(bool Connected, string? LastAckRevision, bool AckedCurrentRevision);

/// <summary>Live browser tab snapshot (pipe "browser" message; shape per CONTRACTS.md).</summary>
internal sealed record PipeBrowserState(
    string AppKey,
    string? Label,
    string? ActiveTab,
    string? ActiveUrl,
    int TabCount,
    IReadOnlyList<PipeBrowserTab> Tabs,
    string? UrlSource);
