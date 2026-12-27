# Code Signing, Browser Stores & Optional Blaze Upgrade

A concise checklist for shipping GuardPulse Laptop with **$0** tooling costs (plus optional paid upgrades).

## 1. Windows Code Signing — SignPath Foundation OSS (`$0`)

Free Authenticode code signing for approved open-source projects via [SignPath Foundation](https://signpath.org/).

- [ ] Confirm the repository is public, actively maintained, and has an OSI-approved license file (`LICENSE` / `LICENSE.md`).
- [ ] Apply to the SignPath Foundation OSS program (typically reviewed within ~1–2 weeks).
- [ ] Configure SignPath project, signing policy (`release-signing`), and artifact configuration for:
  - `GuardPulse.Agent.Service.exe`
  - `GuardPulse.Agent.Session.exe`
  - `GuardPulse.Watchdog.exe` / `GuardPulse.Healer.exe` / `GuardPulse.NativeHost.exe` (when shipped)
  - `DeviceServiceSetup-<version>.exe`
- [ ] Add GitHub repository secret `SIGNPATH_API_TOKEN` and configure trusted GitHub Release environment reviewers.
- [ ] In `.github/workflows/release.yml`, replace or supplement the `WINDOWS_PFX_BASE64` Authenticode steps with `signpath/github-action-submit-signing-request@v1` (keep `WINDOWS_PFX_BASE64` as a fallback if using a private PFX).
- [ ] Once signed, enable `-p:UiAccess=true` on `GuardPulse.Agent.Session` for full elevated/topmost lock-wall reliability.

## 2. Microsoft Edge Add-ons (`$0`)

- [ ] Register a Microsoft Partner Center developer account (**free** for individual Edge Add-ons submissions).
- [ ] Build the extension zip: `npm --prefix extension run build`.
- [ ] Fill out store listing metadata (icon, screenshots, privacy policy URL, single-purpose description for parental control tab filtering).
- [ ] Upload the MV3 package and submit for review.

## 3. Firefox Add-ons / AMO (`$0`)

- [ ] Create a Mozilla Add-ons Developer Hub account (**free**).
- [ ] Verify `manifest.json` includes `browser_specific_settings.gecko.id` and required MV3 permissions.
- [ ] Package the extension and submit (listed or self-distributed/signed XPI).
- [ ] Upload readable source zip if build tooling/minification is used so AMO reviewers can reproduce the build.

## 4. Chrome Web Store (Optional, `$5` one-time)

- [ ] Pay the one-time `$5` Google Chrome Web Store developer registration fee.
- [ ] Upload the MV3 package from `extension/`.
- [ ] Provide concise justification for each permission (`tabs`, `webNavigation`, `storage`, `nativeMessaging`, etc.) and a public privacy policy URL.
- [ ] Alternative at `$0`: deploy via Chrome Enterprise policy (`ExtensionInstallForcelist` / local unpacked load) for personal/family machines.

## 5. Optional Ed25519 Manifest Signing (`$0`)

`.github/workflows/release.yml` automatically emits `manifest.json.sig` when `ED25519_PRIVATE_KEY_BASE64` is configured:

```bash
openssl genpkey -algorithm ED25519 -out ed25519-private.pem
openssl pkey -in ed25519-private.pem -pubout -out ed25519-public.pem
base64 -w0 ed25519-private.pem   # store as GitHub Secret ED25519_PRIVATE_KEY_BASE64
```

Embed the matching public key in the Windows `UpdateChecker` to verify OTA manifests before downloading updates.

## 6. Optional Blaze Cloud Functions Upgrade

GuardPulse Laptop runs on the **Spark free tier (`$0/month`)** with no Cloud Functions required. If you ever want server-side FCM push notifications and automated 30-day RTDB cleanup:

- [ ] Upgrade `guardpulse-laptop-sg` to the **Blaze** plan and set a `$1/month` budget alert.
- [ ] Follow [`functions/README.md`](../functions/README.md) to configure `firebase.json` and deploy `onUnlockRequestCreated`, `onTamperEventCreated`, and `nightlyRetentionAndRollup` to `asia-southeast1`.
