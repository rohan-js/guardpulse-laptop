# Firebase models are parsed explicitly; retain no additional application classes.

# WorkManager
-keep class androidx.work.** { *; }
-keep class * extends androidx.work.ListenableWorker {
    public <init>(android.content.Context, androidx.work.WorkerParameters);
}
-keep class com.guardpulse.parentcontrol.parent.ParentAlertWorker {
    public <init>(android.content.Context, androidx.work.WorkerParameters);
}

# Firebase Cloud Messaging
-keep class com.google.firebase.messaging.** { *; }
-keep class com.guardpulse.parentcontrol.parent.GuardPulseMessagingService { *; }
