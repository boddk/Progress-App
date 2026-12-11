/* v21 (бета): меню плюса, расстановка плавающих плашек, композер со временем и датой, подсказки при долгом нажатии, чат: клавиатура и меню картинки */
(function(){var A={
ru:{fab_menu:'Меню',fab_close:'Закрыть меню',cm_opt:'Время, день, срок',cm_t:'Время',cm_d:'День',cm_l:'Срок',lb_share:'Поделиться или сохранить'},
en:{fab_menu:'Menu',fab_close:'Close menu',cm_opt:'Time, day, deadline',cm_t:'Time',cm_d:'Day',cm_l:'Deadline',lb_share:'Share or save'},
uk:{fab_menu:'Меню',fab_close:'Закрити меню',cm_opt:'Час, день, термін',cm_t:'Час',cm_d:'День',cm_l:'Термін',lb_share:'Поділитися або зберегти'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
/* --- подписи на кнопках меню плюса --- */
function fabTt(){try{document.querySelectorAll('.fabs .fab[data-fabm]').forEach(function(b){var t=T(UI.fabo?'fab_close':'fab_menu');b.title=t;b.setAttribute('aria-label',t);if(b.hasAttribute('data-tt'))b.setAttribute('data-tt',t)})}catch(e){}}
var _ff21=fabFix;fabFix=function(){_ff21.apply(this,arguments);fabTt()};
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.fab[data-fabm]'))setTimeout(fabTt,0)},false);
/* --- плашки внизу не налезают друг на друга, плюс не закрывает их --- */
var STK=['#fci','#fcp','#fcl','#ubar','#vqc','#toast'];
function stkVis(e){var cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<.05)return null;var r=e.getBoundingClientRect();return r.width<2||r.height<2?null:r}
function stkRun(){if(document.hidden)return;try{
 var placed=[],cmpE=document.querySelector('.cmp.tdc'),hit=function(r){return placed.find(function(p){return r.left<p.right-1&&r.right>p.left+1&&r.top<p.bottom-1&&r.bottom>p.top+1})};
 if(cmpE){var cr0=stkVis(cmpE);if(cr0)placed.push(cr0)}
 STK.forEach(function(s){var e=document.querySelector(s);if(!e)return;e.style.removeProperty('margin-bottom');var r=stkVis(e);if(!r)return;var m=0;
  for(var k=0;k<6;k++){var h=hit(r);if(!h)break;m+=r.bottom-(h.top-8);e.style.setProperty('margin-bottom',m+'px','important');r=e.getBoundingClientRect()}
  placed.push(r)});
 var f=document.querySelector('.fabs');if(f){f.style.removeProperty('margin-bottom');var bk=document.querySelector('#bkc'),obs=placed.slice();if(bk){var br=stkVis(bk);if(br)obs.push(br)}
  var fr=f.getBoundingClientRect(),m2=0;if(fr.width>1){for(var j=0;j<8;j++){var h2=obs.find(function(p){return fr.left<p.right&&fr.right>p.left&&fr.top<p.bottom&&fr.bottom>p.top});if(!h2)break;m2+=fr.bottom-(h2.top-10);f.style.setProperty('margin-bottom',m2+'px','important');fr=f.getBoundingClientRect()}}}
}catch(e){}}
setInterval(stkRun,220);window.addEventListener('resize',stkRun);
/* --- композер: точное время, день, срок --- */
var _cx21=composer;composer=function(){var h=_cx21.apply(this,arguments);try{
 var any=UI.cat||UI.cdy||UI.cdl,tg='<span class="seg auto"><button data-act="cmx" title="'+esc(T('cm_opt'))+'" aria-label="'+esc(T('cm_opt'))+'"'+(UI.cmx||any?' class="on"':'')+'>'+I('clock',18)+'</button></span>',
 row=UI.cmx?'<div class="cmprow cmxr"><label class="cmf"><span>'+T('cm_t')+'</span><input type="time" data-cin="cat" value="'+esc(UI.cat||'')+'"></label><label class="cmf"><span>'+T('cm_d')+'</span><input type="date" data-cin="cdy" min="'+dayKey()+'" value="'+esc(UI.cdy||'')+'"></label><label class="cmf"><span>'+T('cm_l')+'</span><input type="date" data-cin="cdl" min="'+dayKey()+'" value="'+esc(UI.cdl||'')+'"></label></div>':'',
 i=h.indexOf('</div><div class="arow">');if(i>0)h=h.slice(0,i)+tg+'</div>'+row+h.slice(i+6)}catch(e){}return h};
document.addEventListener('input',function(e){var t=e.target;if(t&&t.dataset&&t.dataset.cin)UI[t.dataset.cin]=t.value},true);
document.addEventListener('change',function(e){var t=e.target;if(t&&t.dataset&&t.dataset.cin)UI[t.dataset.cin]=t.value},true);
var _dt21=doToday,CX21=null;doToday=function(){var n0=S.today.length;CX21={at:UI.cat||'',day:UI.cdy||'',dl:UI.cdl||''};var r=_dt21.apply(this,arguments);CX21=null;if(S.today.length>n0){UI.cat=UI.cdy=UI.cdl='';UI.cmx=false}return r};
var _ni21=newItem;newItem=function(it){var c=CX21;if(c&&it){if(/^([01]\d|2[0-3]):[0-5]\d$/.test(c.at)){it.at=c.at;if(typeof vcPart==='function')it.grp=vcPart({},c.at)}
 if(/^\d{4}-\d{2}-\d{2}$/.test(c.day)&&c.day>dayKey()){it.day=c.day;if(!it.at)it.pl=1}
 if(/^\d{4}-\d{2}-\d{2}$/.test(c.dl))it.dl=c.dl}return _ni21.apply(this,arguments)};
var _xc21=xAct;xAct=function(a,D2,b){if(a==='cmx'){UI.cmx=!UI.cmx;render();setTimeout(function(){var x=document.querySelector('.cmp .ain');if(x)x.focus({preventScroll:true})},30);return 1}return _xc21.apply(this,arguments)};
/* --- чат: клавиатура остаётся после отправки, сворачивается свайпом по переписке --- */
document.addEventListener('mousedown',function(e){if(e.target.closest&&e.target.closest('[data-act=dmsend]')){var a=document.activeElement;if(a&&a.classList&&a.classList.contains('dmq'))e.preventDefault()}},true);
var _xs21=xAct;xAct=function(a,D2,b){var had=document.activeElement&&document.activeElement.classList&&document.activeElement.classList.contains('dmq');var r=_xs21.apply(this,arguments);
 if(a==='dmsend'&&had){var q=document.querySelector('.dmq');if(q&&document.activeElement!==q){try{q.focus({preventScroll:true})}catch(e){q.focus()}}}return r};
(function(){var y0=null;document.addEventListener('touchstart',function(e){var l=e.target.closest&&e.target.closest('.dml');y0=l&&e.touches.length===1?e.touches[0].clientY:null},{passive:true,capture:true});
 document.addEventListener('touchmove',function(e){if(y0==null)return;if(Math.abs(e.touches[0].clientY-y0)>14){y0=null;var a=document.activeElement;if(a&&a.classList&&a.classList.contains('dmq'))a.blur()}},{passive:true,capture:true})})();
/* --- чат: меню картинки как у системы, поделиться --- */
var _lb21=chLightbox;chLightbox=function(src){_lb21.apply(this,arguments);var o=document.getElementById('chlb');if(!o)return;
 var url=chImgUrl(src),b=document.createElement('button');b.className='icon chsh2';b.title=T('lb_share');b.setAttribute('aria-label',T('lb_share'));b.innerHTML=I('share',22);
 b.addEventListener('click',async function(ev){ev.stopPropagation();try{var r=await fetch(url),bl=await r.blob(),f=new File([bl],'photo.jpg',{type:bl.type||'image/jpeg'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}
  var a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='photo.jpg';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500)}catch(e){}});
 o.appendChild(b)};
/* --- долгое нажатие на кнопку показывает подсказку (как наведение мышью) --- */
(function(){var tm=null,tx=0,ty=0,el=null,swallow=0,tip=null;
 function txt(e){return e.getAttribute('data-tt')||e.getAttribute('title')||e.getAttribute('aria-label')||''}
 function hide(){if(tip){tip.remove();tip=null}}
 function show(e){var t=txt(e);if(!t)return;hide();tip=document.createElement('div');tip.id='lpt';tip.textContent=t;document.body.appendChild(tip);var r=e.getBoundingClientRect(),w=tip.offsetWidth,x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2)),y=r.top-tip.offsetHeight-10;if(y<8)y=r.bottom+10;tip.style.left=x+'px';tip.style.top=y+'px';setTimeout(hide,1800)}
 document.addEventListener('touchstart',function(e){hide();var t=e.target.closest&&e.target.closest('button,[data-act],.icon');if(!t||t.closest('#chlb,textarea,input')||!txt(t)||e.touches.length!==1){el=null;return}el=t;tx=e.touches[0].clientX;ty=e.touches[0].clientY;clearTimeout(tm);tm=setTimeout(function(){if(el){swallow=Date.now()+900;show(el)}},480)},{passive:true,capture:true});
 document.addEventListener('touchmove',function(e){if(!el)return;if(Math.abs(e.touches[0].clientX-tx)>8||Math.abs(e.touches[0].clientY-ty)>8){clearTimeout(tm);el=null}},{passive:true,capture:true});
 ['touchend','touchcancel'].forEach(function(n){document.addEventListener(n,function(){clearTimeout(tm);el=null},{passive:true,capture:true})});
 document.addEventListener('click',function(e){if(Date.now()<swallow){e.stopPropagation();e.preventDefault();swallow=0}},true)})();
/* --- вес подзадач (Дела): взвешенный процент, кнопка веса в режиме правки, значок у нестандартного веса --- */
var _tpr21=tpr;tpr=function(it){var o=srcOf(it);if(o||!(it.tasks&&it.tasks.length))return _tpr21.apply(this,arguments);var sw=0,s=0;it.tasks.forEach(function(t){var w=tww(t);sw+=w;s+=w*tp(t)});return Math.round(s/sw)};
function skWt(){try{document.querySelectorAll('.sk .skr').forEach(function(r){var m=r.querySelector('[data-act=tskm]'),c=r.querySelector('[data-act=tsk]');var ref=m||c;if(!ref||!ref.dataset||!ref.dataset.id||r.querySelector('.tskw,.wtm'))return;
  var it=S.today.find(function(x){return x.id===ref.dataset.id}),t=it&&it.tasks&&it.tasks[+ref.dataset.i];if(!t)return;var w=t.w||2;
  if(m){var b=document.createElement('button');b.className='icon tskw';b.setAttribute('data-act','tskw');b.setAttribute('data-id',ref.dataset.id);b.setAttribute('data-i',ref.dataset.i);b.title=T('wt_'+w);b.setAttribute('aria-label',T('wt_'+w));b.innerHTML=I('wt'+w,18);r.insertBefore(b,m)}
  else if(w!==2){var s=document.createElement('span');s.className='wtm';s.title=T('wt_'+w);s.innerHTML=I('wt'+w,16);r.appendChild(s)}})}catch(e){}}
var _rw21=render;render=function(){var r=_rw21.apply(this,arguments);skWt();return r};
var _xw21=xAct;xAct=function(a,D2,b){if(a==='tskw'){var e=b&&b.closest?b.closest('[data-act=tskw]'):null,it=e&&S.today.find(function(x){return x.id===e.dataset.id}),t=it&&it.tasks[+e.dataset.i];if(t)wtPop(e,[1,2,3].map(function(n){return{n:n,on:(t.w||2)===n,go:function(){mut(function(){t.w=n},'h_edit',[T('wt_t')])}}}));return 1}
 if(a==='wtmenu'){var e2=b&&b.closest?b.closest('[data-act=wtmenu]'):null;if(e2&&e2._o)wtPop(e2,typeof e2._o==='function'?e2._o():e2._o);return 1}return _xw21.apply(this,arguments)};

/* --- вес: одна кнопка с выпадающим меню, полоски горизонтальные --- */
function wtPopX(){var o=document.getElementById('wtpop');if(o)o.remove()}
function wtPop(btn,opts){wtPopX();var o=document.createElement('div');o.id='wtpop';o.innerHTML=opts.map(function(x,i){return'<button class="wtpi'+(x.on?' on':'')+'" data-i="'+i+'">'+(x.h||I('wt'+x.n,20))+'<span>'+esc(x.l||T('wt_'+x.n))+'</span></button>'}).join('');document.body.appendChild(o);
 var r=btn.getBoundingClientRect(),w=o.offsetWidth,h=o.offsetHeight,x=Math.max(8,Math.min(innerWidth-w-8,r.right-w)),y=r.bottom+6;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-6);o.style.left=x+'px';o.style.top=y+'px';
 o.addEventListener('click',function(e){var b=e.target.closest('.wtpi');if(!b)return;e.stopPropagation();var f=opts[+b.dataset.i];wtPopX();if(f&&f.go)f.go()})}
document.addEventListener('click',function(e){if(!e.target.closest||e.target.closest('#wtpop'))return;if(document.getElementById('wtpop'))wtPopX()},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')wtPopX()});
var GRPA=/^(tdw|sw|tw|tdgrp|tg|tnm|idrm)$/;
function wtMenus(){try{document.querySelectorAll('.acts,.ea,.seg').forEach(function(c){if(c.dataset.wtp)return;var bs=[].filter.call(c.children,function(x){return x.tagName==='BUTTON'&&GRPA.test(x.dataset.act||'')});if(bs.length<2||bs.length!==c.querySelectorAll(':scope>button').length)return;
  var act=bs[0].dataset.act;if(bs.some(function(x){return x.dataset.act!==act}))return;c.dataset.wtp='1';
  var cur=function(){return bs.find(function(x){return x.classList.contains('on')})||bs[Math.min(1,bs.length-1)]};
  var lab=function(x){var s=x.querySelector('svg');return s?s.outerHTML:esc(x.textContent.trim())};
  var t=document.createElement('button');t.className='icon wtb';t.setAttribute('data-act','wtmenu');
  var sync=function(x){t.title=x.title||x.getAttribute('aria-label')||'';t.setAttribute('aria-label',t.title);t.innerHTML=lab(x)+'<svg class="i wtcv" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg>'};sync(cur());
  t._o=function(){var c0=cur();return bs.map(function(x){var s=x.querySelector('svg');return{h:lab(x),l:x.title||x.getAttribute('aria-label')||x.textContent.trim(),on:x===c0,go:function(){x.click();sync(x);bs.forEach(function(y){y.classList.toggle('on',y===x)})}}})};
  bs.forEach(function(x){x.classList.add('wtx')});c.appendChild(t)})}catch(e){}}
var _rm21=render;render=function(){var r=_rm21.apply(this,arguments);wtMenus();return r};
/* --- классический вид: сплошной лист вместо карточек --- */
(function(){var A={ru:{look_cl:'Классический вид (сплошной, без карточек)'},en:{look_cl:'Classic look (solid page, no cards)'},uk:{look_cl:'Класичний вигляд (суцільний, без карток)'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
function swb(act,on){return'<button class="sw'+(on?' on':'')+'" data-act="'+act+'"></button>'}
function lookApply(){document.body.classList.toggle('classic',PR.look==='classic')}
var _rl21=render;render=function(){var r=_rl21.apply(this,arguments);lookApply();try{var g=document.querySelector('[data-act=gcard]');var row=g&&g.closest('.setrow');if(row&&!document.querySelector('[data-act=lookc]'))row.insertAdjacentHTML('afterend','<div class="setrow"><span>'+T('look_cl')+'</span>'+swb('lookc',PR.look==='classic')+'</div>')}catch(e){}return r};
var _xl21=xAct;xAct=function(a,D2,b){if(a==='lookc'){PR.look=PR.look==='classic'?'':'classic';sp();render();return 1}return _xl21.apply(this,arguments)};
/* --- перетащить задачу на другую задачу: она станет её подпунктом --- */
(function(){var A={ru:{dg_in:'Теперь подпункт в «{0}»',dg_nop:'Задачи из проектов так не переносятся'},en:{dg_in:'Now a subtask of “{0}”',dg_nop:'Tasks from projects cannot be moved this way'},uk:{dg_in:'Тепер підпункт у «{0}»',dg_nop:'Завдання з проєктів так не переносяться'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
function dgClearIn(){document.querySelectorAll('.dgin').forEach(function(x){x.classList.remove('dgin')})}
var _dgm21=dgMv;dgMv=function(e){_dgm21.apply(this,arguments);try{if(!DG||DG.g!=='d'||DG.it.classList.contains('zc')){dgClearIn();if(DG)DG.into=null;return}
 var tgt=null;[].forEach.call(document.querySelectorAll('[data-dg=d]:not(.dragging):not(.zc)'),function(c){var r=c.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>r.top+r.height*.3&&e.clientY<r.bottom-r.height*.3)tgt=c});
 dgClearIn();DG.into=tgt;if(tgt){tgt.classList.add('dgin');DG.t=null;[].forEach.call(DG.par.children,function(c){c.classList.remove('dt','db')})}}catch(x){console.log("dgin",x)}};
function tdIntoTask(sid,did){var s=S.today.find(function(x){return x.id===sid}),d=S.today.find(function(x){return x.id===did});if(!s||!d||s===d)return;if(srcOf(s)||srcOf(d)){toast(T('dg_nop'));return}
 mut(function(){var mk=function(u,dn){return{id:uid(),name:u.name,m:u.m||'check',d:!!dn,v:u.v||0,w:u.w}},ns=[mk(s,s.done)].concat((s.tasks||[]).map(function(u){return mk(u,u.d)}));var i=S.today.indexOf(s);if(i>-1)S.today.splice(i,1);d.tasks=d.tasks||[];ns.forEach(function(x){d.tasks.push(x)})},'h_move');toast(T('dg_in',d.name))}
var _ed21=endDrag;endDrag=function(ok){var d=DG;if(d&&d.into&&ok){var did=d.into.dataset.di,sid=d.id;dgClearIn();_ed21.call(this,false);tdIntoTask(sid,did);return}dgClearIn();return _ed21.apply(this,arguments)};
/* --- подпункты: ручки всегда, перетаскивание внутри задачи и из неё наружу --- */
function skGrips(){try{document.querySelectorAll('.ti .sk:not([data-dg])').forEach(function(sk){var h=sk.querySelector('[data-i][data-id]');if(!h)return;var ti=sk.closest('.ti');if(!ti||!ti.dataset||ti.dataset.dg!=='d')return;sk.setAttribute('data-dg','k|'+h.dataset.id);sk.setAttribute('data-di',h.dataset.i);var r=sk.querySelector('.skr');if(r&&!r.querySelector('.grip')){var g=document.createElement('button');g.className='grip';g.innerHTML=I('grip',16);r.insertBefore(g,r.firstChild)}})}catch(x){}}
var _rn21=render;render=function(){_rn21.apply(this,arguments);skGrips()};
function skOut(sid,i,tid,after,into){var p=S.today.find(function(x){return x.id===sid}),t=tid&&S.today.find(function(x){return x.id===tid});if(!p||!t||srcOf(p)||srcOf(t))return;var u=(p.tasks||[])[+i];if(!u)return;
 mut(function(){p.tasks.splice(+i,1);if(into){t.tasks=t.tasks||[];t.tasks.push(u);return}var n={id:uid(),name:u.name,m:u.m||'check',done:!!u.d,v:u.v||0,w:u.w,grp:t.grp||'',day:p.day,tasks:[]};var k=S.today.indexOf(t);S.today.splice(k+(after?1:0),0,n)},'h_move')}
var _dgm22=dgMv;dgMv=function(e){_dgm22.apply(this,arguments);try{if(!DG||!/^k\|/.test(DG.g))return;dgClearIn();DG.out=null;DG.into=null;var r0=DG.par.getBoundingClientRect();if(e.clientY>=r0.top&&e.clientY<=r0.bottom)return;
 var cs=[].filter.call(document.querySelectorAll('[data-dg=d]'),function(c){return c!==DG.par&&!c.classList.contains('zc')});if(!cs.length)return;
 [].forEach.call(DG.par.children,function(c){c.classList.remove('dt','db')});var t=null,af=false;for(var i=0;i<cs.length;i++){var r=cs[i].getBoundingClientRect();if(r.top+r.height/2>e.clientY){t=cs[i];break}}if(!t){t=cs[cs.length-1];af=true}
 cs.forEach(function(c){var r=c.getBoundingClientRect();if(e.clientY>r.top+r.height*.3&&e.clientY<r.bottom-r.height*.3&&e.clientX>=r.left&&e.clientX<=r.right){DG.into=c;c.classList.add('dgin')}});
 if(DG.into){DG.t=null;return}DG.t=t;DG.after=af;DG.out=1}catch(x){console.log('skout',x)}};
var _ed22=endDrag;endDrag=function(ok){var d=DG;if(d&&/^k\|/.test(d.g)&&ok&&(d.out||d.into)){var tg=d.into||d.t,tid=tg&&tg.dataset.di,af=d.after,into=!!d.into,sid=d.g.split('|')[1],i=d.id;dgClearIn();_ed22.call(this,false);skOut(sid,i,tid,af,into);return}dgClearIn();return _ed22.apply(this,arguments)};
/* --- карточка «Разработчик» в настройках (только владелец) --- */
var DVD=null,DVT=0,DVL=0,DVS=null;
function dvMb(b){return b>=1048576?(b/1048576).toFixed(b>=1.05e7?0:1)+' '+T('dv_mb'):Math.max(1,Math.round(b/1024))+' '+T('dv_kb')}
function dvT(k,a,b){return T(k).replace('{0}',a).replace('{1}',b)}
function dvBar(p,c){p=Math.max(0,Math.min(100,p));return'<div style="height:6px;border-radius:3px;background:rgba(127,127,127,.22);overflow:hidden;margin:4px 0 8px"><div style="height:100%;width:'+p+'%;background:'+(c||'var(--ac)')+'"></div></div>'}
function dvRow(a,b){return'<div style="display:flex;justify-content:space-between;gap:10px;padding:2px 0"><span class="muted small">'+esc(a)+'</span><span style="text-align:right">'+esc(b)+'</span></div>'}
(function(){var A={
ru:{dv_t:'Разработчик',dv_mb:'МБ',dv_kb:'КБ',dv_oth:'прочее',dv_mem:'Память Supabase',dv_of:'из',dv_users:'Пользователей',dv_voice:'Голос, лимит на сегодня',dv_left:'осталось {0} мин',dv_hour:'В этот час осталось',dv_mof:'{0} мин из {1}',dv_you:'Потратил ты',dv_m:'{0} мин',dv_oth2:'Потратили другие ({0} чел.)',dv_note:'Это реальный потолок бесплатного плана Groq: 480 минут в сутки и 120 в час.',dv_days:'Кто сколько тратил по дням',dv_u:'ты',dv_o:'другие',dv_err:'Не удалось получить данные',dv_load:'Загружаю…',dv_hide:'Скрыть вкладку',dv_dev:'на устройстве',dv_show:'Показать «Разработчик»'},
en:{dv_t:'Developer',dv_mb:'MB',dv_kb:'KB',dv_oth:'other',dv_mem:'Supabase storage',dv_of:'of',dv_users:'Users',dv_voice:'Voice, limit for today',dv_left:'{0} min left',dv_hour:'Left this hour',dv_mof:'{0} min of {1}',dv_you:'Used by you',dv_m:'{0} min',dv_oth2:'Used by others ({0})',dv_note:'This is the real ceiling of the free Groq plan: 480 minutes a day and 120 an hour.',dv_days:'Who used how much, by day',dv_u:'you',dv_o:'others',dv_err:'Could not load the data',dv_load:'Loading…',dv_hide:'Hide this tab',dv_dev:'on device',dv_show:'Show “Developer”'},
uk:{dv_t:'Розробник',dv_mb:'МБ',dv_kb:'КБ',dv_oth:'інше',dv_mem:'Пам’ять Supabase',dv_of:'з',dv_users:'Користувачів',dv_voice:'Голос, ліміт на сьогодні',dv_left:'залишилось {0} хв',dv_hour:'Цієї години залишилось',dv_mof:'{0} хв з {1}',dv_you:'Витратив ти',dv_m:'{0} хв',dv_oth2:'Витратили інші ({0} осіб)',dv_note:'Це реальна стеля безкоштовного плану Groq: 480 хвилин на добу і 120 на годину.',dv_days:'Хто скільки витратив по днях',dv_u:'ти',dv_o:'інші',dv_err:'Не вдалося отримати дані',dv_load:'Завантажую…',dv_hide:'Сховати вкладку',dv_dev:'на пристрої',dv_show:'Показати «Розробник»'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
/* --- вкладка «Разработчик» в настройках (только владелец): отдельные карточки --- */
var DVD=null,DVT=0,DVL=0,DVS=null,DVDAY=28800,DVHR=7200,DVC=['#e8963a','#5b8def','#4cae7a','#c46bd6','#e5646e','#8a8f98'];
function dvMb(b){return b>=1048576?(b/1048576).toFixed(b>=1.05e7?0:1)+' '+T('dv_mb'):Math.max(1,Math.round(b/1024))+' '+T('dv_kb')}
function dvT(k,a,b){return T(k).replace('{0}',a).replace('{1}',b)}
function dvLs(k){try{return localStorage.getItem(k)}catch(e){return null}}
function dvSs(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function dvBar(p,c){p=Math.max(0,Math.min(100,p));return'<div style="height:6px;border-radius:3px;background:rgba(127,127,127,.22);overflow:hidden;margin:4px 0 8px"><div style="height:100%;width:'+p+'%;background:'+(c||'var(--ac)')+'"></div></div>'}
function dvRow(a,b,c){return'<div style="display:flex;justify-content:space-between;gap:10px;padding:3px 0;align-items:center"><span class="muted small" style="display:flex;align-items:center;gap:7px">'+(c?'<i style="width:9px;height:9px;border-radius:50%;background:'+c+';display:inline-block"></i>':'')+esc(a)+'</span><span style="text-align:right">'+esc(b)+'</span></div>'}
function dvHead(ic,t,extra){return'<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span style="display:flex">'+I(ic,22)+'</span><b style="font-weight:500;flex:1">'+esc(t)+'</b>'+(extra||'')+'</div>'}
function dvSegs(d){var t=(d.tables||[]).slice(0,5),s=t.reduce(function(a,x){return a+x.b},0),r=t.map(function(x,i){return{n:x.n,b:x.b,c:DVC[i]}});if(d.db_bytes>s)r.push({n:T('dv_oth'),b:d.db_bytes-s,c:DVC[5]});return r}
function dvMem(d){var pie=dvLs('dv_v')==='pie',col=dvLs('dv_s')!=='0',sg=dvSegs(d),lim=d.db_limit,pc=Math.round(d.db_bytes/lim*1000)/10,vis='';
 if(pie){var o=0,cs='';(col?sg:[{b:d.db_bytes,c:'var(--ac)'}]).forEach(function(x){var p=x.b/lim*100;cs+='<circle r="15.9155" cx="21" cy="21" fill="none" stroke="'+x.c+'" stroke-width="6" stroke-dasharray="'+p+' '+(100-p)+'" stroke-dashoffset="'+(-o)+'" transform="rotate(-90 21 21)"/>';o+=p});
  vis='<div style="position:relative;width:150px;height:150px;margin:6px auto 10px"><svg viewBox="0 0 42 42" width="150" height="150"><circle r="15.9155" cx="21" cy="21" fill="none" stroke="rgba(127,127,127,.22)" stroke-width="6"/>'+cs+'</svg><span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px">'+pc+'%</span></div>'}
 else vis='<div style="display:flex;height:10px;border-radius:5px;background:rgba(127,127,127,.22);overflow:hidden;margin:8px 0 12px">'+(col?sg:[{b:d.db_bytes,c:'var(--ac)'}]).map(function(x){return'<div style="height:100%;width:'+(x.b/lim*100)+'%;background:'+x.c+'"></div>'}).join('')+'</div>';
 var ctl='<span class="pill">'+ib('dvv',pie?'bar':'pie','',T(pie?'view_bar':'view_pie'))+'<span class="sep"></span>'+ib('dvs','seg','',T('by_stages'),col?'on':'')+'</span>';
 return'<div class="card" style="padding:16px 18px">'+dvHead('gear',T('dv_mem'),ctl)+'<div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-size:22px">'+dvMb(d.db_bytes)+'</span><span class="muted small">'+T('dv_of')+' '+dvMb(lim)+'</span></div>'+vis
 +(col?sg.map(function(x){return dvRow(x.n,dvMb(x.b),x.c)}).join(''):'')+dvRow(T('dv_users'),String(d.users))+'</div>'}
function dvVoice(d){var us=d.voice_users||[],oth=us.reduce(function(a,x){return a+x.s},0),used=d.voice_all,left=Math.max(0,DVDAY-used),hl=Math.max(0,DVHR-d.voice_hour),m=function(x){return Math.round(x/60)};
 return'<div class="card" style="padding:16px 18px">'+dvHead('mic',T('dv_voice'))+'<div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-size:22px">'+dvT('dv_left',m(left))+'</span><span class="muted small">'+T('dv_of')+' '+m(DVDAY)+'</span></div>'+dvBar(used/DVDAY*100)
 +dvRow(T('dv_hour'),dvT('dv_mof',m(hl),m(DVHR)))+dvRow(T('dv_you'),dvT('dv_m',m(Math.max(0,used-oth))))+dvRow(dvT('dv_oth2',us.length),dvT('dv_m',m(oth)))+us.map(function(x){return dvRow('@'+x.u,dvT('dv_m',m(x.s)))}).join('')
 +'<div class="muted small" style="margin-top:6px">'+T('dv_note')+'</div></div>'}
function dvDays(d){var m=function(x){return Math.round(x/60)};if(!(d.days||[]).length)return'';return'<div class="card" style="padding:16px 18px">'+dvHead('cal',T('dv_days'))+d.days.map(function(x){return dvRow(x.d.slice(8,10)+'.'+x.d.slice(5,7)+' · '+dvT('dv_m',m(x.s)),T('dv_u')+' '+m(Math.max(0,x.s-x.o))+' · '+T('dv_o')+' '+m(x.o))}).join('')+'</div>'}
function dvInner(){var d=DVD,h='<div class="top sbar">'+ib('dvback','back','',T('settings'))+'<b>'+T('dv_t')+'</b>'+ib('dvref','refresh','',T('undo'))+'</div>';
 if(!d){h+='<div class="card muted small" style="padding:16px 18px">'+(DVL?T('dv_err'):T('dv_load'))+'</div>';if(!DVL||Date.now()-DVT>30000)dvLoad()}
 else h+=dvMem(d)+dvVoice(d)+dvDays(d);
 h+=fbCard()+'<div style="text-align:center;margin:14px 0"><button class="btn" data-act="wkopen" data-f="1">'+T('wk_prev')+'</button> <button class="btn" data-act="dvhide">'+T('dv_hide')+'</button><div class="muted small" style="margin-top:8px">'+VER+' · сборка '+REV+(DVS?' · '+T('dv_dev')+' '+DVS:'')+'</div></div>';
 if(d&&Date.now()-DVT>60000)dvLoad();return h}
function dvLoad(){if(DVL&&Date.now()-DVL<5000)return;DVL=Date.now();try{navigator.storage&&navigator.storage.estimate&&navigator.storage.estimate().then(function(e){DVS=dvMb(e.usage||0)+' / '+dvMb(e.quota||0)})}catch(x){}
 sb.functions.invoke('dev-info',{body:{}}).then(function(o){if(o&&o.data&&o.data.db_bytes!=null){DVD=o.data;DVT=Date.now()}var e=document.getElementById('dvp');if(e)e.innerHTML=dvInner()}).catch(function(){})}
var _sh21=setHtml;setHtml=function(){
 if(UI.dvp&&fbOwner())return'<div id="dvp">'+dvInner()+'</div>';
 var h=_sh21.apply(this,arguments);if(!fbOwner()||UI.sgp!=null||UI.hs)return h;
 try{var t=document.createElement('div');t.innerHTML=h;var f=t.querySelector('#fbc');if(f)f.remove();var hid=dvLs('dv_hide')==='1',rows=t.querySelectorAll('.hubr[data-act="sgo"]'),last=rows[rows.length-1],card=last&&last.parentElement;
  var row='<div class="card"><div class="hubr" data-act="dvo"><span class="hubi">'+I('gear',22)+'</span><span style="flex:1;min-width:0"><b style="font-weight:500">'+T('dv_t')+'</b></span>'+I('cr',18)+'</div></div>',small='<div style="text-align:center;margin:10px 0"><button class="btn" data-act="dvshow">'+T('dv_show')+'</button></div>';
  var add=hid?small:row;if(card&&card.classList.contains('card')&&!hid)card.insertAdjacentHTML('afterend',add);else t.insertAdjacentHTML('beforeend',add);return t.innerHTML}catch(e){return h}};
var _xa21=xAct;xAct=function(a,D2,b){
 if(a==='dvo'){UI.dvp=true;render();scrollTo(0,0);return 1}
 if(a==='dvback'){UI.dvp=false;render();scrollTo(0,0);return 1}
 if(a==='dvhide'){dvSs('dv_hide','1');UI.dvp=false;render();scrollTo(0,0);return 1}
 if(a==='dvshow'){dvSs('dv_hide','0');render();return 1}
 if(a==='dvv'){dvSs('dv_v',dvLs('dv_v')==='pie'?'bar':'pie');var e=document.getElementById('dvp');if(e)e.innerHTML=dvInner();return 1}
 if(a==='dvs'){dvSs('dv_s',dvLs('dv_s')==='0'?'1':'0');var e2=document.getElementById('dvp');if(e2)e2.innerHTML=dvInner();return 1}
 if(a==='dvref'){DVT=0;DVL=0;DVD=null;var e3=document.getElementById('dvp');if(e3)e3.innerHTML=dvInner();return 1}
 return _xa21.apply(this,arguments)};
var _ss21=setSec;setSec=function(v){if(v!=='set')UI.dvp=false;return _ss21.apply(this,arguments)};
/* --- чат: лента больше не улетает вверх при догрузке сообщений --- */
function dmPatch(){try{var f=UI.dm;if(!f)return;var l=document.querySelector('.dml');if(!l)return;var t=document.createElement('div');t.innerHTML=dmBox(f);var n=t.querySelector('.dml');if(!n||l.innerHTML===n.innerHTML)return;var st=l.scrollTop,atB=l.scrollHeight-st-l.clientHeight<70;l.innerHTML=n.innerHTML;l.scrollTop=atB?l.scrollHeight:st;try{dmBtnUpd()}catch(e){}}catch(e){}}
/* --- чат: пока открыт чат с другом, пуши от него не приходят (сервер смотрит на «присутствие») --- */
var CHO=null,CHT=0;
function choTick(){try{if(!ME||!sb)return;var f=(document.visibilityState==='visible'&&sec==='friends'&&UI.chl&&UI.chl!=='list')?UI.chl:null,now=Date.now();
 if(f===CHO&&(!f||now-CHT<15000))return;CHO=f;CHT=now;sb.rpc('chat_open',{f:f||''}).then(function(){},function(){})}catch(e){}}
setInterval(choTick,2500);document.addEventListener('visibilitychange',choTick);window.addEventListener('pagehide',function(){try{if(CHO){CHO=null;sb.rpc('chat_open',{f:''})}}catch(e){}});
/* --- календарь: слои и скрытие проектов --- */
P.layers='<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 16.5l9 5 9-5"/>';
(function(){var A={
ru:{cl_t:'Слои календаря',cl_ev:'События',cl_rp:'Повторяющиеся события',cl_dl:'Дедлайны проектов',cl_pr:'Проекты в календаре',cl_fl:'Папки',cl_h:'Выключенный слой или проект пропадает из календаря. Сами данные остаются на месте.',cl_none:'Проектов пока нет'},
en:{cl_t:'Calendar layers',cl_ev:'Events',cl_rp:'Repeating events',cl_dl:'Project deadlines',cl_pr:'Projects in the calendar',cl_fl:'Folders',cl_h:'A layer or project you turn off disappears from the calendar. Your data stays where it is.',cl_none:'No projects yet'},
uk:{cl_t:'Шари календаря',cl_ev:'Події',cl_rp:'Події, що повторюються',cl_dl:'Дедлайни проєктів',cl_pr:'Проєкти в календарі',cl_fl:'Теки',cl_h:'Вимкнений шар або проєкт зникає з календаря. Самі дані лишаються на місці.',cl_none:'Проєктів поки немає'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
function clOff(k){return!!(PR.cof&&PR.cof[k])}
function clHid(id){return!!(PR.chp&&PR.chp[id])}
var _evo21=evOcc;evOcc=function(d){var r=_evo21.apply(this,arguments);if(sec!=='cal')return r;if(typeof CAL!=='undefined'&&CAL.fr)return[];return r.filter(function(o){return!clOff(o.e.rp?'rp':'ev')})};
var _ae21=allEv;allEv=function(fr){var r=_ae21.apply(this,arguments);if(sec!=='cal')return r;if(fr)return r.filter(function(x){return x.f});if(clOff('dl'))return[];return r.filter(function(x){return!clHid(x.p)})};
var _c2h21=c2head;c2head=function(){var h=_c2h21.apply(this,arguments),on=clOff('ev')||clOff('rp')||clOff('dl')||Object.keys(PR.chp||{}).some(function(k){return PR.chp[k]});return h.replace('<button class="icon" data-act="c2rps"',ib('c2lay','layers','',T('cl_t'),on?'on':'')+'<button class="icon" data-act="c2rps"')};
function clSw(act,attr,t,on,sub){return'<div class="hubr" data-act="'+act+'" '+attr+'><span style="flex:1;min-width:0"><b style="font-weight:500">'+esc(t)+'</b>'+(sub?'<span class="muted small" style="display:block">'+esc(sub)+'</span>':'')+'</span><span class="sw'+(on?' on':'')+'"></span></div>'}
function clModal(){var ps=(S.projects||[]).filter(function(p){return!p.arch}),fl=(S.folders||[]).filter(function(f){return ps.some(function(p){return p.fid===f.id})}),h='<h2 style="margin:0 30px 6px 0">'+T('cl_t')+'</h2><p class="muted small" style="margin:0 0 8px">'+T('cl_h')+'</p>';
 h+=clSw('cllt','data-k="ev"',T('cl_ev'),!clOff('ev'))+clSw('cllt','data-k="rp"',T('cl_rp'),!clOff('rp'))+clSw('cllt','data-k="dl"',T('cl_dl'),!clOff('dl'));
 h+='<div class="muted small" style="margin:14px 0 2px">'+T('cl_pr')+'</div>';
 if(fl.length)h+=fl.map(function(f){var ms=ps.filter(function(p){return p.fid===f.id}),on=ms.some(function(p){return!clHid(p.id)});return clSw('clft','data-id="'+f.id+'"',(f.name||T('f_def')),on,T('cl_fl'))}).join('');
 h+=ps.length?ps.map(function(p){return clSw('clpt','data-id="'+p.id+'"',p.name,!clHid(p.id),(fldOf(p)?fldOf(p).name:''))}).join(''):'<div class="muted small">'+T('cl_none')+'</div>';
 var d0=document.querySelector('#modal .dlg'),st=d0?d0.scrollTop:0;modal(h);var d1=document.querySelector('#modal .dlg');if(d1)d1.scrollTop=st}
var _xa22=xAct;xAct=function(a,D2,b){
 if(a==='c2lay'){clModal();return 1}
 if(a==='cllt'){PR.cof=PR.cof||{};PR.cof[D2.k]=!PR.cof[D2.k];sp();clModal();render();return 1}
 if(a==='clpt'){PR.chp=PR.chp||{};PR.chp[D2.id]=!PR.chp[D2.id];sp();clModal();render();return 1}
 if(a==='clft'){PR.chp=PR.chp||{};var ms=(S.projects||[]).filter(function(p){return p.fid===D2.id}),hide=ms.some(function(p){return!PR.chp[p.id]});ms.forEach(function(p){PR.chp[p.id]=hide});sp();clModal();render();return 1}
 return _xa22.apply(this,arguments)};
/* --- «Что взять на сегодня»: подбор от ИИ --- */
(function(){var A={
ru:{pl_t:'Что взять на сегодня',pl_load:'Смотрю на задачи, дедлайны и календарь…',pl_err:'Не получилось, попробуй ещё раз',pl_limit:'Запросы на сегодня закончились, завтра снова',pl_busy:'ИИ сейчас занят, попробуй через минуту',pl_empty:'Брать пока нечего: нет просроченного, отложенного и близких дедлайнов',pl_nothing:'ИИ считает, что на сегодня хватит и того, что уже в плане',pl_go:'На сегодня',pl_post:'Отложить',pl_skip:'Пропустить',pl_all:'Взять всё',pl_again:'Подобрать заново',pl_src_earlier:'Не сделано раньше',pl_src_later:'Отложено',pl_src_dl:'Дедлайн',pl_src_idea:'Идея',pl_done:'Готово, предложений больше нет'},
en:{pl_t:'What to take today',pl_load:'Looking at your tasks, deadlines and calendar…',pl_err:'Something went wrong, try again',pl_limit:'No requests left for today, back tomorrow',pl_busy:'The AI is busy, try again in a minute',pl_empty:'Nothing to suggest: no overdue, postponed or close-deadline items',pl_nothing:'The AI thinks what is already planned is enough for today',pl_go:'Today',pl_post:'Postpone',pl_skip:'Skip',pl_all:'Take all',pl_again:'Pick again',pl_src_earlier:'Not done earlier',pl_src_later:'Postponed',pl_src_dl:'Deadline',pl_src_idea:'Idea',pl_done:'Done, no more suggestions'},
uk:{pl_t:'Що взяти на сьогодні',pl_load:'Дивлюся на завдання, дедлайни й календар…',pl_err:'Не вийшло, спробуй ще раз',pl_limit:'Запити на сьогодні закінчилися, завтра знову',pl_busy:'ШІ зараз зайнятий, спробуй за хвилину',pl_empty:'Брати поки нічого: немає простроченого, відкладеного й близьких дедлайнів',pl_nothing:'ШІ вважає, що на сьогодні досить того, що вже в плані',pl_go:'На сьогодні',pl_post:'Відкласти',pl_skip:'Пропустити',pl_all:'Взяти все',pl_again:'Дібрати наново',pl_src_earlier:'Не зроблено раніше',pl_src_later:'Відкладено',pl_src_dl:'Дедлайн',pl_src_idea:'Ідея',pl_done:'Готово, пропозицій більше немає'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
var PLC=[],PLU=null;
function plSkip(){try{return JSON.parse(localStorage.getItem('pl_skip|'+dayKey())||'[]')}catch(e){return[]}}
function plSkipAdd(k){var a=plSkip();a.push(k);try{localStorage.setItem('pl_skip|'+dayKey(),JSON.stringify(a.slice(-200)))}catch(e){}}
function plGather(){var dk=dayKey(),sk=plSkip(),L=[],n=0,have={};PLC=[];
 var td=(S.today||[]).filter(function(t){return t.day===dk&&!tdn(t)});td.forEach(function(t){have[String(t.name).trim().toLowerCase()]=1});
 var add=function(src,name,det,ref){var key=src+'|'+ref;if(!name||sk.indexOf(key)>-1||have[String(name).trim().toLowerCase()])return;n++;PLC.push({k:String(n),src:src,name:name,ref:ref});L.push(n+' | '+src+' | '+name+(det?' | '+det:''))};
 (S.today||[]).filter(function(t){return t.day&&t.day<dk&&!tdn(t)}).slice(0,25).forEach(function(t){add('earlier',t.name,'с '+t.day+((t.tasks||[]).length?', подзадач '+t.tasks.length:''),t.id)});
 (S.later||[]).slice(0,25).forEach(function(t){add('later',t.name,'',t.id)});
 var lim=c2add(dk,7);allEv(false).filter(function(x){return!x.done&&x.d<=lim}).sort(function(a,b){return a.d<b.d?-1:1}).slice(0,15).forEach(function(x){add('dl',x.x,'срок '+x.d+(x.d<dk?' (просрочено)':'')+(x.pn?', проект '+x.pn:''),x.k+'|'+x.d+'|'+x.x)});
 (typeof idList==='function'?idList():[]).slice(0,12).forEach(function(y){add('idea',y.t,'',y.id)});
 var cal=[];[dk,c2add(dk,1)].forEach(function(d,i){evOcc(d).forEach(function(o){cal.push((i?'завтра ':'сегодня ')+(o.e.at||'')+' '+o.e.n)})});
 return{cands:L.join('\n'),today:td.map(function(t){return t.name}).slice(0,25).join('; '),cal:cal.slice(0,15).join('\n')}}
function plShow(){var h=plHtml();if(document.querySelector('#modal .dlg'))modalUpd(h);else modal(h)}
function plHtml(){var u=PLU||{st:'load'},h='<h2 style="margin:0 30px 8px 0">'+T('pl_t')+'</h2>';
 if(u.st==='load')return h+'<p class="muted">'+T('pl_load')+'</p>';
 if(u.st==='err')return h+'<p class="muted">'+esc(u.msg)+'</p><div style="margin-top:10px"><button class="btn" data-act="plagain">'+T('pl_again')+'</button></div>';
 if(u.note)h+='<p class="muted small" style="margin:0 0 10px">'+esc(u.note)+'</p>';
 if(!u.items.length)return h+'<p class="muted">'+T(u.shown?'pl_done':'pl_nothing')+'</p><div style="margin-top:10px"><button class="btn" data-act="plagain">'+T('pl_again')+'</button></div>';
 h+=u.items.map(function(it){var c=it.c;return'<div style="padding:10px 0;border-top:1px solid var(--bd)"><div style="display:flex;gap:8px;align-items:baseline"><b style="font-weight:500;flex:1;min-width:0">'+esc(c.name)+'</b><span class="muted small" style="white-space:nowrap">'+T('pl_src_'+c.src)+'</span></div>'+(it.why?'<div class="muted small" style="margin:2px 0 6px">'+esc(it.why)+'</div>':'')+'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button class="btn" data-act="pkgo" data-k="'+c.k+'">'+T('pl_go')+'</button>'+(c.src==='idea'?'':'<button class="btn" data-act="pkpost" data-k="'+c.k+'">'+T('pl_post')+'</button>')+'<button class="btn" data-act="pkskip" data-k="'+c.k+'">'+T('pl_skip')+'</button></div></div>'}).join('');
 if(u.items.length>1)h+='<div style="margin-top:10px;border-top:1px solid var(--bd);padding-top:10px"><button class="btn" data-act="plall">'+T('pl_all')+'</button></div>';return h}
function plErr(er){return new Promise(function(ok){try{er.context.json().then(function(j){ok(j&&j.error)},function(){ok('x')})}catch(e){ok('x')}})}
function plRun(){if(!ME||!sb){toast(T('need_login'));return}var g=plGather();PLU={st:'load'};plShow();
 if(!PLC.length){PLU={st:'err',msg:T('pl_empty')};plShow();return}
 sb.functions.invoke('plan-ai',{body:{lang:PR.lang,now:new Date().toString().slice(0,60),cands:g.cands,today:g.today,cal:g.cal}}).then(function(o){
  if(o.error||!o.data||o.data.error){var p=o.data&&o.data.error?Promise.resolve(o.data.error):plErr(o.error||{});return p.then(function(c){PLU={st:'err',msg:T(c==='limit'?'pl_limit':c==='busy'?'pl_busy':'pl_err')};plShow()})}
  var its=[];(o.data.picks||[]).forEach(function(p){var c=PLC.find(function(x){return x.k===p.k});if(c&&!its.some(function(i){return i.c===c}))its.push({c:c,why:p.why})});
  PLU={st:'ok',note:o.data.note,items:its,shown:false};plShow()}).catch(function(){PLU={st:'err',msg:T('pl_err')};plShow()})}
function plDrop(k,mark){PLU.items=PLU.items.filter(function(i){return i.c.k!==k});PLU.shown=true;plShow()}
function plTake(c){var dk=dayKey();
 if(c.src==='earlier'){var t=S.today.find(function(x){return x.id===c.ref});if(t)t.day=dk}
 else if(c.src==='later'){var i=S.later.findIndex(function(x){return x.id===c.ref});if(i>-1){var l=S.later.splice(i,1)[0];l.day=dk;S.today.push(l)}}
 else newItem({id:uid(),name:c.name,done:false,m:'check',grp:PR.tod===false?'':UI.tg,day:dk})}
function plPost(c){if(c.src==='earlier'){var i=S.today.findIndex(function(x){return x.id===c.ref});if(i>-1){var t=S.today.splice(i,1)[0];delete t.day;S.later.push(t)}}
 else if(c.src==='dl'){S.later.push({id:uid(),name:c.name,done:false,m:'check',tasks:[],v:0})}}
var _td24=todayHtml;todayHtml=function(){var h=_td24.apply(this,arguments);return h.replace('<button class="icon" data-act="tdwai"',ib('plai','star','',T('pl_t'))+'<button class="icon" data-act="tdwai"')};
var _xa24=xAct;xAct=function(a,D2,b){
 if(a==='plai'||a==='plagain'){plRun();return 1}
 if(a==='pkgo'||a==='pkpost'||a==='pkskip'){var c=PLC.find(function(x){return x.k===D2.k});if(!c||!PLU||!PLU.items)return 1;
  if(a==='pkgo')mut(function(){plTake(c)},'h_move');else if(a==='pkpost'){mut(function(){plPost(c)},'h_move');plSkipAdd(c.src+'|'+c.ref)}else plSkipAdd(c.src+'|'+c.ref);
  plDrop(c.k);return 1}
 if(a==='plall'){var its=PLU&&PLU.items?PLU.items.slice():[];if(its.length)mut(function(){its.forEach(function(i){plTake(i.c)})},'h_move');if(PLU){PLU.items=[];PLU.shown=true;plShow()}return 1}
 return _xa24.apply(this,arguments)};
/* --- чат: картинку можно перетащить в окно или вставить из буфера (скриншот), она уйдёт как фото --- */
function chImgOf(dt){var fs=dt&&dt.files?[].slice.call(dt.files):[];return fs.find(function(f){return/^image\//.test(f.type)})||null}
function chInThread(t){return!!(UI.dm&&typeof chSendPhoto==='function'&&t&&t.closest&&t.closest('.dmbox,.dmc,.chpg'))}
document.addEventListener('paste',function(e){try{var f=chImgOf(e.clipboardData);if(f&&chInThread(e.target)){e.preventDefault();chSendPhoto(UI.dm,f)}}catch(x){}},true);
['dragenter','dragover'].forEach(function(n){document.addEventListener(n,function(e){try{if(!UI.dm||!e.dataTransfer||[].indexOf.call(e.dataTransfer.types||[],'Files')<0||!chInThread(e.target))return;e.preventDefault();var b=document.querySelector('.dmbox');if(b)b.style.outline='2px dashed var(--ac)'}catch(x){}},true)});
['dragleave','drop'].forEach(function(n){document.addEventListener(n,function(e){try{var b=document.querySelector('.dmbox');if(b&&(n==='drop'||!e.relatedTarget))b.style.outline=''}catch(x){}},true)});
document.addEventListener('drop',function(e){try{var f=chImgOf(e.dataTransfer);if(f&&chInThread(e.target)){e.preventDefault();chSendPhoto(UI.dm,f)}}catch(x){}},true);
/* --- верхняя шторка: сплошная заглушка под статус-баром --- */
(function(){if(!document.getElementById('tcv')){var d=document.createElement('div');d.id='tcv';document.body.appendChild(d)}})();
/* --- голос: id из списка приходят в квадратных скобках («[abc]»), убираем скобки --- */
var _vca24=vcApply;vcApply=function(ops){try{var cl=function(v){return typeof v==='string'?v.replace(/^\s*\[|\]\s*$/g,'').trim():v};
 if(Array.isArray(ops))ops.forEach(function(o){if(!o||typeof o!=='object')return;['id','to','ref','a','b'].forEach(function(k){if(typeof o[k]==='string'&&/\[|\]/.test(o[k]))o[k]=cl(o[k])});if(Array.isArray(o.ids))o.ids=o.ids.map(cl)})}catch(e){}return _vca24.apply(this,arguments)};
/* --- недельный отчёт (воскресенье и понедельник) --- */
(function(){var A={
ru:{wk_t:'Итоги недели',wk_tasks:'Задач сделано',wk_foc:'Минут в фокусе',wk_days:'Дней с делами',wk_pr:'Продвинулись проекты',wk_nop:'Проекты за неделю не сдвинулись',wk_sh:'Поделиться картинкой',wk_sub:'Отчёт доступен в воскресенье и понедельник',wk_vs:'к прошлой неделе',wk_open:'Открыть',wk_prev:'Показать отчёт недели',wk_img:'Отчёт сохранён как картинка'},
en:{wk_t:'Week in review',wk_tasks:'Tasks done',wk_foc:'Focus minutes',wk_days:'Active days',wk_pr:'Projects that moved',wk_nop:'No project moved this week',wk_sh:'Share as image',wk_sub:'The report is available on Sunday and Monday',wk_vs:'vs last week',wk_open:'Open',wk_prev:'Show the week report',wk_img:'Report saved as an image'},
uk:{wk_t:'Підсумки тижня',wk_tasks:'Завдань зроблено',wk_foc:'Хвилин у фокусі',wk_days:'Днів зі справами',wk_pr:'Просунулись проєкти',wk_nop:'Проєкти за тиждень не зрушили',wk_sh:'Поділитися картинкою',wk_sub:'Звіт доступний у неділю та понеділок',wk_vs:'до минулого тижня',wk_open:'Відкрити',wk_prev:'Показати звіт тижня',wk_img:'Звіт збережено як картинку'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
var WKT=0;
function wkTrack(){try{if(!S||!S.today||!PR||Date.now()-WKT<2500)return;WKT=Date.now();var L=PR.dnl=PR.dnl||{},dk=dayKey(),by={},ch=false;
 (S.today||[]).forEach(function(t){var d=t.day;if(!d)return;var a=by[d]=by[d]||[];if(tdn(t))a.push(t.id);(t.tasks||[]).forEach(function(u){if(u.d)a.push(u.id)})});
 var alive={};(S.today||[]).forEach(function(t){alive[t.id]=1;(t.tasks||[]).forEach(function(u){alive[u.id]=1})});
 Object.keys(by).forEach(function(d){var old=L[d]||[],now=by[d],set={};now.forEach(function(i){set[i]=1});
  var keep=d===dk?old.filter(function(i){return!alive[i]}):old,nl=Object.keys(set);keep.forEach(function(i){if(!set[i])nl.push(i)});nl=nl.slice(0,400);
  if(JSON.stringify(nl.slice().sort())!==JSON.stringify(old.slice().sort())){L[d]=nl;ch=true}});
 Object.keys(L).sort().slice(0,-28).forEach(function(k){delete L[k];ch=true});if(ch)sp()}catch(e){}}
var _rd25=render;render=function(){var r=_rd25.apply(this,arguments);wkTrack();return r};setTimeout(wkTrack,1200);
function wkRange(force){var t=new Date(Date.now()-6*36e5),wd=(t.getDay()+6)%7,dk=dayKey(),mon;
 if(wd===6){mon=c2wk(dk)}else if(wd===0){mon=c2add(c2wk(dk),-7)}else if(force){mon=c2add(c2wk(dk),-7)}else return null;return mon}
function wkData(mon){var days=[],i;for(i=0;i<7;i++)days.push(c2add(mon,i));var pm=c2add(mon,-7),pd=[];for(i=0;i<7;i++)pd.push(c2add(pm,i));
 var tk=function(d){return((PR.dnl||{})[d]||[]).length},fc=function(d){return Math.round((PR.fcs||{})[d]||0)};
 var o={mon:mon,days:days,t:days.map(tk),f:days.map(fc)};o.tt=o.t.reduce(function(a,b){return a+b},0);o.ft=o.f.reduce(function(a,b){return a+b},0);o.ad=o.t.filter(function(x){return x>0}).length;
 o.pt=pd.reduce(function(a,d){return a+tk(d)},0);o.pf=pd.reduce(function(a,d){return a+fc(d)},0);
 var end=days[6];o.pr=[];(S.projects||[]).forEach(function(p){if(p.arch)return;var sn=(p.snaps||[]).slice().sort(function(a,b){return a.d<b.d?-1:1}),a=null,b=null;sn.forEach(function(s){if(s.d<mon)a=s;if(s.d<=end)b=s});var s0=a?a.pc:(sn[0]&&sn[0].d>=mon?0:null);if(b&&s0!=null&&b.pc>s0)o.pr.push({n:p.name,a:s0,b:b.pc})});
 o.pr.sort(function(x,y){return(y.b-y.a)-(x.b-x.a)});o.pr=o.pr.slice(0,4);return o}
function wkFmt(mon){var a=new Date(mon+'T12:00:00'),b=new Date(c2add(mon,6)+'T12:00:00'),o={day:'numeric',month:'long'};return a.toLocaleDateString(PR.lang,{day:'numeric'})+'–'+b.toLocaleDateString(PR.lang,o)}
function wkDelta(a,b){var d=a-b;return d===0?'':(d>0?'+':'')+d}
function wkCard(){var mon=wkRange(false);if(!mon)return'';return'<div class="card"><div class="hubr" data-act="wkopen"><span class="hubi">'+I('bar',22)+'</span><span style="flex:1;min-width:0"><b style="font-weight:500">'+T('wk_t')+'</b><span class="muted small" style="display:block">'+esc(wkFmt(mon))+'</span></span>'+I('cr',18)+'</div></div>'}
function wkHtml(mon){var d=wkData(mon),mx=Math.max.apply(0,d.t.concat([1])),dl=function(a,b){var x=wkDelta(a,b);return x?'<span class="muted small"> '+x+' '+T('wk_vs')+'</span>':''};
 var h='<h2 style="margin:0 30px 2px 0">'+T('wk_t')+'</h2><div class="muted small" style="margin-bottom:12px">'+esc(wkFmt(mon))+'</div>'
 +'<div style="display:flex;flex-direction:column;gap:8px">'
 +'<div><span style="font-size:26px">'+d.tt+'</span> <span class="muted">'+T('wk_tasks')+'</span>'+dl(d.tt,d.pt)+'</div>'
 +'<div><span style="font-size:26px">'+d.ft+'</span> <span class="muted">'+T('wk_foc')+'</span>'+dl(d.ft,d.pf)+'</div>'
 +'<div><span style="font-size:26px">'+d.ad+'/7</span> <span class="muted">'+T('wk_days')+'</span></div></div>'
 +'<div style="display:flex;gap:6px;align-items:flex-end;height:90px;margin:16px 0 4px">'+d.t.map(function(x,i){return'<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%"><span class="muted small">'+(x||'')+'</span><div style="width:100%;height:'+Math.max(4,Math.round(x/mx*64))+'px;border-radius:6px;background:'+(x?'var(--ac)':'var(--tr)')+'"></div></div>'}).join('')+'</div>'
 +'<div style="display:flex;gap:6px">'+d.days.map(function(x){return'<span class="muted small" style="flex:1;text-align:center">'+c2wd(new Date(x+'T12:00:00').getDay(),'short')+'</span>'}).join('')+'</div>'
 +'<div class="muted small" style="margin:14px 0 4px">'+T('wk_pr')+'</div>'+(d.pr.length?d.pr.map(function(p){return'<div style="display:flex;justify-content:space-between;gap:10px;padding:2px 0"><span>'+esc(p.n)+'</span><span class="muted">'+p.a+'% → '+p.b+'%</span></div>'}).join(''):'<div class="muted small">'+T('wk_nop')+'</div>')
 +'<div style="margin-top:14px"><button class="btn" data-act="wkshare" data-m="'+mon+'">'+T('wk_sh')+'</button></div>';return h}
function wkImg(mon){var d=wkData(mon),W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;var c=cv.getContext('2d'),cs=getComputedStyle(document.body),g=function(v,f){return(cs.getPropertyValue(v)||'').trim()||f},bg=g('--bg','#f3ede1'),tx=g('--tx','#38332b'),mu=g('--mu','#8a8274'),ac=g('--ac','#b98a6c'),tr=g('--tr','#ebe4d4'),ff='"Avenir Next","Helvetica Neue",Arial,sans-serif';
 c.fillStyle=bg;c.fillRect(0,0,W,H);c.textBaseline='alphabetic';
 var T1=function(s,x,y,sz,col,w){c.font=(w||'500')+' '+sz+'px '+ff;c.fillStyle=col;c.fillText(s,x,y)};
 T1(T('wk_t'),80,150,72,tx,'600');T1(wkFmt(mon),80,210,38,mu);
 var st=[[d.tt,T('wk_tasks')],[d.ft,T('wk_foc')],[d.ad+'/7',T('wk_days')]];st.forEach(function(s,i){var y=360+i*150;T1(String(s[0]),80,y,110,ac,'600');c.font='600 110px '+ff;var wd=c.measureText(String(s[0])).width;T1(s[1],80+wd+28,y-10,44,tx)});
 var mx=Math.max.apply(0,d.t.concat([1])),bw=100,gap=(W-160-bw*7)/6,y0=1010;
 d.t.forEach(function(x,i){var h=Math.max(8,Math.round(x/mx*260)),xx=80+i*(bw+gap);c.fillStyle=x?ac:tr;var r=14;c.beginPath();c.roundRect?c.roundRect(xx,y0-h,bw,h,r):c.rect(xx,y0-h,bw,h);c.fill();if(x)T1(String(x),xx+bw/2-c.measureText(String(x)).width/2,y0-h-14,34,tx);
  var lb=c2wd(new Date(d.days[i]+'T12:00:00').getDay(),'short');c.font='500 32px '+ff;T1(lb,xx+bw/2-c.measureText(lb).width/2,y0+50,32,mu)});
 var py=1130;d.pr.slice(0,3).forEach(function(p,i){T1(p.n.slice(0,26),80,py+i*56,38,tx);var r=p.a+'% → '+p.b+'%';c.font='500 38px '+ff;T1(r,W-80-c.measureText(r).width,py+i*56,38,mu)});
 T1('Progress',80,H-50,32,mu);return cv}
function wkShare(mon){var cv=wkImg(mon);cv.toBlob(function(b){if(!b)return;var f=new File([b],'week.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){});return}}catch(e){}
 var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='week.png';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500);toast(T('wk_img'))},'image/png')}
var _sh25=setHtml;setHtml=function(){var h=_sh25.apply(this,arguments);if(UI.dvp&&fbOwner())return h;
 if(UI.sgp!=null||UI.hs)return h;var c=wkCard();if(!c)return h;try{var t=document.createElement('div');t.innerHTML=h;var f=t.querySelector('.card');if(f){f.insertAdjacentHTML('afterend',c);return t.innerHTML}}catch(e){}return h};
var _xa25=xAct;xAct=function(a,D2,b){
 if(a==='wkopen'){var mon=wkRange(!!(D2&&D2.f))||wkRange(true);wkTrack();modal(wkHtml(mon));return 1}
 if(a==='wkshare'){wkShare(D2.m);return 1}
 return _xa25.apply(this,arguments)};
/* --- календарь: занятость, конфликты, «свободен ли я», сводка дня --- */
(function(){var A={
ru:{c2_free:'Свободен ли я',fr_t:'Свободен ли я',fr_d:'Дата',fr_from:'С',fr_to:'До',fr_yes:'Свободен',fr_no:'Занят',fr_busy:'Занято',fr_wins:'Свободные окна',fr_none:'Свободных окон нет',fr_week:'Неделя',fr_allday:'весь день',fr_h:'Занятым считаются события с временем (с дорогой), события на весь день, кроме категории «Личное», и задачи с временем.',cf_t:'Пересечение',c2_next:'Ближайшее: {0} · {1}',c2_leave:'выезжать в {0}',c2_tom:'Завтра: {0}',c2_confn:'Пересечение с «{0}»'},
en:{c2_free:'Am I free',fr_t:'Am I free',fr_d:'Date',fr_from:'From',fr_to:'To',fr_yes:'Free',fr_no:'Busy',fr_busy:'Busy',fr_wins:'Free windows',fr_none:'No free windows',fr_week:'Week',fr_allday:'all day',fr_h:'Busy means events with a time (including travel), all-day events except “Personal”, and timed tasks.',cf_t:'Overlap',c2_next:'Next: {0} · {1}',c2_leave:'leave at {0}',c2_tom:'Tomorrow: {0}',c2_confn:'Overlaps with “{0}”'},
uk:{c2_free:'Чи вільний я',fr_t:'Чи вільний я',fr_d:'Дата',fr_from:'З',fr_to:'До',fr_yes:'Вільний',fr_no:'Зайнятий',fr_busy:'Зайнято',fr_wins:'Вільні вікна',fr_none:'Вільних вікон немає',fr_week:'Тиждень',fr_allday:'увесь день',fr_h:'Зайнятими вважаються події з часом (з дорогою), події на весь день, окрім категорії «Особисте», та завдання з часом.',cf_t:'Перетин',c2_next:'Найближче: {0} · {1}',c2_leave:'виїжджати о {0}',c2_tom:'Завтра: {0}',c2_confn:'Перетин із «{0}»'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
P.hoursx=P.hoursx||'';
function bzIv(d){var L=[];evOcc(d).forEach(function(o){var e=o.e;if(e.at&&o.f){var s=m2(e.at)-(+e.tv||0),en=(e.to&&o.n===1&&m2(e.to)>m2(e.at)?m2(e.to):m2(e.at)+60)+(+e.ta||0);L.push({s:Math.max(0,s),e:Math.min(1440,en),n:e.n,k:'ev'})}
  else if(e.cat!=='personal')L.push({s:0,e:1440,n:e.n,k:'ev',ad:1})});
 (S.today||[]).filter(function(t){return t.day===d&&t.at&&!tdn(t)}).forEach(function(t){var s=m2(t.at),en=tEnd(t);if(s!=null)L.push({s:s,e:Math.min(1440,en),n:t.name,k:'tk'})});
 return L.sort(function(a,b){return a.s-b.s})}
function bzConf(d){var L=bzIv(d).filter(function(x){return!x.ad}),o=[];for(var i=0;i<L.length;i++)for(var j=i+1;j<L.length;j++)if(L[j].s<L[i].e&&L[i].s<L[j].e&&(L[i].k==='ev'||L[j].k==='ev'))o.push([L[i].n,L[j].n]);return o}
function bzFree(d,a0,b0){var L=bzIv(d),m=[];L.forEach(function(x){if(m.length&&x.s<=m[m.length-1][1])m[m.length-1][1]=Math.max(m[m.length-1][1],x.e);else m.push([x.s,x.e])});
 var w=[],cur=a0;m.forEach(function(x){if(x[1]<=a0||x[0]>=b0)return;if(x[0]>cur)w.push([cur,Math.min(x[0],b0)]);cur=Math.max(cur,x[1])});if(cur<b0)w.push([cur,b0]);return{busy:m,win:w.filter(function(x){return x[1]-x[0]>=30})}}
function bzT(m){return p2(Math.floor(m/60))+':'+p2(m%60)}
function c2digest(){try{var dk=dayKey(),n=nowM(),L=evOcc(dk).filter(function(o){return o.e.at&&o.f}).map(function(o){return o.e}).sort(function(a,b){return m2(a.at)-m2(b.at)}),nx=L.find(function(e){return m2(e.at)>=n}),h='';
 if(nx){h+='<div style="padding:4px 0 6px"><b style="font-weight:500">'+T('c2_next',nx.at,esc(nx.n))+'</b>'+(+nx.tv?'<span class="muted small" style="display:block">'+T('c2_leave',bzT(m2(nx.at)-nx.tv))+'</span>':'')+'</div>'}
 var cf=bzConf(dk);if(cf.length)h+='<div class="small" style="color:var(--drd);padding:0 0 6px">'+T('cf_t')+': '+esc(cf[0][0])+' / '+esc(cf[0][1])+'</div>';
 var tm=evOcc(c2add(dk,1)).filter(function(o){return o.e.at&&o.f}).map(function(o){return o.e}).sort(function(a,b){return m2(a.at)-m2(b.at)})[0];if(tm)h+='<div class="muted small" style="padding:0 0 6px">'+T('c2_tom',tm.at+' '+esc(tm.n))+'</div>';return h}catch(e){return''}}
function frHtml(){var u=UI.fr=UI.fr||{d:CAL.sel||dayKey(),a:'10:00',b:'12:00'},a=m2(u.a),b=m2(u.b),h='<h2 style="margin:0 30px 8px 0">'+T('fr_t')+'</h2>'
 +'<div class="c2r"><span class="c2l">'+T('fr_d')+'</span><input type="date" class="fi" id="frd" value="'+u.d+'"></div><div class="c2r"><span class="c2l">'+T('fr_from')+'</span><input type="time" class="fi" id="fra" value="'+u.a+'"><span class="muted">'+T('fr_to')+'</span><input type="time" class="fi" id="frb" value="'+u.b+'"></div>';
 var iv=bzIv(u.d),hit=iv.filter(function(x){return x.s<b&&a<x.e});
 h+=hit.length?'<div style="margin:8px 0"><b style="color:var(--drd)">'+T('fr_no')+'</b>'+hit.map(function(x){return'<div class="muted small">'+esc(x.n)+' · '+(x.ad?T('fr_allday'):bzT(x.s)+'–'+bzT(x.e))+'</div>'}).join('')+'</div>':'<div style="margin:8px 0"><b style="color:var(--dgn)">'+T('fr_yes')+'</b></div>';
 var f=bzFree(u.d,480,1320);h+='<div class="muted small" style="margin:10px 0 2px">'+T('fr_wins')+' · 08:00–22:00</div>'+(f.win.length?f.win.map(function(w){return'<span class="chp" style="margin:2px 4px 2px 0;display:inline-block">'+bzT(w[0])+'–'+bzT(w[1])+'</span>'}).join(''):'<div class="muted small">'+T('fr_none')+'</div>');
 var mon=c2wk(u.d);h+='<div class="muted small" style="margin:14px 0 4px">'+T('fr_week')+'</div>';
 for(var i=0;i<7;i++){var d=c2add(mon,i),ivs=bzIv(d),full=ivs.some(function(x){return x.ad});h+='<div data-act="frd" data-d="'+d+'" style="display:flex;align-items:center;gap:8px;padding:3px 0;cursor:pointer"><span class="muted small" style="width:34px">'+c2wd(new Date(d+'T12:00:00').getDay(),'short')+' '+d.slice(8)+'</span><div style="flex:1;height:10px;border-radius:5px;background:var(--tr);position:relative;overflow:hidden">'+(full?'<i style="position:absolute;inset:0;background:var(--ac)"></i>':ivs.map(function(x){var l=Math.max(0,(x.s-480)/840*100),w=Math.min(100-l,(x.e-Math.max(x.s,480))/840*100);return w>0?'<i style="position:absolute;top:0;bottom:0;left:'+l+'%;width:'+w+'%;background:var(--ac)"></i>':''}).join(''))+'</div></div>'}
 return h+'<p class="muted small" style="margin-top:10px">'+T('fr_h')+'</p>'}
function frShow(){var h=frHtml();if(document.querySelector('#modal .dlg'))modalUpd(h);else modal(h)}
function frRead(){var u=UI.fr;if(!u)return;var g=function(i){var x=document.getElementById(i);return x?x.value:null},v;if((v=g('frd')))u.d=v;if((v=g('fra')))u.a=v;if((v=g('frb')))u.b=v}
document.addEventListener('change',function(e){var t=e.target;if(t&&/^fr[dab]$/.test(t.id||'')&&UI.fr){frRead();frShow()}},true);
var _c2h26=c2head;c2head=function(){var h=_c2h26.apply(this,arguments);return h.replace('<button class="icon" data-act="c2lay"',ib('c2free','hours','',T('c2_free'))+'<button class="icon" data-act="c2lay"')};
var _c2dv26=c2dayView;c2dayView=function(d){var h=_c2dv26.apply(this,arguments);try{var cf=bzConf(d);if(cf.length)h='<div class="card" style="padding:10px 14px;border:1px solid var(--drd)"><b style="color:var(--drd);font-weight:500">'+T('cf_t')+'</b>'+cf.slice(0,3).map(function(x){return'<div class="small">'+esc(x[0])+' / '+esc(x[1])+'</div>'}).join('')+'</div>'+h}catch(e){}return h};
var _xa26=xAct;xAct=function(a,D2,b){
 if(a==='c2free'){UI.fr=null;frShow();return 1}
 if(a==='frd'){frRead();UI.fr.d=D2.d;frShow();return 1}
 return _xa26.apply(this,arguments)};
var _c2sv26=c2save;c2save=function(){var e=UI.evd,pre=null;try{c2read();if(e&&e.n.trim()&&!e.ad&&e.at){var id=e.i0,iv0={s:m2(e.at)-(+e.tv||0),e:(e.to&&m2(e.to)>m2(e.at)?m2(e.to):m2(e.at)+60)+(+e.ta||0)};pre=bzIv(e.d).filter(function(x){return x.k==='ev'&&!x.ad&&x.s<iv0.e&&iv0.s<x.e&&x.n!==e.n})}}catch(x){}
 var r=_c2sv26.apply(this,arguments);if(pre&&pre.length)setTimeout(function(){toast(T('c2_confn',pre[0].n))},400);return r};
/* --- долгое нажатие на нижнее меню (как реакции в Telegram) --- */
var LPM={proj:[['listr','nvp','lp_p'],['bulb','nvi','lp_i']],set:[['gear','lpset','lp_s'],['chat','hchat','lp_c'],['bell','lpnf','lp_n']]};
(function(){var A={ru:{lp_p:'Проекты',lp_i:'Идеи',lp_s:'Настройки',lp_c:'Чат',lp_n:'Уведомления'},en:{lp_p:'Projects',lp_i:'Ideas',lp_s:'Settings',lp_c:'Chat',lp_n:'Notifications'},uk:{lp_p:'Проєкти',lp_i:'Ідеї',lp_s:'Налаштування',lp_c:'Чат',lp_n:'Сповіщення'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
var LP={t:0,on:0,x:0,y:0,hov:null,sup:0,fs:0};
function lpMem(){try{return localStorage.getItem('pr_nvp')==='ideas'?'ideas':'proj'}catch(e){return'proj'}}
function lpSetMem(v){try{localStorage.setItem('pr_nvp',v)}catch(e){}}
function lpClose(){clearTimeout(LP.fs);document.querySelectorAll('#lpm').forEach(function(n){n.remove()});LP.on=0;LP.hov=null}
function lpHit(x,y){var r=null;document.querySelectorAll('#lpm button').forEach(function(b){var q=b.getBoundingClientRect(),ok=!r&&x>=q.left-4&&x<=q.right+4&&y<=q.bottom+14&&y>=q.top-60;b.classList.toggle('on',ok);if(ok)r=b});LP.hov=r;return r}
function lpOpen(btn){var v=btn.getAttribute('data-v'),L=LPM[v];if(!L)return;lpClose();var q=btn.getBoundingClientRect(),h=document.createElement('div');h.id='lpm';
 h.innerHTML=L.map(function(x){return'<button data-lp="'+x[1]+'" aria-label="'+esc(T(x[2]))+'">'+I(x[0],26)+'</button>'}).join('');document.body.appendChild(h);LP.on=1;
 var w=h.offsetWidth,l=Math.min(innerWidth-w-8,Math.max(8,q.left+q.width/2-w/2));h.style.left=l+'px';h.style.bottom=(innerHeight-q.top+14)+'px';try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
 LP.fs=setTimeout(lpClose,8000)}
(function(){var st=document.createElement('style');st.textContent='#lpm{position:fixed;z-index:60;display:flex;gap:6px;padding:8px;border-radius:26px;background:color-mix(in srgb,var(--cd) 94%,transparent);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid var(--bd);box-shadow:0 14px 34px rgba(0,0,0,.3);pointer-events:none}#lpm button{width:50px;height:50px;border-radius:18px;display:flex;align-items:center;justify-content:center;color:var(--tx);transition:transform .12s,background .12s;pointer-events:none}#lpm button.on{background:color-mix(in srgb,var(--ac) 20%,transparent);color:var(--ac);transform:translateY(-8px) scale(1.25)}#nav button{touch-action:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}';document.head.appendChild(st)})();
document.addEventListener('pointerdown',function(e){LP.sup=0;if(LP.on)lpClose();var b=e.target.closest&&e.target.closest('#nav button[data-v]');if(!b||!LPM[b.getAttribute('data-v')])return;LP.x=e.clientX;LP.y=e.clientY;clearTimeout(LP.t);LP.t=setTimeout(function(){lpOpen(b)},380)},true);
document.addEventListener('pointermove',function(e){if(LP.on){lpHit(e.clientX,e.clientY);e.preventDefault()}else if(LP.t&&(Math.abs(e.clientX-LP.x)>10||Math.abs(e.clientY-LP.y)>10)){clearTimeout(LP.t);LP.t=0}},true);
function lpEnd(e,cancel){clearTimeout(LP.t);LP.t=0;if(!LP.on)return;var a=null;if(!cancel){var h=(e&&e.clientX!=null?lpHit(e.clientX,e.clientY):null)||LP.hov;if(h)a=h.getAttribute('data-lp')}LP.sup=Date.now();lpClose();if(a)setTimeout(function(){lpRun(a)},0)}
['pointerup','mouseup','touchend'].forEach(function(n){document.addEventListener(n,function(e){lpEnd(n==='touchend'?null:e,false)},true)});
['pointercancel','touchcancel'].forEach(function(n){document.addEventListener(n,function(e){lpEnd(e,true)},true)});window.addEventListener('blur',function(e){if(e.target===window)lpEnd(e,true)});
document.addEventListener('visibilitychange',function(){lpClose()});
document.addEventListener('click',function(e){if(LP.sup&&Date.now()-LP.sup<600){LP.sup=0;e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('#nav'))e.preventDefault();if(LP.on)lpClose()},true);
function lpRun(a){if(a==='lpset'){setSec('set');return}if(a==='lpnf'){setSec('set');try{nfOpen('n')}catch(e){}return}xAct(a,{})}
/* вкладка «Проекты» запоминает, где ты был: проекты или идеи */
var _lps=setSec;setSec=function(v){if(v==='proj'||v==='ideas')lpSetMem(v);return _lps.apply(this,arguments)};
var _lpr=render;render=function(){var r=_lpr.apply(this,arguments);try{var m=lpMem();document.querySelectorAll('#nav button').forEach(function(b){var t=b.getAttribute('title');if(t){b.setAttribute('aria-label',t);b.removeAttribute('title')}if(b.getAttribute('data-v')==='proj'){var ic=m==='ideas'?'bulb':'listr';if(b.getAttribute('data-ic')!==ic){b.setAttribute('data-ic',ic);b.innerHTML=I(ic,23)}}})}catch(e){}return r};
var _lpx=xAct;xAct=function(a,D2,b){if(a==='sec'&&D2&&D2.v==='proj'&&!wide()&&lpMem()==='ideas'&&!PR.nonav&&!(b&&b.closest&&b.closest('#side,#rail'))){if(sec==='ideas')scrollTo(0,0);else _lpx('nvi',{});return 1}return _lpx.apply(this,arguments)};
/* --- правка задач прямо в полноэкранном фокусе --- */
P.fcu='<path d="M6 15l6-6 6 6"/>';P.fcd='<path d="M6 9l6 6 6-6"/>';
(function(){var A={ru:{fc_ed:'Править задачи',fc_newsub:'Новая подзадача',fc_newtask:'Новая задача',fc_del:'Удалить насовсем',fc_rmf:'Убрать из фокуса'},en:{fc_ed:'Edit tasks',fc_newsub:'New subtask',fc_newtask:'New task',fc_del:'Delete for good',fc_rmf:'Remove from focus'},uk:{fc_ed:'Редагувати завдання',fc_newsub:'Нова підзадача',fc_newtask:'Нова задача',fc_del:'Видалити назавжди',fc_rmf:'Прибрати з фокусу'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
(function(){var st=document.createElement('style');st.textContent='.fcen{text-decoration:underline dotted;text-underline-offset:3px;cursor:text}.fcnw{padding:2px 0}.fcnw input,.fcrn{width:100%;font-size:16px;min-width:0;flex:1}.fcer{flex-wrap:wrap!important;row-gap:4px}.fcer>.fcin{flex:1 1 0!important;min-width:0;white-space:normal!important}.fcer .fcctl{flex:1 1 100%;display:flex;align-items:center;justify-content:flex-end;gap:2px}.fcer .fcctl .icon{width:32px;height:32px;flex:none;opacity:.75}.fcer .fcctl .icon svg{width:17px;height:17px}.fcer .fcctl input[type=checkbox]{margin-right:auto}.fcer>.grip{width:22px;height:30px;flex:none;opacity:.6}.fcgh .fce{width:30px;height:30px;flex:none}#fcbt .icon.on.fced{background:var(--ac);color:#fff}';document.head.appendChild(st)})();
function fcEdOn(){return!!(UI.fced&&FC)}
function fcEdBtn(k,ic,lbl,at){return ib(k,ic,at,lbl,'fce')}
function fcNew(k){return'<div class="fcir fcnw"><input class="fi fcni" data-k="'+k+'" placeholder="'+esc(T(k?'fc_newsub':'fc_newtask'))+'" enterkeyhint="done" autocomplete="off"></div>'}
function fcLoc(id){var r=null;S.projects.forEach(function(p){p.stages.forEach(function(s){if(s.id===id)r={p:p,s:s};(s.tasks||[]).forEach(function(t){if(t.id===id)r={p:p,s:s,t:t}})})});return r}
var _fcRowH26=fcRowH;fcRowH=function(q,i){if(!fcEdOn())return _fcRowH26.apply(this,arguments);var r=fcFind(q);if(!r)return _fcRowH26.apply(this,arguments);var o=r.o,leaf=!(o.tasks&&o.tasks.length),sl=leaf&&o.m==='slider',p=fcPct(r),dg='',gr='';
 if(q.gk){var pf=fcFind({k:q.gk});if(r.k==='u'&&pf)dg=' data-dg="k|'+q.gk+'" data-di="'+pf.o.tasks.indexOf(o)+'"';else if(r.k==='k'){var lc=fcLoc(o.id);if(lc)dg=' data-dg="t|'+lc.p.id+'|'+lc.s.id+'" data-di="'+o.id+'"'}if(dg)gr='<button class="grip">'+I('grip',16)+'</button>'}
 var h='<div class="fcir fcer"'+dg+'>'+gr+'<span class="fcin fcen" data-act="fcren" data-i="'+i+'">'+esc(q.n)+'</span>';
 if(sl)h+='<div class="rw" style="flex:1 1 100%"><input type="range" class="fcsl" data-i="'+i+'" min="0" max="100" step="5" value="'+p+'" style="--p:'+p+'%"><div class="rt10"></div></div>';
 h+='<div class="fcctl">'+(leaf&&!sl?'<input type="checkbox" class="fcik" data-i="'+i+'"'+(p>=100?' checked':'')+'>':'')+(sl?'<b style="margin-right:auto">'+p+'%</b>':'');
 if(leaf)h+=ib('fctm',sl?'sl':'ck','data-i="'+i+'"',T('type'));
 h+=ib('fcw','wt'+(o.w||2),'data-i="'+i+'"',T('wt_'+(o.w||2)));
 if(!q.gk&&r.k==='t')h+=ib('fcsa','plus','data-k="'+o.id+'"',T('fc_newsub'));
 h+=ib('fcdel','trash','data-i="'+i+'"',T('fc_del'))+ib('fcrm','x','data-i="'+i+'"',T('fc_rmf'))+'</div></div>';
 return h+(!q.gk&&UI.fcsa===q.k?fcNew(q.k):'')};
var _fcIH26=fcItHtml;fcItHtml=function(L){if(!fcEdOn())return _fcIH26.apply(this,arguments);var h='';fcGrp(L).forEach(function(G){if(!G.g){G.a.forEach(function(z){h+=fcRowH(z[0],z[1])});return}var sum=0,gk=G.a[0][0].gk||'',gf=gk&&fcFind({k:gk});var sw=0;G.a.forEach(function(z){var r=fcFind(z[0]),w=r?tww(r.o):2;sw+=w;sum+=w*(r?fcPct(r):(z[0].p||0))});var p=Math.round(sum/(sw||1)),isT=gf&&gf.k==='t',wk=isT&&!(gf.o.tasks||[]).some(function(u){return u.w});
 h+='<div class="fcg"><div class="fcgh"><span class="fcin'+(gk?' fcen':'')+'"'+(gk?' data-act="fcren" data-g="'+gk+'"':'')+'>'+esc(G.g)+'</span>'+(wk?ib('fcw','wt'+(gf.o.w||2),'data-g="'+gk+'"',T('wt_'+(gf.o.w||2)),'fce'):'')+(isT?ib('fcdel','trash','data-g="'+gk+'"',T('fc_del'),'fce'):'')+'<i class="fcib"><b style="width:'+p+'%"></b></i><b>'+p+'%</b></div>'+G.a.map(function(z){return fcRowH(z[0],z[1])}).join('')+(gk?fcNew(gk):'')+'</div>'});
 return h+fcNew('')};
var _fcDr26=fcDraw;fcDraw=function(){var r=_fcDr26.apply(this,arguments);try{var b=$('fcbt');if(b&&!b.querySelector('[data-act=fced]'))b.insertAdjacentHTML('afterbegin',ib('fced','pen','',T('fc_ed'),(UI.fced?'on ':'')+'fced'))}catch(e){}return r};
function fcRedraw(foc){var c=$('fcit');if(foc&&c){fcNorm();var h=fcItAll();c.dataset.h=h;c.innerHTML=h;var n=c.querySelector('.fcni:focus')||c.querySelector('.fcni[data-k="'+(UI.fcsa||'')+'"]');if(n)n.focus();return}var ae=document.activeElement;if(c&&ae&&c.contains(ae)&&!ae.classList.contains('fcrn')&&ae.blur)ae.blur();if(c)c.dataset.h='';fcItUpd()}
function fcAddSub(k,v){if(!k){var id=uid();mut(function(){newItem({id:id,name:v.slice(0,200),done:false,m:'check',grp:'',day:dayKey()})},'h_td',[v]);if(FC&&FC.it)FC.it.push({k:id,n:v.slice(0,200),p:0});fcNorm();fcSave();try{fcSync()}catch(e){}return}
 var f=fcFind({k:k});if(!f||!v)return;var o=f.o,u={id:uid(),name:v.slice(0,200),m:'check',d:false,v:0};mut(function(){o.tasks=o.tasks||[];o.tasks.push(u)},'h_td',[v]);
 if(FC&&FC.it&&FC.it.some(function(q){return q.gk===k}))FC.it.push({k:u.id,n:u.name,p:0,g:o.name,gk:k});fcNorm();fcSave();try{fcSync()}catch(e){}}
function fcDelObj(id){var f=fcFind({k:id});if(!f)return;var o=f.o,ids={};ids[id]=1;(o.tasks||[]).forEach(function(u){ids[u.id]=1});
 mut(function(){if(f.k==='t')S.today=S.today.filter(function(x){return x!==o});else{var par=null;S.today.forEach(function(t){if((t.tasks||[]).indexOf(o)>-1)par=t.tasks});S.projects.forEach(function(p){p.stages.forEach(function(s){if((s.tasks||[]).indexOf(o)>-1)par=s.tasks})});if(par)par.splice(par.indexOf(o),1)}},'h_del',[o.name]);
 if(FC&&FC.it)FC.it=FC.it.filter(function(q){return!ids[q.k]&&!(q.gk&&ids[q.gk])});fcSave();try{fcSync()}catch(e){}fcRedraw()}
document.addEventListener('keydown',function(e){var t=e.target;if(!t||!t.classList)return;if(t.classList.contains('fcni')){if(e.key==='Enter'){e.preventDefault();var v=t.value.trim();if(v){var k=t.dataset.k;fcAddSub(k,v);UI.fcsa=k||null;fcRedraw(true);var ni=document.querySelector('#fcit .fcni[data-k="'+k+'"]');if(ni)ni.focus()}}else if(e.key==='Escape'){UI.fcsa=null;t.value='';t.blur()}}else if(t.classList.contains('fcrn')){if(e.key==='Enter'){e.preventDefault();t.blur()}else if(e.key==='Escape'){t.dataset.x='1';t.blur()}}},true);
document.addEventListener('focusout',function(e){var t=e.target;if(!t||!t.classList)return;if(t.classList.contains('fcni')){if(t.dataset.k){setTimeout(function(){var a=document.activeElement;if(!a||!a.classList||!a.classList.contains('fcni')){UI.fcsa=null;fcRedraw()}},60)}}
 else if(t.classList.contains('fcrn')){var f=fcFind({k:t.dataset.k}),v=t.value.trim();if(f&&v&&!t.dataset.x&&v!==f.o.name){mut(function(){f.o.name=v.slice(0,200)},'h_edit');try{fcSync()}catch(x){}}setTimeout(function(){fcRedraw()},30)}},true);
var _fcx26=xAct;xAct=function(a,D2,b){
 if(a==='fced'){UI.fced=!UI.fced;UI.fcsa=null;if(b&&b.classList)b.classList.toggle('on',!!UI.fced);fcRedraw();return 1}
 if(a==='fcsa'){UI.fcsa=D2.k;fcRedraw(true);return 1}
 if(a==='fcren'){var q=D2.g?{k:D2.g}:(fcItCur()||[])[+D2.i],f=q&&fcFind(q);if(!f||!b)return 1;var inp=document.createElement('input');inp.className='fi fcrn';inp.value=f.o.name;inp.dataset.k=f.o.id;b.replaceWith(inp);inp.focus();inp.select();return 1}
 if(a==='fcw'){var q3=D2.g?{k:D2.g}:(fcItCur()||[])[+D2.i],f3=q3&&fcFind(q3),be=b&&b.closest?b.closest('[data-act=fcw]'):b;if(f3&&be)wtPop(be,[1,2,3].map(function(n){return{n:n,on:(f3.o.w||2)===n,go:function(){mut(function(){f3.o.w=n},'h_edit',[T('wt_t')]);try{fcSync()}catch(e){}fcRedraw()}}}));return 1}
 if(a==='fctm'){var q4=(fcItCur()||[])[+D2.i],f4=q4&&fcFind(q4);if(f4){mut(function(){f4.o.m=f4.o.m==='slider'?'check':'slider'},'h_edit');try{fcSync()}catch(e){}fcRedraw()}return 1}
 if(a==='fcdel'){var q5=D2.g?{k:D2.g}:(fcItCur()||[])[+D2.i];if(q5&&q5.k)fcDelObj(q5.k);else if(q5){var f5=fcFind(q5);if(f5)fcDelObj(f5.o.id)}return 1}
 return _fcx26.apply(this,arguments)};
var _fcR27=render;render=function(){var r=_fcR27.apply(this,arguments);try{if(fcEdOn()&&$('fcit')){var ae=document.activeElement;if(!(ae&&ae.classList&&(ae.classList.contains('fcni')||ae.classList.contains('fcrn')))){var c=$('fcit');fcNorm();var h=fcItAll();if(c.dataset.h!==h){c.dataset.h=h;c.innerHTML=h}}}}catch(e){}return r};
/* перетаскивание подзадач внутри задачи (раньше порядок подзадач не сохранялся) */
var _ro26=reorder;reorder=function(g,order){if(g.indexOf('k|')===0){var it=S.today.find(function(x){return x.id===g.slice(2)});if(it&&it.tasks){var L=it.tasks,idx=order.map(Number).filter(function(i){return L[i]}),pos=idx.slice().sort(function(x,y){return x-y}),N=L.slice();pos.forEach(function(ps,k){N[ps]=L[idx[k]]});it.tasks=N}return}return _ro26.apply(this,arguments)};
/* фокус в одиночку: задачи обычного размера по центру правой половины, много задач занимают всю высоту */
(function(){var st=document.createElement('style');st.textContent='#fcv .fcrt:has(#fcfi:empty) #fcpm .fcit,#fcv .fcrt:has(#fcfi:empty) #fcpm .fcit:has(.fcg:nth-child(2)),#fcv .fcrt:has(#fcfi:empty) #fcpm .fcit:has(.fcir:nth-child(4)){flex:0 1 auto!important;justify-content:flex-start!important}#fcv .fcrt:has(#fcfi:empty) #fcpm .fcg{flex:0 0 auto!important;justify-content:flex-start!important}#fcv .fcrt:has(#fcfi:empty) #fcpm .fcg>.fcir,#fcv .fcrt:has(#fcfi:empty) #fcpm .fcit>.fcir{flex:0 0 auto!important;min-height:0!important}';document.head.appendChild(st)})();
/* фокус: после галочки или ползунка сразу обновляем полосу задачи */
document.addEventListener('change',function(e){var t=e.target;if(!t||!t.classList||!(t.classList.contains('fcik')||t.classList.contains('fcsl')))return;setTimeout(function(){try{var c=$('fcit');if(!c)return;if(typeof fcNorm==='function')fcNorm();var h=fcItAll();if(c.dataset.h!==h){c.dataset.h=h;c.innerHTML=h}}catch(x){}},30)});

/* поле новой подзадачи занимает всю ширину карточки */
(function(){var st=document.createElement('style');st.textContent='.ti>.arow{flex:1 1 100%;width:100%;box-sizing:border-box}';document.head.appendChild(st)})();
/* меню веса должно быть видно и поверх полноэкранного фокуса */
(function(){var st=document.createElement('style');st.textContent='body:has(#fcv[style*="flex"])>#wtpop:not(#a1):not(#a2):not(#a3):not(#a4):not(#a5){visibility:visible!important}';document.head.appendChild(st)})();

/* процент задачи в фокусе учитывает вес подзадач */
var _fcPct27=fcPct;fcPct=function(r){var o=r.o;if(o&&o.tasks&&o.tasks.length&&r.k==='t')return tpr(o);return _fcPct27.apply(this,arguments)};
/* --- «Начало работы»: подсказка для новых пользователей с галочками, которые ставятся сами --- */
(function(){var A={
ru:{gs_t:'Начало работы',gs_s:'Главное в приложении',gs_hide:'Скрыть',gs_all:'Ты освоил все основные возможности',gs_off:'Подсказки скрыты. Вернуть их можно в настройках, в разделе «Аккаунт и помощь»',gs_back:'Подсказки «Начало работы»',gs_back_d:'Показать список главных возможностей',gs_nt:'Сначала добавь задачу',
gs_t1:'Добавь первую задачу',gs_d1:'Впиши дело на сегодня в поле внизу',gs_t2:'Разбей задачу на подзадачи',gs_d2:'У задачи появится поле для подзадачи',gs_t3:'Создай проект с этапами',gs_d3:'Для больших дел: этапы, дедлайны и общий процент',gs_t4:'Запусти фокус',gs_d4:'Таймер на задачи, можно вдвоём с другом',gs_t5:'Управляй голосом',gs_d5:'Нажми микрофон и скажи, что добавить или поменять',gs_t6:'Добавь событие в календарь',gs_d6:'Со временем, местом и временем на дорогу',gs_t7:'Позови друга',gs_d7:'Общий прогресс, чат и фокус вдвоём'},
en:{gs_t:'Getting started',gs_s:'The main features',gs_hide:'Hide',gs_all:'You have tried all the main features',gs_off:'Hints hidden. You can bring them back in Settings, under Account and help',gs_back:'Getting started hints',gs_back_d:'Show the list of main features',gs_nt:'Add a task first',
gs_t1:'Add your first task',gs_d1:'Type something to do today in the field below',gs_t2:'Split a task into subtasks',gs_d2:'The task gets a field for a subtask',gs_t3:'Create a project with stages',gs_d3:'For big things: stages, deadlines and overall progress',gs_t4:'Start a focus session',gs_d4:'A timer for tasks, you can do it with a friend',gs_t5:'Use your voice',gs_d5:'Tap the microphone and say what to add or change',gs_t6:'Add a calendar event',gs_d6:'With time, place and travel time',gs_t7:'Invite a friend',gs_d7:'Shared progress, chat and focus together'},
uk:{gs_t:'Початок роботи',gs_s:'Головне в застосунку',gs_hide:'Сховати',gs_all:'Ти освоїв усі основні можливості',gs_off:'Підказки сховано. Повернути їх можна в налаштуваннях, у розділі «Акаунт і допомога»',gs_back:'Підказки «Початок роботи»',gs_back_d:'Показати список головних можливостей',gs_nt:'Спочатку додай завдання',
gs_t1:'Додай перше завдання',gs_d1:'Впиши справу на сьогодні в поле внизу',gs_t2:'Розбий завдання на підзавдання',gs_d2:'У завдання з’явиться поле для підзавдання',gs_t3:'Створи проєкт з етапами',gs_d3:'Для великих справ: етапи, дедлайни й загальний відсоток',gs_t4:'Запусти фокус',gs_d4:'Таймер на завдання, можна вдвох з другом',gs_t5:'Керуй голосом',gs_d5:'Натисни мікрофон і скажи, що додати чи змінити',gs_t6:'Додай подію в календар',gs_d6:'З часом, місцем і часом на дорогу',gs_t7:'Запроси друга',gs_d7:'Спільний прогрес, чат і фокус удвох'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
var GSS=[
 {k:'t',ic:'plus',done:function(){return(S.today||[]).length>0}},
 {k:'sub',ic:'listr',done:function(){return(S.today||[]).some(function(t){return t.tasks&&t.tasks.length})}},
 {k:'p',ic:'list',done:function(){return(S.projects||[]).some(function(p){return p.stages&&p.stages.length})}},
 {k:'fc',ic:'timer',done:function(){return!!(PR.fcs&&Object.keys(PR.fcs).length)}},
 {k:'vc',ic:'mic',done:function(){return false}},
 {k:'ev',ic:'cal',done:function(){return(S.ev||[]).length>0}},
 {k:'fr',ic:'users',done:function(){try{return FU.some(function(u){return u.st==='friend'})}catch(e){return false}}}];
function gsMark(k){PR.gs=PR.gs||{};PR.gs.d=PR.gs.d||{};if(!PR.gs.d[k]){PR.gs.d[k]=1;try{sp()}catch(e){}}}
function gsSync(){PR.gs=PR.gs||{};PR.gs.d=PR.gs.d||{};var ch=false;GSS.forEach(function(s){if(!PR.gs.d[s.k]&&s.done()){PR.gs.d[s.k]=1;ch=true}});if(ch){try{sp()}catch(e){}}return GSS.filter(function(s){return PR.gs.d[s.k]}).length}
function gsRing(n,t){var r=15,c=2*Math.PI*r;return'<svg viewBox="0 0 40 40" width="44" height="44" style="flex:none"><circle cx="20" cy="20" r="'+r+'" fill="none" stroke="var(--tr)" stroke-width="4"/><circle cx="20" cy="20" r="'+r+'" fill="none" stroke="var(--ac)" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(c*n/t).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 20 20)"/><text x="20" y="24.5" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">'+n+'/'+t+'</text></svg>'}
function gsCard(){try{PR.gs=PR.gs||{};if(PR.gs.off)return'';var n=gsSync(),t=GSS.length;if(n>=t){if(!PR.gs.fin){PR.gs.fin=1;try{sp()}catch(e){}setTimeout(function(){toast(T('gs_all'))},300)}return''}
 var open=UI.gsx!==undefined?UI.gsx:n<2,cur=true,h='<div class="card gs"><div class="gsh" data-act="gstog">'+gsRing(n,t)+'<div style="flex:1;min-width:0"><b>'+T('gs_t')+'</b></div>'+ib('gsoff','x','',T('gs_hide'))+'<span class="gsc">'+I(open?'cu':'cd',16)+'</span></div>';
 if(open)h+='<div class="gsl">'+GSS.map(function(s,i){var d=!!PR.gs.d[s.k],c=!d&&cur;if(c)cur=false;return'<div class="gsr'+(d?' dn':'')+(c?' cur':'')+'" data-act="gsgo" data-k="'+s.k+'"><span class="gsi">'+I(s.ic,22)+'</span><span style="flex:1;min-width:0"><b>'+(i+1)+'. '+T('gs_t'+(i+1))+'</b><span class="muted small" style="display:block">'+T('gs_d'+(i+1))+'</span></span>'+(d?'<span class="gsk">'+I('check',20)+'</span>':'')+'</div>'}).join('')+'</div>';
 return h+'</div>'}catch(e){return''}}
(function(){var st=document.createElement('style');st.textContent='.gs{padding:10px 12px}.gsh{display:flex;align-items:center;gap:12px;cursor:pointer}.gsh .icon{width:32px;height:32px;flex:none;opacity:.6}.gsc{opacity:.6;display:flex}.gsl{margin-top:8px;display:flex;flex-direction:column;gap:2px}.gsr{display:flex;align-items:center;gap:12px;padding:8px;border-radius:16px;cursor:pointer}.gsr.cur{background:var(--tr)}.gsr.dn{opacity:.5}.gsr.dn b{font-weight:400}.gsi{width:44px;height:44px;border-radius:13px;background:var(--tr);display:flex;align-items:center;justify-content:center;flex:none}.gsr.cur .gsi{background:color-mix(in srgb,var(--ac) 20%,transparent);color:var(--ac)}.gsk{color:var(--ac);display:flex}';document.head.appendChild(st)})();
var _tdgs=todayHtml;todayHtml=function(){var h=_tdgs.apply(this,arguments);try{var c=gsCard();if(!c)return h;var t=document.createElement('div');t.innerHTML=h;var f=t.querySelector('.card'),tp=t.querySelector('.top.stk,.top');if(f)f.insertAdjacentHTML('beforebegin',c);else if(tp)tp.insertAdjacentHTML('afterend',c);else t.insertAdjacentHTML('afterbegin',c);return t.innerHTML}catch(e){}return h};
var _shgs=setHtml;setHtml=function(){var h=_shgs.apply(this,arguments);try{if(h.indexOf('data-act="devtog"')<0||h.indexOf('data-act="gsshow"')>-1)return h;var t=document.createElement('div');t.innerHTML=h;var dv=t.querySelector('[data-act="devtog"]'),rw=dv&&dv.closest('.setrow');if(!rw)return h;rw.insertAdjacentHTML('beforebegin','<div class="setrow" data-act="gsshow" style="cursor:pointer"><span style="flex:1">'+T('gs_back')+'<div class="muted small">'+T('gs_back_d')+'</div></span><span class="muted">'+I('cr',16)+'</span></div>');return t.innerHTML}catch(e){return h}};
var _fcsgs=fcStart;fcStart=function(){gsMark('fc');return _fcsgs.apply(this,arguments)};
var _vcagS=vcApply;vcApply=function(){gsMark('vc');return _vcagS.apply(this,arguments)};
var _xgs=xAct;xAct=function(a,D2,b){
 if(a==='gstog'){var n=gsSync(),op=UI.gsx!==undefined?UI.gsx:n<2;UI.gsx=!op;render();return 1}
 if(a==='gsoff'){PR.gs=PR.gs||{};PR.gs.off=1;try{sp()}catch(e){}toast(T('gs_off'));render();return 1}
 if(a==='gsshow'){PR.gs=PR.gs||{};PR.gs.off=0;PR.gs.fin=0;try{sp()}catch(e){}UI.gsx=true;setSec('today');render();return 1}
 if(a==='gsgo'){var k=D2.k;
  if(k==='t'){setSec('today');render();if(!document.querySelector('[data-act=tdadd]')&&!UI.cmo){try{xAct('cmto',{})}catch(e){}}setTimeout(function(){var i=document.querySelector('[data-act=tdadd]');if(i)i.focus()},200)}
  else if(k==='sub'){setSec('today');var f=(S.today||[]).find(function(x){return!x.src});if(!f){toast(T('gs_nt'));render();return 1}UI.tedit=true;UI.tsub=f.id;render();setTimeout(function(){var i=document.querySelector('.ain[data-act="tdsadd"]');if(i)i.focus()},150)}
  else if(k==='p'){xAct('newp',{})}
  else if(k==='fc'){setSec('today');render();xAct('fcm',{})}
  else if(k==='vc'){setSec('today');render();setTimeout(function(){var m=document.querySelector('[data-act=vcrec]');if(m)vcStart(m)},150)}
  else if(k==='ev'){setSec('cal');render();try{c2new()}catch(e){}}
  else if(k==='fr'){setSec('friends');render()}
  return 1}
 return _xgs.apply(this,arguments)};
