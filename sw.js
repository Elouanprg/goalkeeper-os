const CACHE = 'goalkeeper-os-release-2026-12-01-v2';
const PUSH_STATUS_CACHE = 'goalkeeper-os-push-status';
const FILES = ['./', './index.html', './manifest.webmanifest', './assets/icon.svg'];
const scope = new URL(self.registration.scope);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('goalkeeper-os-release-') && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone()).catch(() => {});
      return response;
    } catch {
      return (await cache.match(request)) ||
        (request.mode === 'navigate' ? await cache.match('./index.html') : null) ||
        Response.error();
    }
  })());
});

self.addEventListener('push', event => {
  let data;
  try { data = event.data?.json() || {}; } catch { data = {}; }
  event.waitUntil((async () => {
    await self.registration.showNotification(data.title || 'Goalkeeper OS', {
      body: data.body || 'Ta séance est disponible.',
      icon: './assets/icon.svg',
      tag: data.tag || 'goalkeeper',
      data: { date: data.date }
    });
    if (data.tag === 'gk-test') {
      const subscription = await self.registration.pushManager.getSubscription();
      if (subscription) {
        const cache = await caches.open(PUSH_STATUS_CACHE);
        await cache.put('./push-paired', new Response(subscription.endpoint));
      }
    }
  })());
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil((async () => {
    const target = new URL(scope);
    const date = event.notification.data?.date;
    target.hash = /^\d{4}-\d{2}-\d{2}$/.test(date) ? 'seance=' + date : 'settings';
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const window = windows.find(client => client.url.startsWith(scope.href));
    if (window) {
      await window.navigate(target.href);
      await window.focus();
    } else {
      await self.clients.openWindow(target.href);
    }
  })());
});
