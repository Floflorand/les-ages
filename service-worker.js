// Nom du cache : on changera la version à chaque mise à jour importante
const CACHE = "les-ages-v0.1";

// Liste des fichiers à garder en mémoire sur le téléphone
const FICHIERS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-1024.png"
];

// 1) Installation : on met les fichiers en cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FICHIERS))
  );
});

// 2) Chaque fois que l'application demande un fichier
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request)                              // on essaie Internet
      .catch(() => caches.match(event.request))       // sinon, on prend le cache
  );
});