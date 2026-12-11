/* ===== Темы: фон вместе со ссылкой и предпросмотр как в Telegram ===== */
(function(){var A={
ru:{thp_open:'Открыть тему',thp_t:'Предпросмотр темы',thp_ok:'Применить',thp_no:'Отмена',thp_bg:'с фоном',thp_up:'Загружаю фон…',thp_upf:'Фон не загрузился, тема без фона',thp_ld:'Загружаю фон темы…',thp_lg:'Чтобы поделиться фоном, войди в аккаунт'},
en:{thp_open:'Open theme',thp_t:'Theme preview',thp_ok:'Apply',thp_no:'Cancel',thp_bg:'with background',thp_up:'Uploading background…',thp_upf:'Background upload failed, theme without it',thp_ld:'Loading theme background…',thp_lg:'Sign in to share the background'},
uk:{thp_open:'Відкрити тему',thp_t:'Попередній перегляд теми',thp_ok:'Застосувати',thp_no:'Скасувати',thp_bg:'з фоном',thp_up:'Завантажую фон…',thp_upf:'Фон не завантажився, тема без фону',thp_ld:'Завантажую фон теми…',thp_lg:'Щоб поділитися фоном, увійди в акаунт'}};
for(var l in A)Object.assign(D[l],A[l])})();

var THBG='https://yabnaniczyvkpczseyjj.supabase.co/storage/v1/object/public/chat/';
function thBgOk(u){return typeof u==='string'&&u.indexOf(THBG)===0&&/^[A-Za-z0-9_\-\/\.]+$/.test(u.slice(THBG.length))}

/* текущий фон пользователя уже залит? PR.bgu хранит ссылку, PR.bgk — отпечаток картинки */
function thBgKey(){return BGI?BGI.length+':'+BGI.slice(-60):''}
function thBgUp(){return new Promise(function(res){
 if(!BGI)return res('');
 if(PR.bgu&&PR.bgk===thBgKey())return res(PR.bgu);
 if(!window.sb||!ME){toast(T('thp_lg'));return res('')}
 toast(T('thp_up'));
 fetch(BGI).then(function(r){return r.blob()}).then(function(b){
  var p=ME+'/th_'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)+'.jpg';
  return sb.storage.from('chat').upload(p,b,{contentType:'image/jpeg',cacheControl:'31536000'}).then(function(r){
   if(r.error)throw r.error;var u=THBG+p;PR.bgu=u;PR.bgk=thBgKey();sp();res(u)})
 }).catch(function(){toast(T('thp_upf'));res('')})})}

/* картинку по ссылке в dataURL, тем же сжатием, что и свой фон */
function thBgLoad(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return new Promise(function(ok,no){var fr=new FileReader();fr.onload=function(){ok(fr.result)};fr.onerror=no;fr.readAsDataURL(b)})})}

/* тема хранит ссылку на фон */
var _thCurBg=thCur;thCur=function(){var o=_thCurBg.apply(this,arguments);if(BGI&&PR.bgu&&PR.bgk===thBgKey())o.bg=PR.bgu;return o};
var _thLinkBg=thLink;thLink=function(t){var l=_thLinkBg.apply(this,arguments);if(!t.bg||!thBgOk(t.bg))return l;try{var m=/#th=(.*)$/.exec(l),o=JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(m[1])))));o.bg=t.bg;return l.replace(m[0],'#th='+encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(o))))))}catch(e){return l}};
var _thParseBg=thParse;thParse=function(h){var o=_thParseBg.apply(this,arguments);if(!o)return o;try{var m=/th=([^&]+)/.exec(h||''),r=JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(m[1])))));if(thBgOk(r.bg))o.bg=r.bg}catch(e){}return o};

/* применение темы ставит и её фон */
var _thApplyBg=thApply;thApply=function(t){_thApplyBg.apply(this,arguments);if(t&&t.bg&&thBgOk(t.bg)&&PR.bgu!==t.bg){var bg=t.bg;thBgLoad(bg).then(function(d){try{localStorage.setItem('prog_bg',d)}catch(e){}BGI=d;PR.bgu=bg;PR.bgk=thBgKey();sp();render()}).catch(function(){})}};

/* сохранение/обновление/отправка темы сначала заливает фон */
var _xThBg=xAct;xAct=function(a,D2,b){
 if((a==='thsv'||a==='thupd')&&BGI&&!(PR.bgu&&PR.bgk===thBgKey())&&!UI.thBgWait){UI.thBgWait=1;var keep=a==='thsv'?(document.getElementById('thn')||{}).value:'';thBgUp().then(function(){UI.thBgWait=0;if(a==='thsv'){var e=document.getElementById('thn');if(e)e.value=keep}xAct(a,D2,b)});return 1}
 if((a==='thsend'||a==='thcopy')&&!UI.thBgWait){var id=String(D2&&D2.v||'').split('|')[0],t=thAll().find(function(x){return x.id===id});
  if(t&&!t.bg&&BGI&&id.indexOf('t_')===0&&t.pal===PR.pal&&t.acc===PR.acc){UI.thBgWait=1;thBgUp().then(function(u){UI.thBgWait=0;if(u){t.bg=u;sp()}xAct(a,D2,b)});return 1}}
 if(a==='thpok'){var t2=UI.thin;thPrevEnd(true);if(t2){var t3=Object.assign({id:'t_'+uid()},t2);PR.thm=(PR.thm||[]).concat([t3]);UI.thsel=t3.id;thApply(t3);toast(T('th_added'))}try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}return 1}
 if(a==='thpno'){thPrevEnd(false);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}return 1}
 return _xThBg.apply(this,arguments)};

/* предпросмотр: тема применяется ко всему приложению временно, внизу плашка */
var THPS=null;
function thPrevSnap(){return{pr:{pal:PR.pal,acc:PR.acc,accx:PR.accx,grad:PR.grad,font:PR.font,mode:PR.mode,sty:PR.sty,look:PR.look,sq:PR.sq,bgu:PR.bgu,bgk:PR.bgk},bgi:BGI}}
function thPrevBar(t){var el=document.getElementById('thpbar');if(!el){el=document.createElement('div');el.id='thpbar';document.body.appendChild(el)}
 el.innerHTML='<div class="thpi"><b>'+esc(t.n)+'</b><span class="muted small">'+esc(T('thp_t'))+(t.bg?' · '+esc(T('thp_bg')):'')+'</span></div><button class="btn" data-act="thpno">'+esc(T('thp_no'))+'</button><button class="btn pri" data-act="thpok">'+esc(T('thp_ok'))+'</button>';el.hidden=false;document.body.classList.add('thpv')}
function thPrevStart(t){
 if(!THPS)THPS=thPrevSnap();UI.thin=t;
 var o=sp;sp=function(){};try{_thApplyBg(t)}finally{sp=o}
 thPrevBar(t);
 if(t.bg){toast(T('thp_ld'));thBgLoad(t.bg).then(function(d){if(!THPS||UI.thin!==t)return;BGI=d;render()}).catch(function(){})}}
function thPrevEnd(keep){var el=document.getElementById('thpbar');if(el){el.hidden=true;el.innerHTML=''}document.body.classList.remove('thpv');
 if(!THPS)return;var s=THPS;THPS=null;if(keep)return;
 Object.assign(PR,s.pr);BGI=s.bgi;UI.thin=null;sp();applyTheme();lookApply();render()}

/* ссылка на тему открывает предпросмотр вместо голого окошка */
thFromHash=function(){var t=thParse(location.hash);if(!t)return;try{closeM()}catch(e){}thPrevStart(t)};

(function(){var st=document.createElement('style');st.textContent='#thpbar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:90;display:flex;align-items:center;gap:8px;width:min(560px,calc(100% - 24px));box-sizing:border-box;padding:10px 10px 10px 16px;background:var(--cd);color:var(--tx);border:1px solid var(--bd);border-radius:18px;box-shadow:0 10px 34px rgba(0,0,0,.35)}#thpbar[hidden]{display:none}#thpbar .thpi{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}#thpbar .thpi b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}body.thpv #nav,body.thpv .fab{visibility:hidden}body.thpv #app{padding-bottom:90px}';document.head.appendChild(st)})();
setTimeout(thFromHash,1500);

(function(){var st=document.createElement('style');st.textContent='.dml-a.dmth{display:inline-flex;align-items:center;gap:6px;margin-top:4px;padding:6px 12px;border-radius:999px;background:var(--ac);color:var(--acx,#fff)!important;text-decoration:none!important;font-weight:600}';document.head.appendChild(st)})();
