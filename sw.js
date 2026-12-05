/* Cosmic Explorer 2.0 — Lightweight Offline Service Worker */
const CACHE_NAME = "cosmic-explorer-v23";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/styles.css?v=23",
  "./js/storage.js?v=23",
  "./js/profiles.js?v=23",
  "./js/learning-engine.js?v=23",
  "./js/gfx-engine.js?v=23",
  "./js/data.js?v=23",
  "./js/audio.js?v=23",
  "./js/mascot.js?v=23",
  "./js/scenes-part1.js?v=23",
  "./js/scenes-part2.js?v=23",
  "./js/book2-data.js?v=23",
  "./js/book2-scenes.js?v=23",
  "./js/telescope-lab.js?v=23",
  "./js/labs.js?v=23",
  "./js/book3-data.js?v=23",
  "./js/book3-scenes.js?v=23",
  "./js/book4-data.js?v=23",
  "./js/book4-scenes.js?v=23",
  "./js/book5-data.js?v=23",
  "./js/book5-scenes.js?v=23",
  "./js/missions.js?v=23",
  "./js/cosmo-ai.js?v=23",
  "./js/parent-dashboard.js?v=23",
  "./js/app.js?v=23"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).catch(() => caches.match("./index.html"));
    })
  );
});
