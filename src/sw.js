const C='progress-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname.endsWith('supabase.co'))return;
 if(u.origin===location.origin){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(C).then(k=>k.put(r.mode==='navigate'?'./':r,c));return x}).catch(()=>caches.match(r.mode==='navigate'?'./':r).then(m=>m||caches.match('index.html'))))}
 else if(/jsdelivr|fonts\.g/.test(u.hostname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const c=x.clone();caches.open(C).then(k=>k.put(r,c));return x})))}});

self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const v=l.find(c=>c.visibilityState==='visible');if(v){v.postMessage({push:d});return}return self.registration.showNotification(d.title||'Progress',{body:d.body||'',icon:'icon-180.png',badge:'icon-180.png'})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
