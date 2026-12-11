/* ===== Вид «Мягкий»: однотонный фон из палитры, всё того же цвета, объём только тенями (как style guide с мягкими тенями) ===== */
(function(){var A={ru:{sty_soft:'Мягкий'},en:{sty_soft:'Soft'},uk:{sty_soft:"М'який"}};for(var l in A)Object.assign(D[l],A[l])})();
STY.push('soft');
var _laSoft=lookApply;lookApply=function(){_laSoft.apply(this,arguments);var s=styCur()==='soft',b=document.body.classList;b.toggle('soft',s);if(s)b.remove('classic','flat')};
var _xSoft=xAct;xAct=function(a,D2,b){var k=a==='stysel'&&((D2&&D2.v)||(b&&b.dataset&&b.dataset.v));var r=_xSoft.apply(this,arguments);if(k==='soft'){PR.pal='graphite';PR.acc='#3d7bff';if(typeof ACC!=='undefined'&&ACC.indexOf(PR.acc)<0)PR.accx=PR.acc;PR.grad=0;sp();applyTheme();lookApply();render()}return r};
(function(){
var S='body.soft';
var css=
S+'{--sf:var(--bg);--hi:color-mix(in srgb,var(--bg) 35%,#fff);--lo:color-mix(in srgb,var(--bg) 82%,#000);'+
'--up:0 1px 0 rgba(255,255,255,.75) inset,0 12px 26px -8px color-mix(in srgb,var(--bg) 40%,#000 60%),0 3px 6px -2px color-mix(in srgb,var(--bg) 60%,#000 40%);'+
'--up2:0 1px 0 rgba(255,255,255,.7) inset,0 6px 14px -6px color-mix(in srgb,var(--bg) 40%,#000 60%),0 2px 3px -1px color-mix(in srgb,var(--bg) 60%,#000 40%);'+
'--dn:inset 0 2px 5px color-mix(in srgb,var(--bg) 55%,#000 45%),inset 0 -1px 0 rgba(255,255,255,.6);'+
'--cd:var(--bg);--tr:color-mix(in srgb,var(--bg) 88%,#000);--bd:transparent}'+
'html.dkm '+S+'{--sf:color-mix(in srgb,var(--bg) 93%,#fff);--up:0 1px 0 rgba(255,255,255,.08) inset,0 14px 28px -8px rgba(0,0,0,.75),0 3px 6px -2px rgba(0,0,0,.6);--up2:0 1px 0 rgba(255,255,255,.07) inset,0 6px 14px -6px rgba(0,0,0,.7),0 2px 3px -1px rgba(0,0,0,.5);--dn:inset 0 2px 6px rgba(0,0,0,.65),inset 0 -1px 0 rgba(255,255,255,.06);--tr:color-mix(in srgb,var(--bg) 80%,#000)}'+
S+' #grain,'+S+' .grainl{display:none!important}'+
S+' *,'+S+' *::before,'+S+' *::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'+
'html:has(body.soft),'+S+'{background:var(--bg)!important;background-image:none!important}'+S+' :is(#side,main){background:var(--bg)!important;border:0!important;box-shadow:none!important}'+
/* карточки */
S+' :is(.card,.rowc,.hint,.ovc,.fc,.legend,.ti,.prev,.sbar,.dlg,.sheet,#mtop){background:var(--sf)!important;border:0!important;border-radius:22px!important;box-shadow:var(--up)!important}'+
S+' :is(.card,.rowc) :is(.card,.rowc,.ti){box-shadow:var(--up2)!important;border-radius:16px!important}'+
S+' .top.stk{background:var(--sf)!important;border:0!important;border-radius:999px!important;box-shadow:var(--up2)!important}'+
/* кнопки: пилюли, нажатые вдавлены */
S+' #dwbtn,'+S+' #bkc .bkb,'+S+' :is(.btn,button.icon,.seg button){background:var(--sf)!important;border:0!important;border-radius:999px!important;box-shadow:var(--up2)!important;color:var(--tx)!important;text-shadow:none!important}'+
S+' .ni{background:transparent!important;border:0!important;border-radius:14px!important;box-shadow:none!important;color:var(--tx)!important}'+S+' .ni:hover{box-shadow:var(--up2)!important}'+
S+' :is(.ni.on,button.icon.on){color:var(--ac)!important}'+S+' :is(.ni.on,button.icon.on) *{color:var(--ac)!important}'+S+' .ni.on{box-shadow:var(--up2)!important}'+S+' :is(.btn,button.icon,.seg button,.ni,.fab,#dwbtn,.bkb,#nav button){transition:box-shadow .12s,transform .12s}'+S+' :is(.btn,button.icon,.seg button,.ni,#dwbtn,.bkb,#nav button):active{box-shadow:var(--dn)!important;transform:scale(.97)}'+S+' .fab:active,'+S+' :is(.btn.pri,.btn.p):active,'+S+' #upbar button.icon.on:active{box-shadow:inset 0 3px 8px color-mix(in srgb,var(--ac) 50%,#000)!important;transform:scale(.96)}'+S+' .dmm.me *{color:var(--acx,#fff)!important}'+S+' .dmm.me :is(.t,.dmt,small,.muted){opacity:.85}'+
S+' :is(.btn.pri,.btn.p,.fab,#nav button.on){background:var(--ac)!important;color:var(--acx,#fff)!important;box-shadow:0 8px 18px -6px color-mix(in srgb,var(--ac) 70%,#000),inset 0 1px 0 rgba(255,255,255,.35)!important}'+S+' :is(.btn.pri,.btn.p,.fab,#nav button.on) *{color:var(--acx,#fff)!important}'+
S+' .seg{background:var(--sf)!important;border:0!important;border-radius:999px!important;box-shadow:var(--dn)!important;padding:4px!important;gap:4px}'+S+' .seg button:not(.on){box-shadow:none!important}'+S+' .seg button.on{box-shadow:var(--up2)!important}'+
S+' .pill{background:transparent!important;border:0!important;box-shadow:none!important}'+
/* поля и дорожки вдавлены */
S+' :is(input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,select,.fi){background:var(--sf)!important;border:0!important;border-radius:14px!important;box-shadow:var(--dn)!important;color:var(--tx)!important}'+
S+' input[type=range]{border-radius:999px!important;box-shadow:var(--dn)!important}'+S+' input[type=range]::-webkit-slider-thumb{background:linear-gradient(180deg,#fff,color-mix(in srgb,var(--bg) 70%,#fff))!important;border:0!important;border-radius:50%!important;box-shadow:0 4px 10px rgba(0,0,0,.3),0 1px 2px rgba(0,0,0,.25),inset 0 1px 0 #fff!important}'+S+' input[type=range]::-moz-range-thumb{background:#fff!important;border:0!important;box-shadow:0 4px 10px rgba(0,0,0,.3)!important}'+'html.dkm '+S+' input[type=range]::-webkit-slider-thumb{background:linear-gradient(180deg,color-mix(in srgb,var(--bg) 55%,#fff),color-mix(in srgb,var(--bg) 78%,#fff))!important;box-shadow:0 4px 12px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.35)!important}'+S+' #mtop{background:transparent!important;box-shadow:none!important}'+S+' :is(.st,.tk){background:var(--sf)!important;border:0!important;border-radius:18px!important;box-shadow:var(--up2)!important}'+S+' .st .tk{box-shadow:var(--up2)!important;border-radius:14px!important}'+
/* нижняя панель и плавающие */
S+' #nav{background:var(--sf)!important;border:0!important;border-radius:999px!important;box-shadow:var(--up)!important}'+S+' #nav button:not(.on){background:transparent!important;box-shadow:none!important}'+
S+' #fade{display:none!important}'+
S+' .dmm:not(.me){background:var(--sf)!important;border:0!important;box-shadow:var(--up2)!important;color:var(--tx)!important}'+S+' .dmm.me{background:var(--ac)!important;color:var(--acx,#fff)!important;border:0!important}'+
'body:is(.soft,.aero) .sbl{padding:6px 12px 20px!important;margin-left:-12px!important;margin-right:-12px!important}body:is(.soft,.aero) .seg{padding:6px 10px 10px!important}'+
S+' .seg{border-radius:22px!important}'+S+' .seg button{border-radius:16px!important}'+S+' :is(#upbar,.hint,.dlg,.sheet,#mtop) button.icon.on{background:var(--ac)!important;color:var(--acx,#fff)!important;box-shadow:0 6px 14px -4px color-mix(in srgb,var(--ac) 70%,#000),inset 0 1px 0 rgba(255,255,255,.35)!important}'+S+' :is(#upbar,.hint,.dlg,.sheet,#mtop) button.icon.on *{color:var(--acx,#fff)!important}'+S+' #upbar{background:var(--sf)!important;border:0!important;box-shadow:var(--up)!important}'+'.stl[data-v=soft] i{background:#e6e7ea!important;box-shadow:inset 0 0 0 1px rgba(0,0,0,.04)}.stl[data-v=soft] i b{background:#e6e7ea!important;border:0!important;border-radius:10px!important;box-shadow:0 1px 0 #fff inset,0 6px 12px -4px rgba(0,0,0,.35)!important}';
css+=':is(.btn,button.icon,.fab,#nav button,.ni,.bkb,#dwbtn){transition:transform .12s ease,box-shadow .12s ease}:is(.btn,button.icon,.fab,#nav button,.ni,.bkb,#dwbtn):active{transform:scale(.95)}';var el=document.createElement('style');el.textContent=css;document.head.appendChild(el)})();
try{lookApply()}catch(e){}
