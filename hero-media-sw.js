// Only complete, versioned homepage videos belong in this cache.
const media = new Map([
  [
    "/wanaka-landing-preview/media/home-v2/top-gallery/edit-1-774d2151bb770ecf.mp4",
    6278358
  ],
  [
    "/wanaka-landing-preview/media/home-v2/top-gallery/edit-2-4c1418de8f4e80c5.mp4",
    11271023
  ],
  [
    "/wanaka-landing-preview/media/home-v2/top-gallery/edit-3-5a1a4d622feb007f.mp4",
    8465042
  ],
  [
    "/wanaka-landing-preview/media/home-v2/top-gallery/edit-4-3cefb948278bcfdc.mp4",
    3186974
  ],
  [
    "/wanaka-landing-preview/media/home-v2/top-gallery/edit-5-0296ccde5d1fe8cd.mp4",
    11687204
  ],
  [
    "/wanaka-landing-preview/media/home-v2/top-gallery/edit-6-312dcf8d7d18b74a.mp4",
    6934837
  ],
  [
    "/wanaka-landing-preview/media/home-v2/top-gallery/edit-7-5970c4e4a6872fd3.mp4",
    9979871
  ],
  [
    "/wanaka-landing-preview/media/home-v2/top-gallery/edit-8-3e03913320fdd798.mp4",
    11257707
  ]
]);
const cacheName = 'wanaka-hero-edits-v1';
const year = 365 * 24 * 60 * 60;
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

function mediaHeaders(size) {
  return new Headers({'Content-Type': 'video/mp4', 'Content-Length': String(size),
    'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=31536000, immutable'});
}

async function serve(event, size) {
  const req = event.request;
  const cache = await caches.open(cacheName).catch(() => null);
  if (!cache) return fetch(req);
  const hit = await cache.match(req.url);
  const range = req.headers.get('Range');
  if (hit && Date.now() - Number(hit.headers.get('X-Cached-At')) < year * 1000) {
    if (!range) return hit;
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!match || (!match[1] && !match[2])) return fetch(req);
    const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
    const end = match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
    if (start > end || start >= size) return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + size}});
    const headers = mediaHeaders(end - start + 1);
    headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
    return new Response((await hit.blob()).slice(start, end + 1), {status: 206, headers});
  }

  const response = await fetch(req);
  const fullRange = 'bytes 0-' + (size - 1) + '/' + size;
  if ((response.status === 200 || (response.status === 206 && response.headers.get('Content-Range') === fullRange))
      && Number(response.headers.get('Content-Length')) === size) {
    const headers = mediaHeaders(size);
    headers.set('X-Cached-At', String(Date.now()));
    event.waitUntil(cache.put(req.url, new Response(response.clone().body, {headers})).catch(() => {}));
  }
  return response;
}

self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  const size = media.get(url.pathname);
  if (size) event.respondWith(serve(event, size));
});
