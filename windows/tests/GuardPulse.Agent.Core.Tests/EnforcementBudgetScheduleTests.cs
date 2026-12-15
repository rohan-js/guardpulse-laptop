using GuardPulse.Agent.Core;
using GuardPulse.Agent.Core.Tests;
using GuardPulse.Protocol;
using Xunit;

public class EnforcementBudgetScheduleTests : IDisposable
{
    private readonly string stateDir = UsageLedgerTestsHelper.CreateTempDir();

    [Fact]
    public void ScheduleInsideWindowDoesNotLockOutsideDoes()
    {
        var midday = new DateTimeOffset(2026, 3, 15, 13, 0, 0, TimeSpan.Zero);
        var early = new DateTimeOffset(2026, 3, 15, 7, 0, 0, TimeSpan.Zero);
        var snapshot = new ControlSnapshotV2("rev-window")
        {
            Schedule = new ControlSchedule(Enabled: true, StartMinute: 9 * 60, EndMinute: 17 * 60)
        };
        Assert.False(new EnforcementEngine(new FakeTimeProvider(midday)).OutsideAllowedHours(snapshot));
        Assert.True(new EnforcementEngine(new FakeTimeProvider(early)).OutsideAllowedHours(snapshot));
    }

    [Fact]
    public void ScheduleWrapsPastMidnight()
    {
        var midnight = new DateTimeOffset(2026, 3, 15, 23, 30, 0, TimeSpan.Zero);
        var midday = new DateTimeOffset(2026, 3, 15, 13, 0, 0, TimeSpan.Zero);
        var snapshot = new ControlSnapshotV2("rev-wrap") { Schedule = new ControlSchedule(true, 21 * 60, 7 * 60) };
        Assert.False(new EnforcementEngine(new FakeTimeProvider(midnight)).OutsideAllowedHours(snapshot));
        Assert.True(new EnforcementEngine(new FakeTimeProvider(midday)).OutsideAllowedHours(snapshot));
    }

    [Fact]
    public void AllowlistStaticHelperBlocksUnknownNonWindowsPaths()
    {
        var snapshot = new ControlSnapshotV2("rev-allow") { Allowlist = new ControlAllowlist(true) };
        Assert.True(EnforcementEngine.IsBlockedByAllowlist(snapshot, "c:\\x\\y.exe"));
    }

    [Fact]
    public void BudgetTripsWhenDeviceTotalReachesLimit()
    {
        var clock = new FakeTimeProvider(new DateTimeOffset(2026, 3, 15, 12, 0, 0, TimeSpan.Zero));
        var ledger = new UsageLedger(stateDir, clock) { MonotonicTicks = static () => 0L };
        ledger.OnForegroundChanged("c:\\a.exe", clock.GetUtcNow().ToUnixTimeMilliseconds());
        clock.SetUtcNow(clock.GetUtcNow().AddMinutes(10).ToUnixTimeMilliseconds());
        ledger.OnForegroundChanged("c:\\b.exe", clock.GetUtcNow().ToUnixTimeMilliseconds());
        clock.SetUtcNow(clock.GetUtcNow().AddMinutes(6).ToUnixTimeMilliseconds());
        var snapshot = new ControlSnapshotV2("rev-budget") { Budget = new ControlBudget(15) };
        Assert.True(new EnforcementEngine(clock).BudgetExceeded(snapshot, ledger));
    }

    [Fact]
    public void ScheduleWeeklyWindows_EvaluatesCurrentLocalDayAndMultipleWindows()
    {
        // 2026-03-16 is a Monday ("mon").
        var monMorning = new DateTimeOffset(2026, 3, 16, 8, 30, 0, TimeSpan.Zero);
        var monLunch = new DateTimeOffset(2026, 3, 16, 12, 30, 0, TimeSpan.Zero);
        var monEvening = new DateTimeOffset(2026, 3, 16, 18, 30, 0, TimeSpan.Zero);
        var tueMorning = new DateTimeOffset(2026, 3, 17, 8, 30, 0, TimeSpan.Zero);

        var snapshot = new ControlSnapshotV2("rev-weekly")
        {
            Schedule = new ControlSchedule(
                Enabled: true,
                StartMinute: 0,
                EndMinute: 0,
                WeeklyWindows: new Dictionary<string, IReadOnlyList<ControlTimeWindow>>
                {
                    ["mon"] = new[]
                    {
                        new ControlTimeWindow(8 * 60, 9 * 60),
                        new ControlTimeWindow(18 * 60, 20 * 60),
                    },
                }),
        };

        Assert.False(new EnforcementEngine(new FakeTimeProvider(monMorning)).OutsideAllowedHours(snapshot));
        Assert.True(new EnforcementEngine(new FakeTimeProvider(monLunch)).OutsideAllowedHours(snapshot));
        Assert.False(new EnforcementEngine(new FakeTimeProvider(monEvening)).OutsideAllowedHours(snapshot));
        // Tuesday has no windows in WeeklyWindows -> outside allowed hours.
        Assert.True(new EnforcementEngine(new FakeTimeProvider(tueMorning)).OutsideAllowedHours(snapshot));
    }

    [Fact]
    public void AutoModes_ActivatesMatchingModeWhenNoManualModeSelected()
    {
        // 2026-03-16 is a Monday ("mon"), 16:30 = 990 min.
        var monAfternoon = new DateTimeOffset(2026, 3, 16, 16, 30, 0, TimeSpan.Zero);
        var clock = new FakeTimeProvider(monAfternoon);
        var engine = new EnforcementEngine(clock);
        var ledger = new UsageLedger(stateDir, clock) { MonotonicTicks = static () => 0L };
        var unlocks = new OneVisitUnlocks(stateDir, clock);

        var studyMode = new ControlMode(
            ModeId: "study",
            Name: "Study",
            Apps: new Dictionary<string, ControlAppRule>
            {
                ["c:\\games\\game.exe"] = new ControlAppRule("c:\\games\\game.exe", ManualBlocked: true),
            });

        var snapshot = new ControlSnapshotV2("rev-auto")
        {
            Modes = new Dictionary<string, ControlMode> { ["study"] = studyMode },
            AutoModes = new[]
            {
                new ControlAutoModeRule("study", new[] { "mon", "wed" }, 15 * 60, 18 * 60),
            },
        };

        var resolved = engine.ResolveEffectiveSnapshot(snapshot);
        Assert.Equal("study", resolved.ActiveMode?.ModeId);

        var decision = engine.Decide(snapshot, "c:\\games\\game.exe", ledger, unlocks, "c:\\agent.exe");
        Assert.True(decision.Locked);
        Assert.Equal(PolicyConstants.BLOCK_REASON_MANUAL, decision.Reason);

        // Manual ActiveMode wins over AutoModes.
        var manualSnapshot = snapshot with { ActiveMode = new ControlActiveMode("other") };
        Assert.Null(engine.SelectActiveAutoMode(manualSnapshot));
    }

    [Fact]
    public void BonusGrants_ExtendsBudgetAndAppDailyLimitOnlyWhenDayMatchesOrNull()
    {
        var clock = new FakeTimeProvider(new DateTimeOffset(2026, 3, 15, 12, 0, 0, TimeSpan.Zero));
        var ledger = new UsageLedger(stateDir, clock) { MonotonicTicks = static () => 0L };
        var unlocks = new OneVisitUnlocks(stateDir, clock);
        ledger.OnForegroundChanged("c:\\a.exe", clock.GetUtcNow().ToUnixTimeMilliseconds());
        clock.AdvanceMs(20 * 60_000L);

        var engine = new EnforcementEngine(clock);
        var baseSnapshot = new ControlSnapshotV2("rev-bonus")
        {
            Budget = new ControlBudget(15),
            Apps = new Dictionary<string, ControlAppRule>
            {
                ["c:\\a.exe"] = new ControlAppRule("c:\\a.exe", ManualBlocked: false, DailyLimitMinutes: 15),
            },
        };

        // Without bonus: 20m >= 15m -> budget exceeded.
        Assert.True(engine.BudgetExceeded(baseSnapshot, ledger));

        // Same-day bonus (+10m device, +10m app): 20m < 25m -> allowed.
        var sameDayBonus = baseSnapshot with
        {
            Bonus = new ControlBonusGrants(
                DeviceBonusMinutes: 10,
                AppBonusMinutes: new Dictionary<string, int> { ["c:\\a.exe"] = 10 },
                DayKey: "2026-03-15"),
        };
        Assert.False(engine.BudgetExceeded(sameDayBonus, ledger));
        Assert.False(engine.Decide(sameDayBonus, "c:\\a.exe", ledger, unlocks, "c:\\agent.exe").Locked);

        // Stale-day bonus is ignored -> budget exceeded again.
        var staleBonus = baseSnapshot with
        {
            Bonus = new ControlBonusGrants(
                DeviceBonusMinutes: 10,
                AppBonusMinutes: new Dictionary<string, int> { ["c:\\a.exe"] = 10 },
                DayKey: "2026-03-14"),
        };
        Assert.True(engine.BudgetExceeded(staleBonus, ledger));
        Assert.True(engine.Decide(staleBonus, "c:\\a.exe", ledger, unlocks, "c:\\agent.exe").Locked);
    }

    [Fact]
    public void StrictFocus_ActiveOnlyWhenEnabledAndUntilInFuture()
    {
        var now = new DateTimeOffset(2026, 3, 15, 12, 0, 0, TimeSpan.Zero);
        var nowMs = now.ToUnixTimeMilliseconds();
        var engine = new EnforcementEngine(new FakeTimeProvider(now));

        var active = new ControlSnapshotV2("rev-sf-1")
        {
            StrictFocus = new ControlStrictFocus(Enabled: true, Until: nowMs + 60_000L),
        };
        var expired = new ControlSnapshotV2("rev-sf-2")
        {
            StrictFocus = new ControlStrictFocus(Enabled: true, Until: nowMs - 1_000L),
        };
        var disabled = new ControlSnapshotV2("rev-sf-3")
        {
            StrictFocus = new ControlStrictFocus(Enabled: false, Until: nowMs + 60_000L),
        };

        Assert.True(engine.IsStrictFocusActive(active, nowMs));
        Assert.False(engine.IsStrictFocusActive(expired, nowMs));
        Assert.False(engine.IsStrictFocusActive(disabled, nowMs));
    }

    [Fact]
    public void SiteRules_EnforcesBlockedDailyLimitAndAllowedWindow()
    {
        var now = new DateTimeOffset(2026, 3, 15, 14, 0, 0, TimeSpan.Zero);
        var engine = new EnforcementEngine(new FakeTimeProvider(now));
        var snapshot = new ControlSnapshotV2("rev-sites")
        {
            SiteRules = new Dictionary<string, ControlSiteRule>
            {
                ["reddit.com"] = new ControlSiteRule("reddit.com", Blocked: true),
                ["youtube.com"] = new ControlSiteRule("youtube.com", DailyLimitMinutes: 30),
                ["khanacademy.org"] = new ControlSiteRule("khanacademy.org", StartMinute: 15 * 60, EndMinute: 18 * 60),
            },
        };

        Assert.True(engine.IsSiteBlockedByRule(snapshot, "reddit.com", 0));
        Assert.False(engine.IsSiteBlockedByRule(snapshot, "youtube.com", 20 * 60_000L));
        Assert.True(engine.IsSiteBlockedByRule(snapshot, "youtube.com", 30 * 60_000L));
        // 14:00 is outside 15:00..18:00
        Assert.True(engine.IsSiteBlockedByRule(snapshot, "khanacademy.org", 0));
        Assert.False(engine.IsSiteBlockedByRule(snapshot, "wikipedia.org", 0));
    }

    public void Dispose()
    {
        try { Directory.Delete(stateDir, recursive: true); } catch { /* ignore */ }
    }
}

internal static class UsageLedgerTestsHelper
{
    public static string CreateTempDir()
    {
        var p = Path.Combine(Path.GetTempPath(), "guardpulse-enforcement-tests-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(p);
        return p;
    }
}
