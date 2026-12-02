// SautiLearn offline support: after the first visit the app opens without internet.
// Everything the app needs is saved at once on the first visit; later opens come
// straight from the device (fast even on slow mobile data). To save people's data
// bundles, the app checks for an update at most once a day, with a small "has it
// changed?" request, and never when the phone's Data Saver is on.
const APP_VER = "1d27119be6";            // written by tools/stamp.py: a new app version installs a new offline copy
const CACHE = "sautilearn-v9-" + APP_VER;
const DAY = 24 * 60 * 60 * 1000;
const FILES = ["./", "./index.html", "./app.js?v=" + APP_VER, "./manifest.webmanifest", "./icon.svg", "./icon-192.png",
  "./apple-touch-icon.png", "./icon-maskable-192.png", "./partners/talia.jpg", "./partners/rowan.jpg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(new Request(f, {cache: "force-cache"})).catch(() => c.add(f).catch(() => null))))
    .then(() => c.put("./__checked", new Response(String(Date.now()))))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => self.clients.matchAll({includeUncontrolled: true})).then(cs => cs.forEach(c => c.postMessage("offline-ready"))));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/") || url.pathname.endsWith(".apk")) return;
  if (url.pathname.endsWith("/content.json")){    // new questions: from the internet when possible, else the saved copy
    e.respondWith(fetch(req).then(r => { if (r.ok){ const c2 = r.clone(); caches.open(CACHE).then(c => c.put(req, c2)); } return r; }).catch(() => caches.match(req)));
    return;
  }
  if (url.pathname.endsWith("/app.js")){
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      try { const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r; }
      catch(err){ return (await caches.match(req, {ignoreSearch: true})) || Response.error(); }
    }));
    return;
  }
  const isPage = req.mode === "navigate" || /\/(index\.html)?$/.test(url.pathname);
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, {ignoreSearch: true}) || (req.mode === "navigate" ? await c.match("./index.html") : null);
    if (hit){
      // instant from the device; only the page itself is re-checked, once a day, never on Data Saver
      if (isPage && req.headers.get("Save-Data") !== "on" && !(self.navigator.connection && self.navigator.connection.saveData)){
        const last = await c.match("./__checked"); const when = last ? +(await last.text()) : 0;
        if (Date.now() - when > DAY) e.waitUntil(fetch("./index.html", {cache: "no-cache"}).then(r => {
          if (r.ok){ c.put("./index.html", r.clone()); c.put("./", r.clone()); c.put("./__checked", new Response(String(Date.now()))); }
        }).catch(() => null));
      }
      return hit;
    }
    const net = await fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    return net || c.match("./index.html");
  }));
});
self.addEventListener("message", e => { if (e.data === "ping") e.source && e.source.postMessage("offline-ready"); });
