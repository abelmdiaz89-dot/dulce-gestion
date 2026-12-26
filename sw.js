/* Abre sin internet. Al actualizar, trae la versión nueva en segundo plano. */
const C='dulce-1.7.0',F=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
/* estos encabezados permiten que la IA local use varios núcleos */
const iso=r=>{if(!r||r.type==='opaque'||!r.status)return r;const h=new Headers(r.headers);h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','require-corp');h.set('Cross-Origin-Resource-Policy','same-origin');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dulce-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(q,{ignoreSearch:true});
const get=async()=>{const r=await fetch(q);if(r.ok)await c.put(q,r.clone());return r};
if(h){if(!q.url.includes('/ia/'))e.waitUntil(get().catch(()=>{}));return iso(h)}
return iso(await get())})())});
