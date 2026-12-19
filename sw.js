// FoodFinder service worker: lets the app open even with no internet.
//
// Strategy: "network first, cache as backup"
//  - With internet: always get the newest files (so your updates show up),
//    and save a copy of each one.
//  - Without internet: use the saved copy.

const CACHE_NAME = "foodfinder-v2";

// The files the app needs to run
const APP_FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./restaurants.js",
  "./tanka.jpg",
  "./logo.png",
  "./icon-192.png",
  "./icon-512.png",
];

// 1. Install: save a copy of the app's files right away
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      // Save each file on its own, so one missing file doesn't stop the rest
      Promise.all(APP_FILES.map((file) => cache.add(file).catch(() => {})))
    )
  );
  self.skipWaiting(); // start using this version right away
});

// 2. Activate: delete old saved copies from earlier versions
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

// 3. Fetch: every time the app asks for a file
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Got it from the internet: save a fresh copy, then use it
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request)) // offline: use the saved copy
  );
});
