// Keeps every page a student has opened on the device, so it opens also when the connection fails (weak wifi, a train, no internet).
// The network always goes first, so a new version shows right away. /api/ (progress) never passes here: sync.js saves on the device and retries.
const CACHE = 'lomedpro-1', WAIT = 4000;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(a => Promise.all(a.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const keep = (key, r) => { if (r.ok && r.type === 'basic' && !r.redirected) { const c = r.clone(); return caches.open(CACHE).then(x => x.put(key, c)).catch(() => {}); } };
// a broken connection usually works on the second try, because the browser opens a new one
const net = q => { const one = () => q.mode === 'navigate' ? fetch(q.url, { cache: 'no-cache' }) : fetch(q); return one().catch(() => new Promise(ok => setTimeout(ok, 250)).then(one)); };
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || /^\/(api|numbers)(\/|$)/.test(u.pathname)) return;
  if (q.mode === 'navigate') {
    const key = u.origin + u.pathname;
    e.respondWith((async () => {
      const old = await caches.match(key), live = net(q).then(r => { e.waitUntil(keep(key, r)); return r; });
      if (!old) return live;
      const slow = new Promise(ok => setTimeout(ok, WAIT, old));
      return Promise.race([live.then(r => r.status >= 500 ? old : r, () => old), slow]);
    })());
    return;
  }
  // fonts, KaTeX and scripts: from the device at once. scripts of ours carry ?version in the address, so a new version is a new address
  e.respondWith(caches.match(q).then(old => old || net(q).then(r => { e.waitUntil(keep(q, r)); return r; })));
});
// the first page a student opens loads before this file is ready, so the page tells it what to keep
self.addEventListener('message', e => {
  if (!e.data || !Array.isArray(e.data.keep)) return;
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(e.data.keep.slice(0, 60).map(async p => {
    const u = new URL(p, location.origin); if (u.origin !== location.origin || /^\/(api|numbers)(\/|$)/.test(u.pathname) || await c.match(u.href)) return;
    const r = await fetch(u.href).catch(() => null); if (r && r.ok && !r.redirected) await c.put(u.href, r);
  }))));
});
