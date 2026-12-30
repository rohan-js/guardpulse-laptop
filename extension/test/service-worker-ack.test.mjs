import assert from "node:assert/strict";
import test from "node:test";

// Single shared chrome mock because compat.js captures globalThis.chrome once per module graph.
const sentMessages = [];
const callOrder = [];
let nativeMessageListener = null;
let updateDynamicRulesImpl = null;
let updateEnabledRulesetsImpl = null;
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
    getManifest: () => ({ version: "0.5.0" }),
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
  tabs: {
    query: async () => [],
    get: async () => ({}),
    update: async () => {},
    onActivated: noopEvent(),
    onUpdated: noopEvent(),
    onRemoved: noopEvent(),
  },
  alarms: {
    create: () => {},
    onAlarm: noopEvent(),
  },
  webNavigation: {
    onBeforeNavigate: noopEvent(),
    onHistoryStateUpdated: noopEvent(),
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
});
