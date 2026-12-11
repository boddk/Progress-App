/* ===== Aero как Vista и Windows 7 (по frutigeraeroarchive.org, темы Frutiger Aero и Longhorn):
   каждый элемент отдельный, тонкая рамка с тиснением, маленькие скругления, прямоугольные глянцевые кнопки,
   плашки-заголовки у групп, плотно. Без нарисованных фигурами рыбок и пузырей. ===== */
(function(){var B='html body.aero:not(#z)';var css=
B+'{--tx:#10243a;--mu:#4c6075;--ap:rgba(255,255,255,.84);--ab:rgba(30,70,110,.5);--abv:inset 0 1px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(255,255,255,.35),0 1px 4px rgba(0,30,60,.28);'+
'--aplate:linear-gradient(180deg,color-mix(in srgb,var(--ac) 45%,#fff) 0,color-mix(in srgb,var(--ac) 85%,#fff) 48%,var(--ac) 52%,color-mix(in srgb,var(--ac) 80%,#fff) 100%);--aplb:color-mix(in srgb,var(--ac) 60%,#000);'+
'--aitem:linear-gradient(180deg,#ffffff 0,#f1f5f9 48%,#e0e8f0 52%,#f4f7fa 100%);--aitb:#9fb1c4;--aitx:#10243a;'+
'--aon:linear-gradient(180deg,color-mix(in srgb,var(--ac) 45%,#fff) 0,color-mix(in srgb,var(--ac) 85%,#fff) 48%,var(--ac) 52%,color-mix(in srgb,var(--ac) 80%,#fff) 100%);color:#10243a}'+
'html.dkm body.aero:not(#z){--tx:#eef2f5;--mu:#9aa6b2;--ap:rgba(14,16,19,.84);--ab:rgba(0,0,0,.85);--abv:inset 0 1px 0 rgba(255,255,255,.14),inset 0 0 0 1px rgba(255,255,255,.05),0 1px 5px rgba(0,0,0,.5);'+
'--aplate:linear-gradient(180deg,#636a73 0,#383d44 48%,#1f2327 52%,#2d3237 100%);--aplb:#08090b;'+
'--aitem:linear-gradient(180deg,#454b52 0,#2b3036 48%,#1a1d21 52%,#262a2f 100%);--aitb:#07080a;--aitx:#e9edf0;color:#eef2f5}'+
/* убрать нарисованное: пузыри, рыбки, лопающиеся пузыри */
B+' #aerobub,'+B+' .aqtank,.aeropop{display:none!important}'+B+'::before{display:none!important}'+
/* текст обычный, без тени */
B+' :is(#side,main,#app,.dlg,.sheet,#mtop,.tbm,#fcv,#zen){--tx:#10243a;--mu:#4c6075}'+'html.dkm body.aero:not(#z) :is(#side,main,#app,.dlg,.sheet,#mtop,.tbm,#fcv,#zen){--tx:#eef2f5;--mu:#9aa6b2}'+B+' :is(#side,main,#app,.dlg,.sheet,#nav,#zen,#fcv) *{text-shadow:none!important}'+B+' :is(#side,main,.dlg,.sheet,.tbm) :is(.tn,.pt,h1,h2,b,span,div,p,label,small,.pct,.bigpct):not(.on):not(.on *):not(.ni.on *){color:var(--tx)}'+B+' :is(#side,main,.dlg,.sheet){color:var(--tx)}'+
B+' :is(h1,h2,.pt,.brand){color:var(--tx)!important;font-weight:600!important;text-shadow:none!important}'+
B+' .muted{color:var(--mu)!important}'+
/* панели: плотное стекло, тонкая рамка и тиснение, скругление 6px */
B+' :is(.card,.rowc,.hint,.ovc,.fc,.legend,.ti,.prev,.sbar,#mtop,.tbm){background:var(--ap)!important;background-image:none!important;border:1px solid var(--ab)!important;border-radius:6px!important;box-shadow:var(--abv)!important;-webkit-backdrop-filter:blur(6px)!important;backdrop-filter:blur(6px)!important;color:var(--tx)!important}'+
B+' :is(.card,.rowc) :is(.card,.rowc,.ti){background:transparent!important;border:0!important;border-top:1px solid color-mix(in srgb,var(--ab) 50%,transparent)!important;border-radius:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'+
B+' main :is(.card,.rowc,.ti,.hint){margin-bottom:6px!important}'+B+' #app .ti{padding:8px 10px!important}'+B+' .card{padding:10px 12px!important}'+
B+' :is(.dlg,.sheet){background:var(--ap)!important;border:1px solid var(--ab)!important;border-radius:6px!important;box-shadow:0 10px 30px rgba(0,0,0,.4),var(--abv)!important}'+
B+' #mtop{padding:3px!important;gap:3px}'+
/* боковое меню: окно с рамкой, внутри отдельные глянцевые полоски */
B+' #side{background:var(--ap)!important;border:1px solid var(--ab)!important;border-radius:6px!important;box-shadow:var(--abv)!important;margin:8px 0 8px 8px!important}'+
B+' .ni{background:var(--aitem)!important;border:1px solid var(--aitb)!important;border-radius:4px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6)!important;color:var(--aitx)!important;margin:0 0 3px!important;padding-top:5px!important;padding-bottom:5px!important}'+B+' .ni *{color:var(--aitx)!important}'+
B+' .ni.on{background:var(--aon)!important;border-color:color-mix(in srgb,var(--ac) 60%,#000)!important;color:var(--acx,#fff)!important}'+B+' .ni.on *{color:var(--acx,#fff)!important}'+
/* плашки-заголовки групп */
B+' :is(.sl,.grp,.sgd){display:block;background:var(--aplate)!important;border:1px solid var(--aplb)!important;border-radius:4px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.45)!important;color:#fff!important;text-shadow:0 1px 1px rgba(0,0,0,.45)!important;padding:3px 10px!important;font-weight:600!important;letter-spacing:0!important;text-transform:none!important}'+B+' :is(.sl,.grp,.sgd) *{color:#fff!important;opacity:1!important}'+B+' main :is(.tdhn,.muted.small):not(.card *):not(.hint *):not(div:has(> h2.pt) *):not(.ti *):not(.dlg *){text-shadow:0 1px 2px rgba(0,0,0,.6),0 0 6px rgba(0,0,0,.4)!important;color:#fff!important}'+
/* кнопки: прямоугольные глянцевые, скругление 4px */
B+' :is(.btn,button.icon,.seg button),'+B+' #dwbtn,'+B+' #bkc .bkb{background:var(--aitem)!important;border:1px solid var(--aitb)!important;border-radius:4px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 2px rgba(0,0,0,.2)!important;color:var(--aitx)!important;min-width:0!important;min-height:0!important}'+
B+' :is(.btn,button.icon,.seg button) *{color:var(--aitx)!important}'+B+' :is(.btn,button.icon,.seg button) svg{filter:none!important}'+
B+' :is(.btn.pri,.btn.p,button.icon.on,.seg button.on,#nav button.on,.dmm.me){background:var(--aon)!important;border:1px solid color-mix(in srgb,var(--ac) 60%,#000)!important;color:var(--acx,#fff)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)!important}'+B+' :is(.btn.pri,.btn.p,button.icon.on,.seg button.on,#nav button.on,.dmm.me) *{color:var(--acx,#fff)!important}'+
B+' .fab{background:var(--aon)!important;border:1px solid color-mix(in srgb,var(--ac) 60%,#000)!important;border-radius:8px!important;width:52px!important;height:52px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 3px 10px rgba(0,0,0,.35)!important}'+
B+' .seg{background:color-mix(in srgb,var(--ap) 80%,#000)!important;border:1px solid var(--ab)!important;border-radius:5px!important;box-shadow:inset 0 1px 3px rgba(0,0,0,.3)!important;padding:2px!important;gap:2px}'+
B+' .top.stk,'+B+' #app .top.stk.tbxw{background:transparent!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'+
/* нижнее меню телефона: панель задач Windows 7 */
B+' #nav{background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,.08) 50%,rgba(0,0,0,.25) 51%,rgba(0,0,0,.15))!important;background-color:rgba(20,60,100,.75)!important;border:1px solid rgba(0,0,0,.6)!important;border-radius:6px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 4px 14px rgba(0,0,0,.35)!important}'+
'html.dkm '+B.slice(5)+' #nav{background-color:rgba(10,12,15,.85)!important}'+
B+' #nav button:not(.on){background:transparent!important;border-color:transparent!important;box-shadow:none!important;color:#fff!important}'+B+' #nav button:not(.on) *{color:#fff!important}'+B+' #nav button{border-radius:4px!important}'+
/* поля */
B+' :is(input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,select,.fi){background:#fff!important;color:#10243a!important;border:1px solid #8a9bb0!important;border-radius:3px!important;box-shadow:inset 0 1px 2px rgba(0,0,0,.18)!important;text-shadow:none!important}'+
'html.dkm '+B.slice(5)+' :is(input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,select,.fi){background:#0d0f12!important;color:#eef2f5!important;border-color:#3a4048!important}'+
B+' :is(input,textarea)::placeholder{color:#7d8ea2!important}'+
/* полоски прогресса: прямоугольнее */
B+' .bar,'+B+' .bar i{border-radius:3px!important}'+
B+' input[type=range]::-webkit-slider-runnable-track{border-radius:3px!important}'+
B+' input[type=range]::-webkit-slider-thumb{border-radius:3px!important;width:14px!important;background:var(--aitem)!important;border:1px solid var(--aitb)!important;box-shadow:0 1px 3px rgba(0,0,0,.35)!important}'+
/* чат */
B+' .dmm:not(.me){background:var(--aitem)!important;border:1px solid var(--aitb)!important;border-radius:6px!important;color:var(--aitx)!important;box-shadow:none!important}'+B+' .dmm{border-radius:6px!important}'+
/* фокус и полноэкранный режим: окна такие же */
B+' :is(#fcv,#zen) :is(.card,.rowc,.ti,.fcir){background:var(--ap)!important;border:1px solid var(--ab)!important;border-radius:6px!important;color:var(--tx)!important}'+B+' :is(#fcv,#zen){color:#fff}'+
B+' :is(#fcv,#zen) :is(.card,.rowc,.ti,.fcir) *{color:var(--tx)}'+
/* узкое меню-иконки (рейл): окно с рамкой, иконки на глянцевых кнопках */B+' #rail{background:var(--ap)!important;border:1px solid var(--ab)!important;border-left:0!important;border-radius:0 6px 6px 0!important;box-shadow:var(--abv)!important;-webkit-backdrop-filter:blur(8px)!important;backdrop-filter:blur(8px)!important}'+B+' #rail .ri{background:var(--aitem)!important;border:1px solid var(--aitb)!important;border-radius:4px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 2px rgba(0,0,0,.2)!important;color:var(--aitx)!important;opacity:1!important}'+B+' #rail .ri *{color:var(--aitx)!important;stroke:currentColor}'+B+' #rail .ri.on{background:var(--aon)!important;border-color:color-mix(in srgb,var(--ac) 60%,#000)!important;color:var(--acx,#fff)!important}'+B+' #rail .ri.on *{color:var(--acx,#fff)!important}'+/* плавающие плашки фокуса и выбора: обычные окна с рамкой */B+' :is(#fcl,#fcp){background:var(--ap)!important;background-image:none!important;border:1px solid var(--ab)!important;border-radius:6px!important;box-shadow:var(--abv),0 4px 14px rgba(0,0,0,.3)!important;-webkit-backdrop-filter:blur(8px)!important;backdrop-filter:blur(8px)!important;color:var(--tx)!important}'+B+' :is(#fcl,#fcp) *{color:var(--tx)}'+B+' :is(#fcl,#fcp) :is(button.on,.btn.pri) *{color:var(--acx,#fff)}'+/* заголовок раздела на плашке, как «Introduction Page» */B+' main :is(div,section):has(> h2.pt):not(.card):not(.card *):not(.duotop){background:var(--ap)!important;border:1px solid var(--ab)!important;border-radius:6px!important;box-shadow:var(--abv)!important;padding:6px 12px!important;margin:0 0 6px!important;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}'+B+' main > h2.pt,'+B+' main > div > h2.pt:only-child{background:var(--aplate)!important;border:1px solid var(--aplb)!important;border-radius:4px!important;color:#fff!important;padding:4px 12px!important;text-shadow:0 1px 1px rgba(0,0,0,.4)!important}'+/* телефон: без размытия у каждой карточки, панели плотные */
'@media(max-width:899px){'+B+' :is(.card,.rowc,.hint,.ovc,.legend,.ti,#mtop,.tbm){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'+B+'{--ap:rgba(255,255,255,.9)}html.dkm body.aero:not(#z){--ap:rgba(14,16,19,.9)}'+B+' #side{background:var(--ap)!important;-webkit-backdrop-filter:blur(14px)!important;backdrop-filter:blur(14px)!important}}';
var el=document.createElement('style');el.textContent=css;document.head.appendChild(el)})();
