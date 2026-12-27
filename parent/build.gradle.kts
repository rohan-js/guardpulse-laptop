import java.io.FileInputStream
import java.security.KeyStore
import java.security.MessageDigest
import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
    id("org.jetbrains.kotlin.plugin.serialization")
    id("com.google.devtools.ksp")
    id("com.google.dagger.hilt.android")
}

val firebaseProperties = Properties().apply {
    rootProject.file("firebase.local.properties").takeIf { it.isFile }?.inputStream()?.use(::load)
}
val signingProperties = Properties().apply {
    rootProject.file("signing.local.properties").takeIf { it.isFile }?.inputStream()?.use(::load)
}
val releaseRequested = gradle.startParameter.taskNames.any { it.contains("release", ignoreCase = true) }
fun quoted(value: String) = "\"${value.replace("\\", "\\\\").replace("\"", "\\\"")}\""
fun firebaseValue(name: String, placeholder: String) = firebaseProperties.getProperty(name) ?: placeholder

android {
    namespace = "com.guardpulse.parentcontrol.parent"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.guardpulse.laptop.parent"
        minSdk = 26
        targetSdk = 36
        versionCode = providers.gradleProperty("guardpulse.versionCode").orElse("2").get().toInt()
        versionName = providers.gradleProperty("guardpulse.versionName").orElse("0.2.0").get()
    }

    signingConfigs {
        create("privateRelease") {
            if (signingProperties.isNotEmpty()) {
                storeFile = rootProject.file(signingProperties.getProperty("storeFile"))
                storePassword = signingProperties.getProperty("storePassword")
                keyAlias = signingProperties.getProperty("keyAlias")
                keyPassword = signingProperties.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        getByName("debug") {
            buildConfigField("String", "FIREBASE_APP_ID", quoted(firebaseValue("parent.appId", "YOUR_PARENT_FIREBASE_APP_ID")))
            buildConfigField("String", "FIREBASE_API_KEY", quoted(firebaseValue("firebase.apiKey", "YOUR_FIREBASE_API_KEY")))
            buildConfigField("String", "FIREBASE_PROJECT_ID", quoted(firebaseValue("firebase.projectId", "your-firebase-project-id")))
            buildConfigField(
                "String",
                "FIREBASE_DATABASE_URL",
                quoted(firebaseValue("firebase.databaseUrl", "https://your-firebase-project-id-default-rtdb.firebaseio.com"))
            )
            buildConfigField(
                "String",
                "FIREBASE_GCM_SENDER_ID",
                quoted(firebaseValue("firebase.gcmSenderId", ""))
            )
        }
        getByName("release") {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.getByName("privateRelease")
            buildConfigField(
                "String",
                "FIREBASE_APP_ID",
                quoted(firebaseValue("parent.appId", "YOUR_PARENT_FIREBASE_APP_ID"))
            )
            buildConfigField(
                "String",
                "FIREBASE_API_KEY",
                quoted(firebaseValue("firebase.apiKey", "YOUR_FIREBASE_API_KEY"))
            )
            buildConfigField(
                "String",
                "FIREBASE_PROJECT_ID",
                quoted(firebaseValue("firebase.projectId", "your-firebase-project-id"))
            )
            buildConfigField(
                "String",
                "FIREBASE_DATABASE_URL",
                quoted(firebaseValue("firebase.databaseUrl", "https://example.invalid"))
            )
            buildConfigField(
                "String",
                "FIREBASE_GCM_SENDER_ID",
                quoted(firebaseValue("firebase.gcmSenderId", ""))
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    buildFeatures {
        compose = true
        buildConfig = true
    }
}

val verifyParentReleaseConfiguration = tasks.register("verifyParentReleaseConfiguration") {
    doLast {
        if (!releaseRequested) return@doLast
        val requiredFirebase = listOf("firebase.apiKey", "firebase.projectId", "firebase.databaseUrl", "parent.appId")
        require(requiredFirebase.all { !firebaseProperties.getProperty(it).isNullOrBlank() }) {
            "Release Firebase values are missing from ignored firebase.local.properties"
        }
        val requiredSigning = listOf("storeFile", "storePassword", "keyAlias", "keyPassword", "expectedSha256")
        require(requiredSigning.all { !signingProperties.getProperty(it).isNullOrBlank() }) {
            "Release signing values are missing from ignored signing.local.properties"
        }
        val store = rootProject.file(signingProperties.getProperty("storeFile"))
        val keyStore = KeyStore.getInstance(signingProperties.getProperty("storeType", "JKS"))
        FileInputStream(store).use {
            keyStore.load(it, signingProperties.getProperty("storePassword").toCharArray())
        }
        val certificate = keyStore.getCertificate(signingProperties.getProperty("keyAlias"))
            ?: error("Release signing certificate was not found")
        val actual = MessageDigest.getInstance("SHA-256")
            .digest(certificate.encoded)
            .joinToString("") { "%02x".format(it) }
        require(actual.equals(signingProperties.getProperty("expectedSha256").replace(":", ""), true)) {
            "Release signing certificate SHA-256 does not match the installed parent certificate"
        }
    }
}
tasks.matching { it.name == "preReleaseBuild" }.configureEach {
    dependsOn(verifyParentReleaseConfiguration)
}

dependencies {
    implementation(project(":shared"))
    implementation(platform("com.google.firebase:firebase-bom:33.12.0"))
    implementation(platform("androidx.compose:compose-bom:2025.12.00"))
    implementation("androidx.core:core-ktx:1.16.0")
    implementation("androidx.core:core-splashscreen:1.0.1")
    implementation("androidx.activity:activity-compose:1.10.1")
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.8.7")
    implementation("androidx.lifecycle:lifecycle-runtime-compose:2.8.7")
    implementation("androidx.navigation:navigation-compose:2.9.0")
    implementation("androidx.fragment:fragment-ktx:1.8.6")
    implementation("androidx.biometric:biometric:1.1.0")
    implementation("androidx.browser:browser:1.8.0")
    implementation("androidx.work:work-runtime-ktx:2.10.0")
    implementation("androidx.compose.material3:material3:1.4.0")
    implementation("androidx.compose.material3:material3-adaptive-navigation-suite:1.4.0")
    implementation("androidx.compose.material:material-icons-extended")
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("com.google.dagger:hilt-android:2.56.2")
    ksp("com.google.dagger:hilt-compiler:2.56.2")
    implementation("androidx.hilt:hilt-navigation-compose:1.2.0")
    implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.8.1")
    implementation("org.jetbrains.kotlinx:kotlinx-collections-immutable:0.3.8")
    implementation("com.journeyapps:zxing-android-embedded:4.3.0")
    implementation("com.google.firebase:firebase-auth")
    implementation("com.google.firebase:firebase-database")
    implementation("com.google.firebase:firebase-messaging")
    debugImplementation("androidx.compose.ui:ui-tooling")
    testImplementation("junit:junit:4.13.2")
}
