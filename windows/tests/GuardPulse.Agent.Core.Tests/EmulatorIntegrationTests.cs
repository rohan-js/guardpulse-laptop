namespace GuardPulse.Agent.Core.Tests;

using System.Net.Http;
using System.Text;
using System.Text.Json;
using System.Text.Json.Nodes;
using GuardPulse.Agent.Core;
using GuardPulse.Protocol;
using Xunit;

public sealed class EmulatorIntegrationTests
{
    private const string EmulatorEnvVar = "GUARDPULSE_RTDB_EMULATOR_URL";
    private const string BlockedAppExe = "c:\\games\\blocky.exe";
    private const string AllowedAppExe = "c:\\apps\\writer.exe";
    private const string AgentAppExe = "c:\\program files\\guardpulse\\guardpulse.agent.session.exe";

    [Fact]
    public async Task EmulatorIntegration_SyncsControlAppliesHostsAndDecidesEnforcement()
    {
        var emulatorUrl = Environment.GetEnvironmentVariable(EmulatorEnvVar);
        if (string.IsNullOrWhiteSpace(emulatorUrl))
        {
            return;
        }

        var deviceId = "e2e-" + Guid.NewGuid().ToString("N");
        var ownerUid = "owner-e2e-1";
        var tvUid = "tv-e2e-1";
        var revisionId = "rev-" + Guid.NewGuid().ToString("N");
        var nowMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();

        var secretsDir = Path.Combine(Path.GetTempPath(), "gp-e2e-secrets-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(secretsDir);

        using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(30));
        using var adminClient = new EmulatorFirebaseClient(emulatorUrl, uid: "admin", accessToken: "owner");
        using var parentClient = new EmulatorFirebaseClient(emulatorUrl, uid: ownerUid);
        using var deviceClient = new EmulatorFirebaseClient(emulatorUrl, uid: tvUid);

        var secrets = new DpapiSecretStore("secrets.bin", directory: secretsDir);
        using var syncEngine = new SyncEngine(deviceClient, secrets, deviceId, TimeProvider.System);

        try
        {
            // Seed paired device ownership metadata so RTDB rules authorize ownerUid and tvUid.
            var metaJson = new JsonObject
            {
                ["deviceId"] = deviceId,
                ["ownerUid"] = ownerUid,
                ["tvUid"] = tvUid,
                ["platform"] = PolicyConstants.PLATFORM_WINDOWS,
            }.ToJsonString();
            await adminClient.PutAsync(FirebasePaths.DeviceMeta(deviceId), metaJson, cts.Token);

            var appliedTcs = new TaskCompletionSource<ControlSnapshotV2>(TaskCreationOptions.RunContinuationsAsynchronously);
            syncEngine.ControlApplied += snapshot =>
            {
                if (snapshot.RevisionId == revisionId)
                {
                    appliedTcs.TrySetResult(snapshot);
                }
            };

            await syncEngine.StartAsync(cts.Token);

            // Record runtime sessionId so RTDB rules accept sync/applied for this session.
            var runtimeJson = new JsonObject
            {
                ["connected"] = true,
                ["sessionId"] = syncEngine.SessionId,
                ["protocolVersion"] = 2,
            }.ToJsonString();
            await deviceClient.PatchAsync($"devices/{deviceId}/sync/runtime", runtimeJson, cts.Token);

            // Parent writes control/v2 + sync/desired.
            var packageKey = Convert.ToBase64String(Encoding.UTF8.GetBytes(BlockedAppExe))
                .TrimEnd('=')
                .Replace('+', '-')
                .Replace('/', '_');

            var controlJson = new JsonObject
            {
                ["schemaVersion"] = 2,
                ["revisionId"] = revisionId,
                ["updatedAt"] = nowMs,
                ["updatedBy"] = ownerUid,
                ["safeMode"] = new JsonObject
                {
                    ["enabled"] = false,
                    ["until"] = 0,
                },
                ["apps"] = new JsonObject
                {
                    [packageKey] = new JsonObject
                    {
                        ["packageKey"] = packageKey,
                        ["packageName"] = BlockedAppExe,
                        ["manualBlocked"] = true,
                    },
                },
                ["customBlockedDomains"] = new JsonArray("blocked-example.com"),
            }.ToJsonString();

            var desiredJson = new JsonObject
            {
                ["revisionId"] = revisionId,
                ["kind"] = "appPolicy",
                ["target"] = BlockedAppExe,
                ["requestedAt"] = nowMs,
                ["requestedBy"] = ownerUid,
            }.ToJsonString();

            await parentClient.PutAsync(FirebasePaths.DeviceControlV2(deviceId), controlJson, cts.Token);
            await parentClient.PutAsync(FirebasePaths.DeviceSyncDesired(deviceId), desiredJson, cts.Token);

            var appliedSnapshot = await appliedTcs.Task.WaitAsync(TimeSpan.FromSeconds(15), cts.Token);
            Assert.Equal(revisionId, appliedSnapshot.RevisionId);
            Assert.NotNull(appliedSnapshot.CustomBlockedDomains);
            Assert.Contains("blocked-example.com", appliedSnapshot.CustomBlockedDomains!.Domains);

            // Ack enforcement back to RTDB and verify sync/applied persisted.
            await syncEngine.NotifyEnforcementAppliedAsync(appliedSnapshot.RevisionId);
            var ackRaw = await parentClient.GetAsync(FirebasePaths.DeviceSyncApplied(deviceId), cts.Token);
            var ackNode = JsonNode.Parse(ackRaw)?.AsObject();
            Assert.NotNull(ackNode);
            Assert.Equal(revisionId, ackNode!["revisionId"]?.GetValue<string>());
            Assert.Equal("applied", ackNode["status"]?.GetValue<string>());
            Assert.Equal(syncEngine.SessionId, ackNode["sessionId"]?.GetValue<string>());

            // Verify HostsFileRewriter output from synced customBlockedDomains.
            var block = HostsFileRewriter.BuildBlock(new Dictionary<string, IEnumerable<string>>
            {
                ["custom"] = appliedSnapshot.CustomBlockedDomains.Domains,
            });
            var hostsOutput = HostsFileRewriter.ApplyBlock("127.0.0.1 localhost\n", block);
            Assert.Contains(HostsFileRewriter.BeginMarker, hostsOutput);
            Assert.Contains("0.0.0.0 blocked-example.com", hostsOutput);
            Assert.Contains(HostsFileRewriter.EndMarker, hostsOutput);

            // Verify EnforcementEngine.Decide verdict for blocked vs allowed app.
            var ledger = new UsageLedger(secretsDir, TimeProvider.System);
            var unlocks = new OneVisitUnlocks(secretsDir, TimeProvider.System);
            var enforcement = new EnforcementEngine(TimeProvider.System);

            var blockedDecision = enforcement.Decide(appliedSnapshot, BlockedAppExe, ledger, unlocks, AgentAppExe);
            Assert.True(blockedDecision.Locked);
            Assert.Equal(PolicyConstants.BLOCK_REASON_MANUAL, blockedDecision.Reason);

            var allowedDecision = enforcement.Decide(appliedSnapshot, AllowedAppExe, ledger, unlocks, AgentAppExe);
            Assert.False(allowedDecision.Locked);
        }
        finally
        {
            cts.Cancel();
            try
            {
                await adminClient.PutAsync($"devices/{deviceId}", "null", CancellationToken.None);
            }
            catch
            {
                // best effort cleanup
            }
            try
            {
                Directory.Delete(secretsDir, recursive: true);
            }
            catch
            {
                // best effort cleanup
            }
        }
    }

    private sealed class EmulatorFirebaseClient : IFirebaseClient
    {
        private static readonly HttpClient Http = new() { Timeout = Timeout.InfiniteTimeSpan };
        private readonly string _baseUrl;
        private readonly string _uid;
        private readonly string? _accessToken;
        private readonly string _authToken;

        public EmulatorFirebaseClient(string baseUrl, string uid, string? accessToken = null)
        {
            _baseUrl = baseUrl;
            _uid = uid;
            _accessToken = accessToken;
            _authToken = BuildUnsignedEmulatorJwt(uid);
        }

        public string? Uid { get; private set; }

        public Task SignInAsync(CancellationToken ct)
        {
            Uid = _uid;
            return Task.CompletedTask;
        }

        public Task<long> FetchServerTimeOffsetMsAsync(CancellationToken ct) => Task.FromResult(0L);

        public Task<string> GetAsync(string path, CancellationToken ct) =>
            SendAsync(HttpMethod.Get, path, null, ct);

        public Task PutAsync(string path, string json, CancellationToken ct) =>
            SendAsync(HttpMethod.Put, path, json, ct);

        public Task PatchAsync(string path, string json, CancellationToken ct) =>
            SendAsync(HttpMethod.Patch, path, json, ct);

        public Task<IDisposable> StreamAsync(
            string path,
            Action<string?> onData,
            Action<Exception> onError,
            CancellationToken ct,
            Action? onActivity = null)
        {
            var streamCts = CancellationTokenSource.CreateLinkedTokenSource(ct);
            _ = Task.Run(() => RunStreamAsync(path, onData, onError, streamCts.Token, onActivity), CancellationToken.None);
            return Task.FromResult<IDisposable>(new StreamHandle(streamCts));
        }

        public void Dispose()
        {
        }

        private async Task<string> SendAsync(HttpMethod method, string path, string? json, CancellationToken ct)
        {
            using var request = new HttpRequestMessage(method, BuildUrl(path));
            if (json != null)
            {
                request.Content = new StringContent(json, Encoding.UTF8, "application/json");
            }

            using var timeoutCts = CancellationTokenSource.CreateLinkedTokenSource(ct);
            timeoutCts.CancelAfter(TimeSpan.FromSeconds(15));
            using var response = await Http.SendAsync(request, timeoutCts.Token).ConfigureAwait(false);
            var body = await response.Content.ReadAsStringAsync(timeoutCts.Token).ConfigureAwait(false);
            if (!response.IsSuccessStatusCode)
            {
                throw new HttpRequestException(
                    $"Emulator {method} {path} failed ({(int)response.StatusCode}): {body}",
                    null,
                    response.StatusCode);
            }

            return body;
        }

        private async Task RunStreamAsync(
            string path,
            Action<string?> onData,
            Action<Exception> onError,
            CancellationToken ct,
            Action? onActivity)
        {
            while (!ct.IsCancellationRequested)
            {
                try
                {
                    using var request = new HttpRequestMessage(HttpMethod.Get, BuildUrl(path));
                    request.Headers.Accept.ParseAdd("text/event-stream");
                    using var response = await Http.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, ct).ConfigureAwait(false);
                    if (!response.IsSuccessStatusCode)
                    {
                        throw new HttpRequestException($"Emulator SSE {path} failed ({(int)response.StatusCode}).", null, response.StatusCode);
                    }

                    onActivity?.Invoke();
                    using var stream = await response.Content.ReadAsStreamAsync(ct).ConfigureAwait(false);
                    using var reader = new StreamReader(stream, new UTF8Encoding(encoderShouldEmitUTF8Identifier: false));

                    JsonNode? root = null;
                    string? eventName = null;
                    var dataLines = new List<string>();

                    while (!ct.IsCancellationRequested)
                    {
                        var line = await reader.ReadLineAsync(ct).ConfigureAwait(false);
                        if (line == null)
                        {
                            break;
                        }

                        onActivity?.Invoke();
                        if (line.Length == 0)
                        {
                            if (dataLines.Count > 0)
                            {
                                var name = eventName ?? "message";
                                var data = string.Join('\n', dataLines);
                                eventName = null;
                                dataLines.Clear();

                                if (name is "put" or "patch")
                                {
                                    RtdbFirebaseClient.MergePayload(name == "patch", data, ref root);
                                    onData(root?.ToJsonString());
                                }
                            }
                            continue;
                        }

                        if (line.StartsWith("event:", StringComparison.Ordinal))
                        {
                            eventName = line["event:".Length..].Trim();
                        }
                        else if (line.StartsWith("data:", StringComparison.Ordinal))
                        {
                            dataLines.Add(line["data:".Length..].TrimStart());
                        }
                    }
                }
                catch (OperationCanceledException) when (ct.IsCancellationRequested)
                {
                    break;
                }
                catch (Exception ex)
                {
                    onError(ex);
                }

                try
                {
                    await Task.Delay(250, ct).ConfigureAwait(false);
                }
                catch (OperationCanceledException)
                {
                    break;
                }
            }
        }

        private string BuildUrl(string path)
        {
            var uri = new UriBuilder(_baseUrl);
            var existingQuery = uri.Query.TrimStart('?');
            var basePath = uri.Path.TrimEnd('/');
            var segments = path.Split('/', StringSplitOptions.RemoveEmptyEntries)
                .Select(Uri.EscapeDataString);
            var joined = string.Join('/', segments);
            uri.Path = string.IsNullOrEmpty(joined) ? $"{basePath}/.json" : $"{basePath}/{joined}.json";

            var authParam = _accessToken != null
                ? $"access_token={Uri.EscapeDataString(_accessToken)}"
                : $"auth={Uri.EscapeDataString(_authToken)}";
            uri.Query = string.IsNullOrEmpty(existingQuery) ? authParam : $"{existingQuery}&{authParam}";
            return uri.Uri.ToString();
        }

        private static string BuildUnsignedEmulatorJwt(string uid)
        {
            var now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
            var header = Base64Url("""{"alg":"none","typ":"JWT"}""");
            var payload = Base64Url(JsonSerializer.Serialize(new Dictionary<string, object>
            {
                ["iss"] = "https://securetoken.google.com/guardpulse-parental-control-test",
                ["aud"] = "guardpulse-parental-control-test",
                ["auth_time"] = now,
                ["user_id"] = uid,
                ["sub"] = uid,
                ["iat"] = now,
                ["exp"] = now + 3600,
                ["firebase"] = new Dictionary<string, object>
                {
                    ["sign_in_provider"] = "anonymous",
                },
            }));
            return $"{header}.{payload}.";
        }

        private static string Base64Url(string value) =>
            Convert.ToBase64String(Encoding.UTF8.GetBytes(value))
                .TrimEnd('=')
                .Replace('+', '-')
                .Replace('/', '_');

        private sealed class StreamHandle(CancellationTokenSource cts) : IDisposable
        {
            public void Dispose()
            {
                cts.Cancel();
                cts.Dispose();
            }
        }
    }
}
