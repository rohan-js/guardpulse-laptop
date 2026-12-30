package com.guardpulse.parentcontrol.parent

import android.content.Context
import java.math.BigInteger
import java.security.SecureRandom
import java.util.Base64
import javax.crypto.Cipher
import javax.crypto.Mac
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.SecretKeySpec

/**
 * E2EE snapshot envelope payload sent by newer laptops.
 * Older laptops (v0.2.50) send plaintext `imageBase64` only.
 */
data class SnapshotEnvelope(
    val version: Int = 1,
    val ephemeralPublicKeyBase64: String,
    val nonceBase64: String,
    val ciphertextBase64: String,
    val keyId: String? = null,
    val algorithm: String? = null
)

/**
 * Pure-JVM/Android (API 26+) X25519 + HKDF-SHA256 + AES-256-GCM cryptography helper
 * for end-to-end encrypted screen snapshots.
 *
 * Uses RFC 7748 X25519 implemented over `BigInteger` mod 2^255-19 so it works uniformly
 * across Android API 26–36 and JVM unit tests without extra dependencies.
 */
object E2eeCrypto {
    private const val KEY_LENGTH_BYTES = 32
    private const val NONCE_LENGTH_BYTES = 12
    private const val GCM_TAG_BITS = 128
    private const val PREFS_NAME = "guardpulse_e2ee"
    private const val KEY_PRIVATE = "x25519_priv"
    private const val KEY_PUBLIC = "x25519_pub"
    private val HKDF_INFO = "GuardPulse-E2EE-v1".toByteArray(Charsets.UTF_8)
    private val HKDF_SALT = ByteArray(KEY_LENGTH_BYTES)

    private val P: BigInteger = BigInteger.ONE.shiftLeft(255).subtract(BigInteger.valueOf(19))
    private val A24: BigInteger = BigInteger.valueOf(121665)
    private val BASE_POINT: ByteArray = ByteArray(KEY_LENGTH_BYTES).also { it[0] = 9 }

    data class KeyPair(
        val privateKey: ByteArray,
        val publicKey: ByteArray
    )

    fun generateKeyPair(random: SecureRandom = SecureRandom()): KeyPair {
        val privateKey = ByteArray(KEY_LENGTH_BYTES)
        random.nextBytes(privateKey)
        clampScalar(privateKey)
        val publicKey = x25519(privateKey, BASE_POINT)
        return KeyPair(privateKey, publicKey)
    }

    /**
     * RFC 7748 X25519 scalar multiplication: returns 32-byte shared secret.
     */
    fun x25519(scalarBytes: ByteArray, uBytes: ByteArray): ByteArray {
        require(scalarBytes.size == KEY_LENGTH_BYTES) { "X25519 scalar must be 32 bytes" }
        require(uBytes.size == KEY_LENGTH_BYTES) { "X25519 coordinate must be 32 bytes" }

        val k = scalarBytes.copyOf()
        clampScalar(k)

        val u = uBytes.copyOf()
        u[31] = (u[31].toInt() and 0x7f).toByte()

        val x1 = decodeLittleEndian(u).mod(P)
        var x2 = BigInteger.ONE
        var z2 = BigInteger.ZERO
        var x3 = x1
        var z3 = BigInteger.ONE
        var swap = 0

        for (t in 254 downTo 0) {
            val kt = (k[t ushr 3].toInt() ushr (t and 7)) and 1
            swap = swap xor kt
            if (swap != 0) {
                val tx = x2; x2 = x3; x3 = tx
                val tz = z2; z2 = z3; z3 = tz
            }
            swap = kt

            val a = x2.add(z2).mod(P)
            val aa = a.multiply(a).mod(P)
            val b = x2.subtract(z2).mod(P)
            val bb = b.multiply(b).mod(P)
            val e = aa.subtract(bb).mod(P)
            val c = x3.add(z3).mod(P)
            val d = x3.subtract(z3).mod(P)
            val da = d.multiply(a).mod(P)
            val cb = c.multiply(b).mod(P)
            val sum = da.add(cb).mod(P)
            val diff = da.subtract(cb).mod(P)
            x3 = sum.multiply(sum).mod(P)
            z3 = x1.multiply(diff.multiply(diff).mod(P)).mod(P)
            x2 = aa.multiply(bb).mod(P)
            z2 = e.multiply(aa.add(A24.multiply(e)).mod(P)).mod(P)
        }

        if (swap != 0) {
            val tx = x2; x2 = x3; x3 = tx
            val tz = z2; z2 = z3; z3 = tz
        }

        val result = x2.multiply(z2.modPow(P.subtract(BigInteger.valueOf(2)), P)).mod(P)
        return encodeLittleEndian(result)
    }

    /**
     * RFC 5869 HKDF-SHA256 extract + expand.
     */
    fun hkdfSha256(
        ikm: ByteArray,
        salt: ByteArray = ByteArray(KEY_LENGTH_BYTES),
        info: ByteArray = HKDF_INFO,
        outputLength: Int = KEY_LENGTH_BYTES
    ): ByteArray {
        require(outputLength in 1..(255 * 32)) { "Invalid HKDF output length" }
        val prk = hmacSha256(if (salt.isEmpty()) ByteArray(32) else salt, ikm)
        val out = ByteArray(outputLength)
        var t = ByteArray(0)
        var offset = 0
        var counter = 1
        while (offset < outputLength) {
            val mac = Mac.getInstance("HmacSHA256")
            mac.init(SecretKeySpec(prk, "HmacSHA256"))
            mac.update(t)
            mac.update(info)
            mac.update(counter.toByte())
            t = mac.doFinal()
            val copyLen = minOf(t.size, outputLength - offset)
            System.arraycopy(t, 0, out, offset, copyLen)
            offset += copyLen
            counter++
        }
        return out
    }

    fun encryptSnapshot(
        plaintext: ByteArray,
        recipientPublicKey: ByteArray,
        random: SecureRandom = SecureRandom()
    ): SnapshotEnvelope {
        val ephemeral = generateKeyPair(random)
        val shared = x25519(ephemeral.privateKey, recipientPublicKey)
        val nonce = ByteArray(NONCE_LENGTH_BYTES).also { random.nextBytes(it) }
        val key = hkdfSha256(ikm = shared, salt = HKDF_SALT, info = HKDF_INFO, outputLength = KEY_LENGTH_BYTES)

        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, SecretKeySpec(key, "AES"), GCMParameterSpec(GCM_TAG_BITS, nonce))
        val ciphertext = cipher.doFinal(plaintext)

        val encoder = Base64.getUrlEncoder().withoutPadding()
        return SnapshotEnvelope(
            version = 1,
            ephemeralPublicKeyBase64 = encoder.encodeToString(ephemeral.publicKey),
            nonceBase64 = encoder.encodeToString(nonce),
            ciphertextBase64 = encoder.encodeToString(ciphertext)
        )
    }

    fun decryptSnapshot(
        envelope: SnapshotEnvelope,
        recipientPrivateKey: ByteArray
    ): ByteArray {
        val ephemeralPub = decodeBase64Url(envelope.ephemeralPublicKeyBase64)
        val nonce = decodeBase64Url(envelope.nonceBase64)
        val ciphertext = decodeBase64Url(envelope.ciphertextBase64)

        val shared = x25519(recipientPrivateKey, ephemeralPub)
        val key = hkdfSha256(ikm = shared, salt = HKDF_SALT, info = HKDF_INFO, outputLength = KEY_LENGTH_BYTES)

        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.DECRYPT_MODE, SecretKeySpec(key, "AES"), GCMParameterSpec(GCM_TAG_BITS, nonce))
        return cipher.doFinal(ciphertext)
    }

    fun encodePublicKey(publicKey: ByteArray): String =
        Base64.getUrlEncoder().withoutPadding().encodeToString(publicKey)

    fun getOrCreateKeyPair(context: Context): KeyPair {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val storedPriv = prefs.getString(KEY_PRIVATE, null)
        val storedPub = prefs.getString(KEY_PUBLIC, null)
        if (!storedPriv.isNullOrBlank() && !storedPub.isNullOrBlank()) {
            val priv = runCatching { decodeBase64Url(storedPriv) }.getOrNull()
            val pub = runCatching { decodeBase64Url(storedPub) }.getOrNull()
            if (priv != null && priv.size == KEY_LENGTH_BYTES && pub != null && pub.size == KEY_LENGTH_BYTES) {
                return KeyPair(priv, pub)
            }
        }
        val fresh = generateKeyPair()
        val enc = Base64.getUrlEncoder().withoutPadding()
        prefs.edit()
            .putString(KEY_PRIVATE, enc.encodeToString(fresh.privateKey))
            .putString(KEY_PUBLIC, enc.encodeToString(fresh.publicKey))
            .apply()
        return fresh
    }

    fun decodeBase64Url(input: String): ByteArray {
        val normalized = input.trim().replace('+', '-').replace('/', '_').trimEnd('=')
        return Base64.getUrlDecoder().decode(normalized)
    }

    /**
     * Decrypts a [ScreenSnapshotState] using E2EE envelope if present and a private key
     * is available; otherwise seamlessly falls back to decoding plaintext `imageBase64`
     * for v0.2.50 compatibility.
     */
    fun decodeSnapshotBytes(
        snapshot: ScreenSnapshotState,
        recipientPrivateKey: ByteArray? = null
    ): ByteArray? {
        val envelope = snapshot.encryptedEnvelope
        if (envelope != null && recipientPrivateKey != null) {
            return runCatching { decryptSnapshot(envelope, recipientPrivateKey) }.getOrNull()
        }
        val legacyBase64 = snapshot.imageBase64
        if (legacyBase64.isNotBlank()) {
            return runCatching { Base64.getDecoder().decode(legacyBase64) }.getOrNull()
        }
        return null
    }

    private fun clampScalar(scalar: ByteArray) {
        scalar[0] = (scalar[0].toInt() and 248).toByte()
        scalar[31] = (scalar[31].toInt() and 127).toByte()
        scalar[31] = (scalar[31].toInt() or 64).toByte()
    }

    private fun hmacSha256(key: ByteArray, data: ByteArray): ByteArray {
        val mac = Mac.getInstance("HmacSHA256")
        mac.init(SecretKeySpec(key, "HmacSHA256"))
        return mac.doFinal(data)
    }

    private fun decodeLittleEndian(bytes: ByteArray): BigInteger {
        val reversed = bytes.reversedArray()
        return BigInteger(1, reversed)
    }

    private fun encodeLittleEndian(value: BigInteger): ByteArray {
        val bigEndian = value.toByteArray()
        val out = ByteArray(KEY_LENGTH_BYTES)
        val start = if (bigEndian.size > KEY_LENGTH_BYTES) bigEndian.size - KEY_LENGTH_BYTES else 0
        val count = bigEndian.size - start
        for (i in 0 until count) {
            out[i] = bigEndian[bigEndian.size - 1 - i]
        }
        return out
    }
}
