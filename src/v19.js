/* v19: настройки пушей — что присылать, обновления: все/важные/выкл */
var PFK=['dm','cm','rx','fr','dl','nudge'];
function pfGet(){var o=PR.pf||{},r={upd:o.upd||'all',rm:!!o.rm,rmh:o.rmh||'19:00'};PFK.forEach(function(k){r[k]=o[k]!==false});return r}
function pfSrv(){var f=pfGet(),h=f.rmh.split(':'),d=new Date();d.setHours(+h[0],+h[1],0,0);var n=0;try{n=S.projects.filter(function(p){return!p.arch&&ppct(p)<100}).length}catch(e){}return Object.assign({},f,{rmt:d.getUTCHours()*60+d.getUTCMinutes(),rmn:n})}
var _pfSub=pushSub;pushSub=async function(){try{if(!PR.user||!sb||!ME||!('serviceWorker' in navigator)||!('PushManager' in window)||Notification.permission!=='granted')return;var reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(VAPID)}),j=sub.toJSON();await sb.from('push_subs').upsert({endpoint:j.endpoint,user_id:ME,sub:j,pf:pfSrv()},{onConflict:'endpoint'})}catch(e){}};
var _sh19=setHtml;setHtml=function(){var h=_sh19();if(!PR.nt)return h;var f=pfGet(),c='<div class="card"><h2 style="margin-bottom:8px">'+T('pf_t')+'</h2>';PFK.forEach(function(k){c+='<div class="setrow"><span style="flex:1">'+T('pf_'+k)+'</span>'+swx('pftog',f[k],'data-k="'+k+'"')+'</div>'});c+='<div class="setrow"><span style="flex:1">'+T('pf_upd')+'<div class="muted small">'+T('pf_ud')+'</div></span>'+ib('pfu','bell','',T('pf_u_'+f.upd),f.upd!=='all'?'on':'')+'</div><div class="setrow"><span style="flex:1">'+T('pf_rm')+'<div class="muted small">'+T('pf_rd')+'</div></span>'+swx('pftog',f.rm,'data-k="rm"')+'</div>'+(f.rm?'<div class="setrow"><span style="flex:1">'+T('pf_rt')+'</span><input class="fi" type="time" data-act="pfrt" value="'+f.rmh+'" style="width:auto;min-width:122px;font-size:15px;padding:6px 8px"></div>':'')+'</div>';var i=h.indexOf('<div class="muted small" style="text-align:center;padding:6px 0 18px');return i>-1?h.slice(0,i)+c+h.slice(i):h+c};
var _xv23=xAct;xAct=function(a,D2,b){
 if(a==='pftog'){PR.pf=Object.assign({},PR.pf);PR.pf[D2.k]=!pfGet()[D2.k];sp();render();pushSub();return 1}
 if(a==='pfu'){var f=pfGet();modal('<h2 style="margin:0 30px 10px 0">'+T('pf_upd')+'</h2><div class="pm sortm" style="position:static;box-shadow:none;background:none;padding:0;width:100%;display:block">'+['all','big','imp','off'].map(function(k){return'<button class="sorto'+(f.upd===k?' on':'')+'" data-act="pfus" data-v="'+k+'"><span>'+T('pf_u_'+k)+'<span class="muted small" style="display:block">'+T('pf_ux_'+k)+'</span></span></button>'}).join('')+'</div>');return 1}
 if(a==='pfrt'){return 1}
 if(a==='pfus'){PR.pf=Object.assign({},PR.pf);PR.pf.upd=D2.v;sp();closeM();render();pushSub();return 1}
 return _xv23(a,D2,b)};
(function(){var A={ru:{pf_t:'Какие пуши присылать',pf_dm:'Сообщения в чатах',pf_cm:'Комментарии',pf_rx:'Реакции',pf_fr:'Заявки в друзья',pf_dl:'Дедлайны и время задач',pf_nudge:'Подталкивания от друзей',pf_upd:'Пуши об обновлениях',pf_ud:'Плашка «Доступно обновление» в приложении показывается всегда',pf_u_all:'Все',pf_u_big:'Важные и крупные',pf_ux_big:'Крупные обновления с новинками и всё срочное',pf_u_imp:'Только важные',pf_u_off:'Выключены',pf_ux_all:'Каждое обновление',pf_rm:'Напоминание раз в день',pf_rt:'Время напоминания',pf_rd:'Заглянуть, если есть незавершённые проекты',pf_ux_imp:'Когда без обновления что-то не заработает',pf_ux_off:'Только плашка в приложении'},
en:{pf_t:'Which pushes to receive',pf_dm:'Chat messages',pf_cm:'Comments',pf_rx:'Reactions',pf_fr:'Friend requests',pf_dl:'Deadlines and task times',pf_nudge:'Nudges from friends',pf_upd:'Update pushes',pf_ud:'The in-app “Update available” banner always shows',pf_u_all:'All',pf_u_big:'Important and major',pf_ux_big:'Major releases with new features, plus anything urgent',pf_u_imp:'Important only',pf_u_off:'Off',pf_ux_all:'Every update',pf_rm:'Daily reminder',pf_rt:'Reminder time',pf_rd:'A nudge to check in if you have unfinished projects',pf_ux_imp:'When something won’t work without updating',pf_ux_off:'In-app banner only'},
uk:{pf_t:'Які пуші надсилати',pf_dm:'Повідомлення в чатах',pf_cm:'Коментарі',pf_rx:'Реакції',pf_fr:'Заявки в друзі',pf_dl:'Дедлайни та час завдань',pf_nudge:'Підштовхування від друзів',pf_upd:'Пуші про оновлення',pf_ud:'Плашка «Доступне оновлення» в застосунку показується завжди',pf_u_all:'Усі',pf_u_big:'Важливі та великі',pf_ux_big:'Великі оновлення з новинками та все термінове',pf_u_imp:'Лише важливі',pf_u_off:'Вимкнені',pf_ux_all:'Кожне оновлення',pf_rm:'Нагадування раз на день',pf_rt:'Час нагадування',pf_rd:'Зазирнути, якщо є незавершені проєкти',pf_ux_imp:'Коли без оновлення щось не працюватиме',pf_ux_off:'Лише плашка в застосунку'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();

/* время напоминания: change-событие поля time */
document.addEventListener('change',function(e){var t=e.target;if(t&&t.getAttribute&&t.getAttribute('data-act')==='pfrt'&&t.value){PR.pf=Object.assign({},PR.pf);PR.pf.rmh=t.value;sp();pushSub();toast(T('saved')||'OK')}});
/* скрытое остаётся в процентах: у публичной копии хранится реальный % */
var _pp19=ppct;ppct=function(p){return p&&p.rp!=null?p.rp:_pp19(p)};
var _sp19=spct;spct=function(s){return s&&s.rp!=null?s.rp:_sp19(s)};
/* меню «Скрыть»: после нажатия список не прыгает вверх */
var _shr19=shRefresh;shRefresh=function(){var l=document.querySelector('#modal .vtl'),t=l?l.scrollTop:0;_shr19.apply(this,arguments);var l2=document.querySelector('#modal .vtl');if(l2&&t)l2.scrollTop=t};

/* ===== палитры: чай (бывшая мята), мята (бирюзовая), роза (красная), вишня ===== */
PAL.tea=PAL.mint;
PAL.mint={l:{bg:'#d3f1ee',cd:'#ecfaf8',tx:'#12383a',mu:'#4e8c8c',tr:'#bfe6e2'},d:{bg:'#0a1a1b',cd:'#122628',tx:'#d6f2f0',mu:'#6fa5a6',tr:'#1b3436'}};
PAL.rose={l:{bg:'#f6dcdc',cd:'#fdf1f0',tx:'#3f1d1f',mu:'#a0585d',tr:'#eec3c4'},d:{bg:'#1f1012',cd:'#2c181a',tx:'#f6dedf',mu:'#b27d80',tr:'#402326'}};
PAL.cherry={l:{bg:'#ecd0d8',cd:'#f8e8ec',tx:'#3a1020',mu:'#8f4a5e',tr:'#e0b9c4'},d:{bg:'#190810',cd:'#260f1a',tx:'#f1d6df',mu:'#a8697c',tr:'#391627'}};
if(ACC.indexOf('#9b1b3a')<0)ACC.splice(8,0,'#9b1b3a');
if(!PR.v19){if(PR.pal==='mint')PR.pal='tea';PR.v19=1;sp();try{applyTheme()}catch(e){}}
/* ===== шрифты ===== */
FONTS.rubm='"Rubik Mono One","Unbounded",sans-serif';FONTS.russo='"Russo One","Montserrat",sans-serif';FONTS.osw='"Oswald","Roboto Condensed",sans-serif';FONTS.cour='"Courier New",Courier,monospace';
var FKEEP=['wide','bold','sans','geo','round','soft','narrow','disp','slab','serif','mono','cour'],FNM={sans:'Sans',narrow:'Narrow',geo:'Manrope',serif:'Serif',round:'Round',mono:'Mono',bold:'Montserrat',wide:'Unbounded',slab:'Slab',disp:'Playfair',soft:'Comfortaa',cour:'Courier New'};
function fwApply(){var r=document.documentElement;r.classList.toggle('fw1',PR.fw===1);r.classList.toggle('fw2',PR.fw===2)}fwApply();
function fontPick(){var w=PR.fw||0;return'<div class="ftg">'+FKEEP.map(function(k){return'<button class="ftl'+(PR.font===k?' on':'')+'" data-act="font" data-v="'+k+'" style="font-family:'+FONTS[k].replace(/"/g,"'")+'">'+FNM[k]+'</button>'}).join('')+'</div><div class="setrow" style="margin-top:6px"><span>'+T('fw_t')+'</span><button class="btn sm fwb" data-act="fwm">'+T('fw_'+w)+' '+I('cd',14)+'</button></div>'}
var _xv25=xAct;xAct=function(a,D2,b){if(a==='fwm'){modal('<h2 style="margin:0 30px 10px 0">'+T('fw_t')+'</h2><div class="pm sortm" style="position:static;box-shadow:none;background:none;padding:0;width:100%;display:block">'+[0,1,2].map(function(k){return'<button class="sorto'+((PR.fw||0)===k?' on':'')+'" data-act="fw" data-v="'+k+'"><span style="font-weight:'+[400,600,800][k]+'">'+T('fw_'+k)+'</span></button>'}).join('')+'</div>');return 1}if(a==='fw'){PR.fw=+D2.v;sp();fwApply();closeM();render();return 1}return _xv25(a,D2,b)};
/* ===== настройки по группам ===== */
function sGroup(name,items){return items.length?'<div class="card sgrp"><h2 class="sgh">'+name+'</h2>'+items.join('')+'</div>':''}
var _sh20=setHtml;setHtml=function(){var h=_sh20(),t=document.createElement('div');t.innerHTML=h;var ch=[].slice.call(t.children),cards=ch.filter(function(e){return e.classList.contains('card')});if(cards.length<9||!cards[0].querySelector('[data-act="lang"]'))return h;
 var G={v:[],n:[],d:[],a:[]},rest=[],ci=0,fin=[],K=function(k){return(T(k)||'').slice(0,8)};
 var fb=[].slice.call(t.querySelectorAll('.setcol')).find(function(c){var m=c.querySelector('.muted');return m&&m.textContent.trim()===T('font')});if(fb){var sg=fb.querySelector('.seg');if(sg)sg.outerHTML=fontPick()}
 var tut=null;
 ch.forEach(function(e){if(e.classList.contains('pt'))return;var tx=e.textContent.trim();
  if(/^Progress v/.test(tx)||e.querySelector('[data-act="nftab"]')){fin.push(e);return}
  if(e.classList.contains('card')){var g;ci++;if(ci<=3)g='v';else if(ci<=6)g='d';else if(ci<=8)g='a';else if(ci===9)g='n';else if(tx.indexOf(K('nt_lead'))===0||tx.indexOf(K('dnd_s'))===0||tx.indexOf(K('pf_t'))===0)g='n';else if(tx.indexOf(K('sy_t'))===0)g='a';else if(tx.indexOf(K('dev_t'))===0)g='a';else{rest.push(e);return}
   if(ci===7){var bt=e.querySelector('button[data-act="sec"][data-v="me"]'),rw=e.querySelector('.setrow');if(bt&&rw){bt.remove();rw.setAttribute('data-act','sec');rw.setAttribute('data-v','me');rw.style.cursor='pointer'}}
   if(ci===8){var tb=e.querySelector('[data-act="tut"]');if(tb){tut=tb.parentNode.cloneNode(true);tb.parentNode.remove()}var ln=e.querySelector('a.tgb');if(ln)ln.insertAdjacentHTML('afterend','<div class="muted small" style="margin-top:10px;white-space:normal">'+T('fb_d')+'</div>')}
   e.classList.remove('card');e.classList.add('sub');G[g].push(e.outerHTML);return}
  if(tx.indexOf(K('tp_hint'))===0||e.classList.contains('muted')){var m='<div class="sub mt">'+e.outerHTML+'</div>';G.a.push(m);return}
  rest.push(e)});
 if(PR.dev)G.a.push('<div class="sub"><div class="setrow"><span style="flex:1">'+T('fr_t')+'<div class="muted small">'+T('fr_d')+'</div></span>'+ib('freset','refresh','',T('fr_t'))+'</div></div>');if(tut)G.a.push('<div class="sub">'+tut.innerHTML+'</div>');
 var hd=ch.filter(function(e){return e.classList.contains('pt')}).map(function(e){return e.outerHTML}).join('');
 return hd+sGroup(T('sg_v'),G.v)+sGroup(T('sg_n'),G.n)+sGroup(T('sg_d'),G.d)+sGroup(T('sg_a'),G.a)+rest.map(function(e){return e.outerHTML}).join('')+fin.map(function(e){return e.outerHTML}).join('')};
/* ===== «Сделанные»: подсказка при первом выполнении ===== */
var _th20=todayHtml;todayHtml=function(){var h=_th20();if(PR.tdh)return h;var i=h.indexOf('data-act="tddn">');if(i<0)return h;h=h.slice(0,i)+'data-act="tddn" class="tdhl">'+h.slice(i+16);var j=h.indexOf('</div>',i);return h.slice(0,j+6)+'<div class="tdhn">'+T('td_hn')+'</div>'+h.slice(j+6)};
var _xv24=xAct;xAct=function(a,D2,b){if(a==='tddn'&&!PR.tdh){PR.tdh=1;sp()}return _xv24(a,D2,b)};
/* ===== свайп от левого края = назад ===== */
(function(){var sx=0,sy=0,on=false,dx=0,mn=null,bk=function(){var q=[].slice.call(document.querySelectorAll('main .top button, main .top .icon, main .top [data-act]'));return q.find(function(b){return b.innerHTML.indexOf(P.back)>-1})};
 document.addEventListener('touchstart',function(e){var t=e.touches[0];on=e.touches.length===1&&t.clientX<28&&!document.querySelector('#modal .dlg')&&!!bk();sx=t.clientX;sy=t.clientY;dx=0;mn=document.querySelector('main')},{passive:true});
 document.addEventListener('touchmove',function(e){if(!on)return;var t=e.touches[0];dx=t.clientX-sx;var dy=Math.abs(t.clientY-sy);if(dy>Math.abs(dx)*1.2&&dx<30){on=false;if(mn){mn.style.transition='transform .2s,opacity .2s';mn.style.transform='';mn.style.opacity=''}return}if(dx>0&&mn){if(e.cancelable)e.preventDefault();mn.style.transition='none';mn.style.transform='translateX('+Math.min(dx,260)*.55+'px)';mn.style.opacity=String(Math.max(.4,1-dx/520))}},{passive:false});
 document.addEventListener('touchend',function(){if(!on)return;on=false;var m=mn;if(!m)return;if(dx>90){var b=bk();m.style.transition='';m.style.transform='';m.style.opacity='';if(b){b.click();setTimeout(function(){var n=document.querySelector('main');if(n){n.classList.remove('swin');void n.offsetWidth;n.classList.add('swin')}},0)}}else{m.style.transition='transform .2s,opacity .2s';m.style.transform='';m.style.opacity=''}dx=0});
 document.addEventListener('touchcancel',function(){on=false;if(mn){mn.style.transform='';mn.style.opacity=''}})})();
(function(){var A={ru:{sg_v:'Вид',sg_n:'Уведомления и пуши',sg_d:'Данные',sg_a:'Аккаунт и помощь',fr_t:'Сбросить как нового',fr_d:'Очищает данные на этом устройстве и открывает приложение заново',fr_q:'Очистить локальные данные и начать как новый пользователь?',fw_t:'Жирность шрифта',bg:'Свой фон',dnd_s:'Не беспокоить',nt_lead:'Напоминать о дедлайнах заранее',fw_0:'Обычный',fw_1:'Жирнее',fw_2:'Жирный',fb_d:'Нашёл баг, недочёт или есть идея? Напиши сюда же, в Telegram — это моя обратная связь.',td_hn:'Здесь лежат все сделанные задачи',pal_tea:'Чай',pal_cherry:'Вишня'},en:{sg_v:'Appearance',sg_n:'Notifications & pushes',sg_d:'Data',sg_a:'Account & help',fr_t:'Reset as new',fr_d:'Clears data on this device and reopens the app as new',fr_q:'Clear local data and start as a new user?',fw_t:'Font weight',bg:'Custom background',dnd_s:'Do not disturb',nt_lead:'Remind about deadlines in advance',fw_0:'Regular',fw_1:'Bolder',fw_2:'Bold',fb_d:'Found a bug or have an idea? Message me on Telegram — that is my feedback line.',td_hn:'All your completed tasks live here',pal_tea:'Tea',pal_cherry:'Cherry'},uk:{sg_v:'Вигляд',sg_n:'Сповіщення та пуші',sg_d:'Дані',sg_a:'Акаунт і допомога',fr_t:'Скинути як нового',fr_d:'Очищає дані на цьому пристрої й відкриває застосунок заново',fr_q:'Очистити локальні дані й почати як новий користувач?',fw_t:'Жирність шрифту',bg:'Власний фон',dnd_s:'Не турбувати',nt_lead:'Нагадувати про дедлайни заздалегідь',fw_0:'Звичайний',fw_1:'Жирніший',fw_2:'Жирний',fb_d:'Знайшов баг чи є ідея? Напиши сюди, в Telegram — це мій зворотний зв’язок.',td_hn:'Тут лежать усі виконані завдання',pal_tea:'Чай',pal_cherry:'Вишня'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();

/* ===== «Что нового»: версии, текущая раскрыта, остальные свёрнуты; внутри патчи ===== */
function chlItems(c){return c.i.map(function(x){return'<li style="margin:0 0 12px">'+chlFmt(x)+'</li>'}).join('')}
function chlDt(d){return new Date(d+'T12:00:00').toLocaleDateString(PR.lang,{day:'numeric',month:'long',year:'numeric'})}
function chlPL(p){return p.b===BLD&&REV>RBASE?REV-RBASE:0}
chlHtml=function(){var c=CHL[0],g={},ord=[];CHL.forEach(function(e){if(!g[e.v]){g[e.v]=[];ord.push(e.v)}g[e.v].push(e)});UI.chg=UI.chg||{};
 var h='<div style="margin:0 0 14px"><div style="display:flex;gap:8px;align-items:baseline"><b style="font-size:17px">v'+c.v+'</b><span class="muted small">'+(chlPL(c)?T('build')+' '+chlPL(c)+' · ':'')+chlDt(c.d)+'</span></div><ul style="margin:6px 0 0;padding-left:18px">'+chlItems(c)+'</ul></div><div class="muted small" style="margin:6px 0 8px">'+T('chl_old')+'</div>';
 return h+ord.map(function(k){var o=!!UI.chg[k],ps=g[k];
  return'<div class="sub" style="background:var(--tr);border-radius:16px;padding:12px 14px;margin:0 0 8px"><button data-act="chlg" data-v="'+k+'" style="display:flex;width:100%;align-items:center;justify-content:space-between;padding:0"><b>v'+k+'</b><span class="muted small" style="display:inline-flex;align-items:center;gap:6px">'+chlDt(ps[0].d)+' '+I(o?'cu':'cd',14)+'</span></button>'+(o?ps.map(function(p){return'<div style="margin-top:10px"><div class="muted small">'+(chlPL(p)?T('build')+' '+chlPL(p)+' · ':'')+chlDt(p.d)+'</div><ul style="margin:4px 0 0;padding-left:18px">'+chlItems(p)+'</ul></div>'}).join(''):'')+'</div>'}).join('')};
var _xv26=xAct;xAct=function(a,D2,b){if(a==='chlg'){UI.chg=UI.chg||{};UI.chg[D2.v]=!UI.chg[D2.v];var sc=document.querySelector('#modal div[style*="max-height:56vh"]'),st=sc?sc.scrollTop:0;if(typeof nfOpen==='function')nfOpen('u');else render();var s2=document.querySelector('#modal div[style*="max-height:56vh"]');if(s2)s2.scrollTop=st;return 1}return _xv26(a,D2,b)};
(function(){var A={ru:{chl_old:'Прошлые версии',build:'патч'},en:{chl_old:'Earlier versions',build:'patch'},uk:{chl_old:'Попередні версії',build:'патч'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();

/* ===== «Сегодня»: добавление из нижних списков не сдвигает страницу ===== */
var _xv27=xAct;xAct=function(a,D2,b){var sels='[data-act="earl"],[data-act="lateropen"],[data-act="tddn"]',ref=null,top0=0;
 try{if(sec==='today'&&b&&b.getBoundingClientRect){var bt=b.getBoundingClientRect().top;ref=[].slice.call(document.querySelectorAll(sels)).filter(function(e){return e!==b&&e.getBoundingClientRect().top<bt}).pop();if(ref){top0=ref.getBoundingClientRect().top;ref=ref.getAttribute('data-act')}}}catch(e){ref=null}
 var r=_xv27(a,D2,b);
 if(ref){var fix=function(){var e=document.querySelector('[data-act="'+ref+'"]');if(!e)return;var d=e.getBoundingClientRect().top-top0;if(Math.abs(d)>2)window.scrollBy(0,d)};fix();requestAnimationFrame(fix);setTimeout(fix,120)}
 return r};

/* ===== клик по «Progress» ведёт в «Сегодня» ===== */
document.addEventListener('click',function(e){var t=e.target;if(t&&t.closest&&t.closest('.brand')){try{setSec('today');render()}catch(x){}}});
/* ===== связь: сообщения и досинхронизация ===== */
window.addEventListener('offline',function(){try{toast(T('off_n'))}catch(e){}});
window.addEventListener('online',function(){try{toast(T('on_n'));if(typeof syPush==='function')syPush();if(typeof pushQueue==='function'&&PR.nt)pushQueue()}catch(e){}});
(function(){var A={ru:{off_n:'Нет сети. Всё сохраняется на устройстве и отправится позже',on_n:'Сеть вернулась, синхронизирую'},en:{off_n:'No connection. Changes are saved on this device and will sync later',on_n:'Back online, syncing'},uk:{off_n:'Немає мережі. Усе зберігається на пристрої й відправиться пізніше',on_n:'Мережа повернулась, синхронізую'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();

/* ===== тихое обновление: та же сборка, но новая ревизия -> плашка «Обновить» ===== */
updCheck=function(){if(location.protocol==='file:'||!navigator.onLine)return;try{fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(d&&(d.b>BLD||(d.b===BLD&&(d.r||0)>(typeof REV==='number'?REV:0))))updShow(d)}).catch(function(){})}catch(e){}};
var UPA=null;var _us19=updShow;updShow=function(d){UPA=d;window.UPA=d;var k=d.b+'.'+(d.r||0);if(UPN===k)return;_us19(d);UPN=k;try{var f=UPB.firstElementChild;if(f&&f.tagName==='SPAN'){f.style.cssText='min-width:0;display:flex;flex-direction:column;line-height:1.25;white-space:normal;overflow:visible';f.innerHTML='<span>'+esc(T('upd_new'))+'</span>'+(d.pt?(isBeta()?'<span class="muted" style="font-size:12px">'+T('build')+' '+Math.max(1,(d.r||0)-(d.rb||0))+'</span>':''):'<span class="muted" style="font-size:12px">v'+esc(d.v||'')+'</span>')}}catch(e){}};

/* ===== правка задачи в «Сегодня»: кнопка времени в одну строку с иконками ===== */
var _ti19=titem;titem=function(it,dk,earl){var H=_ti19(it,dk,earl);if(!UI.tedit)return H;
 var m=UI.tmo===it.id?null:/<div class="acts tmr"[^>]*>([\s\S]*?)<\/div>/.exec(H),ts=/<div class="acts"[^>]*>(<button class="icon[^"]*" data-act="tsub"[^>]*>[\s\S]*?<\/button>)<\/div>/.exec(H);
 var i=H.indexOf('<div class="tr1 edr"');if(i<0)return H;var j=H.indexOf('>',i)+1;
 if(m)H=H.replace(m[0],'');ts=null;
 var ins=(m?'<span style="margin-right:auto;display:inline-flex;align-items:center;gap:8px">'+m[1]+'</span>':'<span style="margin-right:auto"></span>')+(ts?ts[1]:'');
 i=H.indexOf('<div class="tr1 edr"');j=H.indexOf('>',i)+1;return H.slice(0,j)+ins+H.slice(j)};
/* ===== стартовая плашка: режим разработчика маленьким текстом ===== */
var _ih19=introHtml;introHtml=function(){var h=_ih19(),k=h.lastIndexOf('</div></div>');if(k<0)return h;var o=UI.dvx;return h.slice(0,k)+'</div><div style="text-align:center;margin-top:10px"><button data-act="devx" class="muted small" style="padding:4px 8px;opacity:.7">'+T('dev_t')+' '+I(o?'cu':'cd',12)+'</button>'+(o?'<div class="row" style="justify-content:center;gap:8px;margin-top:6px"><input id="dvp" type="password" inputmode="numeric" class="fi" style="width:150px" placeholder="'+T('dev_pw')+'" autocomplete="off">'+ib('devok','check','',T('ok'))+'</div>':'')+'</div></div>'};
var _xv28=xAct;xAct=function(a,D2,b){if(a==='devx'){UI.dvx=!UI.dvx;modal(introHtml());if(UI.dvx)setTimeout(function(){var e=$('dvp');if(e)e.focus()},50);return 1}if(a==='freset'){if(confirm(T('fr_q'))){try{localStorage.clear()}catch(e){}try{caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x)}))})}catch(e){}try{navigator.serviceWorker.getRegistrations().then(function(r){r.forEach(function(x){x.unregister()})})}catch(e){}try{if(sb)sb.auth.signOut()}catch(e){}setTimeout(function(){location.reload()},400)}return 1}return _xv28(a,D2,b)};

/* ===== чат: сообщения появляются сразу, даже когда набираешь текст ===== */
function dmPatch(){try{var f=UI.dm;if(!f)return;var l=document.querySelector('.dml');if(!l)return;var t=document.createElement('div');t.innerHTML=dmBox(f);var n=t.querySelector('.dml');if(!n||l.innerHTML===n.innerHTML)return;var atB=l.scrollHeight-l.scrollTop-l.clientHeight<70;l.innerHTML=n.innerHTML;if(atB)l.scrollTop=l.scrollHeight;try{dmBtnUpd()}catch(e){}}catch(e){}}
setInterval(function(){if(UI.dm&&ME&&!document.hidden&&typeof loadComments==='function')loadComments()},3000);
['focus','pageshow','online'].forEach(function(n){window.addEventListener(n,function(){if(UI.dm&&typeof loadComments==='function')loadComments()})});

/* ===== после загрузки всех модулей один раз перерисовать (иконки и обёртки уже готовы) ===== */
function dnHead(n){return'<div class="grp"><button style="padding:0;color:inherit;display:inline-flex;align-items:center;gap:8px" data-act="tddn">'+I(UI.dnc?'cd':'cu',16)+' '+T('td_done')+' · '+n+'</button></div>'}
function zcList(it,dk){function c(x){return'<div class="card zc" data-dg="d" data-di="'+x.id+'" style="padding:6px 10px;margin:0 0 12px;break-inside:avoid">'+titem(x,dk)+'</div>'}var o=it.filter(function(x){return!tdn(x)}),d=it.filter(tdn);return o.map(c).join('')+(d.length?dnHead(d.length)+(UI.dnc?'':d.map(c).join('')):'')}
(function(){var A={ru:{pv_try:'Попробовать Progress'},en:{pv_try:'Try Progress'},uk:{pv_try:'Спробувати Progress'}};for(var l in A)Object.assign(D[l],A[l])})();
/* share dialogs: standard icon buttons instead of switches */
function shOpts(bg,gl,kb,kg){return'<span class="pill" style="margin-left:auto">'+ib(kb,'theme','',T('sh_bg'),bg?'on':'')+ib(kg,'grid','',T('sh_gl'),gl?'on':'')+'</span>'}
var _tsh21=tdShareHtml;tdShareHtml=function(){var tab=UI.tdtab||'f';if(tab==='f')return _tsh21();
 var h='<h2>'+T('td_share')+'</h2><div class="seg" style="margin-bottom:12px"><button data-act="tdtab" data-v="f">'+T('share_f')+'</button><button data-act="tdtab" data-v="i" class="on">'+T('share_img')+'</button></div>';
 return h+'<div style="display:flex;gap:8px 12px;align-items:center;flex-wrap:wrap"><span class="pill">'+ib('tdiv','bar','data-v="bar"',T('view_bar'),UI.tdiv!=='pie'?'on':'')+ib('tdiv','pie','data-v="pie"',T('view_pie'),UI.tdiv==='pie'?'on':'')+'<span class="sep"></span>'+ib('tdisg','col','',T('by_st'),UI.tdisg!==false?'on':'')+ib('tdist','seg','',T('with_st'),UI.tdist!==false?'on':'')+'</span>'+shOpts(UI.tdbg,UI.tdgl,'tdbg','tdgl')+'</div>'+'<img id="shimg" alt=""><div class="row"><button class="btn" data-act="tddl">'+I('dl',18)+' '+T('dl_img')+'</button><button class="btn pri" data-act="tdsend">'+I('share',18)+' '+T('send_img')+'</button></div>'};
var _xv29=xAct;xAct=function(a,D2,b){if(a==='tdiv'&&D2.v){UI.tdiv=D2.v;modal(tdShareHtml());drawTd();return 1}return _xv29(a,D2,b)};
/* my card = friend's card, shared view toggles, one top bar in Together mode */
function mcls(){var o=fsx();return(o.st?'':' nost')+(o.tk?'':' notk')}
function duoMine(){var dk=dayKey(),its=S.today.filter(function(x){return x.day===dk}),pc=todayPct(),o2=fsx(),n=streakN(),
 dt=new Date(Date.now()-6*36e5).toLocaleDateString(PR.lang,{day:'numeric',month:'short'}),dg='';
 if(its.length){var fp={id:'tdm',seg:1,stages:its.map(function(x,i){return{id:'m'+i,name:x.name,m:'slider',v:tpr(x),tasks:[],ww:WV[x.w||2]||2}})};dg=o2.v==='pie'?'<div class="pieleg">'+pieEl(fp,'',0)+'</div>':barP(fp)}else dg=bar('zt',pc);
 return'<div class="card tdf mc"><div class="pgh"><span style="display:flex;align-items:center;gap:10px;min-width:0">'+meAv(1)+'<b style="min-width:0;overflow-wrap:anywhere">'+esc(myName())+'</b></span><span class="bigpct" style="font-size:34px;margin-left:auto">'+pc+'%</span></div><div class="tdsub"><span class="muted small">'+I('today',14)+' '+T('today')+' · '+dt+(n>=2?' · 🔥 '+n+' '+T('streak_d'):'')+'</span><span class="sp"></span></div>'+dg+'</div>'}
var _tc21=todayCard;todayCard=function(a,b,c){return UI.dmini?'':_tc21(a,b,c)};
var _td21=todayHtml;todayHtml=function(){
 if(!UI.duo)return _td21();
 UI.dmini=1;var h;try{h=_td21()}finally{UI.dmini=0}
 var m=h.match(/<div class="top stk">[\s\S]*?<\/div>/),fb=fsBar(),i=h.indexOf(fb),mk='<div class="duoc mine">';
 if(!m||i<0||h.indexOf(mk)<0)return h;
 h=h.replace(m[0],'').replace(/<div style="margin:2px 0 10px"><h2 class="pt"[\s\S]*?<\/h2><div class="muted small">[\s\S]*?<\/div><\/div>/,'');
 i=h.indexOf(fb);
 h=h.slice(0,i)+'<div class="duotop"><span></span>'+fb+m[0]+'</div>'+h.slice(i+fb.length);
 return h.replace(mk,'<div class="duoc mine">'+duoMine())};
/* friend's Today items look like mine (read-only) */
var _tsn19=tdSnap;tdSnap=function(){var r=_tsn19(),l=tdItems();r.items.forEach(function(q,i){var x=l[i];if(!x)return;var o=srcOf(x);q.g=x.grp||'';q.s=o?o.p.name:'';q.dl=tdl(x)||'';q.w=x.w||2});return r};
function ftdRng(p){return'<div class="rw"><input type="range" min="0" max="100" step="5" value="'+p+'" style="--p:'+p+'%" disabled tabindex="-1"><div class="rt10"></div></div>'}
function ftdItems(u,its,day,o2){
 var arr=its.map(function(x,i){return{x:x,i:i}}),open=arr.filter(function(q){return q.x.p<100}),done=arr.filter(function(q){return q.x.p>=100}),h='',rx=typeof rxBar==='function';
 function one(q){var x=q.x,ix=q.i,xk=x.i||('n'+ix),dn=x.p>=100,tk=o2.tk?(x.t||[]):[],hasT=(x.t||[]).length>0,mode=x.m==='c'?'check':(hasT?'agg':'slider');
  var H='<div class="ti ftdi'+(dn?' done':'')+'"><div class="tr1">';
  if(mode==='check')H+='<input type="checkbox" disabled tabindex="-1"'+(dn?' checked':'')+'>';
  H+='<div style="flex:1;min-width:0"><div class="tn">'+esc(x.n)+'</div>'+(x.s?'<div class="sub">'+esc(x.s)+'</div>':'')+'</div>'+wtMark(x)+(x.dl?chip(x.dl,dn,'',false):'');
  if(mode!=='check')H+='<span class="pct">'+x.p+'%</span>';
  H+='</div>';
  if(mode==='slider')H+=ftdRng(x.p);else if(mode==='agg')H+=bar('fti'+u.id+ix,x.p);
  tk.forEach(function(t,j){var sl=t.m==='s',d2=t.p>=100;H+='<div class="sk"><div class="skr">'+(sl?'':'<input type="checkbox" disabled tabindex="-1"'+(d2?' checked':'')+'>')+'<span class="tn'+(d2?' dn':'')+'">'+esc(t.n)+'</span>'+(sl?'<span class="pct">'+t.p+'%</span>':'')+'</div>'+(sl?ftdRng(t.p):'')+(rx?rxBar(u.id,'ti',day,xk+'|'+j):'')+'</div>'});
  H+=(rx?rxBar(u.id,'ti',day,xk):'')+'</div>';
  return UI.zen?'<div class="card zc" style="padding:6px 10px;margin:0 0 12px;break-inside:avoid">'+H+'</div>':H}
 var cur=null;
 GR.forEach(function(g){var l=open.filter(function(q){return(q.x.g||'')===g[0]});if(!l.length)return;if(g[0])h+='<div class="grp">'+I(g[1],16)+' '+T(g[2])+'</div>';else if(open.length>l.length)h+='<div class="grp">'+I('any',16)+' '+T('g_any')+'</div>';h+=l.map(one).join('')});
 open.filter(function(q){return GR.every(function(g){return(q.x.g||'')!==g[0]})}).forEach(function(q){h+=one(q)});
 if(done.length)h+=dnHead(done.length)+(UI.dnc?'':done.map(one).join(''));
 return h}
setTimeout(function(){try{render();if(UI.intro&&document.querySelector('#modal .tut'))modal(introHtml())}catch(e){}},0);
