import { base64UrlToBytes, bytesToBase64Url, type SnapshotDiag } from './protocol';

const HKDF_INFO = new TextEncoder().encode('GuardPulse-E2EE-v1');
export const E2EE_ALGORITHM = 'X25519-HKDF-SHA256-AES-256-GCM';
export const E2EE_VERSION = 1;

export interface EncryptedSnapshotPayload {
  enc: string;
  iv: string;
  epk: string;
  kid?: string;
  alg?: string;
  v?: number;
}

/**
 * Generates an X25519 key pair for E2EE snapshot decryption.
 * Returns raw base64url public key and CryptoKeyPair.
 */
export async function generateSnapshotKeyPair(): Promise<{
  publicKeyBase64: string;
  keyPair: CryptoKeyPair;
}> {
  const keyPair = (await crypto.subtle.generateKey(
    { name: 'X25519' },
    true,
    ['deriveBits']
  )) as CryptoKeyPair;
  const rawPub = new Uint8Array(await crypto.subtle.exportKey('raw', keyPair.publicKey));
  return { publicKeyBase64: bytesToBase64Url(rawPub), keyPair };
}

async function deriveAesKey(
  privateKey: CryptoKey,
  peerPublicKey: CryptoKey
): Promise<CryptoKey> {
  const sharedBits = await crypto.subtle.deriveBits(
    { name: 'X25519', public: peerPublicKey },
    privateKey,
    256
  );
  const hkdfKey = await crypto.subtle.importKey('raw', sharedBits, 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    {
      name: 'HKDF',
      hash: 'SHA-256',
      salt: new Uint8Array(32),
      info: HKDF_INFO,
    },
    hkdfKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/** Encrypts plaintext bytes using X25519 ephemeral key + HKDF-SHA256 + AES-256-GCM. */
export async function encryptSnapshotBytes(
  plaintext: Uint8Array,
  recipientPublicKeyBase64: string,
  kid?: string
): Promise<EncryptedSnapshotPayload> {
  const recipientPubBytes = base64UrlToBytes(recipientPublicKeyBase64);
  const recipientPub = await crypto.subtle.importKey(
    'raw',
    new Uint8Array(recipientPubBytes),
    { name: 'X25519' },
    false,
    []
  );
  const eph = (await crypto.subtle.generateKey(
    { name: 'X25519' },
    true,
    ['deriveBits']
  )) as CryptoKeyPair;
  const aesKey = await deriveAesKey(eph.privateKey, recipientPub);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: new Uint8Array(iv) },
      aesKey,
      new Uint8Array(plaintext)
    )
  );
  const ephPubRaw = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
  return {
    enc: bytesToBase64Url(ciphertext),
    iv: bytesToBase64Url(iv),
    epk: bytesToBase64Url(ephPubRaw),
    ...(kid ? { kid } : {}),
    alg: E2EE_ALGORITHM,
    v: E2EE_VERSION,
  };
}

/** Decrypts an E2EE snapshot payload using X25519 + HKDF-SHA256 + AES-256-GCM. */
export async function decryptSnapshotBytes(
  payload: EncryptedSnapshotPayload,
  recipientPrivateKey: CryptoKey
): Promise<Uint8Array> {
  const ephPubBytes = base64UrlToBytes(payload.epk);
  const ivBytes = base64UrlToBytes(payload.iv);
  const cipherBytes = base64UrlToBytes(payload.enc);

  const ephPub = await crypto.subtle.importKey(
    'raw',
    new Uint8Array(ephPubBytes),
    { name: 'X25519' },
    false,
    []
  );
  const aesKey = await deriveAesKey(recipientPrivateKey, ephPub);
  const plain = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: new Uint8Array(ivBytes) },
    aesKey,
    new Uint8Array(cipherBytes)
  );
  return new Uint8Array(plain);
}

/**
 * Resolves a snapshot diagram into a displayable base64 JPEG string.
 * Gracefully falls back to plaintext `imageBase64` for v0.2.50 devices.
 */
export async function resolveSnapshotImageBase64(
  snap: SnapshotDiag | null | undefined,
  recipientPrivateKey?: CryptoKey | null
): Promise<{ imageBase64: string | null; encrypted: boolean; error: string | null }> {
  if (!snap) return { imageBase64: null, encrypted: false, error: null };

  // Plaintext fallback for v0.2.50 devices
  if (snap.imageBase64) {
    return { imageBase64: snap.imageBase64, encrypted: false, error: null };
  }

  if (snap.enc && snap.iv && snap.epk) {
    if (!recipientPrivateKey) {
      return {
        imageBase64: null,
        encrypted: true,
        error: 'Encrypted snapshot received, but no local decryption key is loaded.',
      };
    }
    try {
      const bytes = await decryptSnapshotBytes(
        {
          enc: snap.enc,
          iv: snap.iv,
          epk: snap.epk,
          kid: snap.kid,
          alg: snap.alg,
          v: snap.v,
        },
        recipientPrivateKey
      );
      let binary = '';
      for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
      return { imageBase64: btoa(binary), encrypted: true, error: null };
    } catch (e) {
      return {
        imageBase64: null,
        encrypted: true,
        error: 'Failed to decrypt snapshot: ' + (e as Error).message,
      };
    }
  }

  return { imageBase64: null, encrypted: false, error: null };
}
