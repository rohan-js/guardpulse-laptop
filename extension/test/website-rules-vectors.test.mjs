import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { evaluateWebsiteRules, normalizeWebsiteRule } from "../src/matcher.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const VECTORS_PATH = path.resolve(__dirname, "../../schema/vectors/website-rules-vectors.json");

const hasVectors = existsSync(VECTORS_PATH);

test(
  "shared website-rules golden vectors: normalizationVectors",
  { skip: hasVectors ? false : "schema/vectors/website-rules-vectors.json not present yet (Worker A)" },
  () => {
    const vectors = JSON.parse(readFileSync(VECTORS_PATH, "utf8"));
    const normCases = vectors.normalizationVectors ?? [];
    assert.ok(normCases.length > 0, "expected normalizationVectors to be non-empty");
    for (const entry of normCases) {
      const actual = normalizeWebsiteRule(entry.input);
      assert.deepEqual(actual, entry.expected, `normalization vector failed: ${entry.name} (${entry.input})`);
    }
  },
);

test(
  "shared website-rules golden vectors: matchingVectors",
  { skip: hasVectors ? false : "schema/vectors/website-rules-vectors.json not present yet (Worker A)" },
  () => {
    const vectors = JSON.parse(readFileSync(VECTORS_PATH, "utf8"));
    const matchCases = vectors.matchingVectors ?? [];
    assert.ok(matchCases.length > 0, "expected matchingVectors to be non-empty");
    for (const entry of matchCases) {
      const actual = evaluateWebsiteRules(entry.url, entry.rules ?? [], Boolean(entry.websiteAllowlistOnly));
      assert.equal(actual.matched, entry.expectedMatched, `matched mismatch for ${entry.name} (${entry.url})`);
      assert.equal(actual.action, entry.expectedAction, `action mismatch for ${entry.name} (${entry.url})`);
      assert.equal(actual.reason, entry.expectedReason, `reason mismatch for ${entry.name} (${entry.url})`);
    }
  },
);
