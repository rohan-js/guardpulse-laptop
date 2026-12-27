/* GuardPulse Web Push Service Worker scaffold.
 *
 * Ready to activate once Firebase Cloud Messaging (Blaze plan + VAPID key)
 * is configured. Leaving this file harmlessly registered-on-demand prevents
 * any errors on Spark-tier deployments.
 */

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('push', (event) => {
  let payload = { title: 'GuardPulse Alert', body: 'Open GuardPulse Console for details.' };
  try {
    if (event.data) {
      const data = event.data.json();
      payload = {
        title: (data.notification && data.notification.title) || data.title || payload.title,
        body: (data.notification && data.notification.body) || data.body || payload.body,
      };
    }
  } catch {
    if (event.data) payload.body = event.data.text();
  }
  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/icon.svg',
      badge: '/icon.svg',
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('/');
    })
  );
});
