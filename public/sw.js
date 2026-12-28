// Shows a page of our own when there is no internet. Pages with a learner's data are never stored.
// Change the number after every change of offline.html.
const CACHE = "speakup-app-1";
const OFFLINE = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.add(new Request(OFFLINE, { cache: "reload" })))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key.startsWith("speakup-app-") && key !== CACHE).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  // The game in /play has its own worker.
  if (event.request.mode !== "navigate" || new URL(event.request.url).pathname.startsWith("/play")) return;
  event.respondWith(fetch(event.request).catch(() => caches.match(OFFLINE)));
});
