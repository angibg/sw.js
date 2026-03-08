const CACHE_NAME = 'nexus-v1';
const ASSETS = [
  './',
  './index.html',
  'https://unpkg.com/vconsole@latest/dist/vconsole.min.js'
];

// Instalación: Guarda los archivos en el celular
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Estrategia: Cargar desde el celular primero, luego internet
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(() => logSistema("PWA: Modo Offline Activo ✅", "seguro"))
            .catch(() => console.log("PWA: Error de registro"));
    });
}

