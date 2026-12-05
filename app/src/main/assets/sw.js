const files=['./', 'index.html', 'layout.css', 'manifest.json', 'assets/building11.webp', 'assets/4.webp', 'assets/building30.webp', 'assets/0.webp', 'assets/menu.webp', 'assets/building21.webp', 'assets/3.webp', 'assets/building20.webp', 'assets/res0.webp', 'assets/1.webp', 'assets/res2.webp', 'assets/building01.webp', 'assets/2.webp', 'assets/icon.png', 'assets/res3.webp', 'assets/5.webp', 'assets/building31.webp', 'assets/building00.webp', 'assets/res4.webp', 'assets/building10.webp', 'assets/res1.webp'];
const cacheName = 'settlers-v3';

self.addEventListener('install', event => {
    event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)));
});

self.addEventListener('activate', event => {
    event.waitUntil(caches.delete('settlers-v2'));
});

self.addEventListener('fetch', event => {
    event.respondWith(caches.open(cacheName)
        .then(cache => cache.match(event.request))
        .then(response => response || fetch(event.request)));
});
