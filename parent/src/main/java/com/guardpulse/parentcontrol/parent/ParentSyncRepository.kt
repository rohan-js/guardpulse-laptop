package com.guardpulse.parentcontrol.parent

import android.os.Handler
import android.os.Looper
import com.google.firebase.database.DataSnapshot
import com.google.firebase.database.DatabaseError
import com.google.firebase.database.DatabaseReference
import com.google.firebase.database.Query
import com.google.firebase.database.ValueEventListener
import com.guardpulse.parentcontrol.shared.BrowserProtectionInfo
import com.guardpulse.parentcontrol.shared.ControlPin
import com.guardpulse.parentcontrol.shared.ControlProtocol
import com.guardpulse.parentcontrol.shared.ControlSnapshotV2
import com.guardpulse.parentcontrol.shared.FirebasePaths
import com.guardpulse.parentcontrol.shared.PackageKeys
import com.guardpulse.parentcontrol.shared.PinHasher
import com.guardpulse.parentcontrol.shared.PolicyConstants
import com.guardpulse.parentcontrol.shared.SyncAppliedRevision
import com.guardpulse.parentcontrol.shared.SyncRuntimeState

class ParentSyncRepository(
    private val database: DatabaseReference,
    private val nowProvider: () -> Long = { System.currentTimeMillis() }
) {
    interface DeviceObserver {
        fun onApps(value: Map<String, ParentApp>)
        fun onPolicies(value: Map<String, ParentPolicy>)
        fun onModes(value: List<ParentMode>)
        fun onActiveMode(value: ActiveMode)
        fun onSafeMode(value: SafeModeState)
        fun onPin(value: ControlPin?)
        fun onStates(value: Map<String, ParentState>)
        fun onSecurity(value: SecurityRuntime)
        fun onUnlockRequests(value: List<UnlockRequest>)
        fun onTamperEvents(value: List<TamperEvent>)
        fun onCommands(value: List<ParentCommand>)
        fun onActivityCurrent(value: DeviceActivity?)
        fun onActivityHistory(value: List<ActivityHistoryEntry>)
        fun onDesiredRevision(snapshot: DataSnapshot)
        fun onAppliedRevision(value: SyncAppliedRevision)
        fun onSyncRuntime(value: SyncRuntimeState)
        fun onControlV2(
            availability: ControlAvailability,
            value: ControlSnapshotV2?,
            error: String? = null
        )
        fun onBrowser(value: BrowserState?)
        fun onCustomSites(value: List<String>)
        fun onCoOwners(value: List<String>)
        fun onCoOwnerEntries(value: List<CoOwnerEntry>) {}
        fun onMessages(value: List<ParentMessage>) {}
        fun onDiagnosticLogs(value: List<DiagnosticLogEntry>) {}
        fun onDiagnosticsLogs(logs: String?, updatedAt: Long?)
        fun onHardening(value: HardeningReportState?)
        fun onSnapshot(value: ScreenSnapshotState?)
        fun onDnsQueries(value: List<DnsQueryLog>)
        fun onAppVersion(version: String?)
        fun onOwnerUid(ownerUid: String?) {}
        fun onHeartbeat(
            online: Boolean,
            lastSeen: Long?,
            stoppedBy: String?,
            protectionHealthy: Boolean?,
            pinHashVersion: Int?,
            browserExtensionConnected: Boolean?
        ) {}
        fun onError(message: String)
    }

    private class Registration(
        val query: Query,
        val listener: ValueEventListener,
        private val onRemove: () -> Unit
    ) {
        fun remove() {
            query.removeEventListener(listener)
            onRemove()
        }
    }

    private val handler = Handler(Looper.getMainLooper())
    private val detailRegistrations = mutableListOf<Registration>()
    private val detailKeptSynced = mutableListOf<Query>()
    private val deviceListKeptSynced = mutableListOf<Query>()
    private var deviceRegistration: Registration? = null
    private var connectionRegistration: Registration? = null
    private val pairingRegistrations = mutableMapOf<String, Registration>()
    private val pairingExpiryMs = mutableMapOf<String, Long?>()
    private val pairingCallbacks = mutableMapOf<String, (PairRequestState?) -> Unit>()
    private val pairingErrorCallbacks = mutableMapOf<String, (String) -> Unit>()
    private var currentUid: String? = null
    private var currentDeviceId: String? = null
    private var currentDevicesCallback: ((List<ParentDevice>) -> Unit)? = null
    private var currentErrorCallback: ((String) -> Unit)? = null
    private var currentObserver: DeviceObserver? = null
    private var retryDelayMs = INITIAL_RETRY_MS
    private val retryRunnable = Runnable(::reattach)
    private val retentionCleaner = ParentRetentionCleaner(database)

    fun clearRetentionSessionCache() {
        retentionCleaner.clearSessionCache()
    }

    fun observeConnection(onConnected: (Boolean) -> Unit) {
        connectionRegistration?.remove()
        connectionRegistration = register(database.root.child(".info/connected"), false, onError = {}) { snapshot ->
            onConnected(snapshot.getValue(Boolean::class.java) ?: false)
        }
    }

    fun observeDevices(
        uid: String,
        onDevices: (List<ParentDevice>) -> Unit,
        onError: (String) -> Unit
    ) {
        currentUid = uid
        currentDevicesCallback = onDevices
        currentErrorCallback = onError
        attachDeviceList()
    }

    fun observeDevice(deviceId: String, observer: DeviceObserver) {
        clearDeviceDetails()
        currentDeviceId = deviceId
        currentObserver = observer
        attachDeviceDetails()
    }

    fun clearSelectedDevice() {
        clearDeviceDetails()
    }

    fun refresh() {
        retryDelayMs = INITIAL_RETRY_MS
        reattach()
    }

    fun observePairRequest(
        deviceId: String,
        requestId: String,
        onValue: (PairRequestState?) -> Unit,
        onError: (String) -> Unit
    ) {
        val key = "$deviceId/$requestId"
        pairingRegistrations[key]?.remove()
        pairingCallbacks[key] = onValue
        pairingErrorCallbacks[key] = onError
        pairingRegistrations[key] = register(
            database.child(FirebasePaths.pairRequest(deviceId, requestId)),
            keepSynced = false,
            onError = onError,
            debounceMs = 0L
        ) { snapshot ->
            val state = if (!snapshot.exists()) null else PairRequestState(
                deviceId = deviceId,
                requestId = requestId,
                status = snapshot.child("status").getValue(String::class.java)
                    ?: PolicyConstants.COMMAND_PENDING,
                createdAt = snapshot.child("createdAt").getValue(Long::class.java),
                expiresAt = snapshot.child("expiresAt").getValue(Long::class.java),
                error = snapshot.child("error").getValue(String::class.java)
            )
            pairingExpiryMs[key] = state?.expiresAt
            onValue(state)
        }
    }

    fun clearPairRequestObserver() {
        pairingRegistrations.values.forEach { it.remove() }
        pairingRegistrations.clear()
        pairingCallbacks.clear()
        pairingErrorCallbacks.clear()
        pairingExpiryMs.clear()
    }

    fun clearPairRequestObserver(deviceId: String, requestId: String) {
        val key = "$deviceId/$requestId"
        pairingRegistrations.remove(key)?.remove()
        pairingExpiryMs.remove(key)
        pairingCallbacks.remove(key)
        pairingErrorCallbacks.remove(key)
    }

    /** Delete pair requests that expired over 10 minutes ago, then drop their observers. */
    fun expirePairRequests(deviceId: String, now: Long = nowProvider()) {
        val stale = pairingExpiryMs.filter { (key, expiresAt) ->
            key.startsWith("$deviceId/") && expiresAt != null && now - expiresAt > PolicyConstants.PAIRING_TTL_MS
        }.keys.toList()
        stale.forEach { key ->
            val requestId = key.substringAfter("/")
            database.child(FirebasePaths.pairRequest(deviceId, requestId)).removeValue()
            pairingRegistrations.remove(key)?.remove()
            pairingExpiryMs.remove(key)
            pairingCallbacks.remove(key)
            pairingErrorCallbacks.remove(key)
        }
    }

    fun close() {
        handler.removeCallbacksAndMessages(null)
        deviceRegistration?.remove()
        deviceRegistration = null
        deviceListKeptSynced.forEach { it.keepSynced(false) }
        deviceListKeptSynced.clear()
        connectionRegistration?.remove()
        connectionRegistration = null
        clearPairRequestObserver()
        clearDeviceDetails()
        currentUid = null
        currentDeviceId = null
        currentObserver = null
    }

    private fun attachDeviceList() {
        val uid = currentUid ?: return
        val callback = currentDevicesCallback ?: return
        deviceRegistration?.remove()
        deviceListKeptSynced.forEach { it.keepSynced(false) }
        deviceListKeptSynced.clear()
        val ref = database.child(FirebasePaths.userDevices(uid))
        deviceRegistration = register(
            ref,
            keepSynced = true,
            onError = currentErrorCallback ?: {},
            keptSyncedList = deviceListKeptSynced
        ) { snapshot ->
            retryDelayMs = INITIAL_RETRY_MS
            callback(snapshot.children.mapNotNull { child ->
                val deviceId = child.child("deviceId").getValue(String::class.java)
                    ?: child.key
                    ?: return@mapNotNull null
                ParentDevice(
                    deviceId = deviceId,
                    label = child.child("label").getValue(String::class.java) ?: deviceId,
                    lastSeen = child.child("lastSeen").getValue(Long::class.java),
                    online = child.child("online").getValue(Boolean::class.java) ?: false,
                    enforcementMode = child.child("enforcementMode").getValue(String::class.java)
                        ?: PolicyConstants.ENFORCEMENT_UNPROTECTED,
                    protectionHealthy = child.child("protectionHealthy").getValue(Boolean::class.java) ?: false,
                    platform = child.child("platform").getValue(String::class.java)
                        ?: PolicyConstants.PLATFORM_WINDOWS,
                    stoppedBy = child.child("stoppedBy").getValue(String::class.java),
                    appVersion = child.child("appVersion").getValue(String::class.java)
                )
            })
        }
    }

    private fun attachDeviceDetails() {
        val deviceId = currentDeviceId ?: return
        val observer = currentObserver ?: return
        var cleanupStarted = false

        observe(FirebasePaths.deviceMeta(deviceId), observer, keepSynced = false) { snapshot ->
            val ownerUid = snapshot.child("ownerUid").getValue(String::class.java)
            observer.onAppVersion(snapshot.child("appVersion").getValue(String::class.java))
            observer.onOwnerUid(ownerUid)
            if (!cleanupStarted) {
                cleanupStarted = true
                val isOwner = ownerUid != null && ownerUid == currentUid
                retentionCleaner.cleanup(deviceId, nowProvider(), isOwner = isOwner)
            }
        }
        observe(FirebasePaths.deviceHeartbeat(deviceId), observer, keepSynced = false, debounceMs = 0L) { snapshot ->
            if (!snapshot.exists()) return@observe
            val online = snapshot.child("online").getValue(Boolean::class.java) ?: false
            val lastSeen = snapshot.child("lastSeen").getValue(Long::class.java)
            val stoppedBy = snapshot.child("stoppedBy").getValue(String::class.java)
            val protectionHealthy = snapshot.child("protectionHealthy").getValue(Boolean::class.java)
            val pinHashVersion = snapshot.child("pinHashVersion").getValue(Long::class.java)?.toInt()
            val browserExtensionConnected = snapshot.child("browserExtensionConnected").getValue(Boolean::class.java)
            observer.onHeartbeat(
                online = online,
                lastSeen = lastSeen,
                stoppedBy = stoppedBy,
                protectionHealthy = protectionHealthy,
                pinHashVersion = pinHashVersion,
                browserExtensionConnected = browserExtensionConnected
            )
        }
        observe(FirebasePaths.deviceApps(deviceId), observer) { snapshot ->
            observer.onApps(snapshot.children.mapNotNull { child ->
                val packageName = child.packageName() ?: return@mapNotNull null
                if (packageName in PolicyConstants.deprecatedVirtualPolicyPackages) return@mapNotNull null
                packageName to ParentApp(
                    packageName = packageName,
                    label = child.child("label").getValue(String::class.java) ?: packageName,
                    blockable = child.child("blockable").getValue(Boolean::class.java) ?: false,
                    protectedReason = child.child("protectedReason").getValue(String::class.java)
                )
            }.toMap())
        }
        observe(FirebasePaths.devicePolicyApps(deviceId), observer) { snapshot ->
            observer.onPolicies(snapshot.children.mapNotNull { child ->
                val packageName = child.packageName() ?: return@mapNotNull null
                packageName to child.parentPolicy()
            }.toMap())
        }
        observe(FirebasePaths.devicePolicyModes(deviceId), observer) { snapshot ->
            observer.onModes(snapshot.children.mapNotNull { modeSnapshot ->
                val modeId = modeSnapshot.child("modeId").getValue(String::class.java)
                    ?: modeSnapshot.key
                    ?: return@mapNotNull null
                ParentMode(
                    modeId = modeId,
                    name = modeSnapshot.child("name").getValue(String::class.java) ?: "Mode",
                    appPolicies = modeSnapshot.child("apps").children.mapNotNull appRule@ { child ->
                        val packageName = child.packageName() ?: return@appRule null
                        packageName to child.parentPolicy()
                    }.toMap(),
                    createdAt = modeSnapshot.child("createdAt").getValue(Long::class.java),
                    updatedAt = modeSnapshot.child("updatedAt").getValue(Long::class.java)
                )
            }.sortedBy { it.name.lowercase() })
        }
        observe(FirebasePaths.devicePolicyActiveMode(deviceId), observer) { snapshot ->
            observer.onActiveMode(
                ActiveMode(
                    modeId = snapshot.child("modeId").getValue(String::class.java),
                    modeName = snapshot.child("modeName").getValue(String::class.java),
                    activatedAt = snapshot.child("activatedAt").getValue(Long::class.java)
                )
            )
        }
        observe(FirebasePaths.deviceSecuritySafeMode(deviceId), observer) { snapshot ->
            observer.onSafeMode(
                SafeModeState(
                    enabled = snapshot.child("enabled").getValue(Boolean::class.java) ?: false,
                    until = snapshot.child("until").getValue(Long::class.java),
                    startedAt = snapshot.child("startedAt").getValue(Long::class.java),
                    startedBy = snapshot.child("startedBy").getValue(String::class.java)
                )
            )
        }
        observe(FirebasePaths.deviceSecurityPin(deviceId), observer) { snapshot ->
            val salt = snapshot.child("salt").getValue(String::class.java)
            val hash = snapshot.child("hash").getValue(String::class.java)
            observer.onPin(
                if (!salt.isNullOrBlank() && !hash.isNullOrBlank()) {
                    ControlPin(
                        salt = salt,
                        hash = hash,
                        version = snapshot.child("version").getValue(Long::class.java)?.toInt()
                            ?: PinHasher.LEGACY_VERSION,
                        algorithm = snapshot.child("algorithm").getValue(String::class.java),
                        iterations = snapshot.child("iterations").getValue(Long::class.java)?.toInt(),
                        updatedAt = snapshot.child("updatedAt").getValue(Long::class.java)
                    )
                } else {
                    null
                }
            )
        }
        observe(FirebasePaths.deviceStateApps(deviceId), observer) { snapshot ->
            observer.onStates(snapshot.children.mapNotNull { child ->
                val packageName = child.packageName() ?: return@mapNotNull null
                packageName to child.parentState()
            }.toMap())
        }
        observe(FirebasePaths.deviceBrowserStatePath(deviceId), observer) { snapshot ->
            val map = snapshot.value as? Map<Any?, Any?> ?: emptyMap()
            observer.onBrowser(BrowserState.fromMap(map))
        }
        observe(FirebasePaths.deviceCustomSitesPath(deviceId), observer) { snapshot ->
            val domains = snapshot.children.mapNotNull { it.getValue(String::class.java) }
            observer.onCustomSites(domains)
        }
        observe(FirebasePaths.deviceCoOwners(deviceId), observer, keepSynced = false) { snapshot ->
            val entries = snapshot.children.mapNotNull { child ->
                if (child.value == true) {
                    val uid = child.key ?: return@mapNotNull null
                    CoOwnerEntry(uid = uid)
                } else if (child.value == false || child.value == null) {
                    null
                } else {
                    val uid = child.child("uid").getValue(String::class.java)
                        ?: child.key
                        ?: return@mapNotNull null
                    CoOwnerEntry(
                        uid = uid,
                        email = child.child("email").getValue(String::class.java),
                        label = child.child("label").getValue(String::class.java),
                        addedAt = child.child("addedAt").getValue(Long::class.java)
                    )
                }
            }.sortedBy { it.uid }
            observer.onCoOwners(entries.map { it.uid })
            observer.onCoOwnerEntries(entries)
        }
        observe(
            database.child(FirebasePaths.deviceMessages(deviceId))
                .orderByChild("createdAt")
                .limitToLast(20),
            observer,
            keepSynced = false
        ) { snapshot ->
            observer.onMessages(snapshot.children.mapNotNull { child ->
                val text = child.child("text").getValue(String::class.java) ?: return@mapNotNull null
                val sender = child.child("sentBy").getValue(String::class.java)
                ParentMessage(
                    messageId = child.child("messageId").getValue(String::class.java)
                        ?: child.key
                        ?: return@mapNotNull null,
                    text = text,
                    sentBy = sender,
                    senderUid = sender,
                    createdAt = child.child("createdAt").getValue(Long::class.java)
                )
            }.sortedByDescending { it.createdAt ?: 0L })
        }
        observe(FirebasePaths.deviceDiagnosticsLogs(deviceId), observer, keepSynced = false) { snapshot ->
            if (!snapshot.exists()) {
                observer.onDiagnosticsLogs(null, null)
                observer.onDiagnosticLogs(emptyList())
            } else {
                val logs = snapshot.child("logs").getValue(String::class.java)
                val updatedAt = snapshot.child("updatedAt").getValue(Long::class.java)
                observer.onDiagnosticsLogs(logs, updatedAt)
                if (logs != null) {
                    val lines = logs.lineSequence()
                        .map { it.trim() }
                        .filter { it.isNotEmpty() }
                        .toList()
                    val entries = lines.mapIndexed { idx, line ->
                        val level = when {
                            line.contains("[ERROR]", ignoreCase = true) || line.startsWith("E/") -> "ERROR"
                            line.contains("[WARN]", ignoreCase = true) || line.startsWith("W/") -> "WARN"
                            else -> "INFO"
                        }
                        DiagnosticLogEntry(
                            id = "log-$idx",
                            level = level,
                            tag = "Laptop",
                            message = line,
                            timestamp = updatedAt
                        )
                    }.reversed()
                    observer.onDiagnosticLogs(entries)
                } else {
                    observer.onDiagnosticLogs(snapshot.children.mapNotNull { child ->
                        val msg = child.child("message").getValue(String::class.java) ?: return@mapNotNull null
                        DiagnosticLogEntry(
                            id = child.key ?: return@mapNotNull null,
                            level = child.child("level").getValue(String::class.java) ?: "INFO",
                            tag = child.child("tag").getValue(String::class.java) ?: "",
                            message = msg,
                            timestamp = child.child("timestamp").getValue(Long::class.java)
                        )
                    }.sortedByDescending { it.timestamp ?: 0L })
                }
            }
        }
        observe(FirebasePaths.deviceDiagnosticsHardening(deviceId), observer, keepSynced = false) { snapshot ->
            if (!snapshot.exists()) {
                observer.onHardening(null)
            } else {
                val adaptersNode = snapshot.child("vpnAdapters")
                val adapters = when {
                    adaptersNode.hasChildren() -> adaptersNode.children.mapNotNull { it.getValue(String::class.java) }
                    adaptersNode.value is String -> listOfNotNull(adaptersNode.getValue(String::class.java)?.takeIf { it.isNotBlank() })
                    else -> emptyList()
                }
                observer.onHardening(
                    HardeningReportState(
                        bitlocker = snapshot.child("bitlocker").getValue(Boolean::class.java) ?: false,
                        secureBoot = snapshot.child("secureBoot").getValue(Boolean::class.java) ?: false,
                        uacEnabled = snapshot.child("uacEnabled").getValue(Boolean::class.java) ?: false,
                        standardAccount = snapshot.child("standardAccount").getValue(Boolean::class.java) ?: false,
                        vpnAdapters = adapters,
                        score = snapshot.child("score").getValue(Long::class.java)?.toInt() ?: 0,
                        updatedAt = snapshot.child("updatedAt").getValue(Long::class.java)
                    )
                )
            }
        }
        observe(FirebasePaths.deviceDiagnosticsSnapshot(deviceId), observer, keepSynced = false) { snapshot ->
            if (!snapshot.exists()) {
                observer.onSnapshot(null)
            } else {
                val imageBase64 = snapshot.child("imageBase64").getValue(String::class.java).orEmpty()
                val capturedAt = snapshot.child("capturedAt").getValue(Long::class.java) ?: 0L
                val expiresAt = snapshot.child("expiresAt").getValue(Long::class.java) ?: 0L
                val flatEnc = snapshot.child("enc").getValue(String::class.java).orEmpty()
                val flatIv = snapshot.child("iv").getValue(String::class.java).orEmpty()
                val flatEpk = snapshot.child("epk").getValue(String::class.java).orEmpty()
                val flatKid = snapshot.child("kid").getValue(String::class.java)
                val flatAlg = snapshot.child("alg").getValue(String::class.java)
                val flatV = snapshot.child("v").getValue(Long::class.java)?.toInt() ?: 1
                val envNode = snapshot.child("envelope")
                val envelope = when {
                    flatEnc.isNotBlank() && flatIv.isNotBlank() && flatEpk.isNotBlank() -> {
                        SnapshotEnvelope(
                            version = flatV,
                            ephemeralPublicKeyBase64 = flatEpk,
                            nonceBase64 = flatIv,
                            ciphertextBase64 = flatEnc,
                            keyId = flatKid,
                            algorithm = flatAlg
                        )
                    }
                    envNode.exists() -> {
                        val epk = envNode.child("ephemeralPublicKey").getValue(String::class.java).orEmpty()
                        val nonce = envNode.child("nonce").getValue(String::class.java).orEmpty()
                        val ct = envNode.child("ciphertext").getValue(String::class.java).orEmpty()
                        if (epk.isNotBlank() && nonce.isNotBlank() && ct.isNotBlank()) {
                            SnapshotEnvelope(
                                version = envNode.child("v").getValue(Long::class.java)?.toInt() ?: 1,
                                ephemeralPublicKeyBase64 = epk,
                                nonceBase64 = nonce,
                                ciphertextBase64 = ct
                            )
                        } else null
                    }
                    else -> null
                }
                observer.onSnapshot(
                    if (imageBase64.isNotBlank() || envelope != null) {
                        ScreenSnapshotState(
                            imageBase64 = imageBase64,
                            capturedAt = capturedAt,
                            expiresAt = expiresAt,
                            encryptedEnvelope = envelope
                        )
                    } else {
                        null
                    }
                )
            }
        }
        observe(
            database.child(FirebasePaths.deviceDiagnosticsDnsQueries(deviceId)).limitToLast(50),
            observer,
            keepSynced = false
        ) { snapshot ->
            val queries = snapshot.children.mapNotNull { child ->
                val domain = child.child("domain").getValue(String::class.java) ?: return@mapNotNull null
                DnsQueryLog(
                    id = child.key ?: domain,
                    domain = domain,
                    blocked = child.child("blocked").getValue(Boolean::class.java) ?: false,
                    timestampMs = child.child("timestampMs").getValue(Long::class.java) ?: 0L
                )
            }.sortedByDescending { it.timestampMs }
            observer.onDnsQueries(queries)
        }
        observe(FirebasePaths.deviceSecurityRuntime(deviceId), observer) { snapshot ->
            observer.onSecurity(snapshot.securityRuntime())
        }
        observe(
            database.child(FirebasePaths.deviceUnlockRequests(deviceId))
                .orderByChild("createdAt")
                .limitToLast(30),
            observer,
            keepSynced = false,
            debounceMs = 0L
        ) { snapshot ->
            observer.onUnlockRequests(snapshot.children.mapNotNull { child ->
                UnlockRequest(
                    requestId = child.child("requestId").getValue(String::class.java)
                        ?: child.key
                        ?: return@mapNotNull null,
                    packageName = child.child("packageName").getValue(String::class.java) ?: "",
                    reason = child.child("reason").getValue(String::class.java) ?: "",
                    status = child.child("status").getValue(String::class.java) ?: "",
                    createdAt = child.child("createdAt").getValue(Long::class.java),
                    expiresAt = child.child("expiresAt").getValue(Long::class.java),
                    updatedAt = child.child("updatedAt").getValue(Long::class.java),
                    approvalType = child.child("approvalType").getValue(String::class.java),
                    approvalDurationMs = child.child("approvalDurationMs").getValue(Long::class.java),
                    tvApplyStatus = child.child("tvApplyStatus").getValue(String::class.java),
                    tvAppliedAt = child.child("tvAppliedAt").getValue(Long::class.java),
                    note = child.child("note").getValue(String::class.java)
                )
            }.sortedByDescending { it.createdAt ?: 0L })
        }
        observe(
            database.child(FirebasePaths.deviceTamperEvents(deviceId))
                .orderByChild("createdAt")
                .limitToLast(50),
            observer,
            keepSynced = false
        ) { snapshot ->
            observer.onTamperEvents(snapshot.children.mapNotNull { child ->
                TamperEvent(
                    eventId = child.key ?: return@mapNotNull null,
                    type = child.child("type").getValue(String::class.java) ?: "",
                    message = child.child("message").getValue(String::class.java),
                    createdAt = child.child("createdAt").getValue(Long::class.java)
                )
            }.sortedByDescending { it.createdAt ?: 0L })
        }
        observe(
            database.child(FirebasePaths.deviceCommands(deviceId))
                .orderByChild("createdAt")
                .limitToLast(20),
            observer,
            keepSynced = false
        ) { snapshot ->
            observer.onCommands(snapshot.children.mapNotNull { child ->
                ParentCommand(
                    commandId = child.key ?: return@mapNotNull null,
                    type = child.child("type").getValue(String::class.java) ?: return@mapNotNull null,
                    packageName = child.child("packageName").getValue(String::class.java),
                    status = child.child("status").getValue(String::class.java)
                        ?: PolicyConstants.COMMAND_PENDING,
                    createdAt = child.child("createdAt").getValue(Long::class.java),
                    startedAt = child.child("startedAt").getValue(Long::class.java),
                    completedAt = child.child("completedAt").getValue(Long::class.java),
                    error = child.child("error").getValue(String::class.java)
                )
            }.sortedByDescending { it.createdAt ?: 0L })
        }
        observe(FirebasePaths.deviceSyncDesired(deviceId), observer, debounceMs = 0L) { snapshot ->
            observer.onDesiredRevision(snapshot)
        }
        observe(FirebasePaths.deviceSyncApplied(deviceId), observer, debounceMs = 0L) { snapshot ->
            observer.onAppliedRevision(
                SyncAppliedRevision(
                    revisionId = snapshot.child("revisionId").getValue(String::class.java),
                    status = snapshot.child("status").getValue(String::class.java),
                    appliedAt = snapshot.child("appliedAt").getValue(Long::class.java),
                    sessionId = snapshot.child("sessionId").getValue(String::class.java),
                    error = snapshot.child("error").getValue(String::class.java)
                )
            )
        }
        observe(FirebasePaths.deviceSyncRuntime(deviceId), observer) { snapshot ->
            observer.onSyncRuntime(snapshot.syncRuntime())
        }
        observe(FirebasePaths.deviceActivityCurrent(deviceId), observer) { snapshot ->
            observer.onActivityCurrent(if (snapshot.exists()) snapshot.deviceActivity() else null)
        }
        observe(
            database.child(FirebasePaths.deviceActivityHistory(deviceId))
                .orderByChild("startedAt")
                .limitToLast(500),
            observer,
            keepSynced = false
        ) { snapshot ->
            observer.onActivityHistory(snapshot.children.mapNotNull { child ->
                val id = child.child("id").getValue(String::class.java) ?: child.key
                    ?: return@mapNotNull null
                ActivityHistoryEntry(
                    id = id,
                    type = child.child("type").getValue(String::class.java) ?: "app",
                    appKey = child.child("appKey").getValue(String::class.java)
                        ?: child.child("packageName").getValue(String::class.java).orEmpty(),
                    appLabel = child.child("appLabel").getValue(String::class.java) ?: "",
                    title = child.child("title").getValue(String::class.java),
                    subtitle = child.child("subtitle").getValue(String::class.java),
                    startedAt = child.child("startedAt").getValue(Long::class.java) ?: 0L,
                    endedAt = child.child("endedAt").getValue(Long::class.java) ?: 0L,
                    lastPositionMs = child.child("lastPositionMs").getValue(Long::class.java),
                    durationMs = child.child("durationMs").getValue(Long::class.java),
                    playbackState = child.child("playbackState").getValue(String::class.java),
                    confidence = child.child("confidence").getValue(String::class.java),
                    captureSource = child.child("captureSource").getValue(String::class.java) ?: "agent",
                    url = child.child("url").getValue(String::class.java)
                )
            }.sortedByDescending { it.startedAt })
        }
        observe(FirebasePaths.deviceControlV2(deviceId), observer, debounceMs = 0L) { snapshot ->
            if (!snapshot.exists()) {
                observer.onControlV2(ControlAvailability.MISSING, null)
            } else {
                ControlProtocol.parse(snapshot)
                    .onSuccess { observer.onControlV2(ControlAvailability.VALID, it) }
                    .onFailure { error ->
                        observer.onControlV2(
                            ControlAvailability.INVALID,
                            null,
                            error.message ?: "Invalid synchronized laptop control"
                        )
                    }
            }
        }
    }

    private fun observe(
        path: String,
        observer: DeviceObserver,
        keepSynced: Boolean = true,
        debounceMs: Long = SYNC_DEBOUNCE_MS,
        onData: (DataSnapshot) -> Unit
    ) {
        val ref = database.child(path)
        observe(ref, observer, keepSynced, debounceMs, onData)
    }

    private fun observe(
        query: Query,
        observer: DeviceObserver,
        keepSynced: Boolean = true,
        debounceMs: Long = SYNC_DEBOUNCE_MS,
        onData: (DataSnapshot) -> Unit
    ) {
        detailRegistrations += register(query, keepSynced, observer::onError, detailKeptSynced, debounceMs) { snapshot ->
            retryDelayMs = INITIAL_RETRY_MS
            onData(snapshot)
        }
    }

    private fun register(
        query: Query,
        keepSynced: Boolean,
        onError: (String) -> Unit,
        keptSyncedList: MutableList<Query> = detailKeptSynced,
        debounceMs: Long = SYNC_DEBOUNCE_MS,
        onData: (DataSnapshot) -> Unit
    ): Registration {
        if (keepSynced) {
            query.keepSynced(true)
            keptSyncedList += query
        }
        // The laptop can push many writes to the same node in a short burst
        // (e.g. one PutAsync per app to state/apps, forced every ~15s).
        // Control/ack streams pass debounceMs = 0L for instant delivery; noisy
        // streams keep a short 50ms debounce to collapse bursts.
        @Suppress("REDUNDANT_INITIALIZER")
        var pending: Runnable? = null
        val listener = object : ValueEventListener {
            override fun onDataChange(snapshot: DataSnapshot) {
                if (debounceMs <= 0L) {
                    onData(snapshot)
                    return
                }
                pending?.let { handler.removeCallbacks(it) }
                pending = Runnable { onData(snapshot) }
                handler.postDelayed(pending!!, debounceMs)
            }

            override fun onCancelled(error: DatabaseError) {
                pending?.let { handler.removeCallbacks(it) }
                pending = null
                onError(error.message)
                // Do NOT tear down all 23 listeners on a single transient sub-node cancel.
            }
        }
        query.addValueEventListener(listener)
        return Registration(query, listener) {
            pending?.let { handler.removeCallbacks(it) }
        }
    }

    private fun scheduleRetry() {
        handler.removeCallbacks(retryRunnable)
        handler.postDelayed(retryRunnable, retryDelayMs)
        retryDelayMs = (retryDelayMs * 2).coerceAtMost(MAX_RETRY_MS)
    }

    private fun reattach() {
        attachDeviceList()
        currentDeviceId?.let {
            val observer = currentObserver ?: return@let
            clearDeviceDetails(clearSelection = false)
            currentObserver = observer
            currentDeviceId = it
            attachDeviceDetails()
        }
    }

    private fun clearDeviceDetails(clearSelection: Boolean = true) {
        detailRegistrations.forEach { it.remove() }
        detailRegistrations.clear()
        detailKeptSynced.forEach { it.keepSynced(false) }
        detailKeptSynced.clear()
        if (clearSelection) {
            currentDeviceId = null
            currentObserver = null
        }
    }

    private fun DataSnapshot.packageName(): String? {
        return normalizedPackageName(
            encodedKey = key,
            storedPackageName = child("packageName").getValue(String::class.java)
        )
    }

    private fun DataSnapshot.deviceActivity(): DeviceActivity = DeviceActivity(
        runtimeApp = child("runtimeApp").getValue(String::class.java).orEmpty(),
        appKey = child("appKey").getValue(String::class.java)
            ?: child("packageName").getValue(String::class.java).orEmpty(),
        appLabel = child("appLabel").getValue(String::class.java).orEmpty(),
        appStartedAt = child("appStartedAt").getValue(Long::class.java) ?: 0L,
        overlayState = child("overlayState").getValue(String::class.java) ?: "none",
        mediaAvailable = child("mediaAvailable").getValue(Boolean::class.java) ?: false,
        mediaTitle = child("mediaTitle").getValue(String::class.java),
        mediaSubtitle = child("mediaSubtitle").getValue(String::class.java),
        playbackState = child("playbackState").getValue(String::class.java) ?: "unknown",
        positionMs = child("positionMs").getValue(Long::class.java),
        durationMs = child("durationMs").getValue(Long::class.java),
        positionCapturedAt = child("positionCapturedAt").getValue(Long::class.java),
        playbackSpeed = child("playbackSpeed").getValue(Float::class.java) ?: 0f,
        mediaStartedAt = child("mediaStartedAt").getValue(Long::class.java),
        mediaConfidence = child("mediaConfidence").getValue(String::class.java),
        captureSource = child("captureSource").getValue(String::class.java) ?: "agent",
        updatedAt = child("updatedAt").getValue(Long::class.java) ?: 0L
    )

    private fun DataSnapshot.parentPolicy(): ParentPolicy {
        return ParentPolicy(
            manualBlocked = child("manualBlocked").getValue(Boolean::class.java) ?: false,
            dailyLimitMinutes = child("dailyLimitMinutes").getValue(Long::class.java)
                ?.toInt()
                ?.takeIf { it in 1..1440 },
            sessionLimitMinutes = child("sessionLimitMinutes").getValue(Long::class.java)
                ?.toInt()
                ?.takeIf { it in 1..1440 }
        )
    }

    private fun DataSnapshot.parentState(): ParentState = ParentState(
        suspended = child("suspended").getValue(Boolean::class.java) ?: false,
        requestedSuspended = child("requestedSuspended").getValue(Boolean::class.java) ?: false,
        manualBlocked = child("manualBlocked").getValue(Boolean::class.java) ?: false,
        dailyLimitBlocked = child("dailyLimitBlocked").getValue(Boolean::class.java) ?: false,
        networkBlocked = child("networkBlocked").getValue(Boolean::class.java) ?: false,
        vpnApplied = child("vpnApplied").getValue(Boolean::class.java) ?: false,
        vpnActive = child("vpnActive").getValue(Boolean::class.java) ?: false,
        lockBlocked = child("lockBlocked").getValue(Boolean::class.java) ?: false,
        lockReason = child("lockReason").getValue(String::class.java),
        vpnLastError = child("vpnLastError").getValue(String::class.java),
        fallbackLocked = child("fallbackLocked").getValue(Boolean::class.java) ?: false,
        enforcementMode = child("enforcementMode").getValue(String::class.java)
            ?: PolicyConstants.ENFORCEMENT_UNPROTECTED,
        blockReason = child("blockReason").getValue(String::class.java),
        usageMinutesToday = child("usageMinutesToday").getValue(Long::class.java) ?: 0L,
        usageMsToday = child("usageMsToday").getValue(Long::class.java)
            ?: (child("usageMinutesToday").getValue(Long::class.java) ?: 0L) * 60_000L,
        usageCapturedAt = child("usageCapturedAt").getValue(Long::class.java),
        foregroundActive = child("foregroundActive").getValue(Boolean::class.java) ?: false,
        foregroundStartedAt = child("foregroundStartedAt").getValue(Long::class.java),
        controlRevisionId = child("controlRevisionId").getValue(String::class.java),
        updatedAt = child("updatedAt").getValue(Long::class.java),
        lastError = child("lastError").getValue(String::class.java)
    )

    private fun DataSnapshot.securityRuntime(): SecurityRuntime = SecurityRuntime(
        enforcementMode = child("enforcementMode").getValue(String::class.java)
            ?: PolicyConstants.ENFORCEMENT_UNPROTECTED,
        deviceOwner = child("deviceOwner").getValue(Boolean::class.java) ?: false,
        deviceAdmin = child("deviceAdmin").getValue(Boolean::class.java) ?: false,
        deviceAdminSetupAvailable = child("deviceAdminSetupAvailable").getValue(Boolean::class.java) ?: true,
        accessibility = child("accessibility").getValue(Boolean::class.java) ?: false,
        usageAccess = child("usageAccess").getValue(Boolean::class.java) ?: false,
        vpnPrepared = child("vpnPrepared").getValue(Boolean::class.java) ?: false,
        vpnActive = child("vpnActive").getValue(Boolean::class.java) ?: false,
        vpnBlockedCount = child("vpnBlockedCount").getValue(Long::class.java)?.toInt() ?: 0,
        vpnLastError = child("vpnLastError").getValue(String::class.java),
        backgroundUnrestricted = child("backgroundUnrestricted").getValue(Boolean::class.java) ?: false,
        pinConfigured = child("pinConfigured").getValue(Boolean::class.java) ?: false,
        pinHashVersion = child("pinHashVersion").getValue(Long::class.java)?.toInt() ?: 0,
        protectionHealthy = child("protectionHealthy").getValue(Boolean::class.java) ?: false,
        lastForegroundPackage = child("lastForegroundPackage").getValue(String::class.java),
        lastSyncError = child("lastSyncError").getValue(String::class.java),
        safeModeActive = child("safeModeActive").getValue(Boolean::class.java) ?: false,
        safeModeUntil = child("safeModeUntil").getValue(Long::class.java),
        activeModeId = child("activeModeId").getValue(String::class.java),
        activeModeName = child("activeModeName").getValue(String::class.java),
        browserExtensionConnected = child("browserExtensionConnected").getValue(Boolean::class.java),
        browserProtection = parseBrowserProtection(child("browserProtection")),
        updatedAt = child("updatedAt").getValue(Long::class.java)
    )

    private fun parseBrowserProtection(snapshot: DataSnapshot): Map<String, BrowserProtectionInfo> {
        if (!snapshot.exists()) return emptyMap()
        val result = linkedMapOf<String, BrowserProtectionInfo>()
        for (child in snapshot.children) {
            val key = child.key?.trim()?.lowercase() ?: continue
            if (key !in PolicyConstants.supportedBrowserKeys) continue
            val info = when (val raw = child.value) {
                is String -> {
                    val status = raw.trim().lowercase()
                    if (status in PolicyConstants.browserProtectionStatuses) {
                        BrowserProtectionInfo(
                            status = status,
                            lastAckRevision = null,
                            extensionConnected = status == PolicyConstants.BROWSER_PROTECTION_PROTECTED
                        )
                    } else null
                }
                else -> {
                    val status = child.child("status").getValue(String::class.java)?.trim()?.lowercase()
                    if (status != null && status in PolicyConstants.browserProtectionStatuses) {
                        val lastAckRevision = child.child("lastAckRevision").getValue(String::class.java)
                        val extensionConnected = child.child("extensionConnected").getValue(Boolean::class.java)
                            ?: (status == PolicyConstants.BROWSER_PROTECTION_PROTECTED)
                        BrowserProtectionInfo(
                            status = status,
                            lastAckRevision = lastAckRevision,
                            extensionConnected = extensionConnected
                        )
                    } else null
                }
            }
            if (info != null) {
                result[key] = info
            }
        }
        return result
    }

    private fun DataSnapshot.syncRuntime(): SyncRuntimeState = SyncRuntimeState(
        connected = child("connected").getValue(Boolean::class.java) ?: false,
        sessionId = child("sessionId").getValue(String::class.java),
        protocolVersion = child("protocolVersion").getValue(Long::class.java)?.toInt() ?: 0,
        connectedAt = child("connectedAt").getValue(Long::class.java),
        lastPolicyReceivedAt = child("lastPolicyReceivedAt").getValue(Long::class.java),
        lastPolicyAppliedAt = child("lastPolicyAppliedAt").getValue(Long::class.java),
        lastStateWriteAt = child("lastStateWriteAt").getValue(Long::class.java),
        lastUsageWriteAt = child("lastUsageWriteAt").getValue(Long::class.java),
        lastHeartbeatWriteAt = child("lastHeartbeatWriteAt").getValue(Long::class.java),
        lastInventoryWriteAt = child("lastInventoryWriteAt").getValue(Long::class.java),
        lastHealthWriteAt = child("lastHealthWriteAt").getValue(Long::class.java),
        lastCommandWriteAt = child("lastCommandWriteAt").getValue(Long::class.java),
        lastUnlockWriteAt = child("lastUnlockWriteAt").getValue(Long::class.java),
        lastTamperWriteAt = child("lastTamperWriteAt").getValue(Long::class.java),
        lastSuccessAt = child("lastSuccessAt").getValue(Long::class.java),
        lastFailedChannel = child("lastFailedChannel").getValue(String::class.java),
        lastError = child("lastError").getValue(String::class.java),
        lastErrorAt = child("lastErrorAt").getValue(Long::class.java),
        inventoryRevision = child("inventoryRevision").getValue(String::class.java),
        pipelineLatencyMs = child("pipelineLatencyMs").getValue(Long::class.java)
    )

    companion object {
        private const val INITIAL_RETRY_MS = 5_000L
        private const val MAX_RETRY_MS = 5 * 60_000L
        private const val SYNC_DEBOUNCE_MS = 50L
    }
}
internal fun normalizedPackageName(encodedKey: String?, storedPackageName: String?): String? {
    val key = encodedKey?.takeIf { it.isNotBlank() }
    val decoded = key?.let { runCatching { PackageKeys.decode(it) }.getOrNull() }
    val stored = storedPackageName?.takeIf { it.isNotBlank() }
    if (stored != null && key != null &&
        runCatching { PackageKeys.encode(stored) }.getOrNull() == key
    ) {
        return stored
    }
    return decoded ?: stored
}
