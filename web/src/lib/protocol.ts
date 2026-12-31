/* =====================================================================
 * GuardPulse V2 + V2.1 Protocol Models, Parsers & Helpers
 * Strictly mirrors firebase/database.rules.json and windows/src/GuardPulse.Protocol
 * ===================================================================== */

export const POLICY = {
  SYNC_PROTOCOL_VERSION: 2,
  MAX_DAILY_LIMIT_MINUTES: 1440,
  MAX_CUSTOM_DOMAINS: 100,
  WINDOWS_TASK_MANAGER: 'guardpulse.windows.taskmgr',
  WINDOWS_COMMAND_LINE: 'guardpulse.windows.commandline',
  WINDOWS_REGISTRY_EDITOR: 'guardpulse.windows.registry',
  WINDOWS_SETTINGS: 'guardpulse.windows.settings',
  WINDOWS_INSTALLERS: 'guardpulse.windows.installers',
  COMMAND_RESCAN_APPS: 'rescanApps',
  COMMAND_RESET_TODAY: 'resetToday',
  COMMAND_UNPAIR: 'unpair',
  COMMAND_OPEN_SETUP: 'openSetup',
  COMMAND_FETCH_LOGS: 'fetchLogs',
  COMMAND_CAPTURE_SNAPSHOT: 'captureSnapshot',
  COMMAND_GRANT_BONUS: 'grantBonus',
  COMMAND_CHECK_UPDATE: 'checkUpdate',
  UNLOCK_PENDING: 'pending',
  UNLOCK_APPROVED: 'approved',
  UNLOCK_DENIED: 'denied',
  UNLOCK_EXPIRED: 'expired',
  UNLOCK_APPROVAL_ONE_VISIT: 'oneVisit',
  UNLOCK_APPROVAL_TIMED: 'timed',
  SYNC_STATUS_APPLIED: 'applied',
  SYNC_STATUS_FAILED: 'failed',
  UNLOCK_15: 900_000,
  UNLOCK_30: 1_800_000,
} as const;

export type CommandType =
  | 'rescanApps'
  | 'resetToday'
  | 'unpair'
  | 'openSetup'
  | 'fetchLogs'
  | 'captureSnapshot'
  | 'grantBonus'
  | 'checkUpdate';

export type SyncKind =
  | 'appPolicy'
  | 'modeCreate'
  | 'modeUpdate'
  | 'modeDelete'
  | 'modePolicy'
  | 'activeMode'
  | 'safeMode'
  | 'pin'
  | 'migration'
  | 'schedule'
  | 'budget'
  | 'contentFilter'
  | 'allowlist'
  | 'customBlockedDomains'
  | 'exemptAdmins'
  | 'disableTaskManager'
  | 'autoModes'
  | 'siteRules'
  | 'strictFocus'
  | 'guardFlags'
  | 'bonus';

export type WeekDay = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
export const WEEK_DAYS: WeekDay[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export const SETTINGS_SECTIONS = [
  { pkg: 'com.guardpulse.policy.settings_apps', label: 'Settings: Apps' },
  { pkg: 'com.guardpulse.policy.settings_developer_options', label: 'Settings: Developer options' },
  { pkg: 'com.guardpulse.policy.settings_security_restrictions', label: 'Settings: Security & restrictions' },
  { pkg: 'com.guardpulse.policy.settings_accessibility', label: 'Settings: Accessibility' },
  { pkg: 'com.guardpulse.policy.settings_reset', label: 'Settings: Reset' },
] as const;

export const WINDOWS_BYPASS_KEYS = [
  POLICY.WINDOWS_TASK_MANAGER,
  POLICY.WINDOWS_COMMAND_LINE,
  POLICY.WINDOWS_REGISTRY_EDITOR,
  POLICY.WINDOWS_SETTINGS,
  POLICY.WINDOWS_INSTALLERS,
] as const;

export const DEFAULT_LOCKED_KEYS: string[] = [
  ...SETTINGS_SECTIONS.map((s) => s.pkg),
  ...WINDOWS_BYPASS_KEYS,
];

const BYPASS_LABELS: Record<string, string> = {
  [POLICY.WINDOWS_TASK_MANAGER]: 'Task Manager',
  [POLICY.WINDOWS_COMMAND_LINE]: 'Command Prompt & PowerShell',
  [POLICY.WINDOWS_REGISTRY_EDITOR]: 'Registry Editor',
  [POLICY.WINDOWS_SETTINGS]: 'Windows Settings',
  [POLICY.WINDOWS_INSTALLERS]: 'Installers',
};

export function labelFor(appKey: string): string {
  if (BYPASS_LABELS[appKey]) return BYPASS_LABELS[appKey];
  const sec = SETTINGS_SECTIONS.find((s) => s.pkg === appKey);
  if (sec) return sec.label;
  const slash = Math.max(appKey.lastIndexOf('/'), appKey.lastIndexOf('\\'));
  return slash >= 0 ? appKey.slice(slash + 1) : appKey;
}

export function commandTtl(type: CommandType): number {
  if (type === POLICY.COMMAND_OPEN_SETUP) return 60_000;
  if (type === POLICY.COMMAND_UNPAIR) return 600_000;
  return 300_000;
}

// ------------------------------------------------------------------ Base64URL encoding
export function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function base64UrlToBytes(input: string): Uint8Array {
  let s = input.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const binary = atob(s);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function packageKeyEncode(raw: string): string {
  return bytesToBase64Url(new TextEncoder().encode(raw));
}

export function packageKeyDecode(encoded: string): string {
  try {
    const bytes = base64UrlToBytes(encoded);
    const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    if (/[\u0000-\u001f]/.test(decoded)) return encoded;
    return decoded;
  } catch {
    return encoded;
  }
}

export function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

// ------------------------------------------------------------------ Primitives
export function str(v: unknown): string | null {
  if (typeof v === 'string') return v.length ? v : null;
  if (v != null) return String(v);
  return null;
}

export function num(v: unknown): number | null {
  if (v == null) return null;
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  if (typeof v === 'string' && v.trim() !== '') {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

export function bool(v: unknown): boolean | null {
  if (v === true || v === 1) return true;
  if (v === false || v === 0) return false;
  if (typeof v === 'string') {
    if (v === 'true' || v === '1') return true;
    if (v === 'false' || v === '0') return false;
  }
  return null;
}

// ------------------------------------------------------------------ Types
export interface AppRule {
  packageKey?: string;
  packageName: string;
  manualBlocked: boolean;
  dailyLimitMinutes: number | null;
  sessionLimitMinutes: number | null;
  updatedAt: number | null;
}

export interface ModeSnapshot {
  modeId: string;
  name: string;
  apps: Record<string, AppRule>;
  createdAt: number | null;
  updatedAt: number | null;
}

export interface ActiveModeSnapshot {
  modeId: string;
  modeName: string | null;
  activatedAt: number | null;
}

export interface SafeModeSnapshot {
  enabled: boolean;
  until: number;
  startedAt: number | null;
  startedBy: string | null;
}

export interface PinSnapshot {
  salt: string;
  hash: string;
  version: number;
  algorithm: string | null;
  iterations: number | null;
  updatedAt: number | null;
}

export interface TimeWindow {
  startMinute: number;
  endMinute: number;
}

export interface ScheduleSnapshot {
  enabled: boolean;
  startMinute: number;
  endMinute: number;
  weeklyWindows: Partial<Record<WeekDay, TimeWindow[]>> | null;
}

export interface BudgetSnapshot {
  dailyLimitMinutes: number;
}

export interface ContentFilterSnapshot {
  social: boolean;
  gambling: boolean;
  adult: boolean;
  gaming: boolean;
}

export interface AutoModeRule {
  modeId: string;
  days: string[];
  startMinute: number;
  endMinute: number;
}

export interface SiteRule {
  domain: string;
  blocked: boolean;
  exactHost?: boolean;
  dailyLimitMinutes: number | null;
  startMinute: number | null;
  endMinute: number | null;
}

export interface StrictFocusSnapshot {
  enabled: boolean;
  until: number;
  challengeRequired: boolean;
}

export interface GuardFlagsSnapshot {
  safeSearch: boolean;
  blockPortableApps: boolean;
  blockUsbExecution: boolean;
  strictBrowserGuard: boolean;
  websiteAllowlistOnly: boolean;
  blockOtherExtensions: boolean;
  blockUnsupportedBrowsers: boolean;
  pomodoroMinutes: number;
}

export interface BonusSnapshot {
  deviceBonusMinutes: number;
  appBonusMinutes: Record<string, number> | null;
  dayKey: string | null;
}

export interface ControlSnapshot {
  revisionId: string;
  updatedAt: number | null;
  updatedBy: string | null;
  apps: Record<string, AppRule>;
  modes: Record<string, ModeSnapshot>;
  activeMode: ActiveModeSnapshot | null;
  safeMode: SafeModeSnapshot;
  pin: PinSnapshot | null;
  schedule: ScheduleSnapshot | null;
  budget: BudgetSnapshot | null;
  contentFilter: ContentFilterSnapshot | null;
  allowlist: { enabled: boolean } | null;
  exemptAdmins: { enabled: boolean } | null;
  disableTaskManager: { enabled: boolean } | null;
  customDomains: string[] | null;
  autoModes: AutoModeRule[] | null;
  siteRules: Record<string, SiteRule> | null;
  strictFocus: StrictFocusSnapshot | null;
  guardFlags: GuardFlagsSnapshot | null;
  bonus: BonusSnapshot | null;
}

export type ControlAvailability = 'missing' | 'invalid' | 'valid';

export interface ParseControlResult {
  status: ControlAvailability;
  snapshot: ControlSnapshot | null;
  error: string | null;
}

export interface SyncDesired {
  revisionId: string;
  kind: SyncKind | string;
  target?: string;
  requestedAt: number;
  requestedBy: string;
}

export interface SyncApplied {
  revisionId: string;
  status: 'applied' | 'failed';
  appliedAt: number;
  sessionId: string;
  error?: string;
}

export interface SyncRuntime {
  connected?: boolean;
  sessionId?: string;
  protocolVersion?: number;
  pipelineLatencyMs?: number;
  lastError?: string;
  lastErrorAt?: number;
  lastPolicyAppliedAt?: number;
  lastSuccessAt?: number;
  inventoryRevision?: string;
}

export interface DeviceSummary {
  deviceId: string;
  label: string;
  online: boolean;
  lastSeen: number;
  platform: string | null;
  enforcementMode: string | null;
  protectionHealthy?: boolean;
  stoppedBy: string | null;
  waitingForLaptop?: boolean;
}

export interface DeviceMeta {
  deviceId: string;
  tvUid?: string;
  ownerUid?: string;
  platform?: string;
  label?: string;
  appVersion?: string;
  lastRegisteredAt?: number;
  pairedAt?: number;
}

export interface InventoryApp {
  key: string;
  packageName: string;
  label: string;
  blockable: boolean | null;
  protectedReason: string | null;
}

export interface AppUsageState {
  key: string;
  packageName: string;
  label: string;
  minutes: number;
  ms: number;
  lockBlocked: boolean;
  lockReason: string | null;
  controlRevisionId: string | null;
}

export interface MergedAppRow {
  key: string;
  packageName: string;
  label: string;
  blockable: boolean | null;
  protectedReason: string | null;
  blocked: boolean;
  dailyLimitMinutes: number | null;
  sessionLimitMinutes: number | null;
}

export interface ModeRow {
  modeId: string;
  name: string;
  createdAt: number | null;
  updatedAt: number | null;
  appCount: number;
  apps: Array<{
    key: string;
    packageName: string;
    label: string;
    blocked: boolean;
    dailyLimitMinutes: number | null;
    sessionLimitMinutes: number | null;
  }>;
}

export interface BrowserTab {
  title: string;
  url?: string;
}

export interface BrowserState {
  browser?: string;
  label?: string;
  activeTab?: string;
  activeUrl?: string;
  tabCount?: number;
  tabs?: BrowserTab[];
  domainsToday?: Record<string, number>;
  updatedAt?: number;
}

export interface ActivityCurrent {
  runtimeApp?: string;
  appKey?: string;
  appLabel?: string;
  appStartedAt?: number;
  overlayState?: 'none' | 'locked';
  updatedAt?: number;
}

export interface ActivityHistoryItem {
  id: string;
  type: string;
  appKey: string | null;
  appLabel: string | null;
  title: string | null;
  url: string | null;
  startedAt: number;
  endedAt: number;
}

export interface UnlockRequestItem {
  requestId: string;
  packageName: string;
  label: string;
  reason: string | null;
  note: string | null;
  createdAt: number | null;
  expiresAt: number | null;
}

export interface TamperEventItem {
  id: string;
  type: string;
  message: string | null;
  createdAt: number | null;
}

export interface HardeningReport {
  bitlocker: boolean | null;
  secureBoot: boolean | null;
  uacEnabled: boolean | null;
  standardAccount: boolean | null;
  vpnAdapters: string[];
  score: number | null;
  updatedAt: number | null;
}

export interface SnapshotDiag {
  imageBase64?: string;
  enc?: string;
  iv?: string;
  epk?: string;
  kid?: string;
  alg?: string;
  v?: number;
  capturedAt: number | null;
  expiresAt: number | null;
}

export interface DnsQueryItem {
  id: string;
  domain: string;
  blocked: boolean;
  timestamp: number;
  reason: string;
}

export interface DiagnosticsLogs {
  logs: string;
  updatedAt: number | null;
}

export interface MessageItem {
  messageId: string;
  text: string;
  createdAt: number;
  sentBy: string;
}

export const MONITORED_BROWSERS = ['chrome', 'edge', 'brave', 'vivaldi', 'firefox'] as const;
export type MonitoredBrowserId = (typeof MONITORED_BROWSERS)[number];
export type BrowserProtectionLevel = 'protected' | 'basic' | 'unprotected';

export const BROWSER_LABELS: Record<MonitoredBrowserId, string> = {
  chrome: 'Chrome',
  edge: 'Edge',
  brave: 'Brave',
  vivaldi: 'Vivaldi',
  firefox: 'Firefox',
};

export interface BrowserProtectionEntry {
  id: MonitoredBrowserId;
  label: string;
  level: BrowserProtectionLevel;
  badge: 'Protected' | 'Basic Only' | 'Not Protected';
  rawStatus: string;
}

export function browserProtectionBadge(
  level: BrowserProtectionLevel
): 'Protected' | 'Basic Only' | 'Not Protected' {
  if (level === 'protected') return 'Protected';
  if (level === 'basic') return 'Basic Only';
  return 'Not Protected';
}

function classifyBrowserProtectionValue(val: unknown): {
  level: BrowserProtectionLevel;
  rawStatus: string;
} {
  if (val === true) return { level: 'protected', rawStatus: 'protected' };
  if (val === false || val == null) return { level: 'unprotected', rawStatus: 'unprotected' };

  if (typeof val === 'string') {
    const norm = val.trim().toLowerCase().replace(/[\s-]+/g, '_');
    if (norm === 'protected' || norm === 'full' || norm === 'extension' || norm === 'active' || norm === 'ok') {
      return { level: 'protected', rawStatus: val.trim() };
    }
    if (
      norm === 'basic' ||
      norm === 'basic_only' ||
      norm === 'basiconly' ||
      norm === 'hosts' ||
      norm === 'policy' ||
      norm === 'partial' ||
      norm === 'degraded'
    ) {
      return { level: 'basic', rawStatus: val.trim() };
    }
    return { level: 'unprotected', rawStatus: val.trim() || 'unprotected' };
  }

  if (typeof val === 'object' && !Array.isArray(val)) {
    const obj = val as Record<string, unknown>;
    const statusStr = str(obj.status) ?? str(obj.level) ?? str(obj.state) ?? str(obj.mode);
    if (statusStr) return classifyBrowserProtectionValue(statusStr);
    const extConnected = bool(obj.extensionConnected);
    const isProtected = bool(obj.protected);
    const basicOnly = bool(obj.basicOnly);
    const policyApplied = bool(obj.policyApplied);
    if (isProtected === true || extConnected === true) {
      return { level: 'protected', rawStatus: 'protected' };
    }
    if (basicOnly === true || policyApplied === true) {
      return { level: 'basic', rawStatus: 'basic' };
    }
    return { level: 'unprotected', rawStatus: 'unprotected' };
  }

  return { level: 'unprotected', rawStatus: 'unprotected' };
}

/**
 * Parses `devices/{id}/security/runtime/browserProtection` into normalized entries
 * for all 5 monitored browsers (`chrome`, `edge`, `brave`, `vivaldi`, `firefox`).
 * Returns `[]` when the device has not reported `browserProtection` yet.
 */
export function parseBrowserProtection(raw: unknown): BrowserProtectionEntry[] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return [];
  const src = raw as Record<string, unknown>;
  const lookup = new Map<string, unknown>();
  for (const [k, v] of Object.entries(src)) {
    lookup.set(k.trim().toLowerCase(), v);
  }
  return MONITORED_BROWSERS.map((id) => {
    const { level, rawStatus } = classifyBrowserProtectionValue(lookup.get(id));
    return {
      id,
      label: BROWSER_LABELS[id],
      level,
      badge: browserProtectionBadge(level),
      rawStatus,
    };
  });
}

export interface SecurityRuntime {
  enforcementMode?: string;
  deviceOwner?: boolean;
  deviceAdmin?: boolean;
  deviceAdminSetupAvailable?: boolean;
  accessibility?: boolean;
  usageAccess?: boolean;
  backgroundUnrestricted?: boolean;
  pinConfigured?: boolean;
  pinHashVersion?: number;
  protectionHealthy?: boolean;
  lastForegroundPackage?: string;
  safeModeActive?: boolean;
  safeModeUntil?: number;
  activeModeId?: string;
  activeModeName?: string;
  scheduleActive?: boolean;
  budgetMinutesToday?: number;
  contentFilterActive?: boolean;
  allowlistActive?: boolean;
  browserExtensionConnected?: boolean;
  browserProtection?: Record<string, unknown> | null;
  customBlockedDomainsActive?: boolean;
  lastSyncError?: string;
  updatedAt?: number;
  platform?: string;
}

// ------------------------------------------------------------------ Domain & Version validation
/**
 * Computes a deduplication key that lowercases only the hostname and preserves
 * path and query string casing.
 */
export function canonicalDomainKey(raw: string): string {
  const s = raw.trim().replace(/^https?:\/\//i, '');
  const slash = s.indexOf('/');
  const q = s.indexOf('?');
  let split = -1;
  if (slash >= 0 && q >= 0) split = Math.min(slash, q);
  else if (slash >= 0) split = slash;
  else if (q >= 0) split = q;
  if (split < 0) return s.toLowerCase();
  const host = s.slice(0, split).toLowerCase();
  const rest = s.slice(split);
  return rest.startsWith('?') ? `${host}/${rest}` : `${host}${rest}`;
}

export function validateDomainOrPath(raw: unknown): string | null {
  let s = String(raw ?? '').trim();
  if (/^https?:\/\//i.test(s)) s = s.replace(/^https?:\/\//i, '');
  if (s.indexOf('?') < 0) s = s.replace(/\/+$/, '');
  if (!s || s.length > 253 || s.includes('..') || s.startsWith('-') || s.startsWith('.')) return null;

  const slash = s.indexOf('/');
  const q = s.indexOf('?');
  let split = -1;
  if (slash >= 0 && q >= 0) split = Math.min(slash, q);
  else if (slash >= 0) split = slash;
  else if (q >= 0) split = q;

  const domainPart = (split >= 0 ? s.slice(0, split) : s).toLowerCase();
  let pathPart = '';
  if (split >= 0) {
    pathPart = s.charAt(split) === '/' ? s.slice(split + 1) : s.slice(split);
  }
  const labels = domainPart.split('.');
  if (labels.length < 2) return null;

  for (const label of labels) {
    if (!label || label.length > 63 || label.startsWith('-') || label.endsWith('-')) return null;
    if (!/^[a-z0-9-]+$/.test(label)) return null;
  }

  const tld = labels[labels.length - 1];
  if (!/^(?:xn--[a-z0-9-]{2,59}|[a-z]{2,})$/.test(tld)) return null;
  if (pathPart && !/^[A-Za-z0-9/\-_.?=&%]+$/.test(pathPart)) return null;

  return pathPart ? `${domainPart}/${pathPart}` : domainPart;
}

/**
 * Normalizes RTDB arrays or sparse objects (e.g. `{ "0": "a.com", "2": "b.com" }`)
 * into a deduplicated string array, preserving path/query case and order,
 * and capping at MAX_CUSTOM_DOMAINS.
 */
export function normalizeCustomDomains(raw: unknown): string[] {
  if (!raw) return [];
  let values: unknown[];
  if (Array.isArray(raw)) {
    values = raw;
  } else if (typeof raw === 'object') {
    const entries = Object.entries(raw as Record<string, unknown>);
    entries.sort(([a], [b]) => (parseInt(a, 10) || 0) - (parseInt(b, 10) || 0));
    values = entries.map(([, v]) => v);
  } else {
    return [];
  }

  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of values) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed) continue;
    const normalized = validateDomainOrPath(trimmed) ?? trimmed;
    const key = canonicalDomainKey(normalized);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(normalized);
    if (out.length >= POLICY.MAX_CUSTOM_DOMAINS) break;
  }
  return out;
}

/** Returns true when `latest` semver is strictly newer than `current`. */
export function isNewerVersion(latest: string | null | undefined, current: string | null | undefined): boolean {
  if (!latest || !current) return false;
  const clean = (v: string) =>
    v
      .trim()
      .replace(/^v/i, '')
      .split('-')[0]
      .split('.')
      .map((part) => parseInt(part, 10) || 0);
  const a = clean(latest);
  const b = clean(current);
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const av = a[i] ?? 0;
    const bv = b[i] ?? 0;
    if (av !== bv) return av > bv;
  }
  return false;
}

// ------------------------------------------------------------------ Control parser
function parseApps(el: unknown): Record<string, AppRule> {
  const out: Record<string, AppRule> = {};
  if (!el || typeof el !== 'object' || Array.isArray(el)) return out;
  for (const [encodedKey, val] of Object.entries(el as Record<string, unknown>)) {
    if (!val || typeof val !== 'object') continue;
    const a = val as Record<string, unknown>;
    const pkg = str(a.packageName);
    if (!pkg) throw new Error('App package is missing');
    if (packageKeyEncode(pkg) !== encodedKey) throw new Error('App policy key does not match package');
    const pkgKey = str(a.packageKey);
    if (pkgKey && pkgKey !== encodedKey) throw new Error('App package key does not match policy key');
    const manualBlocked = bool(a.manualBlocked);
    if (manualBlocked == null) throw new Error('App manualBlocked flag is missing');

    let dailyLimitMinutes: number | null = null;
    if (a.dailyLimitMinutes != null) {
      const raw = num(a.dailyLimitMinutes);
      if (raw == null) throw new Error('App daily limit is invalid');
      if (raw < 1 || raw > POLICY.MAX_DAILY_LIMIT_MINUTES) throw new Error('App daily limit is out of range');
      dailyLimitMinutes = raw;
    }

    let sessionLimitMinutes: number | null = null;
    if (a.sessionLimitMinutes != null) {
      const raw = num(a.sessionLimitMinutes);
      if (raw == null) throw new Error('App session limit is invalid');
      if (raw < 1 || raw > POLICY.MAX_DAILY_LIMIT_MINUTES) throw new Error('App session limit is out of range');
      sessionLimitMinutes = raw;
    }

    out[pkg] = {
      packageKey: encodedKey,
      packageName: pkg,
      manualBlocked,
      dailyLimitMinutes,
      sessionLimitMinutes,
      updatedAt: num(a.updatedAt),
    };
  }
  return out;
}

export function parseControl(raw: unknown): ParseControlResult {
  if (raw == null || raw === '' || raw === 'null') {
    return { status: 'missing', snapshot: null, error: null };
  }

  let root: unknown = raw;
  if (typeof raw === 'string') {
    if (raw.trim() === '' || raw.trim() === 'null') {
      return { status: 'missing', snapshot: null, error: null };
    }
    try {
      root = JSON.parse(raw);
    } catch (e) {
      return { status: 'invalid', snapshot: null, error: 'Control payload is not valid JSON: ' + (e as Error).message };
    }
  }

  if (!root || typeof root !== 'object' || Array.isArray(root)) {
    return { status: 'invalid', snapshot: null, error: 'Control snapshot is not an object' };
  }

  const r = root as Record<string, unknown>;
  const schemaVersion = num(r.schemaVersion);
  if (schemaVersion !== POLICY.SYNC_PROTOCOL_VERSION) {
    return { status: 'invalid', snapshot: null, error: `Unsupported control schema: ${schemaVersion ?? 'missing'}` };
  }

  const revisionId = str(r.revisionId);
  if (!revisionId) {
    return { status: 'invalid', snapshot: null, error: 'Control revision is missing' };
  }

  try {
    const apps = parseApps(r.apps);

    const modes: Record<string, ModeSnapshot> = {};
    if (r.modes && typeof r.modes === 'object' && !Array.isArray(r.modes)) {
      for (const [encodedId, val] of Object.entries(r.modes as Record<string, unknown>)) {
        if (!val || typeof val !== 'object') continue;
        const m = val as Record<string, unknown>;
        const modeId = str(m.modeId) ?? encodedId;
        if (!modeId || modeId !== encodedId) continue;
        const name = (str(m.name) || '').trim();
        if (!name) continue;
        modes[modeId] = {
          modeId,
          name,
          apps: parseApps(m.apps),
          createdAt: num(m.createdAt),
          updatedAt: num(m.updatedAt),
        };
      }
    }

    let activeMode: ActiveModeSnapshot | null = null;
    if (r.activeMode && typeof r.activeMode === 'object') {
      const am = r.activeMode as Record<string, unknown>;
      const modeId = str(am.modeId);
      if (modeId && modes[modeId]) {
        activeMode = { modeId, modeName: str(am.modeName), activatedAt: num(am.activatedAt) };
      }
    }

    let safeMode: SafeModeSnapshot = { enabled: false, until: 0, startedAt: null, startedBy: null };
    if (r.safeMode && typeof r.safeMode === 'object') {
      const sm = r.safeMode as Record<string, unknown>;
      const enabled = bool(sm.enabled);
      const until = num(sm.until);
      if (enabled != null && until != null && !(enabled && until <= 0)) {
        safeMode = { enabled, until, startedAt: num(sm.startedAt), startedBy: str(sm.startedBy) };
      }
    }

    let pin: PinSnapshot | null = null;
    if (r.pin && typeof r.pin === 'object') {
      const p = r.pin as Record<string, unknown>;
      const salt = str(p.salt);
      const hash = str(p.hash);
      const version = num(p.version) ?? 1;
      const algorithm = str(p.algorithm);
      const iterations = num(p.iterations);
      if (
        salt &&
        hash &&
        (version === 1 || version === 2) &&
        (version !== 2 ||
          (algorithm === 'PBKDF2WithHmacSHA256' &&
            iterations != null &&
            iterations >= 210_000 &&
            iterations <= 1_000_000))
      ) {
        pin = { salt, hash, version, algorithm, iterations, updatedAt: num(p.updatedAt) };
      }
    }

    let schedule: ScheduleSnapshot | null = null;
    if (r.schedule && typeof r.schedule === 'object') {
      const sc = r.schedule as Record<string, unknown>;
      const enabled = bool(sc.enabled);
      const startMinute = num(sc.startMinute);
      const endMinute = num(sc.endMinute);
      if (enabled == null || startMinute == null || endMinute == null) {
        throw new Error('Schedule window is missing');
      }
      if (startMinute < 0 || startMinute > 1439 || endMinute < 0 || endMinute > 1439) {
        throw new Error('Schedule window is out of range');
      }
      let weeklyWindows: Partial<Record<WeekDay, TimeWindow[]>> | null = null;
      if (sc.weeklyWindows && typeof sc.weeklyWindows === 'object' && !Array.isArray(sc.weeklyWindows)) {
        const validDays = new Set<string>(WEEK_DAYS);
        const ww: Partial<Record<WeekDay, TimeWindow[]>> = {};
        for (const [rawDay, rawList] of Object.entries(sc.weeklyWindows as Record<string, unknown>)) {
          const dayKey = rawDay.trim().toLowerCase() as WeekDay;
          if (!validDays.has(dayKey)) continue;
          const items = Array.isArray(rawList)
            ? rawList
            : rawList && typeof rawList === 'object'
              ? Object.values(rawList as Record<string, unknown>)
              : null;
          if (!items) continue;
          const wins: TimeWindow[] = [];
          for (const item of items) {
            if (!item || typeof item !== 'object') continue;
            const w = item as Record<string, unknown>;
            const ws = num(w.startMinute);
            const we = num(w.endMinute);
            if (ws == null || we == null) throw new Error('Schedule window is missing');
            if (ws < 0 || ws > 1439 || we < 0 || we > 1439) throw new Error('Schedule window is out of range');
            wins.push({ startMinute: ws, endMinute: we });
          }
          if (wins.length) ww[dayKey] = wins;
        }
        if (Object.keys(ww).length) weeklyWindows = ww;
      }
      schedule = { enabled, startMinute, endMinute, weeklyWindows };
    }

    let budget: BudgetSnapshot | null = null;
    if (r.budget && typeof r.budget === 'object') {
      const m = num((r.budget as Record<string, unknown>).dailyLimitMinutes);
      if (m == null) throw new Error('Budget limit is missing');
      if (m < 1 || m > 1440) throw new Error('Budget limit is out of range');
      budget = { dailyLimitMinutes: m };
    }

    let contentFilter: ContentFilterSnapshot | null = null;
    if (r.contentFilter && typeof r.contentFilter === 'object') {
      const cf = r.contentFilter as Record<string, unknown>;
      contentFilter = {
        social: bool(cf.social) === true,
        gambling: bool(cf.gambling) === true,
        adult: bool(cf.adult) === true,
        gaming: bool(cf.gaming) === true,
      };
    }

    let allowlist: { enabled: boolean } | null = null;
    if (r.allowlist && typeof r.allowlist === 'object') {
      const en = bool((r.allowlist as Record<string, unknown>).enabled);
      if (en == null) throw new Error('Allowlist enabled flag is missing');
      allowlist = { enabled: en };
    }

    let exemptAdmins: { enabled: boolean } | null = null;
    if (r.exemptAdmins && typeof r.exemptAdmins === 'object') {
      const en = bool((r.exemptAdmins as Record<string, unknown>).enabled);
      if (en != null) exemptAdmins = { enabled: en };
    }

    let disableTaskManager: { enabled: boolean } | null = null;
    if (r.disableTaskManager && typeof r.disableTaskManager === 'object') {
      const en = bool((r.disableTaskManager as Record<string, unknown>).enabled);
      if (en != null) disableTaskManager = { enabled: en };
    }

    const customNormalized = normalizeCustomDomains(r.customBlockedDomains);
    const customDomains = customNormalized.length ? customNormalized : null;

    let autoModes: AutoModeRule[] | null = null;
    const amItems = Array.isArray(r.autoModes)
      ? r.autoModes
      : r.autoModes && typeof r.autoModes === 'object'
        ? Object.values(r.autoModes as Record<string, unknown>)
        : null;
    if (amItems) {
      const list: AutoModeRule[] = [];
      for (const rawItem of amItems) {
        if (!rawItem || typeof rawItem !== 'object') continue;
        const item = rawItem as Record<string, unknown>;
        const modeId = (str(item.modeId) || '').trim();
        if (!modeId) continue;
        const daysRaw = Array.isArray(item.days)
          ? item.days
          : item.days && typeof item.days === 'object'
            ? Object.values(item.days as Record<string, unknown>)
            : null;
        if (!daysRaw) continue;
        const days = daysRaw
          .filter((d): d is string => typeof d === 'string')
          .map((d) => d.trim().toLowerCase())
          .filter(Boolean);
        if (!days.length) continue;
        const st = num(item.startMinute);
        const en = num(item.endMinute);
        if (st == null || en == null || st < 0 || st > 1439 || en < 0 || en > 1439) continue;
        list.push({ modeId, days, startMinute: st, endMinute: en });
      }
      if (list.length) autoModes = list;
    }

    let siteRules: Record<string, SiteRule> | null = null;
    if (r.siteRules && typeof r.siteRules === 'object' && !Array.isArray(r.siteRules)) {
      const map: Record<string, SiteRule> = {};
      for (const rawItem of Object.values(r.siteRules as Record<string, unknown>)) {
        if (!rawItem || typeof rawItem !== 'object') continue;
        const item = rawItem as Record<string, unknown>;
        const domain = validateDomainOrPath(item.domain);
        if (!domain) continue;
        const blocked = bool(item.blocked) === true;
        const exactHost = bool(item.exactHost) !== false;
        let dailyLimitMinutes: number | null = null;
        if (item.dailyLimitMinutes != null) {
          const m = num(item.dailyLimitMinutes);
          if (m != null && m >= 1 && m <= POLICY.MAX_DAILY_LIMIT_MINUTES) dailyLimitMinutes = m;
        }
        let startMinute: number | null = null;
        let endMinute: number | null = null;
        const rs = num(item.startMinute);
        const re = num(item.endMinute);
        if (rs != null && re != null && rs >= 0 && rs <= 1439 && re >= 0 && re <= 1439) {
          startMinute = rs;
          endMinute = re;
        }
        map[domain] = { domain, blocked, exactHost, dailyLimitMinutes, startMinute, endMinute };
      }
      if (Object.keys(map).length) siteRules = map;
    }

    let strictFocus: StrictFocusSnapshot | null = null;
    if (r.strictFocus && typeof r.strictFocus === 'object' && !Array.isArray(r.strictFocus)) {
      const sf = r.strictFocus as Record<string, unknown>;
      const cr = bool(sf.challengeRequired);
      strictFocus = {
        enabled: bool(sf.enabled) === true,
        until: num(sf.until) ?? 0,
        challengeRequired: cr !== null ? cr : true,
      };
    }

    let guardFlags: GuardFlagsSnapshot | null = null;
    if (r.guardFlags && typeof r.guardFlags === 'object' && !Array.isArray(r.guardFlags)) {
      const gf = r.guardFlags as Record<string, unknown>;
      const rawPom = num(gf.pomodoroMinutes) ?? 0;
      guardFlags = {
        safeSearch: bool(gf.safeSearch) === true,
        blockPortableApps: bool(gf.blockPortableApps) === true,
        blockUsbExecution: bool(gf.blockUsbExecution) === true,
        strictBrowserGuard: bool(gf.strictBrowserGuard) === true,
        websiteAllowlistOnly: bool(gf.websiteAllowlistOnly) === true,
        blockOtherExtensions: bool(gf.blockOtherExtensions) === true,
        blockUnsupportedBrowsers: bool(gf.blockUnsupportedBrowsers) === true,
        pomodoroMinutes: rawPom >= 0 && rawPom <= 240 ? rawPom : 0,
      };
    }

    let bonus: BonusSnapshot | null = null;
    if (r.bonus && typeof r.bonus === 'object' && !Array.isArray(r.bonus)) {
      const b = r.bonus as Record<string, unknown>;
      const rawDev = num(b.deviceBonusMinutes) ?? 0;
      const deviceBonusMinutes = rawDev >= 0 && rawDev <= POLICY.MAX_DAILY_LIMIT_MINUTES ? rawDev : 0;
      let appBonusMinutes: Record<string, number> | null = null;
      if (b.appBonusMinutes && typeof b.appBonusMinutes === 'object' && !Array.isArray(b.appBonusMinutes)) {
        const aMap: Record<string, number> = {};
        for (const [k, v] of Object.entries(b.appBonusMinutes as Record<string, unknown>)) {
          const mins = num(v);
          if (mins == null || mins < 0 || mins > POLICY.MAX_DAILY_LIMIT_MINUTES) continue;
          const pkg = packageKeyDecode(k) || k;
          aMap[pkg] = mins;
        }
        if (Object.keys(aMap).length) appBonusMinutes = aMap;
      }
      bonus = { deviceBonusMinutes, appBonusMinutes, dayKey: str(b.dayKey) };
    }

    return {
      status: 'valid',
      snapshot: {
        revisionId,
        updatedAt: num(r.updatedAt),
        updatedBy: str(r.updatedBy),
        apps,
        modes,
        activeMode,
        safeMode,
        pin,
        schedule,
        budget,
        contentFilter,
        allowlist,
        exemptAdmins,
        disableTaskManager,
        customDomains,
        autoModes,
        siteRules,
        strictFocus,
        guardFlags,
        bonus,
      },
      error: null,
    };
  } catch (e) {
    return { status: 'invalid', snapshot: null, error: (e as Error).message };
  }
}

export function effectiveApps(snapshot: Pick<ControlSnapshot, 'activeMode' | 'modes' | 'apps'>): Record<string, AppRule> {
  let base: Record<string, AppRule> = {};
  if (snapshot.activeMode && snapshot.modes[snapshot.activeMode.modeId]) {
    base = { ...snapshot.modes[snapshot.activeMode.modeId].apps };
  } else {
    base = { ...snapshot.apps };
  }
  for (const p of DEFAULT_LOCKED_KEYS) {
    if (!(p in base)) {
      base[p] = {
        packageName: p,
        manualBlocked: true,
        dailyLimitMinutes: null,
        sessionLimitMinutes: null,
        updatedAt: null,
      };
    }
  }
  return base;
}

// ------------------------------------------------------------------ Sync status & Freshness
export type Freshness = 'live' | 'delayed' | 'offline';
export type SyncStatusCode =
  | 'SENDING'
  | 'WAITING'
  | 'APPLIED'
  | 'DELAYED'
  | 'OFFLINE_PENDING'
  | 'FAILED'
  | 'TV_UPDATE_REQUIRED'
  | 'IDLE';

export const SYNC_STATUS_TEXT: Record<SyncStatusCode, string> = {
  SENDING: 'Offline — changes queued',
  WAITING: 'Waiting for laptop',
  APPLIED: 'Applied',
  DELAYED: 'Laptop connection delayed',
  OFFLINE_PENDING: 'Laptop offline — change pending',
  FAILED: 'Laptop rejected latest change',
  TV_UPDATE_REQUIRED: 'Laptop update required',
  IDLE: 'Synchronized',
};

export function freshness(lastSeen: number | null | undefined, now: number): Freshness {
  if (!lastSeen) return 'offline';
  const age = Math.max(0, now - lastSeen);
  if (age > 90_000) return 'offline';
  if (age > 45_000) return 'delayed';
  return 'live';
}

export function deriveSyncStatus(
  clientConnected: boolean,
  availability: ControlAvailability,
  protocolVersion: number,
  desired: SyncDesired | null | undefined,
  applied: SyncApplied | null | undefined,
  fresh: Freshness
): SyncStatusCode {
  if (availability === 'invalid') return 'FAILED';
  if (!clientConnected) return 'SENDING';
  if (availability === 'valid' && protocolVersion < POLICY.SYNC_PROTOCOL_VERSION) return 'TV_UPDATE_REQUIRED';
  const desiredId = desired && str(desired.revisionId);
  const appliedId = applied && str(applied.revisionId);
  if (desiredId && appliedId === desiredId && applied?.status === POLICY.SYNC_STATUS_FAILED) return 'FAILED';
  if (desiredId && appliedId !== desiredId && fresh === 'offline') return 'OFFLINE_PENDING';
  if (desiredId && appliedId !== desiredId && fresh === 'delayed') return 'DELAYED';
  if (desiredId && appliedId !== desiredId) return 'WAITING';
  if (desiredId && appliedId === desiredId) return 'APPLIED';
  if (fresh === 'delayed') return 'DELAYED';
  return 'IDLE';
}

// ------------------------------------------------------------------ Node parsers
export function parseInventory(appsNode: Record<string, unknown> | null | undefined): InventoryApp[] {
  const list: InventoryApp[] = [];
  if (!appsNode || typeof appsNode !== 'object') return list;
  for (const [key, val] of Object.entries(appsNode)) {
    if (!val || typeof val !== 'object') continue;
    const v = val as Record<string, unknown>;
    const pkg = str(v.packageName) || packageKeyDecode(key) || key;
    list.push({
      key,
      packageName: pkg,
      label: str(v.label) || labelFor(pkg),
      blockable: v.blockable === undefined ? null : Boolean(v.blockable),
      protectedReason: str(v.protectedReason),
    });
  }
  return list;
}

/**
 * Parses `devices/{id}/state/apps` using canonical RTDB field names:
 * `usageMsToday` and `usageMinutesToday` (with fallback to legacy `usageMs`/`minutes`).
 */
export function parseAppsState(
  stateApps: Record<string, unknown> | null | undefined,
  labelByPkg?: Record<string, string>
): AppUsageState[] {
  const list: AppUsageState[] = [];
  if (!stateApps || typeof stateApps !== 'object') return list;
  for (const [key, val] of Object.entries(stateApps)) {
    if (!val || typeof val !== 'object') continue;
    const v = val as Record<string, unknown>;
    let ms = num(v.usageMsToday);
    if (ms == null) ms = num(v.usageMs);
    if (ms == null) {
      const mins = num(v.usageMinutesToday) ?? num(v.minutes) ?? 0;
      ms = mins * 60_000;
    }
    const pkg = str(v.packageName) || packageKeyDecode(key) || key;
    list.push({
      key,
      packageName: pkg,
      label: (labelByPkg && labelByPkg[pkg]) || labelFor(pkg),
      minutes: Math.floor(ms / 60_000),
      ms,
      lockBlocked: v.lockBlocked === true,
      lockReason: str(v.lockReason),
      controlRevisionId: str(v.controlRevisionId),
    });
  }
  return list;
}

export function buildAppsList(
  snapshot: ControlSnapshot | null,
  inventory: InventoryApp[]
): MergedAppRow[] {
  const merged: Record<string, MergedAppRow> = {};
  for (const inv of inventory) {
    merged[inv.key] = {
      key: inv.key,
      packageName: inv.packageName,
      label: inv.label,
      blockable: inv.blockable,
      protectedReason: inv.protectedReason,
      blocked: false,
      dailyLimitMinutes: null,
      sessionLimitMinutes: null,
    };
  }
  if (snapshot) {
    for (const [pkg, rule] of Object.entries(effectiveApps(snapshot))) {
      const key = packageKeyEncode(pkg);
      const existing = merged[key];
      merged[key] = {
        key,
        packageName: pkg,
        label: existing?.label || labelFor(pkg),
        blockable: existing ? existing.blockable : null,
        protectedReason: existing ? existing.protectedReason : null,
        blocked: !!rule.manualBlocked,
        dailyLimitMinutes: rule.dailyLimitMinutes,
        sessionLimitMinutes: rule.sessionLimitMinutes,
      };
    }
  }
  return Object.values(merged).sort((a, b) =>
    a.label.localeCompare(b.label, undefined, { sensitivity: 'base' })
  );
}

export function buildModesList(
  snapshot: Pick<ControlSnapshot, 'activeMode' | 'modes'> | null
): { modes: ModeRow[]; activeId: string | null; activeName: string | null } {
  const out: ModeRow[] = [];
  const activeId = snapshot?.activeMode?.modeId ?? null;
  for (const [modeId, m] of Object.entries(snapshot?.modes ?? {})) {
    const apps = Object.entries(m.apps || {}).map(([pkg, rule]) => ({
      key: packageKeyEncode(pkg),
      packageName: pkg,
      label: labelFor(pkg),
      blocked: !!rule.manualBlocked,
      dailyLimitMinutes: rule.dailyLimitMinutes,
      sessionLimitMinutes: rule.sessionLimitMinutes,
    }));
    out.push({
      modeId,
      name: m.name,
      createdAt: m.createdAt,
      updatedAt: m.updatedAt,
      appCount: apps.length,
      apps,
    });
  }
  const activeName = activeId && snapshot?.modes[activeId] ? snapshot.modes[activeId].name : null;
  return { modes: out, activeId, activeName };
}

export function parseHistory(raw: Record<string, unknown> | null | undefined): ActivityHistoryItem[] {
  const out: ActivityHistoryItem[] = [];
  if (!raw || typeof raw !== 'object') return out;
  for (const [id, val] of Object.entries(raw)) {
    if (!val || typeof val !== 'object') continue;
    const h = val as Record<string, unknown>;
    out.push({
      id,
      type: str(h.type) || 'app',
      appKey: str(h.appKey),
      appLabel: str(h.appLabel),
      title: str(h.title),
      url: str(h.url),
      startedAt: num(h.startedAt) || 0,
      endedAt: num(h.endedAt) || 0,
    });
  }
  return out.sort((a, b) => b.startedAt - a.startedAt);
}

export function parsePendingUnlocks(
  unlocks: Record<string, unknown> | null | undefined,
  labelByPkg: Record<string, string>,
  now: number
): UnlockRequestItem[] {
  const out: UnlockRequestItem[] = [];
  if (!unlocks || typeof unlocks !== 'object') return out;
  for (const [requestId, val] of Object.entries(unlocks)) {
    if (!val || typeof val !== 'object') continue;
    const r = val as Record<string, unknown>;
    if (r.status !== POLICY.UNLOCK_PENDING) continue;
    const expiresAt = num(r.expiresAt);
    if (expiresAt != null && expiresAt <= now) continue;
    const pkg = str(r.packageName) || '';
    out.push({
      requestId,
      packageName: pkg,
      label: (labelByPkg && labelByPkg[pkg]) || labelFor(pkg),
      reason: str(r.reason),
      note: str(r.note),
      createdAt: num(r.createdAt),
      expiresAt,
    });
  }
  return out.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 50);
}

export function parseTamperEvents(tamper: Record<string, unknown> | null | undefined): TamperEventItem[] {
  const out: TamperEventItem[] = [];
  if (!tamper || typeof tamper !== 'object') return out;
  for (const [id, val] of Object.entries(tamper)) {
    if (!val || typeof val !== 'object') continue;
    const e = val as Record<string, unknown>;
    out.push({
      id,
      type: str(e.type) || 'event',
      message: str(e.message),
      createdAt: num(e.createdAt),
    });
  }
  return out.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 50);
}

export function parseCoOwners(raw: Record<string, unknown> | null | undefined): string[] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return [];
  return Object.entries(raw)
    .filter(([k, v]) => v === true && Boolean(k))
    .map(([k]) => k)
    .sort();
}

export function parseDiagnosticsLogs(raw: Record<string, unknown> | null | undefined): DiagnosticsLogs | null {
  if (!raw || typeof raw !== 'object' || typeof raw.logs !== 'string') return null;
  return { logs: raw.logs, updatedAt: num(raw.updatedAt) };
}

export function parseHardening(raw: Record<string, unknown> | null | undefined): HardeningReport | null {
  if (!raw || typeof raw !== 'object') return null;
  let vpnAdapters: string[] = [];
  if (Array.isArray(raw.vpnAdapters)) vpnAdapters = raw.vpnAdapters.map(String);
  else if (raw.vpnAdapters && typeof raw.vpnAdapters === 'object') {
    vpnAdapters = Object.values(raw.vpnAdapters as Record<string, unknown>).map(String);
  } else if (typeof raw.vpnAdapters === 'string' && raw.vpnAdapters.trim()) {
    vpnAdapters = [raw.vpnAdapters.trim()];
  } else if (typeof raw.vpnAdapters === 'number' && raw.vpnAdapters > 0) {
    vpnAdapters = [`${raw.vpnAdapters} detected`];
  }
  return {
    bitlocker: bool(raw.bitlocker),
    secureBoot: bool(raw.secureBoot),
    uacEnabled: bool(raw.uacEnabled),
    standardAccount: bool(raw.standardAccount),
    vpnAdapters,
    score: num(raw.score),
    updatedAt: num(raw.updatedAt),
  };
}

export function parseSnapshotDiag(raw: Record<string, unknown> | null | undefined): SnapshotDiag | null {
  if (!raw || typeof raw !== 'object') return null;
  const hasPlain = typeof raw.imageBase64 === 'string' && raw.imageBase64.length > 0;
  const hasEnc = typeof raw.enc === 'string' && raw.enc.length > 0;
  if (!hasPlain && !hasEnc) return null;
  return {
    imageBase64: hasPlain ? (raw.imageBase64 as string) : undefined,
    enc: hasEnc ? (raw.enc as string) : undefined,
    iv: typeof raw.iv === 'string' ? raw.iv : undefined,
    epk: typeof raw.epk === 'string' ? raw.epk : undefined,
    kid: typeof raw.kid === 'string' ? raw.kid : undefined,
    alg: typeof raw.alg === 'string' ? raw.alg : undefined,
    v: num(raw.v) ?? undefined,
    capturedAt: num(raw.capturedAt),
    expiresAt: num(raw.expiresAt),
  };
}

export function parseDnsQueries(raw: Record<string, unknown> | null | undefined): DnsQueryItem[] {
  if (!raw || typeof raw !== 'object') return [];
  const out: DnsQueryItem[] = [];
  for (const [id, val] of Object.entries(raw)) {
    if (!val || typeof val !== 'object') continue;
    const v = val as Record<string, unknown>;
    out.push({
      id,
      domain: str(v.domain) || '',
      blocked: bool(v.blocked) === true,
      timestamp: num(v.timestamp) || 0,
      reason: str(v.reason) || '',
    });
  }
  return out.sort((a, b) => b.timestamp - a.timestamp);
}

export function parsePairPayload(raw: string): { deviceId: string; secret: string } | null {
  const s = raw.trim();
  if (!s) return null;
  const qIdx = s.indexOf('?');
  if (qIdx < 0) return null;
  const params = new URLSearchParams(s.slice(qIdx + 1));
  const deviceId = params.get('deviceId');
  const secret = params.get('secret');
  if (!deviceId || !secret) return null;
  return { deviceId, secret };
}

// ------------------------------------------------------------------ Time & formatting
export function minuteToHHMM(m: number): string {
  const n = Math.max(0, Math.min(1439, Number(m) || 0));
  return `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
}

export function hhmmToMinute(s: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(s.trim());
  if (!match) return null;
  const h = parseInt(match[1], 10);
  const min = parseInt(match[2], 10);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

export function weekStartMs(now: number): number {
  const d = new Date(now);
  const day = (d.getDay() + 6) % 7; // Monday = 0
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate() - day).getTime();
  return start > now ? start - 7 * 86_400_000 : start;
}

export function localDayKey(now: number): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function fmtMs(ms: number | null | undefined): string {
  if (!ms || ms < 1000) return '0s';
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const parts: string[] = [];
  if (h) parts.push(`${h}h`);
  if (m) parts.push(`${m}m`);
  if (s) parts.push(`${s}s`);
  return parts.join(' ') || '0s';
}

export function fmtAge(ts: number | null | undefined, now: number): string {
  if (!ts) return '';
  const d = Math.max(0, now - ts);
  if (d < 60_000) return 'just now';
  const m = Math.floor(d / 60_000);
  if (m < 60) return `${m} min ago`;
  return `${Math.floor(m / 60)}h ${m % 60}m ago`;
}

export function fmtRemaining(until: number, now: number): string {
  const d = until - now;
  if (d <= 0) return 'expiring…';
  return `${fmtMs(d)} left`;
}
