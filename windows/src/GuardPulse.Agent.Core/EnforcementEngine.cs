namespace GuardPulse.Agent.Core;

using System.Globalization;
using GuardPulse.Protocol;

/// <summary>Lock decision for a foreground app. Reason is "manual" or "dailyLimit" when locked.</summary>
public sealed record BlockDecision(bool Locked, string Reason, string AppKey);

/// <summary>
/// Pure decision logic for whether the current foreground app must be locked, ported from the TV
/// agent's FallbackProtection.shouldLock with Windows-specific bypass handling. Precedence:
///   1. the agent's own exe is never locked (self-exemption),
///   2. active Safe Mode disables all locking,
///   3. outside the allowed-hours schedule => "schedule" (whole-device),
///   4. whole-device daily budget exhausted => "budget",
///   5. a one-visit/timed unlock for the app wins,
///   6. allowlist mode: apps without a rule and outside the Windows dir => "notApproved",
///   7. a Windows bypass row with no rule is blocked ("manual"),
///   8. rule.ManualBlocked => "manual",
///   9. dailyLimitMinutes reached => "dailyLimit" (also marks the day blocked in the ledger),
///  10. sessionLimitMinutes reached in the tracker (continuous open use) => "sessionLimit",
///  11. otherwise not locked.
/// </summary>
public sealed class EnforcementEngine
{
    private const long MsPerMinute = 60_000L;

    private readonly TimeProvider time;

    public EnforcementEngine(TimeProvider time)
    {
        this.time = time;
    }

    /// <summary>
    /// Safe Mode is armed and its Until deadline is still in the future.
    /// <paramref name="serverNowMs"/> is the RTDB/server-clock epoch ms (Safe Mode's Until
    /// is written against server time); null falls back to the local clock.
    /// </summary>
    public bool SafeModeActive(ControlSnapshotV2 snapshot, long? serverNowMs = null)
    {
        return snapshot.SafeMode is { Enabled: true } && snapshot.SafeMode.Until > (serverNowMs ?? NowMs());
    }

    /// <summary>Instant Lock whole-device lockdown is armed indefinitely (Until == 0) or its Until deadline is still in the future.</summary>
    public bool InstantLockActive(ControlSnapshotV2 snapshot, long? serverNowMs = null)
    {
        return snapshot.InstantLock is { Enabled: true } il && (il.Until == 0 || il.Until > (serverNowMs ?? NowMs()));
    }

    /// <summary>Strict Focus lockdown is armed indefinitely (Until == 0) or its Until deadline is still in the future.</summary>
    public bool IsStrictFocusActive(ControlSnapshotV2 snapshot, long? serverNowMs = null)
    {
        return snapshot.StrictFocus is { Enabled: true } sf && (sf.Until == 0 || sf.Until > (serverNowMs ?? NowMs()));
    }

    /// <summary>
    /// Returns the first matching <see cref="ControlAutoModeRule"/> for the current local day and minute
    /// when no manual <see cref="ControlSnapshotV2.ActiveMode"/> is selected and the referenced mode exists.
    /// </summary>
    public ControlAutoModeRule? SelectActiveAutoMode(ControlSnapshotV2 snapshot, long? serverNowMs = null)
    {
        if (snapshot.ActiveMode?.ModeId != null || snapshot.AutoModes is not { Count: > 0 } autoModes)
        {
            return null;
        }

        var instant = serverNowMs is long s ? DateTimeOffset.FromUnixTimeMilliseconds(s) : time.GetUtcNow();
        var local = TimeZoneInfo.ConvertTime(instant, time.LocalTimeZone);
        var dayKey = LocalDayKey(local.DayOfWeek);
        var minute = local.Hour * 60 + local.Minute;

        foreach (var rule in autoModes)
        {
            if (!snapshot.Modes.ContainsKey(rule.ModeId))
            {
                continue;
            }

            if (!rule.Days.Any(d => string.Equals(d, dayKey, StringComparison.OrdinalIgnoreCase)))
            {
                continue;
            }

            if (IsMinuteInWindow(minute, rule.StartMinute, rule.EndMinute))
            {
                return rule;
            }
        }

        return null;
    }

    /// <summary>
    /// Returns <paramref name="snapshot"/> with <see cref="ControlSnapshotV2.ActiveMode"/> populated from
    /// <see cref="SelectActiveAutoMode"/> when an auto-mode rule matches and no manual mode is active.
    /// </summary>
    public ControlSnapshotV2 ResolveEffectiveSnapshot(ControlSnapshotV2 snapshot, long? serverNowMs = null)
    {
        var matched = SelectActiveAutoMode(snapshot, serverNowMs);
        if (matched is null)
        {
            return snapshot;
        }

        var modeName = snapshot.Modes.TryGetValue(matched.ModeId, out var mode) ? mode.Name : null;
        return snapshot with { ActiveMode = new ControlActiveMode(matched.ModeId, modeName) };
    }

    /// <summary>True when an enabled allowed-hours schedule excludes the current device-local minute.</summary>
    public bool OutsideAllowedHours(ControlSnapshotV2 snapshot, long? serverNowMs = null)
    {
        if (snapshot.Schedule is not { Enabled: true } schedule)
        {
            return false;
        }

        var instant = serverNowMs is long s ? DateTimeOffset.FromUnixTimeMilliseconds(s) : time.GetUtcNow();
        var local = TimeZoneInfo.ConvertTime(instant, time.LocalTimeZone);
        var minute = local.Hour * 60 + local.Minute;

        if (schedule.WeeklyWindows is { Count: > 0 } weekly)
        {
            var dayKey = LocalDayKey(local.DayOfWeek);
            if (!TryGetDayWindows(weekly, dayKey, out var windows) || windows.Count == 0)
            {
                return true;
            }

            return !windows.Any(w => IsMinuteInWindow(minute, w.StartMinute, w.EndMinute));
        }

        return !IsMinuteInWindow(minute, schedule.StartMinute, schedule.EndMinute);
    }

    /// <summary>True when the sum of today's per-app usage reaches the whole-device budget
    /// (plus any applicable same-day <see cref="ControlBonusGrants.DeviceBonusMinutes"/>).
    /// Uses EFFECTIVE (reset-offset-adjusted) usage so Reset-Today clears a budget lock
    /// exactly like the per-app checks and the warning toasts do.</summary>
    public bool BudgetExceeded(ControlSnapshotV2 snapshot, UsageLedger ledger, ControlBonusGrants? bonus = null)
    {
        if (snapshot.Budget is not { } budget)
        {
            return false;
        }

        long totalMs = 0;
        foreach (var appKey in ledger.UsageMsToday().Keys)
        {
            totalMs += ledger.EffectiveUsageMsToday(appKey);
        }

        var effectiveBonus = bonus ?? snapshot.Bonus;
        var limitMinutes = budget.DailyLimitMinutes;
        if (IsBonusApplicable(effectiveBonus, TodayLocalKey()))
        {
            limitMinutes += Math.Max(0, effectiveBonus!.DeviceBonusMinutes);
        }

        return totalMs >= (long)limitMinutes * MsPerMinute;
    }

    /// <summary>
    /// Evaluates per-site <see cref="ControlSiteRule"/> enforcement (explicit block, daily limit,
    /// or allowed time window in device-local minutes).
    /// </summary>
    public bool IsSiteBlockedByRule(
        ControlSnapshotV2 snapshot,
        string domain,
        long domainUsageMsToday,
        long? serverNowMs = null)
    {
        if (SafeModeActive(snapshot, serverNowMs) ||
            snapshot.SiteRules is not { Count: > 0 } siteRules ||
            string.IsNullOrWhiteSpace(domain))
        {
            return false;
        }

        if (!TryFindSiteRule(siteRules, domain.Trim(), out var rule))
        {
            return false;
        }

        if (rule.Blocked)
        {
            return true;
        }

        if (rule.DailyLimitMinutes is int dailyLimit &&
            domainUsageMsToday >= (long)dailyLimit * MsPerMinute)
        {
            return true;
        }

        if (rule.StartMinute is int start && rule.EndMinute is int end)
        {
            var instant = serverNowMs is long s
                ? DateTimeOffset.FromUnixTimeMilliseconds(s)
                : time.GetUtcNow();
            var local = TimeZoneInfo.ConvertTime(instant, time.LocalTimeZone);
            var minute = local.Hour * 60 + local.Minute;
            if (!IsMinuteInWindow(minute, start, end))
            {
                return true;
            }
        }

        return false;
    }

    /// <summary>Allowlist mode: only apps with an explicit rule (or Windows-dir system binaries) may run.</summary>
    public static bool IsBlockedByAllowlist(ControlSnapshotV2 snapshot, string appKey)
    {
        if (snapshot.Allowlist is not { Enabled: true })
        {
            return false;
        }

        if (snapshot.EffectiveApps().ContainsKey(appKey))
        {
            return false;
        }

        var windowsDir = Environment.GetFolderPath(Environment.SpecialFolder.Windows);
        if (string.IsNullOrEmpty(windowsDir))
        {
            return true;
        }

        var prefix = windowsDir.TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar)
            + Path.DirectorySeparatorChar;
        return !appKey.StartsWith(prefix, StringComparison.OrdinalIgnoreCase);
    }

    /// <param name="serverNowMs">RTDB/server-clock epoch ms for Safe Mode and unlock
    /// deadline checks; null falls back to the local clock.</param>
    /// <param name="sessions">Optional continuous-session tracker; when null, session
    /// limits are not evaluated (pre-session-limit behavior is unchanged).</param>
    /// <param name="nowMs">Local epoch ms handed to the tracker (day/gap math); null falls
    /// back to the local clock.</param>
    public BlockDecision Decide(
        ControlSnapshotV2 snapshot,
        string appKey,
        UsageLedger ledger,
        OneVisitUnlocks unlocks,
        string agentAppKey,
        long? serverNowMs = null,
        SessionUsageTracker? sessions = null,
        long? nowMs = null)
    {
        if (string.Equals(appKey, agentAppKey, StringComparison.OrdinalIgnoreCase))
        {
            return NotLocked(appKey);
        }

        if (SafeModeActive(snapshot, serverNowMs))
        {
            return NotLocked(appKey);
        }

        if (InstantLockActive(snapshot, serverNowMs))
        {
            return Locked(appKey, PolicyConstants.BLOCK_REASON_INSTANT_LOCK);
        }

        snapshot = ResolveEffectiveSnapshot(snapshot, serverNowMs);
        var effectiveBonus = snapshot.Bonus;

        if (OutsideAllowedHours(snapshot, serverNowMs))
        {
            return Locked(appKey, PolicyConstants.BLOCK_REASON_SCHEDULE);
        }

        if (BudgetExceeded(snapshot, ledger, effectiveBonus))
        {
            return Locked(appKey, PolicyConstants.BLOCK_REASON_BUDGET);
        }

        var apps = snapshot.EffectiveApps();

        // Allowlist + bypass-default-lock BEFORE the unlock arm: an approved unlock
        // excuses per-app reasons (manual/daily/session) but must NOT admit apps the
        // parent never approved, and must never open bypass tools.
        if (IsBlockedByAllowlist(snapshot, appKey))
        {
            return Locked(appKey, PolicyConstants.BLOCK_REASON_NOT_APPROVED);
        }

        if (!apps.TryGetValue(appKey, out var rule))
        {
            // Bypass rows are default-locked; a missing rule for them means blocked.
            if (PolicyConstants.IsWindowsBypassPackage(appKey))
            {
                return Locked(appKey, PolicyConstants.BLOCK_REASON_MANUAL);
            }

            return NotLocked(appKey);
        }

        if (unlocks.IsUnlocked(appKey, serverNowMs))
        {
            return NotLocked(appKey);
        }

        if (rule.ManualBlocked)
        {
            return Locked(appKey, PolicyConstants.BLOCK_REASON_MANUAL);
        }

        if (rule.DailyLimitMinutes is int minutes)
        {
            var effectiveMinutes = minutes;
            if (IsBonusApplicable(effectiveBonus, TodayLocalKey()) &&
                effectiveBonus!.AppBonusMinutes is { } appBonuses &&
                appBonuses.TryGetValue(appKey, out var appBonus) &&
                appBonus > 0)
            {
                effectiveMinutes += appBonus;
            }

            if (ledger.EffectiveUsageMsToday(appKey) >= (long)effectiveMinutes * MsPerMinute)
            {
                ledger.MarkDailyBlocked(appKey);
                return Locked(appKey, PolicyConstants.BLOCK_REASON_DAILY_LIMIT);
            }
        }

        // Sticky session lock: once the limit has fired, the app stays locked through
        // away-gaps, app switches and day rollover — only Reset (parent approval,
        // correct PIN, Reset-Today) clears the flag. Waiting 2 minutes does NOT
        // re-arm the session.
        if (rule.SessionLimitMinutes is int sessionMinutes && sessions is not null)
        {
            if (sessions.IsSessionLocked(appKey) ||
                sessions.EffectiveSessionMs(appKey, nowMs ?? NowMs()) >= (long)sessionMinutes * MsPerMinute)
            {
                sessions.MarkSessionLocked(appKey);
                return Locked(appKey, PolicyConstants.BLOCK_REASON_SESSION_LIMIT);
            }
        }

        return NotLocked(appKey);
    }

    private long NowMs() => this.time.GetUtcNow().ToUnixTimeMilliseconds();

    private string TodayLocalKey()
    {
        return TimeZoneInfo.ConvertTime(time.GetUtcNow(), time.LocalTimeZone)
            .ToString("yyyy-MM-dd", CultureInfo.InvariantCulture);
    }

    private static bool IsBonusApplicable(ControlBonusGrants? bonus, string todayKey)
    {
        return bonus is not null &&
               (bonus.DayKey is null || string.Equals(bonus.DayKey, todayKey, StringComparison.Ordinal));
    }

    private static bool IsMinuteInWindow(int minute, int start, int end)
    {
        if (start == end)
        {
            return false; // zero-length window: never allowed
        }

        return start < end
            ? minute >= start && minute < end   // same-day window
            : minute >= start || minute < end;  // wraps past midnight
    }

    private static string LocalDayKey(DayOfWeek dayOfWeek) => dayOfWeek switch
    {
        DayOfWeek.Sunday => "sun",
        DayOfWeek.Monday => "mon",
        DayOfWeek.Tuesday => "tue",
        DayOfWeek.Wednesday => "wed",
        DayOfWeek.Thursday => "thu",
        DayOfWeek.Friday => "fri",
        DayOfWeek.Saturday => "sat",
        _ => "mon",
    };

    private static bool TryGetDayWindows(
        IReadOnlyDictionary<string, IReadOnlyList<ControlTimeWindow>> weekly,
        string dayKey,
        out IReadOnlyList<ControlTimeWindow> windows)
    {
        if (weekly.TryGetValue(dayKey, out windows!))
        {
            return true;
        }

        foreach (var kv in weekly)
        {
            if (string.Equals(kv.Key, dayKey, StringComparison.OrdinalIgnoreCase))
            {
                windows = kv.Value;
                return true;
            }
        }

        windows = Array.Empty<ControlTimeWindow>();
        return false;
    }

    private static bool TryFindSiteRule(
        IReadOnlyDictionary<string, ControlSiteRule> siteRules,
        string domain,
        out ControlSiteRule rule)
    {
        if (siteRules.TryGetValue(domain, out rule!))
        {
            return true;
        }

        foreach (var kv in siteRules)
        {
            if (string.Equals(kv.Key, domain, StringComparison.OrdinalIgnoreCase) ||
                string.Equals(kv.Value.Domain, domain, StringComparison.OrdinalIgnoreCase))
            {
                rule = kv.Value;
                return true;
            }
        }

        rule = default!;
        return false;
    }

    private static BlockDecision Locked(string appKey, string reason) => new(true, reason, appKey);

    private static BlockDecision NotLocked(string appKey) => new(false, string.Empty, appKey);
}
