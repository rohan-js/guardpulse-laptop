# GuardPulse Browser Guard (MV3 Extension)

Unified Manifest V3 browser extension for Chrome, Edge, Brave, Vivaldi, and Firefox. It enforces `exactDomains` (no subdomain leakage), suffix-walked `domains`, segment-boundary `paths`, YouTube Shorts/channel blocks, static category rulesets, and per-site daily budgets, syncing with the GuardPulse Windows service over Native Messaging.

## Commands

```bash
npm --prefix extension run build   # rebuild rulesets/*.json + dist/chromium + dist/firefox
npm --prefix extension test        # run Node unit tests (test/matcher.test.mjs)
```

Outputs:
- `extension/dist/chromium/` — Chrome / Edge / Brave / Vivaldi MV3 package
- `extension/dist/firefox/` — Firefox MV3 package (`gecko.id = guardpulse@guardpulse.app`)

## Local Development (Unpacked Mode)

### Chrome / Edge / Brave / Vivaldi
1. Run `npm --prefix extension run build`.
2. Open `chrome://extensions` (or `edge://extensions`, `brave://extensions`, `vivaldi://extensions`).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select `extension/dist/chromium/`.

### Firefox
1. Run `npm --prefix extension run build`.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…** and select `extension/dist/firefox/manifest.json`.

## Native Messaging Host Manifest (Windows)

Host name: `com.guardpulse.laptop.host`

Create a JSON host manifest pointing at the GuardPulse native host executable (for example `C:\Program Files\GuardPulse\Laptop\GuardPulse.NativeHost.exe`):

```json
{
  "name": "com.guardpulse.laptop.host",
  "description": "GuardPulse Laptop Native Messaging Host",
  "path": "C:\\Program Files\\GuardPulse\\Laptop\\GuardPulse.NativeHost.exe",
  "type": "stdio",
  "allowed_origins": [
    "chrome-extension://<EXTENSION_ID>/"
  ]
}
```

For Firefox, add `"allowed_extensions": ["guardpulse@guardpulse.app"]` in the Firefox host manifest.

Register the manifest path as the default value of:
- Chromium browsers:
  - `HKLM\SOFTWARE\Google\Chrome\NativeMessagingHosts\com.guardpulse.laptop.host`
  - `HKLM\SOFTWARE\Microsoft\Edge\NativeMessagingHosts\com.guardpulse.laptop.host`
  - `HKLM\SOFTWARE\BraveSoftware\Brave-Browser\NativeMessagingHosts\com.guardpulse.laptop.host`
- Firefox:
  - `HKLM\SOFTWARE\Mozilla\NativeMessagingHosts\com.guardpulse.laptop.host`

(Per-user equivalents use `HKCU\...`.)

## Store Submission Guide

| Store | One-time Fee | Package | Notes |
|---|---|---|---|
| **Microsoft Edge Add-ons** | **$0** | zip of `extension/dist/chromium/` | Works across Edge and Chromium enterprise policy installs. |
| **Firefox Add-ons (AMO)** | **$0** | zip of `extension/dist/firefox/` | Supports both listed and self-distributed signed `.xpi` using `guardpulse@guardpulse.app`. |
| **Chrome Web Store** | **$5** (optional) | zip of `extension/dist/chromium/` | Required only for seamless consumer Chrome auto-install; unlisted works for private rollouts. |
