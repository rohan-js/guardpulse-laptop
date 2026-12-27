import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXTENSION_DIR = path.resolve(__dirname, "..");
const BLOCKLIST_DIR = path.resolve(EXTENSION_DIR, "..", "windows", "content-blocklists");
const RULESETS_DIR = path.join(EXTENSION_DIR, "rulesets");

export const CATEGORIES = ["adult", "gambling", "gaming", "social"];

export function parseBlocklistText(text) {
  const seen = new Set();
  const domains = [];
  for (const rawLine of String(text ?? "").split(/\r?\n/)) {
    const line = rawLine.trim().toLowerCase();
    if (!line || line.startsWith("#")) continue;
    const cleaned = line.replace(/^\.+/, "").replace(/\.+$/, "");
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    domains.push(cleaned);
  }
  return domains;
}

export function deduplicateBaseDomains(domains) {
  const set = new Set(domains);
  const result = [];
  for (const domain of domains) {
    if (domain.startsWith("www.")) {
      const bare = domain.slice(4);
      if (set.has(bare)) continue;
    }
    result.push(domain);
  }
  return result;
}

export function buildCategoryRules(category, domains, startId = 1) {
  const unique = deduplicateBaseDomains(parseBlocklistText(domains.join("\n")));
  return unique.map((domain, index) => ({
    id: startId + index,
    priority: 1,
    action: {
      type: "redirect",
      redirect: {
        extensionPath: `/src/blocked.html?reason=category&category=${encodeURIComponent(category)}&rule=${encodeURIComponent(domain)}`,
      },
    },
    condition: {
      requestDomains: [domain],
      resourceTypes: ["main_frame"],
    },
  }));
}

async function main() {
  await mkdir(RULESETS_DIR, { recursive: true });
  for (const category of CATEGORIES) {
    const srcPath = path.join(BLOCKLIST_DIR, `${category}.txt`);
    const outPath = path.join(RULESETS_DIR, `${category}.json`);
    const raw = await readFile(srcPath, "utf8");
    const domains = parseBlocklistText(raw);
    const rules = buildCategoryRules(category, domains, 1);
    await writeFile(outPath, `${JSON.stringify(rules, null, 2)}\n`, "utf8");
    console.log(`[rulesets] ${category}: ${rules.length} DNR rules -> ${path.relative(EXTENSION_DIR, outPath)}`);
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((err) => {
    console.error("[rulesets] failed:", err);
    process.exitCode = 1;
  });
}
