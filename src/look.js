/* --- вид «Минимализм»: сплошной лист без контейнеров, как в Claude --- */
(function(){var A={ru:{look_fl:'Минимализм (всё сплошное, без рамок и фона)'},en:{look_fl:'Minimal (flat, no frames or panels)'},uk:{look_fl:'Мінімалізм (все суцільне, без рамок і тла)'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
(function(){var st=document.createElement('style');st.textContent='body.flat #app{background:transparent!important;border:0!important;border-radius:0!important;padding:6px 4px 28px!important;margin-top:0!important}'
+'body.flat .card,body.flat .ovc,body.flat .fc,body.flat .hint,body.flat .glassc .card{border-top:0!important;padding:14px 2px!important}'
+'body.flat .ti,body.flat .st,body.flat .tk,body.flat .sk,body.flat .ev{border-bottom:1px solid color-mix(in srgb,var(--bd) 45%,transparent)!important}'
+'body.flat .top.stk,body.flat .tbx,body.flat .pill,body.flat .fabs .pill,body.flat .seg{background:transparent!important;border-color:transparent!important;box-shadow:none!important}'
+'body.flat .fact{background:transparent!important;border:0!important;box-shadow:none!important;padding-left:2px!important}'
+'body.flat .setrow,body.flat .chip{background:transparent!important}'
+'body.flat #nav{background:var(--bg)!important;border-top:1px solid color-mix(in srgb,var(--bd) 45%,transparent)!important}'
+'body.flat #side{background:var(--bg)!important;border-right:1px solid color-mix(in srgb,var(--bd) 45%,transparent)!important}'
+'body.flat #rail{background:var(--bg)!important}'
+'body.flat .bar,body.flat .bar i{border-radius:1px!important}'
+'body.flat #modal .dlg{border:1px solid var(--bd)!important}'
+'body.flat .fab{box-shadow:none!important}';document.head.appendChild(st)})();
var _laFl=lookApply;lookApply=function(){_laFl.apply(this,arguments);var f=PR.look==='flat';document.body.classList.toggle('flat',f);if(f)document.body.classList.add('classic')};
var _rlFl=render;render=function(){var r=_rlFl.apply(this,arguments);try{var c=document.querySelector('[data-act=lookc]'),row=c&&c.closest('.setrow');if(row&&!document.querySelector('[data-act=lookf]'))row.insertAdjacentHTML('afterend','<div class="setrow"><span>'+T('look_fl')+'</span>'+swb('lookf',PR.look==='flat')+'</div>');var cs=c&&c.closest('.sw,label,button')}catch(e){}return r};
var _xlFl=xAct;xAct=function(a,D2,b){if(a==='lookf'){PR.look=PR.look==='flat'?'':'flat';sp();render();return 1}if(a==='lookc'){PR.look=(PR.look==='classic')?'':'classic';sp();render();return 1}return _xlFl.apply(this,arguments)};
