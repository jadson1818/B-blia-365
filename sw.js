const CACHE_NAME = "luz-diaria-pwa-v30";
const ASSETS = [
  "./",
  "./index.html",
  "./jornada.js",
  './jogo.js',
  './img/genesis.webp',
  './img/eden.webp',
  './img/arca.webp',
  './img/jose.webp',
  './img/exodo.webp',
  './img/sarca.webp',
  './img/travessia.webp',
  './img/tabernaculo.webp',
  './perguntas/genesis.js',
  './perguntas/exodo.js',
  './perguntas/mateus.js',
  './img/mateus.webp',
  './img/boneco-menino.webp',
  './img/boneco-menina.webp',
  './img/salmos1.webp',
  './img/salmos2.webp',
  './img/salmos3.webp',
  './img/sl-pastor.webp',
  './img/sl-arvore.webp',
  './img/sl-ceus.webp',
  './img/sl-sede.webp',
  './img/sl-refugio.webp',
  './img/sl-coracao.webp',
  './img/sl-lampada.webp',
  './img/sl-subida.webp',
  './img/sl-aleluia.webp',
  './perguntas/salmos.js',
  './img/nascimento.webp',
  './img/milagres.webp',
  './img/ressuscitou.webp',
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-192.png",
  "./icon-maskable-512.png",
  "./data/arc.json",
  "./data/nvi.json"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});

self.addEventListener("push", (e) => {
  e.waitUntil(self.registration.showNotification("Luz Diária", {
    body: "É hora da sua leitura bíblica 📖",
    icon: "./icon-192.png",
    tag: "leitura"
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then((l) => l[0] ? l[0].focus() : clients.openWindow("./")));
});
