const V='nour-v2',SHELL=['/','/index.html','/manifest.webmanifest','/nour.png','/icon-192.png','/icon-512.png','/icon-maskable-512.png','/privacy.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(x=>x.startsWith('nour-')&&x!==V).map(x=>caches.delete(x)));await self.clients.claim()})())});
const put=(r,x)=>{if(x.ok){const c=x.clone();caches.open(V).then(h=>h.put(r,c))}return x};
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // نصوص القرآن لا تتغير: من الكاش أولًا (قراءة بدون إنترنت للسور التي فُتحت من قبل)
  if(u.hostname==='api.alquran.cloud'&&!u.pathname.includes('/search/')){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>put(r,x))));return}
  // ملفات الموقع: الشبكة أولًا ثم الكاش
  if(u.origin===location.origin){
    e.respondWith(fetch(r).then(x=>put(r,x)).catch(()=>caches.match(r).then(m=>m||caches.match('/'))))}
});
