import assert from "node:assert/strict";
import test from "node:test";

import { buildCategoryRules, parseBlocklistText } from "../scripts/build-rulesets.mjs";
import {
  buildDynamicDnrRules,
  evaluateSiteBudget,
  extractYouTubeInfo,
  matchUrl,
  matchesExactDomain,
  matchesPathRule,
  matchesSuffixDomain,
  matchesYouTubeRule,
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

  const exactRule = rules.find((r) => r.action.redirect.extensionPath.includes("reason=exactDomain"));
  assert.ok(exactRule);
  const exactRe = new RegExp(exactRule.condition.regexFilter, "i");
  assert.equal(exactRe.test("https://youtube.com/"), true);
  assert.equal(exactRe.test("https://www.youtube.com/watch?v=1"), true);
  assert.equal(exactRe.test("https://music.youtube.com/"), false);

  const pathRule = rules.find((r) => r.action.redirect.extensionPath.includes("reason=path"));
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
