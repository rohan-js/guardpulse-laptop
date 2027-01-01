import assert from "node:assert/strict";
import test from "node:test";

import { buildCategoryRules, parseBlocklistText } from "../scripts/build-rulesets.mjs";
import {
  SAFETY_ALLOWLIST_DOMAINS,
  SAFETY_ALLOWLIST_PRIORITY,
  buildDynamicDnrRules,
  decodePathSafe,
  diffNewlyBlockedOrigins,
  evaluateSiteBudget,
  extractYouTubeInfo,
  isLoopbackHost,
  isSafetyAllowlistedHost,
  matchUrl,
  matchesExactDomain,
  matchesPathRule,
  matchesSuffixDomain,
  matchesYouTubeRule,
  normalizeHost,
  normalizePolicy,
  normalizeUrl,
  normalizeWebsiteRule,
} from "../src/matcher.js";

test("exact domain matching canonicalizes www and never leaks subdomains", () => {
  const exact = ["youtube.com", "www.example.org"];
  assert.equal(matchesExactDomain("youtube.com", exact), "youtube.com");
  assert.equal(matchesExactDomain("www.youtube.com", exact), "youtube.com");
  assert.equal(matchesExactDomain("YOUTUBE.COM.", exact), "youtube.com");
  assert.equal(matchesExactDomain("music.youtube.com", exact), null);
  assert.equal(matchesExactDomain("m.youtube.com", exact), null);
  assert.equal(matchesExactDomain("studio.youtube.com", exact), null);
  assert.equal(matchesExactDomain("example.org", exact), "example.org");
  assert.equal(matchesExactDomain("sub.example.org", exact), null);
});

test("suffix domain matching walks labels for category and general domains", () => {
  const domains = ["reddit.com", "tiktok.com"];
  assert.equal(matchesSuffixDomain("reddit.com", domains), "reddit.com");
  assert.equal(matchesSuffixDomain("www.reddit.com", domains), "reddit.com");
  assert.equal(matchesSuffixDomain("old.reddit.com", domains), "reddit.com");
  assert.equal(matchesSuffixDomain("a.b.tiktok.com", domains), "tiktok.com");
  assert.equal(matchesSuffixDomain("notreddit.com", domains), null);
});

test("path rule matching enforces segment boundaries and handles fragments", () => {
  const paths = ["youtube.com/shorts", "instagram.com/reels"];
  assert.equal(matchesPathRule("https://www.youtube.com/shorts", paths), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://www.youtube.com/shorts/abc123", paths), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/shorts?feature=share", paths), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/#/shorts/xyz", paths), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/shortstories", paths), null);
  assert.equal(matchesPathRule("https://www.instagram.com/reels/123/", paths), "instagram.com/reels");
  assert.equal(matchesPathRule("https://www.instagram.com/reels-info", paths), null);
});

test("path rule matching unwraps view-source, %xx encodings, and collapsed //", () => {
  const paths = ["youtube.com/shorts"];
  assert.equal(
    matchesPathRule("view-source:https://www.youtube.com/shorts/abc", paths),
    "youtube.com/shorts",
  );
  assert.equal(
    matchesPathRule("https://www.youtube.com/%73%68%6f%72%74%73/abc", paths),
    "youtube.com/shorts",
  );
  assert.equal(
    matchesPathRule("https://www.youtube.com/%252fshorts/abc", paths),
    "youtube.com/shorts",
  );
  assert.equal(
    matchesPathRule("https://www.youtube.com///shorts//abc", paths),
    "youtube.com/shorts",
  );
});

test("YouTube Shorts and channel handle/ID matching", () => {
  const shorts = extractYouTubeInfo("https://m.youtube.com/shorts/xyz");
  assert.equal(shorts.isYouTube, true);
  assert.equal(shorts.isShorts, true);

  const handle = extractYouTubeInfo("https://www.youtube.com/@MrBeast/videos");
  assert.equal(handle.channelHandle, "@mrbeast");

  const chan = extractYouTubeInfo("https://www.youtube.com/channel/UCX6OQ3DkcsbYNE6H8uQQuVA");
  assert.equal(chan.channelId, "UCX6OQ3DkcsbYNE6H8uQQuVA");

  const policy = {
    blockYoutubeShorts: true,
    blockedYoutubeChannels: ["@mrbeast", "UC1234567890"],
  };
  assert.equal(matchesYouTubeRule("https://www.youtube.com/shorts/1", policy)?.reason, "youtubeShorts");
  assert.equal(matchesYouTubeRule("https://www.youtube.com/@MrBeast", policy)?.reason, "youtubeChannel");
  assert.equal(matchesYouTubeRule("https://www.youtube.com/channel/UC1234567890", policy)?.reason, "youtubeChannel");
  assert.equal(matchesYouTubeRule("https://www.youtube.com/@SafeChannel", policy), null);
});

test("per-site daily budget accounting evaluates remaining and exhausted states", () => {
  const siteRules = {
    "youtube.com": { dailyLimitMinutes: 30 },
    "blocked.example": { blocked: true },
  };

  const under = evaluateSiteBudget("www.youtube.com", siteRules, { "youtube.com": 10 * 60_000 });
  assert.equal(under.allowed, true);
  assert.equal(under.remainingMs, 20 * 60_000);

  const over = evaluateSiteBudget("music.youtube.com", siteRules, {
    "youtube.com": 20 * 60_000,
    "www.youtube.com": 10 * 60_000,
  });
  assert.equal(over.allowed, false);
  assert.equal(over.reason, "siteBudget");
  assert.equal(over.remainingMs, 0);

  const explicitBlock = evaluateSiteBudget("blocked.example", siteRules, {});
  assert.equal(explicitBlock.allowed, false);
  assert.equal(explicitBlock.reason, "siteRule");
});

test("matchUrl applies precedence order cleanly", () => {
  const policy = {
    exactDomains: ["youtube.com"],
    domains: ["reddit.com"],
    paths: ["instagram.com/reels"],
    siteRules: { "twitch.tv": { dailyLimitMinutes: 5 } },
  };

  assert.equal(matchUrl("https://www.youtube.com/", policy, {}).reason, "exactDomain");
  assert.equal(matchUrl("https://music.youtube.com/", policy, {}).blocked, false);
  assert.equal(matchUrl("https://old.reddit.com/r/all", policy, {}).reason, "domain");
  assert.equal(matchUrl("https://instagram.com/reels/1", policy, {}).reason, "path");
  assert.equal(matchUrl("https://twitch.tv/stream", policy, { "twitch.tv": 6 * 60_000 }).reason, "siteBudget");
  assert.equal(matchUrl("chrome://settings", policy, {}).blocked, false);
});

test("buildDynamicDnrRules emits strict exact-domain regex without subdomain leak", () => {
  const rules = buildDynamicDnrRules({
    exactDomains: ["youtube.com"],
    domains: ["reddit.com"],
    paths: ["instagram.com/reels"],
    blockYoutubeShorts: true,
    siteRules: { "twitch.tv": { blocked: true } },
  });

  const exactRule = rules.find((r) => r.action.redirect?.extensionPath?.includes("reason=exactDomain"));
  assert.ok(exactRule);
  const exactRe = new RegExp(exactRule.condition.regexFilter, "i");
  assert.equal(exactRe.test("https://youtube.com/"), true);
  assert.equal(exactRe.test("https://www.youtube.com/watch?v=1"), true);
  assert.equal(exactRe.test("https://music.youtube.com/"), false);

  const pathRule = rules.find((r) => r.action.redirect?.extensionPath?.includes("reason=path"));
  assert.ok(pathRule);
  const pathRe = new RegExp(pathRule.condition.regexFilter, "i");
  assert.equal(pathRe.test("https://www.instagram.com/reels/123"), true);
  assert.equal(pathRe.test("https://www.instagram.com/reels-info"), false);
});

test("buildCategoryRules deduplicates www pairs from blocklist text", () => {
  const domains = parseBlocklistText(`
    # comment
    pornhub.com
    www.pornhub.com
    xvideos.com
  `);
  const rules = buildCategoryRules("adult", domains, 1);
  assert.equal(rules.length, 2);
  assert.deepEqual(rules[0].condition.requestDomains, ["pornhub.com"]);
  assert.deepEqual(rules[1].condition.requestDomains, ["xvideos.com"]);
  assert.equal(rules[0].action.type, "redirect");
});

test("hostname-only lowercasing preserves path and query case", () => {
  assert.equal(
    normalizeUrl("HTTPS://WWW.Example.COM/Watch/MyVideo?Id=AbCdEf&Token=XyZ"),
    "https://www.example.com/Watch/MyVideo?Id=AbCdEf&Token=XyZ",
  );
  assert.equal(decodePathSafe("/Path/Case/%41bC//End"), "/Path/Case/AbC/End");
  assert.equal(
    matchesPathRule("https://EXAMPLE.com/MyChannel/Videos/1", ["EXAMPLE.COM/MyChannel"]),
    "example.com/MyChannel",
  );
  assert.equal(normalizeHost("[::1]:8080"), "::1");
  assert.equal(normalizeHost("::1"), "::1");
  assert.equal(isLoopbackHost("localhost:3000"), true);
  assert.equal(isLoopbackHost("127.0.0.1:8080"), true);
  assert.equal(isLoopbackHost("::1"), true);
  assert.equal(isLoopbackHost("[::1]"), true);
  assert.equal(isLoopbackHost("example.com"), false);
});

test("whole-site domains block all subdomains while exactDomains stay exact + www", () => {
  const wholeSite = ["facebook.com"];
  assert.equal(matchesSuffixDomain("facebook.com", wholeSite), "facebook.com");
  assert.equal(matchesSuffixDomain("www.facebook.com", wholeSite), "facebook.com");
  assert.equal(matchesSuffixDomain("m.facebook.com", wholeSite), "facebook.com");
  assert.equal(matchesSuffixDomain("sub.m.facebook.com", wholeSite), "facebook.com");

  const exact = ["youtube.com"];
  assert.equal(matchesExactDomain("youtube.com", exact), "youtube.com");
  assert.equal(matchesExactDomain("www.youtube.com", exact), "youtube.com");
  assert.equal(matchesExactDomain("music.youtube.com", exact), null);
});

test("path rule boundary rejects shortsExtra and accepts shorts variants", () => {
  const paths = ["youtube.com/shorts"];
  assert.equal(matchesPathRule("https://youtube.com/shorts", paths), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/shorts/", paths), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/shorts/abc", paths), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/shorts?x=1", paths), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/shortsExtra", paths), null);
});

test("allow-only mode blocks unapproved sites and allows approved + loopback + extension pages", () => {
  const policy = normalizePolicy({
    revisionId: "rev-allow-1",
    websiteAllowlistOnly: true,
    allowDomains: ["khanacademy.org", "wikipedia.org"],
    exactDomains: ["blocked.wikipedia.org"],
    paths: ["wikipedia.org/wiki/Distraction"],
    contentFilter: ["ADULT", "unknown"],
    blockYoutubeShorts: true,
    blockedYoutubeChannels: ["@BadChannel"],
  });

  assert.equal(policy.revisionId, "rev-allow-1");
  assert.equal(policy.websiteAllowlistOnly, true);
  assert.deepEqual(policy.allowDomains, ["khanacademy.org", "wikipedia.org"]);
  assert.deepEqual(policy.contentFilter, ["adult"]);
  assert.equal(policy.blockYoutubeShorts, true);
  assert.deepEqual(policy.blockedYoutubeChannels, ["@BadChannel"]);

  assert.equal(matchUrl("https://www.khanacademy.org/math", policy, {}).blocked, false);
  assert.equal(matchUrl("https://en.wikipedia.org/wiki/Science", policy, {}).blocked, false);
  assert.equal(matchUrl("https://localhost:5173/", policy, {}).blocked, false);
  assert.equal(matchUrl("http://127.0.0.1:8080/health", policy, {}).blocked, false);
  assert.equal(matchUrl("http://[::1]:3000/", policy, {}).blocked, false);
  assert.equal(matchUrl("chrome-extension://abcdef/src/blocked.html", policy, {}).blocked, false);
  assert.equal(matchUrl("moz-extension://abcdef/src/blocked.html", policy, {}).blocked, false);

  const denied = matchUrl("https://reddit.com/r/all", policy, {});
  assert.equal(denied.blocked, true);
  assert.equal(denied.reason, "allowlistOnly");

  const explicitExact = matchUrl("https://blocked.wikipedia.org/", policy, {});
  assert.equal(explicitExact.blocked, true);
  assert.equal(explicitExact.reason, "exactDomain");

  const explicitPath = matchUrl("https://en.wikipedia.org/wiki/Distraction/page", policy, {});
  assert.equal(explicitPath.blocked, true);
  assert.equal(explicitPath.reason, "path");

  const dnr = buildDynamicDnrRules(policy);
  const catchAll = dnr.find((r) => r.action.type === "redirect" && r.action.redirect.extensionPath.includes("reason=allowlistOnly"));
  assert.ok(catchAll);
  assert.equal(catchAll.priority, 1);

  const allowRules = dnr.filter((r) => r.action.type === "allow" && r.priority !== SAFETY_ALLOWLIST_PRIORITY);
  assert.ok(allowRules.length >= 3);
  assert.ok(allowRules.every((r) => r.priority === 2));

  const exactBlock = dnr.find((r) => r.action.type === "redirect" && r.action.redirect.extensionPath.includes("reason=exactDomain"));
  assert.ok(exactBlock);
  assert.ok(exactBlock.priority > 2);
});

test("priority 1000 safety allowlist protects extension-update and control-plane domains", () => {
  const expectedDomains = [
    "clients2.google.com",
    "edge.microsoft.com",
    "addons.mozilla.org",
    "firebaseio.com",
    "firebasedatabase.app",
  ];
  assert.deepEqual(SAFETY_ALLOWLIST_DOMAINS, expectedDomains);
  assert.equal(SAFETY_ALLOWLIST_PRIORITY, 1000);

  const policy = normalizePolicy({
    websiteAllowlistOnly: true,
    domains: [...expectedDomains],
    exactDomains: [...expectedDomains],
  });

  const dnr = buildDynamicDnrRules(policy);
  const frameAllow = dnr.find(
    (r) => r.priority === 1000 && r.action.type === "allowAllRequests",
  );
  const resourceAllow = dnr.find(
    (r) => r.priority === 1000 && r.action.type === "allow",
  );
  assert.ok(frameAllow, "expected Priority 1000 allowAllRequests rule");
  assert.ok(resourceAllow, "expected Priority 1000 allow rule for other resources");
  assert.deepEqual(frameAllow.condition.requestDomains, expectedDomains);
  assert.deepEqual(frameAllow.condition.resourceTypes, ["main_frame", "sub_frame"]);
  assert.deepEqual(resourceAllow.condition.requestDomains, expectedDomains);
  assert.ok(Array.isArray(resourceAllow.condition.resourceTypes) && resourceAllow.condition.resourceTypes.length > 0);
  assert.ok(!resourceAllow.condition.resourceTypes.includes("main_frame"));
  assert.ok(!resourceAllow.condition.resourceTypes.includes("sub_frame"));

  for (const host of [
    "clients2.google.com",
    "edge.microsoft.com",
    "addons.mozilla.org",
    "guardpulse-laptop-sg-default-rtdb.firebaseio.com",
    "guardpulse-laptop-sg-default-rtdb.asia-southeast1.firebasedatabase.app",
  ]) {
    assert.equal(isSafetyAllowlistedHost(host), true, `expected ${host} to be safelisted`);
    assert.equal(matchUrl(`https://${host}/path`, policy, {}).blocked, false);
  }
});

test("trailing-dot host stripping and ||...^ path-segment boundary matching", () => {
  assert.equal(normalizeHost("YouTube.COM..."), "youtube.com");
  assert.equal(normalizeWebsiteRule("YouTube.COM./Shorts").host, "youtube.com");
  assert.equal(matchesExactDomain("youtube.com.", ["youtube.com."]), "youtube.com");
  assert.equal(matchesExactDomain("music.youtube.com.", ["youtube.com."]), null);
  assert.equal(matchesSuffixDomain("old.reddit.com.", ["reddit.com."]), "reddit.com");

  const adblockPathRules = ["||youtube.com/shorts^"];
  assert.equal(matchesPathRule("https://youtube.com/shorts", adblockPathRules), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/shorts/", adblockPathRules), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/shorts/abc", adblockPathRules), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/shorts?x=1", adblockPathRules), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com./shorts/abc", adblockPathRules), "youtube.com/shorts");
  assert.equal(matchesPathRule("https://youtube.com/shortsExtra", adblockPathRules), null);

  const dnr = buildDynamicDnrRules({
    exactDomains: ["youtube.com."],
    paths: ["||youtube.com/shorts^"],
  });
  const exactRule = dnr.find((r) => r.action.redirect?.extensionPath?.includes("reason=exactDomain"));
  assert.ok(exactRule);
  const exactRe = new RegExp(exactRule.condition.regexFilter, "i");
  assert.equal(exactRe.test("https://youtube.com./"), true);
  assert.equal(exactRe.test("https://music.youtube.com./"), false);

  const pathRule = dnr.find((r) => r.action.redirect?.extensionPath?.includes("reason=path"));
  assert.ok(pathRule);
  const pathRe = new RegExp(pathRule.condition.regexFilter, "i");
  assert.equal(pathRe.test("https://youtube.com/shorts"), true);
  assert.equal(pathRe.test("https://youtube.com/shorts/"), true);
  assert.equal(pathRe.test("https://youtube.com/shorts/abc"), true);
  assert.equal(pathRe.test("https://youtube.com/shorts?x=1"), true);
  assert.equal(pathRe.test("https://youtube.com./shorts/abc"), true);
  assert.equal(pathRe.test("https://youtube.com/shortsExtra"), false);
});

test("diffNewlyBlockedOrigins returns only newly blocked non-safelisted origins and caps batch size", () => {
  const prev = normalizePolicy({
    domains: ["facebook.com"],
    exactDomains: ["youtube.com"],
    siteRules: { "twitch.tv": { blocked: true } },
  });
  const next = normalizePolicy({
    domains: ["facebook.com", "reddit.com", "firebaseio.com", "localhost"],
    exactDomains: ["youtube.com", "x.com."],
    siteRules: { "twitch.tv": { blocked: true }, "tiktok.com": { blocked: true } },
  });
  const origins = diffNewlyBlockedOrigins(prev, next);
  assert.deepEqual(origins, [
    "https://x.com",
    "https://www.x.com",
    "https://reddit.com",
    "https://www.reddit.com",
    "https://tiktok.com",
    "https://www.tiktok.com",
  ]);

  const capped = diffNewlyBlockedOrigins({}, next, 3);
  assert.equal(capped.length, 3);
});
