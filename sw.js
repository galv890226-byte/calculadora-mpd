/* Página: red primero (toma la versión nueva si hay internet), caché si no hay conexión. Íconos y manifiesto: caché primero. */
const C='calculadora-mpd-v5';
const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-512-maskable.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin){if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(r).then(c=>c||fetch(r).then(n=>{const cp=n.clone();caches.open(C).then(x=>x.put(r,cp));return n})));return}
  const page=r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/');
  /* Se pide por URL (no con la petición de navegación), si no el navegador rechaza el fetch y siempre salía la copia vieja. */
  if(page){e.respondWith(fetch(u.origin+u.pathname,{cache:'no-store'}).then(n=>{if(n.ok){const cp=n.clone(),k=u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname;caches.open(C).then(c=>c.put(k,cp))}return n}).catch(()=>caches.match(u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname,{ignoreSearch:true}).then(c=>c||caches.match('./index.html',{ignoreSearch:true}))));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(n=>{const cp=n.clone();caches.open(C).then(x=>x.put(r,cp));return n})))});
