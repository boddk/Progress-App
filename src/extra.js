/* photo drag between paragraphs */
(function(){var D=null,P=null;
function blocks(ed,ex){return[].filter.call(ed.childNodes,function(n){return n!==ex&&n.nodeType===1})}
function start(){var att=P.att;D={att:att,ed:P.ed};P=null;snap('h_note');att.classList.add('dragging');document.body.classList.add('drg')}
function move(y){var ed=D.ed,bl=blocks(ed,D.att),ref=null;for(var i=0;i<bl.length;i++){var r=bl[i].getBoundingClientRect();if(y<r.top+r.height/2){ref=bl[i];break}}
 if(ref===null){if(ed.lastChild!==D.att)ed.appendChild(D.att)}else if(D.att.nextSibling!==ref)ed.insertBefore(D.att,ref)}
function fin(){if(P){clearTimeout(P.tm);P=null}if(!D)return;var ed=D.ed;D.att.classList.remove('dragging');document.body.classList.remove('drg');D=null;ensureTail(ed);saveNote(ed)}
document.addEventListener('pointerdown',function(e){var att=e.target.closest&&e.target.closest('.nedit:not(.ro) .att');if(!att||(e.pointerType==='mouse'&&e.button>0))return;
 P={x:e.clientX,y:e.clientY,att:att,ed:att.closest('.nedit'),touch:e.pointerType!=='mouse'};if(P.touch)P.tm=setTimeout(function(){if(P)start()},320)});
document.addEventListener('pointermove',function(e){if(D){move(e.clientY);return}if(!P)return;var d=Math.abs(e.clientX-P.x)+Math.abs(e.clientY-P.y);
 if(P.touch){if(d>10){clearTimeout(P.tm);P=null}}else if(d>6)start()});
document.addEventListener('pointerup',fin);document.addEventListener('pointercancel',fin);
document.addEventListener('touchmove',function(e){if(D)e.preventDefault()},{passive:false});
document.addEventListener('dragstart',function(e){if(e.target.closest&&e.target.closest('.nedit .att'))e.preventDefault()});
})();
