const CACHE = 'ruby-bw-v1';
const FILES = ['./','./index.html','./portal_index.html','./manifest.json','./img/ruby-logo.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))) });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))) });