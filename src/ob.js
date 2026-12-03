/* первый запуск: одна карточка со слайдами; баннеры убраны; бета — внизу настроек */
(function(){var A={
ru:{ob1t:'Progress',ob1d:'Прогресс всего, что ты делаешь: от задачи на сегодня до большого проекта.',ob2t:'Сегодня',ob2d:'Задачи дня с галочками и ползунками. Можно голосом.',ob3t:'Проекты',ob3d:'Этапы и подзадачи. Прогресс считается сам. Идеи лежат рядом.',ob4t:'Календарь',ob4d:'Сроки и дни на одном экране.',ob5t:'Друзья',ob5d:'Смотрите прогресс друг друга, подталкивайте и делайте фокус вместе.',ob6t:'Фокус',ob6d:'Таймер на задачу, один или с другом. Виден на всех устройствах.',ob7t:'Как приложение',ob7d:'Откроется с экрана без адресной строки и будет работать быстрее.',ob8t:'Аккаунт',ob8d:'Войди, чтобы проекты были на всех устройствах. Можно позже.',ob_in:'Войти',ob_inst:'Установить',ob_sk:'Позже'},
en:{ob1t:'Progress',ob1d:'Progress of everything you do: from a task for today to a big project.',ob2t:'Today',ob2d:'Tasks of the day with checkboxes and sliders. Voice works too.',ob3t:'Projects',ob3d:'Stages and subtasks. Progress is counted for you. Ideas live nearby.',ob4t:'Calendar',ob4d:'Deadlines and days on one screen.',ob5t:'Friends',ob5d:'See each other\'s progress, nudge and focus together.',ob6t:'Focus',ob6d:'A timer for a task, alone or with a friend. Visible on all your devices.',ob7t:'As an app',ob7d:'Opens from the home screen without the address bar and runs faster.',ob8t:'Account',ob8d:'Sign in to have your projects on all devices. You can do it later.',ob_in:'Sign in',ob_inst:'Install',ob_sk:'Later'},
uk:{ob1t:'Progress',ob1d:'Прогрес усього, що ти робиш: від завдання на сьогодні до великого проєкту.',ob2t:'Сьогодні',ob2d:'Завдання дня з галочками та повзунками. Можна голосом.',ob3t:'Проєкти',ob3d:'Етапи та підзавдання. Прогрес рахується сам. Ідеї поруч.',ob4t:'Календар',ob4d:'Терміни і дні на одному екрані.',ob5t:'Друзі',ob5d:'Дивіться прогрес одне одного, підштовхуйте та фокусуйтесь разом.',ob6t:'Фокус',ob6d:'Таймер на завдання, сам або з другом. Видно на всіх пристроях.',ob7t:'Як застосунок',ob7d:'Відкриється з екрана без адресного рядка і працюватиме швидше.',ob8t:'Акаунт',ob8d:'Увійди, щоб проєкти були на всіх пристроях. Можна пізніше.',ob_in:'Увійти',ob_inst:'Встановити',ob_sk:'Пізніше'}};
for(var l in A)Object.assign(D[l],A[l])})();
var OBN=8;
function obBar(w,c){return'<i style="display:block;height:8px;border-radius:9px;background:var(--tr);overflow:hidden"><b style="display:block;height:100%;width:'+w+'%;background:'+(c||'var(--ac)')+';border-radius:9px"></b></i>'}
function obRow(t,w,d){return'<div class="obr"><span class="obk'+(d?' on':'')+'"></span><div style="flex:1"><div class="obt">'+t+'</div>'+(w!=null?obBar(w):'')+'</div></div>'}
function obArt(i){var r='';
 if(i===1)r='<div class="obring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="var(--tr)" stroke-width="12"/><circle cx="50" cy="50" r="38" fill="none" stroke="var(--ac)" stroke-width="12" stroke-linecap="round" stroke-dasharray="238.8" stroke-dashoffset="71" transform="rotate(-90 50 50)"/></svg><b>70%</b></div>';
 else if(i===2)r=obRow('Смонтировать сцену',null,1)+obRow('Звук',55)+obRow('Цветокор',20);
 else if(i===3)r=obRow('Сценарий',100)+obRow('Съёмки',60)+obRow('Монтаж',15);
 else if(i===4)r='<div class="obg">'+[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(function(n){return'<span'+(n===9?' class="on"':n===5||n===12?' class="dl"':'')+'>'+n+'</span>'}).join('')+'</div>';
 else if(i===5)r='<div class="obf">'+['А','В','Е'].map(function(x,k){return'<span style="--k:'+k+'">'+x+'</span>'}).join('')+'</div>'+obBar(64);
 else if(i===6)r='<div class="obring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="var(--tr)" stroke-width="12"/><circle cx="50" cy="50" r="38" fill="none" stroke="var(--ac)" stroke-width="12" stroke-linecap="round" stroke-dasharray="238.8" stroke-dashoffset="150" transform="rotate(-90 50 50)"/></svg><b>18:40</b></div>';
 else if(i===7)r='<div class="obic">'+I('pie',44)+'</div>';
 else r='<div class="obic">'+I('user',44)+'</div>';
 return'<div class="oba">'+r+'</div>'}
function introHtml(){var i=UI.obi=Math.max(1,Math.min(OBN,UI.obi||1)),dots='';for(var k=1;k<=OBN;k++)dots+='<i'+(k===i?' class="on"':'')+'></i>';
 var nav=(i>1?ib('obp','back','',T('back')):'<span style="width:44px"></span>')+'<span class="obd">'+dots+'</span>'+(i<OBN?ib('obn','cr','',T('tut_next'),'on'):'<span style="width:44px"></span>');
 var act='';if(i===7)act='<div class="obx">'+ib('instgo2','dl','',T('ob_inst'),'on')+'</div>';if(i===8)act='<div class="obx">'+ib('accgo2','check','',T('ob_in'),'on')+ib('introx','x','',T('ob_sk'))+'</div>';
 return'<div class="tut obc">'+obArt(i)+'<h2 style="margin:0 0 8px">'+T('ob'+i+'t')+'</h2><p class="muted" style="margin:0;min-height:66px">'+T('ob'+i+'d')+'</p>'+act+'<div class="obnav">'+nav+'</div></div>'}
var _obX=xAct;xAct=function(a,D2,b){
 if(a==='obn'){UI.obi=(UI.obi||1)+1;modalUpd(introHtml());return 1}
 if(a==='obp'){UI.obi=(UI.obi||1)-1;modalUpd(introHtml());return 1}
 if(a==='introx'){UI.intro=false;UI.obi=1;PR.seen.intro=1;sp();closeM();return 1}
 if(a==='accgo2'){UI.intro=false;UI.obi=1;PR.seen.intro=1;sp();closeM();sec='me';FV=null;render();scrollTo(0,0);return 1}
 if(a==='instgo2'){UI.instOpen=1;UI.instP=null;UI.instB=null;modal(instHtml());return 1}
 return _obX.apply(this,arguments)};
(function(){var x0=null;document.addEventListener('touchstart',function(e){var c=e.target.closest&&e.target.closest('.obc');x0=c?e.touches[0].clientX:null},{passive:true});
 document.addEventListener('touchend',function(e){if(x0==null||!UI.intro)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)<50)return;var i=UI.obi||1;if(d<0&&i<OBN){UI.obi=i+1;modalUpd(introHtml())}else if(d>0&&i>1){UI.obi=i-1;modalUpd(introHtml())}},{passive:true})})();
accBanner=function(){return''};instBanner=function(){return''};
/* бета: внизу настроек, один раз */
var _obS=setHtml;setHtml=function(){var h=_obS.apply(this,arguments);if(PR.betaAsk||UI.sgp!=null)return h;return h+'<div class="card"><p class="muted" style="margin:0 0 12px">'+T('bt_q')+'</p><div class="row" style="justify-content:flex-start;margin-top:0">'+ib('bty','check','',T('bt_y'),'on')+ib('btn','x','',T('bt_n'))+'</div></div>'};
