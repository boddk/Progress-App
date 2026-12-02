/* ---- settings hub (account on top, groups as pages with a back button) ---- */
P.listr='<path d="M5 7h14M5 12h14M8 17h8"/>';
(function(){var A={ru:{hub_in:'Войти или создать аккаунт',h_srch:'Поиск',h_dyn:'Как менялся прогресс по дням: зелёные дни — движение вперёд, провалы — откаты и пропуски.'},en:{hub_in:'Sign in or create an account',h_srch:'Search',h_dyn:'How progress changed day by day.'},uk:{hub_in:'Увійти або створити акаунт',h_srch:'Пошук',h_dyn:'Як змінювався прогрес по днях.'}};for(var l in A)Object.assign(D[l],A[l])})();
var _sh41=setHtml;setHtml=function(){var h=_sh41.apply(this,arguments);if(UI.hs)return h;
 var t=document.createElement('div');t.innerHTML=h;var kids=[].slice.call(t.children),grps=kids.filter(function(e){return e.classList.contains('sgrp')});if(!grps.length)return h;
 try{var lg=t.querySelector('[data-act="lang"]'),ls=lg&&lg.closest('.sub'),g3=grps[grps.length-1];if(ls&&g3&&ls.parentNode!==g3){g3.insertBefore(ls,g3.children[1]||null)}}catch(e){}
 var pt=kids.find(function(e){return e.classList.contains('pt')}),others=kids.filter(function(e){return e!==pt&&!e.classList.contains('sgrp')});
 if(UI.sgp!=null&&grps[UI.sgp]){var g=grps[UI.sgp],tt=g.querySelector('.sgh'),ttl=tt?tt.textContent:'';var subs=[].slice.call(g.children).filter(function(e){return e.classList.contains('sub')});return'<div class="top sbar">'+ib('sgback','back','',T('settings'))+'<b>'+esc(ttl)+'</b><span style="width:44px"></span></div>'+subs.map(function(e){if(e.classList.contains('mt'))return'<div class="hubn">'+e.innerHTML+'</div>';var k=[].slice.call(e.children);if(k.length<7)return'<div class="card">'+e.innerHTML+'</div>';var ch=[],cu=null,kd='',nc=0;k.forEach(function(x){var t=x.classList.contains('prev')?'p':x.classList.contains('setcol')?'c':x.classList.contains('setrow')?'r':'h';if(!cu||t!==kd||t==='p'||(t==='c'&&nc>=2)){cu=[];ch.push(cu);kd=t;nc=0}if(t==='c')nc++;cu.push(x.outerHTML)});return ch.map(function(c,i){return c.length===1&&(c[0].indexOf('class="prev')>-1||c[0].indexOf('<h2')===0)?(c[0].indexOf('<h2')===0?c[0].replace('<h2','<h2 class="hubh"'):c[0]):'<div class="card">'+c.join('')+'</div>'}).join('')}).join('')}
 var u=PR.user,row=function(act,attr,ic,title,sub){return'<div class="hubr" data-act="'+act+'" '+attr+'><span class="hubi">'+ic+'</span><span style="flex:1;min-width:0"><b style="font-weight:500">'+esc(title)+'</b>'+(sub?'<span class="muted small" style="display:block">'+esc(sub)+'</span>':'')+'</span>'+I('cr',18)+'</div>'};
 var out=pt?pt.outerHTML:'<h2 class="pt">'+T('settings')+'</h2>';
 out+='<div class="card">'+row('sec','data-v="me"',meAv(1),u?myName():T('hub_in'),u?'@'+(u.un||''):'')+'</div>';
 var nU=0;try{nU=nfUnread()}catch(e){}var cU=0;try{cU=chUn()}catch(e){}var bd=function(n){return n?'<i class="bdg2">'+(n>9?'9+':n)+'</i>':''};
 if(!wide())out+='<div class="card">'+(u?row('sec','data-v="friends"',I('users',22),T('friends'),'')+row('hchat','',I('chat',22),T('ch_t'),'')+bd(0):'')+row('inbox','',I('bell',22),T('inbox'),'').replace('</span>'+I('cr',18)+'</div>',bd(nU)+'</span>'+I('cr',18)+'</div>')+row('hsrch','',I('search',22),T('h_srch'),'')+row('dndq','',I('bellz',22),T('dnd_t'),'').replace('</span>'+I('cr',18)+'</div>','</span><span class="sw'+(PR.dndm?' on':'')+'"></span></div>')+'</div>';
 var ic=['theme','bell','dl','info'];
 out+=vcCard();
 out+='<div class="card">'+grps.map(function(e,i){var tt=e.querySelector('.sgh');return row('sgo','data-i="'+i+'"',I(ic[i]||'gear',22),tt?tt.textContent:'','')}).join('')+'</div>';
 return out+others.map(function(e){return e.outerHTML}).join('')};
var _ss41=setSec;setSec=function(v){if(v==='set'&&(sec==='set'||sec==='me'||sec==='friends'))UI.sgp=null;return _ss41.apply(this,arguments)};
var _xv41=xAct;xAct=function(a,D2,b){
 if(a==='hchat'){UI.chl='list';UI.dm=null;setSec('friends');UI.chl='list';render();scrollTo(0,0);return 1}
 if(a==='hsrch'){setSec('proj');if(wide()){UI.qo=true;render();var q0=$('q');if(q0)q0.focus()}else{var mt=$('mtop');if(mt){mt.classList.add('qo');var q=$('q2');if(q)q.focus()}}return 1}
 if(a==='dyninfo'){modal('<h2>'+T('dyn_t')+'</h2><p class="muted" style="margin:8px 28px 0 0">'+T('h_dyn')+'</p>');return 1}
 if(a==='sgo'){UI.sgp=+D2.i;render();scrollTo(0,0);return 1}
 if(a==='sgback'){UI.sgp=null;render();scrollTo(0,0);return 1}
 return _xv41.apply(this,arguments)};

var _rd41=render;render=function(){document.body.setAttribute('data-sec',sec);return _rd41.apply(this,arguments)};

var _sd41=sideHtml;sideHtml=function(){var h=_sd41.apply(this,arguments);if(!PR.user)return h;var m=/<button class="ni[^"]*" data-act="sec" data-v="friends">[\s\S]*?<\/button>/.exec(h);if(m)h=h.replace(m[0],(UI.chl&&sec==='friends'?m[0].replace(/ on"/,'"'):m[0])+'<button class="ni'+(sec==='friends'&&UI.chl?' on':'')+'" data-act="hchat">'+I('chat')+'<span>'+T('ch_t')+'</span></button>');return h};
/* ---- смахнуть плашку «Удалено» вниз ---- */
(function(){var y0=null,dy=0,el=null;
 function dn(e){if(e.target.closest&&e.target.closest('button'))return;el=document.getElementById('ubar');if(!el||!el.classList.contains('on'))return;y0=(e.touches?e.touches[0]:e).clientY;dy=0;el.style.transition='none'}
 function mv(e){if(y0===null)return;dy=Math.max(0,(e.touches?e.touches[0]:e).clientY-y0);el.style.transform='translate(-50%,'+dy+'px)';el.style.opacity=String(Math.max(.2,1-dy/90))}
 function up(){if(y0===null)return;var e=el;y0=null;e.style.transition='';if(dy>28){clearTimeout(_ubt);e.classList.remove('on');setTimeout(function(){e.style.transform='';e.style.opacity=''},300)}else{e.style.transform='';e.style.opacity=''}}
 document.addEventListener('touchstart',function(e){if(e.target.closest&&e.target.closest('#ubar'))dn(e)},{passive:true});
 document.addEventListener('touchmove',function(e){if(y0!==null)mv(e)},{passive:true});
 document.addEventListener('touchend',up);document.addEventListener('touchcancel',up);
 document.addEventListener('mousedown',function(e){if(e.target.closest&&e.target.closest('#ubar'))dn(e)});
 document.addEventListener('mousemove',function(e){if(y0!==null)mv(e)});document.addEventListener('mouseup',up)})();
/* ---- уведомление «друг выполнил»: перейти к задаче и подсветить ---- */
var _ng47=nfGuess;nfGuess=function(t,k,ti,b){var g=_ng47.apply(this,arguments);if(g&&(t==='friend'||t==='td')&&b)g.n=b;return g};
function hnFind(g){var sc=document.getElementById('app');if(!sc)return null;var all=sc.querySelectorAll('*');for(var i=0;i<all.length;i++){var e=all[i];if(e.children.length<3&&e.tagName!=='H2'&&e.tagName!=='SCRIPT'&&e.textContent.trim()===g.n)return e}return null}
function hnGo(g){var n=0,iv=setInterval(function(){n++;var el=hnFind(g);if(el){clearInterval(iv);var t=el.closest('.setrow,.stg,.task,.ti,.titem,.fti')||el.parentElement||el;try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}t.classList.remove('hlf');void t.offsetWidth;t.classList.add('hlf');setTimeout(function(){t.classList.remove('hlf')},2800)}else if(n>20)clearInterval(iv)},200)}
var _nn47=nfNav;nfNav=function(g){var r=_nn47.apply(this,arguments);if(g&&g.n&&g.a==='sec'&&g.v==='today'){UI.dnc=false;render();hnGo(g);return r}if(g&&g.n&&(g.a==='ftd'||g.a==='fpj')){if(g.a==='ftd'){PR.fcol=PR.fcol||{};if(PR.fcol[g.f]){PR.fcol[g.f]=false;render()}}hnGo(g)}return r};

/* ---- закрытие поля добавления: сбросить смещение клавиатуры ---- */
function kbFix(){var vv=window.visualViewport,o=vv?Math.max(0,window.innerHeight-vv.height-vv.offsetTop):0;document.documentElement.style.setProperty('--kbo',o>40?o+'px':'0px')}
document.addEventListener('focusout',function(){setTimeout(kbFix,150);setTimeout(kbFix,500)},true);
var _xv51=xAct;xAct=function(a,D2,b){if((a==='cmto'&&UI.cmo)||(a==='idc'&&UI.idc)||(a==='addx')){try{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}catch(e){}document.documentElement.classList.remove('kb');document.documentElement.style.setProperty('--kbo','0px');setTimeout(kbFix,250);setTimeout(kbFix,700)}return _xv51.apply(this,arguments)};
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(UI.cmo||UI.idc){UI.cmo=false;UI.idc=false;try{document.activeElement.blur()}catch(x){}render()}});
