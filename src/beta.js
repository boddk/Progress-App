/* ---- бета-тест: корень сайта = последняя сборка (бета), stable/ = последняя версия без патчей ---- */
P.flask='<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9"/>';
(function(){var A={ru:{bt_stb:'Вышла стабильная версия',bt_t:'Бета-тест',bt_s:'Новое раньше всех, в том числе патчи. Возможны ошибки.',bt_q:'Хочешь получать обновления раньше всех? Это новые функции и исправления сразу, как они готовы, но возможны ошибки. Иначе будут приходить только готовые версии.',bt_y:'Да, хочу первым',bt_n:'Нет, только версии',bt_on:'Бета-тест включён',bt_off:'Бета-тест выключен'},en:{bt_stb:'Stable version released',bt_t:'Beta testing',bt_s:'Get new things first, including patches. Bugs possible.',bt_q:'Want updates before everyone else? New features and fixes as soon as they are ready, but bugs are possible. Otherwise you will only get finished versions.',bt_y:'Yes, me first',bt_n:'No, versions only',bt_on:'Beta testing is on',bt_off:'Beta testing is off'},uk:{bt_stb:'Вийшла стабільна версія',bt_t:'Бета-тест',bt_s:'Нове раніше за всіх, зокрема патчі. Можливі помилки.',bt_q:'Хочеш отримувати оновлення раніше за всіх? Нові функції та виправлення одразу, як вони готові, але можливі помилки. Інакше приходитимуть лише готові версії.',bt_y:'Так, хочу першим',bt_n:'Ні, лише версії',bt_on:'Бета-тест увімкнено',bt_off:'Бета-тест вимкнено'}};for(var l in A)Object.assign(D[l],A[l])})();
var BETA_OFF=false;/* пока новых функций нет, бета выключена: корень сайта = стабильная версия. Для запуска беты поставь false */
function btOn(){try{return localStorage.getItem('pr_beta')==='1'}catch(e){return false}}
function btBase(){return location.pathname.replace(/stable\/(index\.html)?$/,'')}
function btSet(on,go){if(BETA_OFF)return;try{localStorage.setItem('pr_beta',on?'1':'0')}catch(e){}PR.beta=!!on;PR.betaAsk=1;sp();
 var st=/\/stable\/(index\.html)?$/.test(location.pathname);
 if(location.protocol!=='file:'){if(on&&st){location.replace(btBase()+location.search+location.hash);return}if(!on&&!st){location.replace(btBase()+'stable/'+location.search+location.hash);return}}
 if(go!==false){render();toast(T(on?'bt_on':'bt_off'))}}
var _sb44=setHtml;setHtml=function(){var h=_sb44.apply(this,arguments);if(BETA_OFF)return h;if(h.indexOf('data-act="devtog"')<0)return h;
 var t=document.createElement('div');t.innerHTML=h;var dv=t.querySelector('[data-act="devtog"]'),rw=dv&&dv.closest('.setrow');if(!rw||t.querySelector('[data-act="betatog"]'))return h;
 rw.insertAdjacentHTML('afterend','<div class="setrow btrow" data-act="betatog" style="cursor:pointer"><span style="flex:1">'+T('bt_t')+'<div class="muted small">'+T('bt_s')+'</div></span><span class="sw'+(btOn()?' on':'')+'"></span></div>');return t.innerHTML};
function btAsk(){if(BETA_OFF)return;modal('<h2>'+T('bt_t')+'</h2><p class="muted" style="margin:10px 28px 16px 0">'+T('bt_q')+'</p><div style="display:flex;flex-direction:column;gap:8px"><button class="btn pri" data-act="bty">'+I('flask',18)+' '+T('bt_y')+'</button><button class="btn" data-act="btn">'+T('bt_n')+'</button></div>')}
var _xb44=xAct;xAct=function(a,D2,b){
 if(a==='betatog'){btSet(!btOn());return 1}
 if(a==='bty'){closeM();btSet(true);return 1}
 if(a==='btn'){closeM();btSet(false);return 1}
 return _xb44.apply(this,arguments)};
/* первый запуск: предложить включить; синхронизация с аккаунтом */
setInterval(function(){try{if(!BETA_OFF&&location.protocol!=='file:'&&!/\/stable\/(index\.html)?$/.test(location.pathname)&&PR.beta!==true&&!btOn()&&!sessionStorage.getItem('pr_bst')){sessionStorage.setItem('pr_bst','1');location.replace(btBase()+'stable/'+location.search+location.hash);return}if(typeof PR.beta==='boolean'&&PR.beta!==btOn()&&!sessionStorage.getItem('pr_bsw')){sessionStorage.setItem('pr_bsw','1');btSet(PR.beta,false)}}catch(e){}},4000);

/* бета: значок β и уведомление, когда вышла стабильная версия */
function isBeta(){return !BETA_OFF&&(location.protocol==='file:'||!/\/stable\/(index\.html)?$/.test(location.pathname))}
if(isBeta())document.body.classList.add('isbeta');
function btStable(){if(location.protocol==='file:'||!navigator.onLine||!isBeta())return;try{fetch('stable/version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(d){if(!d||!d.v)return;var o=null;try{o=localStorage.getItem('pr_stv')}catch(e){}
 try{localStorage.setItem('pr_stv',d.v)}catch(e){}
 if(o===null||o===d.v)return;try{nfAdd('upd',T('bt_stb'),'v'+d.v,'stb|'+d.v)}catch(e){}toast(T('bt_stb')+' · v'+d.v)}).catch(function(){})}catch(e){}}
setTimeout(btStable,6000);setInterval(btStable,6e5);['focus','pageshow','online'].forEach(function(n){window.addEventListener(n,function(){setTimeout(btStable,800)})});
