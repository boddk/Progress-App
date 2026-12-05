/* fb: заметки для правок (только аккаунт владельца): запись голосом с любой вкладки, копирование и очистка в настройках */
(function(){var A={
ru:{fb_t:'Заметки для правок',fb_rec:'Наговорить правку',fb_cp:'Копировать',fb_clr:'Очистить',fb_sure:'Точно удалить?',fb_empty:'Пока пусто. Нажми кнопку с микрофоном у края экрана и наговори замечания.',fb_ok:'Добавил в заметки правок',fb_cop:'Скопировано',fb_del:'Удалить'},
en:{fb_t:'Notes for fixes',fb_rec:'Dictate a note',fb_cp:'Copy',fb_clr:'Clear',fb_sure:'Delete all?',fb_empty:'Empty for now. Tap the mic button at the screen edge and say your remarks.',fb_ok:'Added to the notes',fb_cop:'Copied',fb_del:'Delete'},
uk:{fb_t:'Нотатки для правок',fb_rec:'Надиктувати правку',fb_cp:'Копіювати',fb_clr:'Очистити',fb_sure:'Точно видалити?',fb_empty:'Поки порожньо. Натисни кнопку з мікрофоном біля краю екрана й наговори зауваження.',fb_ok:'Додав до нотаток',fb_cop:'Скопійовано',fb_del:'Видалити'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
function fbOwner(){return!!(ME&&sb&&PR.user&&PR.user.un==='boddm')}
function fbList(){return Array.isArray(PR.fbn)?PR.fbn:(PR.fbn=[])}
function fbAll(){return fbList().map(function(e){return e.t}).join('\n\n')}
function fbAdd(d){var it=(d&&d.items)||[],t=String((it[0]&&it[0].note)||(d&&d.text)||'').trim();if(!t){toast(T('vc_none'));return}
 fbList().push({id:uid(),t:t,c:Date.now()});sp();toast(T('fb_ok'));fbUpd()}
function fbCard(){if(!fbOwner())return'';var l=fbList(),sure=UI.fbs&&Date.now()-UI.fbs<3500;
 return'<div class="card" id="fbc" style="padding:16px 18px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span style="display:flex">'+I('mic',22)+'</span><b style="font-weight:500;flex:1">'+esc(T('fb_t'))+'</b><button class="icon" data-act="vcrec" data-fb="1" title="'+esc(T('fb_rec'))+'" aria-label="'+esc(T('fb_rec'))+'">'+I('mic')+'</button></div>'
 +(l.length?'<div class="fbl">'+l.map(function(e){return'<div class="fbe"><span>'+esc(e.t)+'</span><button class="icon" data-act="fbdel" data-id="'+e.id+'" title="'+esc(T('fb_del'))+'" aria-label="'+esc(T('fb_del'))+'">'+I('x',16)+'</button></div>'}).join('')+'</div><div class="fbb"><button class="btn" data-act="fbcp">'+esc(T('fb_cp'))+'</button><button class="btn'+(sure?' dg':'')+'" data-act="fbclr">'+esc(T(sure?'fb_sure':'fb_clr'))+'</button></div>':'<div class="muted small">'+esc(T('fb_empty'))+'</div>')+'</div>'}
function fbUpd(){try{var e=document.getElementById('fbc');if(e)e.outerHTML=fbCard();fbFab()}catch(x){}}
var _vcc2=vcCard;vcCard=function(){return _vcc2.apply(this,arguments)+fbCard()};
function fbFab(){var b=document.getElementById('fbfab');if(!fbOwner()){if(b)b.style.display='none';return}
 if(!b){b=document.createElement('button');b.id='fbfab';b.setAttribute('data-act','vcrec');b.setAttribute('data-fb','1');b.title=T('fb_rec');b.setAttribute('aria-label',T('fb_rec'));document.body.appendChild(b)}
 b.style.display='';b.innerHTML=I('mic',17)+(fbList().length?'<i></i>':'')}
var _rfb=render;render=function(){var r=_rfb.apply(this,arguments);fbFab();return r};
setTimeout(fbFab,1500);setInterval(fbFab,5000);
var _xfb=xAct;xAct=function(a,D2,b){
 if(a==='fbcp'){var t=fbAll();try{navigator.clipboard.writeText(t).then(function(){toast(T('fb_cop'))},function(){fbCopyOld(t)})}catch(e){fbCopyOld(t)}return 1}
 if(a==='fbdel'){PR.fbn=fbList().filter(function(e){return e.id!==D2.id});sp();fbUpd();return 1}
 if(a==='fbclr'){if(UI.fbs&&Date.now()-UI.fbs<3500){PR.fbn=[];UI.fbs=0;sp();fbUpd()}else{UI.fbs=Date.now();fbUpd();setTimeout(fbUpd,3600)}return 1}
 return _xfb.apply(this,arguments)};
function fbCopyOld(t){try{var ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();toast(T('fb_cop'))}catch(e){}}
