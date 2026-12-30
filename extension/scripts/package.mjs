import { cp, mkdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXTENSION_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(EXTENSION_DIR, "dist");

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, "utf8"));
}

async function buildTarget(targetName, manifestFile, expectedVersion) {
  const manifestPath = path.join(EXTENSION_DIR, manifestFile);
  const manifest = await readJson(manifestPath);
  if (manifest.version !== expectedVersion) {
    throw new Error(`${manifestFile} version ${manifest.version} does not match package.json version ${expectedVersion}`);
  }
  const outDir = path.join(DIST_DIR, targetName);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });
  await cp(manifestPath, path.join(outDir, "manifest.json"));
  await cp(path.join(EXTENSION_DIR, "src"), path.join(outDir, "src"), { recursive: true });
  await cp(path.join(EXTENSION_DIR, "rulesets"), path.join(outDir, "rulesets"), { recursive: true });
  console.log(`[package] built ${path.relative(EXTENSION_DIR, outDir)} (v${manifest.version})`);
}

async function main() {
  const pkg = await readJson(path.join(EXTENSION_DIR, "package.json"));
  await buildTarget("chromium", "manifest.chromium.json", pkg.version);
  await buildTarget("firefox", "manifest.firefox.json", pkg.version);
}

main().catch((err) => {
  console.error("[package] failed:", err);
  process.exitCode = 1;
});
