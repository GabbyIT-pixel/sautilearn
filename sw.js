// SautiLearn offline support: after the first visit the app opens without internet.
// Everything the app needs is saved at once on the first visit; later opens come
// straight from the device (fast even on slow mobile data), and updates are fetched
// quietly in the background when there is a connection.
const CACHE = "sautilearn-v4";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png",
  "./apple-touch-icon.png", "./icon-maskable-192.png", "./icon-maskable-512.png", "./partners/talia.jpg", "./partners/rowan.jpg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => self.clients.matchAll({includeUncontrolled: true})).then(cs => cs.forEach(c => c.postMessage("offline-ready"))));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/") || url.pathname.endsWith(".apk")) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, {ignoreSearch: true}) || (req.mode === "navigate" ? await c.match("./index.html") : null);
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    if (hit){ e.waitUntil(net); return hit; }        // instant from the device, refresh in the background
    return (await net) || c.match("./index.html");
  }));
});
self.addEventListener("message", e => { if (e.data === "ping") e.source && e.source.postMessage("offline-ready"); });
