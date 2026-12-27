(() => {
  const ext = globalThis.browser ?? globalThis.chrome;
  if (!ext?.runtime?.sendMessage) return;

  let lastCheckedUrl = "";

  function extractChannelMetaFromDom() {
    let channelHandle = null;
    let channelId = null;

    const ownerLink = document.querySelector(
      "ytd-video-owner-renderer a[href^='/@'], ytd-video-owner-renderer a[href^='/channel/'], a.yt-simple-endpoint[href^='/@']"
    );
    const href = ownerLink?.getAttribute("href") ?? "";
    const handleMatch = href.match(/^\/(@[^/?#]+)/);
    if (handleMatch) {
      channelHandle = handleMatch[1].toLowerCase();
    }
    const idMatch = href.match(/^\/channel\/([^/?#]+)/);
    if (idMatch) {
      channelId = idMatch[1];
    }

    if (!channelId) {
      const metaChannel = document.querySelector("meta[itemprop='channelId']");
      if (metaChannel?.content) {
        channelId = metaChannel.content;
      }
    }

    return { channelHandle, channelId };
  }

  function parseUrlSignals(urlString) {
    try {
      const u = new URL(urlString);
      const path = u.pathname.toLowerCase();
      const isShorts = path === "/shorts" || path.startsWith("/shorts/");
      const handleMatch = path.match(/^\/(@[^/?#]+)/);
      const idMatch = path.match(/^\/channel\/([^/?#]+)/);
      return {
        isShorts,
        channelHandle: handleMatch ? handleMatch[1] : null,
        channelId: idMatch ? idMatch[1] : null,
      };
    } catch {
      return { isShorts: false, channelHandle: null, channelId: null };
    }
  }

  async function checkCurrentPage(force = false) {
    const url = location.href;
    if (!force && url === lastCheckedUrl) return;
    lastCheckedUrl = url;

    const urlSignals = parseUrlSignals(url);
    const domSignals = !urlSignals.channelHandle && !urlSignals.channelId
      ? extractChannelMetaFromDom()
      : { channelHandle: null, channelId: null };

    try {
      const response = await ext.runtime.sendMessage({
        type: "youtubeCheck",
        url,
        isYouTube: true,
        isShorts: urlSignals.isShorts,
        channelHandle: urlSignals.channelHandle ?? domSignals.channelHandle,
        channelId: urlSignals.channelId ?? domSignals.channelId,
      });

      if (response?.blocked && response.redirectUrl) {
        location.replace(response.redirectUrl);
      }
    } catch {
      // Service worker may be restarting; next navigation/tick will retry.
    }
  }

  checkCurrentPage(true);
  window.addEventListener("yt-navigate-finish", () => checkCurrentPage(true), true);
  window.addEventListener("popstate", () => checkCurrentPage(true), true);
  window.addEventListener("hashchange", () => checkCurrentPage(true), true);

  // Lightweight fallback for SPA route transitions that don't emit popstate.
  setInterval(() => {
    if (location.href !== lastCheckedUrl) {
      checkCurrentPage(false);
    }
  }, 1000);
})();
