const C='progress-v2',SHELL=['./','index.html','../manifest.webmanifest','../icon-180.png','../icon-512.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(k=>Promise.all(SHELL.map(u=>k.add(new Request(u,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* сеть с таймаутом: при плохой связи через 3,5 с отдаём сохранённую копию */
const net=(r,ms)=>new Promise((ok,no)=>{const t=setTimeout(()=>no('timeout'),ms);fetch(r).then(x=>{clearTimeout(t);ok(x)},er=>{clearTimeout(t);no(er)})});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname.endsWith('supabase.co'))return;
 if(u.origin===location.origin){const key=r.mode==='navigate'?'./':r;
  e.respondWith(net(r,3500).then(x=>{if(x&&x.ok){const c=x.clone();caches.open(C).then(k=>k.put(key,c))}return x}).catch(()=>caches.match(key).then(m=>m||caches.match('index.html')||caches.match('./'))))}
 else if(/jsdelivr|fonts\.g/.test(u.hostname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const c=x.clone();caches.open(C).then(k=>k.put(r,c));return x})))}});

self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const v=l.find(c=>c.visibilityState==='visible');if(v)v.postMessage({push:d});return self.registration.showNotification(d.title||'Progress',{body:d.body||'',icon:'../icon-180.png',badge:'../icon-180.png',tag:'p|'+(d.title||'Progress')+'|'+(d.body||'')})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
