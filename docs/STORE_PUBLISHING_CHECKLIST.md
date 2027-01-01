# Store Publishing Checklist — GuardPulse Browser Guard (`v0.6.0`)

One-page action guide to publish the unified MV3 extension across all 5 supported browsers and arm automatic force-install + Extension Heartbeat Watchdog.

---

## 0. Build the `0.6.0` Packages

```bash
npm --prefix extension run build
```

Verify outputs in `extension/dist/`:
- `extension/dist/guardpulse-chromium-0.6.0.zip` — **Chrome, Brave, Vivaldi, Edge**
- `extension/dist/guardpulse-firefox-0.6.0.zip` — **Mozilla Firefox**

> Ensure `extension/package.json`, `extension/manifest.chromium.json`, and `extension/manifest.firefox.json` are all at `0.6.0` before running `npm --prefix extension run build` (`package.mjs` enforces version parity).

---

## 1. Chrome Web Store (`$5` one-time) → Chrome, Brave, Vivaldi

1. Register at the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) (**\$5** one-time fee).
2. Create a new item and upload `extension/dist/guardpulse-chromium-0.6.0.zip`.
   - Keep the `key` field in `extension/manifest.chromium.json` if you want the pinned dev/prod ID; remove it only if CWS rejects it on first upload (CWS then assigns a permanent `CWS_ID`).
3. Fill in metadata, icons, public privacy policy URL, and concise permission justifications for:
   - `declarativeNetRequest`, `declarativeNetRequestFeedback`, `nativeMessaging`, `tabs`, `storage`, `alarms`, `webNavigation`, `<all_urls>`.
4. Set **Distribution → Visibility** to **Unlisted** (policy/link install only).
5. Submit for review. Once published, copy the 32-character **`CWS_ID`** from the dashboard URL (`https://chrome.google.com/webstore/detail/.../<CWS_ID>`).

**Covers:** Google Chrome, Brave, Vivaldi (via `https://clients2.google.com/service/update2/crx`).

---

## 2. Microsoft Edge Add-ons (`$0`) → Edge

1. Sign in to [Microsoft Partner Center → Edge Add-ons](https://partner.microsoft.com/dashboard/microsoftedge) (**free** developer account).
2. Create a new extension and upload the **same** `extension/dist/guardpulse-chromium-0.6.0.zip`.
3. **Important listing rule:** Omit the word **"Chrome"** from the store title, summary, description, and screenshots (Edge reviewers reject listings that reference Chrome).
4. Set **Visibility** to **Hidden** (unlisted, installable by enterprise policy).
5. Submit for review and copy the 32-character **`EDGE_ID`** from Partner Center.

**Covers:** Microsoft Edge (via `https://edge.microsoft.com/extensionwebstorebase/v1/crx`).

---

## 3. Firefox AMO Unlisted (`$0`) → Firefox

1. Sign in to [AMO Developer Hub](https://addons.mozilla.org/developers/) (**free** account) and create an API key (`JWT issuer` + `JWT secret`).
2. Confirm `extension/manifest.firefox.json` keeps:
   ```json
   "browser_specific_settings": {
     "gecko": {
       "id": "guardpulse@guardpulse.app",
       "strict_min_version": "121.0"
     }
   }
   ```
3. Self-distribute & sign with `web-ext`:
   ```bash
   npx web-ext sign \
     --source-dir extension/dist/firefox \
     --artifacts-dir extension/dist/signed-firefox \
     --channel=unlisted \
     --api-key="<AMO_JWT_ISSUER>" \
     --api-secret="<AMO_JWT_SECRET>"
   ```
   *(You can also upload `extension/dist/guardpulse-firefox-0.6.0.zip` manually under **Submit a New Add-on → On your own**.)*
4. Output: a Mozilla-signed **`.xpi`** file (`guardpulse@guardpulse.app`). Bundle this `.xpi` with the Windows installer and/or publish it to a stable HTTPS URL (e.g. a GitHub Release asset) for Firefox `policies.json` `install_url`.

**Covers:** Mozilla Firefox.

---

## 4. Plug the 3 IDs into GuardPulse

| Browser Family | Resulting ID | Config / Manifest Slot | Target Policy Written by `ApplyExtensionPolicies()` |
|---|---|---|---|
| **Chrome, Brave, Vivaldi** | `CWS_ID` (32 chars `a–p`) | `extension/manifest.chromium.json` `key` (or ISCC `/DChromiumExtensionOrigin="chrome-extension://<CWS_ID>/"` via `windows/installer/build-installer.ps1`) → `{app}\com.guardpulse.laptop.host.chrome.json` `allowed_origins` → read automatically by `BrowserPolicyManager.TryReadInstalledChromiumExtensionId()` in `AgentHostedService.cs` | `HKLM\SOFTWARE\Policies\{Google\Chrome, BraveSoftware\Brave, Opera Software, Vivaldi}\ExtensionInstallForcelist` + `NativeMessagingAllowlist` |
| **Edge** | `EDGE_ID` (32 chars `a–p`) | Pass `edgeExtensionId: "<EDGE_ID>"` into `BrowserPolicyManager.ApplyExtensionPolicies(...)` in `AgentHostedService.cs` (currently falls back to `configuredChromeExtId`), and include `"chrome-extension://<EDGE_ID>/"` in `{app}\com.guardpulse.laptop.host.chrome.json` `allowed_origins` | `HKLM\SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallForcelist` + `NativeMessagingAllowlist` |
| **Firefox** | `guardpulse@guardpulse.app` | Already pinned in `extension/manifest.firefox.json` (`browser_specific_settings.gecko.id`) and `windows/installer/installer.iss` (`com.guardpulse.laptop.host.firefox.json` `allowed_extensions`). Pass `firefoxExtensionId: "guardpulse@guardpulse.app"` and `firefoxInstallUrl: "<HTTPS_URL_TO_SIGNED_XPI>"` into `BrowserPolicyManager.ApplyExtensionPolicies(...)` in `AgentHostedService.cs` | `<ProgramFiles>\Mozilla Firefox\distribution\policies.json` (`ExtensionSettings["guardpulse@guardpulse.app"]` with `"installation_mode": "force_installed"`) |

Once `CWS_ID`, `EDGE_ID`, and the signed `guardpulse@guardpulse.app` `.xpi` are plugged in:
1. Rebuild the installer: `.\windows\installer\build-installer.ps1`
2. `BrowserPolicyManager.ApplyExtensionPolicies()` force-installs the extension silently across all 5 browsers (`Chrome`, `Edge`, `Brave`, `Vivaldi`, `Firefox`) with user removal disabled.
3. Native Messaging connects strictly via `com.guardpulse.laptop.host` (no rogue `HKCU` entries).
4. **Extension Heartbeat Watchdog** can be armed because every browser runs a policy-locked, non-removable extension sending periodic heartbeats.

---

## 5. Post-Publish Verification

1. Install `DeviceServiceSetup-0.6.0.exe` on a test PC and confirm service startup.
2. Check managed policies & extension lock:
   - Chrome: `chrome://policy` and `chrome://extensions`
   - Edge: `edge://policy` and `edge://extensions`
   - Brave: `brave://policy` and `brave://extensions`
   - Vivaldi: `vivaldi://policy` and `vivaldi://extensions`
   - Firefox: `about:policies` and `about:addons`
3. Confirm **GuardPulse Browser Guard** shows **Installed by enterprise policy**, cannot be removed, and reports active heartbeats in the parent dashboard.
4. Confirm legacy cleanup succeeded on upgrade (`hosts` filter block removed, `QuicAllowed`/`DnsOverHttpsMode`/Firefox `DNSOverHTTPS` cleared, rogue `HKCU\...\NativeMessagingHosts\com.guardpulse.laptop.host` absent).
