/* вкладка «Идеи» живёт внутри «Проектов»: переключатель сверху */
function nvSw(a){return'<div class="seg fit nvs" style="margin:10px 0 12px"><button data-act="sec" data-v="proj"'+(a==='p'?' class="on"':'')+' title="'+esc(T('projects'))+'">'+I('listr',18)+'</button><button data-act="sec" data-v="ideas"'+(a==='i'?' class="on"':'')+' title="'+esc(T('ideas'))+'">'+I('bulb',18)+'</button></div>'}
var _nvOv=overview;overview=function(){var h=_nvOv.apply(this,arguments),i=h.indexOf('</div>');return i<0?h:h.slice(0,i+6)+nvSw('p')+h.slice(i+6)};
var _nvId=ideasHtml;ideasHtml=function(){var h=_nvId.apply(this,arguments),i=h.indexOf('</h2>');return i<0?h:h.slice(0,i+5)+nvSw('i')+h.slice(i+5)};
