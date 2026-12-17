/* Offline app shell only. Never cache or intercept live-stream, DRM or broadcaster requests. */
const CACHE_PREFIX = 'global-tv-hub-beta-shell-';
const CACHE = 'global-tv-hub-beta-shell-rec4-local';
const LOGOS = ["alexberlin", "dokusat", "hr", "br", "terramater", "redbulltv", "morethansports", "teledeporte", "df1", "motorvision", "worldfreesports", "fifaplus", "tennischannel", "billiardtv", "flohockey", "ard", "zdf", "rtl", "prosieben", "sat1", "kabeleins", "arte", "3sat", "zdfinfo", "zdfneo", "tagesschau24", "kika", "ndr", "wdr", "nrwision", "qvc", "dw", "ardalpha", "rtlzwei", "ntv", "vox", "superrtl", "nitro", "swrbw", "welt", "nickde", "beinxtraes", "pgatourfast", "rallyfast", "fifapluses", "sport1", "cricketgold", "rugbyfast", "afterfoot", "sportitalia", "solocalcio", "nhlfast", "golfkingdom", "gloryfast", "pflfast", "fitefast", "fifawomen", "tennisplus2", "accdn", "golfcz","la1","la2","rtve24","telemadrid","canalsur","apunt","tv3cat","tg4","abcnews","nbcnews","moviesphere","rtlup","kabeleinsdoku"].map(name=>`./assets/logos/${name}.png`);
const FILES = ['./recorder.js?v=rec4-local','./','./index.html','./tv.html','./styles.css?v=rec4-local','./data.js?v=0.17.23','./cast.js?v=0.17.23','./app.js?v=rec4-local','./epg.json.gz','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png','./assets/berlin.webp','./assets/formula-hero.webp','./assets/formula1.webp','./assets/football.webp','./assets/golf.webp','./assets/fifa-football.webp','./assets/bundesliga.webp','./assets/champions.webp','./assets/tennis.webp','./assets/motogp.webp','./assets/news.webp','./assets/documentary.webp','./assets/film.webp',...LOGOS];
const SCOPE = new URL('./', self.registration.scope);
const INDEX = new URL('./index.html', SCOPE);
const TV = new URL('./tv.html', SCOPE);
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
  const navigation = req.mode === 'navigate' && (u.pathname === SCOPE.pathname || u.pathname === INDEX.pathname || u.pathname === TV.pathname);
  if (!navigation && !SHELL_URLS.has(u.href)) return;
  const key = navigation ? (u.pathname === TV.pathname ? TV.href : INDEX.href) : u.href;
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
