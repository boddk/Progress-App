/* ---- бета-тест: корень сайта = последняя сборка (бета), stable/ = последняя версия без патчей ---- */
P.flask='<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9"/>';
(function(){var A={ru:{bt_t:'Бета-тест',bt_s:'Новое раньше всех, в том числе патчи. Возможны ошибки.',bt_q:'Хочешь получать обновления раньше всех? Это новые функции и исправления сразу, как они готовы, но возможны ошибки. Иначе будут приходить только готовые версии.',bt_y:'Да, хочу первым',bt_n:'Нет, только версии',bt_on:'Бета-тест включён',bt_off:'Бета-тест выключен'},en:{bt_t:'Beta testing',bt_s:'Get new things first, including patches. Bugs possible.',bt_q:'Want updates before everyone else? New features and fixes as soon as they are ready, but bugs are possible. Otherwise you will only get finished versions.',bt_y:'Yes, me first',bt_n:'No, versions only',bt_on:'Beta testing is on',bt_off:'Beta testing is off'},uk:{bt_t:'Бета-тест',bt_s:'Нове раніше за всіх, зокрема патчі. Можливі помилки.',bt_q:'Хочеш отримувати оновлення раніше за всіх? Нові функції та виправлення одразу, як вони готові, але можливі помилки. Інакше приходитимуть лише готові версії.',bt_y:'Так, хочу першим',bt_n:'Ні, лише версії',bt_on:'Бета-тест увімкнено',bt_off:'Бета-тест вимкнено'}};for(var l in A)Object.assign(D[l],A[l])})();
function btOn(){try{return localStorage.getItem('pr_beta')==='1'}catch(e){return false}}
function btBase(){return location.pathname.replace(/stable\/(index\.html)?$/,'')}
function btSet(on,go){try{localStorage.setItem('pr_beta',on?'1':'0')}catch(e){}PR.beta=!!on;PR.betaAsk=1;sp();
 var st=/\/stable\/(index\.html)?$/.test(location.pathname);
 if(location.protocol!=='file:'){if(on&&st){location.replace(btBase()+location.search+location.hash);return}if(!on&&!st){location.replace(btBase()+'stable/'+location.search+location.hash);return}}
 if(go!==false){render();toast(T(on?'bt_on':'bt_off'))}}
var _sb44=setHtml;setHtml=function(){var h=_sb44.apply(this,arguments),mk='<div class="muted small" style="text-align:center;padding:6px 0 18px';if(UI.sgp!=null||h.indexOf(mk)<0)return h;
 var c='<div class="card"><div class="hubr" data-act="betatog"><span class="hubi">'+I('flask',22)+'</span><span style="flex:1;min-width:0"><b style="font-weight:500">'+T('bt_t')+'</b><span class="muted small" style="display:block">'+T('bt_s')+'</span></span><span class="sw'+(btOn()?' on':'')+'"></span></div></div>';
 return h.replace(mk,c+mk)};
function btAsk(){modal('<h2>'+T('bt_t')+'</h2><p class="muted" style="margin:10px 28px 16px 0">'+T('bt_q')+'</p><div style="display:flex;flex-direction:column;gap:8px"><button class="btn pri" data-act="bty">'+I('flask',18)+' '+T('bt_y')+'</button><button class="btn" data-act="btn">'+T('bt_n')+'</button></div>')}
var _xb44=xAct;xAct=function(a,D2,b){
 if(a==='betatog'){btSet(!btOn());return 1}
 if(a==='bty'){closeM();btSet(true);return 1}
 if(a==='btn'){closeM();btSet(false);return 1}
 return _xb44.apply(this,arguments)};
/* первый запуск: предложить включить; синхронизация с аккаунтом */
setTimeout(function(){try{if(!PR.betaAsk&&!/^#v=/.test(location.hash)&&!document.querySelector('.modal,#modal.on,.mdl'))btAsk()}catch(e){}},2500);
setInterval(function(){try{if(typeof PR.beta==='boolean'&&PR.beta!==btOn()&&!sessionStorage.getItem('pr_bsw')){sessionStorage.setItem('pr_bsw','1');btSet(PR.beta,false)}}catch(e){}},4000);
