import { ext } from "./compat.js";

export const NATIVE_HOST_NAME = "com.guardpulse.laptop.host";
const POLICY_CACHE_KEY = "gp_policy_cache";
const USAGE_CACHE_KEY = "gp_usage_cache";

const BACKOFF_INITIAL_MS = 500;
const BACKOFF_MAX_MS = 30_000;

export function detectBrowserName() {
  const ua = String(globalThis.navigator?.userAgent ?? "").toLowerCase();
  if (ua.includes("firefox")) return "firefox";
  if (ua.includes("edg/")) return "edge";
  if (ua.includes("vivaldi")) return "vivaldi";
  if (globalThis.navigator?.brave || ua.includes("brave")) return "brave";
  if (ua.includes("chrome/")) return "chrome";
  return "chromium";
}

export function createEmptyPolicy() {
  return {
    exactDomains: [],
    domains: [],
    paths: [],
    siteRules: {},
    contentFilter: [],
    blockYoutubeShorts: false,
    blockedYoutubeChannels: [],
    revisionId: null,
    updatedAt: 0,
  };
}

export class NativeClient {
  constructor({ onMessage, onStateChange } = {}) {
    this.onMessage = onMessage ?? (() => {});
    this.onStateChange = onStateChange ?? (() => {});
    this.port = null;
    this.connected = false;
    this.attempt = 0;
    this.reconnectTimer = null;
    this.pendingTelemetry = [];
    this.lastError = null;
    this.lastConnectedAt = 0;
  }

  async loadCachedPolicy() {
    try {
      const data = await ext.storage.local.get([POLICY_CACHE_KEY]);
      return data?.[POLICY_CACHE_KEY] ?? createEmptyPolicy();
    } catch {
      return createEmptyPolicy();
    }
  }

  async saveCachedPolicy(policy) {
    try {
      await ext.storage.local.set({ [POLICY_CACHE_KEY]: policy });
    } catch {
      // Ignore storage quota errors; keep in-memory copy active.
    }
  }

  async loadCachedUsage() {
    try {
      const data = await ext.storage.local.get([USAGE_CACHE_KEY]);
      return data?.[USAGE_CACHE_KEY] ?? null;
    } catch {
      return null;
    }
  }

  async saveCachedUsage(usageState) {
    try {
      await ext.storage.local.set({ [USAGE_CACHE_KEY]: usageState });
    } catch {
      // Ignore transient storage errors.
    }
  }

  connect() {
    if (this.port) return;
    if (!ext?.runtime?.connectNative) {
      this.lastError = "nativeMessaging unavailable";
      this.onStateChange({ connected: false, lastError: this.lastError });
      return;
    }

    try {
      const port = ext.runtime.connectNative(NATIVE_HOST_NAME);
      this.port = port;
      this.connected = true;
      this.attempt = 0;
      this.lastError = null;
      this.lastConnectedAt = Date.now();
      this.onStateChange({ connected: true, lastError: null });

      port.onMessage.addListener((message) => {
        try {
          this.onMessage(message);
        } catch (err) {
          console.error("[guardpulse] native message handler failed:", err);
        }
      });

      port.onDisconnect.addListener(() => {
        const runtimeErr = ext.runtime?.lastError?.message ?? "disconnected";
        this.port = null;
        this.connected = false;
        this.lastError = runtimeErr;
        this.onStateChange({ connected: false, lastError: runtimeErr });
        this.scheduleReconnect();
      });

      this.send({
        t: "hello",
        browser: detectBrowserName(),
        extensionVersion: ext.runtime.getManifest?.().version ?? "0.0.0",
        userAgent: globalThis.navigator?.userAgent ?? "",
        ts: Date.now(),
      });

      // Immediately request live policy so newly connected/reloaded extensions sync in <20ms.
      this.send({
        t: "policyGet",
        req: `policy-${Date.now()}`,
        ts: Date.now(),
      });

      this.flushTelemetry();
    } catch (err) {
      this.port = null;
      this.connected = false;
      this.lastError = String(err?.message ?? err);
      this.onStateChange({ connected: false, lastError: this.lastError });
      this.scheduleReconnect();
    }
  }

  scheduleReconnect() {
    if (this.reconnectTimer) return;
    const base = Math.min(BACKOFF_MAX_MS, BACKOFF_INITIAL_MS * 2 ** this.attempt);
    const jitter = Math.round(base * 0.2 * Math.random());
    const delayMs = base + jitter;
    this.attempt += 1;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, delayMs);
  }

  send(payload) {
    if (!this.port || !this.connected) return false;
    try {
      this.port.postMessage(payload);
      return true;
    } catch (err) {
      this.lastError = String(err?.message ?? err);
      return false;
    }
  }

  enqueueTelemetry(item) {
    if (!item || !item.host) return;
    this.pendingTelemetry.push(item);
    if (this.pendingTelemetry.length > 100) {
      this.pendingTelemetry.splice(0, this.pendingTelemetry.length - 100);
    }
  }

  sendAck(revisionId, appliedAt = Date.now()) {
    return this.send({
      t: "ack",
      revisionId: revisionId ?? null,
      appliedAt,
    });
  }

  sendTabClosed(url, reason = null) {
    if (!url) return false;
    return this.send({
      t: "tabClosed",
      url,
      reason,
      ts: Date.now(),
    });
  }

  sendBrowserState(snapshot) {
    if (!snapshot || typeof snapshot !== "object") return false;
    return this.send({
      t: "browser",
      ...snapshot,
      ts: Date.now(),
    });
  }

  flushTelemetry() {
    if (this.pendingTelemetry.length === 0) return false;
    if (!this.connected) return false;
    const batch = this.pendingTelemetry.splice(0, this.pendingTelemetry.length);
    const ok = this.send({
      t: "usageBatch",
      items: batch,
      ts: Date.now(),
    });
    if (!ok) {
      this.pendingTelemetry.unshift(...batch);
    }
    return ok;
  }

  getStatus() {
    return {
      hostName: NATIVE_HOST_NAME,
      connected: this.connected,
      lastError: this.lastError,
      lastConnectedAt: this.lastConnectedAt,
      pendingTelemetry: this.pendingTelemetry.length,
    };
  }
}
