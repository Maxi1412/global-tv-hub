/* Offline app shell only. Never cache or intercept live-stream, DRM or broadcaster requests. */
const CACHE_PREFIX = 'global-tv-hub-shell-';
const CACHE = 'global-tv-hub-shell-v33';
const LOGOS = ['superrtl','nitro','rtlup','voxup','dmax','tlc','kabeleinsdoku','prosiebenmaxx','swrbw','welt','disneyde','nickde','beinxtraes','pgatourfast','rallyfast','fifapluses','3sat','alexberlin','ard','ardalpha','arte','br','billiardtv','daznf1','df1','dokusat','dw','eurosport','fifaplus','flohockey','hamburg1','hr','kabeleins','kika','morethansports','motorvision','ndr','nrwision','ntv','one','phoenix','prosieben','qvc','redbulltv','rtl','rtlzwei','sat1','skybuli','skyde1','skyde2','skydef1','skydepl','skymix','skytop','skyukcricket','skyukf1','skyukfootball','skyukmain','skyukpl','skyuktennis','sport1','tagesschau24','teledeporte','tennischannel','terramater','vox','wdr','worldfreesports','zdf','zdfinfo','zdfneo'].map(name=>`./assets/logos/${name}.png`);
const FILES = ['./','./index.html','./styles.css','./data.js?v=0.17.15','./app.js?v=0.17.15','./epg.json.gz','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png','./assets/berlin.webp','./assets/formula-hero.webp','./assets/formula1.webp','./assets/football.webp','./assets/golf.webp','./assets/fifa-football.webp','./assets/bundesliga.webp','./assets/champions.webp','./assets/tennis.webp','./assets/motogp.webp','./assets/news.webp','./assets/documentary.webp','./assets/film.webp',...LOGOS];
const SCOPE = new URL('./', self.registration.scope);
const INDEX = new URL('./index.html', SCOPE);
const SHELL_URLS = new Set(FILES.map(path => new URL(path, SCOPE).href));
self.addEventListener('install', evt => evt.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll([...SHELL_URLS].map(url => new Request(url, {cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', evt => evt.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('message', evt => {
  if(evt.data?.type==='gtvh-shell-version') evt.source?.postMessage({type:'gtvh-shell-version',cache:CACHE});
});
self.addEventListener('fetch', evt => {
  const req = evt.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== SCOPE.origin) return;
  const navigation = req.mode === 'navigate' && (u.pathname === SCOPE.pathname || u.pathname === INDEX.pathname);
  if (!navigation && !SHELL_URLS.has(u.href)) return;
  const key = navigation ? INDEX.href : u.href;
  // Don't let HTTP's browser cache reuse a previous release of the app shell.
  evt.respondWith((async () => {
    try {
      const response = await fetch(req, {cache:'no-store'});
      if (response.ok) {
        try { await (await caches.open(CACHE)).put(key, response.clone()); } catch (_) {}
      }
      return response;
    } catch (_) {
      return (await caches.match(key, {cacheName:CACHE})) || Response.error();
    }
  })());
});
