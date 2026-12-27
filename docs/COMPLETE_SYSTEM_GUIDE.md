# GuardPulse Laptop — Complete System & Architecture Guide (`v0.3.0`)

> **Purpose:** End-to-end technical reference for **GuardPulse Laptop `v0.3.0`** — covering its tech stack, repository layout, `.NET 10.0` NativeAOT-ready Windows stack (`Service`, `Watchdog`, `Healer`, `NativeHost`, `Session`), Android `targetSdk 36` parent app (Spark-safe `WorkManager` + optional `FCM`), Svelte 5 real-time PWA (`web/`), legacy hosted console (`hosted/`), unified MV3 browser extension (`extension/`), JSON Schema SSOT (`schema/`), Firebase RTDB schema & V2.1 rules, installer hardening, and verified build/test/deploy commands.

---

## 1. Product Overview & Use Cases

**GuardPulse Laptop** is a real-time parental-control and self-control platform for **Windows 10/11 (x64)** laptops, managed remotely from an **Android Parent App** or **Web Console / PWA** backed by **Firebase Realtime Database (`guardpulse-laptop-sg`, Spark free tier)**.

1. **Family / Multi-Account Device (`exemptAdmins = true`):** Installed once as a Windows `SYSTEM` service under an Administrator account; enforces policies across all Standard user accounts (even when Admin is logged out) while exempting Administrator accounts from app locks and Task Manager restrictions.
2. **Single-User / Self-Control Device (`exemptAdmins = false`, default):** Enforces locks even on Administrator accounts, with **Strict Focus** mode (timed lock requiring a 60-second cooldown + 4-word random phrase challenge), hardened service SDDL (`Administrators` cannot trivially stop/modify the service), and PIN-gated uninstall.

---

## 2. Complete Tech Stack (`v0.3.0`)

| Layer | Technology / Stack | Exact Versions & Key Libraries |
|---|---|---|
| **Windows Protocol & Core** | C# / `.NET 10.0` LTS (`net10.0`, `<IsAotCompatible>true</IsAotCompatible>`) | SDK `10.0.405`, source-generated `CoreJsonContext`, `Microsoft.Extensions.Logging.Abstractions` `10.0.0`, pure-managed RFC 7748 X25519 + HKDF-SHA256 + AES-256-GCM |
| **Windows Services & Companions** | C# / `.NET 10.0` LTS (`GuardPulse.Agent.Service`, `GuardPulse.Watchdog`, `GuardPulse.Healer`, `GuardPulse.NativeHost`) | `Microsoft.Extensions.Hosting` `10.0.0`, `Microsoft.Extensions.Hosting.WindowsServices` `10.0.0`, ETW (`Microsoft-Windows-Kernel-Process` `0x10`), Dynamic User-Mode WFP (`FWPM_SESSION_FLAG_DYNAMIC`), `ServiceJsonContext` |
| **Windows Session UI Agent** | C# / WPF + WinForms Tray (`net10.0-windows`) | `SessionJsonContext`, `EngagementSensor` (`GetLastInputInfo` + WASAPI peak metering), `QRCoder` `1.4.3`, `DwmBlur` acrylic glass, `WH_KEYBOARD_LL` guard |
| **Windows Installer** | **Inno Setup 6.7.3** + PowerShell | Self-contained publish (`Service`, `Session`, `Watchdog`, `Healer`, `NativeHost`), transparent Programs & Features PIN-gated uninstaller, hardened SDDL |
| **Browser Extensions** | Unified **Manifest V3** (`extension/`) | Chromium (`Chrome`/`Edge`/`Brave`/`Vivaldi`) + Firefox MV3 (`declarativeNetRequest`, `nativeMessaging`, YouTube Shorts/channel guard, per-site daily budgets, auto-reload `blocked.html`) |
| **Android Parent App** | Kotlin + Jetpack Compose + Material 3 (`:parent`, `:shared`) | **Gradle `8.11.1`**, **AGP `8.9.1`**, **Kotlin `2.1.20`**, **Compose BoM `2025.04.00`**, **Firebase BoM `33.12.0`**, **`compileSdk 36` / `targetSdk 36`**, `minSdk 26`, JDK `21`, `WorkManager` `2.10.0` + optional `firebase-messaging` |
| **Web Console (PWA)** | **Svelte 5 + Vite 6 + TypeScript** (`web/`) | `svelte@^5.20.0`, `vite@^6.1.0`, `firebase@^11.3.0` (real-time `onValue` WebSockets), WebCrypto PBKDF2-600k + X25519 E2EE (`hosted/index.html` also maintained & bugfixed) |
| **Schema SSOT & Codegen** | JSON Schema Draft 2020-12 (`schema/`) | Zero-dependency Node emitters (`generate.mjs`, `validate.mjs`) + 4 cryptographic golden vectors |
| **Backend & Hosting** | Firebase Singapore (`guardpulse-laptop-sg`, Spark free tier) | RTDB (`guardpulse-laptop-sg-default-rtdb`), Auth (Email/Password + Anonymous), Hosting (`https://guardpulse-laptop-sg.web.app`). Optional Blaze `functions/` (`asia-southeast1`, Node 24, TS) scaffolded |
| **CI/CD & OTA** | GitHub Actions + GitHub Releases | `.github/workflows/ci.yml` & `release.yml`, 30-min automatic OTA polling + instant `checkUpdate` command + optional ECDSA P-256 / Ed25519 detached signatures + 60s Watchdog rollback |

---

## 3. Repository Layout

```text
guardpulse-laptop/
├── .github/workflows/
│   ├── ci.yml                     # .NET 10, schema, extension, web-pwa, functions, android, firebase-rules, E2E
│   └── release.yml                # Automated Windows + Android + manifest.json (+ optional .sig) release
├── schema/                        # Single Source of Truth (JSON Schema Draft 2020-12)
│   ├── v2/                        # control-snapshot, sync-protocol, pipe-ipc, browser-native-msg, e2ee-envelope
│   ├── golden/                    # control-v2-valid, pin-hash-pbkdf2-600k, package-keys, e2ee-x25519
│   ├── codegen/                   # generate.mjs + validate.mjs (C# AOT, Kotlin, TS emitters)
│   └── generated/                 # ControlSnapshotV2.g.cs, ControlSnapshotV2.g.kt, guardpulse-v2.g.d.ts
├── extension/                     # Unified Manifest V3 Browser Extension (Chromium + Firefox)
│   ├── manifest.chromium.json
│   ├── manifest.firefox.json
│   ├── rulesets/                  # Static DNR category rulesets (adult, gambling, gaming, social)
│   ├── src/                       # compat, matcher, native-client, youtube-guard, blocked.{html,css,js}, service-worker
│   ├── scripts/                   # build-rulesets.mjs, package.mjs -> dist/{chromium,firefox}
│   └── test/matcher.test.mjs      # 9 Node unit tests
├── web/                           # Svelte 5 + Vite 6 + TS + Firebase v11 real-time PWA
│   ├── public/                    # manifest.webmanifest, icon.svg, firebase-messaging-sw.js
│   └── src/                       # lib/{firebase,protocol,pin,e2ee,store.svelte,writer}.ts + components/
├── hosted/                        # Maintained single-file REST fallback console (92 harness checks)
├── functions/                     # Optional Blaze Cloud Functions v2 (FCM push + nightly retention)
├── firebase/
│   ├── database.rules.json        # V2 + additive V2.1 RTDB rules (guardpulse-laptop-sg)
│   ├── database.rules.test.js     # 66 Jest emulator security tests
│   └── guard-rules-project.js     # Enforces default project == guardpulse-laptop-sg
├── parent/ & shared/              # Android Parent App (targetSdk 36, WorkManager + optional FCM, E2EE)
├── windows/
│   ├── GuardPulse.Laptop.sln
│   ├── content-blocklists/        # Curated domain lists (adult, gambling, gaming, social)
│   ├── installer/                 # Inno Setup 6.7.3 transparent PIN-gated installer + build-installer.ps1
│   ├── src/
│   │   ├── GuardPulse.Protocol/   # net10.0, IsAotCompatible
│   │   ├── GuardPulse.Agent.Core/ # net10.0, CoreJsonContext, TpmStateSeal, HashChainAuditLog, AppIdentity, E2eeCrypto
│   │   ├── GuardPulse.Agent.Service/ # net10.0, EtwProcessMonitor, WfpController, ProcessSuspender, AgentPipeHost
│   │   ├── GuardPulse.Watchdog/   # Mutual SYSTEM watchdog service + 60s OTA rollback guard
│   │   ├── GuardPulse.Healer/     # Native compiled scheduled-task healer (replaces sentinel.ps1)
│   │   ├── GuardPulse.NativeHost/ # 4-byte LE stdio-to-pipe Native Messaging bridge for extension/
│   │   └── GuardPulse.Agent.Session/ # net10.0-windows, LockWindow, EngagementSensor (WASAPI+idle), SessionJsonContext
│   └── tests/
│       ├── GuardPulse.Protocol.Tests/   # 162 passing tests
│       └── GuardPulse.Agent.Core.Tests/ # 220 passing tests (incl. SecurityPrimitivesTests + EmulatorIntegrationTests)
└── docs/
    ├── COMPLETE_SYSTEM_GUIDE.md
    └── SIGNPATH_AND_STORES.md     # $0 SignPath OSS, Edge Add-ons ($0), Firefox AMO ($0), optional CWS ($5)
```

---

## 4. Key Architectural Pillars (`v0.3.0`)

### 4.1 Windows Security & Enforcement (`.NET 10.0`)
- **Zero-Reflection AOT Readiness:** `Protocol`, `Core`, `Service`, `Session`, `Watchdog`, `Healer`, and `NativeHost` all compile with **`0` `IL2026`/`IL3050` warnings** using source-generated `JsonSerializerContext` classes.
- **Event-Driven Process Enforcement:** `EtwProcessMonitor` consumes `Microsoft-Windows-Kernel-Process` (`0x10`) in real time (with Toolhelp32 polling fallback when non-elevated). `AppIdentityResolver` catches renamed copies of blocked apps via PE `OriginalFilename`, Authenticode publisher/thumbprint, and SHA-256 / partial digest LRU cache. `ProcessSuspender` adds nested **Job Object** containment and `VerifySuspendedNotResumed()` tamper checks.
- **Dynamic User-Mode WFP (`WfpController`):** Uses `FWPM_SESSION_FLAG_DYNAMIC` so all filters auto-delete instantly on crash/close — zero permanent internet breakage. Weight-15 baseline permits keep loopback, LAN, link-local, and DHCP (`67, 68, 546, 547`) alive; supports per-app internet cutoff and opt-in encrypted DNS (DoT/DoQ/DoH) blocking.
- **Removed Hazardous/Legacy Components:** Deleted disabled `LocalDnsProxy.cs` & `DnsAdapterManager.cs`, removed insecure `LocalMachine` `.mirror` DPAPI backups from `DpapiSecretStore.cs`, and replaced hidden `devdiag.{exe,dat,msg}` / `SystemComponent=1` / `StripUninstallerMetadata` with a transparent Programs & Features entry and PIN-gated uninstaller.
- **TPM Integrity & Audit Chain:** `TpmStateSeal` seals state via TPM 2.0 CNG RSA-2048 OAEP (gracefully falling back to SYSTEM DPAPI on VMs/non-TPM hardware). `HashChainAuditLog` appends HMAC-SHA256 hash-chained JSONL entries (`audit.jsonl`).
- **Dual Native Mutual Watchdog:** `GuardPulseWatchdogService` (`GuardPulse.Watchdog.exe`) monitors `GuardPulseDeviceService` every `2s` over the `SYSTEM`-only `guardpulse-watchdog` pipe and handles the 60-second OTA health-check rollback window. `GuardPulseHealer.exe` replaces `sentinel.ps1` with zero PowerShell/AMSI footprint.
- **Engagement-Aware Usage Accounting:** `EngagementSensor` combines `GetLastInputInfo` (`90s` idle cutoff) with WASAPI `IAudioMeterInformation::GetPeakValue` (`45m` passive-audio cap) so abandoned tabs don't drain budgets while lectures keep running.
- **E2EE & Optional Snapshot Notice:** `E2eeCrypto` implements pure `.NET 10` RFC 7748 X25519 + HKDF-SHA256 + AES-256-GCM. `captureSnapshot` supports an optional `showNotice` pipe flag reusing `Localization.cs` `toast.snapshotTitle`/`toast.snapshotBody`.

### 4.2 Browser Extension & Native Messaging
- Unified **MV3** extension (`extension/`) packaged for Chromium (`dist/chromium`) and Firefox (`dist/firefox`) with static DNR rulesets, `matcher.js` (www-canonical exact domains, suffix categories, segment-boundary paths, `view-source:`, `%xx`, YouTube Shorts/channel handles/IDs, per-site daily budgets), and auto-reloading `blocked.html`.
- Bridged to `GuardPulseDeviceService` via `GuardPulse.NativeHost.exe` over the scoped `guardpulse-laptop-nativehost` pipe (cannot send `pin`, `recoveryCode`, or `focusOverride`).

### 4.3 Android Parent App (`targetSdk 36`, Spark-Safe) & Svelte 5 PWA (`web/`)
- **No `dataSync` FGS Crash Cliff:** `ParentMonitorService` is removed and replaced with `ParentAlertWorker` (`WorkManager`, 15m periodic checks using persisted seen IDs) + optional `GuardPulseMessagingService` (`FCM` ready with `gcmSenderId` if Blaze Cloud Functions are ever enabled).
- **Android 15/16 Compliance:** `enableEdgeToEdge()`, `statusBarsPadding()`/`navigationBarsPadding()`/`imePadding()`, predictive `BackHandler`, `ActivityResultContracts.RequestPermission`, atomic notification IDs with `PendingIntent`, and `E2eeCrypto.kt` with plaintext fallback for `v0.2.50`.
- **Real-Time Web Console (`web/`):** Svelte 5 runes + Firebase JS SDK v11 `onValue` WebSockets (eliminating 8s REST polling egress bloat), PBKDF2-600k PIN hashing, X25519 E2EE decryption, root `pairRequests` pairing, `Update Available` banner, and PWA manifest.

---

## 5. Verified Test Suites & Build Commands (`v0.3.0`)

| Component | Command | Verified Result |
|---|---|---|
| **Schema SSOT & Golden Vectors** | `node schema/codegen/validate.mjs` | **PASS** (5 schemas, 4 crypto vectors, deterministic codegen) |
| **Firebase Project Guard** | `node firebase/guard-rules-project.js` | **PASS** (`guardpulse-laptop-sg`) |
| **Firebase RTDB Rules** | `Set-Location firebase; npx -y firebase-tools@12 emulators:exec --only database "npx jest --runInBand database.rules.test.js --testTimeout=15000"` | **66 passed, 66 total** |
| **Hosted Web Console (`hosted/`)** | `node hosted/harness.js` | **92 passed, 0 failed** |
| **MV3 Browser Extension** | `npm --prefix extension run build && npm --prefix extension test` | **9 passed, 0 failed** |
| **Svelte 5 PWA (`web/`)** | `npm --prefix web test && npm --prefix web run build` | **16 passed, 0 failed**, `vite build` clean |
| **Optional Cloud Functions** | `npm --prefix functions run build` | **PASS** (`tsc` exit 0) |
| **`.NET 10` Protocol Tests** | `"C:\Users\rohan\AppData\Local\Microsoft\dotnet\dotnet.exe" test windows/tests/GuardPulse.Protocol.Tests --disable-build-servers` | **162 passed, 0 failed** |
| **`.NET 10` Core Tests** | `"C:\Users\rohan\AppData\Local\Microsoft\dotnet\dotnet.exe" test windows/tests/GuardPulse.Agent.Core.Tests --disable-build-servers` | **220 passed, 0 failed** |
| **Android & Shared (`targetSdk 36`)** | `./gradlew.bat :shared:test :parent:test :parent:assembleDebug --no-daemon` | **BUILD SUCCESSFUL** |
| **Windows Installer (`v0.3.0`)** | `powershell -NoProfile -ExecutionPolicy Bypass -File windows/installer/build-installer.ps1` | **`DeviceServiceSetup-0.3.0.exe` (`52.2 MB`)** |

> **Local NativeAOT note:** On dev machines without Visual Studio's C++ linker (`link.exe`), `GuardPulse.Watchdog`, `GuardPulse.Healer`, and `GuardPulse.NativeHost` build with `<IsAotCompatible>true</IsAotCompatible>` (self-contained ReadyToRun). Passing `-UseNativeAot` or building in CI with MSVC Build Tools enables full `PublishAot=true`.
