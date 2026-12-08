const CACHE_NAME = "bba-rev-pwa-v6";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./INDEX_PORTAIL_REVISION.html",
  "./manifest.json",
  "./sync.js",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./all%20data/Session_Quotidienne.html",
  "./all%20data/00_PLAN_DE_REVISION.html",
  "./all%20data/03_Finance_Comptabilite_Fiscalite.html",
  "./all%20data/04_FOM_Operations_Management.html",
  "./all%20data/05_Performance_Management.html",
  "./all%20data/06_FORMULAIRE_ET_FICHES_FLASH.html",
  "./all%20data/07_PLAYLISTS_YOUTUBE_EN.html",
  "./all%20data/Reviser_Interactif.html",
  "./all%20data/Jeux_Revision_3YBBA.html",
  "./all%20data/banks/bank_finance.js",
  "./all%20data/banks/bank_fom.js",
  "./all%20data/banks/bank_perf.js",
  "./all%20data/banks/generators.js"
];

async function cleanResponse(res) {
  if (!res || !res.redirected) return res;
  const body = await res.blob();
  return new Response(body, {
    status: res.status,
    statusText: res.statusText,
    headers: res.headers
  });
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    for (const url of PRECACHE_URLS) {
      try {
        const res = await fetch(url, { redirect: "follow" });
        if (res && res.ok) {
          const clean = await cleanResponse(res);
          await cache.put(url, clean.clone());
          if (res.redirected && res.url) {
            await cache.put(res.url, clean.clone());
          }
        }
      } catch (e) {}
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(event.request);
    if (cached) {
      fetch(event.request, { redirect: "follow" }).then(async res => {
        if (res && res.status === 200) {
          const clean = await cleanResponse(res);
          await cache.put(event.request, clean);
        }
      }).catch(() => {});
      return cleanResponse(cached);
    }

    try {
      const res = await fetch(event.request, { redirect: "follow" });
      if (res && res.status === 200) {
        const clean = await cleanResponse(res);
        await cache.put(event.request, clean.clone());
        return clean;
      }
      return cleanResponse(res);
    } catch (e) {
      return Response.error();
    }
  })());
});
