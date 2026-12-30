import { ext } from "./compat.js";
import { formatDurationCompact } from "./matcher.js";

const REASON_LABELS = {
  exactDomain: "Exact Domain",
  domain: "Blocked Site",
  path: "Blocked Path",
  category: "Category Filter",
  siteRule: "Site Rule",
  siteBudget: "Daily Site Budget",
  allowlistOnly: "Not on Allowlist",
  youtubeShorts: "YouTube Shorts",
  youtubeChannel: "YouTube Channel",
};

const params = new URLSearchParams(location.search);
const reason = params.get("reason") ?? "domain";
const rule = params.get("rule") ?? "Restricted destination";
const category = params.get("category") ?? "";
let originalUrl = params.get("url") ?? "";
const usedMs = Number(params.get("usedMs") ?? 0);
const limitMs = Number(params.get("limitMs") ?? 0);
const dailyLimitMinutes = Number(params.get("dailyLimitMinutes") ?? 0);

const reasonBadge = document.getElementById("reasonBadge");
const subtitle = document.getElementById("subtitle");
const ruleValue = document.getElementById("ruleValue");
const categoryItem = document.getElementById("categoryItem");
const categoryValue = document.getElementById("categoryValue");
const urlItem = document.getElementById("urlItem");
const urlValue = document.getElementById("urlValue");
const budgetPanel = document.getElementById("budgetPanel");
const budgetText = document.getElementById("budgetText");
const budgetBar = document.getElementById("budgetBar");
const goBackBtn = document.getElementById("goBackBtn");
const pollStatus = document.getElementById("pollStatus");

reasonBadge.textContent = REASON_LABELS[reason] ?? "Blocked Site";
ruleValue.textContent = rule;

if (category) {
  categoryItem.classList.remove("hidden");
  categoryValue.textContent = category;
}

if (originalUrl) {
  urlValue.textContent = originalUrl;
  urlValue.title = originalUrl;
} else {
  urlItem.classList.add("hidden");
}

if (reason === "siteBudget") {
  subtitle.textContent = "You have used all of today's allowed time for this site.";
} else if (reason === "allowlistOnly") {
  subtitle.textContent = "Only parent-approved websites are allowed right now.";
} else if (reason === "youtubeShorts") {
  subtitle.textContent = "YouTube Shorts is currently blocked by your GuardPulse policy.";
} else if (reason === "youtubeChannel") {
  subtitle.textContent = "This YouTube channel is currently blocked by your GuardPulse policy.";
}

if (limitMs > 0 || dailyLimitMinutes > 0) {
  const effectiveLimitMs = limitMs > 0 ? limitMs : dailyLimitMinutes * 60 * 1000;
  const pct = Math.max(0, Math.min(100, Math.round((usedMs / effectiveLimitMs) * 100)));
  budgetPanel.classList.remove("hidden");
  budgetText.textContent = `${formatDurationCompact(usedMs)} / ${formatDurationCompact(effectiveLimitMs)}`;
  budgetBar.style.width = `${pct}%`;
  budgetBar.parentElement?.setAttribute("aria-valuenow", String(pct));
}

goBackBtn.addEventListener("click", () => {
  if (history.length > 1) {
    history.back();
  } else {
    window.close();
  }
});

async function resolveOriginalUrl() {
  if (originalUrl || !ext?.runtime?.sendMessage) return;
  try {
    const response = await ext.runtime.sendMessage({ type: "getOriginalUrl" });
    if (response?.url) {
      originalUrl = response.url;
      urlItem.classList.remove("hidden");
      urlValue.textContent = originalUrl;
      urlValue.title = originalUrl;
    }
  } catch {
    // Ignore transient service worker wake errors.
  }
}

async function checkIfUnblocked() {
  if (!originalUrl) {
    await resolveOriginalUrl();
  }
  if (!originalUrl || !ext?.runtime?.sendMessage) {
    pollStatus.textContent = "Ask your parent to unblock this rule.";
    return;
  }
  try {
    const response = await ext.runtime.sendMessage({
      type: "checkUnblocked",
      url: originalUrl,
      reason,
      category,
      rule,
    });
    if (response?.unblocked) {
      pollStatus.textContent = "Unblocked — reloading…";
      location.replace(originalUrl);
      return;
    }
    if (response?.budget && response.budget.limitMs > 0) {
      const pct = Math.max(0, Math.min(100, Math.round((response.budget.usedMs / response.budget.limitMs) * 100)));
      budgetPanel.classList.remove("hidden");
      budgetText.textContent = `${formatDurationCompact(response.budget.usedMs)} / ${formatDurationCompact(response.budget.limitMs)}`;
      budgetBar.style.width = `${pct}%`;
    }
    pollStatus.textContent = `Auto-reloads when unblocked · ${new Date().toLocaleTimeString()}`;
  } catch {
    pollStatus.textContent = "Waiting for GuardPulse service…";
  }
}

if (ext?.runtime?.onMessage) {
  ext.runtime.onMessage.addListener((message) => {
    if (message?.type === "policyUpdated") {
      checkIfUnblocked();
    }
  });
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    checkIfUnblocked();
  }
});

window.addEventListener("focus", () => {
  checkIfUnblocked();
});

setInterval(checkIfUnblocked, 3000);
checkIfUnblocked();
