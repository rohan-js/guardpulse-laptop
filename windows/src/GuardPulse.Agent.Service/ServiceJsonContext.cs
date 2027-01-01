namespace GuardPulse.Agent.Service;

using System.Collections.Generic;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;

/// <summary>
/// Source-generated JSON serialization context for <c>GuardPulse.Agent.Service</c>.
/// Eliminates all reflection-based serialization so the service builds with zero
/// IL2026/IL3050 trimming/AOT warnings.
/// </summary>
[JsonSourceGenerationOptions(
    PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase,
    DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull)]
[JsonSerializable(typeof(DeviceIdentityJson))]
[JsonSerializable(typeof(DeviceInfoReply))]
[JsonSerializable(typeof(ErrorReply))]
[JsonSerializable(typeof(TabRulesReply))]
[JsonSerializable(typeof(TabRulesBroadcast))]
[JsonSerializable(typeof(BlockRulesFile))]
[JsonSerializable(typeof(LockBroadcast))]
[JsonSerializable(typeof(SimpleTypeBroadcast))]
[JsonSerializable(typeof(PinStateBroadcast))]
[JsonSerializable(typeof(PairedStateBroadcast))]
[JsonSerializable(typeof(ActivityBroadcast))]
[JsonSerializable(typeof(WarningToastBroadcast))]
[JsonSerializable(typeof(ShowMessageBroadcast))]
[JsonSerializable(typeof(FocusStateBroadcast))]
[JsonSerializable(typeof(CaptureSnapshotBroadcast))]
[JsonSerializable(typeof(ExtensionPolicyPayload))]
[JsonSerializable(typeof(ExtensionSiteRulePayload))]
[JsonSerializable(typeof(IReadOnlyDictionary<string, ExtensionSiteRulePayload>))]
[JsonSerializable(typeof(Dictionary<string, ExtensionSiteRulePayload>))]
[JsonSerializable(typeof(WatchdogPingReply))]
[JsonSerializable(typeof(PinRetryState))]
[JsonSerializable(typeof(PolicyOwnershipSnapshot))]
[JsonSerializable(typeof(RegistryValueBackup))]
[JsonSerializable(typeof(RegistrySubKeyBackup))]
[JsonSerializable(typeof(Dictionary<string, RegistryValueBackup>))]
[JsonSerializable(typeof(Dictionary<string, RegistrySubKeyBackup>))]
[JsonSerializable(typeof(string[]))]
[JsonSerializable(typeof(JsonObject))]
[JsonSerializable(typeof(JsonArray))]
[JsonSerializable(typeof(JsonNode))]
[JsonSerializable(typeof(JsonElement))]
internal partial class ServiceJsonContext : JsonSerializerContext
{
    public static readonly JsonSerializerOptions RelaxedOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping,
        TypeInfoResolver = Default,
    };

    public static readonly ServiceJsonContext Relaxed = new(RelaxedOptions);
}

internal sealed record DeviceIdentityJson(string DeviceId, string Code);

internal sealed record DeviceInfoReply(
    string T,
    string Req,
    string DeviceId,
    string Secret,
    string Code,
    IReadOnlyList<string>? RecoveryCodes);

internal sealed record ErrorReply(string T, string Req, bool Ok, string Error);

internal sealed record TabRulesReply(string T, string Req, JsonElement Payload);

internal sealed record TabRulesBroadcast(
    string T,
    IReadOnlyList<string> Domains,
    IReadOnlyList<string> ExactDomains,
    IReadOnlyList<string> Paths,
    int BlockPagePort,
    bool ExtensionConnected = false);

internal sealed record BlockRulesFile(
    IReadOnlyList<string> ExactDomains,
    IReadOnlyList<string> Domains,
    IReadOnlyList<string> Paths,
    int BlockPagePort,
    bool ExtensionConnected = false);

internal sealed record LockBroadcast(string T, string AppKey, string AppLabel, string Reason);

internal sealed record SimpleTypeBroadcast(string T);

internal sealed record PinStateBroadcast(string T, bool Configured, long BlockedUntilMs);

internal sealed record PairedStateBroadcast(string T, bool Paired);

internal sealed record ActivityBroadcast(string T, string AppLabel, string OverlayState, string? RemainingSummary);

internal sealed record WarningToastBroadcast(string T, string Title, string Message);

internal sealed record ShowMessageBroadcast(string T, string Text);

internal sealed record FocusStateBroadcast(string T, bool StrictActive, long UntilMs, bool ChallengeRequired);

internal sealed record CaptureSnapshotBroadcast(string T, string Req, bool ShowNotice = false);

internal sealed record ExtensionSiteRulePayload(
    bool Blocked,
    int? DailyLimitMinutes = null,
    int? StartMinute = null,
    int? EndMinute = null);

internal sealed record ExtensionPolicyPayload(
    string T,
    string RevisionId,
    IReadOnlyList<string> ExactDomains,
    IReadOnlyList<string> Domains,
    IReadOnlyList<string> Paths,
    IReadOnlyDictionary<string, ExtensionSiteRulePayload> SiteRules,
    IReadOnlyList<string> ContentFilter,
    bool SafeSearch,
    bool BlockYoutubeShorts,
    IReadOnlyList<string> BlockedYoutubeChannels,
    int BlockPagePort,
    IReadOnlyList<string>? AllowDomains = null,
    bool WebsiteAllowlistOnly = false);

internal sealed record WatchdogPingReply(string T, bool Ok, int Pid, long UptimeMs);

internal sealed record PinRetryState(int StrikeCount, long BlockedUntilMs);
