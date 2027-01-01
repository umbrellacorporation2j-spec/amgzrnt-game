const V = "amg-v2", KEEP = [V, "amg-bundles", "amg-pwa"], SHELL = ["./", "index.html", "manifest.json", "store-icon-192.png", "store-icon-512.png", "favicon-32.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => { })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => !KEEP.includes(x)).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (u.pathname.includes("/__pwa/")) {
    e.respondWith(caches.open("amg-pwa").then(c => c.match(r.url, { ignoreSearch: true })).then(x => x || new Response("", { status: 404 })));
    return;
  }
  if (r.method !== "GET") return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r).then(x => x || (r.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
