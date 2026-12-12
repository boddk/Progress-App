/* ===== варианты Aero: Аврора (тёмный, северное сияние), Эко (светлый, природа) и отдельный вид Aqua (Mac OS X) ===== */
(function(){var A={ru:{sty_aurora:'Аврора',sty_eco:'Эко',sty_aqua:'Aqua'},en:{sty_aurora:'Aurora',sty_eco:'Eco',sty_aqua:'Aqua'},uk:{sty_aurora:'Аврора',sty_eco:'Еко',sty_aqua:'Aqua'}};for(var l in A)Object.assign(D[l],A[l])})();
STY.push('aurora','eco','aqua');
var _laVar=lookApply;lookApply=function(){_laVar.apply(this,arguments);var s=styCur(),b=document.body.classList;var av=s==='aurora'||s==='eco';if(av)b.add('aero');b.toggle('aur',s==='aurora');b.toggle('eco',s==='eco');b.toggle('aqua',s==='aqua');if(s==='aqua')b.remove('classic','flat');try{tcSync()}catch(e){}};
var _xVar=xAct;xAct=function(a,D2,b){var k=a==='stysel'&&((D2&&D2.v)||(b&&b.dataset&&b.dataset.v));var r=_xVar.apply(this,arguments);
 var V={aurora:['aero','#3ee6b4','dark'],eco:['aero','#3fae3a','light'],aqua:['pure','#2f7fe0','light']};
 if(V[k]){PR.pal=V[k][0];PR.acc=V[k][1];if(typeof ACC!=='undefined'&&ACC.indexOf(PR.acc)<0)PR.accx=PR.acc;PR.mode=V[k][2];PR.font=k==='aqua'?(FONTS.segoe?'segoe':PR.font):'segoe';sp();applyTheme();lookApply();render()}return r};
(function(){var css=
/* Аврора: ночное небо и медленно переливающееся сияние вместо фото */
'body.aur #aerobg{background:radial-gradient(60% 40% at 20% 30%,rgba(60,240,180,.55),transparent 70%),radial-gradient(50% 35% at 70% 22%,rgba(80,200,255,.45),transparent 70%),radial-gradient(55% 40% at 50% 45%,rgba(170,90,255,.38),transparent 72%),linear-gradient(180deg,#020615 0,#06142c 55%,#0b2a22 100%)!important;background-size:180% 180%,160% 160%,200% 200%,100% 100%!important;animation:aurDrift 28s ease-in-out infinite alternate}'+
'@keyframes aurDrift{0%{background-position:0% 0%,100% 0%,50% 30%,0 0}50%{background-position:60% 20%,40% 30%,20% 10%,0 0}100%{background-position:100% 10%,0% 20%,80% 40%,0 0}}'+
'body.aur #aerobub{opacity:.25}'+
'body.aur{--gp:linear-gradient(165deg,rgba(255,255,255,.1),rgba(120,255,220,.04))!important;--gc:linear-gradient(170deg,rgba(255,255,255,.12),rgba(120,255,220,.05))!important;--rim:rgba(170,255,230,.45);--rim2:rgba(170,255,230,.22)}'+
/* Эко: светлый, зелёный, вода и трава */
'body.eco #aerobg{filter:saturate(1.25) hue-rotate(-8deg)}body.eco{--gc:linear-gradient(170deg,rgba(255,255,255,.34),rgba(120,200,90,.22))!important;--gp:linear-gradient(165deg,rgba(255,255,255,.26),rgba(110,190,80,.16))!important}'+
'body.eco :is(.btn,button.icon,.fab)::after{content:none}'+
/* Aqua: полосатый фон, белые окна, леденцовые синие кнопки */
'body.aqua{--bg:#e8ecf2;--cd:#fff;--tx:#1d2733;--mu:#6b7787;--tr:#d9e0ea;--bd:#b7c2d1;background:repeating-linear-gradient(0deg,#eef1f5 0 2px,#e3e8ef 2px 4px)!important}'+
'body.aqua #grain,body.aqua .grainl{display:none!important}'+
'body.aqua *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'+
'body.aqua #side{background:linear-gradient(180deg,#eef2f6,#e1e7ee)!important;border:1px solid #b7c2d1!important;border-radius:10px!important;box-shadow:0 4px 16px rgba(20,40,70,.25)!important;margin:8px 0 8px 8px!important}body.aqua main{background:transparent!important;border:0!important;box-shadow:none!important}'+'body.aqua.hasbg main{background:rgba(238,241,245,.93)!important;border:1px solid #b7c2d1!important;border-radius:10px!important;box-shadow:0 4px 16px rgba(20,40,70,.25)!important;margin:8px!important}html.dkm body.aqua #side,html.dkm body.aqua.hasbg main{background:linear-gradient(180deg,#2b323b,#23292f)!important;border-color:#4b5563!important}'+
'body.aqua :is(.card,.rowc,.hint,.ti,.ovc,.legend,.dlg,.sheet,#mtop,.top.stk,.tbm){background:linear-gradient(180deg,#fdfdfe,#f2f4f8)!important;border:1px solid #b7c2d1!important;border-radius:10px!important;box-shadow:0 2px 8px rgba(20,40,70,.18),inset 0 1px 0 #fff!important}'+
'body.aqua :is(.card,.rowc) :is(.card,.rowc,.ti){box-shadow:none!important;background:#f7f9fb!important}'+
'body.aqua :is(.btn,button.icon,.seg button,#dwbtn,.bkb){background:linear-gradient(180deg,#fdfefe 0,#e7ebf1 50%,#d8dee7 51%,#eef2f6 100%)!important;border:1px solid #9aa6b6!important;border-radius:999px!important;box-shadow:0 1px 2px rgba(0,0,0,.2),inset 0 1px 0 #fff!important;color:#1d2733!important}'+
'body.aqua :is(.btn.pri,.btn.p,button.icon.on,.seg button.on,.fab,#nav button.on,.ni.on,.dmm.me){background:radial-gradient(120% 60% at 50% 0,rgba(255,255,255,.95) 0,rgba(255,255,255,.35) 45%,rgba(255,255,255,0) 55%),linear-gradient(180deg,color-mix(in srgb,var(--ac) 60%,#fff) 0,var(--ac) 60%,color-mix(in srgb,var(--ac) 70%,#fff) 100%)!important;border:1px solid color-mix(in srgb,var(--ac) 65%,#000)!important;color:#fff!important;box-shadow:0 2px 6px color-mix(in srgb,var(--ac) 45%,transparent),inset 0 -3px 6px color-mix(in srgb,var(--ac) 50%,#fff)!important;text-shadow:0 -1px 0 rgba(0,0,0,.25)}'+
'body.aqua :is(.btn.pri,.btn.p,button.icon.on,.seg button.on,.fab,#nav button.on,.ni.on,.dmm.me) *{color:#fff!important}'+
'body.aqua .ni{border-radius:8px!important}body.aqua .ni:not(.on){background:transparent!important;border:0!important;box-shadow:none!important}'+
'body.aqua .bar{background:linear-gradient(180deg,#cfd6e0,#eef1f5)!important;border:1px solid #9aa6b6;border-radius:999px}body.aqua .bar i{background:radial-gradient(120% 70% at 50% 0,rgba(255,255,255,.9) 0,rgba(255,255,255,.2) 50%,transparent 55%),repeating-linear-gradient(-45deg,var(--ac) 0 10px,color-mix(in srgb,var(--ac) 75%,#fff) 10px 20px)!important;border-radius:999px}'+
'body.aqua input[type=range]::-webkit-slider-thumb{background:radial-gradient(circle at 50% 30%,#fff 0,#e6ebf2 45%,#b8c3d2 100%)!important;border:1px solid #8794a6!important;border-radius:50%!important}'+
'body.aqua #nav{background:linear-gradient(180deg,#fdfdfe,#e6eaf0)!important;border:1px solid #b7c2d1!important;border-radius:999px!important;box-shadow:0 6px 18px rgba(20,40,70,.22)!important}body.aqua #nav button:not(.on){background:transparent!important;border:0!important;box-shadow:none!important}'+
'body.aqua :is(input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,select,.fi){background:#fff!important;border:1px solid #9aa6b6!important;border-radius:6px!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.15)!important;color:#1d2733!important}'+
'html.dkm body.aqua{--bg:#1d2229;--cd:#2b323b;--tx:#e8edf3;--mu:#9aa6b6;--tr:#3a434e;--bd:#4b5563;background:repeating-linear-gradient(0deg,#20262e 0 2px,#1b2027 2px 4px)!important}html.dkm body.aqua :is(.card,.rowc,.hint,.ti,.ovc,.legend,.dlg,.sheet,#mtop,.top.stk,.tbm,#nav){background:linear-gradient(180deg,#323a44,#2a3139)!important;border-color:#4b5563!important}html.dkm body.aqua :is(.btn,button.icon,.seg button,#dwbtn,.bkb):not(.on):not(.pri):not(.p){background:linear-gradient(180deg,#56606d 0,#434c57 50%,#38414b 51%,#454e59 100%)!important;border-color:#232930!important;color:#eef2f6!important}'+
/* плитки-превью */
'.stl[data-v=aurora] i{background:radial-gradient(60% 50% at 30% 40%,#3ee6b4,transparent 70%),radial-gradient(50% 45% at 75% 30%,#a65aff,transparent 70%),#06142c!important}'+
'.stl[data-v=eco] i{background:linear-gradient(#8fd6f5,#dff5ff 45%,#7ccf4c 55%,#3f9a2a)!important}'+
'.stl[data-v=aqua] i{background:repeating-linear-gradient(0deg,#eef1f5 0 2px,#e1e6ed 2px 4px)!important}.stl[data-v=aqua] i b{background:linear-gradient(180deg,#bfe0ff,#2f7fe0 60%,#8cc4ff)!important;border-radius:999px!important;border:1px solid #1c5fb4!important}';
var el=document.createElement('style');el.textContent=css;document.head.appendChild(el)})();
try{lookApply()}catch(e){}
