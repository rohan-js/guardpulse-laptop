// AgentHostedService: the integrator. Loads config, prepares the state directory and
// device identity, wires all Core components (firebase client, sync engine, ledger,
// activity log, enforcement, unlocks, inventory, pairing) plus the pipe host, watchdog
// and process suspender, and runs all periodic loops:
//   - enforcement of the current foreground app (suspend + lock overlay broadcast),
//     re-evaluated on every 5s boundary tick so time-based decisions apply promptly
//   - activity upload (throttled to 20s) and history ack
//   - heartbeat (30s) + sync/runtime + security/runtime
//   - per-app state upload (60s + on decision change)
//   - inventory upload (start + rescanApps)
//   - commands (rescanApps / resetToday / openSetup / unpair)
//   - pair request acceptance (device registration) and unlock request approvals
//   - PIN verification with retry gating, tamper event push
//
// NOTE: CommandsLoop / DeviceRegistrar / UnlockRequestClient / PinRetryPolicy are NOT
// part of CONTRACTS.md; the equivalent behavior is implemented locally in this file on
// top of the contracted primitives (IFirebaseClient + FirebasePaths + PolicyConstants)
// so this project compiles against the authoritative contract exactly.

using System.Collections.Concurrent;
using System.Text.Json;
using System.Text.Json.Nodes;
using GuardPulse.Agent.Core;
using GuardPulse.Protocol;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace GuardPulse.Agent.Service;

public sealed partial class AgentHostedService(
    ILogger<AgentHostedService> logger,
    IHostApplicationLifetime lifetime) : BackgroundService
{
    private static readonly TimeSpan CommandPollInterval = TimeSpan.FromSeconds(5);
    private static readonly TimeSpan UnlockPollInterval = TimeSpan.FromSeconds(5);
    private static readonly TimeSpan PairPollInterval = TimeSpan.FromSeconds(5);
    // Telemetry cadence = how stale the phone's view of this laptop can get while
    // idle. These bound the laptop->phone direction (push-based on both ends once
    // the write lands, so the interval IS the latency).
    private static readonly TimeSpan ActivityFlushInterval = TimeSpan.FromSeconds(10);
    private static readonly TimeSpan StateUploadInterval = TimeSpan.FromSeconds(10);
    private static readonly TimeSpan DeadManCheckInterval = TimeSpan.FromSeconds(2);
    private static readonly TimeSpan DeadManGrace = TimeSpan.FromSeconds(10);
    private static readonly TimeSpan ActivityRetention = TimeSpan.FromDays(30);
    private static readonly TimeSpan StandardCommandTtl = TimeSpan.FromMinutes(5);
    // Retention window for devices/{id}/unlockRequests (deleted during handling + sweep).
    private static readonly TimeSpan UnlockRequestRetention = TimeSpan.FromDays(7);
    // RTDB retention: tamperEvents 30 days, activity history 7 days (sweep at startup + 24h).
    private static readonly TimeSpan TamperEventRetention = TimeSpan.FromDays(30);
    private static readonly TimeSpan ActivityHistoryRetention = TimeSpan.FromDays(7);
    private static readonly TimeSpan MessageRetention = TimeSpan.FromDays(1);
    // Field caps matching the RTDB rules; oversized values are silently rejected.
    private const int ActivityLabelMax = 160;
    private const int ActivityUrlMax = 2048;
    private const int AppKeyMax = 300;
    private const int BrowserNameMax = 512;
    private const int BrowserTabMax = 300;
    private const int BrowserUrlMax = 2048;

    private static readonly Dictionary<string, string> BypassLabels = new(StringComparer.Ordinal)
    {
        [PolicyConstants.WINDOWS_TASK_MANAGER_PACKAGE] = "Task Manager",
        [PolicyConstants.WINDOWS_COMMAND_LINE_PACKAGE] = "Command Prompt & PowerShell",
        [PolicyConstants.WINDOWS_REGISTRY_EDITOR_PACKAGE] = "Registry Editor",
        [PolicyConstants.WINDOWS_SETTINGS_PACKAGE] = "Windows Settings",
        [PolicyConstants.WINDOWS_INSTALLERS_PACKAGE] = "Installers"
    };

    private readonly ILogger<AgentHostedService> _logger = logger;
    private readonly IHostApplicationLifetime _lifetime = lifetime;

    private readonly object _gate = new(); // guards foreground/overlay state
    private readonly object _enforcementGate = new(); // serializes EvaluateCurrentForeground / ApplyDecision / OnForegroundReceived
    private readonly SemaphoreSlim _controlApplyGate = new(1, 1); // serializes HandleControlAppliedAsync writes/acks
    private readonly SemaphoreSlim _pairPollGate = new(1, 1);
    private readonly SemaphoreSlim _unlockPollGate = new(1, 1);
    private readonly SemaphoreSlim _messagePollGate = new(1, 1);
    private readonly SemaphoreSlim _commandPollGate = new(1, 1);
    private readonly SemaphoreSlim _uninstallPermitGate = new(1, 1);
    private readonly SemaphoreSlim _uninstallAttemptGate = new(1, 1);
    private readonly SemaphoreSlim _sentinelEventGate = new(1, 1);
    private readonly object _labelLock = new();
    private readonly Dictionary<string, string> _labelByAppKey = new(StringComparer.OrdinalIgnoreCase);
    // Guards the SSE-vs-poll dedupe collections (_processedCommands,
    // _handledUnlockRequests, _lastUploadedAppStates): both the stream callbacks and
    // the 5s boundary polls mutate them concurrently.
    private readonly object _dedupeGate = new();
    // Most recently processed command ids, oldest first; trimmed to the newest
    // ProcessedCommandsKeep (ordered trim keeps restart-hydration replays deduped
    // where a Clear() would re-run the evicted commands).
    private readonly List<string> _processedCommands = new();
    private const int ProcessedCommandsMax = 1000;
    private const int ProcessedCommandsKeep = 500;
    private readonly HashSet<string> _handledUnlockRequests = new(StringComparer.Ordinal);
    private const int HandledUnlockRequestsMax = 1000;
    private IDisposable? _messageStream;
    private readonly List<string> _handledMessages = new();
    private const int HandledMessagesMax = 200;
    private const int HandledMessagesKeep = 100;

    private CancellationToken _ct;
    private TimeProvider _time = TimeProvider.System;
    private string _stateDir = StatePaths.Root;
    private string _privateDir = Path.Combine(StatePaths.Root, "private");
    private AgentConfig _config = null!;
    private ISecretStore _secrets = null!;
    private IFirebaseClient _firebase = null!;
    private SyncEngine _syncEngine = null!;
    private UsageLedger _ledger = null!;
    private SessionUsageTracker _sessions = null!;
    private ActivityLog _activity = null!;
    private EnforcementEngine _enforcement = null!;
    private OneVisitUnlocks _unlocks = null!;
    private PairingManager _pairing = null!;
    private AgentPipeHost _pipeHost = null!;
    private ProcessSuspender _suspender = null!;
    private Watchdog _watchdog = null!;
    private PinRetryGate _pinRetry = null!;
    private UninstallGate _uninstallGate = null!;
    private BlockPageServer? _blockPageServer;
    private EtwProcessMonitor _etwMonitor = null!;
    private WfpController _wfp = null!;
    private TpmStateSeal _stateSeal = null!;
    private HashChainAuditLog _auditLog = null!;
    private RecoveryCodeStore _recoveryCodes = null!;
    private IReadOnlyList<string>? _pendingRecoveryPlainCodes;
    private readonly HashSet<string> _knownVpnAdapters = new(StringComparer.OrdinalIgnoreCase);
    private readonly HashSet<string> _lastSiteRuleBlockedDomains = new(StringComparer.OrdinalIgnoreCase);
    private readonly object _siteRulesGate = new();
    private readonly object _contentFilterApplyLock = new();
    private readonly ConcurrentDictionary<string, CancellationTokenSource> _nativeHostDisconnectTimers =
        new(StringComparer.OrdinalIgnoreCase);
    private static readonly TimeSpan NativeHostDisconnectGrace = TimeSpan.FromSeconds(7);
    private bool _lastStrictFocusActive;
    private string _deviceId = "";
    private string _agentAppKey = "";
    private string? _ownerUid;
    private bool _syncStarted;
    private bool _aclApplied;
    private bool _lockdownActive;
    private long _lastAgentSeenMs;
    private long _lastSentinelReregisterMs;
    private string? _adminTamperDayKey;
    private bool _policyCacheAclApplied;
    private readonly ConcurrentDictionary<int, bool> _sessionIsAdmin = new();
    private volatile int _activeSessionId;

    // Multi-user isolation: track foreground app and overlay state per interactive sessionId.
    private readonly ConcurrentDictionary<int, string> _appKeyBySession = new();
    private readonly ConcurrentDictionary<int, string> _overlayBySession = new();

    private string? _currentAppKey;
    private string _currentLabel = "";
    private string _currentOverlay = "none";
    private long _currentStartedAtMs;

    private bool _legacyHostsCleaned;
    private bool _extensionWatchdogArmed;
    private IReadOnlyList<string> _lastTabExactDomains = Array.Empty<string>();
    private IReadOnlyList<string> _lastTabDomains = Array.Empty<string>();
    private IReadOnlyList<string> _lastTabPaths = Array.Empty<string>();
    private int _lastTabBlockPagePort;

    // Diff-gating state for background OS/registry apply so unrelated app toggles
    // never rewrite registry policies unnecessarily.
    private string? _lastAppliedContentHash;
    private ContentFilterApplyResult _lastContentFilterResult = new(false, false, false, false, "not applied yet");
    private long _nextContentFilterRetryAtMs;
    private const long ContentFilterRetryBackoffMs = 15_000L;
    private readonly SemaphoreSlim _securityRuntimeGate = new(1, 1);
    private static readonly string[] SupportedBrowsers = ["chrome", "edge", "brave", "vivaldi", "firefox"];
    private string? _lastAppliedPinHash;
    private bool? _lastAppliedTaskMgrDisabled;
    private bool? _lastAppliedUsbBlocked;
    private int _controlBgDirty;
    private int _controlBgRunning;
    private ControlSnapshotV2? _controlBgSnapshot;
    private readonly object _controlBgGate = new();

    // Fast in-memory blocked-app set for <10ms ETW ProcessStarted enforcement.
    private volatile HashSet<string> _fastBlockedAppKeys = new(StringComparer.OrdinalIgnoreCase);

    private DateTime _lastActivityUploadUtc = DateTime.MinValue;
    private DateTime _lastStateUploadUtc = DateTime.MinValue;

    // Last uploaded per-app state JSON (key -> serialized entry) for diff-based uploads.
    private readonly Dictionary<string, string> _lastUploadedAppStates = new(StringComparer.Ordinal);

    // Live browser tab state from the Session's BrowserWatcher + the per-domain time
    // ledger for today (b64url(domain) -> ms; RTDB keys cannot contain '.').
    private readonly object _browserGate = new();
    private PipeBrowserState? _currentBrowser;
    private readonly Dictionary<string, long> _browserDomains = new(StringComparer.Ordinal);
    private string? _browserDomainDayKey;
    private long _lastDomainAccrualAtMs;
    private long _lastBrowserUploadAtMs;
    private long _lastBrowserStateAtMs;
    private string? _lastUploadedBrowserJson;
    private bool _browserUploadPending;

    // ------------------------------------------------------------------ startup
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _logger.LogInformation("Device service orchestrator starting (pid {Pid}, dir {Dir})",
            Environment.ProcessId, AppContext.BaseDirectory);
        try
        {
            using var linked = CancellationTokenSource.CreateLinkedTokenSource(stoppingToken);
            _ct = linked.Token;

            SetupStateDirectory();

            var config = TryLoadConfig();
            if (config is null)
            {
                _lifetime.StopApplication();
                return;
            }

            _config = config;
            WireComponents();
            SubscribeEvents();

            _auditLog.Append("serviceStart", $"pid={Environment.ProcessId},tpm={_stateSeal.IsTpmBacked}");
            _etwMonitor.Start(_ct);
            // Initialize dynamic WFP BEFORE initial offline content-filter apply so saved
            // policies (including encrypted-DNS blocking) are enforced immediately at boot.
            _wfp.TryInitialize();

            BrowserPolicyManager.Logger = _logger;
            BrowserPolicyManager.RemoveOrphanedExtensionForcelist();
            BrowserPolicyManager.ScrubUserLevelNativeHostHijacks();
            CleanupLegacyHostsBlockOnce();
            // Permanently disable WFP encrypted-DNS blocking — browser-native policies never touch DNS/DoH/QUIC.
            if (_wfp.IsInitialized)
            {
                _ = _wfp.SetEncryptedDnsBlocked(false);
            }
            var configuredChromeExtId = BrowserPolicyManager.TryReadInstalledChromiumExtensionId();
            if (!string.IsNullOrEmpty(configuredChromeExtId))
            {
                BrowserPolicyManager.ApplyExtensionPolicies(
                    chromiumExtensionId: configuredChromeExtId,
                    edgeExtensionId: configuredChromeExtId,
                    firefoxExtensionId: null);
            }
            _extensionWatchdogArmed = BrowserPolicyManager.IsExtensionForceInstallActive();
            if (_extensionWatchdogArmed)
            {
                _logger.LogInformation("Extension-heartbeat watchdog: ARMED (force-installed store extension detected)");
            }
            else
            {
                _logger.LogInformation("Extension-heartbeat watchdog: SAFE STANDBY (no force-installed store extension configured; browsers will not be auto-closed)");
            }

            // Re-apply baseline browser policies from the restored snapshot on startup.
            // Safe to call before listeners attach; a null snapshot (fresh device) is a no-op.
            if (_syncEngine.LastValidSnapshot != null)
            {
                RebuildFastBlockedAppSet(_syncEngine.LastValidSnapshot);
                var startupResult = ApplyContentFilterHosts(_syncEngine.LastValidSnapshot);
                if (startupResult.AllRequiredOk)
                {
                    _lastAppliedContentHash = ComputeContentConfigHash(_syncEngine.LastValidSnapshot);
                }
                // Refresh the offline fail-closed cache from the restored snapshot
                // too: without this the session agent reads the PREVIOUS run's
                // cache during the whole boot window (usage counts move daily).
                WritePolicyCache(_syncEngine.LastValidSnapshot);
            }

            _pipeHost.Start(_ct);
            _watchdog.Start(_ct);
            _lastAgentSeenMs = NowMs(); // boot grace: give the watchdog time to spawn the agent

            // Bootstrap devices/{id}/meta (tvUid claim) before any loop touches the
            // device node — every other write is rules-gated on that claim existing.
            await RunSafeAsync("register", RegisterDeviceAsync);

            _ = RunSafeAsync("sync-start", () => EnsureSyncStartedAsync(_ct));
            _ = RunSafeAsync("inventory-initial", UploadInventoryAsync);
            _ = RunSafeAsync("owner-recover", EnsureOwnerUidAsync);

            // Start unlock/pair streams now that _firebase/_deviceId are wired.
            SubscribeToRealtimeStreams();

            // RTDB retention sweep at startup; the interval loop below repeats it daily.
            _ = RunSafeAsync("rtdb-prune", PruneRtdbNodesAsync);
            _ = RunSafeAsync("hardening-initial", UploadHardeningAsync);

            await Task.WhenAll(
                IntervalLoopAsync("heartbeat", TimeSpan.FromMilliseconds(PolicyConstants.HEARTBEAT_INTERVAL_MS), HeartbeatAsync),
                IntervalLoopAsync("state-upload", StateUploadInterval, () => UploadStatesAsync(false)),
                IntervalLoopAsync("activity-flush", ActivityFlushInterval, () => FlushActivityAsync(false)),
                // 5s ticker for daily-limit/budget/schedule boundaries + 5/10m warnings
                // + pairing/unlock/command fallback polls: schedule transitions and
                // SSE-fallback delivery land within seconds instead of quarter-minutes.
                IntervalLoopAsync("boundary", TimeSpan.FromSeconds(5), BoundaryTickAsync),
                // 10s browser roll-up: accrue active-domain time and refresh state/browser.
                IntervalLoopAsync("browser-rollup", TimeSpan.FromSeconds(10), BrowserRollupTickAsync),
                IntervalLoopAsync("dead-man", DeadManCheckInterval, () => { DeadManCheck(); return Task.CompletedTask; }),
                IntervalLoopAsync("hardening", TimeSpan.FromMinutes(5), UploadHardeningAsync),
                IntervalLoopAsync("rtdb-prune", TimeSpan.FromDays(1), PruneRtdbNodesAsync),
                IntervalLoopAsync("update-check", TimeSpan.FromMinutes(30), CheckForUpdatesAsync));
        }
        catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
        {
            // graceful stop
        }
        catch (Exception ex)
        {
            _logger.LogCritical(ex, "Unhandled orchestrator failure; stopping host");
            _lifetime.StopApplication();
        }
    }

    public override async Task StopAsync(CancellationToken cancellationToken)
    {
        _logger.LogInformation("Device service orchestrator stopping");

        try
        {
            Microsoft.Win32.SystemEvents.PowerModeChanged -= OnPowerModeChanged;
        }
        catch
        {
            // ignore shutdown races
        }

        // 0. Cancel the loops/streams FIRST so no in-flight write races the final
        // offline heartbeat (a completing online:true PATCH could otherwise
        // overwrite the offline marker and keep the phone showing this laptop
        // online for a full staleness window).
        try
        {
            _unlockStream?.Dispose();
            _messageStream?.Dispose();
            _syncEngine?.Dispose();
        }
        catch
        {
            // already disposed
        }

        try
        {
            // Persist debounced state (sessions/activity) before anything else so a
            // normal stop loses nothing; crash-window semantics are unchanged.
            _ledger?.FlushDirty();
            _activity?.Flush();
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "State flush during stop failed");
        }

        try
        {
            _watchdog?.Dispose();
        }
        catch
        {
            // ignore shutdown races
        }

        try
        {
            // Stop the pipe BEFORE resuming: a resumed desktop must not still be
            // covered by the session agent's overlay.
            _pipeHost?.Stop();
        }
        catch
        {
            // ignore shutdown races
        }

        try
        {
            foreach (var kv in _nativeHostDisconnectTimers)
            {
                if (_nativeHostDisconnectTimers.TryRemove(kv.Key, out var cts))
                {
                    cts.Cancel();
                    cts.Dispose();
                }
            }
            _etwMonitor?.Dispose();
            _wfp?.Dispose();
            _blockPageServer?.Dispose();
            _blockPageServer = null;
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Monitor/WFP cleanup during stop failed");
        }

        try
        {
            _suspender?.ResumeAll();
            _suspender?.Dispose();
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "ResumeAll during stop failed");
        }

        try
        {
            // Offline presence: the phone must not show this laptop online for the
            // next staleness window after a graceful shutdown. Bounded to 5s so a
            // hung network cannot eat the whole SCM stop budget.
            if (_firebase is not null && !string.IsNullOrEmpty(_deviceId))
            {
                var offline = new JsonObject { ["online"] = false, ["lastSeen"] = Sv() };
                using var bounded = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
                bounded.CancelAfter(TimeSpan.FromSeconds(5));
                await _firebase.PatchAsync(FirebasePaths.DeviceHeartbeat(_deviceId),
                    offline.ToJsonString(JsonOpts), bounded.Token);
            }
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "Offline heartbeat write during stop failed");
        }

        await base.StopAsync(cancellationToken);
    }

    public override void Dispose()
    {
        _firebase?.Dispose();
        base.Dispose();
        GC.SuppressFinalize(this);
    }

    // ------------------------------------------------------------ wiring / setup
    // SIDs (not localized group names) so the grants work on any Windows language.
    private const string SidUsers = "*S-1-5-32-545";
    private const string SidSystem = "*S-1-5-18";
    private const string SidAdmins = "*S-1-5-32-544";

    /// <summary>
    /// AtomicFile/GUID temp files orphaned by a crash between flush and move
    /// would otherwise accumulate forever (ProgramData showed weeks-old *.tmp
    /// activity logs). Anything older than a day is not part of any in-flight
    /// write from THIS process (we just started) and is deleted.
    /// </summary>
    private void SweepOrphanedTempFiles()
    {
        try
        {
            var cutoff = DateTime.UtcNow - TimeSpan.FromDays(1);
            foreach (var file in Directory.EnumerateFiles(_stateDir, "*.tmp"))
            {
                try
                {
                    if (File.GetLastWriteTimeUtc(file) < cutoff)
                    {
                        File.Delete(file);
                    }
                }
                catch
                {
                    // locked or already gone: leave it for the next sweep
                }
            }
        }
        catch
        {
            // best-effort hygiene
        }
    }

    private void SetupStateDirectory()
    {
        _stateDir = StatePaths.Root;
        _privateDir = Path.Combine(_stateDir, "private");
        Directory.CreateDirectory(_stateDir);
        Directory.CreateDirectory(_privateDir);
        Directory.CreateDirectory(StatePaths.LogsDirectory);
        MigrateSensitiveFilesToPrivateDir();
        SweepOrphanedTempFiles();
        if (_aclApplied)
        {
            return;
        }

        try
        {
            // Users get read/traverse on the directory itself only — the grant does
            // NOT propagate to children, so files created by SYSTEM start locked
            // down. The session agent (running as the child user) reaches exactly
            // the files it is granted explicitly below.
            RunIcacls($"\"{_stateDir}\" /remove:g {SidUsers}", "state-dir-reset");
            RunIcacls($"\"{_stateDir}\" /grant \"{SidUsers}:(RX)\"", "state-dir-users");
            RunIcacls($"\"{Path.Combine(_stateDir, "device.json")}\" /grant \"{SidUsers}:R\"", "device-json-users");

            // Dedicated private/ directory: SYSTEM + Administrators only.
            RunIcacls(
                $"\"{_privateDir}\" /inheritance:r /grant:r \"{SidSystem}:(OI)(CI)(F)\" \"{SidAdmins}:(OI)(CI)(F)\"",
                "private-dir-lock");

            // Sensitive state is SYSTEM/Administrators only: the ledger files must
            // stay child-proof (editing usage/offsets would defeat daily limits).
            // One file per icacls call: the multi-file form fails with error 87.
            var targets = new List<string>
            {
                Path.Combine(_stateDir, "secrets.bin"),
                Path.Combine(_stateDir, "secrets.bin.mirror"),
                Path.Combine(_privateDir, "uninstall-pin.json"),
                Path.Combine(_privateDir, "pin-retry.json"),
                Path.Combine(_privateDir, "audit.jsonl"),
                Path.Combine(_privateDir, "state-seal.key"),
                Path.Combine(_privateDir, "unlocks.json"),
                Path.Combine(_privateDir, "session-usage.json"),
                Path.Combine(_privateDir, "activity-log.json"),
                Path.Combine(_privateDir, "enforcement-state.json")
            };
            foreach (var pattern in new[] { "usage-*.json", "offsets-*.json", "blocks-*.json" })
            {
                targets.AddRange(Directory.EnumerateFiles(_stateDir, pattern));
            }

            foreach (var target in targets.Where(File.Exists).Distinct(StringComparer.OrdinalIgnoreCase))
            {
                RunIcacls($"\"{target}\" /inheritance:r /grant:r \"{SidSystem}:(F)\" \"{SidAdmins}:(F)\"", "state-files-lock");
            }

            RunIcacls(
                $"\"{StatePaths.LogsDirectory}\" /inheritance:r /grant:r \"{SidSystem}:(OI)(CI)(F)\" \"{SidAdmins}:(OI)(CI)(F)\"",
                "logs-lock");

            _aclApplied = true;
            _logger.LogInformation("State directory ready at {Dir} (Users: directory read only; private/ locked)", _stateDir);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Could not apply state ACLs in {Dir}", _stateDir);
        }
    }

    private void MigrateSensitiveFilesToPrivateDir()
    {
        string[] names =
        [
            "uninstall-pin.json",
            "pin-retry.json",
            "audit.jsonl",
            "state-seal.key",
            "unlocks.json",
            "session-usage.json",
            "activity-log.json",
            "enforcement-state.json"
        ];
        foreach (var name in names)
        {
            try
            {
                var src = Path.Combine(_stateDir, name);
                var dst = Path.Combine(_privateDir, name);
                if (File.Exists(src) && !File.Exists(dst))
                {
                    File.Move(src, dst);
                }
            }
            catch
            {
                // best-effort one-time migration
            }
        }
    }

    /// <summary>icacls keeps the agent free of the legacy AccessControl package, whose facade assemblies break LibraryImport compilation on net8.0.</summary>
    private void RunIcacls(string arguments, string step)
    {
        try
        {
            var psi = new System.Diagnostics.ProcessStartInfo
            {
                // Absolute path: bare-name resolution from a session-0 service is unreliable.
                FileName = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.Windows), "System32", "icacls.exe"),
                Arguments = arguments,
                CreateNoWindow = true,
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true
            };
            using var icacls = System.Diagnostics.Process.Start(psi);
            if (icacls is null)
            {
                _logger.LogWarning("icacls step {Step}: process did not start", step);
                return;
            }

            var stdout = icacls.StandardOutput.ReadToEnd();
            var stderr = icacls.StandardError.ReadToEnd();
            if (!icacls.WaitForExit(10_000))
            {
                _logger.LogWarning("icacls step {Step}: timed out", step);
            }

            if (icacls.ExitCode != 0)
            {
                _logger.LogWarning("icacls step {Step} exited {Code} out='{Stdout}' err='{Stderr}'",
                    step, icacls.ExitCode, stdout, stderr);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "icacls step {Step} failed to launch", step);
        }
    }

    private AgentConfig? TryLoadConfig()
    {
        var path = Path.Combine(AppContext.BaseDirectory, "agent-config.json");
        try
        {
            var config = AgentConfigLoader.Load(path);
            if (IsMissingOrPlaceholder(config.ApiKey) || IsMissingOrPlaceholder(config.ProjectId)
                || IsMissingOrPlaceholder(config.DatabaseUrl))
            {
                _logger.LogCritical(
                    "agent-config.json at {Path} is missing required values (apiKey/projectId/databaseUrl) or still contains placeholders. Place a valid config next to the service exe. Service will stop.",
                    path);
                return null;
            }

            return config;
        }
        catch (Exception ex)
        {
            _logger.LogCritical(ex,
                "Could not load agent-config.json at {Path}. Place a valid config next to the service exe. Service will stop.",
                path);
            return null;
        }
    }

    private static bool IsMissingOrPlaceholder(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return true;
        }

        return value.Contains("PLACEHOLDER", StringComparison.OrdinalIgnoreCase)
               || value.Contains("__", StringComparison.Ordinal)
               || value.StartsWith("your-", StringComparison.OrdinalIgnoreCase);
    }

    private void WireComponents()
    {
        _time = TimeProvider.System;
        _secrets = new DpapiSecretStore("secrets.bin", msg => _logger.LogWarning("Secret store: {Msg}", msg));
        _pairing = new PairingManager(_secrets);
        WriteDeviceJson();
        // Restore the persisted owner BEFORE any agent can hello: IsPaired must be
        // correct at boot, or the tray shows a fake "pairing needed" for the whole
        // Firebase registration window (the post-reboot complaint). The live meta
        // read in RegisterDeviceAsync still corrects a genuinely stale value.
        _ownerUid = _secrets.Get(OwnerSecretKey);
        if (!string.IsNullOrEmpty(_ownerUid))
        {
            _logger.LogInformation("Owner uid restored from secret store; paired state known before registration");
        }

        _firebase = new RtdbFirebaseClient(_config, _secrets);
        _syncEngine = new SyncEngine(_firebase, _secrets, _deviceId, _time);
        _ledger = new UsageLedger(_stateDir, _time);
        _sessions = new SessionUsageTracker(Path.Combine(_privateDir, "session-usage.json"), _time);
        _activity = new ActivityLog(_privateDir, _time);
        _enforcement = new EnforcementEngine(_time);
        _unlocks = new OneVisitUnlocks(_privateDir, _time);
        _pipeHost = new AgentPipeHost(_logger);
        _suspender = new ProcessSuspender(_logger);

        var agentExePath = Path.Combine(AppContext.BaseDirectory, "GuardPulse.Agent.Session.exe");
        _watchdog = new Watchdog(_logger, agentExePath);
        // Only agents the watchdog knows about may talk on the pipe; a spoofed client
        // must not be able to keep ConnectedAgents > 0 and defeat the dead-man lockdown.
        _pipeHost.SetKnownAgentPids(() => _watchdog.KnownAgentPids());
        // End Task on the session agent surfaces here as an instant pipe drop: kick the
        // watchdog for an immediate revival scan instead of idling until its next tick.
        _pipeHost.AgentDisconnected += () => _watchdog.KickNow();
        try
        {
            _agentAppKey = InventoryScanner.AppKeyForProcess(agentExePath);
        }
        catch
        {
            _agentAppKey = agentExePath.ToLowerInvariant();
        }

        _pinRetry = new PinRetryGate(_time, Path.Combine(_privateDir, "pin-retry.json"));
        _uninstallGate = new UninstallGate(_privateDir, _time);
        _stateSeal = new TpmStateSeal(_privateDir, diagnostics: msg => _logger.LogDebug("TpmStateSeal: {Msg}", msg));
        var auditKeyHex = _secrets.Get("audit.hmac.key");
        byte[] auditKey;
        if (string.IsNullOrWhiteSpace(auditKeyHex))
        {
            auditKey = System.Security.Cryptography.RandomNumberGenerator.GetBytes(32);
            _secrets.Set("audit.hmac.key", Convert.ToHexString(auditKey).ToLowerInvariant());
        }
        else
        {
            auditKey = Convert.FromHexString(auditKeyHex);
        }

        _auditLog = new HashChainAuditLog(Path.Combine(_privateDir, "audit.jsonl"), auditKey, _time);
        _etwMonitor = new EtwProcessMonitor(_logger);
        _wfp = new WfpController(_logger);
        _recoveryCodes = new RecoveryCodeStore(_secrets);
        TrimWorkingSet(); // release JIT/startup pages; the loops allocate little
        _logger.LogInformation("Components wired for device {DeviceId}", _deviceId);
    }

    /// <summary>Long-running system service hygiene: keep the resident footprint small.</summary>
    private static void TrimWorkingSet()
    {
        try
        {
            _ = SetProcessWorkingSetSize(System.Diagnostics.Process.GetCurrentProcess().Handle, unchecked((nuint)(-1)), unchecked((nuint)(-1)));
        }
        catch (Exception)
        {
            // non-fatal: trimming is best effort
        }
    }

    [System.Runtime.InteropServices.DllImport("kernel32.dll", SetLastError = true)]
    private static extern bool SetProcessWorkingSetSize(nint process, nuint min, nuint max);

    private void WriteDeviceJson()
    {
        var (deviceId, secret, code) = _pairing.GetOrCreate();
        _deviceId = deviceId;
        // device.json is granted to Users (the child account can read it), so it must
        // NEVER hold the pairing secret — only the stable deviceId and the short-lived
        // 6-digit manual code. The QR secret reaches the setup window over the pipe
        // ("deviceInfo" request) straight from the secret store.
        var json = JsonSerializer.Serialize(new DeviceIdentityJson(deviceId, code), ServiceJsonContext.Relaxed.DeviceIdentityJson);
        var path = Path.Combine(_stateDir, "device.json");
        var created = !File.Exists(path);
        File.WriteAllText(path, json);
        if (created)
        {
            // Fresh-install ordering: SetupStateDirectory's device.json icacls grant
            // runs before the file exists; re-grant right after we just created it.
            RunIcacls($"\"{path}\" /grant \"{SidUsers}:R\"", "device-json-users");
        }

        _lastPairingSecret = secret;
        _lastPairingCode = code;
    }

    // Pairing secret/code as of the last device.json write. Rotation is lazy
    // (inside PairingManager.Current, on 10-min TTL expiry) and does NOT touch
    // device.json by itself - this tracking lets the boundary tick notice a
    // rotation and refresh the file, keeping the tray QR in sync.
    private string? _lastPairingSecret;
    private string? _lastPairingCode;

    private void RefreshPairingArtifactsIfNeeded()
    {
        try
        {
            var cur = _pairing.Current; // lazily rotates stale credentials
            if (cur.Secret != _lastPairingSecret || cur.ManualCode != _lastPairingCode)
            {
                WriteDeviceJson();
                _logger.LogInformation("Pairing credentials rotated; device.json refreshed for the tray QR");
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Pairing artifact refresh failed");
        }
    }

    private void SubscribeEvents()
    {
        _syncEngine.ControlApplied += snapshot => _ = HandleControlAppliedAsync(snapshot);
        _syncEngine.ControlRejected += reason => _logger.LogWarning("Control revision rejected: {Reason}", reason);
        _syncEngine.CommandReceived += raw => _ = RunSafeAsync("commands-stream", () => HandleCommandsStreamAsync(raw));
        _syncEngine.PairRequestReceived += raw => _ = HandlePairStreamAsync(raw);
        // The SSE client reconnects on its own; surface the errors so stream outages
        // are diagnosable from the service log instead of being swallowed.
        _syncEngine.StreamError += (path, error) =>
            _logger.LogWarning(error, "Sync stream {Path} error (client will reconnect)", path);

        // <10ms local enforcement: react immediately to ETW kernel ProcessStart events
        // using the in-memory blocked-app set (zero Process.GetProcesses() scans).
        _etwMonitor.ProcessStarted += (pid, _, sessionId, imageName) =>
            OnEtwProcessStarted(pid, sessionId, imageName);

        _pipeHost.NativeHostConnected += browser => RunSafe("nativehost-connected", () => OnNativeHostConnected(browser));
        _pipeHost.NativeHostDisconnected += browser => RunSafe("nativehost-disconnected", () => OnNativeHostDisconnected(browser));
        _pipeHost.NativeHostPolicyAcked += (browser, revision) => RunSafe("nativehost-ack", () => OnNativeHostPolicyAcked(browser, revision));
        _pipeHost.CurrentPolicyRevisionRequest += () => _syncEngine.LastValidSnapshot?.RevisionId;
        _pipeHost.ExtensionPolicyRequest += BuildExtensionPolicyPayload;
        _pipeHost.UsageBatchReceived += (browser, entries) => RunSafe("nativehost-usage", () => OnNativeHostUsageBatch(browser, entries));

        _pipeHost.ForegroundReceived += (appKey, exePath, windowTitle, engaged) =>
            RunSafe("foreground", () => OnForegroundReceived(appKey, exePath, windowTitle, engaged));
        _pipeHost.TabClosedReceived += url =>
        {
            try
            {
                File.AppendAllText(Path.Combine(_stateDir, "block-actions.log"),
                    $"{DateTimeOffset.UtcNow:yyyy-MM-dd HH:mm:ss} tab closed url={url}\r\n");
            }
            catch
            {
                // diagnostics only
            }
        };
        _pipeHost.BrowserReceived += snapshot =>
            _ = RunSafeAsync("browser", () => OnBrowserReceivedAsync(snapshot));
        _pipeHost.PinReceived += digits => RunSafe("pin", () => OnPinReceived(digits));
        _pipeHost.RecoveryCodeReceived += code => RunSafe("recovery-code", () => OnRecoveryCodeReceived(code));
        _pipeHost.FocusOverrideReceived += phrase => RunSafe("focus-override", () => OnFocusOverrideReceived(phrase));
        _pipeHost.AskParentReceived += (appKey, note) =>
            _ = RunSafeAsync("ask-parent", () => CreateUnlockRequestAsync(appKey, note));
        _pipeHost.SetupClosedReceived += () => _logger.LogInformation("Session agent setup window closed");
        _pipeHost.HelloReceived += (session, pid) =>
        {
            _activeSessionId = session;
            _logger.LogDebug("Agent hello session={Session} pid={Pid}", session, pid);
            RunSafe("hello-reevaluate", () =>
            {
                lock (_enforcementGate)
                {
                    EvaluateCurrentForeground();
                    var sessionAppKey = _appKeyBySession.TryGetValue(session, out var sak) ? sak : (_currentAppKey ?? "");
                    var (helloLocked, helloReason) = DecideFor(sessionAppKey, session);
                    if (!helloLocked)
                    {
                        // Selective resume: ResumeAll here would release suspensions for
                        // OTHER still-locked apps until the next boundary tick.
                        if (!string.IsNullOrEmpty(sessionAppKey))
                        {
                            _suspender.ResumeProcessesForApp(sessionAppKey);
                        }

                        _pipeHost.BroadcastUnlock(session);
                    }
                    else if (!string.IsNullOrEmpty(sessionAppKey))
                    {
                        _pipeHost.BroadcastLock(sessionAppKey, LabelFor(sessionAppKey), helloReason, session);
                    }
                }
            });
            // The first hello can race owner-uid recovery (both start at service boot);
            // if the uid is still unknown, retry in the background - its success path
            // re-broadcasts, so the tray reflects reality without a pipe reconnect.
            _ = RunSafeAsync("owner-recover-hello", EnsureOwnerUidAsync);
            _pipeHost.BroadcastPairedState(IsPaired);
            var snap = _syncEngine.LastValidSnapshot;
            var strictActive = snap != null && _enforcement.IsStrictFocusActive(snap, _syncEngine.ServerNowMs());
            _pipeHost.BroadcastFocusState(strictActive, snap?.StrictFocus?.Until ?? 0, snap?.StrictFocus?.ChallengeRequired ?? true);
        };
        _pipeHost.AdminStateReceived += (session, isAdmin) => RunSafe("admin-state", () => OnAdminStateReceived(session, isAdmin));
        // Setup window pairing credentials: served from the secret store (PairingManager),
        // NOT device.json — device.json is child-readable and must not carry the secret.
        _pipeHost.TabRulesRequest += () =>
        {
            try
            {
                var path = Path.Combine(_stateDir, "block-rules.json");
                return File.Exists(path) ? File.ReadAllText(path) : null;
            }
            catch
            {
                return null;
            }
        };
        _pipeHost.DeviceInfoRequest += req =>
        {
            try
            {
                var (deviceId, secret, code) = _pairing.GetOrCreate();
                var plainCodes = Interlocked.Exchange(ref _pendingRecoveryPlainCodes, null);
                var reply = new DeviceInfoReply("deviceInfo", req, deviceId, secret, code, plainCodes);
                return JsonSerializer.Serialize(reply, ServiceJsonContext.Relaxed.DeviceInfoReply);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "deviceInfo request failed");
                return null;
            }
        };


        _watchdog.TamperDetected += (type, message) => _ = RunSafeAsync("tamper-push", () => PushTamperEventAsync(type, message));
        _ledger.ClockTampered += jumpMs => _ = RunSafeAsync("clock-tamper-push", () =>
            PushTamperEventAsync("clockTampered",
                $"System clock jumped backwards by {jumpMs / 1000}s while usage was being tracked; usage preserved via monotonic clock."));
        Microsoft.Win32.SystemEvents.PowerModeChanged += OnPowerModeChanged;
    }

    private void OnPowerModeChanged(object sender, Microsoft.Win32.PowerModeChangedEventArgs e)
    {
        if (e.Mode == Microsoft.Win32.PowerModes.Suspend)
        {
            RunSafe("power-suspend", () =>
            {
                var now = NowMs();
                _ledger?.OnSystemSuspend(now);
                _sessions?.OnSystemSuspend(now);
            });
        }
        else if (e.Mode == Microsoft.Win32.PowerModes.Resume)
        {
            RunSafe("power-resume", () =>
            {
                var now = NowMs();
                _ledger?.OnSystemResume(now);
                _sessions?.OnSystemResume(now);
            });
        }
    }


    // ----------------------------------------------------------------- control
    private async Task HandleControlAppliedAsync(ControlSnapshotV2 snapshot)
    {
        try
        {
            await _controlApplyGate.WaitAsync(_ct);
        }
        catch (OperationCanceledException) when (_ct.IsCancellationRequested)
        {
            return;
        }

        try
        {
            _logger.LogInformation("Applying control revision {RevisionId}", snapshot.RevisionId);

            // RAM-FIRST ENFORCEMENT: rebuild the in-memory blocked set, evaluate foreground,
            // broadcast focus/lock state, and ack BEFORE any heavy disk/registry/hosts I/O.
            RebuildFastBlockedAppSet(snapshot);
            EvaluateCurrentForeground();
            var strictActive = _enforcement.IsStrictFocusActive(snapshot, _syncEngine.ServerNowMs());
            _lastStrictFocusActive = strictActive;
            _pipeHost.BroadcastFocusState(strictActive, snapshot.StrictFocus?.Until ?? 0, snapshot.StrictFocus?.ChallengeRequired ?? true);

            // Ack after in-memory enforcement — and ONE round-trip for everything the
            // phone needs to see it: the ack, the per-app state diff and the
            // latency telemetry ride a single multi-path PATCH.
            try
            {
                var (extras, pendingStates) = BuildApplyExtras(snapshot);
                await _syncEngine.NotifyEnforcementAppliedAsync(snapshot.RevisionId, extras);
                CommitStateDiff(pendingStates);

                TryWriteText(Path.Combine(_privateDir, "enforcement-state.json"),
                    new JsonObject { ["revisionId"] = snapshot.RevisionId, ["appliedAtMs"] = NowMs() }.ToJsonString(JsonOpts));

                LogPipelineLatency(snapshot);
            }
            catch (Exception ackEx)
            {
                _logger.LogWarning(ackEx, "Failed to acknowledge revision {RevisionId}", snapshot.RevisionId);
                try
                {
                    await _syncEngine.NotifyEnforcementFailedAsync(snapshot.RevisionId, ackEx.Message);
                }
                catch (Exception failEx)
                {
                    _logger.LogWarning(failEx, "Failed to report enforcement failure for {RevisionId}", snapshot.RevisionId);
                }

                // The batched write failed: still push the state diff on its own
                // so the parent's chips update even without the ack.
                try
                {
                    await UploadStatesAsync(true);
                }
                catch (Exception upEx)
                {
                    _logger.LogWarning(upEx, "State upload after apply failed for {RevisionId}", snapshot.RevisionId);
                }
            }

            // Offload heavy disk/registry/hosts/GP updates to a background dirty-diff task.
            ScheduleBackgroundControlApply(snapshot);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to apply control revision {RevisionId}", snapshot.RevisionId);
            try
            {
                await _syncEngine.NotifyEnforcementFailedAsync(snapshot.RevisionId, ex.Message);
            }
            catch (Exception ackEx)
            {
                _logger.LogWarning(ackEx, "Failed to report enforcement failure for {RevisionId}", snapshot.RevisionId);
            }
        }
        finally
        {
            _controlApplyGate.Release();
        }
    }

    /// <summary>Logs the measured phone→laptop pipeline latency for the applied revision
    /// (server-corrected now − the phone's server-stamped requestedAt).</summary>
    private void LogPipelineLatency(ControlSnapshotV2 snapshot)
    {
        try
        {
            var latency = _syncEngine.PipelineLatencyMs;
            if (latency is not null)
            {
                _logger.LogInformation(
                    "Control revision {RevisionId} applied in {LatencyMs} ms (phone→laptop)",
                    snapshot.RevisionId, latency);
            }
        }
        catch
        {
            // diagnostics only
        }
    }

    /// <summary>
    /// Writes the fail-closed policy cache the session agent consults while the pipe is
    /// dead: the resolved blocked-app set (manual blocks, default-locked bypass rows and
    /// apps already over their daily limit) plus the Safe Mode flag. Never contains the
    /// PIN; a null snapshot (unpaired) writes an empty, nothing-blocked cache.
    /// </summary>
    private void WritePolicyCache(ControlSnapshotV2? snapshot)
    {
        try
        {
            var blocked = new JsonArray();
            var dailyBlocked = new JsonArray();
            var sessionBlocked = new JsonArray();
            var allowlistApps = new JsonArray();
            var safeMode = false;
            var allowlistEnabled = false;
            var scheduleEnabled = false;
            var scheduleStart = 0;
            var scheduleEnd = 0;
            var deviceLocked = false;

            if (snapshot is not null)
            {
                safeMode = _enforcement.SafeModeActive(snapshot, _syncEngine.ServerNowMs());
                var apps = snapshot.EffectiveApps();
                foreach (var (appKey, rule) in apps)
                {
                    if (rule.ManualBlocked)
                    {
                        blocked.Add((JsonNode?)JsonValue.Create(appKey));
                    }
                    else if (rule.DailyLimitMinutes is int minutes
                        && _ledger.EffectiveUsageMsToday(appKey) >= (long)minutes * 60_000L)
                    {
                        dailyBlocked.Add((JsonNode?)JsonValue.Create(appKey));
                    }
                    else if (rule.SessionLimitMinutes is int sessionMinutes
                        && _sessions.EffectiveSessionMs(appKey, NowMs()) >= (long)sessionMinutes * 60_000L)
                    {
                        sessionBlocked.Add((JsonNode?)JsonValue.Create(appKey));
                    }
                }

                // Offline fail-closed state: the session agent must be able to keep
                // enforcing allowlist / schedule / whole-device (budget/schedule wall)
                // while the pipe is dead.
                if (snapshot.Allowlist is { Enabled: true })
                {
                    allowlistEnabled = true;
                    foreach (var (appKey, rule) in apps)
                    {
                        if (!rule.ManualBlocked)
                        {
                            allowlistApps.Add((JsonNode?)JsonValue.Create(appKey));
                        }
                    }
                }

                if (snapshot.Schedule is { Enabled: true })
                {
                    scheduleEnabled = true;
                    scheduleStart = snapshot.Schedule.StartMinute;
                    scheduleEnd = snapshot.Schedule.EndMinute;
                    if (_enforcement.OutsideAllowedHours(snapshot))
                    {
                        deviceLocked = true;
                    }
                }

                if (snapshot.Budget is { DailyLimitMinutes: > 0 }
                    && _enforcement.BudgetExceeded(snapshot, _ledger))
                {
                    deviceLocked = true;
                }

                // Bypass tools without any rule row are default-locked.
                foreach (var bypass in PolicyConstants.WindowsBypassPackages)
                {
                    if (!apps.ContainsKey(bypass))
                    {
                        blocked.Add((JsonNode?)JsonValue.Create(bypass));
                    }
                }
            }

            var safeModeUntilMs = snapshot?.SafeMode?.Until ?? 0L;
            var contentFilterEnabled = snapshot?.ContentFilter is { } cf && (cf.Social || cf.Gambling || cf.Adult || cf.Gaming);
            var customSitesCount = (snapshot?.CustomBlockedDomains?.Domains?.Count ?? 0) + (snapshot?.SiteRules?.Count ?? 0);
            var weeklyWindowsJson = new JsonArray();
            if (snapshot?.Schedule?.WeeklyWindows is { Count: > 0 } ww)
            {
                foreach (var (day, windows) in ww)
                {
                    foreach (var w in windows)
                    {
                        weeklyWindowsJson.Add((JsonNode)new JsonObject
                        {
                            ["day"] = day,
                            ["startMinute"] = w.StartMinute,
                            ["endMinute"] = w.EndMinute,
                        });
                    }
                }
            }

            var payload = new JsonObject
            {
                ["writtenAtMs"] = NowMs(),
                ["safeMode"] = safeMode,
                ["safeModeUntilMs"] = safeModeUntilMs,
                ["contentFilterEnabled"] = contentFilterEnabled,
                ["customSitesCount"] = customSitesCount,
                ["exemptAdmins"] = snapshot?.ExemptAdmins?.Enabled == true,
                ["blockedApps"] = blocked,
                ["dailyBlockedApps"] = dailyBlocked,
                ["sessionBlockedApps"] = sessionBlocked,
                ["allowlistEnabled"] = allowlistEnabled,
                ["allowlistApps"] = allowlistApps,
                ["schedule"] = new JsonObject
                {
                    ["enabled"] = scheduleEnabled,
                    ["startMinute"] = scheduleStart,
                    ["endMinute"] = scheduleEnd,
                    ["weeklyWindows"] = weeklyWindowsJson,
                },
                ["deviceLocked"] = deviceLocked
            };
            AtomicFile.WriteAllText(Path.Combine(_stateDir, "policy-cache.json"), payload.ToJsonString(JsonOpts));

            // The cache must stay readable by the session agent even where ProgramData
            // inheritance is stricter than default; grant once per service run.
            if (!_policyCacheAclApplied)
            {
                RunIcacls($"\"{Path.Combine(_stateDir, "policy-cache.json")}\" /grant \"{SidUsers}:R\"", "policy-cache-users");
                _policyCacheAclApplied = true;
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Policy cache write failed");
        }
    }

    private sealed record ContentFilterApplyResult(
        bool HostsOk,
        bool ChromiumPolicyOk,
        bool FirefoxPolicyOk,
        bool WfpOk,
        string? ErrorSummary)
    {
        public bool AllRequiredOk => HostsOk && ChromiumPolicyOk && FirefoxPolicyOk && WfpOk;
    }

    /// <summary>
    /// One-time cleanup removing any legacy <c># BEGIN GUARDPULSE CONTENT FILTER</c> block
    /// left in the Windows hosts file by v0.5.x builds. Never writes websites to hosts.
    /// </summary>
    private void CleanupLegacyHostsBlockOnce()
    {
        if (_legacyHostsCleaned)
        {
            return;
        }

        _legacyHostsCleaned = true;
        try
        {
            var hostsPath = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.System),
                "drivers", "etc", "hosts");
            if (!File.Exists(hostsPath))
            {
                return;
            }

            var current = File.ReadAllText(hostsPath);
            var cleaned = HostsFileRewriter.ApplyBlock(current, null);
            if (!string.Equals(cleaned, current, StringComparison.Ordinal))
            {
                AtomicFile.WriteAllText(hostsPath, cleaned);
                _ = FlushDnsAsync();
                _logger.LogInformation("Removed legacy GuardPulse content-filter block from Windows hosts file");
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "One-time legacy hosts file cleanup failed");
        }
    }

    private static bool IsWebsiteFilteringActive(ControlSnapshotV2? snapshot)
    {
        if (snapshot is null) return false;
        if (snapshot.ContentFilter is { } cf && (cf.Social || cf.Gambling || cf.Adult || cf.Gaming))
        {
            return true;
        }
        if (snapshot.CustomBlockedDomains?.Domains is { Count: > 0 })
        {
            return true;
        }
        if (snapshot.SiteRules is { Count: > 0 })
        {
            return true;
        }
        return snapshot.GuardFlags?.WebsiteAllowlistOnly == true
            || snapshot.GuardFlags?.SafeSearch == true;
    }

    /// <summary>
    /// Applies permanent OS baseline browser policies (Chromium URLBlocklist/URLAllowlist +
    /// Firefox WebsiteFilter\Block &amp; Exceptions numbered REG_SZ subkeys + anti-escape lockdown),
    /// scrubs rogue user-level NativeMessagingHosts hijacks, keeps hosts/WFP DNS untouched,
    /// and broadcasts canonical rules + extensionConnected state to Session/NativeHost.
    /// </summary>
    private ContentFilterApplyResult ApplyContentFilterHosts(ControlSnapshotV2 snapshot)
    {
        lock (_contentFilterApplyLock)
        {
            var hostsOk = true;
            var chromiumPolicyOk = true;
            var firefoxPolicyOk = true;
            var wfpOk = true;
            var errors = new List<string>();

            CleanupLegacyHostsBlockOnce();
            BrowserPolicyManager.ScrubUserLevelNativeHostHijacks();

            var blocklistDir = Path.Combine(AppContext.BaseDirectory, "content-blocklists");
            var filter = snapshot.ContentFilter;
            var categories = new Dictionary<string, IEnumerable<string>>();
            if (filter is { Social: true }) categories["social"] = HostsFileRewriter.LoadDomains(blocklistDir, "social");
            if (filter is { Gambling: true }) categories["gambling"] = HostsFileRewriter.LoadDomains(blocklistDir, "gambling");
            if (filter is { Adult: true }) categories["adult"] = HostsFileRewriter.LoadDomains(blocklistDir, "adult");
            if (filter is { Gaming: true }) categories["gaming"] = HostsFileRewriter.LoadDomains(blocklistDir, "gaming");

            var customUrls = snapshot.CustomBlockedDomains?.Domains ?? Array.Empty<string>();
            var siteEval = EvaluateSiteRuleLists(snapshot);
            lock (_siteRulesGate)
            {
                _lastSiteRuleBlockedDomains.Clear();
                foreach (var d in siteEval.AllBlockedRaw) _lastSiteRuleBlockedDomains.Add(d);
            }

            var policyEntries = new List<BrowserPolicyManager.BrowserSiteRulePattern>();
            var seenPolicyKeys = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (var raw in customUrls)
            {
                if (string.IsNullOrWhiteSpace(raw)) continue;
                var key = $"{raw.Trim()}|exact";
                if (seenPolicyKeys.Add(key))
                {
                    policyEntries.Add(new BrowserPolicyManager.BrowserSiteRulePattern(raw, ExactHost: true));
                }
            }
            foreach (var entry in siteEval.BlockedPatterns)
            {
                var key = $"{entry.Raw.Trim()}|{(entry.ExactHost ? "exact" : "whole")}";
                if (seenPolicyKeys.Add(key))
                {
                    policyEntries.Add(entry);
                }
            }

            var exactHostsForTabRules = customUrls
                .Concat(siteEval.ExactBlockedRaw)
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();
            var wholeSiteForTabRules = siteEval.WholeSiteBlockedRaw;

            var includeSafeSearch = snapshot.GuardFlags?.SafeSearch == true;
            var websiteAllowlistOnly = snapshot.GuardFlags?.WebsiteAllowlistOnly == true;
            var blockOtherExtensions = snapshot.GuardFlags?.BlockOtherExtensions == true;

            try
            {
                if (!BrowserPolicyManager.ApplySafeSearchPolicies(includeSafeSearch))
                {
                    chromiumPolicyOk = false;
                    errors.Add("safesearch policy failed");
                }
            }
            catch (Exception ex)
            {
                chromiumPolicyOk = false;
                errors.Add($"safesearch: {ex.Message}");
                _logger.LogWarning(ex, "SafeSearch policy apply failed");
            }

            var curatedCategories = categories.Values.SelectMany(v => v).ToList();
            var (tabExactDomains, tabDomains, tabPaths) =
                BrowserPolicyManager.BuildTabRules(exactHostsForTabRules, wholeSiteForTabRules, curatedCategories);

            try
            {
                _blockPageServer ??= new BlockPageServer(logger: _logger);
                _blockPageServer.UpdateRuleChecker(url => MatchesTabRules(url, tabExactDomains, tabDomains, tabPaths));
                if (!_blockPageServer.IsRunning)
                {
                    _blockPageServer.TryStart();
                }
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "BlockPageServer update failed");
            }

            // Hosts file writing removed in v0.6.0 (pure browser-native enforcement).
            // One-time legacy cleanup is handled by CleanupLegacyHostsBlockOnce().

            // Permanent OS baseline browser policies: NEVER cleared when NativeHost connects.
            try
            {
                var installedChromeExtId = BrowserPolicyManager.TryReadInstalledChromiumExtensionId();
                var policyResult = BrowserPolicyManager.ApplyUrlBlocklistDetailed(
                    policyEntries,
                    new BrowserPolicyManager.BrowserPolicyOptions(
                        FilteringActive: categories.Count > 0
                            || policyEntries.Count > 0
                            || includeSafeSearch
                            || websiteAllowlistOnly
                            || siteEval.AllowedDomains.Count > 0,
                        WebsiteAllowlistOnly: websiteAllowlistOnly,
                        AllowUrls: siteEval.AllowedDomains,
                        BlockOtherExtensions: blockOtherExtensions,
                        ChromiumExtensionId: installedChromeExtId,
                        EdgeExtensionId: installedChromeExtId));
                chromiumPolicyOk &= policyResult.ChromiumOk;
                firefoxPolicyOk &= policyResult.FirefoxOk;
                if (!string.IsNullOrEmpty(policyResult.ErrorSummary))
                {
                    errors.Add(policyResult.ErrorSummary);
                }
            }
            catch (Exception ex)
            {
                chromiumPolicyOk = false;
                firefoxPolicyOk = false;
                errors.Add($"browser-policy: {ex.Message}");
                _logger.LogWarning(ex, "Browser policy apply failed");
            }

            // WFP encrypted-DNS blocking is permanently disabled in v0.6.0 (never touch DNS/DoH/QUIC).
            try
            {
                if (_wfp.IsInitialized)
                {
                    _ = _wfp.SetEncryptedDnsBlocked(false);
                }
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "WFP encrypted DNS clear failed");
            }

            // Real-time layer: push per-tab rules + extensionConnected state to the session agent
            // (so UIA tab-close automatically pauses while the MV3 extension is connected)
            // AND canonical policy payload to every connected MV3 NativeHost client.
            try
            {
                var blockPagePort = _blockPageServer?.IsRunning == true ? _blockPageServer.Port : 0;
                var extensionConnected = _pipeHost.HasAnyConnectedNativeHost;
                _lastTabExactDomains = tabExactDomains;
                _lastTabDomains = tabDomains;
                _lastTabPaths = tabPaths;
                _lastTabBlockPagePort = blockPagePort;
                _pipeHost.BroadcastTabRules(tabExactDomains, tabDomains, tabPaths, blockPagePort, extensionConnected);
                var extPayload = BuildExtensionPolicyPayload();
                if (extPayload is not null)
                {
                    _pipeHost.BroadcastPolicyToNativeHosts(extPayload);
                }
                TryWriteText(Path.Combine(_stateDir, "block-rules.json"),
                    JsonSerializer.Serialize(
                        new BlockRulesFile(tabExactDomains, tabDomains, tabPaths, blockPagePort, extensionConnected),
                        ServiceJsonContext.Relaxed.BlockRulesFile));
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "Tab rule / NativeHost broadcast failed");
            }

            var result = new ContentFilterApplyResult(
                HostsOk: hostsOk,
                ChromiumPolicyOk: chromiumPolicyOk,
                FirefoxPolicyOk: firefoxPolicyOk,
                WfpOk: wfpOk,
                ErrorSummary: errors.Count > 0 ? string.Join("; ", errors) : null);

            _lastContentFilterResult = result;
            if (!result.AllRequiredOk)
            {
                _nextContentFilterRetryAtMs = Environment.TickCount64 + ContentFilterRetryBackoffMs;
                _logger.LogWarning("Content filter apply incomplete ({Summary}); will retry in {Sec}s",
                    result.ErrorSummary, ContentFilterRetryBackoffMs / 1000);
            }
            else
            {
                _nextContentFilterRetryAtMs = 0;
            }

            return result;
        }
    }

    /// <summary>Evaluates whether a URL matches the current exact-domain, category-domain, or path rules.</summary>
    private static bool MatchesTabRules(
        string url,
        IReadOnlyList<string> exactDomains,
        IReadOnlyList<string> domains,
        IReadOnlyList<string> paths)
    {
        if (!Uri.TryCreate(url, UriKind.Absolute, out var uri)) return false;
        var host = uri.Host.TrimEnd('.').ToLowerInvariant();
        if (string.IsNullOrEmpty(host)) return false;

        var hostNoWww = host.StartsWith("www.", StringComparison.Ordinal) ? host[4..] : host;
        foreach (var exact in exactDomains)
        {
            var rule = exact.Trim().ToLowerInvariant();
            var ruleNoWww = rule.StartsWith("www.", StringComparison.Ordinal) ? rule[4..] : rule;
            if (string.Equals(hostNoWww, ruleNoWww, StringComparison.Ordinal)) return true;
        }

        var current = host;
        while (!string.IsNullOrEmpty(current))
        {
            if (domains.Contains(current, StringComparer.OrdinalIgnoreCase)) return true;
            var dot = current.IndexOf('.');
            current = dot >= 0 && dot + 1 < current.Length ? current[(dot + 1)..] : null;
        }

        var reqPath = Uri.UnescapeDataString(uri.AbsolutePath).ToLowerInvariant();
        if (reqPath.Length > 1) reqPath = reqPath.TrimEnd('/');

        current = host;
        while (!string.IsNullOrEmpty(current))
        {
            foreach (var p in paths)
            {
                var rule = p.Trim().ToLowerInvariant();
                var slash = rule.IndexOf('/');
                if (slash <= 0) continue;
                var rHost = rule[..slash];
                var rPath = rule[slash..];
                if (rPath.Length > 1) rPath = rPath.TrimEnd('/');
                if (!string.Equals(current, rHost, StringComparison.Ordinal)) continue;
                if (string.Equals(reqPath, rPath, StringComparison.Ordinal)
                    || (reqPath.Length > rPath.Length
                        && reqPath.StartsWith(rPath, StringComparison.Ordinal)
                        && reqPath[rPath.Length] == '/'))
                {
                    return true;
                }
            }
            var dot = current.IndexOf('.');
            current = dot >= 0 && dot + 1 < current.Length ? current[(dot + 1)..] : null;
        }

        return false;
    }

    /// <summary>Flush the DNS cache so removed blocks take effect immediately.</summary>
    private async Task FlushDnsAsync()
    {
        try
        {
            // Win32 DnsFlushResolverCache returns BOOL: non-zero = success, 0 = failure.
            if (NativeMethods.DnsFlushResolverCache() != 0)
            {
                return;
            }
        }
        catch (Exception)
        {
            // fall back to ipconfig /flushdns below
        }

        try
        {
            var psi = new System.Diagnostics.ProcessStartInfo
            {
                FileName = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.System), "ipconfig.exe"),
                Arguments = "/flushdns",
                CreateNoWindow = true,
                UseShellExecute = false
            };
            using var process = System.Diagnostics.Process.Start(psi);
            await Task.Run(() => process?.WaitForExit(5000));
        }
        catch (Exception)
        {
            // best effort: stale DNS entries expire on their own
        }
    }

    private async Task EnsureSyncStartedAsync(CancellationToken ct)
    {
        while (!ct.IsCancellationRequested && !_syncStarted)
        {
            try
            {
                await _syncEngine.StartAsync(ct);
                _syncStarted = true;
                // Publish the new session id immediately: the rules validate an ack's
                // sessionId against sync/runtime, and the first heartbeat (30s away)
                // would otherwise leave the stale old session id there — the first
                // ack after every restart would burn its retry budget and strand the
                // parent on "Waiting for laptop" until the next control write.
                try
                {
                    var runtime = new JsonObject
                    {
                        ["sessionId"] = _syncEngine.SessionId,
                        ["protocolVersion"] = 2
                    };
                    await _firebase.PatchAsync(FirebasePaths.DeviceSyncRuntime(_deviceId), runtime.ToJsonString(JsonOpts), ct);
                }
                catch (Exception ex)
                {
                    _logger.LogWarning(ex, "startup sync/runtime write failed; heartbeat will retry");
                }

                _logger.LogInformation("Sync engine started (session {SessionId})", _syncEngine.SessionId);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Sync engine start failed; retrying in 60s (local protection stays active)");
                try
                {
                    await Task.Delay(TimeSpan.FromSeconds(60), ct);
                }
                catch (OperationCanceledException)
                {
                    return;
                }
            }
        }
    }

    // ------------------------------------------------------------- enforcement
    private void EvaluateCurrentForeground()
    {
        lock (_enforcementGate)
        {
            string? appKey;
            lock (_gate)
            {
                appKey = _currentAppKey;
            }

            if (string.IsNullOrEmpty(appKey))
            {
                return;
            }

            var snapshot = _syncEngine.LastValidSnapshot;
            if (snapshot != null)
            {
                var effectiveApps = snapshot.EffectiveApps();
                if (!effectiveApps.ContainsKey(appKey))
                {
                    var aliasKey = InventoryScanner.ResolveBlockedAliasKey(appKey, effectiveApps);
                    if (!string.IsNullOrEmpty(aliasKey))
                    {
                        appKey = aliasKey;
                    }
                }
            }

            var (locked, reason) = DecideFor(appKey);
            if (locked && string.Equals(reason, "dailyLimit", StringComparison.OrdinalIgnoreCase))
            {
                _ledger.MarkDailyBlocked(appKey);
            }

            ApplyDecision(appKey, locked, reason);
        }
    }

    // --------------------------------------------------------------- dead-man lock
    /// <summary>
    /// If the session agent vanishes while a lock decision is active, the overlay is gone
    /// and only process suspension remains — so we escalate to a full lockdown: every
    /// non-essential interactive process is suspended until an agent reconnects.
    /// </summary>
    private void DeadManCheck()
    {
        lock (_enforcementGate)
        {
            bool lockWanted;
            lock (_gate)
            {
                lockWanted = _currentOverlay == "locked";
            }

            if (!lockWanted)
            {
                if (_lockdownActive)
                {
                    ExitLockdownState("lock no longer active");
                }

                return;
            }

            if (_pipeHost.ConnectedAgents > 0)
            {
                _lastAgentSeenMs = NowMs();
                if (_lockdownActive)
                {
                    // Re-apply the current decision first so still-locked apps get
                    // retagged; ExitLockdown then resumes only the rest.
                    EvaluateCurrentForeground();
                    ExitLockdownState("agent reconnected");
                }

                return;
            }

            if (_lockdownActive)
            {
                // Sweep again: processes launched while the overlay is gone get caught too.
                _suspender.SuspendAllForLockdown();
            }
            else if (NowMs() - _lastAgentSeenMs > DeadManGrace.TotalMilliseconds)
            {
                _lockdownActive = true;
                var count = _suspender.SuspendAllForLockdown();
                _logger.LogWarning(
                    "DEAD-MAN LOCKDOWN: no session agent for over {Grace}s while a lock is active; suspended {Count} processes",
                    DeadManGrace.TotalSeconds, count);
                _ = RunSafeAsync("tamper-push", () => PushTamperEventAsync("agentMissing",
                    $"The protection agent stopped responding for over {DeadManGrace.TotalSeconds:N0}s while an app was locked. " +
                    "The device was locked down as a precaution until the agent returned."));
            }
        }
    }

    private void ExitLockdownState(string reason)
    {
        _lockdownActive = false;
        _suspender.ExitLockdown();
        _logger.LogWarning("Dead-man lockdown lifted: {Reason}", reason);
    }

    /// <summary>
    /// The agent reports whether its logon account holds administrator rights; an admin
    /// child can defeat local protection, so the parent is warned (at most once a day).
    /// </summary>
    private void OnAdminStateReceived(int session, bool isAdmin)
    {
        _sessionIsAdmin[session] = isAdmin;
        _activeSessionId = session;

        var snapshot = _syncEngine.LastValidSnapshot;
        BrowserPolicyManager.ApplyTaskManagerPolicy(snapshot?.DisableTaskManager?.Enabled == true, _sessionIsAdmin);

        if (isAdmin)
        {
            EvaluateCurrentForeground();
        }

        if (!isAdmin)
        {
            return;
        }

        if (snapshot?.ExemptAdmins?.Enabled == true)
        {
            return;
        }

        var dayKey = TimeZoneInfo.ConvertTime(_time.GetUtcNow(), _time.LocalTimeZone)
            .ToString("yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture);
        if (string.Equals(_adminTamperDayKey, dayKey, StringComparison.Ordinal))
        {
            return;
        }

        _adminTamperDayKey = dayKey;
        _logger.LogWarning("Session {Session} runs with administrator rights", session);
        _ = RunSafeAsync("tamper-push", () => PushTamperEventAsync("childAccountIsAdmin",
            "The child's Windows account has administrator rights — protection cannot be guaranteed. " +
            "Use a standard (non-admin) account for the child."));
    }

    private (bool Locked, string Reason) DecideFor(string appKey, int? sessionId = null)
    {
        var snapshot = _syncEngine.LastValidSnapshot;
        if (snapshot is null)
        {
            // No valid snapshot ever persisted (fresh install / never paired). Lock
            // NOTHING — including bypass packages — because there is no owner policy
            // to enforce and no unlock path (no PIN, no parent app). Locking the
            // user's own terminal here would trap them with no way out. Once the
            // device is paired and receives control, normal enforcement resumes.
            return (false, "none");
        }

        var targetSession = sessionId ?? _activeSessionId;
        if (snapshot.ExemptAdmins?.Enabled == true
            && _sessionIsAdmin.TryGetValue(targetSession, out var isAdmin)
            && isAdmin)
        {
            return (false, "none");
        }

        // Server clock: safeMode.Until and unlock deadlines are written against the
        // RTDB/server time, so a skewed local clock must not mis-arm Safe Mode or
        // extend/truncate timed unlocks.
        var serverNowMs = _syncEngine.ServerNowMs();
        if (!string.Equals(appKey, _agentAppKey, StringComparison.OrdinalIgnoreCase)
            && !_enforcement.SafeModeActive(snapshot, serverNowMs)
            && snapshot.GuardFlags is { } gf)
        {
            if (gf.BlockUnsupportedBrowsers && UnsupportedBrowserGuard.IsUnsupportedBrowser(appKey))
            {
                return (true, PolicyConstants.BLOCK_REASON_NOT_APPROVED);
            }

            if (gf.BlockPortableApps || gf.BlockUsbExecution)
            {
                var allowedKeys = new HashSet<string>(
                    snapshot.EffectiveApps().Where(kv => !kv.Value.ManualBlocked).Select(kv => kv.Key),
                    StringComparer.OrdinalIgnoreCase);
                if (PortableAppGuard.IsBlockedUserSpaceOrUsb(appKey, gf.BlockPortableApps, gf.BlockUsbExecution, allowedKeys))
                {
                    return (true, PolicyConstants.BLOCK_REASON_NOT_APPROVED);
                }
            }
        }

        var decision = _enforcement.Decide(snapshot, appKey, _ledger, _unlocks, _agentAppKey, serverNowMs, _sessions, NowMs());
        return (decision.Locked, decision.Reason);
    }

    private void ApplyDecision(string appKey, bool locked, string reason)
    {
        lock (_enforcementGate)
        {
            var wasLocked = false;
            lock (_gate)
            {
                wasLocked = _currentOverlay == "locked";
            }

            if (locked)
            {
                if (reason is PolicyConstants.BLOCK_REASON_SCHEDULE or PolicyConstants.BLOCK_REASON_BUDGET)
                {
                    // Whole-device lock: the overlay covers the desktop and the lockdown
                    // whitelist suspends everything non-essential (same rules as the
                    // dead-man lockdown; OS essentials and our own exes stay alive).
                    var lockedDown = _suspender.SuspendAllForLockdown();
                    _logger.LogInformation("Locked {AppKey} (reason={Reason}, lockdown suspended={Suspended})", appKey, reason, lockedDown);
                }
                else
                {
                    var suspended = _suspender.SuspendProcessesForApp(appKey);
                    if (suspended == 0 && _suspender.HasMatchingProcesses(appKey))
                    {
                        _suspender.TerminateFallback(appKey);
                    }

                    _logger.LogInformation("Locked {AppKey} (reason={Reason}, suspended={Suspended})", appKey, reason, suspended);
                }

                // Record the lock state BEFORE broadcasting: if a broadcast throws, the
                // dead-man still sees "locked" and must not resume the suspended apps.
                lock (_gate)
                {
                    _currentOverlay = "locked";
                }

                _pipeHost.BroadcastLock(appKey, LabelFor(appKey), reason);
                _pipeHost.BroadcastPinState(_syncEngine.LastValidSnapshot?.Pin is not null, _pinRetry.BlockedUntilMs());
                _activity.SetOverlayState("locked");
                _auditLog?.Append("enforcementLock", $"appKey={appKey},reason={reason}");
            }
            else
            {
                lock (_gate)
                {
                    _currentOverlay = "none";
                }

                if (wasLocked)
                {
                    // Selective resume on single-app unlock/transition (no ResumeAll flash!).
                    if (!string.IsNullOrEmpty(appKey))
                    {
                        _suspender.ResumeProcessesForApp(appKey);
                    }
                    if (_syncEngine.LastValidSnapshot is { } snap && _enforcement.SafeModeActive(snap, _syncEngine.ServerNowMs()))
                    {
                        _suspender.ResumeAll();
                    }
                    _pipeHost.BroadcastUnlock();
                }

                _activity.SetOverlayState("none");
            }

            _ = RunSafeAsync("activity-flush", () => FlushActivityAsync(true));
            _ = RunSafeAsync("state-upload", () => UploadStatesAsync(true));
            _pipeHost.BroadcastActivity(LabelFor(appKey), locked ? "locked" : "none", BuildRemainingSummary(appKey));
        }
    }

    private void OnForegroundReceived(string rawAppKey, string? exePath, string? windowTitle, bool? engaged = null)
    {
        // The agent's own UI (lock overlay, setup window) being foreground is not a
        // user app switch: switching to it would revoke the locked app's unlock
        // grant and broadcast unlock, tearing the lock down the moment it shows.
        if (string.Equals(rawAppKey, "__agent__", StringComparison.Ordinal))
        {
            return;
        }

        var appKey = ResolveAppKey(rawAppKey, exePath, windowTitle);
        if (string.IsNullOrEmpty(appKey))
        {
            return;
        }

        lock (_enforcementGate)
        {
            bool sameApp;
            lock (_gate)
            {
                sameApp = string.Equals(_currentAppKey, appKey, StringComparison.OrdinalIgnoreCase);
            }

            if (sameApp)
            {
                // Same app — but it may have just relaunched while a lock decision was
                // active; returning here would let the fresh process free-run until the
                // next periodic evaluation. Re-verify immediately. When the decision is
                // "unlocked" this is a no-op, so ordinary window switches inside one app
                // don't trigger repeated flushes/uploads.
                var (locked, reason) = DecideFor(appKey);
                if (locked)
                {
                    if (string.Equals(reason, "dailyLimit", StringComparison.OrdinalIgnoreCase))
                    {
                        _ledger.MarkDailyBlocked(appKey);
                    }

                    ApplyDecision(appKey, locked, reason);
                }

                return;
            }

            var now = NowMs();
            string? previous;
            var label = LabelFor(appKey);
            lock (_gate)
            {
                previous = _currentAppKey;
                _currentAppKey = appKey;
                _currentLabel = label;
                _currentStartedAtMs = now;
            }
            _appKeyBySession[_activeSessionId] = appKey;

            _activity.CloseCurrent(now);
            if (previous is not null)
            {
                // Only untimed (one-visit) grants die on a foreground switch; a timed
                // grant ("30 minutes of game X") must live to its deadline regardless
                // of the child alt-tabbing away and back.
                _unlocks.ClearOneVisit(previous);
            }

            _ledger.OnForegroundChanged(appKey, now);
            _activity.StartApp(appKey, label, now);
            _logger.LogDebug("Foreground -> {AppKey}", appKey);

            EvaluateCurrentForeground();
        }
    }

    private string ResolveAppKey(string rawAppKey, string? exePath, string? windowTitle)
    {
        // The agent's self-marker must never be resolved to a file path.
        if (string.Equals(rawAppKey, "__agent__", StringComparison.Ordinal))
        {
            return rawAppKey;
        }

        var path = string.IsNullOrWhiteSpace(exePath) ? rawAppKey : exePath;
        if (string.IsNullOrWhiteSpace(path))
        {
            return "";
        }

        try
        {
            var bypass = InventoryScanner.MatchBypassRow(path, windowTitle);
            if (!string.IsNullOrEmpty(bypass))
            {
                return bypass;
            }
        }
        catch
        {
            // scanner hiccups fall through to path-based keying
        }

        string candidateKey;
        try
        {
            candidateKey = InventoryScanner.AppKeyForProcess(path);
        }
        catch
        {
            candidateKey = path.ToLowerInvariant();
        }

        var snapshot = _syncEngine.LastValidSnapshot;
        if (snapshot != null)
        {
            var effectiveApps = snapshot.EffectiveApps();
            if (!effectiveApps.ContainsKey(candidateKey))
            {
                var aliasKey = InventoryScanner.ResolveBlockedAliasKey(path, effectiveApps);
                if (!string.IsNullOrEmpty(aliasKey))
                {
                    return aliasKey;
                }
            }
        }

        return candidateKey;
    }

    private string? BuildRemainingSummary(string appKey)
    {
        var snapshot = _syncEngine.LastValidSnapshot;
        if (snapshot is null || string.IsNullOrEmpty(appKey) || appKey == "__agent__")
        {
            return null;
        }

        int? remainingAppMin = null;
        if (snapshot.EffectiveApps().TryGetValue(appKey, out var rule)
            && rule.DailyLimitMinutes is int appLimit && appLimit > 0)
        {
            var remMs = (long)appLimit * 60_000L - _ledger.EffectiveUsageMsToday(appKey);
            remainingAppMin = Math.Max(0, (int)Math.Ceiling(remMs / 60_000.0));
        }

        int? remainingBudgetMin = null;
        if (snapshot.Budget is { DailyLimitMinutes: > 0 } budget)
        {
            long totalUsedMs = 0;
            foreach (var key in _ledger.UsageMsToday().Keys)
            {
                totalUsedMs += _ledger.EffectiveUsageMsToday(key);
            }

            var remBudgetMs = (long)budget.DailyLimitMinutes * 60_000L - totalUsedMs;
            remainingBudgetMin = Math.Max(0, (int)Math.Ceiling(remBudgetMs / 60_000.0));
        }

        return (remainingAppMin, remainingBudgetMin) switch
        {
            (int a, int b) => $"{a}m app / {b}m daily",
            (int a, null) => $"{a}m left today",
            (null, int b) => $"{b}m daily left",
            _ => null,
        };
    }

    private string LabelFor(string appKey)
    {
        lock (_labelLock)
        {
            if (_labelByAppKey.TryGetValue(appKey, out var label) && !string.IsNullOrEmpty(label))
            {
                return label;
            }
        }

        if (BypassLabels.TryGetValue(appKey, out var bypassLabel))
        {
            return bypassLabel;
        }

        // Settings-section virtual packages come seeded from the phone; give them the
        // phone's friendly names instead of the raw package id.
        var sectionPolicy = PolicyConstants.SettingsSectionPolicyFor(appKey);
        if (sectionPolicy != null)
        {
            return sectionPolicy.Label;
        }

        return Path.GetFileName(appKey);
    }

    // --------------------------------------------------------------------- PIN
    private void OnPinReceived(string digits)
    {
        var snapshot = _syncEngine.LastValidSnapshot;
        if (snapshot is not null && _enforcement.IsStrictFocusActive(snapshot, _syncEngine.ServerNowMs()))
        {
            _pipeHost.BroadcastFocusState(true, snapshot.StrictFocus!.Until, snapshot.StrictFocus.ChallengeRequired);
            _logger.LogInformation("PIN rejected: strict focus is active");
            return;
        }

        if (VerifyPinOrRecordAttempt(digits))
        {
            GrantLockScreenUnlock("PIN");
        }
        else
        {
            _logger.LogInformation("PIN rejected");
        }
    }

    private bool VerifyPinOrRecordAttempt(string candidate)
    {
        var pin = _syncEngine.LastValidSnapshot?.Pin;
        if (_pinRetry.IsBlocked())
        {
            _pipeHost.BroadcastPinState(pin is not null, _pinRetry.BlockedUntilMs());
            return false;
        }

        var ok = false;
        if (pin is not null && !string.IsNullOrEmpty(pin.Salt) && !string.IsNullOrEmpty(pin.Hash))
        {
            try
            {
                ok = PinHasher.Verify(candidate, pin.Salt, pin.Hash, pin.Version, pin.Algorithm, pin.Iterations);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "PIN verify threw");
            }
        }

        if (!ok)
        {
            _pinRetry.RecordFailure();
            _pipeHost.BroadcastPinState(pin is not null, _pinRetry.BlockedUntilMs());
        }

        return ok;
    }

    private void OnRecoveryCodeReceived(string code)
    {
        if (_recoveryCodes.VerifyAndConsume(code))
        {
            GrantLockScreenUnlock("recovery-code");
            return;
        }

        _pinRetry.RecordFailure();
        var pin = _syncEngine.LastValidSnapshot?.Pin;
        _pipeHost.BroadcastPinState(pin is not null, _pinRetry.BlockedUntilMs());
        _logger.LogInformation("Recovery code rejected");
    }

    private void OnFocusOverrideReceived(string phrase)
    {
        if (string.IsNullOrWhiteSpace(phrase))
        {
            _logger.LogInformation("Focus override rejected: empty input");
            return;
        }

        var trimmed = phrase.Trim();
        var isSixDigitPin = trimmed.Length == 6 && trimmed.All(char.IsDigit);
        if (!isSixDigitPin)
        {
            // Never pass a non-PIN phrase into PinHasher.Verify / burn PIN attempts.
            var snap = _syncEngine.LastValidSnapshot;
            var challengeRequired = snap?.StrictFocus?.ChallengeRequired ?? true;
            _logger.LogInformation("Focus override ignored: non-PIN input (challengeRequired={ChallengeRequired})", challengeRequired);
            if (snap is not null)
            {
                var strictActive = _enforcement.IsStrictFocusActive(snap, _syncEngine.ServerNowMs());
                _pipeHost.BroadcastFocusState(strictActive, snap.StrictFocus?.Until ?? 0, challengeRequired);
            }
            return;
        }

        if (!VerifyPinOrRecordAttempt(trimmed))
        {
            _logger.LogInformation("Focus override rejected: PIN verification failed");
            return;
        }

        GrantLockScreenUnlock("focus-override");
        _pipeHost.BroadcastFocusState(false, 0, false);
    }

    private void GrantLockScreenUnlock(string source)
    {
        _pinRetry.RecordSuccess();
        string? appKey;
        lock (_gate)
        {
            appKey = _currentAppKey;
        }

        if (!string.IsNullOrEmpty(appKey))
        {
            // Server clock: timed-expiry bookkeeping stays consistent with RTDB
            // timestamps even when the laptop clock is skewed (one-visit grants
            // carry no deadline, so this is a no-op for them).
            _unlocks.GrantAt(appKey, _syncEngine.ServerNowMs());
            // The approved visit starts a FRESH session: without this the session
            // accumulator (still >= limit) would re-lock the app immediately.
            _sessions.Reset(appKey);
            _suspender.ResumeProcessesForApp(appKey);
        }

        _pipeHost.BroadcastUnlock();
        _activity.SetOverlayState("none");
        lock (_gate)
        {
            _currentOverlay = "none";
        }

        _logger.LogInformation("Unlock ({Source}) accepted; one-visit unlock granted for {AppKey}", source, appKey);
        // Same foreground re-evaluation the unlock-approval path uses: the grant can
        // flip the decision for the focused app (and refresh any still-locked ones).
        EvaluateCurrentForeground();
        _ = RunSafeAsync("state-upload", () => UploadStatesAsync(true));
    }

    // ---------------------------------------------------------- unlock requests
    private async Task CreateUnlockRequestAsync(string appKey, string? note = null)
    {
        if (string.IsNullOrEmpty(appKey))
        {
            return;
        }

        var requestId = Guid.NewGuid().ToString("N");
        var payload = new JsonObject
        {
            ["requestId"] = requestId,
            ["packageName"] = appKey,
            ["reason"] = "askParent",
            ["status"] = PolicyConstants.UNLOCK_PENDING,
            ["createdAt"] = Sv(),
            // Server clock, not the local one: the phone app filters pending
            // requests with ServerNowMs, so a skewed local clock could hide or
            // resurrect requests.
            ["expiresAt"] = _syncEngine.ServerNowMs() + 10 * 60_000L
        };
        if (!string.IsNullOrWhiteSpace(note))
        {
            payload["note"] = note.Trim();
        }

        await _firebase.PutAsync(FirebasePaths.DeviceUnlockRequest(_deviceId, requestId), payload.ToJsonString(JsonOpts), _ct);
        _logger.LogInformation("Created parent unlock request {RequestId} for {AppKey}", requestId, appKey);
    }

    private async Task PollUnlockRequestsAsync()
    {
        var json = await _firebase.GetAsync(FirebasePaths.DeviceUnlockRequests(_deviceId), _ct);
        await HandleUnlockJsonAsync(json);
    }

    private string? _pendingUnlockJson;
    private int _unlockRequestsDirty;
    private string? _pendingCommandsJson;
    private int _commandsDirty;

    private async Task HandleUnlockJsonAsync(string json)
    {
        Volatile.Write(ref _pendingUnlockJson, json);
        Interlocked.Exchange(ref _unlockRequestsDirty, 1);

        if (Interlocked.CompareExchange(ref _unlockRequestsInFlight, 1, 0) != 0)
        {
            return;
        }

        try
        {
            while (Interlocked.Exchange(ref _unlockRequestsDirty, 0) == 1)
            {
                var next = Volatile.Read(ref _pendingUnlockJson);
                if (next is not null)
                {
                    await HandleUnlockJsonCoreAsync(next);
                }
            }
        }
        finally
        {
            Interlocked.Exchange(ref _unlockRequestsInFlight, 0);
        }
    }

    private async Task HandleUnlockJsonCoreAsync(string json)
    {
        if (string.IsNullOrWhiteSpace(json) || json.Trim() == "null")
        {
            return;
        }

        using var doc = JsonDocument.Parse(json);
        if (doc.RootElement.ValueKind != JsonValueKind.Object)
        {
            return;
        }

        foreach (var property in doc.RootElement.EnumerateObject())
        {
            if (property.Value.ValueKind != JsonValueKind.Object)
            {
                continue;
            }

            var requestId = property.Name;
            lock (_dedupeGate)
            {
                if (_handledUnlockRequests.Contains(requestId))
                {
                    continue;
                }
            }

            // Retention: terminal requests the TV already applied, or anything older
            // than 7 days, is deleted so the unlockRequests node does not grow forever.
            var createdAt = GetLong(property.Value, "createdAt");
            var serverNow = _syncEngine.ServerNowMs();
            var tvApplyStatus = GetString(property.Value, "tvApplyStatus");
            var status = GetString(property.Value, "status");
            var pastRetention = createdAt > 0 && serverNow - createdAt > (long)UnlockRequestRetention.TotalMilliseconds;
            if (pastRetention
                || (status is PolicyConstants.UNLOCK_DENIED or PolicyConstants.UNLOCK_EXPIRED
                    && string.Equals(tvApplyStatus, PolicyConstants.SYNC_STATUS_APPLIED, StringComparison.Ordinal)))
            {
                lock (_dedupeGate)
                {
                    _handledUnlockRequests.Add(requestId);
                }

                await _firebase.PutAsync(FirebasePaths.DeviceUnlockRequest(_deviceId, requestId), "null", _ct);
                continue;
            }

            // Approvals past their TTL must never re-grant after a restart. Server-time
            // based: expiresAt is written from the server clock (owner side filters the
            // same way), so a skewed local clock can't resurrect expired approvals.
            var expiresAt = GetLong(property.Value, "expiresAt");
            if (expiresAt > 0 && serverNow > expiresAt)
            {
                lock (_dedupeGate)
                {
                    _handledUnlockRequests.Add(requestId);
                }

                continue;
            }

            // The TV apply marker survives restarts: without this check a replayed
            // still-approved request would be re-granted on every service start.
            if (string.Equals(tvApplyStatus, PolicyConstants.SYNC_STATUS_APPLIED, StringComparison.Ordinal))
            {
                lock (_dedupeGate)
                {
                    _handledUnlockRequests.Add(requestId);
                }

                continue;
            }

            if (status != PolicyConstants.UNLOCK_APPROVED)
            {
                if (status is PolicyConstants.UNLOCK_DENIED or PolicyConstants.UNLOCK_EXPIRED)
                {
                    lock (_dedupeGate)
                    {
                        _handledUnlockRequests.Add(requestId);
                    }
                }

                continue;
            }

            lock (_dedupeGate)
            {
                _handledUnlockRequests.Add(requestId);
                if (_handledUnlockRequests.Count > HandledUnlockRequestsMax)
                {
                    // Materialize BEFORE mutating: HashSet enumeration order is
                    // arbitrary, and a lazy Take enumerated while removing throws
                    // InvalidOperationException — which silently swallowed every
                    // subsequently approved unlock (the id was already added).
                    // Arbitrary-order eviction is fine: tvApplyStatus/terminal
                    // status re-guards make reprocessing a no-op.
                    var excess = _handledUnlockRequests.Count - HandledUnlockRequestsMax;
                    foreach (var stale in _handledUnlockRequests.Take(excess).ToList())
                    {
                        _handledUnlockRequests.Remove(stale);
                    }
                }
            }

            await ApplyApprovedUnlockAsync(requestId, property.Value);
        }
    }

    private async Task ApplyApprovedUnlockAsync(string requestId, JsonElement value)
    {
        var appKey = GetString(value, "packageName");
        var approvalType = GetString(value, "approvalType");
        long? durationMs = GetNullableLong(value, "approvalDurationMs");

        TimeSpan? duration = approvalType == PolicyConstants.UNLOCK_APPROVAL_TIMED
            ? TimeSpan.FromMilliseconds(durationMs ?? 15 * 60_000L)
            : null;

        if (!string.IsNullOrEmpty(appKey))
        {
            // Server clock: approvalDurationMs is measured from the owner's (server)
            // time, so a skewed local clock must not shorten or extend the window.
            _unlocks.GrantAt(appKey, _syncEngine.ServerNowMs(), duration);
            // Same as the PIN path: the approved window opens a fresh session.
            _sessions.Reset(appKey);
            _suspender.ResumeProcessesForApp(appKey);
        }

        _pipeHost.BroadcastUnlock();
        _activity.SetOverlayState("none");
        lock (_gate)
        {
            _currentOverlay = "none";
        }
        EvaluateCurrentForeground();

        var patch = new JsonObject
        {
            ["tvApplyStatus"] = PolicyConstants.SYNC_STATUS_APPLIED,
            ["tvAppliedAt"] = Sv()
        };
        await _firebase.PatchAsync(FirebasePaths.DeviceUnlockRequest(_deviceId, requestId), patch.ToJsonString(JsonOpts), _ct);
        _logger.LogInformation("Applied parent unlock for {AppKey} (type={Type}, durationMs={Duration})",
            appKey, approvalType, durationMs);
    }

    // ------------------------------------------------------------------ commands
    private async Task PollCommandsAsync()
    {
        var json = await _firebase.GetAsync(FirebasePaths.DeviceCommands(_deviceId), _ct);
        await HandleCommandsJsonAsync(json);
    }

    // Single-flight: the commands SSE stream and the 5s boundary poll can both
    // feed the same JSON; the GET-then-PATCH claim inside is not atomic.
    private int _commandsInFlight;
    private int _unlockRequestsInFlight;

    private async Task HandleCommandsJsonAsync(string json)
    {
        Volatile.Write(ref _pendingCommandsJson, json);
        Interlocked.Exchange(ref _commandsDirty, 1);

        if (Interlocked.CompareExchange(ref _commandsInFlight, 1, 0) != 0)
        {
            return;
        }

        try
        {
            while (Interlocked.Exchange(ref _commandsDirty, 0) == 1)
            {
                var next = Volatile.Read(ref _pendingCommandsJson);
                if (next is not null)
                {
                    await HandleCommandsJsonCoreAsync(next);
                }
            }
        }
        finally
        {
            Interlocked.Exchange(ref _commandsInFlight, 0);
        }
    }

    private async Task HandleCommandsJsonCoreAsync(string json)
    {
        if (string.IsNullOrWhiteSpace(json) || json.Trim() == "null")
        {
            return;
        }

        using var doc = JsonDocument.Parse(json);
        if (doc.RootElement.ValueKind != JsonValueKind.Object)
        {
            return;
        }

        foreach (var property in doc.RootElement.EnumerateObject())
        {
            if (property.Value.ValueKind != JsonValueKind.Object)
            {
                continue;
            }

            var commandId = property.Name;
            lock (_dedupeGate)
            {
                if (_processedCommands.Contains(commandId))
                {
                    continue;
                }
            }

            var value = property.Value;
            var status = GetString(value, "status");
            if (!string.IsNullOrEmpty(status) && status != PolicyConstants.COMMAND_PENDING)
            {
                lock (_dedupeGate)
                {
                    _processedCommands.Add(commandId);
                    TrimProcessedCommandsLocked();
                }

                continue;
            }

            var type = GetString(value, "type");
            if (string.IsNullOrEmpty(type))
            {
                continue;
            }

            // TTL against the SERVER clock: createdAt is written by the phone app
            // with server time, so a skewed laptop clock must not expire fresh commands
            // (or keep stale ones alive).
            var createdAt = GetLong(value, "createdAt");
            var ttl = CommandTtl(type);
            if (createdAt <= 0 || _syncEngine.ServerNowMs() > createdAt + (long)ttl.TotalMilliseconds)
            {
                // UNPAIR is the exception: an expired unpair still runs. Skipping it
                // deadlocks re-pairing forever — meta.ownerUid stays attached while the
                // phone already deleted the device, and the pair-request rule refuses
                // new requests for owned devices (permission denied on every retry).
                if (type == PolicyConstants.COMMAND_UNPAIR)
                {
                    _logger.LogWarning(
                        "Processing EXPIRED unpair (created {AgeMin:N0} min ago): a skipped one deadlocks re-pairing",
                        (_syncEngine.ServerNowMs() - createdAt) / 60_000);

                    // CLAIM FIRST (pending -> running): the 5s poll would otherwise
                    // re-run this unpair every cycle, wiping any pairing completed
                    // in between (this exact wipe shipped in 0.2.29). Device rules
                    // permit pending->running->done; DELETE is owner-only.
                    await _firebase.PatchAsync(
                        FirebasePaths.DeviceCommands(_deviceId) + "/" + commandId,
                        new JsonObject { ["status"] = "running" }.ToJsonString(JsonOpts), _ct);

                    // Dedupe like the normal path: the claim alone does not stop the
                    // SSE replay from re-delivering this command on reconnect.
                    lock (_dedupeGate)
                    {
                        _processedCommands.Add(commandId);
                        TrimProcessedCommandsLocked();
                    }

                    try
                    {
                        await ExecuteCommandAsync(type, packageName: null);
                    }
                    catch (Exception ex)
                    {
                        _logger.LogWarning(ex, "Expired unpair execution failed");
                    }

                    await _firebase.PatchAsync(
                        FirebasePaths.DeviceCommands(_deviceId) + "/" + commandId,
                        new JsonObject { ["status"] = "done" }.ToJsonString(JsonOpts), _ct);
                    continue;
                }

                lock (_dedupeGate)
                {
                    _processedCommands.Add(commandId);
                    TrimProcessedCommandsLocked();
                }

                await FinishCommandAsync(commandId, PolicyConstants.COMMAND_EXPIRED, null);
                continue;
            }

            // Claim the command so a second service instance cannot double-run it.
            // Re-read first and stand down when another writer already flipped the
            // status away from pending (same pattern as CommandsLoop's claim). SSE
            // and the 5s poll can deliver the same pending command concurrently.
            var currentJson = await _firebase.GetAsync(
                FirebasePaths.DeviceCommands(_deviceId) + "/" + commandId, _ct);
            if (ReadCommandStatus(currentJson) is { } currentStatus
                && currentStatus != PolicyConstants.COMMAND_PENDING)
            {
                lock (_dedupeGate)
                {
                    _processedCommands.Add(commandId);
                    TrimProcessedCommandsLocked();
                }

                continue;
            }

            // "claimedAt" is the rules-whitelisted field (not the TV's startedAt).
            var claim = new JsonObject { ["status"] = PolicyConstants.COMMAND_RUNNING, ["claimedAt"] = Sv() };
            await _firebase.PatchAsync(
                FirebasePaths.DeviceCommands(_deviceId) + "/" + commandId, claim.ToJsonString(JsonOpts), _ct);

            lock (_dedupeGate)
            {
                _processedCommands.Add(commandId);
                TrimProcessedCommandsLocked();
            }

            try
            {
                await ExecuteCommandAsync(type, GetString(value, "packageName"));
                await FinishCommandAsync(commandId, PolicyConstants.COMMAND_DONE, null);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Command {Type} ({Id}) failed", type, commandId);
                await FinishCommandAsync(commandId, PolicyConstants.COMMAND_FAILED, ex.Message);
            }

            // Terminal commands are acked above; delete them so the node does not
            // grow forever and the SSE replay stays small.
            await DeleteCommandAsync(commandId);
        }
    }

    /// <summary>Oldest-first trim of the dedupe list, keeping the newest ProcessedCommandsKeep ids.</summary>
    private void TrimProcessedCommandsLocked()
    {
        if (_processedCommands.Count <= ProcessedCommandsMax)
        {
            return;
        }

        _processedCommands.RemoveRange(0, _processedCommands.Count - ProcessedCommandsKeep);
    }

    private static string? ReadCommandStatus(string json)
    {
        try
        {
            using var document = JsonDocument.Parse(json);
            var root = document.RootElement;
            if (root.ValueKind == JsonValueKind.Object
                && root.TryGetProperty("status", out var value)
                && value.ValueKind == JsonValueKind.String)
            {
                return value.GetString();
            }
        }
        catch (JsonException)
        {
            // treat malformed nodes as unclaimed
        }

        return null;
    }

    private async Task DeleteCommandAsync(string commandId)
    {
        try
        {
            await _firebase.PutAsync(
                FirebasePaths.DeviceCommands(_deviceId) + "/" + commandId, "null", _ct);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Command {Id} cleanup failed (retained until next sweep)", commandId);
        }
    }

    private static TimeSpan CommandTtl(string type) => type switch
    {
        PolicyConstants.COMMAND_OPEN_SETUP => TimeSpan.FromSeconds(60),
        PolicyConstants.COMMAND_UNPAIR => TimeSpan.FromMinutes(10),
        _ => StandardCommandTtl
    };

    private async Task ExecuteCommandAsync(string type, string? packageName)
    {
        switch (type)
        {
            case PolicyConstants.COMMAND_RESCAN_APPS:
                await UploadInventoryAsync();
                return;

            case PolicyConstants.COMMAND_RESET_TODAY:
                if (string.IsNullOrEmpty(packageName))
                {
                    foreach (var appKey in _ledger.UsageMsToday().Keys)
                    {
                        _ledger.SetResetOffset(appKey);
                    }

                    _sessions.ResetAll();
                }
                else
                {
                    _ledger.SetResetOffset(packageName);
                    _sessions.Reset(packageName);
                }

                _ledger.ClearDayBlocks();
                await UploadStatesAsync(true);
                _logger.LogInformation("resetToday applied (app={App})", packageName ?? "<all>");
                return;

            case PolicyConstants.COMMAND_OPEN_SETUP:
                _pipeHost.BroadcastOpenSetup();
                _watchdog.LaunchAgent("--setup");
                return;

            case PolicyConstants.COMMAND_UNPAIR:
                await UnpairAsync();
                return;

            case PolicyConstants.COMMAND_FETCH_LOGS:
                await FetchAndUploadDiagnosticsLogsAsync();
                return;

            case PolicyConstants.COMMAND_CAPTURE_SNAPSHOT:
                await CaptureAndUploadSnapshotAsync();
                return;

            case PolicyConstants.COMMAND_CHECK_UPDATE:
                await CheckForUpdatesAsync();
                return;

            case PolicyConstants.COMMAND_GRANT_BONUS:
                // Bonus grants ride control/v2/bonus; re-evaluate immediately and acknowledge cleanly.
                EvaluateCurrentForeground();
                await UploadStatesAsync(true);
                _logger.LogInformation("grantBonus command acknowledged (app={App})", packageName ?? "<device>");
                return;

            default:
                throw new ArgumentException($"Unknown command type: {type}");
        }
    }

    private async Task FetchAndUploadDiagnosticsLogsAsync()
    {
        var sb = new System.Text.StringBuilder();
        sb.AppendLine("[GuardPulseSentinel]");
        sb.AppendLine(ReadSentinelTaskStatus());
        sb.AppendLine();

        try
        {
            if (Directory.Exists(StatePaths.LogsDirectory))
            {
                var latestLog = Directory.GetFiles(StatePaths.LogsDirectory, "service-*.log")
                    .OrderByDescending(File.GetLastWriteTimeUtc)
                    .FirstOrDefault();
                if (latestLog != null)
                {
                    sb.AppendLine($"[{Path.GetFileName(latestLog)}]");
                    foreach (var line in ReadTailLines(latestLog, 100))
                    {
                        sb.AppendLine(line);
                    }
                }
                else
                {
                    sb.AppendLine("(no service-*.log files found)");
                }
            }
        }
        catch (Exception ex)
        {
            sb.AppendLine($"(log read failed: {ex.Message})");
        }

        var logsText = sb.ToString();
        const int maxChars = 48_000;
        if (logsText.Length > maxChars)
        {
            logsText = logsText[^maxChars..];
        }

        var payload = new JsonObject
        {
            ["logs"] = logsText,
            ["updatedAt"] = Sv(),
        };
        await _firebase.PutAsync(
            FirebasePaths.DeviceDiagnosticsLogs(_deviceId),
            payload.ToJsonString(JsonOpts),
            _ct);
        _logger.LogInformation("Uploaded diagnostics logs ({Length} chars)", logsText.Length);
    }

    private static string ReadSentinelTaskStatus()
    {
        var healerStatus = QueryScheduledTask("GuardPulseHealer");
        var sentinelStatus = QueryScheduledTask("GuardPulseSentinel");
        return $"[GuardPulseHealer]\n{healerStatus}\n\n[GuardPulseSentinel]\n{sentinelStatus}";
    }

    private static string QueryScheduledTask(string taskName)
    {
        try
        {
            using var proc = System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo
            {
                FileName = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System), "schtasks.exe"),
                Arguments = $"/query /tn {taskName} /fo LIST",
                CreateNoWindow = true,
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
            });
            if (proc is null)
            {
                return "schtasks failed to start";
            }

            var output = proc.StandardOutput.ReadToEnd();
            var error = proc.StandardError.ReadToEnd();
            if (!proc.WaitForExit(5_000))
            {
                try { proc.Kill(entireProcessTree: true); } catch { }
                return "schtasks /query timed out";
            }

            var combined = string.IsNullOrWhiteSpace(output) ? error : output;
            return string.IsNullOrWhiteSpace(combined) ? $"exit={proc.ExitCode}" : combined.Trim();
        }
        catch (Exception ex)
        {
            return $"error: {ex.Message}";
        }
    }

    private static List<string> ReadTailLines(string path, int count)
    {
        var queue = new Queue<string>(count);
        using var stream = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete);
        using var reader = new StreamReader(stream);
        while (reader.ReadLine() is { } line)
        {
            if (queue.Count == count)
            {
                queue.Dequeue();
            }

            queue.Enqueue(line);
        }

        return [.. queue];
    }

    private async Task CheckForUpdatesAsync()
    {
        var manifestUrl = _config.UpdateManifestUrl;
        if (string.IsNullOrWhiteSpace(manifestUrl))
        {
            return;
        }

        var currentVersion = typeof(AgentHostedService).Assembly.GetName().Version?.ToString(3) ?? "0.0.0";
        var now = NowMs();

        var checker = new UpdateChecker();
        var result = await checker.CheckAndApplyAsync(manifestUrl, currentVersion, _ct);
        _auditLog?.Append("otaAttempt", $"status={result.Status},target={result.TargetVersion ?? "none"}");
        if (result.Status == UpdateCheckStatus.Launched && !string.IsNullOrWhiteSpace(result.TargetVersion))
        {
            UpdateChecker.WriteRollbackMetadata(_stateDir, new UpdateChecker.RollbackMetadata
            {
                PreviousVersion = currentVersion,
                TargetVersion = result.TargetVersion,
                PreviousBinaryDir = AppContext.BaseDirectory,
                InitiatedAtMs = now,
                HealthCheckDeadlineMs = now + UpdateChecker.DefaultHealthCheckWindowSeconds * 1000L,
                HealthCheckPassed = false,
            });
        }
        else
        {
            UpdateChecker.ClearRollbackMetadata(_stateDir);
        }

        _logger.LogInformation("Update check completed: {Status} (target={TargetVersion})",
            result.Status, result.TargetVersion ?? "none");
    }

    private async Task FinishCommandAsync(string commandId, string status, string? error)
    {
        var payload = new JsonObject
        {
            ["status"] = status,
            ["completedAt"] = Sv(),
            ["error"] = error
        };
        await _firebase.PatchAsync(
            FirebasePaths.DeviceCommands(_deviceId) + "/" + commandId, payload.ToJsonString(JsonOpts), _ct);
    }

    private async Task UnpairAsync()
    {
        var ownerUid = _ownerUid;
        // One atomic multi-path update (mirrors the TV): clearing meta.ownerUid in a
        // separate write first would deny the users-entry delete, whose rule needs
        // ownerUid to still match the owner at evaluation time.
        var updates = new JsonObject
        {
            [FirebasePaths.DeviceMeta(_deviceId) + "/ownerUid"] = null,
            [FirebasePaths.DeviceMeta(_deviceId) + "/pairedAt"] = null
        };
        if (!string.IsNullOrEmpty(ownerUid))
        {
            updates[FirebasePaths.UserDevice(ownerUid, _deviceId)] = null;
        }

        await _firebase.PatchAsync("", updates.ToJsonString(JsonOpts), _ct);

        // Rotate the pairing secret/code and refresh device.json for the next pairing.
        _pairing.Rotate();
        WriteDeviceJson();
        SetOwnerUid(null);
        lock (_dedupeGate)
        {
            _handledUnlockRequests.Clear();
        }

        _pipeHost.BroadcastPairedState(IsPaired); // tray returns: a new pairing is needed

        // Local protection (snapshot, ledger, enforcement) intentionally stays in place.
        _logger.LogInformation("Unpaired; local protection retained");
    }

    /// <summary>Paired = an owner is recorded for this device.</summary>
    private bool IsPaired => !string.IsNullOrEmpty(_ownerUid);

    private const string OwnerSecretKey = "owner.v2";

    /// <summary>
    /// Assigns the owner uid and mirrors it into the DPAPI store so a service
    /// restart knows the pairing before the first Firebase round-trip. A null uid
    /// clears the mirror (real unpair) so the tray correctly returns.
    /// </summary>
    private void SetOwnerUid(string? uid)
    {
        _ownerUid = uid;
        try
        {
            if (string.IsNullOrEmpty(uid))
            {
                _secrets.Delete(OwnerSecretKey);
            }
            else
            {
                _secrets.Set(OwnerSecretKey, uid);
            }
        }
        catch (Exception ex)
        {
            // Worst case the next boot re-derives pairing from Firebase (the old
            // slow-window behavior); never fail the pairing flow over the mirror.
            _logger.LogWarning(ex, "Could not persist owner uid mirror");
        }
    }

    // ------------------------------------------------------------------ pairing
    private async Task RegisterDeviceAsync()
    {
        await _firebase.SignInAsync(_ct);
        await ProbeDatabaseCoherenceAsync();
        var registrar = new DeviceRegistrar(_firebase, _deviceId);
        await registrar.RegisterAsync(_ct);
        if (!string.IsNullOrEmpty(registrar.OwnerUid))
        {
            SetOwnerUid(registrar.OwnerUid);
        }

        _logger.LogInformation("Device meta registered for {DeviceId}", _deviceId);
    }

    /// <summary>
    /// Discriminates a config/key mismatch from healthy locked-down rules right
    /// after sign-in: GET &lt;db&gt;/.json returns 401 when the id token belongs to a
    /// DIFFERENT Firebase project than the database (every later write would 401
    /// forever — the silent-zombie config incident), while 403 means auth is fine
    /// and the root is merely rules-denied (expected). Other statuses are healthy.
    /// </summary>
    private async Task ProbeDatabaseCoherenceAsync()
    {
        try
        {
            await _firebase.GetAsync(".info/serverTimeOffset", _ct);
        }
        catch (HttpRequestException ex) when ((int)(ex.StatusCode ?? 0) == 401)
        {
            _logger.LogCritical(
                "Firebase rejected the auth token for {Url} (HTTP 401 after successful sign-in): the configured apiKey/projectId do not belong to this database. " +
                "Every cloud write will fail silently in this state — fix agent-config.json so apiKey, projectId and databaseUrl all belong to the same Firebase project.",
                _config.DatabaseUrl);
        }
        catch (Exception)
        {
            // 403 (rules deny root reads) or transient transport noise: healthy or retryable.
        }
    }

    private async Task RecoverOwnerUidAsync()
    {
        try
        {
            var json = await _firebase.GetAsync(FirebasePaths.DeviceMeta(_deviceId), _ct);
            if (string.IsNullOrWhiteSpace(json) || json.Trim() == "null")
            {
                return;
            }

            using var doc = JsonDocument.Parse(json);
            var ownerUid = GetString(doc.RootElement, "ownerUid");
            if (!string.IsNullOrEmpty(ownerUid))
            {
                SetOwnerUid(ownerUid);
                _logger.LogInformation("Recovered paired owner from device metadata");
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Could not recover owner uid");
        }
    }

    // Throttled self-heal for a lost owner uid: startup recovery is best-effort and
    // runs concurrently with the first agent hello, so the tray (pairedState) and the
    // users/{uid} presence mirror can both go stale if it fails once. Retries at most
    // every 5 minutes and re-broadcasts the paired state on success so the tray hides
    // without waiting for a pipe reconnect.
    private const long OwnerRecoverThrottleMs = 5 * 60_000;
    private long _lastOwnerRecoverAttemptMs;
    private int _ownerRecoverInFlight;

    private async Task EnsureOwnerUidAsync()
    {
        if (!string.IsNullOrEmpty(_ownerUid))
        {
            return;
        }

        var now = NowMs();
        if (Volatile.Read(ref _ownerRecoverInFlight) == 1
            || Interlocked.Read(ref _lastOwnerRecoverAttemptMs) > now - OwnerRecoverThrottleMs)
        {
            return;
        }

        Volatile.Write(ref _ownerRecoverInFlight, 1);
        try
        {
            Interlocked.Exchange(ref _lastOwnerRecoverAttemptMs, now);
            await RecoverOwnerUidAsync();
            if (!string.IsNullOrEmpty(_ownerUid))
            {
                _logger.LogInformation("Owner uid recovered; broadcasting paired state");
                _pipeHost.BroadcastPairedState(IsPaired);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Owner uid recovery attempt failed");
        }
        finally
        {
            Volatile.Write(ref _ownerRecoverInFlight, 0);
        }
    }

    // Single-flight guard: the pair-request SSE stream and the 5s boundary poll can
    // both fire for the same pending request; only one may process it at a time.
    private int _pairRequestInFlight;

    private async Task PollPairRequestsAsync()
    {
        if (!string.IsNullOrEmpty(_ownerUid))
        {
            return; // already paired
        }

        if (Interlocked.CompareExchange(ref _pairRequestInFlight, 1, 0) != 0)
        {
            return;
        }

        try
        {
            await PollPairRequestsCoreAsync();
        }
        finally
        {
            Interlocked.Exchange(ref _pairRequestInFlight, 0);
        }
    }

    private async Task PollPairRequestsCoreAsync()
    {
        var json = await _firebase.GetAsync(FirebasePaths.PairRequests(_deviceId), _ct);
        if (string.IsNullOrWhiteSpace(json) || json.Trim() == "null")
        {
            return;
        }

        using var doc = JsonDocument.Parse(json);
        if (doc.RootElement.ValueKind != JsonValueKind.Object)
        {
            return;
        }

        JsonProperty? oldest = null;
        long oldestCreatedAt = long.MaxValue;
        foreach (var property in doc.RootElement.EnumerateObject())
        {
            if (property.Value.ValueKind != JsonValueKind.Object)
            {
                continue;
            }

            if (GetString(property.Value, "status") != "pending")
            {
                continue;
            }

            var requestCreatedAt = GetLong(property.Value, "createdAt");
            if (requestCreatedAt > 0 && requestCreatedAt < oldestCreatedAt)
            {
                oldestCreatedAt = requestCreatedAt;
                oldest = property;
            }
        }

        if (oldest is null)
        {
            return;
        }

        var request = oldest.Value;
        var requestId = request.Name;
        var parentUid = GetString(request.Value, "parentUid");
        var secret = GetString(request.Value, "secret");
        var code = GetString(request.Value, "code");
        var createdAt = GetLong(request.Value, "createdAt");

        // Server clock: pair requests carry a server-side createdAt, and the pairing
        // secret rotates on a TTL measured against that same clock.
        var now = _syncEngine.ServerNowMs();
        if (createdAt <= 0 || now > createdAt + PolicyConstants.PAIRING_TTL_MS)
        {
            await RespondToPairRequestAsync(requestId, "expired");
            return;
        }

        if (string.IsNullOrEmpty(parentUid) || !_pairing.Validate(
                string.IsNullOrEmpty(secret) ? null : secret,
                string.IsNullOrEmpty(code) ? null : code,
                createdAt,
                now))
        {
            // "expired" (retryable), NOT "rejected" (terminal): a credential mismatch
            // usually means the QR was scanned across a rotation boundary (the grace
            // covers the immediately-previous generation) or the phone still shows a
            // stale code. The parent can simply re-scan; a "rejected" would make the
            // phone treat the pairing as dead and loop on the same stale code.
            await RespondToPairRequestAsync(requestId, "expired");
            return;
        }

        // Claim ownership first; another parent must not be able to hijack a paired device.
        var metaJson = await _firebase.GetAsync(FirebasePaths.DeviceMeta(_deviceId), _ct);
        string? existingOwner = null;
        if (!string.IsNullOrWhiteSpace(metaJson) && metaJson.Trim() != "null")
        {
            using var metaDoc = JsonDocument.Parse(metaJson);
            existingOwner = GetString(metaDoc.RootElement, "ownerUid");
        }

        if (!string.IsNullOrEmpty(existingOwner))
        {
            SetOwnerUid(existingOwner);
            await RespondToPairRequestAsync(requestId, "rejected");
            return;
        }

        var label = Environment.MachineName;
        var meta = new JsonObject
        {
            ["ownerUid"] = parentUid,
            ["pairedAt"] = Sv(),
            ["label"] = label,
            ["platform"] = PolicyConstants.PLATFORM_WINDOWS
        };
        await _firebase.PatchAsync(FirebasePaths.DeviceMeta(_deviceId), meta.ToJsonString(JsonOpts), _ct);

        var userDevice = new JsonObject
        {
            ["deviceId"] = _deviceId,
            ["label"] = label,
            ["pairedAt"] = Sv(),
            ["lastSeen"] = Sv(),
            ["online"] = true,
            ["enforcementMode"] = PolicyConstants.ENFORCEMENT_FALLBACK,
            ["protectionHealthy"] = false
        };
        await _firebase.PutAsync(FirebasePaths.UserDevice(parentUid, _deviceId), userDevice.ToJsonString(JsonOpts), _ct);

        await RespondToPairRequestAsync(requestId, "accepted");

        SetOwnerUid(parentUid);
        _pairing.Rotate();
        WriteDeviceJson();
        _pipeHost.BroadcastPairedState(IsPaired); // tray hides once paired

        try
        {
            var (plainCodes, publicHashes) = _recoveryCodes.GenerateNewSet();
            _pendingRecoveryPlainCodes = plainCodes;
            var hashesArray = new JsonArray();
            foreach (var h in publicHashes) hashesArray.Add((JsonNode?)JsonValue.Create(h));
            await _firebase.PutAsync(
                FirebasePaths.DeviceSecurityRecoveryHashes(_deviceId),
                hashesArray.ToJsonString(JsonOpts),
                _ct);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Recovery code generation/upload failed");
        }

        _logger.LogInformation("Pairing completed with parent {ParentUid}", parentUid);
    }

    private async Task RespondToPairRequestAsync(string requestId, string status)
    {
        var payload = new JsonObject { ["status"] = status, ["respondedAt"] = Sv() };
        await _firebase.PatchAsync(FirebasePaths.PairRequest(_deviceId, requestId), payload.ToJsonString(JsonOpts), _ct);
    }

    // ---------------------------------------------------------------- heartbeat
    private async Task HeartbeatAsync()
    {
        var healthy = _pipeHost.ConnectedAgents > 0;
        var pinConfigured = _syncEngine.LastValidSnapshot?.Pin is not null;

        // Each write is isolated: one failing node must not skip the others (a
        // sync/runtime failure used to strand the users/{uid} presence mirror too).
        var heartbeat = new JsonObject
        {
            ["online"] = true,
            ["lastSeen"] = Sv(),
            ["enforcementMode"] = PolicyConstants.ENFORCEMENT_FALLBACK,
            ["protectionHealthy"] = healthy
        };
        try
        {
            await _firebase.PatchAsync(FirebasePaths.DeviceHeartbeat(_deviceId), heartbeat.ToJsonString(JsonOpts), _ct);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Heartbeat write failed");
        }

        var runtime = new JsonObject
        {
            ["lastHeartbeatWriteAt"] = Sv(),
            // Real SSE connectivity from the sync engine, not a hardcoded true: the
            // phone's sync-health card must show a dead stream as disconnected.
            ["connected"] = _syncEngine.IsStreamConnected,
            ["sessionId"] = _syncEngine.SessionId,
            ["protocolVersion"] = 2
        };
        try
        {
            await _firebase.PatchAsync(FirebasePaths.DeviceSyncRuntime(_deviceId), runtime.ToJsonString(JsonOpts), _ct);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "sync/runtime heartbeat write failed");
        }

        var security = BuildSecurityRuntimePayload(healthy, pinConfigured);
        try
        {
            await _firebase.PatchAsync(FirebasePaths.DeviceSecurityRuntime(_deviceId), security.ToJsonString(JsonOpts), _ct);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "security/runtime write failed");
        }

        // Mirror online status onto the parent's device list (same as the TV agent).
        // Empty owner uid means startup recovery failed or pairing landed after it:
        // retry (throttled) so the phone's device entry does not go permanently stale.
        await EnsureOwnerUidAsync();
        var ownerUid = _ownerUid;
        if (!string.IsNullOrEmpty(ownerUid))
        {
            var userDevice = new JsonObject
            {
                ["deviceId"] = _deviceId,
                ["lastSeen"] = Sv(),
                ["online"] = true,
                ["enforcementMode"] = PolicyConstants.ENFORCEMENT_FALLBACK,
                ["protectionHealthy"] = healthy
            };
            try
            {
                await _firebase.PatchAsync(FirebasePaths.UserDevice(ownerUid, _deviceId), userDevice.ToJsonString(JsonOpts), _ct);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "users/{uid}/devices presence mirror write failed");
            }
        }
    }

    // ---------------------------------------------------------------- inventory
    private async Task UploadInventoryAsync()
    {
        IReadOnlyList<InventoryApp> apps;
        try
        {
            apps = InventoryScanner.Scan();
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Inventory scan failed");
            return;
        }

        var map = new JsonObject();
        var labels = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
        foreach (var app in apps)
        {
            map[PackageKeys.Encode(app.AppKey)] = new JsonObject
            {
                ["packageName"] = app.AppKey,
                ["label"] = app.Label,
                ["blockable"] = app.Blockable,
                ["protectedReason"] = app.ProtectedReason,
                ["systemApp"] = false
            };
            labels[app.AppKey] = app.Label;
        }

        lock (_labelLock)
        {
            _labelByAppKey.Clear();
            foreach (var (key, value) in labels)
            {
                _labelByAppKey[key] = value;
            }
        }

        await _firebase.PutAsync(FirebasePaths.DeviceApps(_deviceId), map.ToJsonString(JsonOpts), _ct);

        var runtime = new JsonObject
        {
            ["inventoryRevision"] = Guid.NewGuid().ToString(),
            ["lastInventoryWriteAt"] = Sv()
        };
        await _firebase.PatchAsync(FirebasePaths.DeviceSyncRuntime(_deviceId), runtime.ToJsonString(JsonOpts), _ct);
        _logger.LogInformation("Inventory uploaded ({Count} apps)", map.Count);
    }

    // ------------------------------------------------------------- state upload
    private string? _lastUploadedDayKey;

    /// <summary>Local-midnight day key, matching the ledger's day boundary semantics.</summary>
    private string LocalDayKey() =>
        TimeZoneInfo.ConvertTime(_time.GetUtcNow(), _time.LocalTimeZone)
            .ToString("yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture);

    /// <summary>Apps whose runtime state the phone cares about: the foreground app,
    /// everything with usage today, and the Windows bypass/protected set.</summary>
    private HashSet<string> BuildTrackedApps()
    {
        var tracked = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        lock (_gate)
        {
            if (!string.IsNullOrEmpty(_currentAppKey))
            {
                tracked.Add(_currentAppKey);
            }
        }

        foreach (var appKey in _ledger.UsageMsToday().Keys)
        {
            tracked.Add(appKey);
        }

        tracked.UnionWith(PolicyConstants.WindowsBypassPackages);
        return tracked;
    }

    /// <summary>
    /// Per-app state diff for the given snapshot: only entries whose JSON changed
    /// since the last upload are included (an idle device's state is static, so the
    /// steady-state upload is a no-op). Maintains the dedupe cache as a side effect.
    /// </summary>
    private (JsonObject ChangedStates, Dictionary<string, string> PendingCache) BuildStateDiff(
        HashSet<string> tracked,
        string? revisionId)
    {
        var states = new JsonObject();
        foreach (var appKey in tracked)
        {
            var (locked, reason) = DecideFor(appKey);
            var usageMs = _ledger.EffectiveUsageMsToday(appKey);
            states[PackageKeys.Encode(appKey)] = new JsonObject
            {
                ["packageName"] = appKey,
                ["requestedSuspended"] = false,
                ["suspended"] = _suspender.IsSuspended(appKey),
                ["enforcementMode"] = PolicyConstants.ENFORCEMENT_FALLBACK,
                ["fallbackLocked"] = locked,
                ["usageMinutesToday"] = usageMs / 60_000L,
                ["usageMsToday"] = usageMs,
                ["usageCapturedAt"] = Sv(),
                ["lockBlocked"] = locked,
                ["lockReason"] = locked ? reason : null,
                ["controlRevisionId"] = revisionId,
                ["updatedAt"] = Sv(),
                ["blockable"] = true
            };
        }

        var changedStates = new JsonObject();
        var pendingCache = new Dictionary<string, string>(StringComparer.Ordinal);
        foreach (var (encodedKey, entry) in states)
        {
            var json = entry.ToJsonString(JsonOpts);
            lock (_dedupeGate)
            {
                if (!_lastUploadedAppStates.TryGetValue(encodedKey, out var previous) || previous != json)
                {
                    changedStates[encodedKey] = entry.DeepClone();
                    pendingCache[encodedKey] = json;
                }
            }
        }

        return (changedStates, pendingCache);
    }

    private void CommitStateDiff(Dictionary<string, string> pendingCache)
    {
        if (pendingCache.Count == 0)
        {
            return;
        }

        lock (_dedupeGate)
        {
            foreach (var (encodedKey, json) in pendingCache)
            {
                _lastUploadedAppStates[encodedKey] = json;
            }
        }
    }

    /// <summary>
    /// Extra paths for the batched post-apply write: the per-app state diff plus the
    /// sync/runtime telemetry the phone's sync-health card renders (lastPolicy* were
    /// previously never written; pipelineLatencyMs is the measured phone→laptop ms).
    /// Paths are RELATIVE to devices/{id}.
    /// </summary>
    private (JsonObject Extras, Dictionary<string, string> PendingStates) BuildApplyExtras(ControlSnapshotV2 snapshot)
    {
        var extras = new JsonObject();
        var (changedStates, pendingStates) = BuildStateDiff(BuildTrackedApps(), snapshot.RevisionId);
        if (changedStates.Count > 0)
        {
            extras["state/apps"] = changedStates;
        }

        var runtime = new JsonObject
        {
            ["lastPolicyReceivedAt"] = Sv(),
            ["lastPolicyAppliedAt"] = Sv(),
            ["lastStateWriteAt"] = Sv()
        };
        if (_syncEngine.PipelineLatencyMs is { } latencyMs)
        {
            runtime["pipelineLatencyMs"] = latencyMs;
        }

        extras["sync/runtime"] = runtime;
        return (extras, pendingStates);
    }

    private async Task UploadStatesAsync(bool force)
    {
        if (!force && DateTime.UtcNow - _lastStateUploadUtc < StateUploadInterval)
        {
            return;
        }

        _lastStateUploadUtc = DateTime.UtcNow;

        // Day rollover: yesterday's per-app states keep their old usageMsToday in
        // Firebase forever because the diff skips unchanged entries and most apps
        // have no sessions today. Force one full re-upload per local day so usage
        // resets propagate to the console/phone.
        var dayKey = LocalDayKey();
        if (!string.Equals(_lastUploadedDayKey, dayKey, StringComparison.Ordinal))
        {
            _lastUploadedDayKey = dayKey;
            lock (_dedupeGate)
            {
                _lastUploadedAppStates.Clear();
            }
        }

        var snapshot = _syncEngine.LastValidSnapshot;
        var (changedStates, pendingStates) = BuildStateDiff(BuildTrackedApps(), snapshot?.RevisionId);

        // Refresh the offline fail-closed cache FIRST and unconditionally:
        // exactly when the cloud is unreachable (both PATCHes below throw) the
        // session agent depends on this file being current — daily-limit and
        // session-limit state evolve without any snapshot change.
        WritePolicyCache(snapshot);

        if (changedStates.Count > 0)
        {
            await _firebase.PatchAsync(FirebasePaths.DeviceStateApps(_deviceId), changedStates.ToJsonString(JsonOpts), _ct);
            CommitStateDiff(pendingStates);
        }

        // Always kept fresh: the phone's Sync Health card reads this timestamp even
        // when the per-app diff produced no writes.
        var runtime = new JsonObject { ["lastStateWriteAt"] = Sv() };
        await _firebase.PatchAsync(FirebasePaths.DeviceSyncRuntime(_deviceId), runtime.ToJsonString(JsonOpts), _ct);
    }

    // ------------------------------------------------------------ browser tab state

    private async Task OnBrowserReceivedAsync(PipeBrowserState snapshot)
    {
        PipeBrowserState? previous;
        lock (_browserGate)
        {
            previous = _currentBrowser;
            _currentBrowser = snapshot;
            _lastBrowserStateAtMs = NowMs();
        }

        // Tab timeline: one history entry per tab session >=10s (ActivityLog caps the
        // churn); appLabel carries the tab title for the phone's Activity tab.
        var tabTitle = snapshot.ActiveTab;
        if (!string.IsNullOrWhiteSpace(tabTitle)
            && (previous is null || !string.Equals(previous.ActiveTab, tabTitle, StringComparison.Ordinal)))
        {
            _activity.StartTab(snapshot.AppKey, Truncate(tabTitle, ActivityLabelMax)!, NowMs(), snapshot.ActiveUrl);
        }

        var now = Environment.TickCount64;
        if (now - _lastBrowserUploadAtMs >= 2_000)
        {
            _lastBrowserUploadAtMs = now;
            _browserUploadPending = false;
            await UploadBrowserStateAsync(force: true);
        }
        else
        {
            _browserUploadPending = true; // the roll-up tick flushes within 15s
        }

        // Blocked-site tracking: the watcher reports the active tab (including SPA
        // pushState jumps); the SESSION agent performs UIA tab-close enforcement from
        // these rules — this handler only uploads/persists the reporting state.
    }

    private async Task BrowserRollupTickAsync()
    {
        PipeBrowserState? snapshot;
        lock (_browserGate)
        {
            snapshot = _currentBrowser;
            if (snapshot != null)
            {
                var dayKey = LocalDayKey();
                if (!string.Equals(_browserDomainDayKey, dayKey, StringComparison.Ordinal))
                {
                    _browserDomainDayKey = dayKey;
                    _browserDomains.Clear();
                }

                // Accrue active-domain time only while this browser is the foreground
                // app; cap each tick so stalls can't credit phantom time.
                var now = NowMs();
                var elapsed = _lastDomainAccrualAtMs == 0 ? 0 : now - _lastDomainAccrualAtMs;
                _lastDomainAccrualAtMs = now;
                if (elapsed is > 1_000 and <= 20_000
                    && string.Equals(_currentAppKey, snapshot.AppKey, StringComparison.OrdinalIgnoreCase)
                    && RegistrableDomain(snapshot.ActiveUrl) is { } domain)
                {
                    _browserDomains[domain] = Math.Min(_browserDomains.GetValueOrDefault(domain) + elapsed, 86_400_000L);
                }
            }
            else
            {
                _lastDomainAccrualAtMs = 0;
            }
        }

        if (snapshot != null && (_browserUploadPending || _browserDomains.Count > 0))
        {
            await UploadBrowserStateAsync(force: false);
        }

        if (_syncEngine.LastValidSnapshot is { SiteRules.Count: > 0 } currentSnap)
        {
            var blockedNow = GetSiteRuleBlockedDomains(currentSnap);
            bool changed;
            lock (_siteRulesGate)
            {
                changed = !blockedNow.SetEquals(_lastSiteRuleBlockedDomains);
            }

            if (changed)
            {
                ApplyContentFilterHosts(currentSnap);
            }
        }
    }

    private async Task UploadBrowserStateAsync(bool force)
    {
        PipeBrowserState? snapshot;
        Dictionary<string, long> domains;
        lock (_browserGate)
        {
            snapshot = _currentBrowser;
            if (snapshot is null)
            {
                return;
            }

            domains = new Dictionary<string, long>(_browserDomains, StringComparer.Ordinal);
        }

        var browserJson = new JsonObject
        {
            ["browser"] = Truncate(snapshot.AppKey, BrowserNameMax),
            ["label"] = Truncate(snapshot.Label, BrowserNameMax),
            ["activeTab"] = Truncate(snapshot.ActiveTab, BrowserTabMax),
            ["activeUrl"] = Truncate(snapshot.ActiveUrl, BrowserUrlMax),
            ["tabCount"] = snapshot.TabCount,
            ["tabs"] = BuildTabsJson(snapshot.Tabs),
            ["domainsToday"] = BuildDomainsJson(domains),
            ["updatedAt"] = Sv(),
        };
        var json = browserJson.ToJsonString(JsonOpts);
        if (!force && json == _lastUploadedBrowserJson)
        {
            return;
        }

        var now = Environment.TickCount64;
        if (!force && now - _lastBrowserUploadAtMs < 1_500)
        {
            _browserUploadPending = true;
            return;
        }

        await _firebase.PatchAsync(FirebasePaths.DeviceStateBrowser(_deviceId), json, _ct);
        _lastBrowserUploadAtMs = now;
        _lastUploadedBrowserJson = json;
        _browserUploadPending = false;

        var runtime = new JsonObject { ["lastBrowserWriteAt"] = Sv() };
        await _firebase.PatchAsync(FirebasePaths.DeviceSyncRuntime(_deviceId), runtime.ToJsonString(JsonOpts), _ct);
    }

    private static JsonArray BuildTabsJson(IReadOnlyList<PipeBrowserTab> tabs)
    {
        var array = new JsonArray();
        foreach (var tab in tabs)
        {
            var entry = new JsonObject { ["title"] = Truncate(tab.Title, BrowserTabMax) };
            if (!string.IsNullOrEmpty(tab.Url))
            {
                entry["url"] = Truncate(tab.Url, BrowserUrlMax);
            }

            array.Add((JsonNode)entry);
        }

        return array;
    }

    private static JsonObject BuildDomainsJson(Dictionary<string, long> domains)
    {
        var json = new JsonObject();
        foreach (var (domain, ms) in domains.OrderByDescending(kv => kv.Value).Take(50))
        {
            // RTDB keys cannot contain '.', so domains ride base64url like package keys.
            json[PackageKeys.Encode(domain)] = ms;
        }

        return json;
    }

    /// <summary>github.com/watch?v=x → "github.com" (host minus a leading www.).</summary>
    private static string? RegistrableDomain(string? url) => BrowserDomains.Extract(url);

    /// <summary>The browser DTO for the console state; null when nothing was captured.
    /// updatedAt is the last tab-event time (stable between events so diff-render works).</summary>
    private JsonObject? BuildBrowserStateDto()
    {
        lock (_browserGate)
        {
            if (_currentBrowser is null)
            {
                return null;
            }

            var domains = new Dictionary<string, long>(_browserDomains, StringComparer.Ordinal);
            return new JsonObject
            {
                ["browser"] = Truncate(_currentBrowser.AppKey, BrowserNameMax),
                ["label"] = Truncate(_currentBrowser.Label, BrowserNameMax),
                ["activeTab"] = Truncate(_currentBrowser.ActiveTab, BrowserTabMax),
                ["activeUrl"] = Truncate(_currentBrowser.ActiveUrl, BrowserUrlMax),
                ["tabCount"] = _currentBrowser.TabCount,
                ["tabs"] = BuildTabsJson(_currentBrowser.Tabs),
                ["domainsToday"] = BuildDomainsJson(domains),
                ["updatedAt"] = _lastBrowserStateAtMs,
            };
        }
    }

    // ------------------------------------------------------------ activity upload
    private async Task FlushActivityAsync(bool force)
    {
        if (!force && DateTime.UtcNow - _lastActivityUploadUtc < ActivityFlushInterval)
        {
            return;
        }

        _lastActivityUploadUtc = DateTime.UtcNow;

        // Persist the debounced ledger/activity state alongside the upload cycle.
        _ledger.FlushDirty();
        _activity.Flush();

        string? appKey = null, label = null, overlay = null;
        long startedAtMs = 0;
        lock (_gate)
        {
            appKey = _currentAppKey;
            label = _currentLabel;
            overlay = _currentOverlay;
            startedAtMs = _currentStartedAtMs;
        }

        if (!string.IsNullOrEmpty(appKey))
        {
            var current = new JsonObject
            {
                ["runtimeApp"] = Truncate(appKey, AppKeyMax),
                ["appKey"] = Truncate(appKey, AppKeyMax),
                // The rules cap appLabel at 160; an untruncated label here fails
                // the PUT BEFORE the history loop runs and would silently freeze
                // the whole activity pipeline.
                ["appLabel"] = Truncate(label, ActivityLabelMax),
                ["appStartedAt"] = startedAtMs,
                ["overlayState"] = string.IsNullOrEmpty(overlay) ? "none" : overlay,
                ["mediaAvailable"] = false,
                ["playbackState"] = "unknown",
                ["playbackSpeed"] = 0,
                ["captureSource"] = "agent",
                ["updatedAt"] = Sv()
            };
            await _firebase.PutAsync(
                FirebasePaths.DeviceActivityCurrent(_deviceId), current.ToJsonString(JsonOpts), _ct);
        }

        // Per-entry failure budget: one rules-invalid entry (oversized url, etc.)
        // used to abort the whole foreach and poison every later entry forever.
        var consecutiveFailures = 0;
        const int MaxConsecutiveFailures = 3;

        foreach (var entry in _activity.Pending())
        {
            if (consecutiveFailures >= MaxConsecutiveFailures)
            {
                _logger.LogError("Activity flush aborted after {Count} consecutive failures; {Remaining} entries stay queued",
                    consecutiveFailures, _activity.Pending().Count());
                break;
            }

            if (string.IsNullOrEmpty(entry.id))
            {
                continue;
            }

            var historyAppKey = Truncate(entry.appKey, AppKeyMax);
            var historyAppLabel = Truncate(entry.appLabel, ActivityLabelMax);
            if (string.IsNullOrEmpty(historyAppLabel))
            {
                // RTDB rules reject missing labels; fall back to the package name and
                // clamp lengths so oversized titles/labels never fail the write.
                historyAppLabel = historyAppKey;
            }

            var history = new JsonObject
            {
                ["id"] = entry.id,
                ["type"] = string.IsNullOrEmpty(entry.type) ? "app" : entry.type,
                ["appKey"] = historyAppKey,
                ["appLabel"] = historyAppLabel,
                ["title"] = null,
                // SPA URLs routinely exceed the rules' 2048 cap — clamp.
                ["url"] = Truncate(entry.url, ActivityUrlMax),
                ["subtitle"] = null,
                ["startedAt"] = entry.startedAt,
                ["endedAt"] = entry.endedAt,
                ["lastPositionMs"] = null,
                ["durationMs"] = null,
                ["playbackState"] = null,
                ["confidence"] = null,
                ["captureSource"] = "agent",
                ["updatedAt"] = entry.endedAt
            };

            try
            {
                await _firebase.PutAsync(
                    FirebasePaths.DeviceActivityHistoryItem(_deviceId, entry.id), history.ToJsonString(JsonOpts), _ct);
                _activity.MarkUploaded(entry.id);
                consecutiveFailures = 0;
            }
            catch (Exception ex)
            {
                consecutiveFailures++;
                _logger.LogWarning(ex, "Activity history upload failed for {Id} (consecutive: {N})", entry.id, consecutiveFailures);
                if (consecutiveFailures < MaxConsecutiveFailures)
                {
                    break; // transport likely down: retry the batch next flush
                }
            }
        }

        _activity.PruneBefore(NowMs() - (long)ActivityRetention.TotalMilliseconds);
    }

    /// <summary>Mirrors the snapshot PIN into the uninstall gate so removal requires
    /// the parent PIN. A snapshot WITHOUT a pin clears the mirror (parent disabled the
    /// PIN: removal becomes free, by the parent's own choice).</summary>
    private void MirrorUninstallPin(ControlSnapshotV2 snapshot)
    {
        try
        {
            if (snapshot.Pin is { } pin)
            {
                _uninstallGate.SetPin(pin.Salt, pin.Hash, pin.Iterations ?? 0, pin.Version);
            }
            else
            {
                _uninstallGate.ClearPin();
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Uninstall pin mirror update failed");
        }
    }

    /// <summary>Consumes a valid uninstall permit: the PIN-verified uninstaller wrote it,
    /// so say goodbye gracefully — offline heartbeat marked stoppedBy=parentPin (the
    /// phone shows the neutral card, NOT the red removal alarm) + a tamper event for
    /// the record. Called from the boundary tick; the uninstaller waits for the file
    /// to disappear before tearing the stack down.</summary>
    private async Task CheckUninstallPermitAsync()
    {
        if (!_uninstallGate.HasFreshPermit())
        {
            return;
        }

        _uninstallGate.ConsumePermit();
        _logger.LogInformation("Uninstall permit accepted; marking protection as parent-removed");
        try
        {
            var offline = new JsonObject { ["online"] = false, ["lastSeen"] = Sv(), ["stoppedBy"] = "parentPin" };
            await _firebase.PatchAsync(FirebasePaths.DeviceHeartbeat(_deviceId),
                offline.ToJsonString(JsonOpts), CancellationToken.None);
            // Mirror onto the parent's device list: the phone reads users/{uid}/devices
            // for its online/stoppedBy rendering, not the heartbeat node.
            if (!string.IsNullOrEmpty(_ownerUid))
            {
                await _firebase.PatchAsync(FirebasePaths.UserDevice(_ownerUid, _deviceId),
                    offline.ToJsonString(JsonOpts), CancellationToken.None);
            }
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "Parent-removed heartbeat write failed");
        }

        try
        {
            await PushTamperEventAsync("uninstalledByParent",
                "GuardPulse was removed from this laptop using the parent PIN.");
        }
        catch
        {
            // device is going away anyway
        }
    }

    /// <summary>
    /// Reads sentinel-events.jsonl (written by the GuardPulseSentinel scheduled
    /// task) and converts new interventions into tamper events for the phone.
    /// The file is line-delimited JSON; position is persisted so events survive
    /// restarts. Also verifies the sentinel task still exists — mutual watchdog:
    /// the task re-arms the service, the service re-arms the task.
    /// </summary>
    private async Task CheckSentinelEventsAsync()
    {
        // Healer self-repair (independent of sentinel.ps1).
        var schtasksPath = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.System), "schtasks.exe");
        var healerExePath = Path.Combine(AppContext.BaseDirectory, "GuardPulse.Healer.exe");
        try
        {
            var healerExists = false;
            using (var healerQuery = System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo
            {
                FileName = schtasksPath,
                Arguments = "/query /tn GuardPulseHealer",
                CreateNoWindow = true,
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true
            }))
            {
                if (healerQuery != null && healerQuery.WaitForExit(5_000))
                {
                    healerExists = healerQuery.ExitCode == 0;
                }
                else if (healerQuery != null)
                {
                    try { healerQuery.Kill(entireProcessTree: true); } catch { }
                }
            }

            if (!healerExists && File.Exists(healerExePath) && NowMs() - _lastSentinelReregisterMs >= 5 * 60_000L)
            {
                _lastSentinelReregisterMs = NowMs();
                using var regHealer = System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo
                {
                    FileName = healerExePath,
                    Arguments = "--register",
                    CreateNoWindow = true,
                    UseShellExecute = false
                });
                if (regHealer != null && !regHealer.WaitForExit(5_000))
                {
                    try { regHealer.Kill(entireProcessTree: true); } catch { }
                }
                _logger.LogWarning("GuardPulseHealer task was missing; re-registered it");
            }
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "Healer task check failed");
        }

        // Task-missing check (mutual watchdog): if the sentinel script survives
        // but the task was deleted, re-register it.
        var scriptPath = Path.Combine(
            Environment.GetFolderPath(Environment.SpecialFolder.System), "GuardPulse", "sentinel.ps1");
        if (File.Exists(scriptPath))
        {
            try
            {
                if (NowMs() - _lastSentinelReregisterMs >= 5 * 60_000L)
                {
                    using var result = System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo
                    {
                        FileName = schtasksPath,
                        Arguments = "/query /tn GuardPulseSentinel",
                        CreateNoWindow = true,
                        UseShellExecute = false,
                        RedirectStandardOutput = true
                    });
                    var exited = result != null && result.WaitForExit(5_000);
                    if (result != null && !exited)
                    {
                        try { result.Kill(entireProcessTree: true); } catch { }
                        _logger.LogWarning("schtasks /query timed out after 5s");
                    }
                    else if (result is null || result.ExitCode != 0)
                    {
                        _lastSentinelReregisterMs = NowMs();
                        // Recreate by running the script in self-registration mode.
                        using var regProc = System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo
                        {
                            FileName = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows), "System32", "WindowsPowerShell", "v1.0", "powershell.exe"),
                            Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File \"" + scriptPath + "\" -Register",
                            CreateNoWindow = true,
                            UseShellExecute = false
                        });
                        if (regProc != null && !regProc.WaitForExit(5_000))
                        {
                            try { regProc.Kill(entireProcessTree: true); } catch { }
                        }
                        _logger.LogWarning("GuardPulseSentinel task was missing; re-registered it");
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "Sentinel task check failed");
            }
        }

        var eventsPath = Path.Combine(_stateDir, "sentinel-events.jsonl");
        try
        {
            if (!File.Exists(eventsPath))
            {
                return;
            }

            var fileBytes = File.ReadAllBytes(eventsPath);
            var stored = _secrets.Get("sentinel.events.position");
            var parsed = 0L;
            if (long.TryParse(stored, System.Globalization.CultureInfo.InvariantCulture, out var p) && p >= 0)
            {
                parsed = p;
            }

            // Reset if log was truncated/rotated.
            var startOffset = parsed > fileBytes.Length ? 0 : (int)parsed;
            var newOffset = startOffset;

            var reported = 0;
            while (newOffset < fileBytes.Length)
            {
                var nlIndex = Array.IndexOf(fileBytes, (byte)'\n', newOffset);
                if (nlIndex < 0)
                {
                    break; // incomplete trailing line; wait until flushed with newline
                }

                var lineLength = nlIndex - newOffset;
                if (lineLength > 0 && fileBytes[newOffset + lineLength - 1] == (byte)'\r')
                {
                    lineLength--;
                }

                var line = System.Text.Encoding.UTF8.GetString(fileBytes, newOffset, lineLength);
                newOffset = nlIndex + 1;

                if (string.IsNullOrWhiteSpace(line))
                {
                    continue;
                }

                string? type = null;
                string? message = null;
                try
                {
                    using var doc = JsonDocument.Parse(line);
                    type = GetString(doc.RootElement, "type");
                    message = GetString(doc.RootElement, "message");
                }
                catch (JsonException)
                {
                }

                if (string.IsNullOrEmpty(type))
                {
                    continue;
                }

                reported++;
                await PushTamperEventAsync(type, message ?? "The protection self-repair sentinel intervened.");
            }

            _secrets.Set("sentinel.events.position", newOffset.ToString(System.Globalization.CultureInfo.InvariantCulture));
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "Sentinel events read failed");
        }
    }

    /// <summary>Reports PIN-gated uninstall attempts (wrong PINs entered in the
    /// uninstaller) as tamper events; the attempt file records failed verifications
    /// written by the elevated uninstaller helper.</summary>
    private async Task CheckUninstallAttemptsAsync()
    {
        var path = Path.Combine(_stateDir, "uninstall-attempt.json");
        string? payload;
        try
        {
            if (!File.Exists(path)) return;
            payload = File.ReadAllText(path);
        }
        catch
        {
            return; // locked mid-write or ACL: try again next tick
        }

        if (string.IsNullOrWhiteSpace(payload) || payload.Trim() == "null")
        {
            try { File.Delete(path); } catch { }
            return;
        }

        var count = 0;
        long latestAt = 0;
        try
        {
            using var doc = JsonDocument.Parse(payload);
            count = doc.RootElement.TryGetProperty("count", out var c) && c.ValueKind == JsonValueKind.Number ? c.GetInt32() : 0;
            latestAt = doc.RootElement.TryGetProperty("latestAtMs", out var l) && l.ValueKind == JsonValueKind.Number ? l.GetInt64() : 0;
        }
        catch (JsonException)
        {
        }

        if (count <= 0)
        {
            try { File.Delete(path); } catch { }
            return;
        }

        await PushTamperEventAsync("uninstallAttempt",
            $"Someone entered a wrong parent PIN in the uninstaller {count} time(s)" +
            (latestAt > 0 ? $" (last at {DateTimeOffset.FromUnixTimeMilliseconds(latestAt).ToLocalTime():HH:mm:ss})." : "."));
        try { File.Delete(path); } catch { }
    }

    // ------------------------------------------------------------------- tamper
    private async Task PushTamperEventAsync(string type, string message)
    {
        _auditLog?.Append("tamper", $"type={type},msg={message}");
        var eventId = Guid.NewGuid().ToString("N");
        var payload = new JsonObject
        {
            ["type"] = type,
            ["message"] = message,
            ["createdAt"] = Sv()
        };
        var path = FirebasePaths.DeviceTamperEvents(_deviceId) + "/" + eventId;
        await _firebase.PutAsync(path, payload.ToJsonString(JsonOpts), _ct);
    }

    // ------------------------------------------------------------ rtdb retention
    private const int RtdbPruneBatchSize = 100;

    /// <summary>
    /// Retention sweep for append-only RTDB nodes the device is permitted to prune:
    /// activity/history records older than 7 days and messages older than 1 day.
    /// tamperEvents deletion is owner-only under Firebase Rules V2.1 and is skipped here.
    /// Child keys are listed via GET, stale ids collected, then deleted with one
    /// multi-path null PATCH per batch. Best effort: any failure is logged at Warning
    /// and retried on the next sweep (startup + every 24h).
    /// </summary>
    private async Task PruneRtdbNodesAsync()
    {
        try
        {
            var now = _syncEngine.ServerNowMs();
            // One PATCH per node TYPE: a root multi-path update is atomic, so a
            // single denied path (rules version lag, one stale message) used to
            // veto the whole batch and permanently kill the retention sweep.
            foreach (var (label, rootPath, retention, fields) in new (string, string, TimeSpan, string[])[]
                     {
                         ("activityHistory", FirebasePaths.DeviceActivityHistory(_deviceId), ActivityHistoryRetention, ["endedAt", "startedAt"]),
                         ("messages", FirebasePaths.DeviceMessages(_deviceId), MessageRetention, ["createdAt"]),
                     })
            {
                var stalePaths = new List<string>();
                await CollectStaleChildPathsAsync(rootPath, retention, now, fields, stalePaths);
                for (var offset = 0; offset < stalePaths.Count; offset += RtdbPruneBatchSize)
                {
                    var batch = new JsonObject();
                    foreach (var stalePath in stalePaths.Skip(offset).Take(RtdbPruneBatchSize))
                    {
                        batch[stalePath] = null;
                    }

                    try
                    {
                        await _firebase.PatchAsync("", batch.ToJsonString(JsonOpts), _ct);
                    }
                    catch (Exception batchEx) when (batchEx is not OperationCanceledException)
                    {
                        _logger.LogWarning(batchEx, "Retention delete failed for {Label} ({Count} paths); other node types unaffected", label, batch.Count);
                    }
                }

                if (stalePaths.Count > 0)
                {
                    _logger.LogInformation("RTDB retention sweep deleted {Count} stale {Label} nodes", stalePaths.Count, label);
                }
            }

            await PruneExpiredSnapshotAsync(now);
        }
        catch (OperationCanceledException) when (_ct.IsCancellationRequested)
        {
            // shutting down
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "RTDB retention sweep failed");
        }
    }

    /// <summary>Child-lists a node via GET and appends the full paths of children whose
    /// newest timestamp field is older than the retention window.</summary>
    private async Task CollectStaleChildPathsAsync(
        string nodePath, TimeSpan retention, long nowMs, string[] timeFields, List<string> stalePaths)
    {
        try
        {
            var json = await _firebase.GetAsync(nodePath, _ct);
            if (string.IsNullOrWhiteSpace(json) || json.Trim() == "null")
            {
                return;
            }

            using var doc = JsonDocument.Parse(json);
            if (doc.RootElement.ValueKind != JsonValueKind.Object)
            {
                return;
            }

            var cutoff = nowMs - (long)retention.TotalMilliseconds;
            foreach (var child in doc.RootElement.EnumerateObject())
            {
                var stamp = 0L;
                foreach (var field in timeFields)
                {
                    if (child.Value.ValueKind == JsonValueKind.Object
                        && child.Value.TryGetProperty(field, out var value)
                        && value.ValueKind == JsonValueKind.Number
                        && value.TryGetInt64(out var parsed))
                    {
                        stamp = Math.Max(stamp, parsed);
                    }
                }

                // Missing/unparsable timestamps are never pruned by the sweep.
                if (stamp > 0 && stamp < cutoff)
                {
                    stalePaths.Add(nodePath + "/" + child.Name);
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Retention child-list failed for {NodePath}", nodePath);
        }
    }

    // ------------------------------------------------------------------- helpers
    private long NowMs() => _time.GetUtcNow().ToUnixTimeMilliseconds();

    /// <summary>Clamps a value to the RTDB rules' max length; null/empty passes through.</summary>
    private static string? Truncate(string? value, int max)
    {
        if (string.IsNullOrEmpty(value))
        {
            return value;
        }

        return value.Length <= max ? value : value.Substring(0, max);
    }

    private async Task RunSafeAsync(string name, Func<Task> action)
    {
        try
        {
            await action();
        }
        catch (OperationCanceledException) when (_ct.IsCancellationRequested)
        {
            // shutting down
        }
        catch (OperationCanceledException ex)
        {
            // A cancellation with _ct live is a transport TIMEOUT (REST 30s cap /
            // SSE connect cap), not shutdown — exactly the class that used to look
            // like per-write noise while the service was a cloud zombie. Surface it.
            _logger.LogError(ex, "{Name} timed out (operation canceled by timeout, not shutdown)", name);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "{Name} failed", name);
        }
    }

    private void RunSafe(string name, Action action)
    {
        try
        {
            action();
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "{Name} failed", name);
        }
    }


    private IDisposable? _unlockStream;

    private void SubscribeToRealtimeStreams()
    {
        TryStartUnlockStream();
        TryStartMessageStream();
    }

    private void TryStartUnlockStream()
    {
        if (_unlockStream != null) return;
        _ = RunSafeAsync("unlock-stream-start", async () =>
        {
            try
            {
                var stream = await _firebase.StreamAsync(
                    FirebasePaths.DeviceUnlockRequests(_deviceId),
                    raw => _ = HandleUnlockStreamAsync(raw),
                    _ => { },
                    _ct);
                _unlockStream = stream;
            }
            catch (Exception ex)
            {
                _logger.LogDebug(ex, "Unlock stream start failed; boundary ticker will poll");
            }
        });
    }

    private void TryStartMessageStream()
    {
        if (_messageStream != null) return;
        _ = RunSafeAsync("message-stream-start", async () =>
        {
            try
            {
                var stream = await _firebase.StreamAsync(
                    FirebasePaths.DeviceMessages(_deviceId),
                    raw => _ = HandleMessagesJsonAsync(raw),
                    _ => { },
                    _ct);
                _messageStream = stream;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "messages stream subscribe failed (poll fallback covers it)");
            }
        });
    }

    /// <summary>Real-time parent messages: each unseen node shows as a toast on the
    /// laptop and is deleted after display. Old backlog (>10 min) is deleted silently.</summary>
    private async Task HandleMessagesJsonAsync(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw) || raw.Trim() == "null") return;
        try
        {
            using var doc = JsonDocument.Parse(raw);
            if (doc.RootElement.ValueKind != JsonValueKind.Object) return;

            foreach (var child in doc.RootElement.EnumerateObject())
            {
                var messageId = child.Name;
                // SSE callback and the 5s poll race here; an unsynchronized
                // HashSet Add+Clear corrupted state under concurrent access.
                lock (_dedupeGate)
                {
                    if (_handledMessages.Contains(messageId)) continue;
                    _handledMessages.Add(messageId);
                    if (_handledMessages.Count > HandledMessagesMax)
                    {
                        _handledMessages.RemoveRange(0, _handledMessages.Count - HandledMessagesKeep);
                    }
                }

                if (child.Value.ValueKind != JsonValueKind.Object) continue;

                var text = GetString(child.Value, "text");
                var createdAt = GetLong(child.Value, "createdAt");
                var age = createdAt > 0 ? _syncEngine.ServerNowMs() - createdAt : long.MaxValue;

                // Delete after display (owner may also delete from the phone).
                try
                {
                    await _firebase.PutAsync(FirebasePaths.DeviceMessage(_deviceId, messageId), "null", _ct);
                }
                catch (Exception delEx)
                {
                    _logger.LogWarning(delEx, "message delete failed for {MessageId}", messageId);
                }

                if (string.IsNullOrWhiteSpace(text)) continue;
                if (age > 10 * 60_000L)
                {
                    _logger.LogInformation("Skipped stale parent message {MessageId} ({AgeMin} min old)",
                        messageId, age / 60_000);
                    continue;
                }

                _pipeHost.BroadcastShowMessage(text);
                _logger.LogInformation("Displayed parent message {MessageId}", messageId);
            }
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "messages stream handling failed");
        }
    }

    private async Task PollMessagesAsync()
    {
        try
        {
            var json = await _firebase.GetAsync(FirebasePaths.DeviceMessages(_deviceId), _ct);
            await HandleMessagesJsonAsync(json);
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "messages poll failed");
        }
    }

    private Task BoundaryTickAsync()
    {
        EvaluateCurrentForeground();
        try
        {
            _suspender.VerifySuspendedNotResumed();
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "VerifySuspendedNotResumed failed");
        }
        lock (_gate)
        {
            var foreground = _currentAppKey;
            _sessions.Tick(foreground, NowMs());
        }
        _ledger.FlushDirty();
        CheckScreenTimeWarnings();
        if (_syncEngine.LastValidSnapshot is { } snap)
        {
            var strictNow = _enforcement.IsStrictFocusActive(snap, _syncEngine.ServerNowMs());
            if (strictNow != _lastStrictFocusActive)
            {
                _lastStrictFocusActive = strictNow;
                _pipeHost.BroadcastFocusState(strictNow, snap.StrictFocus?.Until ?? 0, snap.StrictFocus?.ChallengeRequired ?? true);
            }

            // Bounded independent retry when any required content-filter layer failed.
            if (!_lastContentFilterResult.AllRequiredOk
                && _nextContentFilterRetryAtMs > 0
                && Environment.TickCount64 >= _nextContentFilterRetryAtMs)
            {
                _nextContentFilterRetryAtMs = Environment.TickCount64 + ContentFilterRetryBackoffMs;
                ScheduleBackgroundControlApply(snap);
            }
        }
        if (string.IsNullOrEmpty(_ownerUid))
        {
            // Keep device.json in sync with lazy secret rotation so the tray QR
            // never shows a stale secret (a stale QR makes every pair attempt
            // get rejected with no recovery until a service restart).
            RefreshPairingArtifactsIfNeeded();
            _ = RunSingleFlightAsync("pairing-boundary", _pairPollGate, PollPairRequestsAsync);
        }
        _ = RunSingleFlightAsync("unlock-boundary", _unlockPollGate, PollUnlockRequestsAsync);
        _ = RunSingleFlightAsync("message-boundary", _messagePollGate, PollMessagesAsync);
        // Commands have no other poll fallback: if the commands SSE stream is down,
        // owner-sent rescanApps/resetToday/unpair/openSetup would never arrive.
        _ = RunSingleFlightAsync("commands-boundary", _commandPollGate, PollCommandsAsync);
        // Uninstall-gate watchers: an admin entered the parent PIN in the
        // uninstaller (permit → graceful parent-removed goodbye) or guessed wrong
        // (attempt file → tamper alarm to the phone).
        _ = RunSingleFlightAsync("uninstall-permit", _uninstallPermitGate, CheckUninstallPermitAsync);
        _ = RunSingleFlightAsync("uninstall-attempts", _uninstallAttemptGate, CheckUninstallAttemptsAsync);
        _ = RunSingleFlightAsync("sentinel-events", _sentinelEventGate, CheckSentinelEventsAsync);
        return Task.CompletedTask;
    }

    private async Task RunSingleFlightAsync(string name, SemaphoreSlim gate, Func<Task> action)
    {
        if (!gate.Wait(0))
        {
            return;
        }

        try
        {
            await RunSafeAsync(name, action);
        }
        finally
        {
            gate.Release();
        }
    }

    private void CheckScreenTimeWarnings()
    {
        var snapshot = _syncEngine.LastValidSnapshot;
        if (snapshot is null) return;

        // Local day key (same pattern as LocalDayKey/UploadStatesAsync): usage resets at
        // local midnight, so a UTC key would reset the warning toasts hours late/early
        // and could re-toast or skip a day entirely.
        var today = TimeZoneInfo.ConvertTime(_time.GetUtcNow(), _time.LocalTimeZone)
            .ToString("yyyyMMdd", System.Globalization.CultureInfo.InvariantCulture);
        if (!string.Equals(_warningToastsDayKey, today, StringComparison.Ordinal))
        {
            // Day rolled: keys embed the date, so stale entries can never match
            // again — drop them instead of growing the set for the whole uptime.
            _warningToastsDayKey = today;
            _sentWarningToastsToday.Clear();
        }

        // 1. App-specific daily limit warning
        string? activeKey;
        lock (_gate)
        {
            activeKey = _currentAppKey;
        }

        if (!string.IsNullOrEmpty(activeKey) && activeKey != "__agent__")
        {
            var apps = snapshot.EffectiveApps();
            if (apps.TryGetValue(activeKey, out var rule) && rule.DailyLimitMinutes is int limitMinutes)
            {
                var usedMs = _ledger.EffectiveUsageMsToday(activeKey);
                var limitMs = (long)limitMinutes * 60_000L;
                var remainingMs = limitMs - usedMs;
                var label = LabelFor(activeKey);

                if (remainingMs > 0 && remainingMs <= 10 * 60_000L && remainingMs > 5 * 60_000L)
                {
                    var key10 = $"app_10m_{activeKey}_{today}";
                    if (_sentWarningToastsToday.Add(key10))
                    {
                        _pipeHost.BroadcastWarningToast("GuardPulse Screen Time", $"You have 10 minutes remaining for {label}.");
                    }
                }
                else if (remainingMs > 0 && remainingMs <= 5 * 60_000L)
                {
                    var key5 = $"app_5m_{activeKey}_{today}";
                    if (_sentWarningToastsToday.Add(key5))
                    {
                        _pipeHost.BroadcastWarningToast("GuardPulse Screen Time", $"You have 5 minutes remaining for {label}. Please save your work.");
                    }
                }
            }
        }

        // 2. App-specific session limit warning (continuous open use; re-arms each session)
        if (!string.IsNullOrEmpty(activeKey) && activeKey != "__agent__")
        {
            var apps = snapshot.EffectiveApps();
            if (apps.TryGetValue(activeKey, out var sessionRule) && sessionRule.SessionLimitMinutes is int sessionMinutes)
            {
                var usedSessionMs = _sessions.EffectiveSessionMs(activeKey, NowMs());
                var sessionLimitMs = (long)sessionMinutes * 60_000L;
                var sessionRemainingMs = sessionLimitMs - usedSessionMs;
                var label = LabelFor(activeKey);
                // Session-scoped dedup bucket: a fresh session (after the 2-min reset
                // or an approval) gets a new start timestamp, so the 5m/1m toasts
                // re-arm without waiting for the next day.
                var sessionBucket = _sessions.SessionStartedAtMs(activeKey) / 60_000L;

                if (sessionRemainingMs > 0 && sessionRemainingMs <= 5 * 60_000L && sessionRemainingMs > 60_000L)
                {
                    var keyS5 = $"session_5m_{activeKey}_{sessionBucket}";
                    if (_sentWarningToastsToday.Add(keyS5))
                    {
                        _pipeHost.BroadcastWarningToast("GuardPulse Screen Time", $"You have 5 minutes left for {label} this session.");
                    }
                }
                else if (sessionRemainingMs > 0 && sessionRemainingMs <= 60_000L)
                {
                    var keyS1 = $"session_1m_{activeKey}_{sessionBucket}";
                    if (_sentWarningToastsToday.Add(keyS1))
                    {
                        _pipeHost.BroadcastWarningToast("GuardPulse Screen Time", $"You have 1 minute left for {label} this session.");
                    }
                }
            }
        }

        // 3. Whole-device daily budget warning
        if (snapshot.Budget is { DailyLimitMinutes: > 0 } budget)
        {
            long totalUsedMs = 0;
            foreach (var key in _ledger.UsageMsToday().Keys)
            {
                totalUsedMs += _ledger.EffectiveUsageMsToday(key);
            }

            var budgetMs = (long)budget.DailyLimitMinutes * 60_000L;
            var remainingBudgetMs = budgetMs - totalUsedMs;

            if (remainingBudgetMs > 0 && remainingBudgetMs <= 10 * 60_000L && remainingBudgetMs > 5 * 60_000L)
            {
                var keyBudget10 = $"budget_10m_{today}";
                if (_sentWarningToastsToday.Add(keyBudget10))
                {
                    _pipeHost.BroadcastWarningToast("GuardPulse Screen Time", "You have 10 minutes of daily screen time remaining.");
                }
            }
            else if (remainingBudgetMs > 0 && remainingBudgetMs <= 5 * 60_000L)
            {
                var keyBudget5 = $"budget_5m_{today}";
                if (_sentWarningToastsToday.Add(keyBudget5))
                {
                    _pipeHost.BroadcastWarningToast("GuardPulse Screen Time", "You have 5 minutes of daily screen time remaining. Please save your work.");
                }
            }
        }

        // 4. Pomodoro continuous-use break nudge
        if (snapshot.GuardFlags is { PomodoroMinutes: > 0 } gf
            && !string.IsNullOrEmpty(activeKey)
            && activeKey != "__agent__")
        {
            var sessionMs = _sessions.EffectiveSessionMs(activeKey, NowMs());
            var pomodoroMs = (long)gf.PomodoroMinutes * 60_000L;
            var cycle = (int)(sessionMs / pomodoroMs);
            if (cycle > 0)
            {
                var sessionBucket = _sessions.SessionStartedAtMs(activeKey) / 60_000L;
                var keyPom = $"pomodoro_{activeKey}_{sessionBucket}_{cycle}";
                if (_sentWarningToastsToday.Add(keyPom))
                {
                    _pipeHost.BroadcastWarningToast(
                        "Break Time",
                        $"You have been using {LabelFor(activeKey)} for {gf.PomodoroMinutes} minutes. Consider taking a short break.");
                }
            }
        }
    }

    // --------------------------------------------------------- wave2 helpers
    private sealed record SiteRuleEvaluations(
        List<BrowserPolicyManager.BrowserSiteRulePattern> BlockedPatterns,
        HashSet<string> AllBlockedRaw,
        List<string> ExactBlockedRaw,
        List<string> WholeSiteBlockedRaw,
        List<string> AllowedDomains);

    private SiteRuleEvaluations EvaluateSiteRuleLists(ControlSnapshotV2 snapshot)
    {
        var blockedPatterns = new List<BrowserPolicyManager.BrowserSiteRulePattern>();
        var allBlocked = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var exactBlocked = new List<string>();
        var wholeSiteBlocked = new List<string>();
        var allowedDomains = new List<string>();

        if (snapshot.SiteRules is not { Count: > 0 } rules)
        {
            return new SiteRuleEvaluations(blockedPatterns, allBlocked, exactBlocked, wholeSiteBlocked, allowedDomains);
        }

        Dictionary<string, long> domainUsage;
        lock (_browserGate)
        {
            domainUsage = new Dictionary<string, long>(_browserDomains, StringComparer.OrdinalIgnoreCase);
        }

        var serverNowMs = _syncEngine.ServerNowMs();
        foreach (var rule in rules.Values)
        {
            if (string.IsNullOrWhiteSpace(rule.Domain)) continue;
            var domain = rule.Domain.Trim();
            var domainLower = domain.ToLowerInvariant();
            var usedMs = domainUsage.TryGetValue(domainLower, out var ms) ? ms : 0L;
            if (_enforcement.IsSiteBlockedByRule(snapshot, domainLower, usedMs, serverNowMs))
            {
                allBlocked.Add(domainLower);
                blockedPatterns.Add(new BrowserPolicyManager.BrowserSiteRulePattern(domain, rule.ExactHost));
                if (rule.ExactHost)
                {
                    exactBlocked.Add(domain);
                }
                else
                {
                    wholeSiteBlocked.Add(domain);
                }
            }
            else if (!rule.Blocked)
            {
                allowedDomains.Add(domain);
            }
        }

        return new SiteRuleEvaluations(blockedPatterns, allBlocked, exactBlocked, wholeSiteBlocked, allowedDomains);
    }

    private HashSet<string> GetSiteRuleBlockedDomains(ControlSnapshotV2 snapshot) =>
        EvaluateSiteRuleLists(snapshot).AllBlockedRaw;

    private JsonObject BuildBrowserProtectionJson()
    {
        var currentRevision = _syncEngine.LastValidSnapshot?.RevisionId ?? "";
        var inputs = _pipeHost.GetBrowserProtectionInputs(currentRevision);
        var map = new JsonObject();
        foreach (var browser in SupportedBrowsers)
        {
            var osPolicyOk = string.Equals(browser, "firefox", StringComparison.OrdinalIgnoreCase)
                ? _lastContentFilterResult.FirefoxPolicyOk
                : _lastContentFilterResult.ChromiumPolicyOk;
            inputs.TryGetValue(browser, out var state);
            var status = AgentPipeHost.ComputeBrowserProtectionStatus(
                osPolicyOk,
                state?.Connected == true,
                state?.AckedCurrentRevision == true);
            map[browser] = status;
        }
        return map;
    }

    private JsonObject BuildSecurityRuntimePayload(bool healthy, bool pinConfigured) =>
        new()
        {
            ["enforcementMode"] = PolicyConstants.ENFORCEMENT_FALLBACK,
            ["protectionHealthy"] = healthy,
            ["pinConfigured"] = pinConfigured,
            ["pinHashVersion"] = PinHasher.CURRENT_VERSION,
            ["browserExtensionConnected"] = _pipeHost.ConnectedNativeHosts > 0,
            ["browserProtection"] = BuildBrowserProtectionJson(),
            ["platform"] = PolicyConstants.PLATFORM_WINDOWS,
            ["updatedAt"] = Sv()
        };

    private async Task UploadSecurityRuntimeAsync()
    {
        var snap = _syncEngine.LastValidSnapshot;
        var healthy = _pipeHost.ConnectedAgents > 0;
        var pinConfigured = snap?.Pin is not null;
        var security = BuildSecurityRuntimePayload(healthy, pinConfigured);
        try
        {
            await _firebase.PatchAsync(FirebasePaths.DeviceSecurityRuntime(_deviceId), security.ToJsonString(JsonOpts), _ct);
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "security/runtime telemetry refresh failed");
        }
    }

    private async Task UploadHardeningAsync()
    {
        BrowserPolicyManager.ScrubUserLevelNativeHostHijacks();
        var standardAccount = !(_sessionIsAdmin.TryGetValue(_activeSessionId, out var isAdmin) && isAdmin);
        var report = HardeningInspector.Inspect(standardAccount);
        var adaptersArray = new JsonArray();
        foreach (var adapter in report.VpnAdapters)
        {
            adaptersArray.Add((JsonNode?)JsonValue.Create(adapter));
        }

        var payload = new JsonObject
        {
            ["bitlocker"] = report.BitLockerActive,
            ["secureBoot"] = report.SecureBootEnabled,
            ["uacEnabled"] = report.UacEnabled,
            ["standardAccount"] = report.StandardAccount,
            ["vpnAdapters"] = adaptersArray,
            ["score"] = report.Score,
            ["updatedAt"] = Sv(),
        };

        await _firebase.PutAsync(
            FirebasePaths.DeviceDiagnosticsHardening(_deviceId),
            payload.ToJsonString(JsonOpts),
            _ct);

        var newlyDetected = new List<string>();
        foreach (var adapter in report.VpnAdapters)
        {
            if (_knownVpnAdapters.Add(adapter))
            {
                newlyDetected.Add(adapter);
            }
        }

        if (newlyDetected.Count > 0)
        {
            await PushTamperEventAsync(
                "vpnAdapterDetected",
                $"VPN adapter detected: {string.Join(", ", newlyDetected)}");
        }
    }

    private async Task CaptureAndUploadSnapshotAsync()
    {
        const int maxSnapshotBase64Chars = 262_144;
        const int maxEncryptedSnapshotChars = 350_000;

        var imageBase64 = await _pipeHost.RequestScreenSnapshotAsync(TimeSpan.FromSeconds(15), _ct);
        if (string.IsNullOrEmpty(imageBase64))
        {
            throw new InvalidOperationException("Screen snapshot timed out or returned empty");
        }

        if (imageBase64.Length > maxSnapshotBase64Chars)
        {
            throw new InvalidOperationException(
                $"Screen snapshot exceeds RTDB size limit ({imageBase64.Length} > {maxSnapshotBase64Chars} chars base64)");
        }

        var now = _syncEngine.ServerNowMs();
        var expiresAt = now + 5 * 60_000L;

        // If a parent X25519 public key exists at devices/{id}/e2eeKeys, encrypt raw JPEG
        // bytes using E2eeCrypto (HKDF salt=32 zeros, info="GuardPulse-E2EE-v1") with flat
        // unpadded base64url fields.
        string? selectedKid = null;
        byte[]? selectedPubKey = null;
        try
        {
            var keysJson = await _firebase.GetAsync(FirebasePaths.DeviceE2eeKeys(_deviceId), _ct);
            if (!string.IsNullOrWhiteSpace(keysJson) && keysJson.Trim() != "null")
            {
                using var doc = JsonDocument.Parse(keysJson);
                if (doc.RootElement.ValueKind == JsonValueKind.Object)
                {
                    var latestUpdatedAt = long.MinValue;
                    foreach (var prop in doc.RootElement.EnumerateObject())
                    {
                        if (prop.Value.ValueKind != JsonValueKind.Object)
                        {
                            continue;
                        }

                        var pubKeyB64 = GetString(prop.Value, "pubKey");
                        if (string.IsNullOrWhiteSpace(pubKeyB64))
                        {
                            continue;
                        }

                        try
                        {
                            var pubKeyBytes = DecodeBase64OrBase64Url(pubKeyB64);
                            if (pubKeyBytes.Length != E2eeCrypto.KeySizeBytes)
                            {
                                continue;
                            }

                            var updatedAt = GetLong(prop.Value, "updatedAt");
                            if (updatedAt >= latestUpdatedAt)
                            {
                                latestUpdatedAt = updatedAt;
                                selectedKid = prop.Name;
                                selectedPubKey = pubKeyBytes;
                            }
                        }
                        catch (FormatException)
                        {
                            // skip malformed key entry
                        }
                    }
                }
            }
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger.LogDebug(ex, "Could not read e2eeKeys; falling back to plaintext snapshot");
        }

        JsonObject payload;
        if (selectedKid is not null && selectedPubKey is not null)
        {
            var rawJpegBytes = Convert.FromBase64String(imageBase64);
            var envelope = E2eeCrypto.EncryptCanonical(rawJpegBytes, selectedPubKey);
            var encUrl = envelope.Enc;
            var ivUrl = envelope.Iv;
            var epkUrl = envelope.Epk;
            if (encUrl.Length > maxEncryptedSnapshotChars)
            {
                throw new InvalidOperationException(
                    $"Encrypted screen snapshot exceeds RTDB size limit ({encUrl.Length} > {maxEncryptedSnapshotChars} chars base64url)");
            }

            payload = new JsonObject
            {
                ["enc"] = encUrl,
                ["iv"] = ivUrl,
                ["epk"] = epkUrl,
                ["kid"] = selectedKid,
                ["alg"] = "X25519-HKDF-SHA256-AES-256-GCM",
                ["v"] = 1,
                ["capturedAt"] = now,
                ["expiresAt"] = expiresAt,
            };
        }
        else
        {
            payload = new JsonObject
            {
                ["imageBase64"] = imageBase64,
                ["capturedAt"] = now,
                ["expiresAt"] = expiresAt,
            };
        }

        await _firebase.PutAsync(
            FirebasePaths.DeviceDiagnosticsSnapshot(_deviceId),
            payload.ToJsonString(JsonOpts),
            _ct);
        _logger.LogInformation("Uploaded screen snapshot ({Mode}, {Bytes} chars base64)",
            selectedKid is not null ? $"e2ee:{selectedKid}" : "plaintext",
            imageBase64.Length);
    }

    private readonly HashSet<string> _sentWarningToastsToday = new(StringComparer.OrdinalIgnoreCase);
    private string? _warningToastsDayKey;

    private static string ToBase64Url(byte[] bytes) =>
        Convert.ToBase64String(bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_');

    private static byte[] DecodeBase64OrBase64Url(string input)
    {
        var s = input.Trim().Replace('-', '+').Replace('_', '/');
        switch (s.Length % 4)
        {
            case 2: s += "=="; break;
            case 3: s += "="; break;
        }
        return Convert.FromBase64String(s);
    }

    private void RebuildFastBlockedAppSet(ControlSnapshotV2? snapshot)
    {
        var set = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        if (snapshot is not null)
        {
            var serverNow = _syncEngine.ServerNowMs();
            if (!_enforcement.SafeModeActive(snapshot, serverNow))
            {
                var apps = snapshot.EffectiveApps();
                foreach (var (appKey, rule) in apps)
                {
                    if (rule.ManualBlocked
                        || (rule.DailyLimitMinutes is int mins && _ledger.EffectiveUsageMsToday(appKey) >= (long)mins * 60_000L)
                        || (rule.SessionLimitMinutes is int smins && _sessions.EffectiveSessionMs(appKey, NowMs()) >= (long)smins * 60_000L))
                    {
                        set.Add(appKey);
                    }
                }
                foreach (var bypass in PolicyConstants.WindowsBypassPackages)
                {
                    if (!apps.ContainsKey(bypass))
                    {
                        set.Add(bypass);
                    }
                }
            }
        }
        _fastBlockedAppKeys = set;
    }

    private void OnEtwProcessStarted(int pid, int sessionId, string? imageName)
    {
        if (pid <= 0 || sessionId == 0 || string.IsNullOrWhiteSpace(imageName))
        {
            return;
        }

        var snap = _syncEngine.LastValidSnapshot;

        // Browser tamper-flag enforcement: kill managed browsers launched with
        // bypass flags (--disable-extensions, --remote-debugging-port, --proxy-server,
        // Firefox -safe-mode, etc.) while website filtering is active. Never touches ZCode.exe.
        if (IsWebsiteFilteringActive(snap))
        {
            var exeName = Path.GetFileName(imageName);
            if (!string.Equals(exeName, "ZCode.exe", StringComparison.OrdinalIgnoreCase)
                && (string.Equals(exeName, "chrome.exe", StringComparison.OrdinalIgnoreCase)
                    || string.Equals(exeName, "msedge.exe", StringComparison.OrdinalIgnoreCase)
                    || string.Equals(exeName, "brave.exe", StringComparison.OrdinalIgnoreCase)
                    || string.Equals(exeName, "vivaldi.exe", StringComparison.OrdinalIgnoreCase)
                    || string.Equals(exeName, "firefox.exe", StringComparison.OrdinalIgnoreCase)))
            {
                var cmdLine = EtwProcessMonitor.TryReadProcessCommandLine(pid);
                if (EtwProcessMonitor.IsManagedBrowserTamperLaunch(exeName, cmdLine))
                {
                    try
                    {
                        using var proc = System.Diagnostics.Process.GetProcessById(pid);
                        proc.Kill(entireProcessTree: false);
                        _logger.LogWarning("Terminated tampered browser launch pid {Pid} ({Exe})", pid, exeName);
                        _ = RunSafeAsync("browser-tamper-flag", () =>
                            PushTamperEventAsync("browserTamperFlag",
                                $"Blocked {exeName} launched with bypass command-line flags."));
                    }
                    catch (Exception ex)
                    {
                        _logger.LogDebug(ex, "Could not terminate tampered browser pid {Pid} ({Exe})", pid, exeName);
                    }
                    return;
                }
            }
        }

        var blocked = _fastBlockedAppKeys;
        if (blocked.Count == 0)
        {
            return;
        }

        string? matchedKey = null;
        if (blocked.Contains(imageName))
        {
            matchedKey = imageName;
        }
        else
        {
            var normalized = imageName.ToLowerInvariant();
            if (blocked.Contains(normalized))
            {
                matchedKey = normalized;
            }
        }

        if (matchedKey is null)
        {
            return;
        }

        if (snap?.ExemptAdmins?.Enabled == true
            && _sessionIsAdmin.TryGetValue(sessionId, out var isAdmin)
            && isAdmin)
        {
            return;
        }

        // <10ms local enforcement: suspend directly by PID and assign Job Object.
        var handle = NativeMethods.OpenProcess(
            NativeMethods.PROCESS_SUSPEND_RESUME | NativeMethods.PROCESS_QUERY_LIMITED_INFORMATION,
            false, pid);
        if (handle != IntPtr.Zero)
        {
            try
            {
                _ = NativeMethods.NtSuspendProcess(handle);
            }
            finally
            {
                NativeMethods.CloseHandle(handle);
            }
        }
        _suspender.TryAssignToJobObject(matchedKey, pid);
        _suspender.SuspendProcessesForApp(matchedKey);
        _pipeHost.BroadcastLock(matchedKey, LabelFor(matchedKey), "manualBlocked", sessionId);
        _logger.LogInformation("ETW fast-suspended pid {Pid} ({Image}) in session {Session}", pid, imageName, sessionId);
    }

    private void ScheduleBackgroundControlApply(ControlSnapshotV2 snapshot)
    {
        lock (_controlBgGate)
        {
            _controlBgSnapshot = snapshot;
            Interlocked.Exchange(ref _controlBgDirty, 1);
            if (Interlocked.CompareExchange(ref _controlBgRunning, 1, 0) != 0)
            {
                return;
            }
        }

        _ = Task.Run(() =>
        {
            try
            {
                while (Interlocked.Exchange(ref _controlBgDirty, 0) == 1)
                {
                    ControlSnapshotV2? snap;
                    lock (_controlBgGate)
                    {
                        snap = _controlBgSnapshot;
                    }
                    if (snap is null) continue;

                    var pinHash = snap.Pin is { } p ? $"{p.Version}:{p.Iterations}:{p.Salt}:{p.Hash}" : "";
                    if (!string.Equals(pinHash, _lastAppliedPinHash, StringComparison.Ordinal))
                    {
                        MirrorUninstallPin(snap);
                        _lastAppliedPinHash = pinHash;
                    }

                    var contentHash = ComputeContentConfigHash(snap);
                    if (!string.Equals(contentHash, _lastAppliedContentHash, StringComparison.Ordinal))
                    {
                        var applyResult = ApplyContentFilterHosts(snap);
                        if (applyResult.AllRequiredOk)
                        {
                            _lastAppliedContentHash = contentHash;
                        }
                        _ = RunSingleFlightAsync("security-runtime", _securityRuntimeGate, UploadSecurityRuntimeAsync);
                    }

                    var disableTaskMgr = snap.DisableTaskManager?.Enabled == true;
                    if (_lastAppliedTaskMgrDisabled != disableTaskMgr)
                    {
                        BrowserPolicyManager.ApplyTaskManagerPolicy(disableTaskMgr, _sessionIsAdmin);
                        _lastAppliedTaskMgrDisabled = disableTaskMgr;
                    }

                    var usbBlocked = snap.GuardFlags?.BlockUsbExecution == true;
                    if (_lastAppliedUsbBlocked != usbBlocked)
                    {
                        PortableAppGuard.ApplyUsbExecuteRegistryPolicy(usbBlocked);
                        _lastAppliedUsbBlocked = usbBlocked;
                    }

                    WritePolicyCache(snap);
                }
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "Background control apply failed");
            }
            finally
            {
                Interlocked.Exchange(ref _controlBgRunning, 0);
            }
        });
    }

    private string ComputeContentConfigHash(ControlSnapshotV2 snapshot)
    {
        var cf = snapshot.ContentFilter;
        var gf = snapshot.GuardFlags;
        var custom = snapshot.CustomBlockedDomains?.Domains ?? Array.Empty<string>();
        var eval = EvaluateSiteRuleLists(snapshot);
        var siteBlocked = eval.BlockedPatterns
            .Select(p => $"{p.Raw.Trim()}:{(p.ExactHost ? "exact" : "whole")}")
            .OrderBy(d => d, StringComparer.OrdinalIgnoreCase);
        var siteAllowed = eval.AllowedDomains.OrderBy(d => d, StringComparer.OrdinalIgnoreCase);
        return string.Join("|",
            cf?.Social == true ? "S1" : "S0",
            cf?.Gambling == true ? "G1" : "G0",
            cf?.Adult == true ? "A1" : "A0",
            cf?.Gaming == true ? "M1" : "M0",
            gf?.SafeSearch == true ? "SS1" : "SS0",
            gf?.DnsProxy == true ? "DP1" : "DP0",
            gf?.WebsiteAllowlistOnly == true ? "AO1" : "AO0",
            gf?.BlockOtherExtensions == true ? "BE1" : "BE0",
            gf?.BlockUnsupportedBrowsers == true ? "BU1" : "BU0",
            string.Join(",", custom.OrderBy(c => c, StringComparer.OrdinalIgnoreCase)),
            string.Join(",", siteBlocked),
            string.Join(",", siteAllowed));
    }

    private ExtensionPolicyPayload? BuildExtensionPolicyPayload()
    {
        var snapshot = _syncEngine.LastValidSnapshot;
        if (snapshot is null)
        {
            return null;
        }

        var blocklistDir = Path.Combine(AppContext.BaseDirectory, "content-blocklists");
        var filter = snapshot.ContentFilter;
        var categories = new Dictionary<string, IEnumerable<string>>();
        if (filter is { Social: true }) categories["social"] = HostsFileRewriter.LoadDomains(blocklistDir, "social");
        if (filter is { Gambling: true }) categories["gambling"] = HostsFileRewriter.LoadDomains(blocklistDir, "gambling");
        if (filter is { Adult: true }) categories["adult"] = HostsFileRewriter.LoadDomains(blocklistDir, "adult");
        if (filter is { Gaming: true }) categories["gaming"] = HostsFileRewriter.LoadDomains(blocklistDir, "gaming");

        var customUrls = snapshot.CustomBlockedDomains?.Domains ?? Array.Empty<string>();
        var siteEval = EvaluateSiteRuleLists(snapshot);
        var exactSiteUrls = customUrls.Concat(siteEval.ExactBlockedRaw).Distinct(StringComparer.OrdinalIgnoreCase).ToList();
        var wholeSiteUrls = siteEval.WholeSiteBlockedRaw;
        var effectiveCustomUrls = exactSiteUrls.Concat(wholeSiteUrls).Distinct(StringComparer.OrdinalIgnoreCase).ToList();
        var curatedCategories = categories.Values.SelectMany(v => v).ToList();
        var (tabExactDomains, tabDomains, tabPaths) =
            BrowserPolicyManager.BuildTabRules(exactSiteUrls, wholeSiteUrls, curatedCategories);
        var blockPagePort = _blockPageServer?.IsRunning == true ? _blockPageServer.Port : 0;

        var contentFilterIds = new List<string>(categories.Count);
        foreach (var key in categories.Keys)
        {
            contentFilterIds.Add(key);
        }

        var siteRulesPayload = new Dictionary<string, ExtensionSiteRulePayload>(StringComparer.OrdinalIgnoreCase);
        if (snapshot.SiteRules is { Count: > 0 } rawSiteRules)
        {
            foreach (var rule in rawSiteRules.Values)
            {
                if (string.IsNullOrWhiteSpace(rule.Domain)) continue;
                var domain = rule.Domain.Trim().ToLowerInvariant();
                siteRulesPayload[domain] = new ExtensionSiteRulePayload(
                    Blocked: rule.Blocked,
                    DailyLimitMinutes: rule.DailyLimitMinutes,
                    StartMinute: rule.StartMinute,
                    EndMinute: rule.EndMinute);
            }
        }

        return new ExtensionPolicyPayload(
            T: "policy",
            RevisionId: snapshot.RevisionId ?? "",
            ExactDomains: tabExactDomains,
            Domains: tabDomains,
            Paths: tabPaths,
            SiteRules: siteRulesPayload,
            ContentFilter: contentFilterIds,
            SafeSearch: snapshot.GuardFlags?.SafeSearch == true,
            BlockYoutubeShorts: effectiveCustomUrls.Any(u => u.Contains("youtube.com/shorts", StringComparison.OrdinalIgnoreCase)),
            BlockedYoutubeChannels: Array.Empty<string>(),
            BlockPagePort: blockPagePort,
            AllowDomains: siteEval.AllowedDomains,
            WebsiteAllowlistOnly: snapshot.GuardFlags?.WebsiteAllowlistOnly == true);
    }

    private void BroadcastCurrentTabRulesWithExtensionState()
    {
        try
        {
            var extensionConnected = _pipeHost.HasAnyConnectedNativeHost;
            _pipeHost.BroadcastTabRules(
                _lastTabExactDomains,
                _lastTabDomains,
                _lastTabPaths,
                _lastTabBlockPagePort,
                extensionConnected);
            TryWriteText(Path.Combine(_stateDir, "block-rules.json"),
                JsonSerializer.Serialize(
                    new BlockRulesFile(
                        _lastTabExactDomains,
                        _lastTabDomains,
                        _lastTabPaths,
                        _lastTabBlockPagePort,
                        extensionConnected),
                    ServiceJsonContext.Relaxed.BlockRulesFile));
        }
        catch (Exception ex)
        {
            _logger.LogDebug(ex, "TabRules extensionConnected rebroadcast failed");
        }
    }

    private void OnNativeHostConnected(string browser)
    {
        if (_nativeHostDisconnectTimers.TryRemove(browser, out var pendingCts))
        {
            pendingCts.Cancel();
            pendingCts.Dispose();
        }

        // Permanent OS baseline: NEVER clear URLBlocklist / WebsiteFilter when NativeHost connects.
        _logger.LogInformation("Verified browser MV3 extension connected for {Browser}; keeping OS baseline policies active and notifying session agent", browser);
        BroadcastCurrentTabRulesWithExtensionState();
        _ = RunSingleFlightAsync("security-runtime", _securityRuntimeGate, UploadSecurityRuntimeAsync);
    }

    private void OnNativeHostPolicyAcked(string browser, string revision)
    {
        _logger.LogDebug("Verified browser MV3 extension acked policy revision {Revision} for {Browser}", revision, browser);
        _ = RunSingleFlightAsync("security-runtime", _securityRuntimeGate, UploadSecurityRuntimeAsync);
    }

    private void OnNativeHostDisconnected(string browser)
    {
        BroadcastCurrentTabRulesWithExtensionState();

        var graceCts = CancellationTokenSource.CreateLinkedTokenSource(_ct);
        if (_nativeHostDisconnectTimers.TryRemove(browser, out var oldCts))
        {
            oldCts.Cancel();
            oldCts.Dispose();
        }
        _nativeHostDisconnectTimers[browser] = graceCts;

        _ = Task.Run(async () =>
        {
            try
            {
                await Task.Delay(NativeHostDisconnectGrace, graceCts.Token).ConfigureAwait(false);
            }
            catch (OperationCanceledException)
            {
                return;
            }
            finally
            {
                if (_nativeHostDisconnectTimers.TryGetValue(browser, out var current) && ReferenceEquals(current, graceCts))
                {
                    _nativeHostDisconnectTimers.TryRemove(browser, out _);
                }
                graceCts.Dispose();
            }

            if (_pipeHost.ConnectedExtensionBrowsers.Contains(browser))
            {
                return;
            }

            var snap = _syncEngine.LastValidSnapshot;
            if (snap is null)
            {
                return;
            }

            var exeName = browser switch
            {
                "edge" => "msedge.exe",
                _ => browser.EndsWith(".exe", StringComparison.OrdinalIgnoreCase) ? browser : browser + ".exe"
            };

            // Always ensure OS baseline policies remain applied and refresh telemetry.
            var applyResult = ApplyContentFilterHosts(snap);
            if (applyResult.AllRequiredOk)
            {
                _lastAppliedContentHash = ComputeContentConfigHash(snap);
            }
            _ = RunSingleFlightAsync("security-runtime", _securityRuntimeGate, UploadSecurityRuntimeAsync);

            // Never emit extensionTamper or suspend on normal browser exit.
            if (!IsBrowserProcessRunning(exeName))
            {
                _logger.LogDebug("Browser MV3 extension disconnected for {Browser}, but {Exe} is not running; skipping tamper event", browser, exeName);
                return;
            }

            _logger.LogWarning("Browser MV3 extension disconnected for {Browser} while {Exe} is still running; OS fallback re-applied", browser, exeName);

            _ = RunSafeAsync("extension-tamper", () =>
                PushTamperEventAsync("extensionTamper",
                    $"Browser extension disconnected unexpectedly in {browser}; OS fallback re-applied."));

            // Safety gate: aggressive browser suspend/close on missing extension heartbeat
            // is ONLY armed when a real store extension is force-installed. Before CWS/Edge
            // publishing, stay in safe standby so users are never locked out of browsers.
            if (!_extensionWatchdogArmed && !BrowserPolicyManager.IsExtensionForceInstallActive())
            {
                _logger.LogDebug("Browser MV3 extension disconnected for {Browser}, but extension-heartbeat watchdog is in safe standby; keeping OS baseline policies active", browser);
                return;
            }

            if (snap.GuardFlags?.StrictBrowserGuard == true)
            {
                _suspender.SuspendProcessesForApp(exeName);
                _pipeHost.BroadcastLock(exeName, browser, "extensionTamper");
            }
        });
    }

    private static bool IsBrowserProcessRunning(string exeName)
    {
        var processName = exeName.EndsWith(".exe", StringComparison.OrdinalIgnoreCase)
            ? exeName[..^4]
            : exeName;
        if (string.IsNullOrWhiteSpace(processName)) return false;
        try
        {
            var procs = System.Diagnostics.Process.GetProcessesByName(processName);
            var running = procs.Length > 0;
            foreach (var p in procs) p.Dispose();
            return running;
        }
        catch
        {
            return false;
        }
    }

    private void OnNativeHostUsageBatch(string browser, IReadOnlyList<NativeHostUsageEntry> entries)
    {
        lock (_browserGate)
        {
            var dayKey = LocalDayKey();
            if (!string.Equals(_browserDomainDayKey, dayKey, StringComparison.Ordinal))
            {
                _browserDomainDayKey = dayKey;
                _browserDomains.Clear();
            }

            foreach (var entry in entries)
            {
                var domain = entry.Domain.Trim().ToLowerInvariant();
                if (string.IsNullOrEmpty(domain) || entry.Ms <= 0) continue;
                _browserDomains[domain] = Math.Min(_browserDomains.GetValueOrDefault(domain) + entry.Ms, 86_400_000L);
            }
            _browserUploadPending = true;
        }
    }

    private async Task PruneExpiredSnapshotAsync(long nowMs)
    {
        try
        {
            var path = FirebasePaths.DeviceDiagnosticsSnapshot(_deviceId);
            var json = await _firebase.GetAsync(path, _ct);
            if (string.IsNullOrWhiteSpace(json) || json.Trim() == "null")
            {
                return;
            }

            using var doc = JsonDocument.Parse(json);
            if (doc.RootElement.ValueKind != JsonValueKind.Object)
            {
                return;
            }

            var expiresAt = GetLong(doc.RootElement, "expiresAt");
            if (expiresAt > 0 && expiresAt < nowMs)
            {
                var patch = new JsonObject { [path] = null };
                await _firebase.PatchAsync("", patch.ToJsonString(JsonOpts), _ct);
                _logger.LogInformation("Pruned expired diagnostics snapshot");
            }
        }
        catch (Exception ex) when (ex is not OperationCanceledException)
        {
            _logger.LogDebug(ex, "Snapshot prune check failed");
        }
    }

    private Task HandleUnlockStreamAsync(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw) || raw.Trim() == "null") return Task.CompletedTask;
        // Malformed SSE payloads must not become unobserved task exceptions.
        return RunSafeAsync("unlock-stream-json", () => HandleUnlockJsonAsync(raw));
    }

    private Task HandlePairStreamAsync(string? raw)
    {
        if (string.IsNullOrEmpty(_ownerUid) && !string.IsNullOrWhiteSpace(raw) && raw.Trim() != "null")
        {
            _ = RunSafeAsync("pairing-stream", PollPairRequestsAsync);
        }
        return Task.CompletedTask;
    }

    private Task HandleCommandsStreamAsync(string? raw)
    {
        if (string.IsNullOrWhiteSpace(raw) || raw.Trim() == "null") return Task.CompletedTask;
        return RunSafeAsync("commands-stream-json", () => HandleCommandsJsonAsync(raw));
    }

    private async Task IntervalLoopAsync(string name, TimeSpan interval, Func<Task> body)
    {
        while (!_ct.IsCancellationRequested)
        {
            try
            {
                await body();
            }
            catch (OperationCanceledException) when (_ct.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "{Name} iteration failed", name);
            }

            try
            {
                await Task.Delay(interval, _ct);
            }
            catch (OperationCanceledException)
            {
                break;
            }
        }
    }

    private static void TryWriteText(string path, string contents)
    {
        try
        {
            // Atomic: block-rules.json is read on demand by the session agent;
            // a torn write there could parse garbage as the active rules.
            GuardPulse.Agent.Core.AtomicFile.WriteAllText(path, contents);
        }
        catch
        {
            // marker only; not load-bearing
        }
    }

    /// <summary>{".sv":"timestamp"} - lets Firebase fill server time.</summary>
    private static JsonNode Sv() => new JsonObject { [".sv"] = "timestamp" };

    private static readonly JsonSerializerOptions JsonOpts = ServiceJsonContext.RelaxedOptions;

    private static string GetString(JsonElement element, params string[] names)
    {
        if (element.ValueKind != JsonValueKind.Object)
        {
            return "";
        }

        foreach (var name in names)
        {
            if (element.TryGetProperty(name, out var value) && value.ValueKind == JsonValueKind.String)
            {
                return value.GetString() ?? "";
            }
        }

        foreach (var property in element.EnumerateObject())
        {
            foreach (var name in names)
            {
                if (string.Equals(property.Name, name, StringComparison.OrdinalIgnoreCase)
                    && property.Value.ValueKind == JsonValueKind.String)
                {
                    return property.Value.GetString() ?? "";
                }
            }
        }

        return "";
    }

    private static long GetLong(JsonElement element, params string[] names)
    {
        if (element.ValueKind != JsonValueKind.Object)
        {
            return 0;
        }

        foreach (var name in names)
        {
            if (element.TryGetProperty(name, out var value)
                && value.ValueKind == JsonValueKind.Number
                && value.TryGetInt64(out var parsed))
            {
                return parsed;
            }
        }

        foreach (var property in element.EnumerateObject())
        {
            foreach (var name in names)
            {
                if (string.Equals(property.Name, name, StringComparison.OrdinalIgnoreCase)
                    && property.Value.ValueKind == JsonValueKind.Number
                    && property.Value.TryGetInt64(out var parsed))
                {
                    return parsed;
                }
            }
        }

        return 0;
    }

    private static long? GetNullableLong(JsonElement element, params string[] names)
    {
        if (element.ValueKind != JsonValueKind.Object)
        {
            return null;
        }

        foreach (var name in names)
        {
            if (element.TryGetProperty(name, out var value))
            {
                if (value.ValueKind == JsonValueKind.Number && value.TryGetInt64(out var parsed))
                {
                    return parsed;
                }

                if (value.ValueKind == JsonValueKind.Null)
                {
                    return null;
                }
            }
        }

        return null;
    }

    // Local PIN retry policy: 5 failures inside 5 minutes block further attempts for
    // 60s, doubling per consecutive lock (capped at 15 minutes); success resets state.
    // (PinRetryPolicy is not part of CONTRACTS.md, so it lives here.)
    /// <summary>
    /// PIN brute-force gate with reboot-proof strikes: the escalating strike count and
    /// block deadline persist to the state dir, so restarting the machine (a standard
    /// user can do that freely) does not hand back 5 fresh guesses per boot.
    /// </summary>
    private sealed class PinRetryGate
    {
        private const int MaxFailures = 5;
        private const long WindowMs = 5 * 60_000L;
        private const long BaseBlockMs = 60_000L;
        private const long MaxBlockMs = 15 * 60_000L;

        private readonly TimeProvider _time;
        private readonly string? _persistencePath;
        private readonly object _gate = new();
        private readonly Queue<long> _failures = new();
        private long _blockedUntilMs;
        private int _strikeCount;

        // Restore persisted strikes/deadline so a reboot (free to a standard
        // user) does not hand back fresh guesses — PersistLocked writes them,
        // so the load here is what makes the "reboot-proof" claim true. Only a
        // still-future deadline is honored: a stale one from before downtime
        // must not re-block an innocent boot.
        public PinRetryGate(TimeProvider time, string? persistencePath = null)
        {
            _time = time;
            _persistencePath = persistencePath;
            if (persistencePath == null || !File.Exists(persistencePath))
            {
                return;
            }

            try
            {
                using var doc = System.Text.Json.JsonDocument.Parse(File.ReadAllText(persistencePath));
                var root = doc.RootElement;
                if (root.TryGetProperty("strikeCount", out var strikes) && strikes.ValueKind == System.Text.Json.JsonValueKind.Number)
                {
                    _strikeCount = Math.Max(0, strikes.GetInt32());
                }

                if (root.TryGetProperty("blockedUntilMs", out var blocked) && blocked.ValueKind == System.Text.Json.JsonValueKind.Number)
                {
                    var until = blocked.GetInt64();
                    if (until > Now())
                    {
                        _blockedUntilMs = until;
                    }
                }
            }
            catch
            {
                // Corrupt state: start clean rather than bricking the PIN pad.
            }
        }

        public bool IsBlocked()
        {
            lock (_gate)
            {
                return Now() < _blockedUntilMs;
            }
        }

        /// <summary>Epoch ms when the current block ends (0 when not blocked).</summary>
        public long BlockedUntilMs()
        {
            lock (_gate)
            {
                return _blockedUntilMs > Now() ? _blockedUntilMs : 0;
            }
        }

        public void RecordFailure()
        {
            lock (_gate)
            {
                var now = Now();
                while (_failures.Count > 0 && now - _failures.Peek() > WindowMs)
                {
                    _failures.Dequeue();
                }

                _failures.Enqueue(now);
                if (_failures.Count >= MaxFailures)
                {
                    _strikeCount++;
                    var blockMs = Math.Min(BaseBlockMs << Math.Min(_strikeCount - 1, 8), MaxBlockMs);
                    _blockedUntilMs = now + blockMs;
                    _failures.Clear();
                    PersistLocked();
                }
            }
        }

        public void RecordSuccess()
        {
            lock (_gate)
            {
                _failures.Clear();
                _blockedUntilMs = 0;
                _strikeCount = 0;
                PersistLocked();
            }
        }

        private long Now() => _time.GetUtcNow().ToUnixTimeMilliseconds();

        private void PersistLocked()
        {
            if (_persistencePath == null)
            {
                return;
            }

            try
            {
                var json = JsonSerializer.Serialize(
                    new PinRetryState(_strikeCount, _blockedUntilMs),
                    ServiceJsonContext.Relaxed.PinRetryState);
                GuardPulse.Agent.Core.AtomicFile.WriteAllText(_persistencePath, json);
            }
            catch
            {
                // Persistence is best-effort; the in-memory gate still applies.
            }
        }
    }
}
