/**
 * Pure URL/domain/path/YouTube/site-budget matching engine.
 * Shared between service worker, tests, and block-page logic.
 */

const MAX_DECODE_PASSES = 3;

export function normalizeHost(rawHost) {
  let host = String(rawHost ?? "").trim().toLowerCase();
  if (!host) return "";
  if (host.startsWith("[") && host.includes("]")) {
    host = host.slice(1, host.indexOf("]"));
  } else if (host.includes(":")) {
    host = host.slice(0, host.indexOf(":"));
  }
  host = host.replace(/^\.+/, "").replace(/\.+$/, "");
  return host;
}

export function canonicalWwwHost(rawHost) {
  const host = normalizeHost(rawHost);
  return host.startsWith("www.") ? host.slice(4) : host;
}

export function unwrapUrl(rawUrl) {
  let current = String(rawUrl ?? "").trim();
  if (!current) return null;
  for (let i = 0; i < 4; i += 1) {
    if (current.toLowerCase().startsWith("view-source:")) {
      current = current.slice("view-source:".length).trim();
      continue;
    }
    break;
  }
  if (!current) return null;
  try {
    return new URL(current);
  } catch {
    // Allow scheme-less host/path inputs when invoked from tests or rules.
    if (/^[a-z0-9.-]+(:\d+)?(\/|$|\?|#)/i.test(current)) {
      try {
        return new URL(`https://${current}`);
      } catch {
        return null;
      }
    }
    return null;
  }
}

export function decodePathSafe(rawPath) {
  let value = String(rawPath ?? "");
  for (let i = 0; i < MAX_DECODE_PASSES; i += 1) {
    try {
      const decoded = decodeURIComponent(value);
      if (decoded === value) break;
      value = decoded;
    } catch {
      // Fallback: decode valid %xx sequences individually so malformed escapes do not abort.
      const next = value.replace(/%([0-9a-fA-F]{2})/g, (_, hex) => {
        try {
          return String.fromCharCode(parseInt(hex, 16));
        } catch {
          return `%${hex}`;
        }
      });
      if (next === value) break;
      value = next;
    }
  }
  value = value.toLowerCase().replace(/\/{2,}/g, "/");
  if (!value.startsWith("/") && value.length > 0) {
    value = `/${value}`;
  }
  return value;
}

export function getSuffixCandidates(rawHost) {
  const host = normalizeHost(rawHost);
  if (!host) return [];
  const parts = host.split(".").filter(Boolean);
  const candidates = [];
  for (let i = 0; i < parts.length - 1; i += 1) {
    candidates.push(parts.slice(i).join("."));
  }
  if (parts.length === 1) {
    candidates.push(parts[0]);
  }
  return candidates;
}

export function matchesExactDomain(hostname, exactDomains = []) {
  const canon = canonicalWwwHost(hostname);
  if (!canon) return null;
  for (const entry of exactDomains) {
    const ruleHost = canonicalWwwHost(entry);
    if (ruleHost && ruleHost === canon) {
      return ruleHost;
    }
  }
  return null;
}

export function matchesSuffixDomain(hostname, domains = []) {
  const host = normalizeHost(hostname);
  if (!host) return null;
  const normalizedRules = new Set(domains.map((d) => canonicalWwwHost(d)).filter(Boolean));
  if (normalizedRules.size === 0) return null;
  for (const candidate of getSuffixCandidates(host)) {
    const canon = canonicalWwwHost(candidate);
    if (normalizedRules.has(canon)) {
      return canon;
    }
  }
  return null;
}

function parsePathRule(rawRule) {
  const trimmed = String(rawRule ?? "").trim();
  if (!trimmed) return null;
  const cleaned = trimmed.replace(/^https?:\/\//i, "");
  const slashIdx = cleaned.indexOf("/");
  if (slashIdx <= 0) return null;
  const host = canonicalWwwHost(cleaned.slice(0, slashIdx));
  const rawPath = cleaned.slice(slashIdx).replace(/#.*$/, "").replace(/\?.*$/, "");
  const path = decodePathSafe(rawPath).replace(/\/+$/, "");
  if (!host || !path || path === "/") return null;
  return { host, path, rule: `${host}${path}` };
}

function pathMatchesAtSegmentBoundary(candidatePath, rulePath) {
  if (!candidatePath || !rulePath) return false;
  if (candidatePath === rulePath) return true;
  if (!candidatePath.startsWith(rulePath)) return false;
  const nextChar = candidatePath.charAt(rulePath.length);
  return nextChar === "/" || nextChar === "?" || nextChar === "#" || nextChar === "";
}

export function matchesPathRule(rawUrl, pathRules = []) {
  const parsed = unwrapUrl(rawUrl);
  if (!parsed) return null;
  const host = normalizeHost(parsed.hostname);
  const candidates = getSuffixCandidates(host).map(canonicalWwwHost);
  const normalizedPath = decodePathSafe(parsed.pathname);
  const normalizedHash = parsed.hash ? decodePathSafe(parsed.hash.slice(1)) : "";

  for (const rawRule of pathRules) {
    const parsedRule = parsePathRule(rawRule);
    if (!parsedRule) continue;
    if (!candidates.includes(parsedRule.host)) continue;

    if (pathMatchesAtSegmentBoundary(normalizedPath, parsedRule.path)) {
      return parsedRule.rule;
    }

    // SPA hash routes such as https://youtube.com/#/shorts/abc
    if (normalizedHash) {
      const hashPath = normalizedHash.split("?")[0];
      if (pathMatchesAtSegmentBoundary(hashPath, parsedRule.path)) {
        return parsedRule.rule;
      }
    }
  }
  return null;
}

export function extractYouTubeInfo(rawUrl) {
  const parsed = unwrapUrl(rawUrl);
  if (!parsed) {
    return { isYouTube: false, isShorts: false, channelHandle: null, channelId: null };
  }
  const canon = canonicalWwwHost(parsed.hostname);
  const isYouTube = canon === "youtube.com" || canon === "m.youtube.com" || canon === "youtu.be";
  if (!isYouTube) {
    return { isYouTube: false, isShorts: false, channelHandle: null, channelId: null };
  }

  const normalizedPath = decodePathSafe(parsed.pathname);
  const isShorts = pathMatchesAtSegmentBoundary(normalizedPath, "/shorts");

  let channelHandle = null;
  const handleMatch = normalizedPath.match(/^\/(@[^/?#]+)/);
  if (handleMatch) {
    channelHandle = handleMatch[1].toLowerCase();
  }

  let channelId = null;
  const rawCollapsedPath = parsed.pathname.replace(/\/{2,}/g, "/");
  const idMatch = rawCollapsedPath.match(/^\/channel\/([^/?#]+)/i);
  if (idMatch) {
    channelId = idMatch[1];
  }

  return { isYouTube: true, isShorts, channelHandle, channelId };
}

export function matchesYouTubeRule(rawUrl, policy = {}, extraInfo = {}) {
  const info = extractYouTubeInfo(rawUrl);
  const isYouTube = info.isYouTube || Boolean(extraInfo.isYouTube);
  if (!isYouTube) return null;

  const isShorts = info.isShorts || Boolean(extraInfo.isShorts);
  if (policy.blockYoutubeShorts && isShorts) {
    return { rule: "youtube.com/shorts", reason: "youtubeShorts", info };
  }

  const blockedChannels = Array.isArray(policy.blockedYoutubeChannels)
    ? policy.blockedYoutubeChannels
    : [];
  if (blockedChannels.length > 0) {
    const channelHandle = (extraInfo.channelHandle || info.channelHandle || "").toLowerCase();
    const channelId = (extraInfo.channelId || info.channelId || "").toLowerCase();
    for (const rawEntry of blockedChannels) {
      const entry = String(rawEntry ?? "").trim().toLowerCase();
      if (!entry) continue;
      if (entry.startsWith("@")) {
        if (channelHandle && channelHandle === entry) {
          return { rule: entry, reason: "youtubeChannel", info };
        }
      } else if (entry.startsWith("uc") || entry.startsWith("channel/")) {
        const normalizedId = entry.replace(/^channel\//, "");
        if (channelId && channelId === normalizedId) {
          return { rule: entry, reason: "youtubeChannel", info };
        }
      } else if (channelHandle && channelHandle === `@${entry}`) {
        return { rule: `@${entry}`, reason: "youtubeChannel", info };
      } else if (channelId && channelId === entry) {
        return { rule: entry, reason: "youtubeChannel", info };
      }
    }
  }

  return null;
}

export function lookupSiteRule(hostname, siteRules = {}) {
  if (!siteRules || typeof siteRules !== "object") return null;
  const host = normalizeHost(hostname);
  if (!host) return null;

  const byCanon = new Map();
  for (const [key, val] of Object.entries(siteRules)) {
    if (!val || typeof val !== "object") continue;
    const canonKey = canonicalWwwHost(key);
    if (canonKey) byCanon.set(canonKey, { key: canonKey, rule: val });
  }

  for (const candidate of getSuffixCandidates(host)) {
    const canon = canonicalWwwHost(candidate);
    if (byCanon.has(canon)) {
      return byCanon.get(canon);
    }
  }
  return null;
}

export function getSiteUsageMs(siteKey, usageMsByHost = {}) {
  const canon = canonicalWwwHost(siteKey);
  if (!canon || !usageMsByHost || typeof usageMsByHost !== "object") return 0;
  let total = 0;
  for (const [host, ms] of Object.entries(usageMsByHost)) {
    const numeric = Number(ms);
    if (!Number.isFinite(numeric) || numeric <= 0) continue;
    const candidates = getSuffixCandidates(host).map(canonicalWwwHost);
    if (candidates.includes(canon)) {
      total += numeric;
    }
  }
  return total;
}

export function evaluateSiteBudget(hostname, siteRules = {}, usageMsByHost = {}) {
  const match = lookupSiteRule(hostname, siteRules);
  if (!match) {
    return { allowed: true, hasRule: false, siteKey: null, usedMs: 0, limitMs: 0, remainingMs: null, dailyLimitMinutes: 0 };
  }

  const { key: siteKey, rule } = match;
  const dailyLimitMinutes = Number(rule.dailyLimitMinutes ?? rule.dailyMinutes ?? 0);
  const usedMs = getSiteUsageMs(siteKey, usageMsByHost);
  const limitMs = Number.isFinite(dailyLimitMinutes) && dailyLimitMinutes > 0
    ? Math.round(dailyLimitMinutes * 60 * 1000)
    : 0;
  const remainingMs = limitMs > 0 ? Math.max(0, limitMs - usedMs) : null;

  if (rule.blocked === true) {
    return {
      allowed: false,
      hasRule: true,
      reason: "siteRule",
      siteKey,
      usedMs,
      limitMs,
      remainingMs: 0,
      dailyLimitMinutes: Math.max(0, dailyLimitMinutes || 0),
    };
  }

  if (limitMs > 0 && usedMs >= limitMs) {
    return {
      allowed: false,
      hasRule: true,
      reason: "siteBudget",
      siteKey,
      usedMs,
      limitMs,
      remainingMs: 0,
      dailyLimitMinutes,
    };
  }

  return {
    allowed: true,
    hasRule: true,
    reason: null,
    siteKey,
    usedMs,
    limitMs,
    remainingMs,
    dailyLimitMinutes: Math.max(0, dailyLimitMinutes || 0),
  };
}

export function matchUrl(rawUrl, policy = {}, usageMsByHost = {}, extraInfo = {}) {
  const parsed = unwrapUrl(rawUrl);
  if (!parsed) {
    return { blocked: false, reason: null, rule: null, category: null, budget: null, youtube: null };
  }
  const protocol = parsed.protocol.toLowerCase();
  if (protocol !== "http:" && protocol !== "https:") {
    return { blocked: false, reason: null, rule: null, category: null, budget: null, youtube: null };
  }

  const host = normalizeHost(parsed.hostname);
  if (!host) {
    return { blocked: false, reason: null, rule: null, category: null, budget: null, youtube: null };
  }

  const exactMatch = matchesExactDomain(host, policy.exactDomains);
  if (exactMatch) {
    return { blocked: true, reason: "exactDomain", rule: exactMatch, category: null, budget: null, youtube: null };
  }

  const domainMatch = matchesSuffixDomain(host, policy.domains);
  if (domainMatch) {
    return { blocked: true, reason: "domain", rule: domainMatch, category: null, budget: null, youtube: null };
  }

  const pathMatch = matchesPathRule(rawUrl, policy.paths);
  if (pathMatch) {
    return { blocked: true, reason: "path", rule: pathMatch, category: null, budget: null, youtube: null };
  }

  const ytMatch = matchesYouTubeRule(rawUrl, policy, extraInfo);
  if (ytMatch) {
    return {
      blocked: true,
      reason: ytMatch.reason,
      rule: ytMatch.rule,
      category: null,
      budget: null,
      youtube: ytMatch.info,
    };
  }

  const budget = evaluateSiteBudget(host, policy.siteRules, usageMsByHost);
  if (!budget.allowed) {
    return {
      blocked: true,
      reason: budget.reason,
      rule: budget.siteKey,
      category: null,
      budget,
      youtube: null,
    };
  }

  return {
    blocked: false,
    reason: null,
    rule: null,
    category: null,
    budget: budget.hasRule ? budget : null,
    youtube: null,
  };
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Generates MV3 declarativeNetRequest dynamic rules from a GuardPulse policy.
 * Exact domains use a strict regex so subdomains (e.g. music.youtube.com) never leak.
 */
export function buildDynamicDnrRules(policy = {}, blockedPagePath = "/src/blocked.html", startId = 10000) {
  const rules = [];
  let nextId = startId;

  const exactSeen = new Set();
  for (const rawHost of policy.exactDomains ?? []) {
    const canon = canonicalWwwHost(rawHost);
    if (!canon || exactSeen.has(canon)) continue;
    exactSeen.add(canon);
    const regexFilter = `^https?://(www\\.)?${escapeRegex(canon)}(:\\d+)?(/|$)`;
    rules.push({
      id: nextId++,
      priority: 3,
      action: {
        type: "redirect",
        redirect: {
          extensionPath: `${blockedPagePath}?reason=exactDomain&rule=${encodeURIComponent(canon)}`,
        },
      },
      condition: {
        regexFilter,
        isUrlFilterCaseSensitive: false,
        resourceTypes: ["main_frame"],
      },
    });
  }

  const domainSeen = new Set();
  for (const rawHost of policy.domains ?? []) {
    const canon = canonicalWwwHost(rawHost);
    if (!canon || domainSeen.has(canon)) continue;
    domainSeen.add(canon);
    rules.push({
      id: nextId++,
      priority: 2,
      action: {
        type: "redirect",
        redirect: {
          extensionPath: `${blockedPagePath}?reason=domain&rule=${encodeURIComponent(canon)}`,
        },
      },
      condition: {
        requestDomains: [canon],
        resourceTypes: ["main_frame"],
      },
    });
  }

  const pathSeen = new Set();
  for (const rawPathRule of policy.paths ?? []) {
    const parsedRule = parsePathRule(rawPathRule);
    if (!parsedRule || pathSeen.has(parsedRule.rule)) continue;
    pathSeen.add(parsedRule.rule);
    const regexFilter = `^https?://([^/]+\\.)?${escapeRegex(parsedRule.host)}(:\\d+)?${escapeRegex(parsedRule.path)}(/|\\?|#|$)`;
    rules.push({
      id: nextId++,
      priority: 3,
      action: {
        type: "redirect",
        redirect: {
          extensionPath: `${blockedPagePath}?reason=path&rule=${encodeURIComponent(parsedRule.rule)}`,
        },
      },
      condition: {
        regexFilter,
        isUrlFilterCaseSensitive: false,
        resourceTypes: ["main_frame"],
      },
    });
  }

  if (policy.blockYoutubeShorts && !pathSeen.has("youtube.com/shorts")) {
    rules.push({
      id: nextId++,
      priority: 3,
      action: {
        type: "redirect",
        redirect: {
          extensionPath: `${blockedPagePath}?reason=youtubeShorts&rule=${encodeURIComponent("youtube.com/shorts")}`,
        },
      },
      condition: {
        regexFilter: "^https?://([^/]+\\.)?youtube\\.com(:\\d+)?/shorts(/|\\?|#|$)",
        isUrlFilterCaseSensitive: false,
        resourceTypes: ["main_frame"],
      },
    });
  }

  for (const [rawHost, rule] of Object.entries(policy.siteRules ?? {})) {
    if (!rule || rule.blocked !== true) continue;
    const canon = canonicalWwwHost(rawHost);
    if (!canon || domainSeen.has(canon)) continue;
    domainSeen.add(canon);
    rules.push({
      id: nextId++,
      priority: 2,
      action: {
        type: "redirect",
        redirect: {
          extensionPath: `${blockedPagePath}?reason=siteRule&rule=${encodeURIComponent(canon)}`,
        },
      },
      condition: {
        requestDomains: [canon],
        resourceTypes: ["main_frame"],
      },
    });
  }

  return rules;
}

export function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatDurationCompact(ms) {
  const totalSec = Math.max(0, Math.round(Number(ms || 0) / 1000));
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}
