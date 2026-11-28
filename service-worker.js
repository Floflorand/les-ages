// Nom du cache : à changer à chaque nouvelle version
const CACHE_NAME = "les-ages-v0.2";

// Fichiers nécessaires pour jouer hors ligne
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-1024.png",
  "./game.js",
  "./lib/three.module.js",
  "./lib/three.core.js",
  "./lib/OrbitControls.js"
];


// 1. INSTALLATION : on remplit le nouveau cache
self.addEventListener("install", (event) => {

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(FILES_TO_CACHE))
  );

  // Active la nouvelle version sans attendre
  self.skipWaiting();
});


// 2. ACTIVATION : on supprime les anciens caches
self.addEventListener("activate", (event) => {

  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(
        names
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});


// 3. REQUÊTES : Internet d'abord, cache si hors ligne
self.addEventListener("fetch", (event) => {

  // On ne gère que les lectures de fichiers
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {

        // Réponse valide : on met le cache à jour
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(event.request, copy));
        }

        return response;
      })
      .catch(() => caches.match(event.request))
  );
});