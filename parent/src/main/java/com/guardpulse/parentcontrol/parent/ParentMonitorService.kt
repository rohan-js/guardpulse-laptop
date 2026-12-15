package com.guardpulse.parentcontrol.parent

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import androidx.core.app.NotificationCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.ContextCompat
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.DataSnapshot
import com.google.firebase.database.DatabaseError
import com.google.firebase.database.DatabaseReference
import com.google.firebase.database.FirebaseDatabase
import com.google.firebase.database.Query
import com.google.firebase.database.ValueEventListener
import com.guardpulse.parentcontrol.shared.FirebasePaths
import com.guardpulse.parentcontrol.shared.FirebaseRuntime
import com.guardpulse.parentcontrol.shared.PolicyConstants
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

/**
 * Background foreground service that listens to Firebase RTDB `users/{uid}/devices`
 * and each paired device's `unlockRequests` and `tamperEvents`, firing immediate
 * parent notifications even when [MainActivity] is closed.
 */
class ParentMonitorService : Service() {
    private var database: DatabaseReference? = null
    private var devicesQuery: Query? = null
    private var devicesListener: ValueEventListener? = null
    private val deviceListeners = mutableMapOf<String, MutableList<Pair<Query, ValueEventListener>>>()
    private val seenUnlockIds = mutableMapOf<String, MutableSet<String>>()
    private val seenTamperIds = mutableMapOf<String, MutableSet<String>>()
    private val unlockInitialized = mutableSetOf<String>()
    private val tamperInitialized = mutableSetOf<String>()

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        ensureChannel(this)
        ensureMonitorChannel(this)
        val status = FirebaseRuntime.initialize(applicationContext)
        if (status.configured) {
            database = FirebaseDatabase.getInstance().reference
        }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (intent?.action == ACTION_STOP) {
            stopSelf()
            return START_NOT_STICKY
        }
        val notification = buildNotification()
        val fgsType = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC
        } else {
            0
        }
        ServiceCompat.startForeground(this, NOTIFICATION_ID, notification, fgsType)
        _isRunningFlow.value = true
        attachListeners()
        return START_STICKY
    }

    override fun onDestroy() {
        detachAllListeners()
        _isRunningFlow.value = false
        super.onDestroy()
    }

    private fun attachListeners() {
        detachAllListeners()
        val db = database ?: return
        val uid = FirebaseAuth.getInstance().currentUser?.uid ?: return
        val ref = db.child(FirebasePaths.userDevices(uid))
        val listener = object : ValueEventListener {
            override fun onDataChange(snapshot: DataSnapshot) {
                val deviceIds = snapshot.children.mapNotNull { it.key }.toSet()
                syncDeviceListeners(db, deviceIds)
            }

            override fun onCancelled(error: DatabaseError) = Unit
        }
        ref.addValueEventListener(listener)
        devicesQuery = ref
        devicesListener = listener
    }

    private fun syncDeviceListeners(db: DatabaseReference, deviceIds: Set<String>) {
        val removed = deviceListeners.keys - deviceIds
        removed.forEach { deviceId ->
            deviceListeners.remove(deviceId)?.forEach { (query, listener) ->
                query.removeEventListener(listener)
            }
            seenUnlockIds.remove(deviceId)
            seenTamperIds.remove(deviceId)
            unlockInitialized.remove(deviceId)
            tamperInitialized.remove(deviceId)
        }

        val added = deviceIds - deviceListeners.keys
        added.forEach { deviceId ->
            val registrations = mutableListOf<Pair<Query, ValueEventListener>>()
            val unlockQuery = db.child(FirebasePaths.deviceUnlockRequests(deviceId))
                .orderByChild("createdAt")
                .limitToLast(20)
            val unlockListener = object : ValueEventListener {
                override fun onDataChange(snapshot: DataSnapshot) {
                    val now = System.currentTimeMillis()
                    val requests = snapshot.children.mapNotNull { child ->
                        val requestId = child.child("requestId").getValue(String::class.java)
                            ?: child.key
                            ?: return@mapNotNull null
                        UnlockRequest(
                            requestId = requestId,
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
                    }
                    val seen = seenUnlockIds.getOrPut(deviceId) { mutableSetOf() }
                    val pending = requests.filter {
                        it.status == PolicyConstants.UNLOCK_PENDING && (it.expiresAt ?: Long.MAX_VALUE) > now
                    }
                    if (!unlockInitialized.add(deviceId)) {
                        pending.filter { it.requestId !in seen }.forEach { request ->
                            notifyUnlockRequest(this@ParentMonitorService, request)
                        }
                    }
                    seen.addAll(requests.map { it.requestId })
                }

                override fun onCancelled(error: DatabaseError) = Unit
            }
            unlockQuery.addValueEventListener(unlockListener)
            registrations += unlockQuery to unlockListener

            val tamperQuery = db.child(FirebasePaths.deviceTamperEvents(deviceId))
                .orderByChild("createdAt")
                .limitToLast(20)
            val tamperListener = object : ValueEventListener {
                override fun onDataChange(snapshot: DataSnapshot) {
                    val events = snapshot.children.mapNotNull { child ->
                        TamperEvent(
                            eventId = child.key ?: return@mapNotNull null,
                            type = child.child("type").getValue(String::class.java) ?: "",
                            message = child.child("message").getValue(String::class.java),
                            createdAt = child.child("createdAt").getValue(Long::class.java)
                        )
                    }
                    val seen = seenTamperIds.getOrPut(deviceId) { mutableSetOf() }
                    if (!tamperInitialized.add(deviceId)) {
                        events.filter { it.eventId !in seen }.forEach { event ->
                            notifyTamper(this@ParentMonitorService, event)
                        }
                    }
                    seen.addAll(events.map { it.eventId })
                }

                override fun onCancelled(error: DatabaseError) = Unit
            }
            tamperQuery.addValueEventListener(tamperListener)
            registrations += tamperQuery to tamperListener

            deviceListeners[deviceId] = registrations
        }
    }

    private fun detachAllListeners() {
        devicesListener?.let { listener -> devicesQuery?.removeEventListener(listener) }
        devicesListener = null
        devicesQuery = null
        deviceListeners.values.flatten().forEach { (query, listener) ->
            query.removeEventListener(listener)
        }
        deviceListeners.clear()
        seenUnlockIds.clear()
        seenTamperIds.clear()
        unlockInitialized.clear()
        tamperInitialized.clear()
    }

    private fun buildNotification(): Notification {
        val launchIntent = Intent(this, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP
        }
        val pendingIntent = PendingIntent.getActivity(
            this,
            0,
            launchIntent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
        return NotificationCompat.Builder(this, MONITOR_CHANNEL_ID)
            .setSmallIcon(android.R.drawable.ic_lock_idle_lock)
            .setContentTitle("GuardPulse Background Monitor")
            .setContentText("Listening for unlock requests and tamper alerts")
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setOngoing(true)
            .setSilent(true)
            .setContentIntent(pendingIntent)
            .build()
    }

    companion object {
        private const val MONITOR_CHANNEL_ID = "guardpulse_monitor"
        private const val MONITOR_CHANNEL_NAME = "GuardPulse Background Monitor"
        private const val NOTIFICATION_ID = 7001
        private const val ACTION_STOP = "com.guardpulse.parentcontrol.parent.STOP_MONITOR"

        private val _isRunningFlow = MutableStateFlow(false)
        val isRunningFlow: StateFlow<Boolean> = _isRunningFlow.asStateFlow()

        fun ensureMonitorChannel(context: Context) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                val channel = NotificationChannel(
                    MONITOR_CHANNEL_ID,
                    MONITOR_CHANNEL_NAME,
                    NotificationManager.IMPORTANCE_LOW
                ).apply {
                    description = "Silent foreground listener for unlock requests and tamper alerts"
                    setShowBadge(false)
                    enableVibration(false)
                    setSound(null, null)
                }
                val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
                nm.createNotificationChannel(channel)
            }
        }

        fun start(context: Context) {
            ensureMonitorChannel(context)
            val intent = Intent(context, ParentMonitorService::class.java)
            ContextCompat.startForegroundService(context, intent)
        }

        fun stop(context: Context) {
            context.stopService(Intent(context, ParentMonitorService::class.java))
            _isRunningFlow.value = false
        }
    }
}
