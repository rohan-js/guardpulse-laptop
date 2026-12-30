import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as fbSignOut,
  type User,
} from 'firebase/auth';
import {
  ref,
  onValue,
  query,
  orderByChild,
  limitToLast,
  type Unsubscribe,
} from 'firebase/database';
import { auth, db, UPDATE_MANIFEST_URL } from './firebase';
import { generateSnapshotKeyPair } from './e2ee';
import { uploadE2eePublicKey } from './writer';
import {
  base64UrlToBytes,
  buildAppsList,
  buildModesList,
  bytesToBase64Url,
  deriveSyncStatus,
  freshness,
  isNewerVersion,
  normalizeCustomDomains,
  num,
  parseAppsState,
  parseBrowserProtection,
  parseControl,
  parseCoOwners,
  parseDiagnosticsLogs,
  parseDnsQueries,
  parseHardening,
  parseHistory,
  parseInventory,
  parsePendingUnlocks,
  parseSnapshotDiag,
  parseTamperEvents,
  str,
  type ActivityCurrent,
  type ActivityHistoryItem,
  type AppUsageState,
  type BrowserProtectionEntry,
  type BrowserState,
  type ControlAvailability,
  type ControlSnapshot,
  type DeviceMeta,
  type DeviceSummary,
  type DiagnosticsLogs,
  type DnsQueryItem,
  type Freshness,
  type HardeningReport,
  type InventoryApp,
  type MergedAppRow,
  type MessageItem,
  type ModeRow,
  type SecurityRuntime,
  type SnapshotDiag,
  type SyncApplied,
  type SyncDesired,
  type SyncRuntime,
  type SyncStatusCode,
  type TamperEventItem,
  type UnlockRequestItem,
} from './protocol';

export interface ToastItem {
  id: number;
  message: string;
  tone: 'info' | 'ok' | 'err';
}

export interface ModalConfig {
  title: string;
  body?: string;
  okLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  hideCancel?: boolean;
  input?: boolean;
  inputLabel?: string;
  initialValue?: string;
  validate?: (val: string) => string | null;
  resolve: (value: string | boolean | null) => void;
}

class GuardPulseStore {
  // Auth
  authReady = $state(false);
  user = $state<User | null>(null);
  connected = $state(true);
  serverOffsetMs = $state(0);
  nowMs = $state(Date.now());

  // Navigation
  activeDeviceId = $state<string | null>(null);

  // Device list
  devices = $state<DeviceSummary[]>([]);
  devicesLoading = $state(false);

  // Active device raw slices (populated via real-time onValue listeners)
  meta = $state<DeviceMeta | null>(null);
  rawControl = $state<unknown>(null);
  syncDesired = $state<SyncDesired | null>(null);
  syncApplied = $state<SyncApplied | null>(null);
  syncRuntime = $state<SyncRuntime | null>(null);
  security = $state<SecurityRuntime | null>(null);
  rawInventory = $state<Record<string, unknown> | null>(null);
  rawStateApps = $state<Record<string, unknown> | null>(null);
  browser = $state<BrowserState | null>(null);
  rawUnlocks = $state<Record<string, unknown> | null>(null);
  rawTamper = $state<Record<string, unknown> | null>(null);
  rawCustomSites = $state<unknown>(null);
  rawCoOwners = $state<Record<string, unknown> | null>(null);
  rawDiagLogs = $state<Record<string, unknown> | null>(null);
  rawDiagHardening = $state<Record<string, unknown> | null>(null);
  rawDiagSnapshot = $state<Record<string, unknown> | null>(null);
  rawDiagDns = $state<Record<string, unknown> | null>(null);
  activity = $state<ActivityCurrent | null>(null);
  rawHistory = $state<Record<string, unknown> | null>(null);
  rawMessages = $state<Record<string, unknown> | null>(null);
  e2eePrivateKey = $state<CryptoKey | null>(null);
  e2eeKeyId = $state<string | null>(null);

  // Local UI state
  latestLaptopVersion = $state<string | null>(null);
  pendingRevision = $state<string | null>(null);
  lastError = $state<string | null>(null);
  busyAction = $state<string | null>(null);
  toasts = $state<ToastItem[]>([]);
  modal = $state<ModalConfig | null>(null);
  recentMessages = $state<string[]>([]);

  private unsubs: Unsubscribe[] = [];
  private deviceUnsubs: Unsubscribe[] = [];
  private toastSeq = 0;
  private pendingTimer: ReturnType<typeof setTimeout> | null = null;
  private clockTimer: ReturnType<typeof setInterval> | null = null;
  private started = false;

  // Derived values
  serverNow = $derived(this.nowMs + this.serverOffsetMs);

  activeSummary = $derived<DeviceSummary | null>(
    this.activeDeviceId
      ? this.devices.find((d) => d.deviceId === this.activeDeviceId) ?? null
      : null
  );

  parsedControl = $derived(parseControl(this.rawControl));
  availability = $derived<ControlAvailability>(this.parsedControl.status);
  snapshot = $derived<ControlSnapshot | null>(this.parsedControl.snapshot);

  inventory = $derived<InventoryApp[]>(parseInventory(this.rawInventory));

  labelByPkg = $derived.by(() => {
    const map: Record<string, string> = {};
    for (const inv of this.inventory) map[inv.packageName] = inv.label;
    return map;
  });

  usage = $derived<AppUsageState[]>(parseAppsState(this.rawStateApps, this.labelByPkg));

  apps = $derived<MergedAppRow[]>(buildAppsList(this.snapshot, this.inventory));

  modesInfo = $derived<{ modes: ModeRow[]; activeId: string | null; activeName: string | null }>(
    buildModesList(this.snapshot)
  );

  customSites = $derived<string[]>(normalizeCustomDomains(this.rawCustomSites));
  customDomains = $derived<string[]>(this.snapshot?.customDomains ?? []);

  pendingUnlocks = $derived<UnlockRequestItem[]>(
    parsePendingUnlocks(this.rawUnlocks, this.labelByPkg, this.serverNow)
  );

  browserProtection = $derived<BrowserProtectionEntry[]>(
    parseBrowserProtection(this.security?.browserProtection)
  );

  tamperEvents = $derived<TamperEventItem[]>(parseTamperEvents(this.rawTamper));
  coOwners = $derived<string[]>(parseCoOwners(this.rawCoOwners));
  diagnosticsLogs = $derived<DiagnosticsLogs | null>(parseDiagnosticsLogs(this.rawDiagLogs));
  diagnosticsHardening = $derived<HardeningReport | null>(parseHardening(this.rawDiagHardening));
  diagnosticsSnapshot = $derived<SnapshotDiag | null>(parseSnapshotDiag(this.rawDiagSnapshot));
  diagnosticsDnsQueries = $derived<DnsQueryItem[]>(parseDnsQueries(this.rawDiagDns));
  history = $derived<ActivityHistoryItem[]>(parseHistory(this.rawHistory));
  liveMessages = $derived.by<MessageItem[]>(() => {
    if (!this.rawMessages || typeof this.rawMessages !== 'object') return [];
    return Object.entries(this.rawMessages)
      .map(([key, v]) => {
        const m = (v as Record<string, unknown>) || {};
        return {
          messageId: str(m.messageId) || key,
          text: str(m.text) || '',
          createdAt: num(m.createdAt) || 0,
          sentBy: str(m.sentBy) || '',
        };
      })
      .filter((m) => m.text.length > 0)
      .sort((a, b) => b.createdAt - a.createdAt);
  });

  protocolVersion = $derived(num(this.syncRuntime?.protocolVersion) || 0);
  syncFreshness = $derived<Freshness>(freshness(this.activeSummary?.lastSeen, this.serverNow));

  syncState = $derived<SyncStatusCode>(
    deriveSyncStatus(
      this.connected,
      this.availability,
      this.protocolVersion,
      this.syncDesired,
      this.syncApplied,
      this.syncFreshness
    )
  );

  appVersion = $derived<string | null>(str(this.meta?.appVersion));
  updateAvailable = $derived(isNewerVersion(this.latestLaptopVersion, this.appVersion));

  pendingStatus = $derived.by((): 'idle' | 'waiting' | 'delayed' => {
    if (!this.pendingRevision || !this.activeDeviceId) return 'idle';
    if (this.pendingRevision === '__timeout__') return 'delayed';
    if (
      this.syncApplied?.status === 'applied' &&
      this.syncApplied?.revisionId === this.pendingRevision
    ) {
      return 'idle';
    }
    return 'waiting';
  });

  start(): void {
    if (this.started) return;
    this.started = true;

    this.clockTimer = setInterval(() => {
      this.nowMs = Date.now();
    }, 5000);

    // Realtime connection state
    this.unsubs.push(
      onValue(ref(db, '.info/connected'), (snap) => {
        this.connected = snap.val() === true;
      })
    );

    // Realtime server time offset
    this.unsubs.push(
      onValue(ref(db, '.info/serverTimeOffset'), (snap) => {
        const val = num(snap.val());
        this.serverOffsetMs = val ?? 0;
      })
    );

    // Auth listener
    this.unsubs.push(
      onAuthStateChanged(auth, (u) => {
        this.user = u;
        this.authReady = true;
        if (u) {
          this.subscribeDevices(u.uid);
          void this.fetchLatestLaptopVersion();
        } else {
          this.unsubscribeDevices();
          this.selectDevice(null);
          this.devices = [];
        }
      })
    );
  }

  destroy(): void {
    this.unsubs.forEach((u) => u());
    this.unsubs = [];
    this.unsubscribeDevices();
    this.unsubscribeActiveDevice();
    if (this.clockTimer) {
      clearInterval(this.clockTimer);
      this.clockTimer = null;
    }
    if (this.pendingTimer) {
      clearTimeout(this.pendingTimer);
      this.pendingTimer = null;
    }
    this.started = false;
  }

  private devicesUnsub: Unsubscribe | null = null;

  private subscribeDevices(uid: string): void {
    this.unsubscribeDevices();
    this.devicesLoading = true;
    this.devicesUnsub = onValue(
      ref(db, `users/${uid}/devices`),
      (snap) => {
        const obj = (snap.val() as Record<string, Record<string, unknown>> | null) ?? {};
        const pendingMarks = this.loadUnpairMarks();
        const list: DeviceSummary[] = Object.entries(obj)
          .map(([deviceId, v]) => ({
            deviceId,
            label: (v && str(v.label)) || deviceId,
            online: !!(v && v.online === true),
            lastSeen: v ? num(v.lastSeen) || 0 : 0,
            platform: v ? str(v.platform) : null,
            enforcementMode: v ? str(v.enforcementMode) : null,
            protectionHealthy:
              v && v.protectionHealthy !== undefined ? Boolean(v.protectionHealthy) : undefined,
            stoppedBy: v ? str(v.stoppedBy) : null,
            waitingForLaptop: pendingMarks.has(deviceId),
          }))
          .sort((a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }));
        this.devices = list;
        this.devicesLoading = false;
      },
      (err) => {
        this.devicesLoading = false;
        this.toast(`Device list error: ${err.message}`, 'err');
      }
    );
  }

  private unsubscribeDevices(): void {
    if (this.devicesUnsub) {
      this.devicesUnsub();
      this.devicesUnsub = null;
    }
  }

  private unsubscribeActiveDevice(): void {
    this.deviceUnsubs.forEach((u) => u());
    this.deviceUnsubs = [];
  }

  private resetActiveDeviceSlices(): void {
    this.meta = null;
    this.rawControl = null;
    this.syncDesired = null;
    this.syncApplied = null;
    this.syncRuntime = null;
    this.security = null;
    this.rawInventory = null;
    this.rawStateApps = null;
    this.browser = null;
    this.rawUnlocks = null;
    this.rawTamper = null;
    this.rawCustomSites = null;
    this.rawCoOwners = null;
    this.rawDiagLogs = null;
    this.rawDiagHardening = null;
    this.rawDiagSnapshot = null;
    this.rawDiagDns = null;
    this.activity = null;
    this.rawHistory = null;
    this.rawMessages = null;
    this.e2eePrivateKey = null;
    this.e2eeKeyId = null;
    this.pendingRevision = null;
  }

  selectDevice(deviceId: string | null): void {
    this.unsubscribeActiveDevice();
    this.resetActiveDeviceSlices();
    this.activeDeviceId = deviceId;
    if (!deviceId) {
      this.recentMessages = [];
      return;
    }

    this.recentMessages = this.loadRecentMessages(deviceId);
    const sub = (path: string, setter: (val: unknown) => void) => {
      this.deviceUnsubs.push(
        onValue(
          ref(db, path),
          (snap) => setter(snap.exists() ? snap.val() : null),
          (err) => {
            // Permission errors on optional nodes shouldn't spam the user
            console.warn('[RTDB]', path, err.message);
          }
        )
      );
    };

    sub(`devices/${deviceId}/meta`, (v) => (this.meta = (v as DeviceMeta) ?? null));
    sub(`devices/${deviceId}/control/v2`, (v) => (this.rawControl = v));
    sub(`devices/${deviceId}/sync/desired`, (v) => (this.syncDesired = (v as SyncDesired) ?? null));
    sub(`devices/${deviceId}/sync/applied`, (v) => {
      this.syncApplied = (v as SyncApplied) ?? null;
      if (
        this.pendingRevision &&
        this.pendingRevision !== '__timeout__' &&
        this.syncApplied?.revisionId === this.pendingRevision &&
        this.syncApplied?.status === 'applied'
      ) {
        this.pendingRevision = null;
        if (this.pendingTimer) {
          clearTimeout(this.pendingTimer);
          this.pendingTimer = null;
        }
      }
    });
    sub(`devices/${deviceId}/sync/runtime`, (v) => (this.syncRuntime = (v as SyncRuntime) ?? null));
    sub(`devices/${deviceId}/security/runtime`, (v) => (this.security = (v as SecurityRuntime) ?? null));
    sub(`devices/${deviceId}/apps`, (v) => (this.rawInventory = (v as Record<string, unknown>) ?? null));
    sub(`devices/${deviceId}/state/apps`, (v) => (this.rawStateApps = (v as Record<string, unknown>) ?? null));
    sub(`devices/${deviceId}/state/browser`, (v) => (this.browser = (v as BrowserState) ?? null));
    sub(`devices/${deviceId}/unlockRequests`, (v) => (this.rawUnlocks = (v as Record<string, unknown>) ?? null));
    sub(`devices/${deviceId}/tamperEvents`, (v) => (this.rawTamper = (v as Record<string, unknown>) ?? null));
    sub(`devices/${deviceId}/customSites`, (v) => (this.rawCustomSites = v));
    sub(`devices/${deviceId}/coOwners`, (v) => (this.rawCoOwners = (v as Record<string, unknown>) ?? null));
    sub(`devices/${deviceId}/diagnostics/logs`, (v) => (this.rawDiagLogs = (v as Record<string, unknown>) ?? null));
    sub(`devices/${deviceId}/diagnostics/hardening`, (v) => (this.rawDiagHardening = (v as Record<string, unknown>) ?? null));
    sub(`devices/${deviceId}/diagnostics/snapshot`, (v) => (this.rawDiagSnapshot = (v as Record<string, unknown>) ?? null));
    sub(`devices/${deviceId}/activity/current`, (v) => (this.activity = (v as ActivityCurrent) ?? null));

    // Bounded queries for high-volume logs/history
    this.deviceUnsubs.push(
      onValue(
        query(ref(db, `devices/${deviceId}/activity/history`), orderByChild('startedAt'), limitToLast(500)),
        (snap) => (this.rawHistory = snap.exists() ? (snap.val() as Record<string, unknown>) : null),
        (err) => console.warn('[RTDB] history', err.message)
      )
    );
    this.deviceUnsubs.push(
      onValue(
        query(ref(db, `devices/${deviceId}/diagnostics/dnsQueries`), orderByChild('timestamp'), limitToLast(50)),
        (snap) => (this.rawDiagDns = snap.exists() ? (snap.val() as Record<string, unknown>) : null),
        (err) => console.warn('[RTDB] dnsQueries', err.message)
      )
    );
    this.deviceUnsubs.push(
      onValue(
        query(ref(db, `devices/${deviceId}/messages`), orderByChild('createdAt'), limitToLast(50)),
        (snap) => (this.rawMessages = snap.exists() ? (snap.val() as Record<string, unknown>) : null),
        (err) => console.warn('[RTDB] messages', err.message)
      )
    );

    void this.ensureE2eeKey(deviceId);
  }

  async ensureE2eeKey(deviceId: string): Promise<void> {
    const uid = this.user?.uid;
    if (!uid || typeof crypto === 'undefined' || !crypto.subtle) return;
    if (this.e2eePrivateKey && this.e2eeKeyId) return;
    const storageKey = `gp.e2ee.${uid}`;
    try {
      let privKey: CryptoKey | null = null;
      let pubB64 = '';
      let keyId = '';
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as { keyId?: string; pub?: string; pkcs8?: string };
        if (parsed.keyId && parsed.pub && parsed.pkcs8) {
          privKey = await crypto.subtle.importKey(
            'pkcs8',
            new Uint8Array(base64UrlToBytes(parsed.pkcs8)),
            { name: 'X25519' },
            false,
            ['deriveBits']
          );
          pubB64 = parsed.pub;
          keyId = parsed.keyId;
        }
      }
      if (!privKey) {
        const generated = await generateSnapshotKeyPair();
        const pkcs8 = new Uint8Array(await crypto.subtle.exportKey('pkcs8', generated.keyPair.privateKey));
        keyId = `web-${uid.slice(0, 8)}`;
        pubB64 = generated.publicKeyBase64;
        privKey = generated.keyPair.privateKey;
        localStorage.setItem(
          storageKey,
          JSON.stringify({ keyId, pub: pubB64, pkcs8: bytesToBase64Url(pkcs8) })
        );
      }
      this.e2eePrivateKey = privKey;
      this.e2eeKeyId = keyId;
      await uploadE2eePublicKey(deviceId, uid, keyId, pubB64);
    } catch (e) {
      console.warn('[E2EE] X25519 key setup skipped:', (e as Error)?.message || e);
    }
  }

  async fetchLatestLaptopVersion(): Promise<void> {
    try {
      const res = await fetch(UPDATE_MANIFEST_URL, { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as { version?: unknown };
      if (typeof data.version === 'string' && data.version.trim()) {
        this.latestLaptopVersion = data.version.trim();
      }
    } catch {
      // Non-fatal: manifest may be offline or blocked by CORS
    }
  }

  // Auth helpers
  async signIn(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  }

  async signUp(email: string, password: string): Promise<void> {
    await createUserWithEmailAndPassword(auth, email.trim(), password);
  }

  async signOut(): Promise<void> {
    await fbSignOut(auth);
  }

  // Pending write tracking
  noteWritten(revisionId: string | undefined): void {
    if (!revisionId || !this.activeDeviceId) return;
    this.pendingRevision = revisionId;
    if (this.pendingTimer) clearTimeout(this.pendingTimer);
    this.pendingTimer = setTimeout(() => {
      if (this.pendingRevision) this.pendingRevision = '__timeout__';
    }, 30_000);
  }

  // Busy wrapper
  async runBusy<T>(name: string, fn: () => Promise<T>): Promise<T | undefined> {
    if (this.busyAction) {
      this.toast(`Please wait — "${this.busyAction}" is still running.`, 'err');
      return undefined;
    }
    this.busyAction = name;
    this.lastError = null;
    try {
      return await fn();
    } catch (e) {
      const msg = (e as Error)?.message || String(e);
      this.lastError = `[${name}] ${msg}`;
      this.toast(msg.slice(0, 160), 'err');
      return undefined;
    } finally {
      this.busyAction = null;
    }
  }

  // Toast helper
  toast(message: string, tone: 'info' | 'ok' | 'err' = 'info'): void {
    const id = ++this.toastSeq;
    this.toasts = [...this.toasts, { id, message, tone }];
    setTimeout(() => {
      this.toasts = this.toasts.filter((t) => t.id !== id);
    }, 3400);
  }

  // Modal helpers
  askConfirm(title: string, body: string, okLabel = 'Confirm', danger = false): Promise<boolean> {
    return new Promise((resolve) => {
      this.modal = {
        title,
        body,
        okLabel,
        danger,
        resolve: (v) => {
          this.modal = null;
          resolve(v === true);
        },
      };
    });
  }

  askText(
    title: string,
    inputLabel: string,
    initialValue = '',
    validate?: (v: string) => string | null,
    okLabel = 'Save'
  ): Promise<string | null> {
    return new Promise((resolve) => {
      this.modal = {
        title,
        input: true,
        inputLabel,
        initialValue,
        okLabel,
        validate,
        resolve: (v) => {
          this.modal = null;
          resolve(typeof v === 'string' ? v : null);
        },
      };
    });
  }

  showHtmlInfo(title: string, body: string): void {
    this.modal = {
      title,
      body,
      okLabel: 'Close',
      hideCancel: true,
      resolve: () => {
        this.modal = null;
      },
    };
  }

  // LocalStorage helpers
  private loadUnpairMarks(): Set<string> {
    try {
      const raw = JSON.parse(localStorage.getItem('gp.unpair_pending') || '[]') as Array<{
        deviceId: string;
        at: number;
      }>;
      const fresh = raw.filter((m) => Date.now() - m.at <= 7 * 86_400_000);
      return new Set(fresh.map((m) => m.deviceId));
    } catch {
      return new Set();
    }
  }

  markUnpairPending(deviceId: string, label: string): void {
    try {
      const raw = JSON.parse(localStorage.getItem('gp.unpair_pending') || '[]') as Array<{
        deviceId: string;
        label: string;
        at: number;
      }>;
      raw.push({ deviceId, label, at: Date.now() });
      localStorage.setItem('gp.unpair_pending', JSON.stringify(raw.slice(-20)));
    } catch {
      // ignore storage errors
    }
  }

  private loadRecentMessages(deviceId: string): string[] {
    try {
      const list = JSON.parse(localStorage.getItem(`gp.msg.${deviceId}`) || '[]');
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  rememberMessage(deviceId: string, text: string): void {
    const next = [text, ...this.loadRecentMessages(deviceId).filter((m) => m !== text)].slice(0, 5);
    this.recentMessages = next;
    try {
      localStorage.setItem(`gp.msg.${deviceId}`, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }
}

export const gp = new GuardPulseStore();
