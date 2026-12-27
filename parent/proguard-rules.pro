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

# Kotlin Serialization (type-safe Navigation routes)
-keepclassmembers class kotlinx.serialization.json.** { *; }
-keepattributes *Annotation*, InnerClasses
-dontnote kotlinx.serialization.AnnotationsKt
-if @kotlinx.serialization.Serializable class **
-keepclassmembers class <1> {
    static <1>$Companion Companion;
}
-if @kotlinx.serialization.Serializable class ** {
    static **$* *;
}
-keepclassmembers class <2>$<3> {
    kotlinx.serialization.KSerializer serializer(...);
}

# Hilt / Dagger
-keep class dagger.hilt.** { *; }
-keep class javax.inject.** { *; }
-keepattributes *Annotation*, InnerClasses, EnclosingMethod, Signature
-dontwarn dagger.hilt.**

# AndroidX Biometric
-keep class androidx.biometric.** { *; }
-dontwarn androidx.biometric.**
