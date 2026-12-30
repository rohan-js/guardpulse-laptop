const fs = require("fs");
const {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} = require("@firebase/rules-unit-testing");

let testEnv;

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: "guardpulse-parental-control-test",
    database: {
      rules: fs.readFileSync("database.rules.json", "utf8"),
    },
  });
});

afterAll(async () => {
  await testEnv.cleanup();
});

beforeEach(async () => {
  await testEnv.clearDatabase();
  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.database();
    await db.ref("devices/tv1/meta").set({
      deviceId: "tv1",
      tvUid: "tvUid",
      ownerUid: "parentUid",
      label: "Mi TV",
      androidSdk: 28,
    });
    await db.ref("users/parentUid/devices/tv1").set({
      deviceId: "tv1",
      label: "Mi TV",
      pairedAt: 1,
    });
  });
});

function dbAs(uid) {
  return testEnv.authenticatedContext(uid).database();
}

test("paired parent can read only paired device", async () => {
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/apps").get());
  await assertFails(dbAs("otherParent").ref("devices/tv1/apps").get());
});

test("parent can write desired policy but not TV state", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/policy/apps/Y29tLnZpZGVv").set({
      packageName: "com.video",
      manualBlocked: true,
      dailyLimitMinutes: 30,
      updatedAt: 1,
    })
  );

  await assertFails(
    dbAs("parentUid").ref("devices/tv1/state/apps/Y29tLnZpZGVv").set({
      packageName: "com.video",
      requestedSuspended: true,
      enforcementMode: "fallback",
      fallbackLocked: true,
      usageMinutesToday: 0,
    })
  );
});

test("parent can manage modes active mode and safe mode", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/policy/modes/mode1").set({
      modeId: "mode1",
      name: "Study",
      createdAt: 1,
      updatedAt: 1,
      updatedBy: "parentUid",
      apps: {
        Y29tLnZpZGVv: {
          packageName: "com.video",
          manualBlocked: true,
          dailyLimitMinutes: 30,
          updatedAt: 1,
        },
      },
    })
  );

  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/policy/activeMode").set({
      modeId: "mode1",
      modeName: "Study",
      activatedAt: 2,
      updatedBy: "parentUid",
    })
  );

  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/security/safeMode").set({
      enabled: true,
      until: 1800003,
      startedAt: 3,
      startedBy: "parentUid",
    })
  );

  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/security/safeMode").set({
      enabled: false,
      until: 0,
      updatedAt: 4,
      updatedBy: "parentUid",
    })
  );
});

test("TV and unpaired parents cannot write parent-only controls", async () => {
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/policy/modes/mode1").set({
      modeId: "mode1",
      name: "Study",
    })
  );

  await assertFails(
    dbAs("otherParent").ref("devices/tv1/security/safeMode").set({
      enabled: true,
      until: 9999999999999,
    })
  );
});

test("TV can write runtime state but not desired policy", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/security/runtime").update({
      enforcementMode: "fallback",
      accessibility: true,
      usageAccess: true,
      updatedAt: 1,
    })
  );

  await assertFails(
    dbAs("tvUid").ref("devices/tv1/policy/apps/Y29tLnZpZGVv").set({
      packageName: "com.video",
      manualBlocked: true,
    })
  );
});

test("parent creates command and TV updates command status", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/commands/cmd1").set({
      type: "rescanApps",
      requestedBy: "parentUid",
      createdAt: 1,
      ttlMs: 300000,
      status: "pending",
    })
  );

  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/commands/cmd1").update({
      status: "running",
      claimedAt: 2,
      sessionId: "session-1",
    })
  );

  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/commands/cmd1").update({
      status: "done",
      completedAt: 3,
    })
  );

  await assertFails(
    dbAs("tvUid").ref("devices/tv1/commands/cmd1").update({
      status: "running",
      claimedAt: 4,
    })
  );
});

test("parent can create open setup command and unknown commands are rejected", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/commands/cmdOpenSetup").set({
      type: "openSetup",
      requestedBy: "parentUid",
      createdAt: 1,
    })
  );

  await assertFails(
    dbAs("parentUid").ref("devices/tv1/commands/cmdUnknown").set({
      type: "openHiddenThing",
      requestedBy: "parentUid",
      createdAt: 1,
    })
  );
});

test("unpaired parent cannot approve unlock request", async () => {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.database();
    await db.ref("devices/tv1/unlockRequests/request1").set({
      requestId: "request1",
      packageName: "com.video",
      reason: "manual",
      status: "pending",
      createdAt: 1,
      expiresAt: 9999999999999,
    });
  });

  await assertFails(
    dbAs("otherParent").ref("devices/tv1/unlockRequests/request1").update({
      status: "approved",
      updatedAt: 2,
      updatedBy: "otherParent",
    })
  );
});

test("paired parent can choose unlock approval type and invalid duration is rejected", async () => {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.database();
    await db.ref("devices/tv1/unlockRequests/request1").set({
      requestId: "request1",
      packageName: "com.video",
      reason: "manual",
      status: "pending",
      createdAt: 1,
      expiresAt: 9999999999999,
    });
  });

  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/unlockRequests/request1").update({
      status: "approved",
      approvalType: "timed",
      approvalDurationMs: 900000,
      updatedAt: 2,
      updatedBy: "parentUid",
    })
  );

  await assertFails(
    dbAs("parentUid").ref("devices/tv1/unlockRequests/request1").update({
      status: "approved",
      approvalType: "timed",
      approvalDurationMs: 120000,
      updatedAt: 3,
      updatedBy: "parentUid",
    })
  );
});

test("parent writes coherent V2 control and desired revision while TV cannot", async () => {
  const control = {
    schemaVersion: 2,
    revisionId: "revision-1",
    updatedAt: 10,
    updatedBy: "parentUid",
    apps: {
      Y29tLnZpZGVv: {
        packageKey: "Y29tLnZpZGVv",
        packageName: "com.video",
        manualBlocked: true,
        dailyLimitMinutes: 30,
        updatedAt: 10,
      },
    },
    modes: {
      mode1: {
        modeId: "mode1",
        name: "Study",
        apps: {
          Y29tLnZpZGVv: {
            packageKey: "Y29tLnZpZGVv",
            packageName: "com.video",
            manualBlocked: true,
          },
        },
      },
    },
    activeMode: { modeId: "mode1", modeName: "Study", activatedAt: 10 },
    safeMode: { enabled: false, until: 0 },
  };

  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1").update({
      "control/v2": control,
      "sync/desired": {
        revisionId: "revision-1",
        kind: "migration",
        target: "control",
        requestedAt: 10,
        requestedBy: "parentUid",
      },
    })
  );

  await assertFails(
    dbAs("tvUid").ref("devices/tv1/control/v2").set({
      ...control,
      revisionId: "revision-tv",
      updatedBy: "tvUid",
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/sync/desired").set({
      revisionId: "revision-tv",
      kind: "migration",
      requestedAt: 11,
      requestedBy: "tvUid",
    })
  );
});

test("V2 rejects missing mode references and unsupported schemas", async () => {
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set({
      schemaVersion: 2,
      revisionId: "bad-mode",
      updatedBy: "parentUid",
      activeMode: { modeId: "missing" },
      safeMode: { enabled: false, until: 0 },
    })
  );

  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set({
      schemaVersion: 3,
      revisionId: "future-schema",
      updatedBy: "parentUid",
      safeMode: { enabled: false, until: 0 },
    })
  );
});

test("TV writes acknowledgements runtime diagnostics and precise usage only", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1").update({
      "control/v2": {
        schemaVersion: 2,
        revisionId: "revision-1",
        updatedAt: 10,
        updatedBy: "parentUid",
        safeMode: { enabled: false, until: 0 },
      },
      "sync/desired": {
        revisionId: "revision-1",
        kind: "migration",
        requestedAt: 10,
        requestedBy: "parentUid",
      },
    })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/sync/runtime").set({
      connected: true,
      sessionId: "session-1",
      protocolVersion: 2,
      lastPolicyAppliedAt: 20,
      lastUsageWriteAt: 21,
      lastSuccessAt: 21,
      pipelineLatencyMs: 187,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/sync/runtime").set({
      connected: true,
      sessionId: "session-1",
      protocolVersion: 2,
      pipelineLatencyMs: "187",
    })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/sync/applied").set({
      revisionId: "revision-1",
      status: "applied",
      appliedAt: 20,
      sessionId: "session-1",
    })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/state/apps/Y29tLnZpZGVv").set({
      packageName: "com.video",
      requestedSuspended: false,
      enforcementMode: "fallback",
      fallbackLocked: false,
      usageMinutesToday: 1,
      usageMsToday: 65000,
      rawUsageMsToday: 65000,
      usageCapturedAt: 30,
      foregroundActive: true,
      foregroundStartedAt: 25,
      controlRevisionId: "revision-1",
      updatedAt: 30,
    })
  );

  await assertFails(
    dbAs("parentUid").ref("devices/tv1/sync/applied").set({
      revisionId: "revision-1",
      status: "applied",
      appliedAt: 20,
      sessionId: "parent-session",
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/apps/Y29tLnZpZGVv").update({
      usageMsToday: -1,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/apps/Y29tLnZpZGVv").update({
      controlRevisionId: 123,
    })
  );
});

test("TV acknowledges approved unlock without gaining approval authority", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/unlockRequests/requestAck").set({
      requestId: "requestAck",
      packageName: "com.video",
      reason: "manual",
      status: "pending",
      createdAt: 1,
      expiresAt: 9999999999999,
      ttlMs: 600000,
    })
  );

  await assertFails(
    dbAs("tvUid").ref("devices/tv1/unlockRequests/requestAck").update({
      status: "approved",
    })
  );

  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/unlockRequests/requestAck").update({
      status: "approved",
      approvalType: "oneVisit",
      updatedAt: 2,
      updatedBy: "parentUid",
    })
  );

  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/unlockRequests/requestAck").update({
      tvApplyStatus: "applied",
      tvAppliedAt: 3,
    })
  );
});

test("pair request exposes lifecycle only to its parent and TV", async () => {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    await context.database().ref("devices/tv1/meta/ownerUid").remove();
  });
  await assertSucceeds(
    dbAs("parentUid").ref("pairRequests/tv1/pair1").set({
      parentUid: "parentUid",
      code: "123456",
      createdAt: 1,
      expiresAt: 300001,
      status: "pending",
    })
  );
  await assertSucceeds(dbAs("parentUid").ref("pairRequests/tv1/pair1").get());
  await assertFails(dbAs("otherParent").ref("pairRequests/tv1/pair1").get());
  await assertSucceeds(
    dbAs("tvUid").ref("pairRequests/tv1/pair1").update({
      status: "accepted",
      respondedAt: 2,
    })
  );
  await assertFails(
    dbAs("parentUid").ref("pairRequests/tv1/pair1").update({ status: "rejected" })
  );
});

test("TV cannot replace an existing owner or write another parent's device entry", async () => {
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/meta/ownerUid").set("otherParent")
  );
  await assertFails(
    dbAs("tvUid").ref("users/otherParent/devices/tv1").set({
      deviceId: "tv1",
      label: "Mi TV",
    })
  );
  await assertSucceeds(
    dbAs("tvUid").ref().update({
      "devices/tv1/meta/ownerUid": null,
      "users/parentUid/devices/tv1": null,
    })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/meta/ownerUid").set("otherParent")
  );
});

test("new PIN records require valid PBKDF2 parameters while legacy hashes remain valid", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/security/pin").set({
      salt: "abcdefghijklmnopqrstuv",
      hash: "abcdefghijklmnopqrstuvwxyzABCDEFGH123456789",
      version: 2,
      algorithm: "PBKDF2WithHmacSHA256",
      iterations: 210000,
      updatedAt: 1,
      updatedBy: "parentUid",
    })
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/security/pin").set({
      salt: "abcdefghijklmnopqrstuv",
      hash: "abcdefghijklmnopqrstuvwxyzABCDEFGH123456789",
      version: 2,
      algorithm: "SHA-256",
      iterations: 1,
      updatedAt: 2,
      updatedBy: "parentUid",
    })
  );
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/security/pin").set({
      salt: "abcdefghijklmnopqrstuv",
      hash: "abcdefghijklmnopqrstuvwxyzABCDEFGH123456789",
      updatedAt: 3,
      updatedBy: "parentUid",
    })
  );
});

test("paired parent can delete terminal history but not pending work", async () => {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.database();
    await db.ref("devices/tv1/commands/done").set({
      type: "rescanApps",
      status: "done",
      createdAt: 1,
    });
    await db.ref("devices/tv1/commands/pending").set({
      type: "rescanApps",
      status: "pending",
      createdAt: 2,
    });
    await db.ref("devices/tv1/unlockRequests/expired").set({
      requestId: "expired",
      packageName: "com.video",
      reason: "manual",
      status: "expired",
      createdAt: 1,
    });
    await db.ref("devices/tv1/tamperEvents/event1").set({
      type: "pinRetryLocked",
      createdAt: 1,
    });
  });

  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/commands/done").remove());
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/commands/pending").remove());
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/unlockRequests/expired").remove());
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/tamperEvents/event1").remove());
});

test("request identity fields are immutable after creation", async () => {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    await context.database().ref("devices/tv1/unlockRequests/requestImmutable").set({
      requestId: "requestImmutable",
      packageName: "com.video",
      reason: "manual",
      status: "pending",
      createdAt: 1,
      expiresAt: 600001,
    });
  });
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/unlockRequests/requestImmutable").update({
      packageName: "com.other",
      status: "approved",
      updatedAt: 2,
      updatedBy: "parentUid",
    })
  );
});

test("runtime and request contracts reject unknown fields", async () => {
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/apps/Y29tLnZpZGVv").set({
      packageName: "com.video",
      requestedSuspended: false,
      enforcementMode: "fallback",
      fallbackLocked: false,
      usageMinutesToday: 0,
      injected: true,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/sync/runtime").set({
      connected: true,
      protocolVersion: 2,
      injected: true,
    })
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/commands/unknownField").set({
      type: "rescanApps",
      status: "pending",
      createdAt: 1,
      requestedBy: "parentUid",
      injected: true,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/unlockRequests/unknownField").set({
      requestId: "unknownField",
      packageName: "com.video",
      reason: "manual",
      status: "pending",
      createdAt: 1,
      injected: true,
    })
  );
});

test("device can write activity current and parent cannot", async () => {
  const current = {
    runtimeApp: "C:\\path\\app.exe",
    appKey: "c:\\path\\app.exe",
    appLabel: "App",
    appStartedAt: 1000,
    overlayState: "locked",
    mediaAvailable: false,
    playbackState: "unknown",
    playbackSpeed: 0,
    captureSource: "agent",
    updatedAt: 2000,
  };
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/activity/current").set(current)
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/activity/current").set(current)
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/activity/current").set({
      ...current,
      overlayState: "hidden",
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/activity/current").set({
      ...current,
      injected: true,
    })
  );
});

test("device can write valid activity history entries only", async () => {
  const entry = {
    id: "session-1",
    type: "app",
    appKey: "c:\\path\\app.exe",
    appLabel: "App",
    startedAt: 1000,
    endedAt: 60000,
    captureSource: "agent",
    updatedAt: 60000,
  };
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/activity/history/session-1").set(entry)
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/activity/history/session-2").set({
      ...entry,
      id: "session-2",
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/activity/history/session-3").set({
      ...entry,
      id: "session-3",
      endedAt: 999,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/activity/history/session-4").set({
      ...entry,
      id: "mismatch",
    })
  );
});

test("device meta accepts platform field for windows agent", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/meta").update({
      platform: "windows",
      appVersion: "0.2.0",
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/meta").update({
      platform: 123,
    })
  );
});

test("device can write windows-shaped app state with revision id", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/state/apps/YzpccGF0aFwdygvvbi5leGU").set({
      packageName: "C:\\path\\app.exe",
      requestedSuspended: false,
      suspended: false,
      enforcementMode: "fallback",
      fallbackLocked: true,
      usageMinutesToday: 12,
      usageMsToday: 720000,
      usageCapturedAt: 5000,
      lockBlocked: true,
      lockReason: "manual",
      controlRevisionId: "rev-1",
      blockable: true,
      updatedAt: 5000,
    })
  );
});

const baseControl = (extra) => ({
  schemaVersion: 2,
  revisionId: "rev-laptop-1",
  updatedAt: 10,
  updatedBy: "parentUid",
  safeMode: { enabled: false, until: 0 },
  ...extra,
});

test("laptop controls: valid schedule budget contentFilter allowlist are accepted", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({
        revisionId: "rev-laptop-2",
        schedule: { enabled: true, startMinute: 930, endMinute: 1260 },
        budget: { dailyLimitMinutes: 120 },
        contentFilter: { social: true, gambling: false, adult: true },
        allowlist: { enabled: false },
        exemptAdmins: { enabled: true },
        disableTaskManager: { enabled: false },
      })
    )
  );
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/sync/desired").set({
      revisionId: "rev-laptop-2",
      kind: "schedule",
      requestedAt: 11,
      requestedBy: "parentUid",
    })
  );
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/sync/desired").set({
      revisionId: "rev-laptop-2",
      kind: "exemptAdmins",
      requestedAt: 12,
      requestedBy: "parentUid",
    })
  );
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/sync/desired").set({
      revisionId: "rev-laptop-2",
      kind: "disableTaskManager",
      requestedAt: 13,
      requestedBy: "parentUid",
    })
  );
});

test("laptop controls: invalid values are rejected", async () => {
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({ revisionId: "rev-bad-schedule", schedule: { enabled: true, startMinute: 1440, endMinute: 60 } })
    )
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({ revisionId: "rev-bad-budget", budget: { dailyLimitMinutes: 0 } })
    )
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({ revisionId: "rev-bad-filter", contentFilter: { social: "yes" } })
    )
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({ revisionId: "rev-bad-allowlist", allowlist: { enabled: "yes" } })
    )
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({ revisionId: "rev-bad-exempt-admins", exemptAdmins: { enabled: "yes" } })
    )
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({ revisionId: "rev-bad-disable-taskmgr", disableTaskManager: { enabled: "yes" } })
    )
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({ revisionId: "rev-bad-exempt-extra", exemptAdmins: { enabled: true, bonus: 1 } })
    )
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({ revisionId: "rev-bad-extra", schedule: { enabled: true, startMinute: 0, endMinute: 60, bonus: 1 } })
    )
  );
});

test("laptop controls: schedule blocks can be removed and unknown kinds still rejected", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(baseControl({ revisionId: "rev-laptop-3" }))
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/sync/desired").set({
      revisionId: "rev-laptop-3",
      kind: "nonsense",
      requestedAt: 12,
      requestedBy: "parentUid",
    })
  );
});

test("device can report schedule budget filter and allowlist runtime flags", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/heartbeat").update({
      online: true,
      lastSeen: 100,
      scheduleActive: true,
      budgetMinutesToday: 45,
      contentFilterActive: true,
      allowlistActive: false,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/heartbeat").update({
      online: true,
      lastSeen: 101,
      budgetMinutesToday: "45",
    })
  );
});

test("parent writes custom blocked domains with valid domains and paths only", async () => {
  // Valid: plain domains, and path entries like youtube.com/shorts.
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({
        revisionId: "rev-domains-1",
        customBlockedDomains: {
          "0": "example.com",
          "1": "youtube.com/shorts",
        },
      })
    )
  );

  // Invalid: not a domain-shaped string, and over the 253-char limit.
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({
        revisionId: "rev-domains-2",
        customBlockedDomains: {
          "0": "not a domain",
        },
      })
    )
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({
        revisionId: "rev-domains-3",
        customBlockedDomains: {
          "0": "a".repeat(254) + ".com",
        },
      })
    )
  );
});

test("parent manages custom sites registry; laptop cannot write it", async () => {
  // Owner writes the registry (every site ever added, blocked or not).
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/customSites").set({
      "0": "example.com",
      "1": "youtube.com/shorts",
    })
  );

  // Toggle-off/remove flow: rewrite the list minus an entry, or clear it.
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/customSites").set({ "0": "example.com" })
  );
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/customSites").remove());

  // The phone owns this node — the laptop (tvUid) must not write it.
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/customSites").set({ "0": "example.com" })
  );

  // Same entry validation as customBlockedDomains: no scheme, no junk, <= 253.
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/customSites").set({ "0": "https://example.com" })
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/customSites").set({ "0": "not a domain" })
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/customSites").set({ "0": "a".repeat(254) + ".com" })
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/customSites").set({ "0": "example.com/%2e%2e" })
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/customSites").set({ "0": "example.com/a..b" })
  );
});

// RTDB keys cannot contain "." (nor "$#[]/"), so domainsToday domain keys
// arrive encoded — same convention as the base64 app keys used above
// (Z2l0aHViLmNvbQ === base64("github.com"), eW91dHViZS5jb20 === base64("youtube.com")).
const browserState = {
  browser: "c:\\program files\\bravesoftware\\brave-browser\\application\\brave.exe",
  label: "Brave",
  activeTab: "GitHub",
  activeUrl: "https://github.com/",
  tabCount: 9,
  tabs: [
    { title: "GitHub", url: "https://github.com/" },
    { title: "YouTube" },
  ],
  domainsToday: { Z2l0aHViLmNvbQ: 123456, eW91dHViZS5jb20: 789 },
  updatedAt: 1699999999999,
};

test("device can write full browser state but parents cannot", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/state/browser").set(browserState)
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/state/browser").set(browserState)
  );
  await assertFails(
    dbAs("otherParent").ref("devices/tv1/state/browser").update({ tabCount: 3 })
  );
});

test("device can patch browser state fields and subnodes", async () => {
  // A patch of live fields alone cannot create the node: required fields missing.
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/browser").update({ activeTab: "Docs" })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/state/browser").set(browserState)
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/state/browser").update({
      activeTab: "YouTube",
      activeUrl: "https://youtube.com/",
      tabCount: 10,
      updatedAt: 1700000000000,
    })
  );
  await assertSucceeds(
    dbAs("tvUid")
      .ref("devices/tv1/state/browser")
      .update({ domainsToday: { Z2l0aHViLmNvbQ: 130000 } })
  );
  await assertSucceeds(
    dbAs("tvUid")
      .ref("devices/tv1/state/browser/domainsToday/eW91dHViZS5jb20")
      .set(800)
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/state/browser/tabs/2").set({ title: "Docs" })
  );
  await assertSucceeds(
    dbAs("tvUid")
      .ref("devices/tv1/state/browser/tabs/1")
      .update({ url: "https://youtube.com/watch?v=abc" })
  );
});

test("browser state rejects invalid titles counts urls and unknown fields", async () => {
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/browser").set({
      ...browserState,
      tabs: [{ title: "a".repeat(5000) }],
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/browser/tabs/0").set({
      title: "b".repeat(301),
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/browser").set({
      ...browserState,
      tabs: [{ title: "Tab", url: "https://x.com/", evil: 1 }],
    })
  );
  await assertFails(
    dbAs("tvUid")
      .ref("devices/tv1/state/browser")
      .set({ ...browserState, tabCount: -1 })
  );
  await assertFails(
    dbAs("tvUid")
      .ref("devices/tv1/state/browser")
      .set({ ...browserState, tabCount: 1001 })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/browser").set({
      ...browserState,
      browser: "x".repeat(10000),
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/browser").set({
      ...browserState,
      domainsToday: { Z2l0aHViLmNvbQ: 86400001 },
    })
  );
  await assertFails(
    dbAs("tvUid")
      .ref("devices/tv1/state/browser")
      .set({ ...browserState, injected: true })
  );
});

test("sync runtime accepts lastBrowserWriteAt and still rejects unknown fields", async () => {
  await assertSucceeds(
    dbAs("tvUid")
      .ref("devices/tv1/sync/runtime")
      .update({ lastBrowserWriteAt: 1700000000000 })
  );
  await assertFails(
    dbAs("tvUid")
      .ref("devices/tv1/sync/runtime")
      .update({ lastBrowserWriteAt: "not-a-number" })
  );
  await assertFails(
    dbAs("tvUid")
      .ref("devices/tv1/sync/runtime")
      .update({ lastBrowserWriteNanoseconds: 1 })
  );
});

test("device can append tab timeline entries to activity history", async () => {
  const tabEntry = {
    id: "tab-1",
    type: "tab",
    appKey: "c:\\path\\brave.exe",
    appLabel: "Brave",
    title: "GitHub",
    startedAt: 1000,
    endedAt: 60000,
    captureSource: "agent",
    updatedAt: 60000,
  };
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/activity/history/tab-1").set(tabEntry)
  );
  await assertFails(
    dbAs("tvUid")
      .ref("devices/tv1/activity/history/tab-2")
      .set({ ...tabEntry, id: "tab-2", type: "window" })
  );
});

test("tab timeline entries may carry a page url (browser tab sessions)", async () => {
  const tabEntry = {
    id: "tab-url-1",
    type: "tab",
    appKey: "c:\\path\\brave.exe",
    appLabel: "GitHub",
    title: "GitHub",
    url: "https://github.com/guardpulse",
    startedAt: 1000,
    endedAt: 60000,
    captureSource: "agent",
    updatedAt: 60000,
  };
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/activity/history/tab-url-1").set(tabEntry)
  );
  await assertFails(
    dbAs("tvUid")
      .ref("devices/tv1/activity/history/tab-url-2")
      .set({ ...tabEntry, id: "tab-url-2", url: "x".repeat(3000) })
  );
});

test("sessionLimitMinutes: valid per-app value accepted on control apps and mode apps", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/control/v2").set(
      baseControl({
        revisionId: "rev-session-1",
        apps: {
          Y29tLnZpZGVv: {
            packageKey: "Y29tLnZpZGVv",
            packageName: "com.video",
            manualBlocked: false,
            dailyLimitMinutes: 60,
            sessionLimitMinutes: 45,
            updatedAt: 1,
          },
        },
        modes: {
          mode1: {
            modeId: "mode1",
            name: "Homework",
            updatedBy: "parentUid",
            apps: {
              Y29tLnZpZGVv: {
                packageKey: "Y29tLnZpZGVv",
                packageName: "com.video",
                manualBlocked: false,
                sessionLimitMinutes: 1,
                updatedAt: 2,
              },
            },
          },
        },
      })
    )
  );
});

test("sessionLimitMinutes: out-of-range values rejected", async () => {
  for (const bad of [0, -5, 1441, "yes", true]) {
    await assertFails(
      dbAs("parentUid").ref("devices/tv1/control/v2/apps/Y29tLnZpZGVv").set({
        packageKey: "Y29tLnZpZGVv",
        packageName: "com.video",
        manualBlocked: false,
        sessionLimitMinutes: bad,
        updatedAt: 3,
      })
    );
  }
});

test("sessionLimitMinutes: rejected on state apps (agent-written node)", async () => {
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/apps/Y29tLnZpZGVv").set({
      packageName: "com.video",
      requestedSuspended: false,
      enforcementMode: "fallback",
      fallbackLocked: false,
      usageMinutesToday: 1,
      sessionLimitMinutes: 45,
    })
  );
});

test("parent can push and delete a device message; device cannot create", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/messages/msg1").set({
      messageId: "msg1",
      text: "Time for dinner!",
      createdAt: 123,
      sentBy: "parentUid",
    })
  );
  // Device (tvUid) cannot create messages.
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/messages/msg2").set({
      messageId: "msg2",
      text: "spoof",
      createdAt: 1,
      sentBy: "parentUid",
    })
  );
  // Owner delete.
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/messages/msg1").remove());
});

test("message text over 500 chars rejected", async () => {
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/messages/msg3").set({
      messageId: "msg3",
      text: "x".repeat(501),
      createdAt: 1,
      sentBy: "parentUid",
    })
  );
});

test("a second parent cannot steal ownership while one exists", async () => {
  // Arbitrary parent (not tvUid holder, not current owner) may not set ownerUid.
  await assertFails(
    dbAs("otherParent").ref("devices/tv1/meta/ownerUid").set("otherParent")
  );
  // The tvUid holder may only reaffirm the same owner, not swap it.
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/meta").update({ ownerUid: "otherParent" })
  );
  // Only the CURRENT owner may transfer ownership to a new uid.
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/meta").update({ ownerUid: "otherParent" })
  );
});

test("current owner can re-pair own device without unpair command", async () => {
  // meta.ownerUid already == parentUid (the missed-unpair deadlock):
  // the same parent may create a fresh pair request for their own device.
  await assertSucceeds(
    dbAs("parentUid").ref("pairRequests/tv1/repair1").set({
      parentUid: "parentUid",
      secret: "re-secret",
      code: "re-code",
      status: "pending",
      createdAt: 999,
      expiresAt: 1999,
    })
  );
});

// ---------------------------------------------------------------------------
// 0.2.35 audit regressions

test("laptop app dual-write shape (packageKey on legacy policy mirror) is valid", async () => {
  // Real flow: seedControlV2 writes the full control/v2 root first, then
  // ParentRepository.controlUpdate patches BOTH mirrors in one atomic
  // updateChildren. Before 0.2.35 the legacy mirror's whitelist rejected
  // packageKey, which failed the WHOLE multi-path update (every Apps-tab
  // toggle died).
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/control/v2").set({
      schemaVersion: 2,
      revisionId: "seed1",
      safeMode: { enabled: false, until: 0 },
      updatedAt: 1,
      updatedBy: "parentUid",
    })
  );
  const appRow = {
    packageName: "com.video",
    packageKey: "Y29tLnZpZGVv",
    manualBlocked: true,
    dailyLimitMinutes: 30,
    updatedAt: 1,
  };
  // Real controlUpdate bumps revisionId in the SAME atomic patch (the
  // control/v2 validate rejects writes that keep the old revisionId).
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1").update({
      "policy/apps/Y29tLnZpZGVv": appRow,
      "control/v2/apps/Y29tLnZpZGVv": appRow,
      "control/v2/revisionId": "rev2",
      "control/v2/updatedAt": 2,
    })
  );

  // A mismatched packageKey is still rejected (both mirrors).
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/policy/apps/Y29tLnZpZGVv").set({
      packageName: "com.video",
      packageKey: "wrong",
      manualBlocked: true,
      updatedAt: 1,
    })
  );
});

test("laptop mode dual-write shape (packageKey on mode app mirror) is valid", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/policy/modes/mode1").set({
      modeId: "mode1",
      name: "Study",
      createdAt: 1,
      updatedAt: 1,
      updatedBy: "parentUid",
      apps: {
        Y29tLnZpZGVv: {
          packageName: "com.video",
          packageKey: "Y29tLnZpZGVv",
          manualBlocked: true,
          updatedAt: 1,
        },
      },
    })
  );
});

test("laptop (tvUid) can delete a delivered device message", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/messages/m1").set({
      messageId: "m1",
      text: "dinner in 10",
      createdAt: 1,
      sentBy: "parentUid",
    })
  );
  // Delete-after-display: the agent deletes once shown. Before 0.2.35 this
  // write had no tvUid arm and 403'd forever.
  await assertSucceeds(dbAs("tvUid").ref("devices/tv1/messages/m1").remove());
});

test("laptop (tvUid) can delete terminal commands but not pending ones", async () => {
  const base = {
    type: "rescanApps",
    packageName: null,
    requestedBy: "parentUid",
    createdAt: 1,
  };
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/commands/c1").set({ ...base, status: "pending" })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/commands/c1").update({ status: "running", claimedAt: 2 })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/commands/c1").update({ status: "done", completedAt: 3 })
  );
  // Terminal cleanup (retention): now allowed for the device.
  await assertSucceeds(dbAs("tvUid").ref("devices/tv1/commands/c1").remove());
  // A pending command must NOT be deletable by the device.
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/commands/c2").set({ ...base, status: "pending" })
  );
  await assertFails(dbAs("tvUid").ref("devices/tv1/commands/c2").remove());
});

test("laptop (tvUid) can delete decided unlock requests but not pending ones", async () => {
  const base = {
    requestId: "u1",
    packageName: "com.game",
    reason: "want to play",
    status: "pending",
    createdAt: 1,
    expiresAt: 999,
  };
  // The DEVICE creates unlock requests (Ask Parent flow).
  await assertSucceeds(dbAs("tvUid").ref("devices/tv1/unlockRequests/u1").set(base));
  await assertFails(dbAs("tvUid").ref("devices/tv1/unlockRequests/u1").remove());
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/unlockRequests/u1").update({ status: "approved" })
  );
  // Applied + terminal: device retention delete now allowed.
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/unlockRequests/u1").update({
      tvApplyStatus: "applied",
      tvAppliedAt: 2,
    })
  );
  await assertSucceeds(dbAs("tvUid").ref("devices/tv1/unlockRequests/u1").remove());
});

test("heartbeat may carry stoppedBy=parentPin (PIN-verified uninstall) but not other values", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/heartbeat").set({
      online: false,
      lastSeen: 1,
      stoppedBy: "parentPin",
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/heartbeat").set({
      online: false,
      lastSeen: 1,
      stoppedBy: "forged",
    })
  );
});

test("security/runtime accepts customBlockedDomainsActive boolean", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/security/runtime").update({
      customBlockedDomainsActive: true,
    })
  );
});

test("tamperEvents are create-only for tvUid and deletable by ownerUid", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/tamperEvents/t1").set({
      type: "agentKilled",
      createdAt: 100,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/tamperEvents/t1").update({ message: "tampered" })
  );
  await assertFails(dbAs("tvUid").ref("devices/tv1/tamperEvents/t1").remove());
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/tamperEvents/t1").remove());
});

test("parentUid can delete pending pairRequests while tvUid cannot", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("pairRequests/tv1/pairPending").set({
      parentUid: "parentUid",
      code: "123456",
      createdAt: 1,
      expiresAt: 300001,
      status: "pending",
    })
  );
  await assertFails(dbAs("tvUid").ref("pairRequests/tv1/pairPending").remove());
  await assertSucceeds(dbAs("parentUid").ref("pairRequests/tv1/pairPending").remove());
});

test("updatedBy/requestedBy must match auth.uid on control/v2/pin, unlockRequests, and commands", async () => {
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set({
      schemaVersion: 2,
      revisionId: "rev-forged-pin",
      updatedAt: 10,
      updatedBy: "parentUid",
      safeMode: { enabled: false, until: 0 },
      pin: {
        salt: "MDEyMzQ1Njc4OWFiY2RlZg",
        hash: "9UI-qC10YGAs3EmhUfE4S5cFc2P_Psp3Kwc3_nbS1gc",
        version: 2,
        algorithm: "PBKDF2WithHmacSHA256",
        iterations: 210000,
        updatedBy: "otherParent",
      },
    })
  );

  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/unlockRequests/uForged").set({
      requestId: "uForged",
      packageName: "com.game",
      reason: "manual",
      status: "pending",
      createdAt: 1,
    })
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/unlockRequests/uForged").update({
      status: "approved",
      updatedBy: "otherParent",
    })
  );

  await assertFails(
    dbAs("parentUid").ref("devices/tv1/commands/cmdForged").set({
      type: "rescanApps",
      requestedBy: "otherParent",
      createdAt: 1,
      status: "pending",
    })
  );
});

test("co-owner management is ownerUid-only and co-owner permissions match parent", async () => {
  // ownerUid grants coOwnerUid
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/coOwners/coOwnerUid").set(true));

  // non-boolean rejected
  await assertFails(dbAs("parentUid").ref("devices/tv1/coOwners/coOwnerUid").set("yes"));

  // coOwnerUid can read own coOwners entry, tvUid can read, unrelated user cannot
  await assertSucceeds(dbAs("coOwnerUid").ref("devices/tv1/coOwners/coOwnerUid").get());
  await assertSucceeds(dbAs("tvUid").ref("devices/tv1/coOwners/coOwnerUid").get());
  await assertFails(dbAs("otherParent").ref("devices/tv1/coOwners/coOwnerUid").get());

  // coOwnerUid cannot manage coOwners or transfer meta/ownerUid
  await assertFails(dbAs("coOwnerUid").ref("devices/tv1/coOwners/otherParent").set(true));
  await assertFails(
    dbAs("coOwnerUid").ref("devices/tv1/meta").update({ ownerUid: "coOwnerUid" })
  );

  // ownerUid can mirror device into coOwnerUid's users node when coOwners/coOwnerUid == true
  await assertSucceeds(
    dbAs("parentUid").ref("users/coOwnerUid/devices/tv1").set({
      deviceId: "tv1",
      label: "Mi TV",
      pairedAt: 10,
    })
  );
  // cannot mirror into unrelated non-coOwner user
  await assertFails(
    dbAs("parentUid").ref("users/otherParent/devices/tv1").set({
      deviceId: "tv1",
      label: "Mi TV",
      pairedAt: 10,
    })
  );

  // coOwnerUid can read device and write control/v2, sync/desired, policy, security, messages, customSites, commands, unlockRequests
  await assertSucceeds(dbAs("coOwnerUid").ref("devices/tv1/apps").get());
  await assertSucceeds(
    dbAs("coOwnerUid").ref("devices/tv1").update({
      "control/v2": {
        schemaVersion: 2,
        revisionId: "co-rev-1",
        updatedAt: 20,
        updatedBy: "coOwnerUid",
        safeMode: { enabled: false, until: 0 },
      },
      "sync/desired": {
        revisionId: "co-rev-1",
        kind: "safeMode",
        requestedAt: 20,
        requestedBy: "coOwnerUid",
      },
    })
  );
  await assertSucceeds(
    dbAs("coOwnerUid").ref("devices/tv1/policy/apps/Y29tLnZpZGVv").set({
      packageName: "com.video",
      manualBlocked: true,
      updatedAt: 21,
    })
  );
  await assertSucceeds(
    dbAs("coOwnerUid").ref("devices/tv1/security/safeMode").set({
      enabled: true,
      until: 1800022,
      startedAt: 22,
      startedBy: "coOwnerUid",
    })
  );
  await assertSucceeds(
    dbAs("coOwnerUid").ref("devices/tv1/security/pin").set({
      salt: "MDEyMzQ1Njc4OWFiY2RlZg",
      hash: "9UI-qC10YGAs3EmhUfE4S5cFc2P_Psp3Kwc3_nbS1gc",
      version: 2,
      algorithm: "PBKDF2WithHmacSHA256",
      iterations: 210000,
      updatedAt: 23,
      updatedBy: "coOwnerUid",
    })
  );
  await assertSucceeds(
    dbAs("coOwnerUid").ref("devices/tv1/messages/coMsg").set({
      messageId: "coMsg",
      text: "bedtime",
      createdAt: 24,
      sentBy: "coOwnerUid",
    })
  );
  await assertSucceeds(
    dbAs("coOwnerUid").ref("devices/tv1/customSites").set(["example.com"])
  );
  await assertSucceeds(
    dbAs("coOwnerUid").ref("devices/tv1/commands/coCmd").set({
      type: "fetchLogs",
      requestedBy: "coOwnerUid",
      createdAt: 25,
      status: "pending",
    })
  );

  // revoking coOwnerUid removes access
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/coOwners/coOwnerUid").set(null));
  await assertFails(dbAs("coOwnerUid").ref("devices/tv1/apps").get());
  await assertFails(
    dbAs("coOwnerUid").ref("devices/tv1/commands/coCmd2").set({
      type: "fetchLogs",
      requestedBy: "coOwnerUid",
      createdAt: 26,
      status: "pending",
    })
  );
});

test("diagnostics/logs is writable by tvUid with size limit and readable by owner and co-owner", async () => {
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/coOwners/coOwnerUid").set(true));

  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/diagnostics/logs").set({
      logs: "line1\nline2",
      updatedAt: 100,
    })
  );

  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/diagnostics/logs").get());
  await assertSucceeds(dbAs("coOwnerUid").ref("devices/tv1/diagnostics/logs").get());
  await assertFails(dbAs("otherParent").ref("devices/tv1/diagnostics/logs").get());
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/diagnostics/logs").set({
      logs: "forged",
      updatedAt: 101,
    })
  );

  // > 65536 chars rejected
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/diagnostics/logs").set({
      logs: "a".repeat(65537),
      updatedAt: 102,
    })
  );
  // unknown field rejected
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/diagnostics/logs").set({
      logs: "ok",
      updatedAt: 103,
      extra: 1,
    })
  );
});

test("fetchLogs command type is accepted", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/commands/cmdLogs").set({
      type: "fetchLogs",
      requestedBy: "parentUid",
      createdAt: 1,
      status: "pending",
    })
  );
});

test("unlockRequests allow optional note up to 120 chars", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/unlockRequests/uNoteOk").set({
      requestId: "uNoteOk",
      packageName: "com.game",
      reason: "manual",
      status: "pending",
      createdAt: 1,
      note: "Need this for homework project",
    })
  );

  await assertFails(
    dbAs("tvUid").ref("devices/tv1/unlockRequests/uNoteLong").set({
      requestId: "uNoteLong",
      packageName: "com.game",
      reason: "manual",
      status: "pending",
      createdAt: 1,
      note: "x".repeat(121),
    })
  );
});

test("control/v2 schedule weeklyWindows validates day keys and minute bounds", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/control/v2").set({
      schemaVersion: 2,
      revisionId: "rev-weekly-1",
      updatedAt: 10,
      updatedBy: "parentUid",
      safeMode: { enabled: false, until: 0 },
      schedule: {
        enabled: true,
        startMinute: 1200,
        endMinute: 420,
        weeklyWindows: {
          mon: [{ startMinute: 0, endMinute: 420 }],
          sat: { 0: { startMinute: 1260, endMinute: 1439 } },
        },
      },
    })
  );

  // invalid day key rejected
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set({
      schemaVersion: 2,
      revisionId: "rev-weekly-bad-day",
      updatedAt: 11,
      updatedBy: "parentUid",
      safeMode: { enabled: false, until: 0 },
      schedule: {
        enabled: true,
        startMinute: 1200,
        endMinute: 420,
        weeklyWindows: {
          funday: [{ startMinute: 0, endMinute: 420 }],
        },
      },
    })
  );

  // out-of-range minute rejected
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2").set({
      schemaVersion: 2,
      revisionId: "rev-weekly-bad-min",
      updatedAt: 12,
      updatedBy: "parentUid",
      safeMode: { enabled: false, until: 0 },
      schedule: {
        enabled: true,
        startMinute: 1200,
        endMinute: 420,
        weeklyWindows: {
          mon: [{ startMinute: 0, endMinute: 1440 }],
        },
      },
    })
  );
});

test("control/v2 autoModes, siteRules, strictFocus, guardFlags, bonus and matching sync/desired kinds", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1").update({
      "control/v2": {
        schemaVersion: 2,
        revisionId: "rev-features-1",
        updatedAt: 100,
        updatedBy: "parentUid",
        safeMode: { enabled: false, until: 0 },
        autoModes: [
          { modeId: "study", days: ["mon", "wed"], startMinute: 900, endMinute: 1080 },
        ],
        siteRules: {
          yt: {
            domain: "youtube.com",
            blocked: false,
            dailyLimitMinutes: 45,
            startMinute: 480,
            endMinute: 1200,
          },
        },
        strictFocus: {
          enabled: true,
          until: 999999,
          challengeRequired: true,
        },
        guardFlags: {
          safeSearch: true,
          blockPortableApps: true,
          blockUsbExecution: false,
          dnsProxy: true,
          pomodoroMinutes: 25,
        },
        bonus: {
          deviceBonusMinutes: 30,
          appBonusMinutes: { Y29tLnZpZGVv: 15 },
          dayKey: "2026-12-14",
        },
      },
      "sync/desired": {
        revisionId: "rev-features-1",
        kind: "autoModes",
        requestedAt: 100,
        requestedBy: "parentUid",
      },
    })
  );

  for (const kind of ["siteRules", "strictFocus", "guardFlags", "bonus"]) {
    await assertSucceeds(
      dbAs("parentUid").ref("devices/tv1/sync/desired").set({
        revisionId: "rev-features-1",
        kind,
        requestedAt: 101,
        requestedBy: "parentUid",
      })
    );
  }

  // invalid autoModes (empty days)
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2/autoModes/0").set({
      modeId: "study",
      days: [],
      startMinute: 900,
      endMinute: 1080,
    })
  );

  // invalid siteRules (domain > 253)
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2/siteRules/bad").set({
      domain: "a".repeat(254),
      blocked: true,
    })
  );

  // invalid siteRules (dailyLimitMinutes out of 1..1440)
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2/siteRules/bad2").set({
      domain: "example.com",
      dailyLimitMinutes: 0,
    })
  );

  // invalid strictFocus (until < 0)
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2/strictFocus").set({
      enabled: true,
      until: -1,
    })
  );

  // invalid guardFlags (pomodoroMinutes > 240)
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2/guardFlags").set({
      pomodoroMinutes: 241,
    })
  );

  // invalid bonus (deviceBonusMinutes > 1440)
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2/bonus").set({
      deviceBonusMinutes: 1441,
    })
  );
});

test("commands allow captureSnapshot and grantBonus", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/commands/cmdSnap").set({
      type: "captureSnapshot",
      requestedBy: "parentUid",
      createdAt: 1,
      status: "pending",
    })
  );

  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/commands/cmdBonus").set({
      type: "grantBonus",
      requestedBy: "parentUid",
      createdAt: 2,
      status: "pending",
    })
  );

  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/commands/cmdUpdate").set({
      type: "checkUpdate",
      requestedBy: "parentUid",
      createdAt: 3,
      status: "pending",
    })
  );
});

test("diagnostics hardening, snapshot, and dnsQueries permissions and validation", async () => {
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/coOwners/coOwnerUid").set(true));

  // hardening
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/diagnostics/hardening").set({
      bitlocker: true,
      secureBoot: true,
      uacEnabled: true,
      standardAccount: true,
      vpnAdapters: ["WireGuard"],
      score: 95,
      updatedAt: 100,
    })
  );
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/diagnostics/hardening").get());
  await assertSucceeds(dbAs("coOwnerUid").ref("devices/tv1/diagnostics/hardening").get());
  await assertFails(dbAs("otherParent").ref("devices/tv1/diagnostics/hardening").get());
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/diagnostics/hardening").set({
      score: 100,
      updatedAt: 101,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/diagnostics/hardening").set({
      score: 101,
      updatedAt: 102,
    })
  );

  // snapshot
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/diagnostics/snapshot").set({
      imageBase64: "AQID",
      capturedAt: 200,
      expiresAt: 500,
    })
  );
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/diagnostics/snapshot").get());
  await assertSucceeds(dbAs("coOwnerUid").ref("devices/tv1/diagnostics/snapshot").get());
  await assertFails(dbAs("otherParent").ref("devices/tv1/diagnostics/snapshot").get());
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/diagnostics/snapshot").set({
      imageBase64: "forged",
      capturedAt: 201,
      expiresAt: 501,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/diagnostics/snapshot").set({
      imageBase64: "a".repeat(262145),
      capturedAt: 202,
      expiresAt: 502,
    })
  );
  await assertFails(dbAs("otherParent").ref("devices/tv1/diagnostics/snapshot").remove());
  await assertSucceeds(dbAs("coOwnerUid").ref("devices/tv1/diagnostics/snapshot").remove());

  // dnsQueries
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/diagnostics/dnsQueries/q1").set({
      domain: "example.com",
      blocked: false,
      timestamp: 300,
    })
  );
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/diagnostics/dnsQueries").get());
  await assertSucceeds(dbAs("coOwnerUid").ref("devices/tv1/diagnostics/dnsQueries").get());
  await assertFails(dbAs("otherParent").ref("devices/tv1/diagnostics/dnsQueries").get());
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/diagnostics/dnsQueries/q2").set({
      domain: "forged.com",
    })
  );
});

test("security/recoveryHashes is writable by tvUid and readable by ownerUid and tvUid", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/security/recoveryHashes").set({
      0: "hash_a",
      1: "hash_b",
    })
  );
  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/security/recoveryHashes").get());
  await assertSucceeds(dbAs("tvUid").ref("devices/tv1/security/recoveryHashes").get());
  await assertFails(dbAs("otherParent").ref("devices/tv1/security/recoveryHashes").get());
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/security/recoveryHashes").set({
      0: "forged",
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/security/recoveryHashes").set({
      0: 12345,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/security/recoveryHashes").set({
      0: "",
    })
  );
  // co-owner must NOT read security/recoveryHashes
  await assertFails(dbAs("coOwnerUid").ref("devices/tv1/security/recoveryHashes").get());
});

test("users/$uid/devices/$deviceId allows optional stoppedBy and platform", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("users/parentUid/devices/tv1").update({
      stoppedBy: "parentPin",
      platform: "windows",
    })
  );
  await assertFails(
    dbAs("parentUid").ref("users/parentUid/devices/tv1").update({
      stoppedBy: "kid",
    })
  );
  await assertFails(
    dbAs("parentUid").ref("users/parentUid/devices/tv1").update({
      platform: "x".repeat(33),
    })
  );
});

test("diagnostics/dnsQueries enforces domain, blocked, and timestamp/timestampMs schema", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/diagnostics/dnsQueries/qMs").set({
      domain: "example.org",
      blocked: true,
      timestampMs: 400,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/diagnostics/dnsQueries/qBad1").set("raw-string")
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/diagnostics/dnsQueries/qBad2").set({
      domain: "example.org",
      blocked: true,
      // missing timestamp and timestampMs
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/diagnostics/dnsQueries/qBad3").set({
      domain: "example.org",
      blocked: true,
      timestamp: 500,
      extra: true,
    })
  );
});

test("autoModes.days accepts mon..sun and 0..6, rejects invalid values", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/control/v2").set({
      schemaVersion: 2,
      revisionId: "rev-am-days-ok",
      updatedAt: 100,
      updatedBy: "parentUid",
      safeMode: { enabled: false, until: 0 },
      autoModes: [
        { modeId: "study", days: ["mon", "sun"], startMinute: 900, endMinute: 1080 },
        { modeId: "weekend", days: [0, 6], startMinute: 600, endMinute: 1200 },
      ],
    })
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2/autoModes/0").set({
      modeId: "study",
      days: ["funday"],
      startMinute: 900,
      endMinute: 1080,
    })
  );
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2/autoModes/0").set({
      modeId: "study",
      days: [7],
      startMinute: 900,
      endMinute: 1080,
    })
  );
});

test("V2.1 meta E2EE fields, devices/e2eeKeys, and users/pushTokens", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/meta").update({
      devicePubKey: "pubKeyBase64Url",
      keyAlgorithm: "X25519",
      keyUpdatedAt: 1000,
      e2eeVersion: 1,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/meta").update({
      e2eeVersion: 0,
    })
  );

  await assertSucceeds(dbAs("parentUid").ref("devices/tv1/coOwners/coUid").set(true));
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1/e2eeKeys/k1").set({
      pubKey: "ownerPub",
      algorithm: "X25519",
      wrappedKey: "wrapped",
      version: 1,
      updatedAt: 1001,
      updatedBy: "parentUid",
    })
  );
  await assertSucceeds(
    dbAs("coUid").ref("devices/tv1/e2eeKeys/k2").set({
      pubKey: "coPub",
      updatedAt: 1002,
      updatedBy: "coUid",
    })
  );
  await assertSucceeds(dbAs("tvUid").ref("devices/tv1/e2eeKeys/k1").get());
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/e2eeKeys/k3").set({
      pubKey: "tvPub",
      updatedAt: 1003,
    })
  );
  await assertFails(dbAs("otherParent").ref("devices/tv1/e2eeKeys/k1").get());

  await assertSucceeds(
    dbAs("parentUid").ref("users/parentUid/pushTokens/t1").set({
      token: "fcm-token-123",
      platform: "android",
      appVersion: "0.2.50",
      updatedAt: 1004,
    })
  );
  await assertSucceeds(dbAs("parentUid").ref("users/parentUid/pushTokens/t1").get());
  await assertFails(dbAs("otherParent").ref("users/parentUid/pushTokens/t1").get());
  await assertFails(
    dbAs("otherParent").ref("users/parentUid/pushTokens/t2").set({
      token: "forged",
      updatedAt: 1005,
    })
  );
});

test("V2.1 optional stateSeq, encrypted snapshot, and SPAKE2+ pairRequests", async () => {
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/state/apps/Y29tLnZpZGVv").set({
      packageName: "com.video",
      requestedSuspended: false,
      enforcementMode: "fallback",
      fallbackLocked: false,
      usageMinutesToday: 1,
      stateSeq: 12,
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/state/apps/Y29tLnZpZGVv").update({
      stateSeq: 1.5,
    })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/state/browser").set({
      browser: "chrome",
      tabCount: 2,
      updatedAt: 100,
      stateSeq: 3,
    })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/heartbeat").set({
      online: true,
      lastSeen: 100,
      stateSeq: 4,
    })
  );
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1").update({
      "control/v2": {
        schemaVersion: 2,
        revisionId: "rev-seq-1",
        updatedAt: 100,
        updatedBy: "parentUid",
        safeMode: { enabled: false, until: 0 },
      },
      "sync/desired": {
        revisionId: "rev-seq-1",
        kind: "migration",
        requestedAt: 100,
        requestedBy: "parentUid",
      },
    })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/sync/runtime").set({
      connected: true,
      sessionId: "sess-seq",
      protocolVersion: 2,
      stateSeq: 5,
    })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/sync/applied").set({
      revisionId: "rev-seq-1",
      status: "applied",
      appliedAt: 101,
      sessionId: "sess-seq",
      stateSeq: 6,
    })
  );

  // encrypted snapshot without plaintext imageBase64
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/diagnostics/snapshot").set({
      enc: "ciphertextBase64",
      iv: "ivBase64",
      kid: "k1",
      epk: "ephemeralPub",
      alg: "AES-256-GCM",
      v: 1,
      capturedAt: 200,
      expiresAt: 500,
    })
  );
  // missing both imageBase64 and enc/iv fails
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/diagnostics/snapshot").set({
      kid: "k1",
      capturedAt: 200,
      expiresAt: 500,
    })
  );

  // SPAKE2+ / E2EE pairRequest fields
  await testEnv.withSecurityRulesDisabled(async (context) => {
    await context.database().ref("devices/tv1/meta/ownerUid").remove();
  });
  await assertSucceeds(
    dbAs("parentUid").ref("pairRequests/tv1/spake1").set({
      parentUid: "parentUid",
      createdAt: 1,
      expiresAt: 300001,
      status: "pending",
      protocol: "spake2p",
      spakeMsgA: "msgA",
      parentPubKey: "pPub",
      nonce: "n1",
      state: "init",
    })
  );
  await assertSucceeds(
    dbAs("tvUid").ref("pairRequests/tv1/spake1").update({
      status: "accepted",
      spakeMsgB: "msgB",
      confirmA: "cA",
      confirmB: "cB",
      devicePubKey: "dPub",
      wrappedSecret: "wSec",
      respondedAt: 2,
    })
  );
});

test("v0.5.0 siteRules exactHost, guardFlags browser controls, and runtime browserProtection", async () => {
  await assertSucceeds(
    dbAs("parentUid").ref("devices/tv1").update({
      "control/v2": {
        schemaVersion: 2,
        revisionId: "rev-v050-1",
        updatedAt: 500,
        updatedBy: "parentUid",
        safeMode: { enabled: false, until: 0 },
        siteRules: {
          yt: {
            domain: "youtube.com",
            blocked: true,
            exactHost: true,
          },
          docs: {
            domain: "docs.example.com/PathCase",
            blocked: false,
            exactHost: false,
          },
        },
        guardFlags: {
          safeSearch: true,
          strictBrowserGuard: true,
          websiteAllowlistOnly: true,
          blockOtherExtensions: true,
          blockUnsupportedBrowsers: true,
          pomodoroMinutes: 0,
        },
      },
      "sync/desired": {
        revisionId: "rev-v050-1",
        kind: "guardFlags",
        requestedAt: 500,
        requestedBy: "parentUid",
      },
    })
  );

  // reject non-boolean exactHost
  await assertFails(
    dbAs("parentUid").ref("devices/tv1/control/v2/siteRules/badExact").set({
      domain: "example.com",
      exactHost: "yes",
    })
  );

  // reject non-boolean v0.5.0 guardFlags
  for (const field of [
    "websiteAllowlistOnly",
    "blockOtherExtensions",
    "blockUnsupportedBrowsers",
  ]) {
    await assertFails(
      dbAs("parentUid").ref("devices/tv1/control/v2/guardFlags").update({
        [field]: "true",
      })
    );
  }

  // accept browserProtection string enums
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/security/runtime/browserProtection").set({
      chrome: "protected",
      edge: "basic_only",
      brave: "not_protected",
    })
  );

  // accept browserProtection objects
  await assertSucceeds(
    dbAs("tvUid").ref("devices/tv1/security/runtime/browserProtection").set({
      chrome: {
        status: "protected",
        lastAckRevision: "rev-v050-1",
        extensionConnected: true,
      },
      vivaldi: {
        status: "basic_only",
        extensionConnected: false,
      },
      firefox: "not_protected",
    })
  );

  // reject invalid browserProtection status enum (string and object)
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/security/runtime/browserProtection/chrome").set("partial")
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/security/runtime/browserProtection/edge").set({
      status: "unknown",
      extensionConnected: false,
    })
  );

  // reject invalid browserProtection field type & unknown field
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/security/runtime/browserProtection/chrome").set({
      status: "protected",
      extensionConnected: "yes",
    })
  );
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/security/runtime/browserProtection/chrome").set({
      status: "protected",
      extra: true,
    })
  );

  // reject unsupported browser key
  await assertFails(
    dbAs("tvUid").ref("devices/tv1/security/runtime/browserProtection/opera").set("protected")
  );
});
