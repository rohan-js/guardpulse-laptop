package com.guardpulse.parentcontrol.parent

import android.app.Application
import android.os.SystemClock
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
import com.guardpulse.parentcontrol.shared.ControlAutoModeRule
import com.guardpulse.parentcontrol.shared.ControlContentFilter
import com.guardpulse.parentcontrol.shared.ControlGuardFlags
import com.guardpulse.parentcontrol.shared.ControlInstantLock
import com.guardpulse.parentcontrol.shared.ControlPin
import com.guardpulse.parentcontrol.shared.ControlProtocol
import com.guardpulse.parentcontrol.shared.ControlSchedule
import com.guardpulse.parentcontrol.shared.ControlSiteRule
import com.guardpulse.parentcontrol.shared.ControlSnapshotV2
import com.guardpulse.parentcontrol.shared.ControlStrictFocus
import com.guardpulse.parentcontrol.shared.FirebaseRuntime
import com.guardpulse.parentcontrol.shared.FirebaseServerClock
import com.guardpulse.parentcontrol.shared.PinHasher
import com.guardpulse.parentcontrol.shared.PolicyConstants
import dagger.hilt.android.lifecycle.HiltViewModel
import javax.inject.Inject
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

private sealed interface ControlOperation {
    data class UpdatePolicy(val packageName: String, val policy: ParentPolicy) : ControlOperation
    data class SetPin(val pin: String) : ControlOperation
    data class CreateMode(val name: String) : ControlOperation
    data class RenameMode(val modeId: String, val name: String) : ControlOperation
    data class DeleteMode(val modeId: String, val activeModeId: String?) : ControlOperation
    data class UpdateModePolicy(
        val modeId: String,
        val packageName: String,
        val policy: ParentPolicy
    ) : ControlOperation
    data class SetActiveMode(val mode: ParentMode?) : ControlOperation
    data class StartSafeMode(val durationMinutes: Int) : ControlOperation
    data object StopSafeMode : ControlOperation
    data class UpdateBudget(val dailyLimitMinutes: Int?) : ControlOperation
    data class UpdateAllowlist(val enabled: Boolean) : ControlOperation
    data class UpdateExemptAdmins(val enabled: Boolean) : ControlOperation
    data class UpdateDisableTaskManager(val enabled: Boolean) : ControlOperation
    data class UpdateSchedule(val schedule: ControlSchedule?) : ControlOperation
    data class UpdateAutoModes(val rules: List<ControlAutoModeRule>?) : ControlOperation
    data class UpdateSiteRules(val rules: Map<String, ControlSiteRule>?) : ControlOperation
    data class UpdateStrictFocus(val strictFocus: ControlStrictFocus?) : ControlOperation
    data class UpdateInstantLock(val instantLock: ControlInstantLock?) : ControlOperation
    data class UpdateGuardFlags(val guardFlags: ControlGuardFlags?) : ControlOperation
    data class GrantBonus(val appKey: String?, val minutes: Int) : ControlOperation
    data object ResetBonus : ControlOperation
    data class UpdateContentFilter(val filter: ControlContentFilter?) : ControlOperation
    data class UpdateCustomBlockedDomains(val domains: List<String>, val registry: List<String>) : ControlOperation
}

@HiltViewModel
class ParentSyncViewModel @Inject constructor(application: Application) : AndroidViewModel(application) {
    private val auth = FirebaseAuth.getInstance()
    private val serverClock = FirebaseServerClock()
    private val selectionPrefs = application.getSharedPreferences("parent_sync", 0)
    private val firebaseStatus = FirebaseRuntime.initialize(application)
    private val database = firebaseStatus.takeIf { it.configured }
        ?.let { FirebaseDatabase.getInstance().reference }
    private val writer = database?.let {
        ParentRepository(it, auth, serverClock) { _state.value.phoneConnected }
    }
    private val syncRepository = database?.let { ParentSyncRepository(it, serverClock::now) }
    private val _state = MutableStateFlow(
        ParentSyncUiState(
            configured = firebaseStatus.configured,
            firebaseMessage = firebaseStatus.message,
            signedIn = auth.currentUser != null,
            message = firebaseStatus.message
        )
    )
    val state: StateFlow<ParentSyncUiState> = _state.asStateFlow()
    private val _serverClockFlow = MutableStateFlow(serverClock.now())
    val serverClockFlow: StateFlow<Long> = _serverClockFlow.asStateFlow()
    private val _isOwner = MutableStateFlow(false)
    val isOwner: StateFlow<Boolean> = _isOwner.asStateFlow()

    private var activeUid: String? = auth.currentUser?.uid
    private var pendingDeviceBonusDelta: Int = 0
    private val pendingAppBonusDeltas = mutableMapOf<String, Int>()
    private var authTimeoutJob: Job? = null

    private var legacyPoliciesLoaded = false
    private var legacyModesLoaded = false
    private var legacyActiveModeLoaded = false
    private var legacySafeModeLoaded = false
    private var legacyPinLoaded = false
    private var controlExistenceLoaded = false
    private var legacyPin: ControlPin? = null
    private var legacyPolicies: Map<String, ParentPolicy> = emptyMap()
    private var legacyModes: List<ParentMode> = emptyList()
    private var legacyActiveMode: ActiveMode = ActiveMode()
    private var legacySafeMode: SafeModeState = SafeModeState()
    private var latestRuntimeStates: Map<String, ParentState> = emptyMap()
    private var migrationRequested = false
    private var pendingPairDeviceId: String? = selectionPrefs.getString("pendingPairDeviceId", null)
    private var pendingPairRequestId: String? = selectionPrefs.getString("pendingPairRequestId", null)
    private val pendingControlOperations = ArrayDeque<ControlOperation>()
    private val optimisticPolicyCleanupJobs = mutableMapOf<String, Job>()

    private val authListener = FirebaseAuth.AuthStateListener { firebaseAuth ->
        val newUid = firebaseAuth.currentUser?.uid
        val previousUid = activeUid
        if (previousUid != null && newUid != null && newUid != previousUid) {
            clearUserSessionState(preserveMessage = false)
        }
        activeUid = newUid
        val signedIn = newUid != null
        setState { it.copy(signedIn = signedIn, authBusy = false) }
        if (signedIn) {
            attachConnectionObserver()
            attachDeviceList()
            resumePairRequestObserver()
            GuardPulseMessagingService.syncCurrentToken(getApplication())
        } else {
            clearSignedOutState()
        }
    }

    init {
        serverClock.start()
        auth.addAuthStateListener(authListener)
        attachConnectionObserver()
        ParentAlertWorker.syncState(application)
        setState { it.copy(pushReady = GuardPulseMessagingService.isPushAvailable(application)) }
        viewModelScope.launch {
            ParentAlertWorker.isEnabledFlow.collect { running ->
                setState { it.copy(monitorServiceRunning = running, monitorServiceActive = running) }
            }
        }
        viewModelScope.launch {
            while (isActive) {
                delay(SERVER_NOW_TICK_MS)
                val nowMono = SystemClock.elapsedRealtime()
                val nowServer = serverClock.now()
                _serverClockFlow.value = nowServer
                setState { current ->
                    current.copy(
                        serverNow = nowServer,
                        optimisticPolicyEntries = pruneExpiredOptimisticPolicies(current.optimisticPolicyEntries, nowMono)
                    )
                }
            }
        }
        fetchLatestLaptopVersion()
    }

    private fun fetchLatestLaptopVersion() {
        setState { it.copy(checkingUpdate = true) }
        viewModelScope.launch {
            val latest = withContext(Dispatchers.IO) {
                var conn: java.net.HttpURLConnection? = null
                try {
                    conn = java.net.URL("https://github.com/rohan-js/guardpulse-laptop/releases/latest/download/manifest.json")
                        .openConnection() as java.net.HttpURLConnection
                    conn.connectTimeout = 5000
                    conn.readTimeout = 5000
                    conn.instanceFollowRedirects = true
                    conn.inputStream.bufferedReader().use { reader ->
                        val body = reader.readText()
                        org.json.JSONObject(body).optString("version", "").trim().takeIf { it.isNotEmpty() }
                    }
                } catch (_: Exception) {
                    null
                } finally {
                    conn?.disconnect()
                }
            }
            setState {
                it.copy(
                    checkingUpdate = false,
                    latestLaptopVersion = latest?.takeIf { v -> v.isNotBlank() } ?: it.latestLaptopVersion
                )
            }
        }
    }

    fun signIn(email: String, password: String) {
        if (!validateAuthInput(email, password)) return
        startAuthBusy()
        auth.signInWithEmailAndPassword(email.trim(), password)
            .addOnSuccessListener { setMessage("Signed in") }
            .addOnFailureListener { setMessage(it.message) }
            .addOnCompleteListener { finishAuthBusy() }
    }

    fun createAccount(email: String, password: String) {
        if (!validateAuthInput(email, password)) return
        startAuthBusy()
        auth.createUserWithEmailAndPassword(email.trim(), password)
            .addOnSuccessListener { setMessage("Account created") }
            .addOnFailureListener { setMessage(it.message) }
            .addOnCompleteListener { finishAuthBusy() }
    }

    fun sendPasswordReset(email: String) {
        val trimmed = email.trim()
        if (trimmed.isBlank()) {
            setMessage("Enter an email address first")
            return
        }
        startAuthBusy()
        auth.sendPasswordResetEmail(trimmed)
            .addOnSuccessListener { setMessage("Password reset email sent") }
            .addOnFailureListener { setMessage(it.message ?: "Could not send reset email") }
            .addOnCompleteListener { finishAuthBusy() }
    }

    fun deleteAccountAndData() {
        val user = auth.currentUser ?: return setMessage("Sign in before deleting your account")
        val repository = writer ?: return setMessage("Firebase is unavailable")
        val devices = state.value.devices
        startAuthBusy()
        repository.deleteAccountAndData(
            uid = user.uid,
            devices = devices,
            onSuccess = {
                finishAuthBusy()
                ParentAlertWorker.stop(getApplication())
                syncRepository?.close()
                setMessage("Account and device links deleted")
            },
            onError = { err ->
                finishAuthBusy()
                setMessage(err)
            }
        )
    }

    private fun startAuthBusy() {
        authTimeoutJob?.cancel()
        setState { it.copy(authBusy = true) }
        authTimeoutJob = viewModelScope.launch {
            delay(AUTH_TIMEOUT_MS)
            if (state.value.authBusy) {
                setState { it.copy(authBusy = false) }
                setMessage("Authentication timed out. Check your connection and try again.")
            }
        }
    }

    private fun finishAuthBusy() {
        authTimeoutJob?.cancel()
        authTimeoutJob = null
        setState { current -> current.copy(authBusy = false) }
    }

    fun signOut() {
        val app = getApplication<Application>()
        auth.currentUser?.uid?.let { uid ->
            GuardPulseMessagingService.removeCurrentToken(app, uid)
        }
        ParentAlertWorker.clearSeenIds(app)
        syncRepository?.close()
        auth.signOut()
    }

    fun selectDevice(deviceId: String) {
        selectionPrefs.edit().putString("selectedDeviceId", deviceId).apply()
        resetDeviceLoading(deviceId)
        attachDevice(deviceId)
    }

    fun createPairRequest(payload: String, manualDeviceId: String, manualCode: String) {
        val parsed = parsePairingPayload(payload)
        val deviceId = parsed.deviceId ?: manualDeviceId
        val secret = parsed.secret
        if (deviceId.isBlank()) {
            setMessage("Enter a laptop device ID or paste the QR payload.")
            return
        }
        if (secret.isNullOrBlank() && manualCode.isBlank()) {
            setMessage("Enter the 6-digit code or paste the QR payload.")
            return
        }
        writer?.createPairRequest(
            deviceId,
            secret,
            manualCode,
            onSuccess = { requestId ->
                pendingPairDeviceId = deviceId
                pendingPairRequestId = requestId
                selectionPrefs.edit()
                    .putString("pendingPairDeviceId", deviceId)
                    .putString("pendingPairRequestId", requestId)
                    .apply()
                observePairRequest(deviceId, requestId)
                setMessage("Pair request sent; waiting for laptop")
            },
            onError = ::setMessage
        )
    }

    fun updatePolicy(packageName: String, policy: ParentPolicy) {
        val current = state.value
        current.selectedDeviceId ?: return setMessage("Select a laptop first")
        val app = current.apps[packageName]
        policyValidationMessage(app, policy)?.let { return setMessage(it) }
        // Optimistic switch: the toggle responds on tap; it is confirmed (cleared)
        // when the laptop acks, or reverts after the TTL if the write never lands.
        val nowMono = SystemClock.elapsedRealtime()
        setState {
            it.copy(
                optimisticPolicyEntries = it.optimisticPolicyEntries + (
                    packageName to OptimisticPolicyEntry(
                        policy = policy,
                        expiresAtMs = nowMono + OPTIMISTIC_POLICY_TTL_MS
                    )
                )
            )
        }
        scheduleOptimisticPolicyCleanup(packageName, nowMono)
        submitControlOperation(ControlOperation.UpdatePolicy(packageName, policy))
    }

    fun setPin(
        pin: String,
        currentPin: String? = null,
        biometricVerified: Boolean = false
    ) {
        val current = state.value
        current.selectedDeviceId ?: return setMessage("Select a laptop before setting a PIN")
        pinValidationMessage(pin)?.let { return setMessage(it) }
        if (current.security.pinConfigured && !biometricVerified) {
            val existingPin = current.desiredControl?.pin ?: legacyPin ?: current.confirmedControl?.pin
            if (existingPin != null) {
                if (currentPin.isNullOrBlank()) {
                    return setMessage("Current PIN is incorrect")
                }
                viewModelScope.launch {
                    val ok = withContext(Dispatchers.Default) {
                        PinHasher.verify(
                            currentPin,
                            existingPin.salt,
                            existingPin.hash,
                            existingPin.version,
                            existingPin.algorithm,
                            existingPin.iterations
                        )
                    }
                    if (!ok) {
                        setMessage("Current PIN is incorrect")
                    } else {
                        submitControlOperation(ControlOperation.SetPin(pin))
                    }
                }
                return
            } else if (currentPin.isNullOrBlank()) {
                return setMessage("Current PIN data is still loading — wait a moment or use biometrics before changing the PIN")
            }
        }
        submitControlOperation(ControlOperation.SetPin(pin))
    }

    fun updateUnlock(
        request: UnlockRequest,
        status: String,
        approvalType: String? = null,
        approvalDurationMs: Long? = null
    ) {
        val deviceId = state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        if (status == PolicyConstants.UNLOCK_APPROVED &&
            request.expiresAt != null &&
            serverClock.now() > request.expiresAt
        ) {
            writer?.updateUnlock(
                deviceId,
                request,
                PolicyConstants.UNLOCK_EXPIRED,
                onSuccess = { setMessage("Unlock request expired") },
                onError = ::setMessage
            )
            return
        }
        writer?.updateUnlock(
            deviceId,
            request,
            status,
            approvalType,
            approvalDurationMs,
            onSuccess = {
                setMessage(
                    when {
                        status == PolicyConstants.UNLOCK_APPROVED && approvalType == PolicyConstants.UNLOCK_APPROVAL_TIMED ->
                            "Unlock sent for ${(approvalDurationMs ?: 0L) / 60_000L} minutes; waiting for laptop"
                        status == PolicyConstants.UNLOCK_APPROVED -> "One-visit unlock sent; waiting for laptop"
                        else -> "Unlock denied"
                    }
                )
            },
            onError = ::setMessage
        )
    }

    fun createMode(name: String) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        val trimmed = name.trim()
        modeNameValidationMessage(trimmed)?.let { return setMessage(it) }
        submitControlOperation(ControlOperation.CreateMode(trimmed))
    }

    fun renameMode(modeId: String, name: String) {
        state.value.selectedDeviceId ?: return
        val trimmed = name.trim()
        modeNameValidationMessage(trimmed)?.let { return setMessage(it) }
        submitControlOperation(ControlOperation.RenameMode(modeId, trimmed))
    }

    fun deleteMode(modeId: String) {
        val current = state.value
        current.selectedDeviceId ?: return
        submitControlOperation(ControlOperation.DeleteMode(modeId, current.activeMode.modeId))
    }

    fun updateModePolicy(modeId: String, packageName: String, policy: ParentPolicy) {
        val current = state.value
        current.selectedDeviceId ?: return setMessage("Select a laptop first")
        policyValidationMessage(current.apps[packageName], policy)?.let { return setMessage(it) }
        submitControlOperation(ControlOperation.UpdateModePolicy(modeId, packageName, policy))
    }

    fun setActiveMode(mode: ParentMode?) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.SetActiveMode(mode))
    }

    fun startSafeMode(durationMinutes: Int) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        safeModeValidationMessage(durationMinutes)?.let { return setMessage(it) }
        submitControlOperation(ControlOperation.StartSafeMode(durationMinutes))
    }

    fun stopSafeMode() {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.StopSafeMode)
    }

    fun updateBudget(dailyLimitMinutes: Int?) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        if (dailyLimitMinutes != null && dailyLimitMinutes !in 1..1440) {
            return setMessage("Daily budget must be 1..1440 minutes")
        }
        submitControlOperation(ControlOperation.UpdateBudget(dailyLimitMinutes))
    }

    fun updateAllowlist(enabled: Boolean) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.UpdateAllowlist(enabled))
    }

    fun updateExemptAdmins(enabled: Boolean) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.UpdateExemptAdmins(enabled))
    }

    fun updateDisableTaskManager(enabled: Boolean) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.UpdateDisableTaskManager(enabled))
    }

    fun updateSchedule(schedule: ControlSchedule?) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        if (schedule != null && (schedule.startMinute !in 0..1439 || schedule.endMinute !in 0..1439)) {
            return setMessage("Schedule minutes must be 0..1439")
        }
        val windowsValid = schedule?.weeklyWindows?.values?.flatten()?.all {
            it.startMinute in 0..1439 && it.endMinute in 0..1439
        } ?: true
        if (!windowsValid) {
            return setMessage("Weekly window minutes must be 0..1439")
        }
        submitControlOperation(ControlOperation.UpdateSchedule(schedule))
    }

    fun updateAutoModes(rules: List<ControlAutoModeRule>?) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.UpdateAutoModes(rules))
    }

    fun updateSiteRules(rules: Map<String, ControlSiteRule>?) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.UpdateSiteRules(rules))
    }

    fun updateStrictFocus(strictFocus: ControlStrictFocus?) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.UpdateStrictFocus(strictFocus))
    }

    fun setInstantLock(instantLock: ControlInstantLock?) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.UpdateInstantLock(instantLock))
    }

    fun updateGuardFlags(guardFlags: ControlGuardFlags?) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.UpdateGuardFlags(guardFlags))
    }

    fun grantBonus(appKey: String?, minutes: Int) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        if (minutes !in 1..1440) {
            return setMessage("Bonus minutes must be 1..1440")
        }
        submitControlOperation(ControlOperation.GrantBonus(appKey, minutes))
    }

    fun resetBonus() {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.ResetBonus)
    }

    fun captureSnapshot() {
        val deviceId = state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        writer?.captureSnapshot(
            deviceId,
            onSuccess = { setMessage("Screen snapshot requested") },
            onError = ::setMessage
        ) ?: setMessage("Firebase is unavailable")
    }

    fun clearSnapshot() {
        val deviceId = state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        writer?.clearSnapshot(
            deviceId,
            onSuccess = { setMessage("Screen snapshot cleared") },
            onError = ::setMessage
        ) ?: setMessage("Firebase is unavailable")
    }

    fun toggleMonitorService(enabled: Boolean) {
        val app = getApplication<Application>()
        if (enabled) {
            ParentAlertWorker.start(app)
            setMessage("Background alerts enabled (checks every 15 min)")
        } else {
            ParentAlertWorker.stop(app)
            setMessage("Background alerts turned off")
        }
    }

    fun updateContentFilter(filter: ControlContentFilter?) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        submitControlOperation(ControlOperation.UpdateContentFilter(filter))
    }

    fun addCoOwner(coOwnerUid: String) {
        val current = state.value
        val deviceId = current.selectedDeviceId ?: return setMessage("Select a laptop first")
        val trimmed = coOwnerUid.trim()
        if (trimmed.isEmpty() || trimmed.length > 128) {
            return setMessage("Enter a valid parent UID")
        }
        val deviceLabel = current.devices.firstOrNull { it.deviceId == deviceId }?.label
        writer?.addCoOwner(
            deviceId = deviceId,
            coOwnerUid = trimmed,
            onSuccess = { setMessage("Co-parent added") },
            onError = ::setMessage,
            deviceLabel = deviceLabel
        ) ?: setMessage("Firebase is unavailable")
    }

    fun removeCoOwner(coOwnerUid: String) {
        val deviceId = state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        writer?.removeCoOwner(
            deviceId,
            coOwnerUid,
            onSuccess = { setMessage("Co-parent removed") },
            onError = ::setMessage
        ) ?: setMessage("Firebase is unavailable")
    }

    fun fetchDiagnosticsLogs() {
        val deviceId = state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        writer?.requestDiagnosticsLogs(
            deviceId,
            onSuccess = { setMessage("Log fetch requested; waiting for laptop") },
            onError = ::setMessage
        ) ?: setMessage("Firebase is unavailable")
    }

    fun checkUpdate() {
        val deviceId = state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        writer?.checkUpdate(
            deviceId,
            onSuccess = { setMessage("Update check requested; laptop will install if newer") },
            onError = ::setMessage
        ) ?: setMessage("Firebase is unavailable")
    }

    /** Blocked domains ride the revision pipeline; [registry] (every site ever added) lands in the same atomic write. */
    fun updateCustomBlockedDomains(domains: List<String>, registry: List<String> = emptyList()) {
        state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        if (domains.size > 100) return setMessage("Too many domains (max 100)")
        if (registry.size > 100) return setMessage("Too many sites tracked (max 100)")
        submitControlOperation(ControlOperation.UpdateCustomBlockedDomains(domains, registry.distinct()))
    }

    fun sendCommand(type: String, packageName: String? = null) {
        val deviceId = state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        writer?.sendCommand(
            deviceId,
            type,
            packageName,
            onSuccess = { setMessage("Command sent; waiting for laptop") },
            onError = ::setMessage
        )
    }

    fun sendMessage(
        deviceId: String,
        text: String,
        onSuccess: () -> Unit = {},
        onError: (String) -> Unit = {}
    ) {
        writer?.sendMessage(
            deviceId,
            text,
            onSuccess = {
                setMessage("Message sent to laptop")
                onSuccess()
            },
            onError = {
                setMessage(it)
                onError(it)
            }
        ) ?: onError("Firebase is unavailable")
    }

    // Devices the parent asked to remove whose laptop has not confirmed yet
    // (meta.ownerUid still set). Kept in prefs so the state survives restarts.
    private val unpairPendingPrefs by lazy {
        application.getSharedPreferences("unpair_pending", android.content.Context.MODE_PRIVATE)
    }

    private fun unpairPendingIds(): Set<String> =
        unpairPendingPrefs.getStringSet("ids", emptySet())?.toSet().orEmpty()

    private fun markUnpairPending(deviceId: String) {
        unpairPendingPrefs.edit().putStringSet(
            "ids",
            unpairPendingIds() + deviceId
        ).apply()
    }

    private fun clearUnpairPending(deviceId: String) {
        unpairPendingPrefs.edit().putStringSet(
            "ids",
            unpairPendingIds() - deviceId
        ).apply()
    }

    fun removePairedDevice(deviceId: String) {
        val wasSelected = state.value.selectedDeviceId == deviceId
        markUnpairPending(deviceId)
        // Keep the device visible but flag it: the unpair only completes when the
        // laptop confirms (meta.ownerUid cleared) - otherwise re-pairing is blocked
        // by the pair-request rule and the kid keeps the old protections.
        setState {
            it.copy(
                devices = it.devices.map { d ->
                    if (d.deviceId == deviceId && !d.label.endsWith(" (waiting for laptop)")) {
                        d.copy(label = d.label + " (waiting for laptop)")
                    } else {
                        d
                    }
                }
            )
        }
        if (wasSelected) {
            selectionPrefs.edit().remove("selectedDeviceId").apply()
            syncRepository?.clearSelectedDevice()
        }
        writer?.removePairedDevice(
            deviceId,
            onSuccess = { setMessage("Remove requested; completes when the laptop confirms") },
            onError = { msg ->
                syncRepository?.refresh()
                setMessage(msg)
            }
        )
    }

    fun reconnect() {
        setMessage("Reconnecting...")
        auth.currentUser?.getIdToken(true)
            ?.addOnCompleteListener {
                syncRepository?.refresh()
                setMessage(if (it.isSuccessful) "Reconnected" else it.exception?.message)
            }
            ?: syncRepository?.refresh()
    }

    fun repairControlV2() {
        val current = state.value
        if (current.controlAvailability != ControlAvailability.INVALID) {
            return setMessage("Synchronized control does not require repair")
        }
        if (!legacyPoliciesLoaded || !legacyModesLoaded || !legacyActiveModeLoaded ||
            !legacySafeModeLoaded || !legacyPinLoaded
        ) {
            return setMessage("Legacy laptop controls are still loading; reconnect and try again")
        }
        val deviceId = current.selectedDeviceId ?: return setMessage("Select a laptop first")
        writer?.seedControlV2(
            deviceId,
            legacyPolicies,
            legacyModes,
            legacyActiveMode,
            legacySafeMode,
            legacyPin,
            onSuccess = { setMessage("Repair sent; waiting for laptop validation") },
            onError = ::setMessage,
            existingControl = current.desiredControl ?: current.confirmedControl
        )
    }

    private fun attachDeviceList() {
        val uid = auth.currentUser?.uid ?: return
        setState { it.copy(loadingDevices = true) }
        syncRepository?.observeDevices(
            uid,
            onDevices = { devices ->
                // A device the parent removed disappears from users/{uid}/devices
                // immediately; while meta.ownerUid is still set (laptop has not
                // confirmed), re-attach the pending marker so the UI stays truthful.
                val pending = unpairPendingIds()
                val reconciled = devices.map { d ->
                    if (d.deviceId in pending && !d.label.endsWith(" (waiting for laptop)")) {
                        d.copy(label = d.label + " (waiting for laptop)")
                    } else {
                        d
                    }
                }
                // A pending id that vanished from the mirror entirely AND whose device
                // is gone means the laptop confirmed (its UnpairAsync deletes the mirror
                // entry too) - clear the marker.
                pending.forEach { id ->
                    if (devices.none { it.deviceId == id }) {
                        clearUnpairPending(id)
                    }
                }
                setState { current ->
                    current.copy(
                        devices = reconciled,
                        pendingUnpairIds = pending,
                        loadingDevices = false
                    )
                }
                val selected = preferredDeviceId(
                    devices = devices,
                    currentId = state.value.selectedDeviceId,
                    persistedId = selectionPrefs.getString("selectedDeviceId", null)
                )
                if (selected != null && selected != state.value.selectedDeviceId) {
                    selectDevice(selected)
                } else if (selected == null && state.value.selectedDeviceId != null) {
                    clearSelectedDevice()
                }
            },
            onError = ::setMessage
        )
    }

    private fun attachConnectionObserver() {
        syncRepository?.observeConnection { connected ->
            setState { it.copy(phoneConnected = connected) }
            writer?.onConnectionChanged(connected)
            if (connected && auth.currentUser != null) syncRepository.refresh()
        }
    }

    private fun attachDevice(deviceId: String) {
        syncRepository?.observeDevice(deviceId, object : ParentSyncRepository.DeviceObserver {
            override fun onApps(value: Map<String, ParentApp>) {
                setState { it.copy(apps = value, loadingDeviceDetails = false) }
            }

            override fun onPolicies(value: Map<String, ParentPolicy>) {
                legacyPoliciesLoaded = true
                legacyPolicies = value
                setState { current ->
                    if (current.confirmedControl == null) current.copy(policies = value) else current
                }
                maybeSeedControlV2()
            }

            override fun onModes(value: List<ParentMode>) {
                legacyModesLoaded = true
                legacyModes = value
                setState { current ->
                    if (current.confirmedControl == null) current.copy(modes = value) else current
                }
                maybeSeedControlV2()
            }

            override fun onActiveMode(value: ActiveMode) {
                legacyActiveModeLoaded = true
                legacyActiveMode = value
                setState { current ->
                    if (current.confirmedControl == null) current.copy(activeMode = value) else current
                }
                maybeSeedControlV2()
            }

            override fun onSafeMode(value: SafeModeState) {
                legacySafeModeLoaded = true
                legacySafeMode = value
                setState { current ->
                    if (current.confirmedControl == null) current.copy(safeMode = value) else current
                }
                maybeSeedControlV2()
            }

            override fun onPin(value: ControlPin?) {
                legacyPinLoaded = true
                legacyPin = value
                maybeSeedControlV2()
            }

            override fun onStates(value: Map<String, ParentState>) {
                latestRuntimeStates = value
                setState {
                    it.copy(
                        states = value,
                        optimisticPolicyEntries = pruneExpiredOptimisticPolicies(
                            it.optimisticPolicyEntries,
                            SystemClock.elapsedRealtime()
                        )
                    )
                }
                promoteConfirmedRuntimeStates()
            }
            override fun onSecurity(value: SecurityRuntime) = setState { it.copy(security = value) }
            override fun onHeartbeat(
                online: Boolean,
                lastSeen: Long?,
                stoppedBy: String?,
                protectionHealthy: Boolean?,
                pinHashVersion: Int?,
                browserExtensionConnected: Boolean?
            ) {
                setState { current ->
                    val updatedDevices = current.devices.map { d ->
                        if (d.deviceId != deviceId) d else {
                            val fresherLastSeen = if (lastSeen != null && (d.lastSeen == null || lastSeen >= d.lastSeen)) lastSeen else d.lastSeen
                            d.copy(
                                online = online,
                                lastSeen = fresherLastSeen,
                                stoppedBy = stoppedBy ?: d.stoppedBy,
                                protectionHealthy = protectionHealthy ?: d.protectionHealthy
                            )
                        }
                    }
                    val nextSecurity = current.security.copy(
                        protectionHealthy = protectionHealthy ?: current.security.protectionHealthy,
                        pinHashVersion = pinHashVersion?.takeIf { it > 0 } ?: current.security.pinHashVersion,
                        browserExtensionConnected = browserExtensionConnected ?: current.security.browserExtensionConnected
                    )
                    current.copy(devices = updatedDevices, security = nextSecurity)
                }
            }
            override fun onUnlockRequests(value: List<UnlockRequest>) = setState { it.copy(unlockRequests = value) }
            override fun onTamperEvents(value: List<TamperEvent>) = setState { it.copy(tamperEvents = value) }
            override fun onCommands(value: List<ParentCommand>) = setState { it.copy(commands = value) }
            override fun onBrowser(value: BrowserState?) = setState { it.copy(browser = value) }
            override fun onCustomSites(value: List<String>) = setState { it.copy(customSites = value) }
            override fun onCoOwners(value: List<String>) = setState { it.copy(coOwners = value) }
            override fun onCoOwnerEntries(value: List<CoOwnerEntry>) = setState { it.copy(coOwnerEntries = value) }
            override fun onMessages(value: List<ParentMessage>) = setState { it.copy(messages = value) }
            override fun onDiagnosticLogs(value: List<DiagnosticLogEntry>) = setState { it.copy(diagnosticLogs = value) }
            override fun onDiagnosticsLogs(logs: String?, updatedAt: Long?) =
                setState { it.copy(diagnosticsLogs = logs, diagnosticsUpdatedAt = updatedAt) }
            override fun onHardening(value: HardeningReportState?) =
                setState { it.copy(hardening = value) }
            override fun onSnapshot(value: ScreenSnapshotState?) =
                setState { it.copy(snapshot = value) }
            override fun onDnsQueries(value: List<DnsQueryLog>) =
                setState { it.copy(dnsQueries = value) }
            override fun onOwnerUid(ownerUid: String?) {
                val uid = auth.currentUser?.uid
                val owner = ownerUid != null && ownerUid == uid
                _isOwner.value = owner
                setState { it.copy(isOwner = owner) }
                if (uid != null && (owner || state.value.coOwners.contains(uid))) {
                    viewModelScope.launch(Dispatchers.Default) {
                        val kp = E2eeCrypto.getOrCreateKeyPair(getApplication())
                        val pubB64 = E2eeCrypto.encodePublicKey(kp.publicKey)
                        writer?.publishE2eePublicKey(deviceId, uid, pubB64)
                    }
                }
            }

            override fun onAppVersion(version: String?) =
                setState { it.copy(appVersion = version) }
            override fun onActivityCurrent(value: DeviceActivity?) = setState { it.copy(activityCurrent = value) }
            override fun onActivityHistory(value: List<ActivityHistoryEntry>) = setState { it.copy(activityHistory = value) }

            override fun onDesiredRevision(snapshot: com.google.firebase.database.DataSnapshot) {
                setState { it.copy(desiredRevision = ControlProtocol.parseDesired(snapshot)) }
            }

            override fun onAppliedRevision(value: com.guardpulse.parentcontrol.shared.SyncAppliedRevision) {
                val failed = value.status == PolicyConstants.SYNC_STATUS_FAILED
                setState { current ->
                    val matchesDesired = current.desiredRevision?.revisionId == value.revisionId
                    val rolledBackEntries = if (failed) {
                        val failedTarget = if (matchesDesired) current.desiredRevision?.target else null
                        current.optimisticPolicyEntries.filterNot { (pkg, entry) ->
                            (entry.revisionId != null && entry.revisionId == value.revisionId) ||
                                (matchesDesired && entry.revisionId == null && pkg == failedTarget)
                        }
                    } else {
                        pruneExpiredOptimisticPolicies(current.optimisticPolicyEntries, SystemClock.elapsedRealtime())
                    }
                    if (failed && matchesDesired && current.desiredRevision?.kind == PolicyConstants.REVISION_BONUS) {
                        pendingDeviceBonusDelta = 0
                        pendingAppBonusDeltas.clear()
                    }
                    current.copy(
                        appliedRevision = value,
                        failedRevisionId = if (failed) value.revisionId else null,
                        lastSyncError = if (failed) value.error else null,
                        optimisticPolicyEntries = rolledBackEntries
                    )
                }
                promoteConfirmedControl()
            }

            override fun onSyncRuntime(value: com.guardpulse.parentcontrol.shared.SyncRuntimeState) {
                setState { it.copy(syncRuntime = value, serverNow = serverClock.now()) }
            }

            override fun onControlV2(
                availability: ControlAvailability,
                value: ControlSnapshotV2?,
                error: String?
            ) {
                controlExistenceLoaded = true
                setState {
                    it.copy(
                        controlV2Exists = availability != ControlAvailability.MISSING,
                        controlAvailability = availability,
                        controlError = error,
                        desiredControl = value
                    )
                }
                when (availability) {
                    ControlAvailability.VALID -> {
                        migrationRequested = true
                        flushPendingControlOperations()
                        promoteConfirmedControl()
                    }
                    ControlAvailability.MISSING -> maybeSeedControlV2()
                    ControlAvailability.INVALID -> setMessage(
                        "Laptop control is invalid. Mutations are disabled until it is repaired."
                    )
                    ControlAvailability.UNKNOWN -> Unit
                }
            }

            override fun onError(message: String) = setMessage(message)
        })
    }

    private fun maybeSeedControlV2() {
        val current = state.value
        if (migrationRequested || current.controlV2Exists || !controlExistenceLoaded) return
        if (!legacyPoliciesLoaded || !legacyModesLoaded || !legacyActiveModeLoaded ||
            !legacySafeModeLoaded || !legacyPinLoaded
        ) return
        val deviceId = current.selectedDeviceId ?: return
        migrationRequested = true
        writer?.seedControlV2(
            deviceId,
            legacyPolicies,
            legacyModes,
            legacyActiveMode,
            legacySafeMode,
            legacyPin,
            onSuccess = { setMessage("Laptop controls upgraded; waiting for laptop acknowledgement") },
            onError = {
                migrationRequested = false
                setMessage(it)
            }
        )
    }

    private fun resetDeviceLoading(deviceId: String) {
        writer?.clearQueue()
        legacyPoliciesLoaded = false
        legacyModesLoaded = false
        legacyActiveModeLoaded = false
        legacySafeModeLoaded = false
        legacyPinLoaded = false
        controlExistenceLoaded = false
        legacyPin = null
        legacyPolicies = emptyMap()
        legacyModes = emptyList()
        legacyActiveMode = ActiveMode()
        legacySafeMode = SafeModeState()
        latestRuntimeStates = emptyMap()
        migrationRequested = false
        pendingControlOperations.clear()
        pendingDeviceBonusDelta = 0
        pendingAppBonusDeltas.clear()
        _isOwner.value = false
        cancelAllOptimisticPolicyCleanupJobs()
        setState {
            it.copy(
                selectedDeviceId = deviceId,
                isOwner = false,
                apps = emptyMap(),
                policies = emptyMap(),
                states = emptyMap(),
                confirmedStates = emptyMap(),
                browser = null,
                customSites = emptyList(),
                coOwners = emptyList(),
                coOwnerEntries = emptyList(),
                messages = emptyList(),
                diagnosticLogs = emptyList(),
                diagnosticsLogs = null,
                diagnosticsUpdatedAt = null,
                hardening = null,
                snapshot = null,
                dnsQueries = emptyList(),
                appVersion = null,
                optimisticPolicies = emptyMap(),
                optimisticPolicyEntries = emptyMap(),
                failedRevisionId = null,
                lastSyncError = null,
                modes = emptyList(),
                activeMode = ActiveMode(),
                safeMode = SafeModeState(),
                security = SecurityRuntime(),
                unlockRequests = emptyList(),
                tamperEvents = emptyList(),
                commands = emptyList(),
                activityCurrent = null,
                activityHistory = emptyList(),
                desiredRevision = null,
                appliedRevision = com.guardpulse.parentcontrol.shared.SyncAppliedRevision(),
                desiredControl = null,
                confirmedControl = null,
                syncRuntime = com.guardpulse.parentcontrol.shared.SyncRuntimeState(),
                controlV2Exists = false,
                controlAvailability = ControlAvailability.UNKNOWN,
                controlError = null,
                loadingDeviceDetails = true
            )
        }
    }

    private fun clearSelectedDevice() {
        selectionPrefs.edit().remove("selectedDeviceId").apply()
        writer?.clearQueue()
        pendingControlOperations.clear()
        pendingDeviceBonusDelta = 0
        pendingAppBonusDeltas.clear()
        _isOwner.value = false
        cancelAllOptimisticPolicyCleanupJobs()
        syncRepository?.clearSelectedDevice()
        setState {
            it.copy(
                selectedDeviceId = null,
                isOwner = false,
                apps = emptyMap(),
                policies = emptyMap(),
                states = emptyMap(),
                confirmedStates = emptyMap(),
                browser = null,
                customSites = emptyList(),
                coOwners = emptyList(),
                coOwnerEntries = emptyList(),
                messages = emptyList(),
                diagnosticLogs = emptyList(),
                diagnosticsLogs = null,
                diagnosticsUpdatedAt = null,
                hardening = null,
                snapshot = null,
                dnsQueries = emptyList(),
                appVersion = null,
                optimisticPolicies = emptyMap(),
                optimisticPolicyEntries = emptyMap(),
                failedRevisionId = null,
                lastSyncError = null,
                modes = emptyList(),
                activeMode = ActiveMode(),
                safeMode = SafeModeState(),
                security = SecurityRuntime(),
                unlockRequests = emptyList(),
                tamperEvents = emptyList(),
                commands = emptyList(),
                activityCurrent = null,
                activityHistory = emptyList(),
                desiredRevision = null,
                appliedRevision = com.guardpulse.parentcontrol.shared.SyncAppliedRevision(),
                desiredControl = null,
                confirmedControl = null,
                syncRuntime = com.guardpulse.parentcontrol.shared.SyncRuntimeState(),
                controlV2Exists = false,
                controlAvailability = ControlAvailability.UNKNOWN,
                controlError = null,
                loadingDeviceDetails = false
            )
        }
    }

    private fun clearUserSessionState(preserveMessage: Boolean) {
        authTimeoutJob?.cancel()
        authTimeoutJob = null
        syncRepository?.close()
        syncRepository?.clearRetentionSessionCache()
        writer?.clearQueue()
        legacyPoliciesLoaded = false
        legacyModesLoaded = false
        legacyActiveModeLoaded = false
        legacySafeModeLoaded = false
        legacyPinLoaded = false
        controlExistenceLoaded = false
        legacyPin = null
        legacyPolicies = emptyMap()
        legacyModes = emptyList()
        legacyActiveMode = ActiveMode()
        legacySafeMode = SafeModeState()
        latestRuntimeStates = emptyMap()
        migrationRequested = false
        pendingControlOperations.clear()
        pendingDeviceBonusDelta = 0
        pendingAppBonusDeltas.clear()
        _isOwner.value = false
        cancelAllOptimisticPolicyCleanupJobs()
        selectionPrefs.edit()
            .remove("selectedDeviceId")
            .remove("pendingPairDeviceId")
            .remove("pendingPairRequestId")
            .apply()
        pendingPairDeviceId = null
        pendingPairRequestId = null
        setState {
            ParentSyncUiState(
                configured = firebaseStatus.configured,
                firebaseMessage = firebaseStatus.message,
                phoneConnected = it.phoneConnected,
                serverNow = serverClock.now(),
                pushReady = it.pushReady,
                latestLaptopVersion = it.latestLaptopVersion,
                message = if (preserveMessage) it.message else null
            )
        }
    }

    private fun clearSignedOutState() {
        clearUserSessionState(preserveMessage = true)
    }

    private fun validateAuthInput(email: String, password: String): Boolean {
        authValidationMessage(email, password)?.let {
            setMessage(it)
            return false
        }
        return true
    }

    private fun resumePairRequestObserver() {
        val deviceId = pendingPairDeviceId ?: return
        val requestId = pendingPairRequestId ?: return
        observePairRequest(deviceId, requestId)
    }

    private fun observePairRequest(deviceId: String, requestId: String) {
        syncRepository?.expirePairRequests(deviceId, serverClock.now())
        syncRepository?.observePairRequest(
            deviceId,
            requestId,
            onValue = { request ->
                setState { it.copy(pairRequest = request) }
                when (request?.status) {
                    PolicyConstants.PAIR_ACCEPTED -> {
                        clearPersistedPairRequest()
                        setMessage("Laptop pairing confirmed")
                        attachDeviceList()
                    }
                    PolicyConstants.PAIR_REJECTED -> {
                        clearPersistedPairRequest()
                        setMessage(request.error ?: "Laptop rejected the pairing request")
                    }
                    PolicyConstants.PAIR_EXPIRED -> {
                        clearPersistedPairRequest()
                        setMessage("Pairing request expired")
                    }
                    PolicyConstants.PAIR_FAILED -> {
                        clearPersistedPairRequest()
                        setMessage(request.error ?: "Laptop pairing failed")
                    }
                }
            },
            onError = ::setMessage
        )
    }

    private fun clearPersistedPairRequest() {
        pendingPairDeviceId = null
        pendingPairRequestId = null
        selectionPrefs.edit()
            .remove("pendingPairDeviceId")
            .remove("pendingPairRequestId")
            .apply()
        syncRepository?.clearPairRequestObserver()
    }

    private fun controlSent() = setMessage("Sent to laptop; waiting for acknowledgement")

    private fun promoteConfirmedControl() {
        val current = state.value
        val desired = current.desiredControl ?: return
        val applied = current.appliedRevision
        if (applied.revisionId != desired.revisionId ||
            applied.status != PolicyConstants.SYNC_STATUS_APPLIED
        ) return
        cancelAllOptimisticPolicyCleanupJobs()
        pendingDeviceBonusDelta = 0
        pendingAppBonusDeltas.clear()
        setState {
            it.copy(
                confirmedControl = desired,
                policies = desired.toParentPolicies(),
                modes = desired.toParentModes(),
                activeMode = desired.toParentActiveMode(),
                safeMode = desired.toParentSafeMode(),
                optimisticPolicies = emptyMap(),
                optimisticPolicyEntries = emptyMap(),
                confirmedStates = matchingRuntimeStates(
                    desired.revisionId,
                    latestRuntimeStates
                )
            )
        }
    }

    private fun promoteConfirmedRuntimeStates() {
        val confirmedRevision = state.value.confirmedControl?.revisionId ?: return
        val matching = matchingRuntimeStates(confirmedRevision, latestRuntimeStates)
        if (matching.isEmpty()) return
        setState { it.copy(confirmedStates = matching) }
    }

    private fun submitControlOperation(operation: ControlOperation) {
        when (state.value.controlAvailability) {
            ControlAvailability.VALID -> executeControlOperation(operation)
            ControlAvailability.INVALID -> {
                setMessage("Control changes are disabled until synchronized control is repaired")
            }
            ControlAvailability.MISSING,
            ControlAvailability.UNKNOWN -> {
                pendingControlOperations.addLast(operation)
                setMessage("Preparing synchronized laptop controls; your change is queued")
                maybeSeedControlV2()
            }
        }
    }

    private fun flushPendingControlOperations() {
        while (pendingControlOperations.isNotEmpty()) {
            executeControlOperation(pendingControlOperations.removeFirst())
        }
    }

    private fun executeControlOperation(operation: ControlOperation) {
        val deviceId = state.value.selectedDeviceId ?: return setMessage("Select a laptop first")
        val repository = writer ?: return setMessage("Firebase is unavailable")
        when (operation) {
            is ControlOperation.UpdatePolicy -> {
                var opRevisionId: String? = null
                repository.updatePolicy(
                    deviceId,
                    operation.packageName,
                    operation.policy,
                    ::controlSent,
                    onError = { msg ->
                        clearOptimisticPolicy(operation.packageName, opRevisionId)
                        setMessage(msg)
                    },
                    onRevisionId = { revId ->
                        opRevisionId = revId
                        setState { current ->
                            val existing = current.optimisticPolicyEntries[operation.packageName]
                            if (existing != null && existing.policy == operation.policy) {
                                current.copy(
                                    optimisticPolicyEntries = current.optimisticPolicyEntries + (
                                        operation.packageName to existing.copy(revisionId = revId)
                                    )
                                )
                            } else {
                                current
                            }
                        }
                    }
                )
            }
            is ControlOperation.SetPin -> {
                viewModelScope.launch {
                    withContext(Dispatchers.Default) {
                        repository.setPin(deviceId, operation.pin, ::controlSent, ::setMessage)
                    }
                }
            }
            is ControlOperation.CreateMode ->
                repository.createMode(deviceId, operation.name, ::controlSent, ::setMessage)
            is ControlOperation.RenameMode ->
                repository.updateModeName(deviceId, operation.modeId, operation.name, ::controlSent, ::setMessage)
            is ControlOperation.DeleteMode ->
                repository.deleteMode(
                    deviceId,
                    operation.modeId,
                    operation.activeModeId,
                    ::controlSent,
                    ::setMessage
                )
            is ControlOperation.UpdateModePolicy ->
                repository.updateModePolicy(
                    deviceId,
                    operation.modeId,
                    operation.packageName,
                    operation.policy,
                    ::controlSent,
                    ::setMessage
                )
            is ControlOperation.SetActiveMode ->
                repository.setActiveMode(deviceId, operation.mode, ::controlSent, ::setMessage)
            is ControlOperation.StartSafeMode ->
                repository.startSafeMode(deviceId, operation.durationMinutes, ::controlSent, ::setMessage)
            ControlOperation.StopSafeMode ->
                repository.stopSafeMode(deviceId, ::controlSent, ::setMessage)
            is ControlOperation.UpdateBudget ->
                repository.updateBudget(deviceId, operation.dailyLimitMinutes, ::controlSent, ::setMessage)
            is ControlOperation.UpdateAllowlist ->
                repository.updateAllowlist(deviceId, operation.enabled, ::controlSent, ::setMessage)
            is ControlOperation.UpdateExemptAdmins ->
                repository.updateExemptAdmins(deviceId, operation.enabled, ::controlSent, ::setMessage)
            is ControlOperation.UpdateDisableTaskManager ->
                repository.updateDisableTaskManager(deviceId, operation.enabled, ::controlSent, ::setMessage)
            is ControlOperation.UpdateSchedule ->
                repository.updateSchedule(deviceId, operation.schedule, ::controlSent, ::setMessage)
            is ControlOperation.UpdateAutoModes ->
                repository.updateAutoModes(deviceId, operation.rules, ::controlSent, ::setMessage)
            is ControlOperation.UpdateSiteRules ->
                repository.updateSiteRules(deviceId, operation.rules, ::controlSent, ::setMessage)
            is ControlOperation.UpdateStrictFocus ->
                repository.updateStrictFocus(deviceId, operation.strictFocus, ::controlSent, ::setMessage)
            is ControlOperation.UpdateInstantLock ->
                repository.setInstantLock(deviceId, operation.instantLock, ::controlSent, ::setMessage)
            is ControlOperation.UpdateGuardFlags ->
                repository.updateGuardFlags(deviceId, operation.guardFlags, ::controlSent, ::setMessage)
            is ControlOperation.GrantBonus -> {
                val baseBonus = state.value.desiredControl?.bonus ?: state.value.confirmedControl?.bonus
                val totalMinutes = if (operation.appKey.isNullOrBlank()) {
                    pendingDeviceBonusDelta += operation.minutes
                    pendingDeviceBonusDelta
                } else {
                    val next = (pendingAppBonusDeltas[operation.appKey] ?: 0) + operation.minutes
                    pendingAppBonusDeltas[operation.appKey] = next
                    next
                }
                repository.grantBonus(
                    deviceId,
                    baseBonus,
                    operation.appKey,
                    totalMinutes.coerceIn(1, 1440),
                    onSuccess = {
                        if (operation.appKey.isNullOrBlank()) {
                            pendingDeviceBonusDelta = (pendingDeviceBonusDelta - totalMinutes).coerceAtLeast(0)
                        } else {
                            val rem = (pendingAppBonusDeltas[operation.appKey] ?: 0) - totalMinutes
                            if (rem <= 0) pendingAppBonusDeltas.remove(operation.appKey) else pendingAppBonusDeltas[operation.appKey] = rem
                        }
                        controlSent()
                    },
                    onError = { msg ->
                        if (operation.appKey.isNullOrBlank()) {
                            pendingDeviceBonusDelta = (pendingDeviceBonusDelta - operation.minutes).coerceAtLeast(0)
                        } else {
                            val rem = (pendingAppBonusDeltas[operation.appKey] ?: 0) - operation.minutes
                            if (rem <= 0) pendingAppBonusDeltas.remove(operation.appKey) else pendingAppBonusDeltas[operation.appKey] = rem
                        }
                        setMessage(msg)
                    }
                )
            }
            ControlOperation.ResetBonus ->
                repository.resetBonus(deviceId, ::controlSent, ::setMessage)
            is ControlOperation.UpdateContentFilter ->
                repository.updateContentFilter(deviceId, operation.filter, ::controlSent, ::setMessage)
            is ControlOperation.UpdateCustomBlockedDomains ->
                repository.updateCustomBlockedDomains(
                    deviceId,
                    operation.domains,
                    operation.registry,
                    ::controlSent,
                    ::setMessage
                )
        }
    }

    fun clearMessage() = setMessage(null)

    fun reportError(msg: String) = setMessage(msg)

    fun reportMessage(msg: String) = setMessage(msg)

    private fun scheduleOptimisticPolicyCleanup(packageName: String, writtenAtMono: Long) {
        optimisticPolicyCleanupJobs.remove(packageName)?.cancel()
        optimisticPolicyCleanupJobs[packageName] = viewModelScope.launch {
            delay(OPTIMISTIC_POLICY_TTL_MS)
            setState { current ->
                val entry = current.optimisticPolicyEntries[packageName]
                if (entry != null && entry.expiresAtMs <= SystemClock.elapsedRealtime()) {
                    current.copy(optimisticPolicyEntries = current.optimisticPolicyEntries - packageName)
                } else {
                    current
                }
            }
            optimisticPolicyCleanupJobs.remove(packageName)
        }
    }

    private fun clearOptimisticPolicy(packageName: String, revisionId: String? = null) {
        optimisticPolicyCleanupJobs.remove(packageName)?.cancel()
        setState { current ->
            val existingEntry = current.optimisticPolicyEntries[packageName]
            val nextEntries = if (existingEntry == null || existingEntry.revisionId == null || existingEntry.revisionId == revisionId) {
                current.optimisticPolicyEntries - packageName
            } else {
                current.optimisticPolicyEntries
            }
            current.copy(
                optimisticPolicies = current.optimisticPolicies - packageName,
                optimisticPolicyEntries = nextEntries
            )
        }
    }

    private fun cancelAllOptimisticPolicyCleanupJobs() {
        optimisticPolicyCleanupJobs.values.forEach { it.cancel() }
        optimisticPolicyCleanupJobs.clear()
    }

    private fun setMessage(message: String?) = setState { it.copy(message = message) }

    private inline fun setState(transform: (ParentSyncUiState) -> ParentSyncUiState) {
        _state.update { transform(it) }
    }

    override fun onCleared() {
        auth.removeAuthStateListener(authListener)
        authTimeoutJob?.cancel()
        writer?.clearQueue()
        syncRepository?.close()
        serverClock.stop()
        super.onCleared()
    }

    private companion object {
        const val SERVER_NOW_TICK_MS = 5_000L
        const val AUTH_TIMEOUT_MS = 15_000L
    }
}
