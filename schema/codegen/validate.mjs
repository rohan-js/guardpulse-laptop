#!/usr/bin/env node
// Zero-dependency validator for GuardPulse V2 schemas, golden crypto vectors,
// and deterministic codegen output.

import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildOutputs } from "./generate.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const schemaRoot = path.resolve(__dirname, "..");
const v2Dir = path.join(schemaRoot, "v2");
const goldenDir = path.join(schemaRoot, "golden");
const genDir = path.join(schemaRoot, "generated");

const b64u = (buf) =>
  Buffer.from(buf).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");

const fromB64u = (str) => {
  const remainder = str.length % 4;
  if (remainder === 1) throw new Error(`Invalid base64url length: ${str.length}`);
  const pad = remainder === 2 ? "==" : remainder === 3 ? "=" : "";
  return Buffer.from(str.replace(/-/g, "+").replace(/_/g, "/") + pad, "base64");
};

function readJson(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  assert.ok(!raw.includes("\r\n"), `${filePath} must use LF line endings`);
  return JSON.parse(raw);
}

// 1. Validate all schema JSON files
const expectedSchemas = [
  "control-snapshot.schema.json",
  "sync-protocol.schema.json",
  "pipe-ipc.schema.json",
  "browser-native-msg.schema.json",
  "e2ee-envelope.schema.json"
];
for (const file of expectedSchemas) {
  const schema = readJson(path.join(v2Dir, file));
  assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema", `${file} must declare Draft 2020-12`);
  assert.ok(typeof schema.$id === "string" && schema.$id.startsWith("https://"), `${file} must have $id`);
  assert.ok(typeof schema.title === "string" && schema.title.length > 0, `${file} must have title`);
}
console.log(`[ok] ${expectedSchemas.length} schema files valid (Draft 2020-12, LF)`);

// 2. Validate control-v2-valid.json against ControlSnapshotV2 invariants
const ctrl = readJson(path.join(goldenDir, "control-v2-valid.json"));
const controlSchema = readJson(path.join(v2Dir, "control-snapshot.schema.json"));
const allowedTopKeys = new Set(Object.keys(controlSchema.properties));
for (const key of Object.keys(ctrl)) {
  assert.ok(allowedTopKeys.has(key), `Unexpected top-level key in control-v2-valid.json: ${key}`);
}
assert.equal(ctrl.schemaVersion, 2);
assert.ok(typeof ctrl.revisionId === "string" && ctrl.revisionId.length > 0);
assert.equal(typeof ctrl.safeMode.enabled, "boolean");
assert.equal(typeof ctrl.safeMode.until, "number");
assert.ok(ctrl.safeMode.enabled || ctrl.safeMode.until === 0);
assert.ok(ctrl.pin.salt.match(/^[A-Za-z0-9_-]{22}$/));
assert.ok(ctrl.pin.hash.match(/^[A-Za-z0-9_-]{43}$/));
assert.equal(ctrl.pin.version, 2);
assert.equal(ctrl.pin.algorithm, "PBKDF2WithHmacSHA256");
assert.ok(ctrl.pin.iterations >= 210000 && ctrl.pin.iterations <= 1000000);
assert.ok(ctrl.schedule.startMinute >= 0 && ctrl.schedule.startMinute <= 1439);
assert.ok(ctrl.schedule.endMinute >= 0 && ctrl.schedule.endMinute <= 1439);
assert.ok(ctrl.budget.dailyLimitMinutes >= 1 && ctrl.budget.dailyLimitMinutes <= 1440);
assert.ok(ctrl.guardFlags.pomodoroMinutes >= 0 && ctrl.guardFlags.pomodoroMinutes <= 240);
assert.equal(typeof ctrl.exemptAdmins.enabled, "boolean");
assert.equal(typeof ctrl.disableTaskManager.enabled, "boolean");
assert.equal(typeof ctrl.strictFocus.enabled, "boolean");
assert.ok(ctrl.bonus.deviceBonusMinutes >= 0 && ctrl.bonus.deviceBonusMinutes <= 1440);
for (const [k, rule] of Object.entries(ctrl.apps)) {
  assert.equal(k, rule.packageKey);
  assert.equal(b64u(Buffer.from(rule.packageName, "utf8")), k, `apps key mismatch for ${rule.packageName}`);
}
for (const [k, rule] of Object.entries(ctrl.siteRules)) {
  assert.equal(b64u(Buffer.from(rule.domain, "utf8")), k, `siteRules key mismatch for ${rule.domain}`);
}
console.log("[ok] control-v2-valid.json satisfies all V2 + V2.1 invariants");

// 3. Cryptographically verify pin-hash-pbkdf2-600k.json
const pinVec = readJson(path.join(goldenDir, "pin-hash-pbkdf2-600k.json"));
assert.equal(pinVec.version, 2);
assert.equal(pinVec.algorithm, "PBKDF2WithHmacSHA256");
assert.equal(pinVec.iterations, 600000);
const saltBytes = fromB64u(pinVec.salt);
assert.equal(saltBytes.length, 16);
const derived = crypto.pbkdf2Sync(Buffer.from(pinVec.pin, "utf8"), saltBytes, pinVec.iterations, 32, "sha256");
const expectedBytes = fromB64u(pinVec.hash);
assert.ok(crypto.timingSafeEqual(derived, expectedBytes), "PBKDF2-600k hash mismatch");
assert.equal(b64u(derived), pinVec.hash);
console.log("[ok] pin-hash-pbkdf2-600k.json cryptographically verified (600,000 iters)");

// 4. Verify package-keys-vectors.json round-trip
const pkgVec = readJson(path.join(goldenDir, "package-keys-vectors.json"));
assert.ok(Array.isArray(pkgVec.vectors) && pkgVec.vectors.length > 0);
for (const entry of pkgVec.vectors) {
  assert.ok(!entry.encoded.includes("="), `Encoded key must be unpadded: ${entry.encoded}`);
  assert.ok(/^[A-Za-z0-9_-]+$/.test(entry.encoded), `Invalid base64url chars: ${entry.encoded}`);
  assert.equal(b64u(Buffer.from(entry.raw, "utf8")), entry.encoded);
  assert.equal(fromB64u(entry.encoded).toString("utf8"), entry.raw);
}
console.log(`[ok] package-keys-vectors.json verified (${pkgVec.vectors.length} round-trips)`);

// 5. Cryptographically verify e2ee-x25519-vectors.json (canonical flat X25519 + HKDF-SHA256 + AES-256-GCM)
const e2eeVec = readJson(path.join(goldenDir, "e2ee-x25519-vectors.json"));
const env = e2eeVec.envelope;
assert.equal(env.v, 1);
assert.equal(env.alg, "X25519-HKDF-SHA256-AES-256-GCM");
assert.equal(env.info, "GuardPulse-E2EE-v1");
assert.ok(typeof env.kid === "string" && env.kid.length > 0);
assert.ok(typeof env.capturedAt === "number" && typeof env.expiresAt === "number" && env.expiresAt >= env.capturedAt);

const spkiPrefix = Buffer.from("302a300506032b656e032100", "hex");
const pkcs8Prefix = Buffer.from("302e020100300506032b656e04220420", "hex");

const recipientPriv = crypto.createPrivateKey({
  key: Buffer.concat([pkcs8Prefix, fromB64u(e2eeVec.recipientPrivateKey)]),
  format: "der",
  type: "pkcs8"
});
const ephPub = crypto.createPublicKey({
  key: Buffer.concat([spkiPrefix, fromB64u(env.epk)]),
  format: "der",
  type: "spki"
});

const sharedSecret = crypto.diffieHellman({ privateKey: recipientPriv, publicKey: ephPub });
assert.equal(sharedSecret.toString("hex"), e2eeVec.sharedSecretHex, "X25519 shared secret mismatch");

const derivedKey = Buffer.from(
  crypto.hkdfSync("sha256", sharedSecret, Buffer.alloc(32, 0), Buffer.from("GuardPulse-E2EE-v1", "utf8"), 32)
);
assert.equal(derivedKey.toString("hex"), e2eeVec.derivedKeyHex, "HKDF-SHA256 derived key mismatch");

const encBytes = fromB64u(env.enc);
assert.ok(encBytes.length >= 16, "AES-256-GCM enc must contain at least 16-byte auth tag");
const ctBytes = encBytes.subarray(0, encBytes.length - 16);
const tagBytes = encBytes.subarray(encBytes.length - 16);

const decipher = crypto.createDecipheriv("aes-256-gcm", derivedKey, fromB64u(env.iv));
decipher.setAuthTag(tagBytes);
const decrypted = Buffer.concat([decipher.update(ctBytes), decipher.final()]).toString("utf8");
assert.equal(decrypted, e2eeVec.plaintext, "AES-256-GCM decrypt mismatch");
console.log("[ok] e2ee-x25519-vectors.json cryptographically verified (canonical flat X25519 + HKDF-SHA256 + AES-256-GCM)");

// 6. Verify deterministic codegen outputs
const expectedOutputs = buildOutputs();
for (const [filename, expectedContent] of Object.entries(expectedOutputs)) {
  const actualPath = path.join(genDir, filename);
  assert.ok(fs.existsSync(actualPath), `Missing generated file: ${filename}`);
  const actualContent = fs.readFileSync(actualPath, "utf8");
  assert.ok(!actualContent.includes("\r\n"), `${filename} must use LF line endings`);
  assert.equal(actualContent, expectedContent, `Generated file drifted from schema: ${filename}`);
}
console.log(`[ok] deterministic codegen verified (${Object.keys(expectedOutputs).length} files in schema/generated/)`);

// 7. Validate website-rule.schema.json and vectors/website-rules-vectors.json
const websiteRuleSchemaPath = path.join(schemaRoot, "website-rule.schema.json");
const websiteRuleSchema = readJson(websiteRuleSchemaPath);
assert.equal(websiteRuleSchema.$schema, "https://json-schema.org/draft/2020-12/schema", "website-rule.schema.json must declare Draft 2020-12");
assert.equal(websiteRuleSchema.$id, "https://guardpulse.local/schema/website-rule.schema.json");
assert.ok(typeof websiteRuleSchema.title === "string" && websiteRuleSchema.title.length > 0);
assert.equal(websiteRuleSchema.additionalProperties, false);

const allowedWebsiteRuleKeys = new Set(Object.keys(websiteRuleSchema.properties));
const hostRegex = new RegExp(websiteRuleSchema.properties.host.pattern);
const pathRegex = new RegExp(websiteRuleSchema.properties.path.pattern);
const validTypes = new Set(websiteRuleSchema.properties.type.enum);
const validScopes = new Set(websiteRuleSchema.properties.scope.enum);
const validActions = new Set(websiteRuleSchema.properties.action.enum);

function assertCanonicalRule(rule, label) {
  assert.equal(typeof rule, "object", `${label} must be an object`);
  for (const key of Object.keys(rule)) {
    assert.ok(allowedWebsiteRuleKeys.has(key), `${label} has unexpected key: ${key}`);
  }
  assert.ok(validTypes.has(rule.type), `${label} invalid type: ${rule.type}`);
  assert.ok(validScopes.has(rule.scope), `${label} invalid scope: ${rule.scope}`);
  assert.ok(validActions.has(rule.action), `${label} invalid action: ${rule.action}`);
  assert.ok(typeof rule.host === "string" && rule.host.length >= 3 && rule.host.length <= 253, `${label} invalid host length: ${rule.host}`);
  assert.ok(hostRegex.test(rule.host), `${label} host failed schema pattern: ${rule.host}`);
  if (rule.type === "path") {
    assert.ok(typeof rule.path === "string" && rule.path.length >= 2 && pathRegex.test(rule.path), `${label} invalid path: ${rule.path}`);
  } else {
    assert.ok(rule.path === undefined || rule.path === null, `${label} domain rule must not carry path`);
  }
  if (rule.dailyLimitMinutes !== undefined && rule.dailyLimitMinutes !== null) {
    assert.ok(Number.isInteger(rule.dailyLimitMinutes) && rule.dailyLimitMinutes >= 1 && rule.dailyLimitMinutes <= 1440, `${label} invalid dailyLimitMinutes`);
  }
  const hasStart = rule.startMinute !== undefined && rule.startMinute !== null;
  const hasEnd = rule.endMinute !== undefined && rule.endMinute !== null;
  assert.equal(hasStart, hasEnd, `${label} startMinute and endMinute must be paired`);
  if (hasStart) {
    assert.ok(Number.isInteger(rule.startMinute) && rule.startMinute >= 0 && rule.startMinute <= 1439, `${label} invalid startMinute`);
    assert.ok(Number.isInteger(rule.endMinute) && rule.endMinute >= 0 && rule.endMinute <= 1439, `${label} invalid endMinute`);
  }
}

const websiteVectors = readJson(path.join(schemaRoot, "vectors", "website-rules-vectors.json"));
assert.ok(Array.isArray(websiteVectors.normalizationVectors) && websiteVectors.normalizationVectors.length > 0);
assert.ok(Array.isArray(websiteVectors.matchingVectors) && websiteVectors.matchingVectors.length > 0);
assert.ok(Array.isArray(websiteVectors.compiledPatternVectors) && websiteVectors.compiledPatternVectors.length > 0);

for (const v of websiteVectors.normalizationVectors) {
  assert.ok(typeof v.name === "string" && v.name.length > 0);
  assert.equal(typeof v.input, "string");
  assert.equal(typeof v.expected?.valid, "boolean");
  if (v.expected.valid) {
    assertCanonicalRule(
      {
        type: v.expected.type,
        host: v.expected.host,
        ...(v.expected.path != null ? { path: v.expected.path } : {}),
        scope: "whole_site",
        action: "block"
      },
      `normalizationVectors[${v.name}]`
    );
  }
}

for (const v of websiteVectors.matchingVectors) {
  assert.ok(typeof v.name === "string" && v.name.length > 0);
  assert.equal(typeof v.websiteAllowlistOnly, "boolean");
  assert.equal(typeof v.url, "string");
  assert.equal(typeof v.expectedMatched, "boolean");
  v.rules.forEach((r, idx) => assertCanonicalRule(r, `matchingVectors[${v.name}].rules[${idx}]`));
}

for (const v of websiteVectors.compiledPatternVectors) {
  assert.ok(typeof v.name === "string" && v.name.length > 0);
  assert.equal(typeof v.websiteAllowlistOnly, "boolean");
  assert.ok(Array.isArray(v.chromiumBlocklist) && Array.isArray(v.chromiumAllowlist));
  assert.ok(Array.isArray(v.firefoxBlockPatterns) && Array.isArray(v.firefoxAllowPatterns));
  v.rules.forEach((r, idx) => assertCanonicalRule(r, `compiledPatternVectors[${v.name}].rules[${idx}]`));
}

console.log(
  `[ok] website-rule.schema.json + website-rules-vectors.json verified ` +
  `(${websiteVectors.normalizationVectors.length} norm, ${websiteVectors.matchingVectors.length} match, ${websiteVectors.compiledPatternVectors.length} compile)`
);
console.log("ALL SCHEMA & GOLDEN-VECTOR CHECKS PASSED");
