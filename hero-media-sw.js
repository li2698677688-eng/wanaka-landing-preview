// Only complete, versioned homepage videos belong in this cache.
const media = new Map([
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-01-fa987ec490f7.mp4",
    6440756
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-02-197774b3338b.mp4",
    5901718
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-03-9fa5261380da.mp4",
    3721474
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-04-4c9f6f0df50b.mp4",
    4778453
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-05-6acefeba8e97.mp4",
    6272439
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-06-eec9b8224dc7.mp4",
    7300241
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-07-ba54d632ffa3.mp4",
    8026188
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-08-ebd8343bbbb9.mp4",
    7584092
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-09-7faca61df642.mp4",
    2052334
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-10-5ef78f18047a.mp4",
    14801165
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-11-d87fba6ea51e.mp4",
    13567246
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-12-02537158ed55.mp4",
    8179978
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-13-69d22779ee1b.mp4",
    10634137
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-14-11b2879ccb21.mp4",
    9727820
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-15-e49ba919db28.mp4",
    11415253
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-16-576810f30adc.mp4",
    8922770
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-17-b1bd4cd6f4e5.mp4",
    9418918
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/dec04-18-651966b3c85e.mp4",
    19234966
  ],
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
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/native-dec04-16-fc518bf14d1e94.mp4",
    44540901
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/native-dec04-17-fab3922d7c36dd.mp4",
    22201786
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/native-dec04-18-f857e846d4025e.mp4",
    44492687
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/native-dec04-15-6ad47e6fe33152.mp4",
    55901811
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/native-dec04-13-23025dcbb25b8d.mp4",
    25707032
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/native-dec04-01-a1eaba5bb8718f.mp4",
    16201666
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/native-dec04-07-c0db43d5a38915.mp4",
    19758117
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/native-dec04-10-43dbc8f4c8522e.mp4",
    34851769
  ],
  [
    "/wanaka-home-showcase/assets/top-gallery/native-dec04-12-3b6ed93d66af70.mp4",
    19654403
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
