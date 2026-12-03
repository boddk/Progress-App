/* ---- уведомление о новой версии ---- */
(function(){var A={ru:{upd_new:'Доступно обновление',upd_btn:'Обновить'},en:{upd_new:'Update available',upd_btn:'Update'},uk:{upd_new:'Доступне оновлення',upd_btn:'Оновити'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
P.refresh='<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>';
var UPB=document.createElement('div');UPB.id='upbar';document.body.appendChild(UPB);var UPN=0;
function updShow(d){if(UPN===d.b)return;UPN=d.b;UPB.innerHTML='<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(T('upd_new'))+' · v'+esc(d.v||'')+'</span>'+ib('updgo','refresh','',T('upd_btn'),'on')+ib('updx','x','',T('close'));UPB.classList.add('on');if(!d.pt){try{nfAdd('upd',T('upd_new'),'v'+(d.v||''),'upd|'+d.b,{a:'reload'})}catch(e){}}}
function updCheck(){if(location.protocol==='file:'||!navigator.onLine)return;try{fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(d&&(d.b>BLD||(d.b===BLD&&(d.r||0)>REV))){d.pt=d.b===BLD;updShow(d)}}).catch(function(){})}catch(e){}}
function updGo(){var go=function(){location.reload()};try{if('caches' in window)caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x)}))}).then(go,go);else go()}catch(e){go()}}
var _xv17=xAct;xAct=function(a,D2,b){if(a==='updgo'){updGo();return 1}if(a==='updx'){UPB.classList.remove('on');return 1}return _xv17(a,D2,b)};
var _nn17=nfNav;nfNav=function(g){if(g&&g.a==='reload'){updGo();return}return _nn17.apply(this,arguments)};
NFI.upd='refresh';
setTimeout(updCheck,4000);setInterval(updCheck,12e4);['focus','pageshow','online'].forEach(function(n){window.addEventListener(n,function(){setTimeout(updCheck,500)})});document.addEventListener('visibilitychange',function(){if(!document.hidden)updCheck()});
