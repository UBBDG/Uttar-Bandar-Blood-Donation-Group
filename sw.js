// আগে নেটওয়ার্ক থেকে আনে (আপডেট সাথে সাথে পায়), নেট না থাকলে সেভ করা কপি
const CACHE = 'ubdg-v1';
const HOSTS = [self.location.host, 'cdn.tailwindcss.com', 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !HOSTS.includes(url.host)) return; // database এর তথ্য কখনো সেভ হয় না
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: url.host === self.location.host })) || Response.error()));
});
