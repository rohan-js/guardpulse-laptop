import {
  ref,
  get,
  set,
  update,
  remove,
  serverTimestamp,
} from 'firebase/database';
import { db } from './firebase';
import {
  POLICY,
  commandTtl,
  generateId,
  num,
  parseControl,
  str,
  type CommandType,
  type ControlSnapshot,
  type SyncKind,
} from './protocol';
import { derivePinHash } from './pin';

function clone<T>(v: T): T {
  return v === undefined ? v : JSON.parse(JSON.stringify(v));
}

export function mergeInto(target: Record<string, unknown>, patch: Record<string, unknown>): void {
  for (const [k, v] of Object.entries(patch || {})) {
    if (v === null) {
      delete target[k];
      continue;
    }
    if (
      v &&
      typeof v === 'object' &&
      !Array.isArray(v) &&
      target[k] &&
      typeof target[k] === 'object' &&
      !Array.isArray(target[k])
    ) {
      mergeInto(target[k] as Record<string, unknown>, v as Record<string, unknown>);
    } else {
      target[k] = clone(v);
    }
  }
}

function findDropped(root: Record<string, unknown>, snapshot: ControlSnapshot): string | null {
  if (root.modes && typeof root.modes === 'object') {
    for (const [modeId, m] of Object.entries(root.modes as Record<string, unknown>)) {
      if (m && typeof m === 'object' && !snapshot.modes[modeId]) {
        return `Mode '${modeId}' was rejected: it needs a non-empty name and its id must match its key.`;
      }
    }
  }
  if (root.activeMode && typeof root.activeMode === 'object') {
    const wanted = str((root.activeMode as Record<string, unknown>).modeId);
    if (wanted && (!snapshot.activeMode || snapshot.activeMode.modeId !== wanted)) {
      return `Cannot activate mode '${wanted}': no mode with that id exists.`;
    }
  }
  return null;
}

export function legacyMirrors(
  kind: SyncKind,
  patch: Record<string, unknown>,
  root: Record<string, unknown>
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (kind === 'appPolicy') {
    const patchApps = (patch?.apps as Record<string, unknown> | undefined) ?? {};
    const rootApps = (root.apps as Record<string, unknown> | undefined) ?? {};
    for (const key of Object.keys(patchApps)) {
      const rule = rootApps[key];
      out[`policy/apps/${key}`] = rule === undefined ? null : rule;
    }
  } else if (
    kind === 'modeCreate' ||
    kind === 'modeUpdate' ||
    kind === 'modeDelete' ||
    kind === 'modePolicy'
  ) {
    const patchModes = (patch?.modes as Record<string, unknown> | undefined) ?? {};
    const rootModes = (root.modes as Record<string, unknown> | undefined) ?? {};
    for (const modeId of Object.keys(patchModes)) {
      const m = rootModes[modeId];
      out[`policy/modes/${modeId}`] = m === undefined ? null : m;
    }
  } else if (kind === 'activeMode') {
    out['policy/activeMode'] =
      !patch || patch.activeMode === null || !root.activeMode ? null : root.activeMode;
  } else if (kind === 'safeMode') {
    out['security/safeMode'] = root.safeMode ?? null;
  } else if (kind === 'pin') {
    out['security/pin'] = root.pin ?? null;
  }
  return out;
}

export interface WriteControlResult {
  ok: boolean;
  error: string | null;
  revisionId?: string;
}

/**
 * Atomic multi-path update at `devices/{deviceId}` carrying:
 * - `control/v2` full merged snapshot with fresh `revisionId`
 * - `sync/desired` matching revision
 * - legacy mirror nodes for repair parity
 * - optional `extraPaths` (relative to `devices/{deviceId}`, e.g. `customSites`)
 *
 * Includes 3-attempt CAS revision verification against concurrent writers.
 */
export async function writeControl(
  deviceId: string,
  uid: string,
  patch: Record<string, unknown>,
  kind: SyncKind = 'appPolicy',
  target = '',
  extraPaths?: Record<string, unknown>
): Promise<WriteControlResult> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const controlRef = ref(db, `devices/${deviceId}/control/v2`);
    const snap = await get(controlRef);
    let root: Record<string, unknown> = {};
    if (snap.exists()) {
      const val = snap.val();
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        root = clone(val as Record<string, unknown>);
      }
    }

    mergeInto(root, patch);
    const revisionId = generateId();
    root.schemaVersion = POLICY.SYNC_PROTOCOL_VERSION;
    root.revisionId = revisionId;
    root.updatedAt = serverTimestamp();
    root.updatedBy = uid;

    const sm = root.safeMode as Record<string, unknown> | undefined;
    if (!sm || typeof sm !== 'object' || !('enabled' in sm) || !('until' in sm)) {
      root.safeMode = { enabled: false, until: 0 };
    }

    const parsed = parseControl(root);
    if (parsed.status !== 'valid' || !parsed.snapshot) {
      return {
        ok: false,
        error: parsed.error || 'Invalid merged control snapshot (rejected by parser)',
      };
    }
    const dropped = findDropped(root, parsed.snapshot);
    if (dropped) return { ok: false, error: dropped };

    const body: Record<string, unknown> = {
      'control/v2': root,
      'sync/desired': {
        revisionId,
        kind,
        target: target || '',
        requestedAt: serverTimestamp(),
        requestedBy: uid,
      },
      ...legacyMirrors(kind, patch, root),
    };

    if (extraPaths) {
      for (const [k, v] of Object.entries(extraPaths)) {
        body[k] = v;
      }
    }

    try {
      await update(ref(db, `devices/${deviceId}`), body);
      const verifySnap = await get(ref(db, `devices/${deviceId}/control/v2/revisionId`));
      if (verifySnap.exists() && verifySnap.val() === revisionId) {
        return { ok: true, error: null, revisionId };
      }
    } catch (e) {
      return { ok: false, error: (e as Error).message || 'Firebase write failed' };
    }
  }

  return {
    ok: false,
    error: 'Control write conflicted with another writer. Refresh and try again.',
  };
}

export async function sendCommand(
  deviceId: string,
  uid: string,
  type: CommandType,
  packageName?: string | null
): Promise<string> {
  const commandId = generateId();
  const payload: Record<string, unknown> = {
    type,
    requestedBy: uid,
    createdAt: serverTimestamp(),
    ttlMs: commandTtl(type),
    status: 'pending',
  };
  if (packageName) payload.packageName = packageName;
  await set(ref(db, `devices/${deviceId}/commands/${commandId}`), payload);
  return commandId;
}

export type UnlockAction = 'approveOneVisit' | 'approve15' | 'approve30' | 'deny';

export async function respondUnlock(
  deviceId: string,
  uid: string,
  requestId: string,
  action: UnlockAction
): Promise<void> {
  const reqRef = ref(db, `devices/${deviceId}/unlockRequests/${requestId}`);
  const snap = await get(reqRef);
  if (!snap.exists()) {
    throw new Error('Unlock request not found (it may have expired).');
  }
  const req = snap.val() as Record<string, unknown>;
  if (req.status !== POLICY.UNLOCK_PENDING) {
    throw new Error(`This request is no longer pending (status: ${String(req.status ?? 'unknown')}).`);
  }

  const patch: Record<string, unknown> = {
    status: POLICY.UNLOCK_APPROVED,
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };
  if (action === 'approveOneVisit') {
    patch.approvalType = POLICY.UNLOCK_APPROVAL_ONE_VISIT;
  } else if (action === 'approve15') {
    patch.approvalType = POLICY.UNLOCK_APPROVAL_TIMED;
    patch.approvalDurationMs = POLICY.UNLOCK_15;
  } else if (action === 'approve30') {
    patch.approvalType = POLICY.UNLOCK_APPROVAL_TIMED;
    patch.approvalDurationMs = POLICY.UNLOCK_30;
  } else if (action === 'deny') {
    patch.status = POLICY.UNLOCK_DENIED;
  } else {
    throw new Error('Unknown unlock action.');
  }
  await update(reqRef, patch);
}

export async function setPin(
  deviceId: string,
  uid: string,
  pin: string
): Promise<WriteControlResult> {
  const derived = await derivePinHash(pin);
  const pinNode: Record<string, unknown> = {
    ...derived,
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  };
  const result = await writeControl(deviceId, uid, { pin: pinNode }, 'pin', 'pin');
  return result;
}

export async function uploadE2eePublicKey(
  deviceId: string,
  uid: string,
  keyId: string,
  pubKeyBase64Url: string
): Promise<void> {
  await set(ref(db, `devices/${deviceId}/e2eeKeys/${keyId}`), {
    pubKey: pubKeyBase64Url,
    algorithm: 'X25519-HKDF-SHA256-AES-256-GCM',
    version: 1,
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  });
}

export async function sendMessage(
  deviceId: string,
  uid: string,
  text: string
): Promise<string> {
  const clean = text.trim();
  if (!clean || clean.length > 500) {
    throw new Error('Message must be 1–500 characters.');
  }
  const messageId = generateId();
  await set(ref(db, `devices/${deviceId}/messages/${messageId}`), {
    messageId,
    text: clean,
    createdAt: serverTimestamp(),
    sentBy: uid,
  });
  return messageId;
}

/**
 * Writes a pairing request at the ROOT path `pairRequests/{deviceId}/{requestId}`
 * matching firebase/database.rules.json.
 */
export async function createPairRequest(
  uid: string,
  deviceId: string,
  secret: string,
  code: string,
  serverNowMs: number
): Promise<string> {
  const cleanId = deviceId.trim();
  const cleanSecret = secret.trim();
  const cleanCode = code.trim();
  if (!cleanId || !cleanSecret) throw new Error('Device ID and secret are required.');
  if (!/^\d{6}$/.test(cleanCode)) throw new Error('Enter the 6-digit pairing code.');
  const requestId = generateId();
  await set(ref(db, `pairRequests/${cleanId}/${requestId}`), {
    parentUid: uid,
    secret: cleanSecret,
    code: cleanCode,
    createdAt: serverTimestamp(),
    expiresAt: serverNowMs + 600_000,
    status: 'pending',
  });
  return requestId;
}

export async function addCoOwner(deviceId: string, coUid: string): Promise<string> {
  const clean = coUid.trim();
  if (!clean || /[/.$#[\]]/.test(clean)) {
    throw new Error('Invalid co-parent UID.');
  }
  await set(ref(db, `devices/${deviceId}/coOwners/${clean}`), true);
  return clean;
}

export async function removeCoOwner(deviceId: string, coUid: string): Promise<void> {
  const clean = coUid.trim();
  if (!clean) throw new Error('Invalid co-parent UID.');
  await remove(ref(db, `devices/${deviceId}/coOwners/${clean}`));
}

export async function removeDevice(deviceId: string, uid: string): Promise<void> {
  try {
    await sendCommand(deviceId, uid, 'unpair');
  } catch {
    // Still remove from user list if command fails (e.g. already orphaned)
  }
  await remove(ref(db, `users/${uid}/devices/${deviceId}`));
}

export async function clearSnapshot(deviceId: string): Promise<void> {
  await remove(ref(db, `devices/${deviceId}/diagnostics/snapshot`));
}

export async function repairControlFromLegacy(
  deviceId: string,
  uid: string
): Promise<WriteControlResult> {
  const readNode = async (path: string) => {
    const s = await get(ref(db, path));
    return s.exists() ? s.val() : null;
  };
  const [apps, modes, activeMode, safeMode, pin] = await Promise.all([
    readNode(`devices/${deviceId}/policy/apps`),
    readNode(`devices/${deviceId}/policy/modes`),
    readNode(`devices/${deviceId}/policy/activeMode`),
    readNode(`devices/${deviceId}/security/safeMode`),
    readNode(`devices/${deviceId}/security/pin`),
  ]);

  const revisionId = generateId();
  const root: Record<string, unknown> = {
    schemaVersion: POLICY.SYNC_PROTOCOL_VERSION,
    revisionId,
    updatedAt: serverTimestamp(),
    updatedBy: uid,
    apps: apps && typeof apps === 'object' ? apps : {},
    modes: modes && typeof modes === 'object' ? modes : {},
  };
  if (activeMode && typeof activeMode === 'object' && (root.modes as Record<string, unknown>)[activeMode.modeId]) {
    root.activeMode = activeMode;
  }
  root.safeMode =
    safeMode && typeof safeMode === 'object' && 'enabled' in safeMode
      ? {
          enabled: Boolean(safeMode.enabled),
          until: num(safeMode.until) || 0,
          startedAt: num(safeMode.startedAt),
          startedBy: str(safeMode.startedBy),
        }
      : { enabled: false, until: 0 };
  if (pin && typeof pin === 'object' && pin.salt && pin.hash) {
    root.pin = pin;
  }

  const parsed = parseControl(root);
  if (parsed.status !== 'valid') {
    return { ok: false, error: parsed.error || 'Rebuilt snapshot is invalid' };
  }

  await update(ref(db, `devices/${deviceId}`), {
    'control/v2': root,
    'sync/desired': {
      revisionId,
      kind: 'migration',
      target: 'migration',
      requestedAt: serverTimestamp(),
      requestedBy: uid,
    },
  });
  return { ok: true, error: null, revisionId };
}
