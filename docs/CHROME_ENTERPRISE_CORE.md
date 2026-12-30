# Chrome Enterprise Core & Unlisted Store Force-Install Guide

GuardPulse Laptop can enforce browser rules silently through enterprise force-install policies without sideloaded unpacked extensions. This guide walks through:

1. Enrolling home Windows PCs in **free Chrome Enterprise Core** (optional, adds cloud visibility).
2. Publishing **unlisted** GuardPulse MV3 packages on Chrome Web Store, Microsoft Edge Add-ons, and Firefox AMO.
3. Plugging the published extension IDs into GuardPulse so `BrowserPolicyManager.ApplyExtensionPolicies()` force-installs them automatically.

---

## 1. Enroll Home Windows PCs in Chrome Enterprise Core (Free)

Chrome Enterprise Core (formerly Chrome Browser Cloud Management) is free and requires no paid Workspace license.

1. Open [admin.google.com](https://admin.google.com) with a Google account using a custom domain (or enroll via the free Chrome Enterprise Core signup).
2. Navigate to **Devices → Chrome → Managed browsers**.
3. Create an enrollment token under **Settings → Enrollment tokens** (copy the GUID token).
4. On each Windows PC (elevated PowerShell), write the enrollment token to HKLM:

   ```powershell
   $path = "HKLM:\SOFTWARE\Policies\Google\Chrome"
   New-Item -Path $path -Force | Out-Null
   New-ItemProperty -Path $path -Name "CloudManagementEnrollmentToken" -Value "<YOUR-TOKEN>" -PropertyType String -Force | Out-Null
   gpupdate /force
   ```

5. Restart Chrome and confirm enrollment in `chrome://policy` (`CloudManagementEnrollmentToken` shows `OK`) and in the Admin Console under **Managed browsers**.

> **Note:** Local HKLM policies written by GuardPulse work **even without** Chrome Enterprise Core enrollment. Enrolling simply lets you verify browser health, extensions, and policies centrally.

---

## 2. Publish Unlisted MV3 Extension Packages

Build the unified extension artifacts first:

```bash
npm --prefix extension run build
```

This produces:
- `extension/dist/chromium` (Chrome, Edge, Brave, Opera, Vivaldi)
- `extension/dist/firefox` (Mozilla Firefox)

### Chrome Web Store (Unlisted)
1. Register in the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) (one-time \$5 developer fee).
2. Zip the contents of `extension/dist/chromium` (manifest at zip root).
3. Upload the zip, fill in store metadata and privacy disclosures for `declarativeNetRequest`, `nativeMessaging`, `tabs`, `storage`, `alarms`, and `webNavigation`.
4. Under **Distribution → Visibility**, select **Unlisted** (only users/policies with the ID can install).
5. Submit for review. Once published, copy the 32-character extension ID from the dashboard URL (e.g. `abcdefghijklmnopabcdefghijklmnop`).

> **Tip:** To keep the exact same ID across dev and production, keep the `key` field in `extension/manifest.chromium.json` during development; remove `key` only if the store rejects it on initial upload (CWS assigns and preserves the ID derived from your uploaded key when accepted).

### Microsoft Edge Add-ons (Unlisted / Hidden)
1. Sign in to [Microsoft Partner Center → Edge Add-ons](https://partner.microsoft.com/dashboard/microsoftedge) (free developer account).
2. Upload the same Chromium zip (`extension/dist/chromium`).
3. Set visibility to **Hidden** (unlisted — installable via direct link or policy).
4. Submit and copy the Edge Add-ons **Extension ID**.

### Firefox Add-ons (AMO — Unlisted Self-Distribution)
1. Sign in to [addons.mozilla.org Developer Hub](https://addons.mozilla.org/developers/) (free).
2. Submit `extension/dist/firefox` zipped at root and choose **On your own** (unlisted, AMO-signed XPI).
3. Download the signed `.xpi` file and host it on a stable HTTPS URL (e.g. a GitHub Release asset).
4. Record the Gecko extension ID (from `browser_specific_settings.gecko.id` in `extension/manifest.firefox.json`) and the HTTPS `.xpi` URL.

---

## 3. Configure GuardPulse Extension IDs

Once you have the published IDs, pass them to `BrowserPolicyManager.ApplyExtensionPolicies(...)` via your GuardPulse agent configuration (or service config):

| Parameter | Registry / Policy Target | Value |
|---|---|---|
| `chromiumExtensionId` | `HKLM\SOFTWARE\Policies\Google\Chrome\ExtensionInstallForcelist` (plus Brave, Opera, Vivaldi) | 32-char CWS extension ID |
| `chromiumUpdateUrl` | Update URL suffix | Defaults to `https://clients2.google.com/service/update2/crx` |
| `edgeExtensionId` | `HKLM\SOFTWARE\Policies\Microsoft\Edge\ExtensionInstallForcelist` | Edge Add-ons ID (falls back to `chromiumExtensionId` if omitted) |
| `edgeUpdateUrl` | Update URL suffix | Defaults to `https://edge.microsoft.com/extensionwebstorebase/v1/crx` |
| `firefoxExtensionId` | `<ProgramFiles>\Mozilla Firefox\distribution\policies.json` | Gecko ID from `manifest.firefox.json` |
| `firefoxInstallUrl` | `ExtensionSettings.<id>.install_url` | Stable HTTPS URL to the AMO-signed `.xpi` |

`ApplyExtensionPolicies()` automatically sets:
- `ExtensionInstallForcelist` (silent install, user cannot remove)
- `NativeMessagingAllowlist` for `com.guardpulse.laptop.host`
- Anti-bypass hardening (`IncognitoModeAvailability=1`, `InPrivateModeAvailability=1`, `BrowserGuestModeEnabled=0`, `DeveloperToolsAvailability=2`, `BraveVPNDisabled=1`)
- Firefox `policies.json` (`DisablePrivateBrowsing`, `DisableDeveloperTools`, locked `DNSOverHTTPS` off, `force_installed` extension entry)

---

## 4. Verify Force-Install on a Target PC

1. Restart the GuardPulse service (or wait for policy sync).
2. Run `gpupdate /force` if testing immediately.
3. Open:
   - Chrome: `chrome://policy` and `chrome://extensions`
   - Edge: `edge://policy` and `edge://extensions`
   - Firefox: `about:policies` and `about:addons`
4. Confirm **GuardPulse Browser Guard** appears as **Installed by enterprise policy** and cannot be disabled or removed by the standard user.
5. Check the GuardPulse parent dashboard reports browser status as `protected` (instead of `basic_only` or `not_protected`).
