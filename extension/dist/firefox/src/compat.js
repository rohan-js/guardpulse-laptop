/**
 * Thin cross-browser WebExtension API wrapper for Chromium and Firefox MV3.
 */
export const ext = globalThis.browser ?? globalThis.chrome;

export function isFirefox() {
  return typeof globalThis.browser !== "undefined" && typeof globalThis.chrome?.declarativeNetRequest !== "undefined"
    ? Boolean(globalThis.navigator?.userAgent?.includes("Firefox"))
    : Boolean(globalThis.navigator?.userAgent?.includes("Firefox"));
}

export function getExtensionUrl(relPath) {
  const clean = String(relPath ?? "").replace(/^\/+/, "");
  return ext?.runtime?.getURL ? ext.runtime.getURL(clean) : `/${clean}`;
}
