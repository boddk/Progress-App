/* ===== Aero: полоски как в Vista (глянец и бегущий блик), блик на стекле, живые пузыри ===== */
(function(){
var css=
/* 1. полоски прогресса: глянцевая заливка с бегущим бликом */
'body.aero .bar{position:relative;background:linear-gradient(180deg,rgba(0,30,60,.35),rgba(255,255,255,.18))!important;border:1px solid rgba(255,255,255,.55);box-shadow:inset 0 1px 3px rgba(0,30,70,.35)}'+
'body.aero .bar i{position:relative;overflow:hidden;background:linear-gradient(180deg,color-mix(in srgb,var(--ac) 35%,#fff) 0,color-mix(in srgb,var(--ac) 80%,#fff) 45%,var(--ac) 50%,color-mix(in srgb,var(--ac) 75%,#000) 100%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}'+
'body.aero .bar i::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:45%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);animation:aeroShine 2.6s ease-in-out infinite}'+
'@keyframes aeroShine{0%{left:-60%}70%,100%{left:120%}}'+
'body.aero input[type=range]::-webkit-slider-runnable-track{background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.12) 48%,transparent 52%) 0 0/var(--p,0%) 100% no-repeat,linear-gradient(180deg,color-mix(in srgb,var(--ac) 70%,#fff),var(--ac) 55%,color-mix(in srgb,var(--ac) 75%,#000)) 0 0/var(--p,0%) 100% no-repeat,linear-gradient(180deg,rgba(0,30,60,.35),rgba(255,255,255,.2))!important;border:1px solid rgba(255,255,255,.5);box-shadow:inset 0 1px 3px rgba(0,30,70,.3)}'+
/* 3. блик на стекле: диагональный отсвет в верхнем левом углу, как на окнах Windows 7 */
'html body.aero :is(.card,.rowc,.hint,.ti,.ovc,.legend):not(#zz){background-image:linear-gradient(128deg,rgba(255,255,255,.34) 0,rgba(255,255,255,.1) 22%,rgba(255,255,255,0) 40%),var(--gc)!important}'+
'html body.aero :is(.card,.rowc) :is(.card,.rowc,.ti):not(#zz){background-image:none!important}'+
/* 4. пузыри */
'#aerobub{display:none;position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}body.aero #aerobub{display:block}'+
'#aerobub b{position:absolute;bottom:-160px;border-radius:50%;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0 6%,rgba(255,255,255,.28) 24%,rgba(255,255,255,.07) 58%,rgba(255,255,255,.4) 70%,transparent 72%);animation:aeroRise linear infinite;will-change:transform}'+
'@keyframes aeroRise{0%{transform:translate3d(0,0,0)}50%{transform:translate3d(24px,-55vh,0)}100%{transform:translate3d(-10px,-115vh,0)}}'+
'html.dkm body.aero #aerobub{opacity:.45}'+
'.aeropop{position:fixed;z-index:9999;pointer-events:none;border-radius:50%;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95) 0 8%,rgba(255,255,255,.3) 30%,rgba(255,255,255,.08) 60%,rgba(255,255,255,.6) 70%,transparent 72%);animation:aeroPop .55s ease-out forwards}'+
'@keyframes aeroPop{0%{transform:scale(.4);opacity:1}70%{transform:scale(1.25);opacity:.9}100%{transform:scale(1.6);opacity:0}}'+
'body.aero::before{display:none!important}'+
'@media(prefers-reduced-motion:reduce){body.aero .bar i::after,#aerobub b{animation:none}#aerobub{display:none!important}}';
var el=document.createElement('style');el.textContent=css;document.head.appendChild(el);
var L=document.createElement('div');L.id='aerobub';
var n=matchMedia('(max-width:899px)').matches?6:11,h='';
for(var i=0;i<n;i++){var s=26+((i*37)%70),x=(i*97)%100,d=18+((i*13)%17),dl=-((i*7)%d);h+='<b style="left:'+x+'%;width:'+s+'px;height:'+s+'px;animation-duration:'+d+'s;animation-delay:'+dl+'s"></b>'}
L.innerHTML=h;document.body.appendChild(L);
/* пузырь лопается, когда отмечаешь задачу */
document.addEventListener('change',function(e){var t=e.target;if(!document.body.classList.contains('aero')||!t||t.type!=='checkbox'||!t.checked)return;var r=t.getBoundingClientRect(),p=document.createElement('i');var s=46;p.className='aeropop';p.style.cssText='left:'+(r.left+r.width/2-s/2)+'px;top:'+(r.top+r.height/2-s/2)+'px;width:'+s+'px;height:'+s+'px';document.body.appendChild(p);setTimeout(function(){p.remove()},600)},true);
})();
