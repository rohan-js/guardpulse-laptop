package com.guardpulse.parentcontrol.parent

import android.util.Log
import com.google.firebase.database.DataSnapshot
import com.google.firebase.database.DatabaseError
import com.google.firebase.database.DatabaseReference
import com.google.firebase.database.ValueEventListener
import com.guardpulse.parentcontrol.shared.FirebasePaths
import com.guardpulse.parentcontrol.shared.FirebaseServerClock
import com.guardpulse.parentcontrol.shared.PolicyConstants

internal data class RetentionCandidate(
    val key: String,
    val status: String? = null,
    val createdAt: Long = 0L,
    val terminalAt: Long? = null
)

internal fun selectTerminalCleanupUpdates(
    path: String,
    candidates: List<RetentionCandidate>,
    cutoff: Long,
    terminalStatuses: Set<String>
): Map<String, Any?> = candidates.mapNotNull { candidate ->
    if (candidate.status !in terminalStatuses) return@mapNotNull null
    val effectiveTerminalAt = candidate.terminalAt?.takeIf { it > 0L } ?: candidate.createdAt
    if (effectiveTerminalAt > cutoff) return@mapNotNull null
    "$path/${candidate.key}" to null
}.toMap()

internal fun selectTamperCleanupUpdates(
    path: String,
    candidates: List<RetentionCandidate>,
    now: Long,
    maxEvents: Int = ParentRetentionCleaner.MAX_TAMPER_EVENTS,
    retentionMs: Long = ParentRetentionCleaner.TAMPER_RETENTION_MS
): Map<String, Any?> {
    val newestFirst = candidates.sortedByDescending { it.createdAt }
    return newestFirst.mapIndexedNotNull { index, candidate ->
        if (index < maxEvents && candidate.createdAt >= now - retentionMs) {
            null
        } else {
            "$path/${candidate.key}" to null
        }
    }.toMap()
}

internal fun selectMessageCleanupUpdates(
    path: String,
    candidates: List<RetentionCandidate>,
    cutoff: Long
): Map<String, Any?> = candidates.mapNotNull { candidate ->
    if (candidate.createdAt <= 0L || candidate.createdAt > cutoff) return@mapNotNull null
    "$path/${candidate.key}" to null
}.toMap()

class ParentRetentionCleaner(
    private val database: DatabaseReference,
    private val serverClock: FirebaseServerClock = FirebaseServerClock()
) {
    private val cleanedDevices = mutableSetOf<String>()
    private val cleanedNonOwnerDevices = mutableSetOf<String>()

    fun clearSessionCache() {
        cleanedDevices.clear()
        cleanedNonOwnerDevices.clear()
    }

    private fun markDeviceDirty(deviceId: String) {
        cleanedDevices.remove(deviceId)
        cleanedNonOwnerDevices.remove(deviceId)
    }

    fun cleanup(
        deviceId: String,
        now: Long = serverClock.now(),
        isOwner: Boolean = true
    ) {
        if (deviceId in cleanedDevices) return
        if (!isOwner && !cleanedNonOwnerDevices.add(deviceId)) return
        val wasNonOwnerCleaned = isOwner && cleanedNonOwnerDevices.remove(deviceId)
        if (isOwner) {
            cleanedDevices.add(deviceId)
        }
        if (!wasNonOwnerCleaned) {
            cleanupTerminalPage(
                deviceId = deviceId,
                path = FirebasePaths.deviceCommands(deviceId),
                cutoff = now - TERMINAL_RETENTION_MS,
                terminalStatuses = setOf(
                    PolicyConstants.COMMAND_DONE,
                    PolicyConstants.COMMAND_FAILED,
                    PolicyConstants.COMMAND_EXPIRED
                ),
                terminalTimestampField = "completedAt"
            )
            cleanupTerminalPage(
                deviceId = deviceId,
                path = FirebasePaths.deviceUnlockRequests(deviceId),
                cutoff = now - TERMINAL_RETENTION_MS,
                terminalStatuses = setOf(
                    PolicyConstants.UNLOCK_APPROVED,
                    PolicyConstants.UNLOCK_DENIED,
                    PolicyConstants.UNLOCK_EXPIRED
                ),
                terminalTimestampField = "updatedAt"
            )
            cleanupMessagesPage(
                deviceId = deviceId,
                path = FirebasePaths.deviceMessages(deviceId),
                cutoff = now - MESSAGE_RETENTION_MS
            )
        }
        if (isOwner) {
            cleanupTamperEvents(deviceId, now)
        }
    }

    /**
     * Retention is "7 days after reaching a terminal state", not after creation:
     * the createdAt-ordered query only bounds the candidate set (it is the
     * declared index), and each row is then filtered on its terminal timestamp —
     * completedAt for commands, updatedAt for unlock requests — falling back to
     * createdAt only for rows old enough to predate that field.
     *
     * Paginates oldest-first in batches of [CLEANUP_PAGE_SIZE] so >100
     * non-terminal rows do not stall cleanup of older terminal rows behind them.
     */
    private fun cleanupTerminalPage(
        deviceId: String,
        path: String,
        cutoff: Long,
        terminalStatuses: Set<String>,
        terminalTimestampField: String,
        cursorCreatedAt: Long? = null,
        cursorKey: String? = null,
        page: Int = 0
    ) {
        val baseQuery = database.child(path).orderByChild("createdAt")
        val hasCursor = cursorCreatedAt != null && cursorKey != null
        val limit = if (hasCursor) CLEANUP_PAGE_SIZE + 1 else CLEANUP_PAGE_SIZE
        val query = if (hasCursor) {
            baseQuery.startAt(cursorCreatedAt!!.toDouble(), cursorKey)
                .endAt(cutoff.toDouble())
                .limitToFirst(limit)
        } else {
            baseQuery.endAt(cutoff.toDouble())
                .limitToFirst(limit)
        }
        query.addListenerForSingleValueEvent(object : ValueEventListener {
            override fun onDataChange(snapshot: DataSnapshot) {
                val children = snapshot.children.toList()
                val pageChildren = if (hasCursor) {
                    children.filterNot { it.key == cursorKey }
                } else {
                    children
                }
                val candidates = pageChildren.mapNotNull { child ->
                    val key = child.key ?: return@mapNotNull null
                    RetentionCandidate(
                        key = key,
                        status = child.child("status").getValue(String::class.java),
                        createdAt = child.child("createdAt").getValue(Long::class.java) ?: 0L,
                        terminalAt = child.child(terminalTimestampField).getValue(Long::class.java)
                    )
                }
                val updates = selectTerminalCleanupUpdates(path, candidates, cutoff, terminalStatuses)
                if (updates.isNotEmpty()) {
                    database.updateChildren(updates)
                        .addOnFailureListener { err ->
                            Log.w(TAG, "Terminal cleanup write failed for $path: ${err.message}")
                            markDeviceDirty(deviceId)
                        }
                }
                if (children.size >= limit && page + 1 < MAX_SCAN_PAGES) {
                    val last = children.lastOrNull() ?: return
                    val lastKey = last.key ?: return
                    val lastCreatedAt = last.child("createdAt").getValue(Long::class.java) ?: return
                    cleanupTerminalPage(
                        deviceId = deviceId,
                        path = path,
                        cutoff = cutoff,
                        terminalStatuses = terminalStatuses,
                        terminalTimestampField = terminalTimestampField,
                        cursorCreatedAt = lastCreatedAt,
                        cursorKey = lastKey,
                        page = page + 1
                    )
                }
            }

            override fun onCancelled(error: DatabaseError) {
                Log.w(TAG, "Terminal cleanup cancelled for $path: ${error.message} (code=${error.code})")
                if (error.code != DatabaseError.PERMISSION_DENIED) {
                    markDeviceDirty(deviceId)
                }
            }
        })
    }

    private fun cleanupMessagesPage(
        deviceId: String,
        path: String,
        cutoff: Long,
        cursorCreatedAt: Long? = null,
        cursorKey: String? = null,
        page: Int = 0
    ) {
        val baseQuery = database.child(path).orderByChild("createdAt")
        val hasCursor = cursorCreatedAt != null && cursorKey != null
        val limit = if (hasCursor) CLEANUP_PAGE_SIZE + 1 else CLEANUP_PAGE_SIZE
        val query = if (hasCursor) {
            baseQuery.startAt(cursorCreatedAt!!.toDouble(), cursorKey)
                .endAt(cutoff.toDouble())
                .limitToFirst(limit)
        } else {
            baseQuery.endAt(cutoff.toDouble())
                .limitToFirst(limit)
        }
        query.addListenerForSingleValueEvent(object : ValueEventListener {
            override fun onDataChange(snapshot: DataSnapshot) {
                val children = snapshot.children.toList()
                val pageChildren = if (hasCursor) {
                    children.filterNot { it.key == cursorKey }
                } else {
                    children
                }
                val candidates = pageChildren.mapNotNull { child ->
                    val key = child.key ?: return@mapNotNull null
                    RetentionCandidate(
                        key = key,
                        createdAt = child.child("createdAt").getValue(Long::class.java) ?: 0L
                    )
                }
                val updates = selectMessageCleanupUpdates(path, candidates, cutoff)
                if (updates.isNotEmpty()) {
                    database.updateChildren(updates)
                        .addOnFailureListener { err ->
                            Log.w(TAG, "Message cleanup write failed for $path: ${err.message}")
                            markDeviceDirty(deviceId)
                        }
                }
                if (children.size >= limit && page + 1 < MAX_SCAN_PAGES) {
                    val last = children.lastOrNull() ?: return
                    val lastKey = last.key ?: return
                    val lastCreatedAt = last.child("createdAt").getValue(Long::class.java) ?: return
                    cleanupMessagesPage(
                        deviceId = deviceId,
                        path = path,
                        cutoff = cutoff,
                        cursorCreatedAt = lastCreatedAt,
                        cursorKey = lastKey,
                        page = page + 1
                    )
                }
            }

            override fun onCancelled(error: DatabaseError) {
                Log.w(TAG, "Message cleanup cancelled for $path: ${error.message} (code=${error.code})")
                if (error.code != DatabaseError.PERMISSION_DENIED) {
                    markDeviceDirty(deviceId)
                }
            }
        })
    }

    private fun cleanupTamperEvents(deviceId: String, now: Long) {
        val path = FirebasePaths.deviceTamperEvents(deviceId)
        val expiredCutoff = now - TAMPER_RETENTION_MS
        cleanupExpiredTamperPage(deviceId, path, expiredCutoff)

        database.child(path)
            .orderByChild("createdAt")
            .limitToLast(TAMPER_QUERY_LIMIT)
            .addListenerForSingleValueEvent(object : ValueEventListener {
                override fun onDataChange(snapshot: DataSnapshot) {
                    val candidates = snapshot.children.mapNotNull { child ->
                        val key = child.key ?: return@mapNotNull null
                        RetentionCandidate(
                            key = key,
                            createdAt = child.child("createdAt").getValue(Long::class.java) ?: 0L
                        )
                    }
                    val updates = selectTamperCleanupUpdates(path, candidates, now)
                    if (updates.isNotEmpty()) {
                        database.updateChildren(updates)
                            .addOnFailureListener { err ->
                                Log.w(TAG, "Tamper cleanup write failed for $path: ${err.message}")
                                markDeviceDirty(deviceId)
                            }
                    }
                }

                override fun onCancelled(error: DatabaseError) {
                    Log.w(TAG, "Tamper cleanup cancelled for $path: ${error.message} (code=${error.code})")
                    if (error.code != DatabaseError.PERMISSION_DENIED) {
                        markDeviceDirty(deviceId)
                    }
                }
            })
    }

    private fun cleanupExpiredTamperPage(
        deviceId: String,
        path: String,
        expiredCutoff: Long,
        cursorCreatedAt: Long? = null,
        cursorKey: String? = null,
        page: Int = 0
    ) {
        val baseQuery = database.child(path).orderByChild("createdAt")
        val hasCursor = cursorCreatedAt != null && cursorKey != null
        val limit = if (hasCursor) CLEANUP_PAGE_SIZE + 1 else CLEANUP_PAGE_SIZE
        val query = if (hasCursor) {
            baseQuery.startAt(cursorCreatedAt!!.toDouble(), cursorKey)
                .endAt(expiredCutoff.toDouble())
                .limitToFirst(limit)
        } else {
            baseQuery.endAt(expiredCutoff.toDouble())
                .limitToFirst(limit)
        }
        query.addListenerForSingleValueEvent(object : ValueEventListener {
            override fun onDataChange(snapshot: DataSnapshot) {
                val children = snapshot.children.toList()
                val pageChildren = if (hasCursor) {
                    children.filterNot { it.key == cursorKey }
                } else {
                    children
                }
                val updates = pageChildren.mapNotNull { child ->
                    val key = child.key ?: return@mapNotNull null
                    "$path/$key" to null
                }.toMap()
                if (updates.isNotEmpty()) {
                    database.updateChildren(updates)
                        .addOnFailureListener { err ->
                            Log.w(TAG, "Expired tamper cleanup write failed for $path: ${err.message}")
                            markDeviceDirty(deviceId)
                        }
                }
                if (children.size >= limit && page + 1 < MAX_SCAN_PAGES) {
                    val last = children.lastOrNull() ?: return
                    val lastKey = last.key ?: return
                    val lastCreatedAt = last.child("createdAt").getValue(Long::class.java) ?: return
                    cleanupExpiredTamperPage(
                        deviceId = deviceId,
                        path = path,
                        expiredCutoff = expiredCutoff,
                        cursorCreatedAt = lastCreatedAt,
                        cursorKey = lastKey,
                        page = page + 1
                    )
                }
            }

            override fun onCancelled(error: DatabaseError) {
                Log.w(TAG, "Expired tamper cleanup cancelled for $path: ${error.message} (code=${error.code})")
                if (error.code != DatabaseError.PERMISSION_DENIED) {
                    markDeviceDirty(deviceId)
                }
            }
        })
    }

    companion object {
        private const val TAG = "ParentRetentionCleaner"
        const val TERMINAL_RETENTION_MS = 7L * 24 * 60 * 60_000
        const val MESSAGE_RETENTION_MS = 7L * 24 * 60 * 60_000
        const val TAMPER_RETENTION_MS = 30L * 24 * 60 * 60_000
        const val MAX_TAMPER_EVENTS = 200
        const val TAMPER_QUERY_LIMIT = 250
        const val CLEANUP_PAGE_SIZE = 50
        const val MAX_SCAN_PAGES = 10
    }
}
