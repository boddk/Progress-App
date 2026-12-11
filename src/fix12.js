/* ===== исправления 11 дек: ползунок на 100%, «Что взять на сегодня» сохраняется, шторка только без нижнего меню, нажатые кнопки, Aero на телефоне, Терминал без свечения, перетаскивание, «⋯» не налезает на заголовок ===== */

/* 1. задача, доведённая ползунком до 100%, остаётся на месте, пока не уйдёшь из «Дел» */
UI.tdKeep={};
document.addEventListener('input',function(e){var t=e.target;if(!t||t.type!=='range')return;var a=t.dataset.act;if(a!=='tdv'&&a!=='tsv')return;if(+t.value>=100)UI.tdKeep[t.dataset.id]=1},true);
var _tdKeep=todayHtml;todayHtml=function(){var o=tdn;tdn=function(x){return UI.tdKeep&&UI.tdKeep[x.id]?false:o(x)};try{return _tdKeep.apply(this,arguments)}finally{tdn=o}};
var _ssKeep=setSec;setSec=function(){UI.tdKeep={};return _ssKeep.apply(this,arguments)};

/* 2. «Что взять на сегодня»: подбор сохраняется на день, повторно открывается без запроса, «Обновить» пересчитывает */
(function(){function load(){try{var c=JSON.parse(localStorage.getItem('pl_cache')||'null');if(c&&c.day===dayKey()&&c.u&&c.u.items)return c}catch(e){}return null}
 var _plSh=plShow;plShow=function(){try{if(PLU&&PLU.items&&PLU.st!=='load'&&PLU.st!=='err')localStorage.setItem('pl_cache',JSON.stringify({day:dayKey(),u:PLU,c:PLC}))}catch(e){}return _plSh.apply(this,arguments)};
 var _xPl=xAct;xAct=function(a,D2,b){if(a==='plai'){var c=(PLU&&PLU.items&&PLU.day===dayKey())?{u:PLU,c:PLC}:load();if(c){PLU=c.u;PLU.day=dayKey();PLC=c.c||PLC;_plSh();return 1}}
  var r=_xPl.apply(this,arguments);if((a==='plai'||a==='plagain')&&PLU)PLU.day=dayKey();return r}})();

/* 3. кнопка шторки на телефоне только когда нижнее меню убрано */
(function(){var st=document.createElement('style');st.textContent='@media(max-width:899px){body:not(.nonav) #dwbtn{display:none!important}}';document.head.appendChild(st)})();

/* 4–7. стили */
(function(){var T0=':is(.top,.tbm,.pill,.acts,.fabs,.seg)';var css=
/* включённые переключатели выглядят прижатыми, кнопки действий выпуклые, при нажатии всё вдавливается */
T0+' :is(button.icon,button).on{box-shadow:inset 0 2px 6px rgba(0,0,0,.32),inset 0 -1px 0 rgba(255,255,255,.25)!important}'+
'body.soft '+T0+' :is(button.icon,button).on{box-shadow:var(--dn)!important}'+
':is(.btn,button.icon,.fab,#nav button,.seg button,.bkb,#dwbtn):active{box-shadow:inset 0 3px 8px rgba(0,0,0,.35)!important;transform:scale(.95)}'+
'body.soft :is(.btn,button.icon,.seg button,.bkb,#dwbtn):active{box-shadow:var(--dn)!important}'+
/* Aero на телефоне: прозрачное стекло без синей заливки */
'@media(max-width:899px){body.aero{--gp:linear-gradient(165deg,rgba(255,255,255,.26),rgba(255,255,255,.14))!important;--gc:linear-gradient(170deg,rgba(255,255,255,.32),rgba(255,255,255,.18))!important;--rim:rgba(255,255,255,.7);--rim2:rgba(255,255,255,.4)}'+
'html.dkm body.aero{--gp:linear-gradient(165deg,rgba(255,255,255,.12),rgba(255,255,255,.05))!important;--gc:linear-gradient(170deg,rgba(255,255,255,.16),rgba(255,255,255,.07))!important}'+
'html body.aero #side{background:linear-gradient(165deg,rgba(255,255,255,.28),rgba(255,255,255,.16))!important;-webkit-backdrop-filter:blur(22px) saturate(160%)!important;backdrop-filter:blur(22px) saturate(160%)!important}html.dkm body.aero #side{background:linear-gradient(165deg,rgba(40,48,58,.55),rgba(10,14,20,.6))!important}html body.aero :is(.card,.rowc,.hint,.ti,.ovc,.legend,.dlg,.sheet,#mtop,#nav,#dwbtn,#bkc .bkb,.tbm){-webkit-backdrop-filter:blur(10px) saturate(160%)!important;backdrop-filter:blur(10px) saturate(160%)!important}html body.aero :is(.card,.rowc) :is(.card,.rowc,.ti){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}'+
/* тень на тёмном тексте в палитрах и плитках мешает */
'html body.aero :is(.ptl,.stl,.thl,.dchip,.chip,input,textarea,select,.legend,.styg) ,html body.aero :is(.ptl,.stl,.thl,.dchip,.chip,.styg) *{text-shadow:none!important}'+
/* Терминал без свечения текста */
'body.term,body.term *,body.term *::before,body.term *::after{text-shadow:none!important}'+
/* перетаскивание: у перетаскиваемой строки своя плотная подложка, без рамки-подсветки у соседей */
'.dt,.db{outline:none!important}.dragging{background:var(--cd)!important}body.term .dragging{background:#000!important;outline:1px solid var(--ac)!important}body.aero .dragging{background:linear-gradient(170deg,rgba(255,255,255,.55),rgba(200,230,255,.45))!important}html.dkm body.aero .dragging{background:rgba(30,40,52,.92)!important}'+
/* «⋯» не перекрывает заголовок «Дела» и дату */
'#app .top.stk.tbxw{position:relative!important;top:auto!important;background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:0!important;margin:0 0 -40px!important;min-height:0!important;height:40px;pointer-events:none;justify-content:flex-end}#app .top.stk.tbxw>*{pointer-events:auto}#app .top.stk.tbxw>.sp{display:none!important}'+
'#app .top.stk.tbxw:has(>button:not(.tbd)){margin-bottom:6px!important}'+/* Aero: без общей панели, карточки плавают прямо на обоях */'html body.aero main:not(#zz),html.dkm body.aero main:not(#zz){background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding-top:6px!important}html body.aero #mtop{background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'+'@media(max-width:899px){html body.aero main:not(#zz){margin:0!important;padding-left:12px!important;padding-right:12px!important}}'+/* Веб 2.0 и ВК на телефоне: кнопки меню и «назад» не налезают на шапку */'@media(max-width:899px){body:is(.y00,.vk):is(.nonav,.hasbk) main::before{margin-top:58px!important}body:is(.y00,.vk).hasbk #app{margin-top:0!important}}';
var el=document.createElement('style');el.textContent=css;document.head.appendChild(el)})();
/* полноэкранный режим: боковой рейл, колокольчик и кнопки меню не лезут поверх */
(function(){var st=document.createElement('style');st.textContent='body.zenon :is(#rail,#bellfix,#dwbtn,#mtop,#bkc){visibility:hidden!important}';document.head.appendChild(st)})();
/* напоминалка для dshkarp: раз в неделю в случайный момент */
(function(){var D7=7*864e5;function chk(){try{var u=PR.user&&PR.user.un;if(u!=='dshkarp')return;var now=Date.now();if(!PR.litNext){PR.litNext=now+Math.random()*D7;sp();return}if(now<PR.litNext||document.hidden)return;PR.litNext=now+D7*(.7+Math.random()*.6);sp();if(!document.querySelector('#modal .dlg'))modal('<h2 style="margin:6px 34px 6px 0;font-size:26px">Роби Літегенію.</h2>')}catch(e){}}
setTimeout(chk,8000);setInterval(chk,10*60000)})();
