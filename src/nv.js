/* вкладка «Идеи» живёт внутри «Проектов»: переключатель сверху */
function nvSw(a){return'<div class="seg fit nvs" style="margin:10px 0 12px"><button data-act="sec" data-v="proj"'+(a==='p'?' class="on"':'')+' title="'+esc(T('projects'))+'">'+I('listr',18)+'</button><button data-act="sec" data-v="ideas"'+(a==='i'?' class="on"':'')+' title="'+esc(T('ideas'))+'">'+I('bulb',18)+'</button></div>'}
var _nvOv=overview;overview=function(){var h=_nvOv.apply(this,arguments),i=h.indexOf('</div>');return i<0?h:h.slice(0,i+6)+nvSw('p')+h.slice(i+6)};
var _nvId=ideasHtml;ideasHtml=function(){var h=_nvId.apply(this,arguments),i=h.indexOf('</h2>');return i<0?h:h.slice(0,i+5)+nvSw('i')+h.slice(i+5)};
/* колокольчик рядом с «…» в свёрнутой верхней панели телефона */
(function(){var m=document.getElementById('mtop'),g=document.getElementById('mtg');if(m&&g&&!document.getElementById('mbl')){var s=document.createElement('span');s.id='mbl';m.insertBefore(s,g)}})();
var _nvR=render;render=function(){var r=_nvR.apply(this,arguments);try{var b=document.getElementById('mbl');if(b)b.innerHTML=bellHtml();var f=document.getElementById('mfb');if(!f){f=document.createElement('div');f.id='mfb';document.body.appendChild(f)}f.innerHTML=bellHtml()}catch(e){}return r};
