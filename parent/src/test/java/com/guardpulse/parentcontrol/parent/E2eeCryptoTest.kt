package com.guardpulse.parentcontrol.parent

import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import java.util.Base64

class E2eeCryptoTest {

    @Test
    fun x25519MatchesRfc7748TestVector() {
        val scalar = hexToBytes("a546e36bf0527c9d3b16154b82465edd62144c0ac1fc5a18506a2244ba449ac4")
        val uCoord = hexToBytes("e6db6867583030db3594c1a424b15f7c726624ec26b3353b10a903a6d0ab1c4c")
        val expected = hexToBytes("c3da55379de9c6908e94ea4df28d084f32eccf03491c71f754b4075577a28552")

        assertArrayEquals(expected, E2eeCrypto.x25519(scalar, uCoord))
    }

    @Test
    fun x25519DiffieHellmanAgreementIsSymmetric() {
        val alice = E2eeCrypto.generateKeyPair()
        val bob = E2eeCrypto.generateKeyPair()

        val sharedAlice = E2eeCrypto.x25519(alice.privateKey, bob.publicKey)
        val sharedBob = E2eeCrypto.x25519(bob.privateKey, alice.publicKey)

        assertArrayEquals(sharedAlice, sharedBob)
    }

    @Test
    fun snapshotEnvelopeRoundTripsAndFallsBackToPlaintext() {
        val recipient = E2eeCrypto.generateKeyPair()
        val plaintext = "fake-png-snapshot-bytes-0123456789".toByteArray(Charsets.UTF_8)

        val envelope = E2eeCrypto.encryptSnapshot(plaintext, recipient.publicKey)
        val decrypted = E2eeCrypto.decryptSnapshot(envelope, recipient.privateKey)
        assertArrayEquals(plaintext, decrypted)

        val encryptedState = ScreenSnapshotState(
            imageBase64 = "",
            capturedAt = 1L,
            expiresAt = 2L,
            encryptedEnvelope = envelope
        )
        assertArrayEquals(plaintext, E2eeCrypto.decodeSnapshotBytes(encryptedState, recipient.privateKey))

        val legacyState = ScreenSnapshotState(
            imageBase64 = Base64.getEncoder().encodeToString(plaintext),
            capturedAt = 1L,
            expiresAt = 2L,
            encryptedEnvelope = null
        )
        assertArrayEquals(plaintext, E2eeCrypto.decodeSnapshotBytes(legacyState, recipientPrivateKey = null))
    }

    @Test
    fun messagingTokenKeyIsDeterministicSafeRtdbKey() {
        val key1 = GuardPulseMessagingService.tokenKey("sample-fcm-token-abc")
        val key2 = GuardPulseMessagingService.tokenKey("sample-fcm-token-abc")
        assertEquals(key1, key2)
        assertEquals(24, key1.length)
        assertTrue(key1.matches(Regex("^[0-9a-f]{24}$")))
    }

    private fun hexToBytes(hex: String): ByteArray {
        return ByteArray(hex.length / 2) { i ->
            hex.substring(i * 2, i * 2 + 2).toInt(16).toByte()
        }
    }
}
