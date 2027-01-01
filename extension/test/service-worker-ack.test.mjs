import assert from "node:assert/strict";
import test from "node:test";

// Single shared chrome mock because compat.js captures globalThis.chrome once per module graph.
const sentMessages = [];
const callOrder = [];
const browsingDataCalls = [];
const tabUpdates = [];
const alarmCreates = [];
let nativeMessageListener = null;
let historyStateUpdatedListener = null;
let updateDynamicRulesImpl = null;
let updateEnabledRulesetsImpl = null;
let browsingDataRemoveImpl = null;
let queryTabsImpl = async () => [];
let getTabImpl = async () => ({});
let getAlarmImpl = async () => null;
const noopEvent = () => ({ addListener() {}, removeListener() {} });

const origSetInterval = globalThis.setInterval;
globalThis.setInterval = (...args) => {
  const handle = origSetInterval(...args);
  handle?.unref?.();
  return handle;
};

const port = {
  onMessage: {
    addListener(fn) {
      nativeMessageListener = fn;
    },
  },
  onDisconnect: noopEvent(),
  postMessage(msg) {
    callOrder.push(`post:${msg.t}:${msg.ok}`);
    sentMessages.push(msg);
  },
};

globalThis.chrome = {
  runtime: {
    lastError: null,
    getURL: (rel) => `chrome-extension://test-ext/${String(rel ?? "").replace(/^\/+/, "")}`,
    getManifest: () => ({ version: "0.6.0" }),
    connectNative: () => port,
    sendMessage: () => Promise.resolve(),
    onInstalled: noopEvent(),
    onStartup: noopEvent(),
    onMessage: noopEvent(),
  },
  storage: {
    local: {
      get: async () => ({}),
      set: async () => {},
    },
    session: {
      get: async () => ({}),
      set: async () => {},
    },
  },
  declarativeNetRequest: {
    getDynamicRules: async () => [],
    updateDynamicRules: async (opts) => {
      callOrder.push("dnr:dynamic:start");
      if (updateDynamicRulesImpl) await updateDynamicRulesImpl(opts);
      callOrder.push("dnr:dynamic:done");
    },
    updateEnabledRulesets: async (opts) => {
      callOrder.push("dnr:static:start");
      if (updateEnabledRulesetsImpl) await updateEnabledRulesetsImpl(opts);
      callOrder.push("dnr:static:done");
    },
  },
  browsingData: {
    remove: async (options, dataToRemove) => {
      browsingDataCalls.push({ options, dataToRemove });
      if (browsingDataRemoveImpl) await browsingDataRemoveImpl(options, dataToRemove);
    },
  },
  tabs: {
    query: async (q) => queryTabsImpl(q),
    get: async (id) => getTabImpl(id),
    update: async (tabId, updateProps) => {
      tabUpdates.push({ tabId, updateProps });
    },
    onActivated: noopEvent(),
    onUpdated: noopEvent(),
    onRemoved: noopEvent(),
  },
  alarms: {
    get: async (name) => getAlarmImpl(name),
    create: (name, info) => {
      alarmCreates.push({ name, info });
    },
    onAlarm: noopEvent(),
  },
  webNavigation: {
    onBeforeNavigate: noopEvent(),
    onHistoryStateUpdated: {
      addListener(fn) {
        historyStateUpdatedListener = fn;
      },
      removeListener() {},
    },
    onReferenceFragmentUpdated: noopEvent(),
  },
};

await import("../src/service-worker.js");
await new Promise((r) => setTimeout(r, 20));

async function dispatchNativeMessage(msg) {
  assert.ok(nativeMessageListener, "nativeMessageListener should be registered");
  nativeMessageListener(msg);
  await new Promise((r) => setTimeout(r, 30));
}

test("service worker sends ok=true ACK strictly AFTER DNR install resolves", async () => {
  callOrder.length = 0;
  sentMessages.length = 0;
  updateDynamicRulesImpl = () => new Promise((r) => setTimeout(r, 10));
  updateEnabledRulesetsImpl = null;

  await dispatchNativeMessage({
    t: "policy",
    revisionId: "rev-42",
    domains: ["facebook.com"],
    contentFilter: ["adult"],
  });

  const ack = sentMessages.find((m) => m.t === "ack");
  assert.ok(ack, "expected ack message");
  assert.equal(ack.revisionId, "rev-42");
  assert.equal(ack.ok, true);
  assert.equal(typeof ack.appliedAt, "number");

  const dnrDoneIdx = callOrder.indexOf("dnr:static:done");
  const ackIdx = callOrder.indexOf("post:ack:true");
  assert.ok(dnrDoneIdx >= 0 && ackIdx > dnrDoneIdx, `expected ack after DNR install, order=${callOrder.join(",")}`);
});

test("service worker sends ok=false ACK with error when DNR install rejects", async () => {
  callOrder.length = 0;
  sentMessages.length = 0;
  browsingDataCalls.length = 0;
  updateDynamicRulesImpl = async () => {
    throw new Error("quota exceeded");
  };
  updateEnabledRulesetsImpl = null;

  await dispatchNativeMessage({
    t: "policy",
    revisionId: "rev-fail-9",
    domains: ["example.com"],
  });

  const ack = sentMessages.find((m) => m.t === "ack");
  assert.ok(ack, "expected failure ack message");
  assert.equal(ack.revisionId, "rev-fail-9");
  assert.equal(ack.ok, false);
  assert.match(ack.error, /quota exceeded/);
  assert.equal(browsingDataCalls.length, 0, "failed DNR install must not purge service workers");
});

test("policy update purges service workers ONLY for newly blocked origins and swallows errors", async () => {
  sentMessages.length = 0;
  browsingDataCalls.length = 0;
  updateDynamicRulesImpl = null;
  updateEnabledRulesetsImpl = null;
  browsingDataRemoveImpl = null;

  await dispatchNativeMessage({
    t: "policy",
    revisionId: "rev-sw-1",
    domains: ["facebook.com", "reddit.com"],
  });

  assert.equal(browsingDataCalls.length, 1);
  assert.deepEqual(browsingDataCalls[0].dataToRemove, { serviceWorkers: true });
  assert.deepEqual(browsingDataCalls[0].options.origins, [
    "https://reddit.com",
    "https://www.reddit.com",
  ]);

  // Removing a domain must NOT trigger browsingData.remove.
  browsingDataCalls.length = 0;
  await dispatchNativeMessage({
    t: "policy",
    revisionId: "rev-sw-2",
    domains: ["facebook.com"],
  });
  assert.equal(browsingDataCalls.length, 0);

  // If browsingData.remove throws, ACK must still succeed cleanly.
  browsingDataCalls.length = 0;
  sentMessages.length = 0;
  browsingDataRemoveImpl = async () => {
    throw new Error("browsingData unsupported");
  };
  await dispatchNativeMessage({
    t: "policy",
    revisionId: "rev-sw-3",
    domains: ["facebook.com", "tiktok.com"],
  });
  assert.equal(browsingDataCalls.length, 1);
  const ack = sentMessages.find((m) => m.t === "ack" && m.revisionId === "rev-sw-3");
  assert.ok(ack && ack.ok === true, "ACK must still succeed if serviceWorker purge throws");
  browsingDataRemoveImpl = null;
});

test("policy unblock automatically restores open blocked.html tabs without restart", async () => {
  tabUpdates.length = 0;
  updateDynamicRulesImpl = null;
  updateEnabledRulesetsImpl = null;

  queryTabsImpl = async () => [
    {
      id: 101,
      active: true,
      url: "chrome-extension://test-ext/src/blocked.html?reason=domain&rule=reddit.com&url=https%3A%2F%2Fwww.reddit.com%2Fr%2Fnews",
    },
    {
      id: 102,
      active: false,
      url: "chrome-extension://test-ext/src/blocked.html?reason=domain&rule=facebook.com&url=https%3A%2F%2Fwww.facebook.com%2F",
    },
  ];

  // Unblock reddit.com while keeping facebook.com blocked.
  await dispatchNativeMessage({
    t: "policy",
    revisionId: "rev-restore-1",
    domains: ["facebook.com"],
  });

  assert.deepEqual(tabUpdates, [
    { tabId: 101, updateProps: { url: "https://www.reddit.com/r/news" } },
  ]);
  queryTabsImpl = async () => [];
});

test("webNavigation.onHistoryStateUpdated blocks SPA YouTube Shorts transitions immediately", async () => {
  tabUpdates.length = 0;
  updateDynamicRulesImpl = null;
  updateEnabledRulesetsImpl = null;
  let tabsGetCalled = false;
  getTabImpl = async () => {
    tabsGetCalled = true;
    return { active: true };
  };

  await dispatchNativeMessage({
    t: "policy",
    revisionId: "rev-spa-1",
    blockYoutubeShorts: true,
  });

  assert.ok(historyStateUpdatedListener, "onHistoryStateUpdated listener should be registered");
  await historyStateUpdatedListener({
    tabId: 55,
    frameId: 0,
    url: "https://www.youtube.com/shorts/abc123",
  });

  assert.equal(tabsGetCalled, false, "fast-path SPA block should not wait on tabs.get");
  assert.equal(tabUpdates.length, 1);
  assert.equal(tabUpdates[0].tabId, 55);
  assert.match(tabUpdates[0].updateProps.url, /src\/blocked\.html\?.*reason=youtubeShorts/);
  assert.equal(alarmCreates.filter((a) => a.name === "guardpulse-dwell-tick").length, 1);
});
