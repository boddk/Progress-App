/* ---- patch 8: focus keeper, back chip, in-app banners, chart tooltip ---- */
var NB=null,nbT=0;
var _rd38=render;render=function(){var a=document.activeElement,key=null,sel='';if(a&&a.tagName==='TEXTAREA'&&a.classList&&a.classList.contains('ain')){key=a.dataset.act;sel='.ain[data-act="'+key+'"]';['p','s','id'].forEach(function(k){if(a.dataset[k])sel+='[data-'+k+'="'+a.dataset[k]+'"]'})}
 var r=_rd38.apply(this,arguments);
 if(key){try{var n=document.querySelector(sel);if(n&&n!==document.activeElement){n.focus({preventScroll:true});n.setSelectionRange(n.value.length,n.value.length)}}catch(e){}}
 try{bkChip()}catch(e){}return r};
document.addEventListener('input',function(e){var t=e.target;if(t&&t.tagName==='TEXTAREA'&&t.classList.contains('ain')){var y=window.scrollY,f=function(){if(Math.abs(window.scrollY-y)>1)window.scrollTo(0,y)};requestAnimationFrame(f);setTimeout(f,90)}},true);
/* back chip after jumping from a notification */
var _nn38=nfNav;nfNav=function(g){var snap={sec:sec,cur:cur,fv:FV,chl:UI.chl,lk:UI.lk,y:window.scrollY};var r=_nn38.apply(this,arguments);if(snap.sec!==sec||snap.cur!==cur||snap.fv!==FV||snap.chl!==UI.chl)NB=snap;else NB=null;try{bkChip()}catch(e){}return r};
var _ss38=setSec;setSec=function(){NB=null;return _ss38.apply(this,arguments)};
function bkChip(){var el=$('bkc');if(!el){el=document.createElement('div');el.id='bkc';document.body.appendChild(el)}
 var show=NB&&(sec!==NB.sec||cur!==NB.cur||FV!==NB.fv||UI.chl!==NB.chl);el.innerHTML=show?'<button class="bkb" data-act="nbback">'+I('back',18)+'<span>'+esc(T('back'))+'</span></button>':'';}
var _xv38=xAct;xAct=function(a,D2,b){
 if(a==='nbback'){var n=NB;NB=null;if(n){closeM();UI.lk=n.lk;sec=n.sec;cur=n.cur;FV=n.fv;UI.chl=n.chl;render();scrollTo(0,n.y||0)}return 1}
 return _xv38.apply(this,arguments)};
/* in-app banner for new notifications (one at a time, swipe up to dismiss) */
var _na38=nfAdd;nfAdd=function(t,ti,b,k,g){var n0=PR.nf&&PR.nf[0]?PR.nf[0].id:null;var r=_na38.apply(this,arguments);var x=PR.nf&&PR.nf[0];if(x&&x.id!==n0&&!document.hidden&&t!=='upd'&&!$('modal').innerHTML)nbShow(x);return r};
function nbShow(x){var el=$('nbn');if(!el){el=document.createElement('div');el.id='nbn';document.body.appendChild(el);var y0=null,mv=0;el.addEventListener('pointerdown',function(e){y0=e.clientY;mv=0});el.addEventListener('pointermove',function(e){if(y0===null)return;var d=e.clientY-y0;if(d<-18){mv=1;el.classList.remove('on');y0=null}});el.addEventListener('pointerup',function(){y0=null});el.addEventListener('click',function(){if(mv)return;var id=el.dataset.n,x2=(PR.nf||[]).find(function(y){return y.id===id});el.classList.remove('on');if(x2&&x2.g)nfNav(x2.g);else nfOpen('n')})}
 el.dataset.n=x.id;el.innerHTML='<div class="nbc"><b>'+esc(x.ti||'')+'</b><span>'+esc(x.b||'')+'</span></div>';el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(nbT);nbT=setTimeout(function(){el.classList.remove('on')},5500)}
/* chart tooltip near the cursor / finger */
var _sk38=spark;spark=function(a,w,h,c){var s=_sk38.apply(this,arguments);var d=window.SPD;window.SPD=null;if(!s)return s;return s.replace('<svg','<svg class="spk" data-v="'+a.join('|')+'"'+(d?' data-d="'+esc(d.join('|'))+'"':''))};
(function(){var tip=null;function f(e){var s=e.target&&e.target.closest?e.target.closest('svg.spk'):null;if(!s){if(tip)tip.style.display='none';return}
 var v=s.dataset.v.split('|'),d=s.dataset.d?s.dataset.d.split('|'):[],r=s.getBoundingClientRect(),i=Math.max(0,Math.min(v.length-1,Math.round((e.clientX-r.left)/r.width*(v.length-1)))),ds='';
 if(d[i]){try{ds=new Date(String(d[i]).slice(0,10)+'T12:00:00').toLocaleDateString(PR.lang==='en'?'en-GB':PR.lang==='uk'?'uk-UA':'ru-RU',{day:'numeric',month:'short'})+' · '}catch(x){ds=''}}
 if(!tip){tip=document.createElement('div');tip.id='spt';document.body.appendChild(tip)}tip.textContent=ds+v[i]+'%';tip.style.display='block';var x=Math.min(innerWidth-tip.offsetWidth-8,Math.max(8,e.clientX+12));tip.style.left=x+'px';tip.style.top=Math.max(8,e.clientY-40)+'px'}
 document.addEventListener('pointermove',f);document.addEventListener('pointerdown',f);document.addEventListener('pointerup',function(e){if(e.pointerType==='touch'&&tip)setTimeout(function(){tip.style.display='none'},900)})})();
