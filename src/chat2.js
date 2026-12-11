/* chat2: большое обновление чата (бета) — «печатает…», фото, поиск, закреплённые, группировка, ссылки, непрочитанные */
(function(){var A={
ru:{ch_typ:'печатает…',ch_pin:'Закрепить',ch_unpin:'Открепить',ch_pinc:'Закрепить чат',ch_unpinc:'Открепить чат',ch_unr:'Новые сообщения',ch_srch:'Поиск по чату',ch_nores:'Ничего не найдено',ch_photo:'Фото',ch_pinm:'Закреплённое',ch_draft:'Черновик: ',ch_big:'Фото больше 3 МБ даже после сжатия',ch_upl:'Отправляю фото…',ch_old:'Сообщение слишком старое, его нет в ленте',ch_attach:'Прикрепить фото',ch_fail:'Не удалось отправить фото',ch_pinned_chat:'Закреплён',ch_close:'Закрыть'},
en:{ch_typ:'typing…',ch_pin:'Pin',ch_unpin:'Unpin',ch_pinc:'Pin chat',ch_unpinc:'Unpin chat',ch_unr:'New messages',ch_srch:'Search chat',ch_nores:'Nothing found',ch_photo:'Photo',ch_pinm:'Pinned',ch_draft:'Draft: ',ch_big:'Photo is over 3 MB even after compression',ch_upl:'Sending photo…',ch_old:'Message is too old, not in the feed',ch_attach:'Attach photo',ch_fail:'Could not send the photo',ch_pinned_chat:'Pinned',ch_close:'Close'},
uk:{ch_typ:'друкує…',ch_pin:'Закріпити',ch_unpin:'Відкріпити',ch_pinc:'Закріпити чат',ch_unpinc:'Відкріпити чат',ch_unr:'Нові повідомлення',ch_srch:'Пошук у чаті',ch_nores:'Нічого не знайдено',ch_photo:'Фото',ch_pinm:'Закріплене',ch_draft:'Чернетка: ',ch_big:'Фото більше 3 МБ навіть після стиснення',ch_upl:'Надсилаю фото…',ch_old:'Повідомлення надто старе, його немає в стрічці',ch_attach:'Додати фото',ch_fail:'Не вдалося надіслати фото',ch_pinned_chat:'Закріплено',ch_close:'Закрити'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();

/* ---------- закрепы (личные, лежат в настройках и синхронизируются между моими устройствами) ---------- */
PR.chpm=PR.chpm||{};PR.chpc=PR.chpc||[];UI.chpi=UI.chpi||{};
function chPinned(id){var f=UI.dm;return!!(f&&PR.chpm&&(PR.chpm[f]||[]).indexOf(String(id))>-1)}
function chPins(f){var th={};dmTh(f).forEach(function(c){th[String(c.id)]=c});return((PR.chpm&&PR.chpm[f])||[]).filter(function(id){return th[id]}).map(function(id){return th[id]})}
function chImgUrl(p){try{return sb.storage.from('chat').getPublicUrl(p).data.publicUrl}catch(e){return''}}

/* ---------- «печатает…» через broadcast ---------- */
var CHTY={},CHCH={},CHTS={},CHME=null;
function chTyEnsure(f){if(!sb||!ME||!f)return;if(CHME!==ME){try{for(var k in CHCH)sb.removeChannel(CHCH[k])}catch(e){}CHCH={};CHME=ME}
 if(CHCH[f])return;try{var ch=sb.channel('typ-'+[ME,f].sort().join('_'),{config:{broadcast:{self:false}}});
 ch.on('broadcast',{event:'t'},function(m){if(m&&m.payload&&m.payload.u===f){CHTY[f]=Date.now();chTyUpd(f);setTimeout(function(){chTyUpd(f)},4300)}}).subscribe();CHCH[f]=ch}catch(e){}}
function chTyping(f){return!!CHTY[f]&&Date.now()-CHTY[f]<4200}
function chTySend(f){var n=Date.now();if(n-(CHTS[f]||0)<2500)return;CHTS[f]=n;try{chTyEnsure(f);if(CHCH[f])CHCH[f].send({type:'broadcast',event:'t',payload:{u:ME}})}catch(e){}}
function chTyUpd(f){try{document.querySelectorAll('[data-onls="'+f+'"]').forEach(function(e){e.textContent=onlLb(f);e.classList.toggle('typ',chTyping(f))});chDeco()}catch(e){}}
var _olc2=onlLb;onlLb=function(id){return chTyping(id)?T('ch_typ'):_olc2(id)};
document.addEventListener('input',function(e){var t=e.target;if(t&&t.classList&&t.classList.contains('dmq')&&t.value)chTySend(t.dataset.f)},true);

/* ---------- оформление списка сообщений: группы, ссылки, крупные эмодзи, разделитель «новые» ---------- */
var CH_URL=/((?:https?:\/\/|www\.)[^\s<]+)/g,CH_EMO=/^[\p{Extended_Pictographic}‍️\s]+$/u;
function chLinkify(el){Array.prototype.slice.call(el.childNodes).forEach(function(n){if(n.nodeType!==3||!/(https?:\/\/|www\.)/.test(n.nodeValue))return;
 var parts=n.nodeValue.split(CH_URL),fr=document.createDocumentFragment();parts.forEach(function(p,i){if(i%2===0){if(p)fr.appendChild(document.createTextNode(p));return}
 var tail='',m=/[.,;:!?)\]]+$/.exec(p);if(m){tail=m[0];p=p.slice(0,-tail.length)}var a=document.createElement('a');a.className='dml-a';a.href=/^www\./.test(p)?'https://'+p:p;a.target='_blank';a.rel='noopener noreferrer';a.textContent=p;if(/#th=/.test(p)){a.href=location.pathname+location.search+p.slice(p.indexOf('#'));a.target='_self';a.className='dml-a dmth';a.textContent=T('thp_open')}fr.appendChild(a);if(tail)fr.appendChild(document.createTextNode(tail))});
 el.replaceChild(fr,n)})}
function chDecorHtml(html,f){try{var w=document.createElement('div');w.innerHTML=html;var l=w.querySelector('.dml');if(!l)return html;var prev=null,unr=UI.chun&&UI.dm===f?String(UI.chun):'';
 Array.prototype.slice.call(l.children).forEach(function(e){
  if(e.classList.contains('dmd')){prev=null;return}
  if(!e.classList.contains('dmm'))return;
  if(unr&&e.dataset.cid===unr){var d=document.createElement('div');d.className='chdiv';d.innerHTML='<span>'+esc(T('ch_unr'))+'</span>';l.insertBefore(d,e);prev=null;unr=''}
  var me=e.classList.contains('me'),ts=Date.parse(e.dataset.ts||'')||0;
  if(prev&&prev.me===me&&ts-prev.ts<300000&&!prev.el.classList.contains('hasrx')){e.classList.add('gm');prev.el.classList.add('gn')}
  prev={el:e,me:me,ts:ts};
  chLinkify(e);
  if(!e.querySelector('.dmqt,.dmcd,.dmimg')){var tx='';Array.prototype.forEach.call(e.childNodes,function(n){if(n.nodeType===3)tx+=n.nodeValue});tx=tx.trim();
   if(tx&&tx.length<=24&&CH_EMO.test(tx)&&(tx.match(/\p{Extended_Pictographic}/gu)||[]).length<=3)e.classList.add('emo')}});
 return w.innerHTML}catch(e){return html}}
var _dmBc2=dmBox;dmBox=function(f){var h=_dmBc2.apply(this,arguments);return h?chDecorHtml(h,f):h};

/* ---------- шапка, закреплённое сообщение, поиск ---------- */
function chResHtml(f){var q=(UI.chsv||'').trim().toLowerCase();if(!UI.chsq||!q||UI.chsh===false)return'';
 var rs=dmTh(f).filter(function(c){var p=dmP(c);return p.k!=='R'&&p.k!=='C'&&(p.tx||'').toLowerCase().indexOf(q)>-1}).slice(-30).reverse();
 if(!rs.length)return'<div class="chsr"><div class="muted small" style="padding:10px 12px">'+esc(T('ch_nores'))+'</div></div>';
 return'<div class="chsr">'+rs.map(function(c){var tx=dmP(c).tx,i=tx.toLowerCase().indexOf(q),a=Math.max(0,i-24),sn=(a?'…':'')+tx.slice(a,i)+'\u0001'+tx.slice(i,i+q.length)+'\u0002'+tx.slice(i+q.length,i+q.length+60);
  sn=esc(sn).replace('\u0001','<mark>').replace('\u0002','</mark>');
  return'<button class="chsi2" data-act="chsgo" data-c="'+c.id+'"><span class="muted small">'+esc(dmDay(c.created_at))+' · '+esc(dmTm(c.created_at))+'</span><span class="chst">'+sn+'</span></button>'}).join('')+'</div>'}
function chHead(th){var pc=(PR.chpc||[]).indexOf(th.id)>-1;
 return'<div class="chhd"><span class="chn" data-act="fprof" data-id="'+th.id+'">'+avOn(th,1)+'<span class="chnn"><b>'+esc(th.name||'')+'</b>'+onlS(th.id)+'</span></span><span class="sp"></span>'
 +ib('chsq','search','',T('ch_srch'),UI.chsq?'on':'')+ib('chpc','pin','data-f="'+th.id+'"',T(pc?'ch_unpinc':'ch_pinc'),pc?'on':'')+'</div>'}
function chPinBar(f){var ps=chPins(f);if(!ps.length)return'';var i=(UI.chpi[f]||0)%ps.length,c=ps[ps.length-1-i];
 return'<button class="chpb" data-act="chpgo" data-f="'+f+'"><span class="chpl">'+I('pin',16)+'</span><span class="chpt"><small>'+esc(T('ch_pinm'))+(ps.length>1?' · '+(i+1)+'/'+ps.length:'')+'</small><span>'+esc(dmTx(c.body).slice(0,90))+'</span></span></button>'}
var _chP2=chPage;chPage=function(){
 var th=UI.chl&&UI.chl!=='list'?FU.find(function(u){return u.id===UI.chl}):null;
 if(th){var pb=chPinBar(th.id),sb2=UI.chsq?'<div class="chsb"><input id="chsi" class="fi" type="search" autocomplete="off" placeholder="'+esc(T('ch_srch'))+'" value="'+esc(UI.chsv||'')+'">'+chResHtml(th.id)+'</div>':'';
  var x=(pb?46:0)+(UI.chsq?52:0);
  return chHead(th)+pb+sb2+'<div class="chpg" style="--chx:'+x+'px">'+dmBox(th.id)+'</div>'}
 return chListDeco(_chP2.apply(this,arguments))};
function chShort(t){var d=new Date(t),n=new Date(),p=function(x){return(x<10?'0':'')+x},k=function(x){return x.getFullYear()+'-'+x.getMonth()+'-'+x.getDate()};if(k(d)===k(n))return p(d.getHours())+':'+p(d.getMinutes());if(k(d)===k(new Date(Date.now()-864e5)))return T('dm_yd');return d.toLocaleDateString(PR.lang,{day:'numeric',month:'short'})}
function chListDeco(html){try{var w=document.createElement('div');w.innerHTML=html;var l=w.querySelector('.chl');if(!l)return html;var rows=Array.prototype.slice.call(l.querySelectorAll('.chr')),pins=PR.chpc||[];
 rows.forEach(function(r){var f=r.dataset.f,m=r.querySelector('.chm .muted'),dr=(UI.dmv&&UI.dmv[f]||'').trim();if(pins.indexOf(f)>-1){r.classList.add('pn');var b=r.querySelector('.chm b');if(b)b.insertAdjacentHTML('afterbegin','<span class="chpi">'+I('pin',13)+'</span>')}
  var tm=r.querySelector(':scope > .muted.small'),lc=dmTh(f).filter(function(c){return dmP(c).k!=='R'}).slice(-1)[0];if(tm&&lc){tm.textContent=chShort(lc.created_at);tm.style.whiteSpace='nowrap'}
  if(dr&&m&&UI.dm!==f){m.textContent=T('ch_draft')+dr;m.classList.add('dr')}});
 rows.sort(function(a,b){return(pins.indexOf(b.dataset.f)>-1?1:0)-(pins.indexOf(a.dataset.f)>-1?1:0)});
 var ord=rows.map(function(r,i){return[r,i]});ord.sort(function(a,b){var pa=pins.indexOf(a[0].dataset.f)>-1?1:0,pb=pins.indexOf(b[0].dataset.f)>-1?1:0;return pb-pa||a[1]-b[1]});
 ord.forEach(function(o){l.appendChild(o[0])});return w.innerHTML}catch(e){return html}}
function chDeco(){try{document.querySelectorAll('.chr[data-f]').forEach(function(r){var f=r.dataset.f,m=r.querySelector('.chm .muted');if(!m)return;
 if(chTyping(f)){if(!m.dataset.o)m.dataset.o=m.textContent;m.textContent=T('ch_typ');m.classList.add('typ')}else if(m.dataset.o){m.textContent=m.dataset.o;delete m.dataset.o;m.classList.remove('typ')}});
 if(UI.chunp){UI.chunp=0;UI.chunc=0;var go=function(){if(UI.chunc)return;var d=document.querySelector('.chdiv'),l=document.querySelector('.dml');if(d&&l){l.scrollTop=Math.max(0,d.offsetTop-l.offsetTop-30);var b=document.querySelector('.dmdn');if(b)b.classList.add('on')}};go();[120,350,800,1500].forEach(function(t){setTimeout(go,t)})}}catch(e){}}
['wheel','touchstart','keydown'].forEach(function(n){document.addEventListener(n,function(){UI.chunc=1},{passive:true,capture:true})});
var _rch2=render;render=function(){var ae=document.activeElement,keep=ae&&ae.id==='chsi',ss=keep?ae.selectionStart:0;var r=_rch2.apply(this,arguments);
 try{if(UI.chl&&PR.user&&ME){if(UI.chl==='list')FU.filter(function(u){return u.st==='friend'}).forEach(function(u){chTyEnsure(u.id)});else chTyEnsure(UI.chl)}
  chDeco();var i=document.getElementById('chsi');if(i){if(keep){try{i.focus();i.setSelectionRange(ss,ss)}catch(e){}}else if(UI.chsf){i.focus();UI.chsf=0}}}catch(e){}return r};
document.addEventListener('input',function(e){var t=e.target;if(!t||t.id!=='chsi')return;UI.chsv=t.value;UI.chsh=true;var f=UI.chl,box=t.parentNode,old=box.querySelector('.chsr');if(old)old.remove();var h=chResHtml(f);if(h)t.insertAdjacentHTML('afterend',h)},true);

/* ---------- фото ---------- */
function chShrink(file){return new Promise(function(ok,no){var im=new Image(),u=URL.createObjectURL(file);im.onload=function(){URL.revokeObjectURL(u);var M=1080,w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,M/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);c.toBlob(function(b){b?ok(b):no()},'image/jpeg',.78)};im.onerror=function(){URL.revokeObjectURL(u);no()};im.src=u})}
async function chSendPhoto(f,file){try{if(!sb||!ME)return;toast(T('ch_upl'));var b=await chShrink(file);if(b.size>3145728){toast(T('ch_big'));return}
 var path=ME+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'.jpg',r=await sb.storage.from('chat').upload(path,b,{contentType:'image/jpeg',cacheControl:'31536000'});if(r.error){toast(T('ch_fail'));return}
 var ta=document.querySelector('.dmq[data-f="'+f+'"]'),cap=ta&&ta.value.trim()||'';if(ta&&cap){ta.value='';UI.dmv[f]=''}
 dmSend2(f,DMM+'I|'+path+'|'+cap.replace(/\|/g,'/').slice(0,300))}catch(e){toast(T('ch_fail'))}}
(function(){var fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.id='chfile';fi.style.display='none';document.body.appendChild(fi);
 fi.addEventListener('change',function(){var f=UI.dm,file=fi.files&&fi.files[0];fi.value='';if(f&&file)chSendPhoto(f,file)})})();
function chLightbox(src){var o=document.createElement('div');o.id='chlb';o.innerHTML='<img alt="" src="'+esc(chImgUrl(src))+'"><button class="icon" aria-label="'+esc(T('ch_close'))+'">'+I('x',22)+'</button>';o.addEventListener('click',function(){o.remove()});document.body.appendChild(o)}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=document.getElementById('chlb');if(o)o.remove()}});

/* кнопка фото рядом с эмодзи */
var _dmBc3=dmBox;dmBox=function(f){var h=_dmBc3.apply(this,arguments);if(!h)return h;var mm=/<button class="icon[^"]*" data-act="dmemo"/.exec(h),i=mm?mm.index:-1;return i<0?h:h.slice(0,i)+ib('chpic','clip','data-f="'+f+'"',T('ch_attach'))+h.slice(i)};

/* ---------- действия ---------- */
function chFlash(id){var l=document.querySelector('.dml'),e=l&&l.querySelector('.dmm[data-cid="'+String(id).replace(/"/g,'')+'"]');if(!e){toast(T('ch_old'));return}
 var r=e.getBoundingClientRect(),lr=l.getBoundingClientRect();l.scrollTop+=r.top-lr.top-lr.height/2+r.height/2;e.classList.add('dmfl');setTimeout(function(){e.classList.remove('dmfl')},1600)}
var _xch2=xAct;xAct=function(a,D2,b){
 if(a==='chpic'){var fi=document.getElementById('chfile');if(fi)fi.click();return 1}
 if(a==='dmimg'){chLightbox(D2.src);return 1}
 if(a==='dmqgo'){chFlash(D2.ref);return 1}
 if(a==='chsq'){UI.chsq=!UI.chsq;UI.chsv='';UI.chsh=true;UI.chsf=UI.chsq?1:0;UI.dmb=1;render();return 1}
 if(a==='chsgo'){UI.chsh=false;var id=D2.c;UI.dmb=1;render();setTimeout(function(){chFlash(id)},40);return 1}
 if(a==='chpc'){var p=PR.chpc||(PR.chpc=[]),i=p.indexOf(D2.f);if(i>-1)p.splice(i,1);else p.unshift(D2.f);sp();render();return 1}
 if(a==='dmrm'){try{var rc=CMT.find(function(z){return String(z.id)===String(D2.c)}),rp=rc&&dmP(rc);if(rp&&rp.k==='I'&&rc.author_id===ME&&sb)sb.storage.from('chat').remove([rp.ref]).then(function(){},function(){})}catch(e){}}
 if(a==='dmpin'){dmMenuClose();var m=PR.chpm||(PR.chpm={}),ar=m[D2.f]||(m[D2.f]=[]),k=String(D2.c),j=ar.indexOf(k);if(j>-1)ar.splice(j,1);else{ar.push(k);if(ar.length>20)ar.shift();UI.chpi[D2.f]=0}sp();UI.dmb=1;render();return 1}
 if(a==='chpgo'){var ps=chPins(D2.f);if(!ps.length)return 1;var i2=(UI.chpi[D2.f]||0)%ps.length,c=ps[ps.length-1-i2];UI.chpi[D2.f]=(i2+1)%ps.length;UI.dmb=1;render();setTimeout(function(){chFlash(c.id)},40);return 1}
 if(a==='chto'){var un=dmTh(D2.f).filter(function(c){return c.owner===ME&&c.author_id!==ME&&!c.seen&&dmP(c).k!=='R'});UI.chun=un.length?un[0].id:null;UI.chunp=!!UI.chun;UI.chsq=false;UI.chsv='';
  var r=_xch2(a,D2,b);return r}
 if(a==='chb'||a==='chats'){UI.chun=null;UI.chsq=false;UI.chsv=''}
 return _xch2(a,D2,b)};
var _ssc2=setSec;setSec=function(v){UI.chun=null;UI.chsq=false;return _ssc2.apply(this,arguments)};
/* Enter в поле чата только переносит строку, отправка кнопкой */
document.addEventListener('keydown',function(e){var t=e.target;if(e.key==='Enter'&&t&&t.classList&&t.classList.contains('dmq')){e.stopImmediatePropagation();if((e.metaKey||e.ctrlKey)&&!e.isComposing){e.preventDefault();var sb2=document.querySelector('[data-act="dmsend"][data-f="'+t.dataset.f+'"]');if(sb2)sb2.click()}}},true);
