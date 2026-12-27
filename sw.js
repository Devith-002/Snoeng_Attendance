const C='att-4',F=['./', 'manifest.json', 'icon-192.png', 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(u,u.startsWith('http')?{mode:'no-cors'}:{}).then(r=>c.put(u,r)).catch(()=>{})))))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.url.includes('script.google'))return;
 const net=fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x});
 e.waitUntil(net.catch(()=>{}));e.respondWith(caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(h=>h||net))});
