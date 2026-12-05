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
function lookApply(){document.body.classList.toggle('classic',PR.look==='classic')}
var _rl21=render;render=function(){var r=_rl21.apply(this,arguments);lookApply();try{var g=document.querySelector('[data-act=gcard]');var row=g&&g.closest('.setrow');if(row&&!document.querySelector('[data-act=lookc]'))row.insertAdjacentHTML('afterend','<div class="setrow"><span>'+T('look_cl')+'</span>'+sw('lookc',PR.look==='classic')+'</div>')}catch(e){}return r};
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
function dvMb(b){return b>=1048576?(b/1048576).toFixed(b>=1.05e7?0:1)+' МБ':Math.max(1,Math.round(b/1024))+' КБ'}
function dvBar(p,c){p=Math.max(0,Math.min(100,p));return'<div style="height:6px;border-radius:3px;background:rgba(127,127,127,.22);overflow:hidden;margin:4px 0 8px"><div style="height:100%;width:'+p+'%;background:'+(c||'var(--ac)')+'"></div></div>'}
function dvRow(a,b){return'<div style="display:flex;justify-content:space-between;gap:10px;padding:2px 0"><span class="muted small">'+esc(a)+'</span><span style="text-align:right">'+esc(b)+'</span></div>'}
/* --- вкладка «Разработчик» в настройках (только владелец): отдельные карточки --- */
var DVD=null,DVT=0,DVL=0,DVS=null,DVDAY=28800,DVHR=7200,DVC=['#e8963a','#5b8def','#4cae7a','#c46bd6','#e5646e','#8a8f98'];
function dvMb(b){return b>=1048576?(b/1048576).toFixed(b>=1.05e7?0:1)+' МБ':Math.max(1,Math.round(b/1024))+' КБ'}
function dvLs(k){try{return localStorage.getItem(k)}catch(e){return null}}
function dvSs(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function dvBar(p,c){p=Math.max(0,Math.min(100,p));return'<div style="height:6px;border-radius:3px;background:rgba(127,127,127,.22);overflow:hidden;margin:4px 0 8px"><div style="height:100%;width:'+p+'%;background:'+(c||'var(--ac)')+'"></div></div>'}
function dvRow(a,b,c){return'<div style="display:flex;justify-content:space-between;gap:10px;padding:3px 0;align-items:center"><span class="muted small" style="display:flex;align-items:center;gap:7px">'+(c?'<i style="width:9px;height:9px;border-radius:50%;background:'+c+';display:inline-block"></i>':'')+esc(a)+'</span><span style="text-align:right">'+esc(b)+'</span></div>'}
function dvHead(ic,t,extra){return'<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span style="display:flex">'+I(ic,22)+'</span><b style="font-weight:500;flex:1">'+esc(t)+'</b>'+(extra||'')+'</div>'}
function dvSegs(d){var t=(d.tables||[]).slice(0,5),s=t.reduce(function(a,x){return a+x.b},0),r=t.map(function(x,i){return{n:x.n,b:x.b,c:DVC[i]}});if(d.db_bytes>s)r.push({n:'прочее',b:d.db_bytes-s,c:DVC[5]});return r}
function dvMem(d){var pie=dvLs('dv_v')==='pie',col=dvLs('dv_s')!=='0',sg=dvSegs(d),lim=d.db_limit,pc=Math.round(d.db_bytes/lim*1000)/10,vis='';
 if(pie){var o=0,cs='';(col?sg:[{b:d.db_bytes,c:'var(--ac)'}]).forEach(function(x){var p=x.b/lim*100;cs+='<circle r="15.9155" cx="21" cy="21" fill="none" stroke="'+x.c+'" stroke-width="6" stroke-dasharray="'+p+' '+(100-p)+'" stroke-dashoffset="'+(-o)+'" transform="rotate(-90 21 21)"/>';o+=p});
  vis='<div style="position:relative;width:150px;height:150px;margin:6px auto 10px"><svg viewBox="0 0 42 42" width="150" height="150"><circle r="15.9155" cx="21" cy="21" fill="none" stroke="rgba(127,127,127,.22)" stroke-width="6"/>'+cs+'</svg><span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:20px">'+pc+'%</span></div>'}
 else vis='<div style="display:flex;height:10px;border-radius:5px;background:rgba(127,127,127,.22);overflow:hidden;margin:8px 0 12px">'+(col?sg:[{b:d.db_bytes,c:'var(--ac)'}]).map(function(x){return'<div style="height:100%;width:'+(x.b/lim*100)+'%;background:'+x.c+'"></div>'}).join('')+'</div>';
 var ctl='<span class="pill">'+ib('dvv',pie?'bar':'pie','',T(pie?'view_bar':'view_pie'))+'<span class="sep"></span>'+ib('dvs','seg','',T('by_stages'),col?'on':'')+'</span>';
 return'<div class="card" style="padding:16px 18px">'+dvHead('gear','Память Supabase',ctl)+'<div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-size:22px">'+dvMb(d.db_bytes)+'</span><span class="muted small">из '+dvMb(lim)+'</span></div>'+vis
 +(col?sg.map(function(x){return dvRow(x.n,dvMb(x.b),x.c)}).join(''):'')+dvRow('Пользователей',String(d.users))+'</div>'}
function dvVoice(d){var us=d.voice_users||[],oth=us.reduce(function(a,x){return a+x.s},0),used=d.voice_all,left=Math.max(0,DVDAY-used),hl=Math.max(0,DVHR-d.voice_hour),m=function(x){return Math.round(x/60)};
 return'<div class="card" style="padding:16px 18px">'+dvHead('mic','Голос, лимит на сегодня')+'<div style="display:flex;justify-content:space-between;align-items:baseline"><span style="font-size:22px">осталось '+m(left)+' мин</span><span class="muted small">из '+m(DVDAY)+'</span></div>'+dvBar(used/DVDAY*100)
 +dvRow('В этот час осталось',m(hl)+' мин из '+m(DVHR))+dvRow('Потратил ты',m(Math.max(0,used-oth))+' мин')+dvRow('Потратили другие ('+us.length+' чел.)',m(oth)+' мин')+us.map(function(x){return dvRow('@'+x.u,m(x.s)+' мин')}).join('')
 +'<div class="muted small" style="margin-top:6px">Это реальный потолок бесплатного плана Groq: 480 минут в сутки и 120 в час.</div></div>'}
function dvDays(d){var m=function(x){return Math.round(x/60)};if(!(d.days||[]).length)return'';return'<div class="card" style="padding:16px 18px">'+dvHead('cal','Кто сколько тратил по дням')+d.days.map(function(x){return dvRow(x.d.slice(8,10)+'.'+x.d.slice(5,7)+' · '+m(x.s)+' мин','ты '+m(Math.max(0,x.s-x.o))+' · другие '+m(x.o))}).join('')+'</div>'}
function dvInner(){var d=DVD,h='<div class="top sbar">'+ib('dvback','back','',T('settings'))+'<b>Разработчик</b>'+ib('dvref','refresh','',T('undo'))+'</div>';
 if(!d){h+='<div class="card muted small" style="padding:16px 18px">'+(DVL?'Не удалось получить данные':'Загружаю…')+'</div>';if(!DVL||Date.now()-DVT>30000)dvLoad()}
 else h+=dvMem(d)+dvVoice(d)+dvDays(d);
 h+=fbCard()+'<div style="text-align:center;margin:14px 0"><button class="btn" data-act="dvhide">Скрыть вкладку</button><div class="muted small" style="margin-top:8px">'+VER+' · сборка '+REV+(DVS?' · на устройстве '+DVS:'')+'</div></div>';
 if(d&&Date.now()-DVT>60000)dvLoad();return h}
function dvLoad(){if(DVL&&Date.now()-DVL<5000)return;DVL=Date.now();try{navigator.storage&&navigator.storage.estimate&&navigator.storage.estimate().then(function(e){DVS=dvMb(e.usage||0)+' из '+dvMb(e.quota||0)})}catch(x){}
 sb.functions.invoke('dev-info',{body:{}}).then(function(o){if(o&&o.data&&o.data.db_bytes!=null){DVD=o.data;DVT=Date.now()}var e=document.getElementById('dvp');if(e)e.innerHTML=dvInner()}).catch(function(){})}
var _sh21=setHtml;setHtml=function(){
 if(UI.dvp&&fbOwner())return'<div id="dvp">'+dvInner()+'</div>';
 var h=_sh21.apply(this,arguments);if(!fbOwner()||UI.sgp!=null||UI.hs)return h;
 try{var t=document.createElement('div');t.innerHTML=h;var f=t.querySelector('#fbc');if(f)f.remove();var hid=dvLs('dv_hide')==='1',rows=t.querySelectorAll('.hubr[data-act="sgo"]'),last=rows[rows.length-1],card=last&&last.parentElement;
  var row='<div class="card"><div class="hubr" data-act="dvo"><span class="hubi">'+I('gear',22)+'</span><span style="flex:1;min-width:0"><b style="font-weight:500">Разработчик</b></span>'+I('cr',18)+'</div></div>',small='<div style="text-align:center;margin:10px 0"><button class="btn" data-act="dvshow">Показать «Разработчик»</button></div>';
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
