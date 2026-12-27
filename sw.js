/* Offline copy of the page. Tries the network first so updates show up. */
const CACHE = "practice-room-v1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.add("./"))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  const page = r.mode === "navigate" && u.origin === location.origin, font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (r.method !== "GET" || !(page || font)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), key = page ? "./" : r, old = await c.match(key);
    if (font && old) return old;
    const net = fetch(r).then(x => { if (x.ok || x.type === "opaque") c.put(key, x.clone()); return x; });
    if (!old) return net;
    net.catch(() => {});
    return Promise.race([net, new Promise(ok => setTimeout(() => ok(old), 4000))]).catch(() => old);
  })());
});
