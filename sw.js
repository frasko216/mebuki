// Service worker de Mebuki : l'appli marche hors ligne.
// La liste ASSETS et VERSION sont remplies au build par vite.config.js.
const ASSETS = ["./","./assets/index-DY9lYS4n.js","./assets/coffre-hlg1Fnhe.js","./assets/MochiyPopOne-400-B-XEkQuZ.woff2","./assets/ZenMaruGothic-500-SHJzRquW.woff2","./assets/ZenMaruGothic-700-CSiy1nnP.woff2","./assets/ZenMaruGothic-900-ClrOxROE.woff2","./assets/index-P8CPD23o.css","./apple-touch-icon.png","./bandeaux.json","./ciqual.json","./coach.json","./icon-192.png","./icon-512.png","./icon.svg","./manifest.webmanifest","./OFL-MochiyPopOne.txt","./OFL-ZenMaruGothic.txt","./recettes.json","./reperes.json","./sport.json"];
const CACHE = 'mebuki-abfe998a63';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mebuki-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Page : d'abord le réseau (pour avoir la dernière version), sinon la copie gardée.
    event.respondWith(fetch(req).catch(() => caches.match('./')));
    return;
  }
  // Fichiers versionnés : la copie gardée d'abord.
  event.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
