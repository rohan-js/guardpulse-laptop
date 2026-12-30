namespace GuardPulse.Agent.Core;

using System.Collections.Generic;
using System.Text.Json.Serialization;

/// <summary>
/// Default source-generated JSON context for NativeAOT-compatible serialization in
/// <c>GuardPulse.Agent.Core</c>.
/// </summary>
[JsonSerializable(typeof(string))]
[JsonSerializable(typeof(Dictionary<string, string>))]
[JsonSerializable(typeof(List<RecoveryCodeStore.StoredRecoveryEntry>))]
[JsonSerializable(typeof(TpmStateSeal.SealedEnvelope))]
[JsonSerializable(typeof(HashChainAuditLog.AuditEntry))]
[JsonSerializable(typeof(E2eeCrypto.E2eeEnvelope))]
[JsonSerializable(typeof(E2eeCrypto.CanonicalEnvelope))]
internal partial class CoreJsonContext : JsonSerializerContext
{
}

/// <summary>
/// Source-generated JSON context omitting null properties, used by persisted state files
/// and Firebase activity payloads.
/// </summary>
[JsonSourceGenerationOptions(DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull)]
[JsonSerializable(typeof(ActivityLog.Payload), TypeInfoPropertyName = "ActivityLogPayload")]
[JsonSerializable(typeof(ActivityLog.CurrentSnapshot))]
[JsonSerializable(typeof(ActivityLog.HistoryEntry))]
[JsonSerializable(typeof(ActivityLog.PersistedEntry))]
[JsonSerializable(typeof(OneVisitUnlocks.Payload), TypeInfoPropertyName = "OneVisitUnlocksPayload")]
[JsonSerializable(typeof(OneVisitUnlocks.Entry))]
[JsonSerializable(typeof(SessionUsageTracker.TrackerFile))]
[JsonSerializable(typeof(SessionUsageTracker.AppState))]
[JsonSerializable(typeof(UninstallGate.PinFile))]
[JsonSerializable(typeof(UninstallGate.PermitFile))]
[JsonSerializable(typeof(UninstallGate.AttemptsFile))]
[JsonSerializable(typeof(UsageLedger.DayFile))]
[JsonSerializable(typeof(UsageLedger.OpenFile))]
[JsonSerializable(typeof(UsageLedger.PendingEntry))]
[JsonSerializable(typeof(UsageLedger.SessionEntry))]
[JsonSerializable(typeof(Dictionary<string, long>))]
[JsonSerializable(typeof(Dictionary<string, bool>))]
internal partial class CoreIgnoreNullJsonContext : JsonSerializerContext
{
}

/// <summary>
/// Source-generated JSON context with web defaults (camelCase, case-insensitive, numbers from strings),
/// used by <see cref="AgentConfigLoader"/> and <see cref="UpdateChecker"/>.
/// </summary>
[JsonSourceGenerationOptions(
    PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase,
    PropertyNameCaseInsensitive = true,
    NumberHandling = JsonNumberHandling.AllowReadingFromString)]
[JsonSerializable(typeof(AgentConfig))]
[JsonSerializable(typeof(UpdateChecker.ManifestDto))]
[JsonSerializable(typeof(UpdateChecker.RollbackMetadata))]
internal partial class CoreWebJsonContext : JsonSerializerContext
{
}
