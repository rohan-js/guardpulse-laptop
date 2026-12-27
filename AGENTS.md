# AGENTS.md — Coding Agent Guide for GuardPulse Laptop

> Companion to `PROJECT_CONTEXT.md`. Read that first for full context; read this for behavioral rules, command cheat-sheets, and definition-of-done.

---

## 1. IDENTITY & SCOPE

* **Product:** GuardPulse Laptop — Windows parental control (SYSTEM service + WPF session agent + Android parent app).
* **Repo root:** `D:\UVM\PROJECTS\somthing1\guardpulse-laptop`
* **Remote origin:** `https://github.com/rohan-js/guardpulse-laptop.git` (public, branch `main`)

### Hard rules

1. Never target `ZCode.exe` or `brave.exe` in any lock/enforcement test — use `C:\Temp\guardpulse-dummy\guardpulse-dummy-app.exe`.
3. Never push device-wide workbook locks (schedule/budget/allowlist) to the paired device without explicit consent.
4. Never commit: `firebase.local.properties`, `signing.local.properties`, `local.properties`, `e2e-session.json`, `.zcode/`, any `bin/` or `obj/` artifacts.
5. Never deploy laptop Firebase rules to a TV project or vice versa.

---

## 2. TOOLCHAIN CHEAT-SHEET

| Task | Command |
|---|---|
| dotnet build | `"C:\Users\rohan\AppData\Local\Microsoft\dotnet\dotnet.exe" build windows/GuardPulse.Laptop.sln` |
| dotnet test | `"C:\Users\rohan\AppData\Local\Microsoft\dotnet\dotnet.exe" test windows/GuardPulse.Laptop.sln` |
| dotnet publish (Service) | `dotnet publish windows/src/GuardPulse.Agent.Service -c Release -r win-x64 --self-contained -p:PublishReadyToRun=true -o windows/publish/service` |
| dotnet publish (Session) | same with `-o windows/publish/session` |
| Android build | `cd <repo-root> && ./gradlew.bat :parent:assembleDebug` |
| Android tests | `./gradlew.bat :parent:test :shared:test` |
| Rules tests | `npm --prefix firebase run test:rules` (uses pinned firebase-tools@12, JDK 17 compatible) |
| Service restart | elevated PS: `Restart-Service GuardPulseDeviceService -Force` |
| Service query | elevated PS: `sc.exe query GuardPulseDeviceService` |
| Read service log | elevated PS: `Get-Content C:\ProgramData\GuardPulse\Laptop\logs\service-*.log -Tail N` |

**Path notes**

* `dotnet` is NOT on PATH. Always use absolute path `C:\Users\rohan\AppData\Local\Microsoft\dotnet\dotnet.exe`.
* JDK 17 at `C:\Program Files\Eclipse Adoptium\jdk-17.0.19.10-hotspot\`. No JDK 21 installed → never invoke bare `firebase emulators:exec`; use `npx -y firebase-tools@12 emulators:exec ...`.
* Android SDK via `local.properties`: `sdk.dir=C:/Users/rohan/AppData/Local/Android/Sdk`.

---

## 3. ELEVATION PATTERN (UAC)

The shell here runs non-elevated. For privileged ops:

1. Write a `.ps1` script to disk under `windows/installer/` or `%TEMP%`.
2. Launch it via `Start-Process powershell -Verb RunAs -Wait -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File',<script>`.
3. Have the script write results to a temp file you can read afterwards.

Inline `-Command '...'` with nested quotes breaks silently. Script-file pattern is reliable. UAC policy on this machine was restored to default (`ConsentPromptBehaviorAdmin=5`) after an earlier temporary silent-elevate experiment (`=0`) — do not change it back without asking.

---

## 4. FILE EDITING RULES

* Preserve LF line endings in all source files. Several past subagent runs flipped files to CRLF causing thousands of phantom diff lines — always verify with `git diff --stat` vs `git diff -w --stat` after batch edits.
* When editing Kotlin/C# via Python heredocs, use raw strings (`r"""..."""`) or escape carefully — regex backslashes get eaten.
* After subagent edits, run `git status --porcelain` and inspect every changed file before committing.

---

## 5. ARCHITECTURE QUICK REFERENCE

Full details in `PROJECT_CONTEXT.md` §2-§3. One-paragraph version:

Windows SYSTEM service (`GuardPulseDeviceService`, display "Device Service") syncs an atomic V2 snapshot from Firebase RTDB `devices/{id}/control/v2`, persists it DPAPI-encrypted, enforces locally (NtSuspendProcess + WPF fullscreen PIN wall in the per-user session agent), writes `sync/applied` acknowledgement, and survives offline/tamper through DPAPI persistence + monotonic clocks + dead-man lockdown + fail-closed `policy-cache.json`. A single `devices/{id}` SSE fans out to `control/v2` / `sync/desired` / `commands`; `pairRequests` stays separate while unpaired. Workbook controls ride the same revision pipeline as validated optional fields.

Enforcement precedence (EnforcementEngine.Decide): self-exempt → SafeMode → schedule → budget → unlock → allowlist → bypass-default → manualBlocked → dailyLimit → none. Reasons `schedule` and `budget` trigger whole-device lockdown suspend; others are per-app.

---

## 6. CURRENT STATE (2026-09-06, 0.2.32 — HISTORICAL; §11 supersedes everything here)

* Head: **f146dfb** — Phone APK 0.2.31 (US instance). Prior **4b56257** (0.2.31) —
  site blocking made genuinely real-time (sync content-filter apply before ack,
  all-window UIA tab enforcement incl. background windows, tab-rules rebroadcast
  on session restart). Prior **db8faa6** (0.2.30) — pairing made permanent
  (one-deep rotation grace, mismatch=expired-retryable, owner re-pair rule);
  UIA tab blocking; extension machinery removed; all shipped defaults on the
  live US database `guardpulse-laptop-control`
  (`https://guardpulse-laptop-control-default-rtdb.firebaseio.com`).
  Pipeline speedups shipped (ControlDebounce 250ms to 20ms, RAM-first fast path,
  warm TCP keep-alive, optimistic parent UI). Sticky session lock + real-time
  parent messages shipped in 0.2.25. This round (uncommitted): rules ownership-transfer
  gating + legacy policy strictness parity (41/41 green, NOT deployed — deploy
  left to main agent), parent client hardening (pending-diff, unlock/safe-mode
  validation, multi-pairing, message UX), installer polling + version single-source.
* Rules deploy state: owner re-pair + messages node live per **db8faa6**/**f4acb4e**
  commit messages ("Deployed live"). The new transfer-gating rule in this working
  tree is NOT yet deployed.
* Paired device: `129b2e39670b44ebadb305a7bd91b6b9` (this machine, DESKTOP-4ILVI11). Legacy ids `52053ba0…`/`4f2dde5e…` are orphans.
* Installer output: `windows/installer/Output/DeviceServiceSetup-0.2.32.exe`
  (version single-sourced from `gradle.properties` via ISCC `/DAppVersion`).
* Phone APK: `release-apk/LAPTOP-PARENT-0.2.31-release.apk`.
* Windows tests green: 133 Protocol + 93 Core (226 total).
* Firebase rules deployed live to `guardpulse-laptop-control` (unchanged by 0.2.14 — no new keys).

---

## 6b. RECENT SHIPPED

- `4079413 Softer lock (taskbar free) + custom website block`: `customBlockedDomains` workbook, GuardCard, hosts custom bucket, rules deployed.
- `ac7c047 Revert to hostile fullscreen lock with sane exits + instant parent removal`: `Maximized+Topmost` revert, mixed Reassert/Hide, Alt+F4 CloseBlockedApp, Win handling, direct `users/{uid}/devices/{id}` delete.
- `a0be1ac Lock: minimize blocked app when wall hides (native feel)`: session-side minimize/restore via user32.
- `553030d Fix Win+D on lock screen (minimize + hide)`: SystemKey==D with Win held now minimizes+hide.
- **Multi-User & Per-User App Inventory Discovery (`InventoryScanner.cs`):** Enumerates all user profile directories from `HKLM\...\ProfileList` and `C:\Users\*`. Scans per-user Start Menus (`AppData\Roaming\...\Start Menu\Programs`), per-user Desktops, and `HKEY_USERS\<SID>\Software\Microsoft\Windows\CurrentVersion\Uninstall` so SYSTEM service captures Roblox Player/Studio (`AppData\Local\Roblox\Versions\*\*.exe`), Discord, Spotify, and per-user app installs.
- **Enterprise Browser URL-Path Blocking (`BrowserPolicyManager.cs`):** Native Windows Administrative Group Policy registry keys (`HKLM\SOFTWARE\Policies\Google\Chrome\URLBlocklist`, `Microsoft\Edge\URLBlocklist`, `BraveSoftware\Brave\URLBlocklist`, `Mozilla\Firefox\WebsiteFilter\Block`) blocking specific URL paths (e.g. `youtube.com/shorts`, `instagram.com/reels`) while keeping main domains accessible.
- **5 & 10-Minute Curfew Warning Heads-Up Toasts (`ToastWindow.xaml` / `ToastWindow.xaml.cs`):** Sleek floating dark-translucent toast at bottom-right corner (`ShowActivated = false` so it never steals focus from games or homework). `AgentHostedService.cs` 15s boundary ticker monitors remaining app/budget time and broadcasts `warningToast` pipe events when $\le 10\text{m}$ and $\le 5\text{m}$ remain.
- **Parent App UI Cleanup & Auto-Commit (`ParentSecurityFeature.kt`):** Removed redundant Allowed Hours and Content Filtering cards. Auto-commits typed URL on Save click without requiring separate `+ Add` tap.
- **Firebase Database Rules Live Deployment:** Upgraded `customBlockedDomains` regex in `database.rules.json` to allow URL path segments (`/shorts`) and deployed live to `guardpulse-laptop-control`.
- **Sub-50ms Ultra-Low Latency Real-Time Sync:**
  - `SyncEngine.cs`: Reduced `ControlDebounceMs` from 250ms $\rightarrow$ 20ms and `DesiredSettleRetryMs` from 500ms $\rightarrow$ 25ms, eliminating $>700\text{ ms}$ of artificial waiting loops.
  - `AgentHostedService.cs`: "RAM-First, Disk-Later" fast-path executing in-memory `EvaluateCurrentForeground()` and process suspension before offloading disk cache, ICACLS, hosts, and RTDB acknowledgement to non-blocking background threads.
  - `RtdbFirebaseClient.cs`: Configured .NET 8 `SocketsHttpHandler` with 15s TCP keep-alive pings and `TCP_NODELAY` to prevent router/carrier sleep latency.
  - `ParentAppsFeature.kt`: Optimistic UI switch toggle without freeze or delay.
- **0.2.37 → 0.2.43 (2026-09-10 → 2026-11-01, all shipped and pushed):**
  - `f2e675f` **0.2.37**: hidden uninstaller `.msg` sidecar fix + `ssPostInstall` net-start retry.
  - `63c2808` **0.2.38**: sync-heal — work-first reconcile loop defeats SSE keep-alive stalls (`sync/applied` no longer freezes); honest freshness on the phone; dead-path inventory rows dropped.
  - `6fcb9c6` / `8e6c868` **0.2.39 / 0.2.40**: custom-sites registry (`devices/{id}/customSites`), per-site block toggle (OFF = blocked), confirm-gated removal; rules deployed live to SG.
  - `d3ed816` → `458957b` (5 commits): **hosted web console** rebuilt to full phone parity at `https://guardpulse-laptop-sg.web.app`, then write-failure hardening (deferred-render fix, 12s auth timeouts, named busy actions, persistent error surface, one-click Write test).
  - `0adafff` **0.2.41**: persisted paired owner (`owner.v2` in secrets.bin) — no fake pairing prompt after reboot.
  - `a61d425` **0.2.42**: latency round — network-change SSE kick, batched ack+state+telemetry write, 10s state cadence, optimistic phone toggles, `pipelineLatencyMs`.
  - `db7cb7b` **security**: PII scrub, de-usernamed paths, per-platform API keys (web referrer-restricted `…1SIk0` / desktop `…0F6VA` / Android SHA-1-pinned `…bZSM`).
  - `36e9c3a` **0.2.43**: event-driven agent revival — pipe-disconnect kick + 2s watchdog scan (`AgentRevivalPlanner`); End Task on the session agent is undone in ~1s.
  - **0.2.46** (2026-11-14, final form of the exact-site fix; supersedes 0.2.44/0.2.45): Chromium grammar VERIFIED IN SOURCE (`components/url_matcher/url_util.cc FilterToComponents`) — a **bare host** sets `match_subdomains=true` (host + ALL subdomains — this was the real music.youtube.com leak at navigation), while a **leading dot** sets `match_subdomains=false` → HOST_EQUALS (exact). The old `[*.]` variant isn't even part of this grammar. `ToBrowserPatterns` now emits dot-prefixed exact patterns: `{".youtube.com", ".www.youtube.com"}`. Tab rules (exactDomains group) + hosts layer unchanged from 0.2.44/0.2.45. Also fixed in 0.2.45: the hosts' custom bucket must not feed BuildTabRules' category set (suffix re-leak).

## 7. IN-FLIGHT WORK (2026-11-01)

Nothing large in flight — the installer shipped long ago (`2fb5f4c`) and every round since is folded into the latest artifacts. Standing items:

* **USER ACTION — reinstall `windows/installer/Output/DeviceServiceSetup-0.2.43.exe` on the DEV machine** (`232a64da…` runs 0.2.35, still live-stalled). **DONE on the kid laptop `0d3fc12f…` 06 Nov** (verified 07 Nov: 2 s watchdog cadence in the log, `protectionHealthy:true`, `pipelineLatencyMs` 4.9 s post-repair). One install folds: 0.2.37 uninstaller `.msg` fix, 0.2.38 sync-heal (fixes the live SSE-stall freezes), 0.2.41 persisted owner, 0.2.42 latency round, 0.2.43 agent revival, desktop API key. After install verify `sync/applied == sync/desired`, and no tray/pairing prompt after reboot.
* **USER ACTION — install `release-apk/LAPTOP-PARENT-0.2.42-release.apk` on the parent phone** (optimistic toggles, honest sync status, custom-sites toggles, Android-restricted key).
* **DEFERRED (agent, only after both laptops run 0.2.43):** restrict/disable the legacy shared Browser key (`c684b4bc-…`, `AIzaSyAAWg…qGp0`) — the two installed agents still authenticate with it. `gcloud services api-keys update c684b4bc-… --allowed-referrers=…` or disable outright.
* **USER ACTION:** rotate the parent password (shared in chat twice); delete the stale Cloudflare Pages project `guardpulse-console`.
* **OPS (user):** switch the brother's Windows account to Standard — see §13 item 6.
* Add LICENSE.md before any public announcement (still absent).
* No git tag since `v0.2.0` — tag `v0.2.43`+ when shipping stabilizes.

**Deferred destructive tests** (need explicit per-test consent): agent-kill lockdown depth while lock held, service-kill cache-only lock post-re-pair, simulated clock rollback → clockTampered, 1-min budget lock, hosts filter insert/remove round-trip, allowlist notApproved on dummy exe, virtual-desktop reassert visual, tray hide-on-pair visual. Use sacrificial dummy exe only; never ZCode/Brave.

---

## 8. TESTING CHECKLIST BEFORE ANY COMMIT

* [ ] `dotnet build windows/GuardPulse.Laptop.sln` — 0 errors
* [ ] `dotnet test windows/GuardPulse.Laptop.sln` — ≥ 378 passing (157 Protocol + 221 Core incl. `TabRulesMatchTests`, `LocalDnsProxyTests`, `PortableAppGuardTests`, `RecoveryCodeStoreTests`, `UpdateCheckerTests`, `EmulatorIntegrationTests`)
* [ ] `node hosted/harness.js` — ≥ 83 passing, 0 failed
* [ ] `./gradlew.bat :parent:assembleDebug` — BUILD SUCCESSFUL
* [ ] `./gradlew.bat :parent:test :shared:test` — green
* [ ] `git diff --stat` ≈ `git diff -w --stat` (no CRLF explosion)
* [ ] `git status --porcelain` contains no `bin/` or `obj/` entries
* [ ] If service-affecting: restart service and confirm `Get-Service GuardPulseDeviceService` = Running + heartbeat `online:true` within 60s
* [ ] If rules changed: `npm --prefix firebase run test:rules` green before `firebase deploy --only database`

---

## 9. COMMIT MESSAGE STYLE

Short imperative subject line; body bullets describing what changed and why; mention verification done. Examples from history:

```
Harden Windows agent: pipe verification, dead-man failsafes, tamper telemetry, state ACLs
Single stream + Security workbook + notifications and digest
Branding: distinct laptop + TV logos from Stitch brand identity
Docs: laptop README mirrors guardpulse-laptop layout
```

Tag releases as `v0.2.0` etc. matching parent `versionName`.

---

## 10. KNOWN PITFALLS

See `PROJECT_CONTEXT.md` §5 for full list. Top three that bite repeatedly:

1. Multi-file `icacls` invocations fail with error 87 — always loop per file.
2. Subagent file edits can flip LF↔CRLF producing massive phantom diffs — always re-check with `git diff -w --stat`.
3. `dotnet` is not on system PATH — absolute path required in every invocation.

---

## 11. CURRENT STATE (2026-12-27 — `v0.3.0`, supersedes §6 & §13)

* Version **`0.3.0`** (`versionCode=51`, uncommitted revamp ahead of `895f878` on `main`). Installer: `windows/installer/Output/DeviceServiceSetup-0.3.0.exe` (`52.2 MB`, bundles `Service`, `Session`, `Watchdog`, `Healer`, `NativeHost`).
* **Major Architecture Revamp landed (`Path A+`, `$0/mo` free-only):**
  1. **Schema SSOT (`schema/`):** 5 Draft 2020-12 JSON Schemas, 4 cryptographic golden vectors (`control-v2-valid`, `pin-hash-pbkdf2-600k`, `package-keys`, `e2ee-x25519`), deterministic C#/Kotlin/TS emitters (`generate.mjs`, `validate.mjs`).
  2. **`.NET 10.0.405` LTS NativeAOT-Ready Windows Stack:** Upgraded `Protocol`, `Core`, `Service`, `Session`, and tests to `net10.0`/`net10.0-windows` with `0` `IL2026`/`IL3050` warnings (`CoreJsonContext`, `ServiceJsonContext`, `SessionJsonContext`). Deleted `LocalDnsProxy.cs` & `DnsAdapterManager.cs`; removed insecure `LocalMachine` `.mirror` from `DpapiSecretStore.cs`; added `TpmStateSeal`, `HashChainAuditLog`, `AppIdentity`, `E2eeCrypto` (pure RFC 7748 X25519), `EtwProcessMonitor`, `WfpController` (`FWPM_SESSION_FLAG_DYNAMIC`), `EngagementSensor` (WASAPI + idle), Job Objects + resume-tamper checks, MV3 `BrowserPolicyManager` helpers, scoped `guardpulse-laptop-nativehost` + mutual `guardpulse-watchdog` pipes, and 3 new companion projects (`GuardPulse.Watchdog`, `GuardPulse.Healer`, `GuardPulse.NativeHost`).
  3. **Transparent Installer (`windows/installer/`):** Removed hidden `devdiag.{exe,dat,msg}`, `SystemComponent=1`, `StripUninstallerMetadata`, and hidden `{app}`; kept one-time legacy cleanup + 100% `%ProgramData%\GuardPulse\Laptop\*` preservation + PIN-gated uninstall; hardened Service SDDL; guarded `MsgBox` with `not WizardSilent`.
  4. **MV3 Browser Extension (`extension/`):** Unified Chromium & Firefox MV3 packages (`dist/chromium`, `dist/firefox`) with DNR rulesets, YouTube Shorts/channel guard, per-site budgets, and auto-reload `blocked.html`.
  5. **Svelte 5 Real-Time PWA (`web/`) + `hosted/` Hotfixes:** Built full-parity Svelte 5 + Vite 6 + Firebase v11 `onValue` WebSocket PWA; fixed all 5 live bugs in `hosted/index.html` (root `pairRequests`, `usageMsToday`/`usageMinutesToday`, PIN 600k + regex, `latestLaptopVersion`, sparse `customBlockedDomains`, `btnWriteTest` hide).
  6. **Android `targetSdk 36` (Spark-Safe):** Upgraded to Gradle `8.11.1`, AGP `8.9.1`, Kotlin `2.1.20`, Compose BoM `2025.04.00`, Firebase BoM `33.12.0`. Replaced `ParentMonitorService` (`dataSync` FGS crash cliff) with `ParentAlertWorker` (`WorkManager` 15m) + optional `GuardPulseMessagingService` (`FCM` ready). Added edge-to-edge, predictive `BackHandler`, `E2eeCrypto.kt`.
  7. **Firebase Rules V2.1 & CI/CD:** `.firebaserc` & `guard-rules-project.js` now target `guardpulse-laptop-sg`; additive V2.1 rules (`stoppedBy`/`platform`, `dnsQueries`, `recoveryHashes`, `meta/devicePubKey`, `e2eeKeys`, `pushTokens`, `stateSeq`, E2EE `snapshot`, optional `spake2plus` on `pairRequests`). Repaired `release.yml` (all 6 defects) and expanded `ci.yml`; scaffolded optional Blaze `functions/` + `docs/SIGNPATH_AND_STORES.md`.
* **Automated Tests Green (verified 2026-12-27):** `.NET 10` **382** (`162` Protocol + `220` Core), Firebase Rules **66**, Hosted JS **92**, MV3 Extension **9**, Svelte 5 PWA **16** + `vite build`, `schema/` validator **PASS**, `functions/` `tsc` **PASS**, Android `:shared:test :parent:test :parent:assembleDebug` **BUILD SUCCESSFUL**.
* **Not Yet Deployed Live:** `v0.3.0` changes are verified locally; deploy `database.rules.json` + hosting (`guardpulse-laptop-sg`) and tag/push `v0.3.0` when ready.

## 12. FIREBASE RUNBOOK — SG LIVE (2026-12-15)

* Project `guardpulse-laptop-sg`, instance `guardpulse-laptop-sg-default-rtdb`. US `guardpulse-laptop-control` is legacy — do not read/write it for current state.
* firebase-tools **15.15** on PATH at `C:\Users\rohan\AppData\Roaming\npm\firebase`; auth via `~/.config/configstore/firebase-tools.json`.
* Read: `MSYS_NO_PATHCONV=1 firebase database:get "/devices/<id>/heartbeat" --project guardpulse-laptop-sg --instance guardpulse-laptop-sg-default-rtdb`
* **`database:patch` was removed in v15.** Admin writes: REST PATCH against `https://guardpulse-laptop-sg-default-rtdb.asia-southeast1.firebasedatabase.app/<path>.json?access_token=<token from firebase auth:print-access-token>`.
* App keys in `control/v2/apps`, `control/v2/siteRules`, and `state/apps` are **base64url(full exe path or domain)** — decode before comparing with inventory.
* Remote policy edit recipe (atomic, one PATCH at `/devices/{id}`): bump `control/v2/revisionId` (fresh push-style key) + `updatedAt` + `updatedBy`, set `control/v2/apps/<key>/manualBlocked`, and rewrite `sync/desired` with the same revisionId/kind/target/requestedAt/requestedBy. Agent applies in ~2 s and acks. Never edit without the parent's explicit ask.
* Devices: `573b714c…` brother laptop (`LAPGOP-TGL3R3H8`, live `0.2.46`), `232a64da…` dev machine (`DESKTOP-4ILVI11`, live `0.2.46`), `0d3fc12f…` old wiped `LAPGOP-TGL3R3H8`, `f3834d1d…` old unpaired.

## 13. 0.2.37/0.2.38 BACKLOG (ordered)

1. ~~P0 — HideUninstaller `.msg` fix~~ **DONE in `f2e675f`** (shipped in the 0.2.38 installer).
2. ~~`ssPostInstall` `net start` retry~~ **DONE in `f2e675f`** (shipped in the 0.2.38 installer).
3. ~~Phone UX: dead-path app rows~~ **DONE in `63c2808`** (stale .lnk targets no longer create rows) together with the real Chrome-row bug: apps whose desired rule the laptop never applied now read "Waiting for laptop", not "App allowed".
3b. ~~Custom-sites per-site toggle + remove~~ **DONE in `6fcb9c6`** (0.2.39): card now renders one row per site (block Switch + x-remove, immediate commits, Clear-all confirm-gated). Enforcement shape frozen — new phone-owned `devices/{id}/customSites` registry node rides the same atomic controlUpdate; rules deployed live to SG; **needs only the new phone APK**, no laptop changes.
4. **P0 — Reinstall 0.2.43 on the DEV machine** (`232a64da…`, runs 0.2.35, still live-stalled). **Kid laptop DONE 06 Nov**, verified 07 Nov (0.2.43 cadence in log, agent reconnected after ACL repair, 4.9 s apply). After the dev install, verify `sync/applied.revisionId == desired` and that a reboot shows no tray/pairing window.
5. Phone APK update: parent's phone needs `LAPTOP-PARENT-0.2.42-release.apk` (optimistic toggles + honest sync + custom-sites toggles + Android-restricted key). **The parent's phone already shows 0.2.42 features in the field** (pipelineLatencyMs row seen 07 Nov) — confirm which APK is installed; ship the release APK if it was a debug build.
6. ~~Ops: switch the brother's account to Standard~~ **DONE 2026-11-07**: `rithi_ygx8ljx` is Standard; jayar (admin, parent's) password rotated 01 Nov — the brother knew it before that date; `DisableTaskMgr=1` applied to rithi's hive 07 Nov. Residual: keep jayar's password private; blocking `HD-Player.exe` (BlueStacks) + `ProtonVPN.exe` via the Apps tab is open; watch for `agentKilled` re-appearance as the early-warning signal.

## 14. MORE PITFALLS (2026-09-10)

1. firebase-tools v15 removed `database:patch`; `database:get` needs `--instance` for the regional SG instance.
2. Git Bash strips Windows-tool flags (`/F`, `/v`, `/tn`) — prefix `MSYS_NO_PATHCONV=1`; `taskkill //F` double-slash form still fails, use the fallback.
3. Inno 6.3.3 uninstaller = exe + dat + **msg** sidecar; renaming an uninstaller must move all three or it dies at startup.
4. An offline session agent can full-screen-wall the logged-on user from a stale policy-cache (fail-closed by design). On a dev box, disable the service instead of leaving a half-alive install.
5. `sc query` on the hardened service DACL returns Access denied from a non-elevated shell — read `HKLM\SYSTEM\CurrentControlSet\Services\GuardPulseDeviceService` registry values instead (ImagePath/Start are world-readable).

## 15. WEB CONSOLE — HOSTED DASHBOARD (2026-09-11)

* **URL:** `https://guardpulse-laptop-sg.web.app` (Firebase Hosting, project `guardpulse-laptop-sg`). Sign in with the parent account (same credentials as the phone app; Create-account works too).
* **Source:** single-file `hosted/index.html` (zero deps, no build — repo convention), talking to Firebase directly: Identity-Toolkit REST auth + RTDB REST, POLLING every 8s (SSE deadlocks Chrome's 6-connection cap — the old console's lesson).
* **Deploy:** `MSYS_NO_PATHCONV=1 firebase deploy --only hosting --project guardpulse-laptop-sg` (`.firebaserc` default stays legacy-US for the rules guard — always pass `--project`).
* **Tests:** `node hosted/harness.js` (83 checks: full script runs headless against a mock Firebase incl. multi-path PATCH semantics; pins `deriveSyncStatus`, write-pipeline bodies, legacy mirrors, `customSites` atomic write, PIN record, `safeMode` `startedAt`, `weeklyWindows`, `autoModes`, `siteRules`, `strictFocus`, `guardFlags`, `bonus`, `exemptAdmins`, `disableTaskManager`, `diagnostics/{hardening,snapshot,dnsQueries}`). `node hosted/e2e-live.js` = READ-ONLY live check (add `GP_EMAIL`/`GP_PASSWORD` env for the sign-in + device checks). Never write policies from the e2e.
* **Write pipeline (critical):** every control write is ONE multi-path PATCH at `devices/{id}` carrying `control/v2` (full stamped snapshot, fetched fresh via `dbGet` before merge) + `sync/desired` (same revisionId + kind) + the legacy mirror (`policy/apps` / `policy/modes` / `policy/activeMode` / `security/safeMode` / `security/pin`). Extra paths (customSites) are RELATIVE keys — absolute keys nest one level too deep and rules reject them.
* **Phone parity shipped:** Synchronization card (7-state `deriveSyncStatus` + reconnect + repair-control + `Write test`), Protection health, Activity (`Now on laptop` + `Today by site` + `View all tabs` modal + 7d/30d SVG charts + `DNS Query Log` + weekly digest + history Today/7d/30d), Apps (Allow switch, daily+session limits with explicit-null clear, `+15m`/`+30m` Bonus Time, `Waiting for laptop`), Custom sites + Per-Site Time Limits (`siteRules`), Modes CRUD+activate+per-mode limits+`sessionLimitMinutes`, Auto-Scheduled Modes, Weekly/Multi-Window Schedule, Content Filter categories, Safe Mode, Budget (`+Clear` + Bonus Time), Allowlist, Guard Flags (`SafeSearch`, `Block Portable Apps`, `Block USB Execution`, `Local DNS Proxy`, `Pomodoro`), Strict Focus Lock, Windows Account Policies (`Exempt Admin Accounts`, `Disable Task Manager`), Co-Parent Access (`coOwners`), Remote Diagnostics (`fetchLogs`), Hardening Scorecard, Silent/Crisp Screen Snapshot, Parent PIN (PBKDF2 600k/210k), Pending unlock requests (incl. `note`, deny/one-visit/15/30), `openSetup`, messages, pairing (with live 2s `pairRequests` polling), gone-dark banners, tamper events.
* **API-key matrix (hardened 2026-09-13, gcloud project guardpulse-laptop-sg):**
  - **Web console key** `…1SIk0` — Identity-Toolkit+securetoken only, referrers `guardpulse-laptop-sg.web.app/*` — inline in hosted/index.html. Verified: sign-in 200 from the origin, 403 without/evil referrer.
  - **Desktop agent key** `…0F6VA` — Identity-Toolkit+securetoken only, no app restriction — installer prefill (firebase-local.iss + installer.iss fallback). Future installs carry it.
  - **Android key** `…bZSM` — restricted to `com.guardpulse.laptop.parent` + release SHA-1 `35415ac0…7f01` — firebase.local.properties (0.2.42 APK carries it).
  - **Browser key (auto)** `…qGp0…` — UNRESTRICTED, still used ONLY by the two installed laptops' agent-config.json. **DEFERRED: after BOTH laptops run the 0.2.43 installer, restrict it to web.app referrers or disable it** (`gcloud services api-keys update c684b4bc-… --allowed-referrers=…`). Do NOT restrict before the reinstall — the old agents would lose sign-in.
  - build-installer.ps1's key-equality guard is now a warning (installer=desktop vs phone=android divergence is by design); the cutover invariant (URL contains project) is still enforced.
* **Old dashboard history:** both dashboards were removed 0.2.13 (`43facc7`); the Cloudflare Pages project `guardpulse-console` kept serving the removed code pointed at the DEAD US database (sign-in breaks for SG accounts; any write would no-op silently). Audit verdicts: Safe-Mode-enable rejected by rules, app-limit clear silently ineffective, ack pipeline dead (no sync/desired), custom-sites registry absent. All fixed in this rebuild.
