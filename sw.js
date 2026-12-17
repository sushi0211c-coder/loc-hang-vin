// Vỏ app: chỉ lưu sẵn trang vỏ + icon để mở nhanh. Dữ liệu app luôn lấy mới từ Google.
const CACHE = 'vo-app-v2';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192-v2.png', 'icon-512-v2.png', 'apple-touch-icon-v2.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // không đụng tới Google
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
