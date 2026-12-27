import { bytesToBase64Url } from './protocol';

export const PIN_ITERATIONS = 600_000;
export const PIN_ALGORITHM = 'PBKDF2WithHmacSHA256';
export const PIN_SALT_BYTES = 16;
export const PIN_KEY_BYTES = 32;

export const PIN_SALT_REGEX = /^[-_A-Za-z0-9]{22}$/;
export const PIN_HASH_REGEX = /^[-_A-Za-z0-9]{43}$/;

export interface DerivedPin {
  salt: string;
  hash: string;
  version: 2;
  algorithm: typeof PIN_ALGORITHM;
  iterations: number;
}

export function isValidPinSalt(salt: string): boolean {
  return PIN_SALT_REGEX.test(salt);
}

export function isValidPinHash(hash: string): boolean {
  return PIN_HASH_REGEX.test(hash);
}

export function isValidSixDigitPin(pin: string): boolean {
  return /^\d{6}$/.test(pin);
}

/**
 * Derives a V2 PIN record using WebCrypto PBKDF2-HMAC-SHA256.
 * Default: 600,000 iterations, 16-byte random salt (22-char base64url),
 * 32-byte derived key (43-char base64url).
 */
export async function derivePinHash(
  pin: string,
  options?: { salt?: Uint8Array; iterations?: number }
): Promise<DerivedPin> {
  if (!isValidSixDigitPin(pin)) {
    throw new Error('PIN must be exactly 6 digits.');
  }
  const iterations = options?.iterations ?? PIN_ITERATIONS;
  if (iterations < 210_000 || iterations > 1_000_000) {
    throw new Error('PIN iterations must be between 210,000 and 1,000,000.');
  }

  const salt = options?.salt ?? crypto.getRandomValues(new Uint8Array(PIN_SALT_BYTES));
  if (salt.length !== PIN_SALT_BYTES) {
    throw new Error(`Salt must be exactly ${PIN_SALT_BYTES} bytes.`);
  }

  const saltBuf = new Uint8Array(salt);
  const ikm = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(pin),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: saltBuf, iterations, hash: 'SHA-256' },
    ikm,
    PIN_KEY_BYTES * 8
  );

  const saltB64 = bytesToBase64Url(saltBuf);
  const hashB64 = bytesToBase64Url(new Uint8Array(bits));

  if (!isValidPinSalt(saltB64) || !isValidPinHash(hashB64)) {
    throw new Error('Derived PIN material failed format validation.');
  }

  return {
    salt: saltB64,
    hash: hashB64,
    version: 2,
    algorithm: PIN_ALGORITHM,
    iterations,
  };
}
