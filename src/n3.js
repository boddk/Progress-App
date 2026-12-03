/* патч 13: системное меню правой кнопки, центр плашек, стопка плашек */
document.addEventListener('contextmenu',function(e){var t=e.target;if(t&&t.closest&&t.closest('input,textarea,[contenteditable=true],[data-ctx],button[title],button[data-tt]'))return;e.preventDefault()});
/* центр контентной области (учёт боковой панели) для плавающих плашек */
function n3Cx(){try{var a=document.getElementById('app');if(!a)return;var r=a.getBoundingClientRect();if(r.width<200)return;var c=Math.round(r.left+r.width/2);if(innerWidth<900)c=Math.round(innerWidth/2);document.documentElement.style.setProperty('--cx',c+'px')}catch(e){}}
window.addEventListener('resize',n3Cx);setInterval(n3Cx,1000);setTimeout(n3Cx,300);
/* стопка плавающих плашек: не перекрывают друг друга, а сдвигаются */
function n3Stack(){try{var vr=document.getElementById('vrec'),off=vr?vr.offsetHeight+28:92,sa='env(safe-area-inset-bottom,0px)';['fcp','fci','fcl','toast'].forEach(function(id){var e=document.getElementById(id);if(!e)return;var vis=id==='toast'?e.classList.contains('on'):getComputedStyle(e).display!=='none';if(!vis)return;var base=id==='toast'?8:0;e.style.bottom='calc('+(off+base)+'px + '+sa+')';off+=e.offsetHeight+10})}catch(e){}}
setInterval(n3Stack,250);
