/**
 * Pure URL/domain/path/YouTube/site-budget matching engine.
 * Shared between service worker, tests, and block-page logic.
 */

const MAX_DECODE_PASSES = 3;

export const ALL_STATIC_RULESETS = ["adult", "gambling", "gaming", "social"];
export const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);
export const SAFETY_ALLOWLIST_PRIORITY = 1000;
export const SAFETY_ALLOWLIST_DOMAINS = [
  "clients2.google.com",
  "edge.microsoft.com",
  "addons.mozilla.org",
  "firebaseio.com",
  "firebasedatabase.app",
];
const SAFETY_ALLOW_RESOURCE_TYPES = [
  "xmlhttprequest",
  "script",
  "stylesheet",
  "image",
  "font",
  "media",
  "object",
  "ping",
  "websocket",
  "other",
];

export function normalizeHost(rawHost) {
  let host = String(rawHost ?? "").trim().toLowerCase();
  if (!host) return "";
  if (host.startsWith("[") && host.includes("]")) {
    host = host.slice(1, host.indexOf("]"));
  } else {
    const firstColon = host.indexOf(":");
    if (firstColon !== -1 && host.indexOf(":", firstColon + 1) === -1) {
      host = host.slice(0, firstColon);
    }
  }
  if (!host.includes(":")) {
    host = host.replace(/^\.+/, "").replace(/\.+$/, "");
  }
  return host;
}

export function isLoopbackHost(rawHost) {
  return LOOPBACK_HOSTS.has(normalizeHost(rawHost));
}

export function isSafetyAllowlistedHost(rawHost) {
  return Boolean(matchesSuffixDomain(rawHost, SAFETY_ALLOWLIST_DOMAINS));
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
    if (/^(\[::1\]|\[[0-9a-f:]+\]|[a-z0-9.-]+)(:\d+)?(\/|$|\?|#)/i.test(current)) {
      try {
        return new URL(`https://${current}`);
      } catch {
        return null;
      }
    }
    return null;
  }
}

export function normalizeUrl(rawUrl) {
  const parsed = unwrapUrl(rawUrl);
  if (!parsed) return null;
  // JS URL lowercases scheme and hostname only while preserving path and query case.
  return parsed.href;
}

const DOMAIN_LABEL_RE = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;

/**
 * Canonicalizes a parent-entered website rule (domain or host+path[?query]).
 * Lowercases scheme and hostname only; preserves path and query case and Unicode.
 */
export function normalizeWebsiteRule(rawInput) {
  const raw = String(rawInput ?? "").trim();
  if (!raw || /\s/.test(raw)) return { valid: false };

  let rest = raw;
  const schemeIdx = rest.indexOf("://");
  if (schemeIdx !== -1) {
    const scheme = rest.slice(0, schemeIdx).toLowerCase();
    if (scheme !== "http" && scheme !== "https") return { valid: false };
    rest = rest.slice(schemeIdx + 3);
  } else if (/^[a-z][a-z0-9+.-]*:/i.test(rest)) {
    // Allow schemeless host:port, reject javascript:, file:, data:, etc.
    if (!/^[a-z0-9.-]+:\d+(\/|$|\?|#)/i.test(rest)) {
      return { valid: false };
    }
  }

  if (!rest) return { valid: false };

  // Split authority from path/query/fragment.
  let cutIdx = rest.length;
  for (const ch of ["/", "?", "#"]) {
    const idx = rest.indexOf(ch);
    if (idx !== -1 && idx < cutIdx) cutIdx = idx;
  }
  const authority = rest.slice(0, cutIdx);
  let tail = rest.slice(cutIdx);

  if (!authority || authority.includes("@") || authority.includes("*")) {
    return { valid: false };
  }

  // Strip port if present (no bare IPv6 rules allowed in website rule entries).
  let rawHost = authority;
  const colonIdx = rawHost.indexOf(":");
  if (colonIdx !== -1) {
    const portPart = rawHost.slice(colonIdx + 1);
    if (!/^\d+$/.test(portPart)) return { valid: false };
    rawHost = rawHost.slice(0, colonIdx);
  }

  if (!rawHost || rawHost.startsWith(".") || rawHost.endsWith("..") || rawHost.includes("..")) {
    return { valid: false };
  }
  if (rawHost.endsWith(".")) {
    rawHost = rawHost.slice(0, -1);
  }
  if (!rawHost || rawHost.includes("*")) return { valid: false };

  // Convert IDN hostname to ASCII punycode and lowercase hostname only.
  let host = "";
  try {
    host = new URL(`https://${rawHost}`).hostname.toLowerCase().replace(/\.+$/, "");
  } catch {
    return { valid: false };
  }

  if (host.startsWith("www.")) {
    host = host.slice(4);
  }

  const labels = host.split(".");
  if (labels.length < 2) return { valid: false };
  for (const label of labels) {
    if (!label || label.length > 63 || !DOMAIN_LABEL_RE.test(label)) {
      return { valid: false };
    }
  }
  const tld = labels[labels.length - 1];
  if (tld.length < 2 || /^\d+$/.test(tld)) return { valid: false };

  // Strip fragment only; preserve path and query case + Unicode characters verbatim.
  const hashIdx = tail.indexOf("#");
  if (hashIdx !== -1) tail = tail.slice(0, hashIdx);

  let normalizedPath = null;
  if (tail) {
    const qIdx = tail.indexOf("?");
    const rawPathPart = qIdx !== -1 ? tail.slice(0, qIdx) : tail;
    const rawQueryPart = qIdx !== -1 ? tail.slice(qIdx) : "";
    let pathPart = rawPathPart || "/";
    if (!pathPart.startsWith("/")) pathPart = `/${pathPart}`;
    if (!rawQueryPart && pathPart.length > 1) {
      pathPart = pathPart.replace(/\/+$/, "");
      if (!pathPart) pathPart = "/";
    }
    if (pathPart !== "/" || rawQueryPart) {
      normalizedPath = `${pathPart}${rawQueryPart}`;
    }
  }

  if (normalizedPath) {
    return {
      valid: true,
      type: "path",
      host,
      path: normalizedPath,
      canonicalKey: `${host}${normalizedPath}`,
    };
  }
  return {
    valid: true,
    type: "domain",
    host,
    path: null,
    canonicalKey: host,
  };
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
  // Preserve path case; only collapse repeated slashes and ensure leading slash.
  value = value.replace(/\/{2,}/g, "/");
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
  const cleaned = trimmed.replace(/^\|\|/, "").replace(/^https?:\/\//i, "");
  const slashIdx = cleaned.indexOf("/");
  if (slashIdx <= 0) return null;
  const host = canonicalWwwHost(cleaned.slice(0, slashIdx));
  const rawTail = cleaned.slice(slashIdx).replace(/#.*$/, "");
  const qIdx = rawTail.indexOf("?");
  const rawPath = qIdx >= 0 ? rawTail.slice(0, qIdx) : rawTail;
  const rawQuery = qIdx >= 0 ? rawTail.slice(qIdx) : "";
  const path = decodePathSafe(rawPath).replace(/\^+$/, "").replace(/\/+$/, "");
  if (!host || (!rawQuery && (!path || path === "/"))) return null;
  const fullPath = `${path || "/"}${rawQuery}`;
  return { host, path: path || "/", query: rawQuery, fullPath, rule: `${host}${fullPath}` };
}

function pathMatchesAtSegmentBoundary(candidatePath, rulePath) {
  if (!candidatePath || !rulePath) return false;
  const cand = String(candidatePath);
  const rule = String(rulePath);
  if (cand === rule) return true;
  if (!cand.startsWith(rule)) return false;
  const nextChar = cand.charAt(rule.length);
  return nextChar === "/" || nextChar === "?" || nextChar === "#" || nextChar === "";
}

function extractRawPathAndQuery(rawUrl) {
  let current = String(rawUrl ?? "").trim();
  for (let i = 0; i < 4; i += 1) {
    if (current.toLowerCase().startsWith("view-source:")) {
      current = current.slice("view-source:".length).trim();
      continue;
    }
    break;
  }
  const schemeIdx = current.indexOf("://");
  const afterScheme = schemeIdx >= 0 ? current.slice(schemeIdx + 3) : current;
  let cutIdx = afterScheme.length;
  for (const ch of ["/", "?", "#"]) {
    const idx = afterScheme.indexOf(ch);
    if (idx >= 0 && idx < cutIdx) cutIdx = idx;
  }
  let tail = afterScheme.slice(cutIdx);
  const hashIdx = tail.indexOf("#");
  const hash = hashIdx >= 0 ? tail.slice(hashIdx + 1) : "";
  if (hashIdx >= 0) tail = tail.slice(0, hashIdx);
  const qIdx = tail.indexOf("?");
  const rawPath = qIdx >= 0 ? (tail.slice(0, qIdx) || "/") : (tail || "/");
  const rawQuery = qIdx >= 0 ? tail.slice(qIdx) : "";
  return { rawPath, rawQuery, hash };
}

export function matchesPathRule(rawUrl, pathRules = []) {
  const parsed = unwrapUrl(rawUrl);
  if (!parsed) return null;
  const host = normalizeHost(parsed.hostname);
  const candidates = getSuffixCandidates(host).map(canonicalWwwHost);
  const { rawPath, rawQuery, hash } = extractRawPathAndQuery(rawUrl);
  const normalizedPath = decodePathSafe(rawPath);
  const normalizedHash = hash ? decodePathSafe(hash) : "";

  for (const rawRule of pathRules) {
    const parsedRule = parsePathRule(rawRule);
    if (!parsedRule) continue;
    if (!candidates.includes(parsedRule.host)) continue;

    if (parsedRule.query) {
      const candidateFull = `${normalizedPath}${rawQuery}`;
      if (candidateFull === parsedRule.fullPath) {
        return parsedRule.rule;
      }
      continue;
    }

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

/**
 * Evaluates structured website rules matching schema/vectors/website-rules-vectors.json.
 * Precedence: non-http ignored -> explicit allow -> explicit block
 * -> allowlist-only mode (loopback exempt).
 */
export function evaluateWebsiteRules(rawUrl, rules = [], websiteAllowlistOnly = false) {
  const parsed = unwrapUrl(rawUrl);
  if (!parsed) return { matched: false, action: null, reason: null };
  const protocol = parsed.protocol.toLowerCase();
  if (protocol !== "http:" && protocol !== "https:") {
    return { matched: false, action: null, reason: null };
  }

  const host = normalizeHost(parsed.hostname);
  const canonHost = canonicalWwwHost(host);
  const suffixCandidates = getSuffixCandidates(host).map(canonicalWwwHost);
  const { rawPath, rawQuery } = extractRawPathAndQuery(rawUrl);
  const normalizedPath = decodePathSafe(rawPath);

  const ruleMatches = (rule) => {
    if (!rule || !rule.host) return false;
    const ruleHost = canonicalWwwHost(rule.host);
    const scope = rule.scope ?? "whole_site";
    const hostOk = scope === "exact_host"
      ? canonHost === ruleHost
      : suffixCandidates.includes(ruleHost);
    if (!hostOk) return false;

    if (rule.type === "path") {
      const rawRulePath = String(rule.path ?? "");
      const qIdx = rawRulePath.indexOf("?");
      const rPath = qIdx >= 0 ? decodePathSafe(rawRulePath.slice(0, qIdx)) : decodePathSafe(rawRulePath).replace(/\/+$/, "");
      const rQuery = qIdx >= 0 ? rawRulePath.slice(qIdx) : "";
      if (rQuery) {
        return `${normalizedPath}${rawQuery}` === `${rPath || "/"}${rQuery}`;
      }
      return pathMatchesAtSegmentBoundary(normalizedPath, rPath || "/");
    }
    return true;
  };

  const formatReason = (rule) => {
    const ruleHost = canonicalWwwHost(rule.host);
    if (rule.action === "allow") {
      return rule.type === "path" ? `allow:${ruleHost}${rule.path}` : `allow:${ruleHost}`;
    }
    if (rule.type === "path") return `path:${ruleHost}${rule.path}`;
    return rule.scope === "exact_host" ? `exact:${ruleHost}` : `host:${ruleHost}`;
  };

  // Evaluate allow rules first so specific exceptions override whole-site blocks.
  for (const rule of rules) {
    if (rule?.action === "allow" && ruleMatches(rule)) {
      return { matched: true, action: "allow", reason: formatReason(rule) };
    }
  }
  for (const rule of rules) {
    if (rule?.action !== "allow" && ruleMatches(rule)) {
      return { matched: true, action: "block", reason: formatReason(rule) };
    }
  }

  if (websiteAllowlistOnly) {
    if (isLoopbackHost(host)) {
      return { matched: false, action: "allow", reason: "allowlist:loopback" };
    }
    return { matched: true, action: "block", reason: "allowlist:notApproved" };
  }

  return { matched: false, action: null, reason: null };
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
  const isShorts = pathMatchesAtSegmentBoundary(normalizedPath.toLowerCase(), "/shorts");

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

export function normalizePolicy(raw) {
  const base = {
    exactDomains: [],
    domains: [],
    paths: [],
    allowDomains: [],
    websiteAllowlistOnly: false,
    siteRules: {},
    contentFilter: [],
    blockYoutubeShorts: false,
    blockedYoutubeChannels: [],
    revisionId: null,
    updatedAt: 0,
  };
  if (!raw || typeof raw !== "object") return base;
  const rawChannels = Array.isArray(raw.blockedYoutubeChannels)
    ? raw.blockedYoutubeChannels
    : Array.isArray(raw.blockedYouTubeChannels)
      ? raw.blockedYouTubeChannels
      : [];
  const cleanList = (arr) => (Array.isArray(arr)
    ? arr.map((v) => String(v ?? "").trim()).filter(Boolean)
    : []);
  return {
    exactDomains: cleanList(raw.exactDomains),
    domains: cleanList(raw.domains),
    paths: cleanList(raw.paths),
    allowDomains: cleanList(raw.allowDomains),
    websiteAllowlistOnly: Boolean(raw.websiteAllowlistOnly ?? raw.allowlistOnly),
    siteRules: raw.siteRules && typeof raw.siteRules === "object" && !Array.isArray(raw.siteRules)
      ? raw.siteRules
      : {},
    contentFilter: Array.isArray(raw.contentFilter)
      ? raw.contentFilter.map((c) => String(c).trim().toLowerCase()).filter((c) => ALL_STATIC_RULESETS.includes(c))
      : [],
    blockYoutubeShorts: Boolean(raw.blockYoutubeShorts ?? raw.youTubeShortsBlocked),
    blockedYoutubeChannels: cleanList(rawChannels),
    revisionId: raw.revisionId ?? raw.revision ?? null,
    updatedAt: Number(raw.updatedAt ?? Date.now()),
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

  if (isSafetyAllowlistedHost(host)) {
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

  if (policy.websiteAllowlistOnly) {
    if (isLoopbackHost(host) || matchesSuffixDomain(host, policy.allowDomains)) {
      return {
        blocked: false,
        reason: null,
        rule: null,
        category: null,
        budget: budget.hasRule ? budget : null,
        youtube: null,
      };
    }
    return {
      blocked: true,
      reason: "allowlistOnly",
      rule: host,
      category: null,
      budget: null,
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

  // Priority 1000 safety allowlist so user rules can never brick extension updates or control-plane sync.
  rules.push({
    id: nextId++,
    priority: SAFETY_ALLOWLIST_PRIORITY,
    action: { type: "allowAllRequests" },
    condition: {
      requestDomains: [...SAFETY_ALLOWLIST_DOMAINS],
      resourceTypes: ["main_frame", "sub_frame"],
    },
  });
  rules.push({
    id: nextId++,
    priority: SAFETY_ALLOWLIST_PRIORITY,
    action: { type: "allow" },
    condition: {
      requestDomains: [...SAFETY_ALLOWLIST_DOMAINS],
      resourceTypes: [...SAFETY_ALLOW_RESOURCE_TYPES],
    },
  });

  if (policy.websiteAllowlistOnly) {
    rules.push({
      id: nextId++,
      priority: 1,
      action: {
        type: "redirect",
        redirect: {
          extensionPath: `${blockedPagePath}?reason=allowlistOnly&rule=allowlist`,
        },
      },
      condition: {
        regexFilter: "^https?://",
        excludedRequestDomains: ["localhost", "127.0.0.1"],
        isUrlFilterCaseSensitive: false,
        resourceTypes: ["main_frame"],
      },
    });

    // Always allow loopback (including IPv6 ::1) in allow-only mode.
    rules.push({
      id: nextId++,
      priority: 2,
      action: { type: "allow" },
      condition: {
        regexFilter: "^https?://(\\[::1\\]|127\\.0\\.0\\.1|localhost)(:\\d+)?(/|$)",
        isUrlFilterCaseSensitive: false,
        resourceTypes: ["main_frame"],
      },
    });

    const allowSeen = new Set();
    for (const rawHost of policy.allowDomains ?? []) {
      const canon = canonicalWwwHost(rawHost);
      if (!canon || allowSeen.has(canon) || LOOPBACK_HOSTS.has(canon)) continue;
      allowSeen.add(canon);
      rules.push({
        id: nextId++,
        priority: 2,
        action: { type: "allow" },
        condition: {
          requestDomains: [canon],
          resourceTypes: ["main_frame"],
        },
      });
    }
  }

  const exactSeen = new Set();
  for (const rawHost of policy.exactDomains ?? []) {
    const canon = canonicalWwwHost(rawHost);
    if (!canon || exactSeen.has(canon)) continue;
    exactSeen.add(canon);
    const regexFilter = `^https?://(www\\.)?${escapeRegex(canon)}\\.?(:\\d+)?(/|$)`;
    rules.push({
      id: nextId++,
      priority: 4,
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
      priority: 3,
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
    const regexFilter = `^https?://([^/]+\\.)?${escapeRegex(parsedRule.host)}\\.?(:\\d+)?${escapeRegex(parsedRule.path)}(/|\\?|#|$)`;
    rules.push({
      id: nextId++,
      priority: 4,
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
      priority: 4,
      action: {
        type: "redirect",
        redirect: {
          extensionPath: `${blockedPagePath}?reason=youtubeShorts&rule=${encodeURIComponent("youtube.com/shorts")}`,
        },
      },
      condition: {
        regexFilter: "^https?://([^/]+\\.)?youtube\\.com\\.?(:\\d+)?/shorts(/|\\?|#|$)",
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
      priority: 3,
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

export function extractBlockedHosts(policy = {}) {
  const hosts = new Set();
  if (!policy || typeof policy !== "object") return hosts;
  const addHost = (rawHost) => {
    const canon = canonicalWwwHost(rawHost);
    if (!canon || LOOPBACK_HOSTS.has(canon) || isSafetyAllowlistedHost(canon)) return;
    hosts.add(canon);
  };
  for (const h of policy.exactDomains ?? []) addHost(h);
  for (const h of policy.domains ?? []) addHost(h);
  for (const [rawHost, rule] of Object.entries(policy.siteRules ?? {})) {
    if (rule && rule.blocked === true) addHost(rawHost);
  }
  return hosts;
}

export function diffNewlyBlockedOrigins(prevPolicy = {}, nextPolicy = {}, maxOrigins = 100) {
  const prevHosts = extractBlockedHosts(prevPolicy);
  const nextHosts = extractBlockedHosts(nextPolicy);
  const origins = [];
  const seen = new Set();
  for (const host of nextHosts) {
    if (prevHosts.has(host)) continue;
    for (const origin of [`https://${host}`, `https://www.${host}`]) {
      if (seen.has(origin)) continue;
      seen.add(origin);
      origins.push(origin);
      if (origins.length >= maxOrigins) return origins;
    }
  }
  return origins;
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
