import { describe, it, expect } from 'vitest';
import {
  canonicalDomainKey,
  deriveSyncStatus,
  freshness,
  isNewerVersion,
  normalizeCustomDomains,
  packageKeyDecode,
  packageKeyEncode,
  parseAppsState,
  parseBrowserProtection,
  parseControl,
  parsePairPayload,
  validateDomainOrPath,
} from './protocol';
import {
  PIN_ITERATIONS,
  derivePinHash,
  isValidPinHash,
  isValidPinSalt,
} from './pin';
import {
  decryptSnapshotBytes,
  encryptSnapshotBytes,
  generateSnapshotKeyPair,
  resolveSnapshotImageBase64,
} from './e2ee';

describe('packageKeyEncode / packageKeyDecode', () => {
  it('round-trips Windows exe paths and domains without padding', () => {
    const samples = [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'youtube.com',
      'guardpulse.windows.taskmgr',
      'com.example.app',
    ];
    for (const s of samples) {
      const enc = packageKeyEncode(s);
      expect(enc).not.toMatch(/[+/=]/);
      expect(packageKeyDecode(enc)).toBe(s);
    }
  });

  it('returns raw input when decoding invalid base64url', () => {
    expect(packageKeyDecode('not-valid-base64!!!')).toBe('not-valid-base64!!!');
  });
});

describe('validateDomainOrPath', () => {
  it('lowercases hostname only and preserves path and query case', () => {
    expect(validateDomainOrPath('https://YouTube.com/shorts/')).toBe('youtube.com/shorts');
    expect(validateDomainOrPath('https://YouTube.com/watch?v=AbCdEf123')).toBe(
      'youtube.com/watch?v=AbCdEf123'
    );
    expect(validateDomainOrPath('HTTPS://Example.COM/Path/To/Page/')).toBe(
      'example.com/Path/To/Page'
    );
    expect(validateDomainOrPath('Example.COM?Token=XyZ')).toBe('example.com/?Token=XyZ');
    expect(validateDomainOrPath('http://example.com')).toBe('example.com');
    expect(validateDomainOrPath('sub.domain.co.uk/path?a=1')).toBe('sub.domain.co.uk/path?a=1');
    expect(validateDomainOrPath('XN--BCHER-KVA.EXAMPLE/PathA')).toBe('xn--bcher-kva.example/PathA');
  });

  it('rejects malformed entries', () => {
    expect(validateDomainOrPath('localhost')).toBeNull();
    expect(validateDomainOrPath('bad..domain.com')).toBeNull();
    expect(validateDomainOrPath('-bad.com')).toBeNull();
    expect(validateDomainOrPath('')).toBeNull();
  });
});

describe('normalizeCustomDomains', () => {
  it('handles arrays and sparse RTDB objects', () => {
    expect(normalizeCustomDomains(['youtube.com', 'YOUTUBE.COM', ' reddit.com '])).toEqual([
      'youtube.com',
      'reddit.com',
    ]);
    expect(
      normalizeCustomDomains({ '2': 'c.com', '0': 'a.com', '5': 'b.com', '6': 'A.COM' })
    ).toEqual(['a.com', 'c.com', 'b.com']);
  });

  it('preserves path/query case when deduplicating custom domains', () => {
    expect(
      normalizeCustomDomains([
        'https://YouTube.com/watch?v=AbC',
        'youtube.com/watch?v=AbC',
        'youtube.com/watch?v=abc',
        'YouTube.com/Shorts/',
      ])
    ).toEqual(['youtube.com/watch?v=AbC', 'youtube.com/watch?v=abc', 'youtube.com/Shorts']);
    expect(canonicalDomainKey('YouTube.com/Shorts')).toBe('youtube.com/Shorts');
    expect(canonicalDomainKey('YouTube.com/shorts')).toBe('youtube.com/shorts');
  });

  it('returns empty array for null/primitives and caps at 100', () => {
    expect(normalizeCustomDomains(null)).toEqual([]);
    const many = Array.from({ length: 130 }, (_, i) => `site${i}.com`);
    expect(normalizeCustomDomains(many)).toHaveLength(100);
  });
});

describe('isNewerVersion', () => {
  it('compares semver correctly', () => {
    expect(isNewerVersion('0.2.51', '0.2.50')).toBe(true);
    expect(isNewerVersion('v1.0.0', '0.9.9')).toBe(true);
    expect(isNewerVersion('0.2.50', '0.2.50')).toBe(false);
    expect(isNewerVersion('0.2.49', '0.2.50')).toBe(false);
    expect(isNewerVersion(null, '0.2.50')).toBe(false);
    expect(isNewerVersion('0.2.51', null)).toBe(false);
  });
});

describe('freshness / deriveSyncStatus', () => {
  it('classifies freshness thresholds', () => {
    const now = 1_000_000;
    expect(freshness(now - 10_000, now)).toBe('live');
    expect(freshness(now - 60_000, now)).toBe('delayed');
    expect(freshness(now - 120_000, now)).toBe('offline');
    expect(freshness(0, now)).toBe('offline');
  });

  it('derives sync states accurately', () => {
    const desired = { revisionId: 'r1', kind: 'appPolicy', requestedAt: 1, requestedBy: 'u1' };
    const applied = { revisionId: 'r1', status: 'applied' as const, appliedAt: 2, sessionId: 's1' };
    expect(deriveSyncStatus(true, 'invalid', 2, desired, applied, 'live')).toBe('FAILED');
    expect(deriveSyncStatus(false, 'valid', 2, desired, applied, 'live')).toBe('SENDING');
    expect(deriveSyncStatus(true, 'valid', 1, desired, applied, 'live')).toBe('TV_UPDATE_REQUIRED');
    expect(deriveSyncStatus(true, 'valid', 2, desired, applied, 'live')).toBe('APPLIED');
    expect(
      deriveSyncStatus(true, 'valid', 2, desired, { ...applied, revisionId: 'r0' }, 'live')
    ).toBe('WAITING');
    expect(
      deriveSyncStatus(true, 'valid', 2, desired, { ...applied, revisionId: 'r0' }, 'offline')
    ).toBe('OFFLINE_PENDING');
    expect(
      deriveSyncStatus(true, 'valid', 2, desired, { ...applied, status: 'failed' }, 'live')
    ).toBe('FAILED');
  });
});

describe('parseAppsState', () => {
  it('prefers usageMsToday and usageMinutesToday over legacy fields', () => {
    const key = packageKeyEncode('chrome.exe');
    const parsed = parseAppsState({
      [key]: {
        packageName: 'chrome.exe',
        usageMsToday: 185_000,
        usageMinutesToday: 3,
        lockBlocked: true,
        lockReason: 'dailyLimit',
        controlRevisionId: 'rev-1',
      },
    });
    expect(parsed).toHaveLength(1);
    expect(parsed[0].ms).toBe(185_000);
    expect(parsed[0].minutes).toBe(3);
    expect(parsed[0].lockBlocked).toBe(true);
    expect(parsed[0].lockReason).toBe('dailyLimit');
  });
});

describe('parseControl', () => {
  it('parses a full V2 + V2.1 snapshot including sparse customBlockedDomains', () => {
    const appPkg = 'C:\\Apps\\game.exe';
    const appKey = packageKeyEncode(appPkg);
    const res = parseControl({
      schemaVersion: 2,
      revisionId: 'rev-123',
      safeMode: { enabled: false, until: 0 },
      apps: {
        [appKey]: {
          packageKey: appKey,
          packageName: appPkg,
          manualBlocked: true,
          dailyLimitMinutes: 45,
          sessionLimitMinutes: 15,
        },
      },
      modes: {
        m1: { modeId: 'm1', name: 'Homework', apps: {} },
      },
      activeMode: { modeId: 'm1', modeName: 'Homework' },
      customBlockedDomains: { '0': 'tiktok.com', '2': 'youtube.com/shorts' },
      schedule: {
        enabled: true,
        startMinute: 420,
        endMinute: 1260,
        weeklyWindows: { mon: [{ startMinute: 480, endMinute: 1020 }] },
      },
      autoModes: [{ modeId: 'm1', days: ['mon', 'tue'], startMinute: 900, endMinute: 1080 }],
      siteRules: {
        [packageKeyEncode('reddit.com')]: { domain: 'reddit.com', blocked: false, dailyLimitMinutes: 20 },
        [packageKeyEncode('YouTube.com/watch?v=AbC')]: {
          domain: 'YouTube.com/watch?v=AbC',
          blocked: true,
          exactHost: true,
        },
      },
      guardFlags: {
        safeSearch: true,
        blockPortableApps: true,
        blockUsbExecution: false,
        dnsProxy: false,
        websiteAllowlistOnly: true,
        blockOtherExtensions: true,
        blockUnsupportedBrowsers: true,
        pomodoroMinutes: 25,
      },
      strictFocus: { enabled: true, until: 9_999_999_999, challengeRequired: true },
      bonus: {
        deviceBonusMinutes: 15,
        appBonusMinutes: { [appKey]: 30 },
        dayKey: '2026-12-26',
      },
      exemptAdmins: { enabled: false },
      disableTaskManager: { enabled: true },
    });

    expect(res.status).toBe('valid');
    expect(res.snapshot?.customDomains).toEqual(['tiktok.com', 'youtube.com/shorts']);
    expect(res.snapshot?.activeMode?.modeId).toBe('m1');
    expect(res.snapshot?.schedule?.weeklyWindows?.mon).toHaveLength(1);
    expect(res.snapshot?.siteRules?.['reddit.com']?.exactHost).toBe(false);
    expect(res.snapshot?.siteRules?.['youtube.com/watch?v=AbC']?.exactHost).toBe(true);
    expect(res.snapshot?.guardFlags?.pomodoroMinutes).toBe(25);
    expect(res.snapshot?.guardFlags?.websiteAllowlistOnly).toBe(true);
    expect(res.snapshot?.guardFlags?.blockOtherExtensions).toBe(true);
    expect(res.snapshot?.guardFlags?.blockUnsupportedBrowsers).toBe(true);
    expect(res.snapshot?.bonus?.appBonusMinutes?.[appPkg]).toBe(30);
    expect(res.snapshot?.disableTaskManager?.enabled).toBe(true);
  });

  it('rejects mismatched package key and invalid schema version', () => {
    expect(parseControl(null).status).toBe('missing');
    expect(parseControl({ schemaVersion: 1, revisionId: 'r' }).status).toBe('invalid');
    const bad = parseControl({
      schemaVersion: 2,
      revisionId: 'r',
      safeMode: { enabled: false, until: 0 },
      apps: { wrongKey: { packageKey: 'wrongKey', packageName: 'real.exe', manualBlocked: true } },
    });
    expect(bad.status).toBe('invalid');
  });
});

describe('parsePairPayload', () => {
  it('parses guardpulse:// pair payloads', () => {
    expect(parsePairPayload('guardpulse://pair?deviceId=abc123&secret=xyz789')).toEqual({
      deviceId: 'abc123',
      secret: 'xyz789',
    });
    expect(parsePairPayload('invalid')).toBeNull();
  });
});

describe('pin.ts (PBKDF2-HMAC-SHA256 600k)', () => {
  it('derives deterministic 22-char salt and 43-char hash with 600,000 iterations', async () => {
    const salt = new Uint8Array(16).fill(7);
    const derived = await derivePinHash('123456', { salt });
    expect(derived.version).toBe(2);
    expect(derived.algorithm).toBe('PBKDF2WithHmacSHA256');
    expect(derived.iterations).toBe(PIN_ITERATIONS);
    expect(PIN_ITERATIONS).toBe(600_000);
    expect(isValidPinSalt(derived.salt)).toBe(true);
    expect(isValidPinHash(derived.hash)).toBe(true);

    const again = await derivePinHash('123456', { salt });
    expect(again.hash).toBe(derived.hash);
  });

  it('rejects non-6-digit PINs', async () => {
    await expect(derivePinHash('12345')).rejects.toThrow(/6 digits/);
    await expect(derivePinHash('abcdef')).rejects.toThrow(/6 digits/);
  });
});

describe('e2ee.ts (X25519 + HKDF-SHA256 + AES-256-GCM)', () => {
  it('round-trips encrypted bytes and gracefully falls back to plaintext imageBase64', async () => {
    const { publicKeyBase64, keyPair } = await generateSnapshotKeyPair();
    const secret = new TextEncoder().encode('GuardPulse-test-JPEG-payload');
    const encrypted = await encryptSnapshotBytes(secret, publicKeyBase64);
    const decrypted = await decryptSnapshotBytes(encrypted, keyPair.privateKey);
    expect(new TextDecoder().decode(decrypted)).toBe('GuardPulse-test-JPEG-payload');

    // Plaintext fallback for v0.2.50 devices
    const plainRes = await resolveSnapshotImageBase64({
      imageBase64: 'YWJj',
      capturedAt: 1000,
      expiresAt: 2000,
    });
    expect(plainRes.imageBase64).toBe('YWJj');
    expect(plainRes.encrypted).toBe(false);
    expect(plainRes.error).toBeNull();

    // Encrypted resolve
    const encRes = await resolveSnapshotImageBase64(
      { ...encrypted, capturedAt: 1000, expiresAt: 2000 },
      keyPair.privateKey
    );
    expect(encRes.encrypted).toBe(true);
    expect(encRes.error).toBeNull();
    expect(atob(encRes.imageBase64!)).toBe('GuardPulse-test-JPEG-payload');
  });
});

describe('parseBrowserProtection', () => {
  it('returns empty array when security/runtime/browserProtection is absent', () => {
    expect(parseBrowserProtection(null)).toEqual([]);
    expect(parseBrowserProtection(undefined)).toEqual([]);
  });

  it('normalizes chrome, edge, brave, vivaldi, firefox across string/bool/object shapes', () => {
    const entries = parseBrowserProtection({
      Chrome: 'protected',
      edge: 'basic_only',
      brave: { extensionConnected: true },
      vivaldi: { policyApplied: true },
      firefox: 'not_protected',
    });
    expect(entries.map((e) => [e.id, e.badge])).toEqual([
      ['chrome', 'Protected'],
      ['edge', 'Basic Only'],
      ['brave', 'Protected'],
      ['vivaldi', 'Basic Only'],
      ['firefox', 'Not Protected'],
    ]);
  });

  it('marks omitted browsers as Not Protected when map is present', () => {
    const entries = parseBrowserProtection({ chrome: true, edge: 'basic' });
    expect(entries).toHaveLength(5);
    expect(entries.find((e) => e.id === 'chrome')?.badge).toBe('Protected');
    expect(entries.find((e) => e.id === 'edge')?.badge).toBe('Basic Only');
    expect(entries.find((e) => e.id === 'brave')?.badge).toBe('Not Protected');
    expect(entries.find((e) => e.id === 'vivaldi')?.badge).toBe('Not Protected');
    expect(entries.find((e) => e.id === 'firefox')?.badge).toBe('Not Protected');
  });
});
