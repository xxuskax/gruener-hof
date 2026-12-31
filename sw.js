// Neueste Fassung aus dem Netz, ohne Netz die gespeicherte
const V='gruener-hof-542edae04d',FILES=["./", "index.html", "spiel.html", "app.webmanifest", "bilder/bild-anbauen.webp", "bilder/bild-gestalten.webp", "bilder/bild-nacht.webp", "bilder/bild-verkaufen.webp", "bilder/figur.webp", "bilder/hof-hoch.webp", "bilder/hof-quer.webp", "bilder/icon-180.png", "bilder/icon-192.png", "bilder/icon-512.png", "bilder/icon-rund-512.png", "schrift/baloo-600.woff2", "schrift/baloo-700.woff2", "schrift/baloo-800.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gruener-hof-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const alt=r=>caches.match(r,{ignoreSearch:true});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode!=='navigate')return e.respondWith(alt(r).then(a=>a||fetch(r)));
 // Erst ausliefern, wenn die Seite vollständig da ist: sonst bleibt bei schlechtem Netz ein halbes Spiel ohne Skript stehen
 const netz=fetch(r.url,{cache:'no-cache'}).then(async a=>{if(!a.ok)throw 0;const t=await a.text();if(!/<\/html>\s*$/.test(t))throw 0;return new Response(t,{headers:{'content-type':'text/html; charset=utf-8'}})});
 const warte=new Promise(s=>setTimeout(s,4000)).then(()=>alt(r)).then(a=>a||netz);
 e.respondWith(Promise.race([netz,warte]).catch(()=>alt(r)).then(a=>a||fetch(r)))});
