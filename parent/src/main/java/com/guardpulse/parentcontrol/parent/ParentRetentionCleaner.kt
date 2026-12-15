package com.guardpulse.parentcontrol.parent

import com.google.firebase.database.DataSnapshot
import com.google.firebase.database.DatabaseError
import com.google.firebase.database.DatabaseReference
import com.google.firebase.database.ValueEventListener
import com.guardpulse.parentcontrol.shared.FirebasePaths
import com.guardpulse.parentcontrol.shared.PolicyConstants

class ParentRetentionCleaner(private val database: DatabaseReference) {
    private val cleanedDevices = mutableSetOf<String>()

    fun cleanup(deviceId: String, nowMs: Long) {
        if (!cleanedDevices.add(deviceId)) return
        cleanupTerminal(
            FirebasePaths.deviceCommands(deviceId),
            nowMs - TERMINAL_RETENTION_MS,
            setOf(PolicyConstants.COMMAND_DONE, PolicyConstants.COMMAND_FAILED, PolicyConstants.COMMAND_EXPIRED)
        )
        cleanupTerminal(
            FirebasePaths.deviceUnlockRequests(deviceId),
            nowMs - TERMINAL_RETENTION_MS,
            setOf(PolicyConstants.UNLOCK_APPROVED, PolicyConstants.UNLOCK_DENIED, PolicyConstants.UNLOCK_EXPIRED)
        )
        cleanupMessages(deviceId, nowMs)
        cleanupTamperEvents(deviceId, nowMs)
    }

    private fun cleanupTerminal(path: String, cutoff: Long, terminalStatuses: Set<String>) {
        database.child(path)
            .orderByChild("createdAt")
            .endAt(cutoff.toDouble())
            .limitToFirst(CLEANUP_BATCH_SIZE)
            .addListenerForSingleValueEvent(object : ValueEventListener {
                override fun onDataChange(snapshot: DataSnapshot) {
                    val updates = snapshot.children.mapNotNull { child ->
                        val key = child.key ?: return@mapNotNull null
                        val status = child.child("status").getValue(String::class.java)
                        if (status !in terminalStatuses) return@mapNotNull null
                        "$path/$key" to null
                    }.toMap()
                    if (updates.isNotEmpty()) database.updateChildren(updates)
                }

                override fun onCancelled(error: DatabaseError) = Unit
            })
    }

    private fun cleanupMessages(deviceId: String, now: Long) {
        val path = FirebasePaths.deviceMessages(deviceId)
        database.child(path)
            .orderByChild("createdAt")
            .endAt((now - MESSAGE_RETENTION_MS).toDouble())
            .limitToFirst(CLEANUP_BATCH_SIZE)
            .addListenerForSingleValueEvent(object : ValueEventListener {
                override fun onDataChange(snapshot: DataSnapshot) {
                    val updates = snapshot.children.mapNotNull { child ->
                        val key = child.key ?: return@mapNotNull null
                        "$path/$key" to null
                    }.toMap()
                    if (updates.isNotEmpty()) database.updateChildren(updates)
                }

                override fun onCancelled(error: DatabaseError) = Unit
            })
    }

    private fun cleanupTamperEvents(deviceId: String, nowMs: Long) {
        val path = FirebasePaths.deviceTamperEvents(deviceId)
        database.child(path)
            .orderByChild("createdAt")
            .endAt((nowMs - TAMPER_RETENTION_MS).toDouble())
            .limitToFirst(CLEANUP_BATCH_SIZE)
            .addListenerForSingleValueEvent(object : ValueEventListener {
                override fun onDataChange(snapshot: DataSnapshot) {
                    val updates = snapshot.children.mapNotNull { child ->
                        val key = child.key ?: return@mapNotNull null
                        "$path/$key" to null
                    }.toMap()
                    if (updates.isNotEmpty()) database.updateChildren(updates)
                }

                override fun onCancelled(error: DatabaseError) = Unit
            })
    }

    private companion object {
        const val TERMINAL_RETENTION_MS = 7L * 24 * 60 * 60_000
        const val MESSAGE_RETENTION_MS = 7L * 24 * 60 * 60_000
        const val TAMPER_RETENTION_MS = 30L * 24 * 60 * 60_000
        const val CLEANUP_BATCH_SIZE = 100
    }
}
