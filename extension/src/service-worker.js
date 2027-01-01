import { ext, getExtensionUrl } from "./compat.js";
import {
  ALL_STATIC_RULESETS,
  buildDynamicDnrRules,
  canonicalWwwHost,
  diffNewlyBlockedOrigins,
  getLocalDateKey,
  matchUrl,
  normalizePolicy,
  unwrapUrl,
} from "./matcher.js";
import { createEmptyPolicy, NativeClient } from "./native-client.js";

const DYNAMIC_RULE_ID_MIN = 10000;
const DWELL_TICK_MS = 5_000;
const DWELL_ALARM_NAME = "guardpulse-dwell-tick";
const LAST_URLS_SESSION_KEY = "gp_last_url_by_tab";
const MAX_SW_PURGE_ORIGINS = 100;

let policy = createEmptyPolicy();
let usageState = { dateKey: getLocalDateKey(), byHost: {} };
let activeSession = null; // { tabId, host, url, startedAt }
let lastSyncAt = 0;
let lastUrlByTabId = {}; // { [tabIdString]: originalHttpUrl }
let sessionPersistTimer = null;
let initPromise = null;
let dwellTimer = null;

function isHttpUrl(url) {
  const parsed = unwrapUrl(url);
  return Boolean(parsed && (parsed.protocol === "http:" || parsed.protocol === "https:"));
}

function isBlockedPageUrl(url) {
  if (!url) return false;
  const blockedBase = getExtensionUrl("src/blocked.html");
  return url.startsWith(blockedBase);
}

function extractBlockedOriginalUrl(tabUrl, tabId) {
  try {
    const parsed = new URL(tabUrl);
    const paramUrl = parsed.searchParams.get("url");
    if (paramUrl && isHttpUrl(paramUrl)) {
      return paramUrl;
    }
  } catch {
    // Fallback to session cache below.
  }
  const remembered = tabId != null ? lastUrlByTabId[String(tabId)] : null;
  return remembered && isHttpUrl(remembered) ? remembered : null;
}

async function loadLastUrls() {
  try {
    const store = ext?.storage?.session;
    if (!store?.get) return;
    const data = await store.get([LAST_URLS_SESSION_KEY]);
    if (data?.[LAST_URLS_SESSION_KEY] && typeof data[LAST_URLS_SESSION_KEY] === "object") {
      lastUrlByTabId = { ...data[LAST_URLS_SESSION_KEY] };
    }
  } catch {
    // Ignore when storage.session is unavailable.
  }
}

function schedulePersistLastUrls() {
  const store = ext?.storage?.session;
  if (!store?.set) return;
  if (sessionPersistTimer) return;
  sessionPersistTimer = setTimeout(() => {
    sessionPersistTimer = null;
    store.set({ [LAST_URLS_SESSION_KEY]: lastUrlByTabId }).catch(() => {});
  }, 150);
}

function rememberTabUrl(tabId, url) {
  if (tabId == null || !url || isExtensionUrl(url) || !isHttpUrl(url)) return;
  const key = String(tabId);
  if (lastUrlByTabId[key] === url) return;
  lastUrlByTabId[key] = url;
  schedulePersistLastUrls();
}

function forgetTabUrl(tabId) {
  if (tabId == null) return null;
  const key = String(tabId);
  const previous = lastUrlByTabId[key] ?? null;
  if (key in lastUrlByTabId) {
    delete lastUrlByTabId[key];
    schedulePersistLastUrls();
  }
  return previous;
}

function broadcastPolicyUpdated() {
  if (!ext?.runtime?.sendMessage) return;
  try {
    const result = ext.runtime.sendMessage({
      type: "policyUpdated",
      revisionId: policy.revisionId,
      updatedAt: policy.updatedAt,
    });
    if (result && typeof result.catch === "function") {
      result.catch(() => {
        // No open extension pages listening; ignore.
      });
    }
  } catch {
    // Ignore when no extension pages are open.
  }
}

function isStillBlockedByReason(reason, category, rule, currentPolicy) {
  if (reason === "category") {
    const normalizedCategory = String(category ?? "").toLowerCase();
    if (normalizedCategory) {
      return currentPolicy.contentFilter.includes(normalizedCategory);
    }
    return currentPolicy.contentFilter.length > 0;
  }
  if (reason === "youtubeChannel") {
    if (rule) {
      const normalizedRule = String(rule).toLowerCase();
      return currentPolicy.blockedYoutubeChannels.some(
        (entry) => String(entry).toLowerCase() === normalizedRule,
      );
    }
    return currentPolicy.blockedYoutubeChannels.length > 0;
  }
  return false;
}

function ensureCurrentDateUsage() {
  const today = getLocalDateKey();
  if (usageState.dateKey !== today) {
    usageState = { dateKey: today, byHost: {} };
  }
}

function buildBlockedUrl(originalUrl, result) {
  const params = new URLSearchParams();
  if (originalUrl) params.set("url", originalUrl);
  if (result.reason) params.set("reason", result.reason);
  if (result.rule) params.set("rule", result.rule);
  if (result.category) params.set("category", result.category);
  if (result.budget) {
    params.set("usedMs", String(Math.round(result.budget.usedMs ?? 0)));
    params.set("limitMs", String(Math.round(result.budget.limitMs ?? 0)));
    params.set("dailyLimitMinutes", String(result.budget.dailyLimitMinutes ?? 0));
  }
  return getExtensionUrl(`src/blocked.html?${params.toString()}`);
}

const nativeClient = new NativeClient({
  onMessage: (message) => {
    handleNativeMessage(message).catch((err) => {
      console.error("[guardpulse] native message error:", err);
    });
  },
  onStateChange: (state) => {
    if (!state.connected) {
      // Fail-closed: retain cached policy and DNR rules while disconnected.
      console.warn("[guardpulse] native host disconnected; retaining cached policy:", state.lastError);
    }
  },
});

async function applyDnrPolicy(nextPolicy) {
  if (!ext?.declarativeNetRequest) return;

  const existing = await ext.declarativeNetRequest.getDynamicRules();
  const removeRuleIds = existing
    .filter((r) => r.id >= DYNAMIC_RULE_ID_MIN)
    .map((r) => r.id);
  const addRules = buildDynamicDnrRules(nextPolicy, "/src/blocked.html", DYNAMIC_RULE_ID_MIN);

  await ext.declarativeNetRequest.updateDynamicRules({
    removeRuleIds,
    addRules,
  });

  if (ext.declarativeNetRequest.updateEnabledRulesets) {
    const enableRulesetIds = ALL_STATIC_RULESETS.filter((id) => nextPolicy.contentFilter.includes(id));
    const disableRulesetIds = ALL_STATIC_RULESETS.filter((id) => !nextPolicy.contentFilter.includes(id));
    await ext.declarativeNetRequest.updateEnabledRulesets({
      enableRulesetIds,
      disableRulesetIds,
    });
  }

  lastSyncAt = Date.now();
}

async function purgeServiceWorkersForNewlyBlocked(prevPolicy, nextPolicy) {
  if (!ext?.browsingData?.remove) return;
  const origins = diffNewlyBlockedOrigins(prevPolicy, nextPolicy, MAX_SW_PURGE_ORIGINS);
  if (origins.length === 0) return;
  try {
    await ext.browsingData.remove({ origins }, { serviceWorkers: true });
  } catch (err) {
    console.warn("[guardpulse] serviceWorker purge failed:", err);
  }
}

async function handleNativeMessage(message) {
  if (!message || typeof message !== "object") return;
  const msgType = message.t ?? message.type;
  switch (msgType) {
    case "policy": {
      const prevPolicy = policy;
      const nextPolicy = normalizePolicy(message.policy ?? message);
      policy = nextPolicy;
      await nativeClient.saveCachedPolicy(nextPolicy);
      try {
        await applyDnrPolicy(nextPolicy);
      } catch (err) {
        policy = prevPolicy;
        const errorMessage = String(err?.message ?? err);
        console.error("[guardpulse] applyDnrPolicy failed:", errorMessage);
        nativeClient.sendAck(nextPolicy.revisionId, Date.now(), false, errorMessage);
        break;
      }
      await purgeServiceWorkersForNewlyBlocked(prevPolicy, nextPolicy);
      await recheckAllTabs();
      broadcastPolicyUpdated();
      nativeClient.sendAck(nextPolicy.revisionId, Date.now(), true);
      break;
    }
    case "ping": {
      nativeClient.send({
        t: "pong",
        ts: Date.now(),
        revisionId: policy.revisionId,
      });
      break;
    }
    default:
      break;
  }
}

function recordActiveDwell(now = Date.now()) {
  ensureCurrentDateUsage();
  if (!activeSession || !activeSession.host) return;
  const elapsedMs = Math.max(0, Math.min(60_000, now - activeSession.startedAt));
  if (elapsedMs < 250) return;

  activeSession.startedAt = now;
  const prev = Number(usageState.byHost[activeSession.host] ?? 0);
  usageState.byHost[activeSession.host] = prev + elapsedMs;

  nativeClient.enqueueTelemetry({
    host: activeSession.host,
    url: activeSession.url,
    dwellMs: elapsedMs,
    dateKey: usageState.dateKey,
    ts: now,
  });
}

async function flushDwellAndEnforce() {
  recordActiveDwell();
  await nativeClient.saveCachedUsage(usageState);
  nativeClient.flushTelemetry();

  if (activeSession?.tabId && activeSession?.url) {
    const result = matchUrl(activeSession.url, policy, usageState.byHost);
    if (result.blocked) {
      await redirectTabToBlocked(activeSession.tabId, activeSession.url, result);
      activeSession = null;
    }
  }
}

async function redirectTabToBlocked(tabId, originalUrl, result) {
  try {
    const blockedUrl = buildBlockedUrl(originalUrl, result);
    await ext.tabs.update(tabId, { url: blockedUrl });
  } catch {
    // Tab may have closed before redirect completed.
  }
}

function isExtensionUrl(url) {
  if (!url) return false;
  const prefix = getExtensionUrl("");
  return url.startsWith(prefix);
}

async function evaluateAndTrackTab(tabId, url, extraInfo = {}, isActiveTab = true) {
  if (!url || isExtensionUrl(url)) {
    if (isActiveTab && activeSession?.tabId === tabId) activeSession = null;
    return { blocked: false, redirectUrl: null };
  }

  const parsed = unwrapUrl(url);
  if (!parsed || (parsed.protocol !== "http:" && parsed.protocol !== "https:")) {
    if (isActiveTab && activeSession?.tabId === tabId) activeSession = null;
    return { blocked: false, redirectUrl: null };
  }

  rememberTabUrl(tabId, url);
  ensureCurrentDateUsage();
  const result = matchUrl(url, policy, usageState.byHost, extraInfo);
  if (result.blocked) {
    const redirectUrl = buildBlockedUrl(url, result);
    if (activeSession?.tabId === tabId) activeSession = null;
    return { blocked: true, result, redirectUrl };
  }

  if (isActiveTab) {
    const host = canonicalWwwHost(parsed.hostname);
    if (activeSession && activeSession.tabId === tabId && activeSession.host === host) {
      activeSession.url = url;
    } else {
      recordActiveDwell();
      activeSession = { tabId, host, url, startedAt: Date.now() };
    }
  }
  return { blocked: false, result, redirectUrl: null };
}

async function recheckAllTabs() {
  try {
    ensureCurrentDateUsage();
    const tabs = await ext.tabs.query({});
    for (const tab of tabs) {
      if (tab?.id == null || !tab?.url) continue;

      if (isBlockedPageUrl(tab.url)) {
        const originalUrl = extractBlockedOriginalUrl(tab.url, tab.id);
        if (!originalUrl) continue;
        let blockedReason = "";
        let blockedCategory = "";
        let blockedRule = "";
        try {
          const parsedBlocked = new URL(tab.url);
          blockedReason = parsedBlocked.searchParams.get("reason") ?? "";
          blockedCategory = parsedBlocked.searchParams.get("category") ?? "";
          blockedRule = parsedBlocked.searchParams.get("rule") ?? "";
        } catch {
          // Ignore malformed blocked URL params.
        }
        if (isStillBlockedByReason(blockedReason, blockedCategory, blockedRule, policy)) {
          continue;
        }
        const result = matchUrl(originalUrl, policy, usageState.byHost);
        if (!result.blocked) {
          try {
            await ext.tabs.update(tab.id, { url: originalUrl });
          } catch {
            // Tab may have closed during unblock reload.
          }
        }
        continue;
      }

      if (isExtensionUrl(tab.url) || !isHttpUrl(tab.url)) continue;

      rememberTabUrl(tab.id, tab.url);
      const check = await evaluateAndTrackTab(tab.id, tab.url, {}, Boolean(tab.active));
      if (check.blocked) {
        await redirectTabToBlocked(tab.id, tab.url, check.result);
      }
    }
  } catch {
    // Ignore when no browser windows are open.
  }
}

function init() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    await loadLastUrls();

    const cachedPolicy = await nativeClient.loadCachedPolicy();
    policy = normalizePolicy(cachedPolicy);

    const cachedUsage = await nativeClient.loadCachedUsage();
    if (cachedUsage?.dateKey === getLocalDateKey() && cachedUsage?.byHost) {
      usageState = cachedUsage;
    }

    try {
      await applyDnrPolicy(policy);
    } catch (err) {
      console.error("[guardpulse] initial DNR apply failed:", err);
    }

    nativeClient.connect();
    await recheckAllTabs();

    if (ext.alarms) {
      const existingAlarm = ext.alarms.get ? await ext.alarms.get(DWELL_ALARM_NAME) : null;
      if (!existingAlarm) {
        ext.alarms.create(DWELL_ALARM_NAME, { periodInMinutes: 0.5 });
      }
    }
    if (!dwellTimer) {
      dwellTimer = setInterval(() => {
        flushDwellAndEnforce().catch(() => {});
      }, DWELL_TICK_MS);
    }
  })().catch((err) => {
    initPromise = null;
    throw err;
  });
  return initPromise;
}

ext.runtime.onInstalled.addListener(() => {
  init().catch((err) => console.error("[guardpulse] init onInstalled failed:", err));
});

ext.runtime.onStartup.addListener(() => {
  init().catch((err) => console.error("[guardpulse] init onStartup failed:", err));
});

if (ext.alarms) {
  ext.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === DWELL_ALARM_NAME) {
      flushDwellAndEnforce().catch(() => {});
      nativeClient.connect();
    }
  });
}

if (ext.tabs) {
  ext.tabs.onActivated.addListener(async ({ tabId }) => {
    try {
      const tab = await ext.tabs.get(tabId);
      const check = await evaluateAndTrackTab(tabId, tab.url);
      if (check.blocked) {
        await redirectTabToBlocked(tabId, tab.url, check.result);
      }
    } catch {
      // Ignore closed tabs.
    }
  });

  ext.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.url || changeInfo.status === "complete") {
      const targetUrl = changeInfo.url ?? tab?.url;
      if (!targetUrl) return;

      if (isBlockedPageUrl(targetUrl)) {
        try {
          const parsed = new URL(targetUrl);
          if (!parsed.searchParams.get("url")) {
            const remembered = lastUrlByTabId[String(tabId)];
            if (remembered && isHttpUrl(remembered) && matchUrl(remembered, policy, usageState.byHost).blocked) {
              parsed.searchParams.set("url", remembered);
              await ext.tabs.update(tabId, { url: parsed.toString() });
            }
          }
        } catch {
          // Ignore malformed URLs or closed tabs.
        }
        return;
      }

      const check = await evaluateAndTrackTab(tabId, targetUrl, {}, Boolean(tab?.active));
      if (check.blocked) {
        await redirectTabToBlocked(tabId, targetUrl, check.result);
      }
    }
  });

  ext.tabs.onRemoved.addListener((tabId) => {
    if (activeSession?.tabId === tabId) {
      recordActiveDwell();
      activeSession = null;
    }
    const lastUrl = forgetTabUrl(tabId);
    if (lastUrl) {
      nativeClient.sendTabClosed(lastUrl);
    }
  });
}

if (ext.webNavigation) {
  const onNav = async (details) => {
    if (details.frameId !== 0 || !details.url) return;
    if (isExtensionUrl(details.url) || !isHttpUrl(details.url)) return;
    rememberTabUrl(details.tabId, details.url);

    // Fast-path block for SPA transitions (e.g. clicking YouTube Shorts) without awaiting tabs.get.
    ensureCurrentDateUsage();
    const fastMatch = matchUrl(details.url, policy, usageState.byHost);
    if (fastMatch.blocked) {
      if (activeSession?.tabId === details.tabId) activeSession = null;
      await redirectTabToBlocked(details.tabId, details.url, fastMatch);
      return;
    }

    let isActive = false;
    try {
      const tab = await ext.tabs.get(details.tabId);
      isActive = Boolean(tab?.active);
    } catch {
      // Tab may already be closing.
    }

    const check = await evaluateAndTrackTab(details.tabId, details.url, {}, isActive);
    if (check.blocked) {
      await redirectTabToBlocked(details.tabId, details.url, check.result);
    }
  };
  ext.webNavigation.onBeforeNavigate.addListener(onNav);
  ext.webNavigation.onHistoryStateUpdated.addListener(onNav);
  ext.webNavigation.onReferenceFragmentUpdated.addListener(onNav);
}

ext.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || typeof message !== "object") return false;

  if (message.type === "ping" || message.type === "health") {
    sendResponse({
      ok: true,
      version: ext.runtime.getManifest?.().version ?? "0.0.0",
      revisionId: policy.revisionId,
      lastSyncAt,
      native: nativeClient.getStatus(),
      ruleCounts: {
        exactDomains: policy.exactDomains.length,
        domains: policy.domains.length,
        paths: policy.paths.length,
        allowDomains: policy.allowDomains.length,
        websiteAllowlistOnly: policy.websiteAllowlistOnly,
        siteRules: Object.keys(policy.siteRules).length,
        contentFilter: policy.contentFilter.length,
      },
    });
    return false;
  }

  if (message.type === "youtubeCheck") {
    const tabId = sender?.tab?.id;
    evaluateAndTrackTab(
      tabId,
      message.url,
      {
        isYouTube: true,
        isShorts: Boolean(message.isShorts),
        channelHandle: message.channelHandle,
        channelId: message.channelId,
      },
      Boolean(sender?.tab?.active),
    )
      .then((check) => {
        sendResponse({
          blocked: check.blocked,
          redirectUrl: check.redirectUrl,
          reason: check.result?.reason ?? null,
          rule: check.result?.rule ?? null,
        });
      })
      .catch(() => sendResponse({ blocked: false }));
    return true;
  }

  if (message.type === "checkUnblocked") {
    ensureCurrentDateUsage();
    const url = message.url ?? "";
    const reason = message.reason ?? "";
    const category = message.category ?? "";
    const rule = message.rule ?? "";
    if (isStillBlockedByReason(reason, category, rule, policy)) {
      sendResponse({
        unblocked: false,
        reason,
        rule: rule || null,
        category: category || null,
        budget: null,
      });
      return false;
    }
    const result = matchUrl(url, policy, usageState.byHost);
    sendResponse({
      unblocked: !result.blocked,
      reason: result.reason,
      rule: result.rule,
      budget: result.budget,
    });
    return false;
  }

  if (message.type === "getOriginalUrl") {
    const tabId = sender?.tab?.id;
    const originalUrl = tabId != null ? (lastUrlByTabId[String(tabId)] ?? "") : "";
    sendResponse({ url: originalUrl });
    return false;
  }

  return false;
});

init().catch((err) => console.error("[guardpulse] bootstrap failed:", err));
