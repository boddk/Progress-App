/* ===== звуки в стиле Vista (выключены по умолчанию) и аквариум с рыбками над входом в Aero ===== */
(function(){var A={ru:{snd_set:'Звуки (галочка, закрытый день)'},en:{snd_set:'Sounds (check, day done)'},uk:{snd_set:'Звуки (галочка, закритий день)'}};for(var l in A)Object.assign(D[l],A[l])})();

/* звуки: синтез на WebAudio, без файлов */
var SND=null;function sndCtx(){try{if(!SND)SND=new (window.AudioContext||window.webkitAudioContext)();if(SND.state==='suspended')SND.resume();return SND}catch(e){return null}}
function sndTone(c,f,t0,d,g,type){var o=c.createOscillator(),v=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,c.currentTime+t0);v.gain.setValueAtTime(0,c.currentTime+t0);v.gain.linearRampToValueAtTime(g,c.currentTime+t0+.015);v.gain.exponentialRampToValueAtTime(.0001,c.currentTime+t0+d);o.connect(v);v.connect(c.destination);o.start(c.currentTime+t0);o.stop(c.currentTime+t0+d+.05);return o}
function sndBloop(){if(!PR.snd)return;var c=sndCtx();if(!c)return;var o=sndTone(c,520,0,.22,.18);o.frequency.exponentialRampToValueAtTime(1040,c.currentTime+.12)}
function sndChord(){if(!PR.snd)return;var c=sndCtx();if(!c)return;[523.25,659.25,783.99,1046.5].forEach(function(f,i){sndTone(c,f,i*.09,1.4,.09)});sndTone(c,1567.98,.4,1.2,.04,'triangle')}
document.addEventListener('change',function(e){var t=e.target;if(t&&t.type==='checkbox'&&t.checked&&/^(tidone|tsk)$/.test(t.dataset.act||''))sndBloop()},true);
var SNDP=null;var _rdSnd=render;render=function(){var r=_rdSnd.apply(this,arguments);try{var p=todayPct();if(SNDP!==null&&SNDP<100&&p>=100)sndChord();SNDP=p}catch(e){}
 try{var f=document.querySelector('[data-act=tbxoff]'),row=f&&f.closest('.setrow');if(row&&!document.querySelector('[data-act=sndoff]'))row.insertAdjacentHTML('afterend','<div class="setrow"><span>'+T('snd_set')+'</span>'+swb('sndoff',!!PR.snd)+'</div>')}catch(e){}return r};
var _xSnd=xAct;xAct=function(a,D2,b){if(a==='sndoff'){PR.snd=!PR.snd;sp();render();if(PR.snd)sndBloop();return 1}return _xSnd.apply(this,arguments)};

/* аквариум над входом */
function fishSvg(c1,c2){return'<svg viewBox="0 0 120 70" width="120" height="70"><defs><radialGradient id="fg'+c1.slice(1)+'" cx="40%" cy="35%"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></radialGradient></defs><path d="M95 35 L118 15 Q112 35 118 55 Z" fill="'+c2+'" opacity=".9"/><ellipse cx="58" cy="35" rx="40" ry="22" fill="url(#fg'+c1.slice(1)+')"/><path d="M48 14 Q60 2 72 14" fill="'+c1+'" opacity=".85"/><path d="M50 56 Q58 66 68 56" fill="'+c1+'" opacity=".8"/><circle cx="30" cy="30" r="5" fill="#fff"/><circle cx="29" cy="30" r="2.6" fill="#1b1b1b"/><ellipse cx="50" cy="24" rx="16" ry="5" fill="#fff" opacity=".45"/></svg>'}
var _auFish=authHtml;authHtml=function(){var h=_auFish.apply(this,arguments);var bub='';for(var i=0;i<9;i++)bub+='<i style="left:'+(8+i*11)+'%;animation-delay:-'+(i*1.3).toFixed(1)+'s;animation-duration:'+(5+i%4)+'s;width:'+(6+i%3*4)+'px;height:'+(6+i%3*4)+'px"></i>';
 return'<div class="aqtank"><div class="aqcaus"></div>'+bub+'<div class="aqf aqf1">'+fishSvg('#ff9a1f','#e2510c')+'</div><div class="aqf aqf2">'+fishSvg('#ffc93a','#f0761a')+'</div><div class="aqsand"></div></div>'+h};
(function(){var st=document.createElement('style');st.textContent=
'.aqtank{display:none}body.aero .aqtank{display:block;position:relative;height:190px;margin:0 0 14px;border-radius:22px;overflow:hidden;border:2px solid rgba(255,255,255,.75);background:linear-gradient(180deg,#9fe6ff 0,#36b4ea 40%,#0e74c2 100%);box-shadow:0 10px 30px rgba(0,60,140,.3),inset 0 2px 0 rgba(255,255,255,.8)}'+
'.aqcaus{position:absolute;inset:-20%;background:radial-gradient(40% 20% at 30% 20%,rgba(255,255,255,.35),transparent 70%),radial-gradient(30% 18% at 70% 35%,rgba(255,255,255,.28),transparent 70%),radial-gradient(35% 20% at 50% 10%,rgba(255,255,255,.3),transparent 70%);animation:aqC 9s ease-in-out infinite alternate}'+
'@keyframes aqC{to{transform:translate(6%,4%) scale(1.08)}}'+
'.aqtank>i{position:absolute;bottom:-14px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 18%,rgba(255,255,255,.25) 50%,rgba(255,255,255,.6) 70%,transparent 72%);animation:aqB linear infinite}'+
'@keyframes aqB{to{transform:translateY(-220px)}}'+
'.aqf{position:absolute;width:120px;height:70px;filter:drop-shadow(0 4px 6px rgba(0,40,90,.35))}.aqf1{top:38px;animation:aqS1 14s linear infinite}.aqf2{top:100px;transform:scale(.7);animation:aqS2 19s linear infinite}'+
'@keyframes aqS1{0%{left:110%;transform:scaleX(1)}48%{left:-30%;transform:scaleX(1)}50%{left:-30%;transform:scaleX(-1)}98%{left:110%;transform:scaleX(-1)}100%{left:110%;transform:scaleX(1)}}'+
'@keyframes aqS2{0%{left:-30%;transform:scale(-.7,.7)}48%{left:110%;transform:scale(-.7,.7)}50%{left:110%;transform:scale(.7,.7)}98%{left:-30%;transform:scale(.7,.7)}100%{left:-30%;transform:scale(-.7,.7)}}'+
'.aqsand{position:absolute;left:0;right:0;bottom:0;height:26px;background:radial-gradient(60% 100% at 30% 100%,#f3dc9a,transparent 70%),radial-gradient(60% 100% at 75% 100%,#e8cf86,transparent 70%),linear-gradient(transparent,#e9d28e)}'+
'html.dkm body.aero .aqtank{background:linear-gradient(180deg,#1a4f7a 0,#0b2e52 50%,#051a30 100%)}'+
'@media(prefers-reduced-motion:reduce){.aqf,.aqtank>i,.aqcaus{animation:none}}';document.head.appendChild(st)})();
