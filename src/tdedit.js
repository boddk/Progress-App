/* ===== «Дела»: правка задачи в отдельном окне (как в «Идеях») и кнопки раздела под троеточием ===== */
(function(){var A={
ru:{tde_t:'Правка задачи',tde_h:'Нажми на задачу, чтобы изменить её',tbx_set:'Кнопки раздела под «⋯»',tbx_more:'Ещё'},
en:{tde_t:'Edit task',tde_h:'Tap a task to edit it',tbx_set:'Section buttons under “⋯”',tbx_more:'More'},
uk:{tde_t:'Редагування задачі',tde_h:'Натисни на задачу, щоб змінити її',tbx_set:'Кнопки розділу під «⋯»',tbx_more:'Ще'}};
for(var l in A)Object.assign(D[l],A[l])})();

/* 1. в режиме «Изменить» строки выглядят как обычно, вся правка в окне */
var _tiEd=titem;titem=function(it,dk,earl){
 if(UI.tedit&&!UI.tdeR&&wide()){var Hw=_tiEd.apply(this,arguments);return Hw.replace('<div class="ti','<div class="tied ti')}
 if(!UI.tedit||UI.tdeR)return _tiEd.apply(this,arguments);
 var e=UI.tedit;UI.tedit=false;var H;try{H=_tiEd.apply(this,arguments)}finally{UI.tedit=e}
 return H.replace('<div class="ti','<div data-tde="'+it.id+'" class="tdeo ti')};
function tdeHtml(id){var it=S.today.find(function(x){return x.id===id});if(!it)return'';var dk=it.day,e=UI.tedit;UI.tdeR=1;UI.tedit=true;var h;try{h=titem(it,dk,false)}finally{UI.tdeR=0;UI.tedit=e}return'<h2 style="margin:0 34px 12px 0">'+esc(T('tde_t'))+'</h2><div class="tdew" data-tdw="'+id+'">'+h+'</div>'}
function tdeOpen(id){UI.tdm=id;modal(tdeHtml(id))}
document.addEventListener('click',function(e){var pb=e.target.closest&&e.target.closest('.tdpen');if(pb){e.preventDefault();e.stopPropagation();tdeOpen(pb.dataset.id);return}if(!UI.tedit)return;var r=e.target.closest&&e.target.closest('[data-tde]');if(!r)return;if(e.target.closest('input,textarea,.grip,[data-act=tidone],[data-act=tsk]'))return;e.preventDefault();e.stopPropagation();tdeOpen(r.dataset.tde)},true);
var _rdTde=render;render=function(){var x=_rdTde.apply(this,arguments);try{
 var w=document.querySelector('#modal .tdew');
 if(w){var id=w.dataset.tdw,a=document.activeElement;if(!S.today.some(function(t){return t.id===id})){closeM();UI.tdm=null}else if(!(a&&w.contains(a)&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.type!=='checkbox'&&a.type!=='range')){var h=tdeHtml(id),t=document.createElement('div');t.innerHTML=h;var nw=t.querySelector('.tdew');if(nw&&nw.innerHTML!==w.innerHTML)w.innerHTML=nw.innerHTML}}
 /* подсказка в режиме правки */
 var tl=document.querySelector('#app .tdeo');if(UI.tedit&&tl&&!document.querySelector('.tdeh')){var c=tl.parentElement;c.insertAdjacentHTML('afterbegin','<div class="muted small tdeh" style="margin:0 4px 8px">'+esc(T('tde_h'))+'</div>')}
}catch(e){}return x};

/* 2. кнопки раздела под троеточием */
var TBX_BACK=/^(back|fgb|ffb|pback|nbback|c2rbk)$/;
function tbxApply(){if(PR.tbx===false)return;document.querySelectorAll('#app .top.stk').forEach(function(bar){if(bar.querySelector('.tbm'))return;
 var bs=[].filter.call(bar.children,function(c){return c.tagName==='BUTTON'&&c.classList.contains('icon')&&!TBX_BACK.test(c.dataset.act||'')});if(bs.length<5)return;
 var m=document.createElement('div');m.className='tbm'+(UI.tbm?' open':'');
 bs.forEach(function(b){var row=document.createElement('div');row.className='tbr';var lb=document.createElement('span');lb.textContent=b.title||b.getAttribute('aria-label')||'';b.parentNode.removeChild(b);row.appendChild(b);row.appendChild(lb);row.onclick=function(ev){if(ev.target!==b&&!b.contains(ev.target))b.click()};m.appendChild(row)});
 var on=bs.filter(function(b){return b.classList.contains('on')&&/^(todtog|tduo|tdtl)$/.test(b.dataset.act||'')});
 var dots=document.createElement('button');dots.className='icon tbd'+(UI.tbm?' on':'');dots.dataset.act='tbm';dots.title=T('tbx_more');dots.innerHTML=I('dots');
 bar.appendChild(dots);bar.appendChild(m);bar.classList.add('tbxw')})}
var _rdTbx=render;render=function(){var x=_rdTbx.apply(this,arguments);try{tbxApply()}catch(e){}
 try{var f=document.querySelector('[data-act=navoff]'),row=f&&f.closest('.setrow');if(row&&!document.querySelector('[data-act=tbxoff]'))row.insertAdjacentHTML('afterend','<div class="setrow"><span>'+T('tbx_set')+'</span>'+swb('tbxoff',PR.tbx!==false)+'</div>')}catch(e){}return x};
var _xTbx=xAct;xAct=function(a,D2,b){
 if(a==='tbm'){UI.tbm=!UI.tbm;render();return 1}
 if(a==='tbxoff'){PR.tbx=PR.tbx===false?true:false;UI.tbm=false;sp();render();return 1}
 if(UI.tbm&&a!=='tbm'){UI.tbm=false}
 return _xTbx.apply(this,arguments)};
document.addEventListener('click',function(e){if(UI.tbm&&!(e.target.closest&&e.target.closest('.tbxw'))){UI.tbm=false;document.querySelectorAll('.tbm.open').forEach(function(m){m.classList.remove('open')});document.querySelectorAll('.tbd.on').forEach(function(m){m.classList.remove('on')})}});

(function(){var st=document.createElement('style');st.textContent=
'.tdeo{cursor:pointer}.tdew .ti{margin:0!important;box-shadow:none!important;background:transparent!important;border:0!important;padding:0!important}'+
'.top.stk.tbxw{position:relative;z-index:30;display:flex!important;grid-template-columns:none!important;border-radius:999px!important}.top.stk.tbxw>.sp{display:block!important}'+
'.tbm{display:none;position:absolute;right:0;top:calc(100% + 6px);min-width:230px;max-width:calc(100vw - 32px);background:var(--cd);color:var(--tx);border:1px solid var(--bd);border-radius:18px;box-shadow:0 14px 40px rgba(0,0,0,.28);padding:6px;z-index:60;flex-direction:column;gap:2px}.tbm.open{display:flex}'+
'.tbr{display:flex;align-items:center;gap:10px;padding:2px 10px 2px 2px;border-radius:12px;cursor:pointer}.tbr:hover{background:var(--tr)}.tbr span{flex:1;font-size:15px;white-space:nowrap}'+
/* компактнее по вертикали во всех видах */
'#app .ti{padding:8px 12px!important;margin-bottom:6px!important}#app .ti .tr1{min-height:0;gap:8px}#app .ti .tn{line-height:1.25}#app .ti .sk{margin:2px 0}#app .ti input[type=range]{margin:4px 0 0}#app .rng,#app .rngw{margin-top:2px!important;margin-bottom:0!important}'+
'html body.aero main :is(.card,.rowc,.ti,.hint){margin-bottom:8px!important}html body.aero #app .ti{border-radius:16px!important}body.soft #app .ti{margin-bottom:10px!important}'+
'body.aero .tbm{background:linear-gradient(165deg,rgba(80,160,225,.95),rgba(40,110,185,.96))!important;border:1.5px solid rgba(255,255,255,.7)!important;color:#fff}html.dkm body.aero .tbm{background:linear-gradient(165deg,rgba(60,72,86,.97),rgba(20,28,38,.97))!important}body.soft .tbm{background:var(--bg)!important;border:0!important;box-shadow:var(--up)!important}';
document.head.appendChild(st)})();

/* свой фон работает в любом виде */
var _atBg=applyTheme;applyTheme=function(){var r=_atBg.apply(this,arguments);try{document.body.classList.toggle('hasbg',!!BGI)}catch(e){}return r};
var _rdBg=render;render=function(){var r=_rdBg.apply(this,arguments);try{document.body.classList.toggle('hasbg',!!BGI)}catch(e){}return r};
(function(){var st=document.createElement('style');st.textContent='html body.hasbg #bgi{display:block!important}body.hasbg #aerobg{display:none!important}body.soft.hasbg :is(#side,main){background:transparent!important}body.soft.hasbg #app{background:transparent!important}html body.hasbg{background-color:transparent!important;background-image:none!important}';document.head.appendChild(st)})();

/* карандаш у каждой задачи: правка одной задачи в окне в любой момент */
var _rdPen=render;render=function(){var r=_rdPen.apply(this,arguments);try{if(UI.tedit&&wide())return r;document.querySelectorAll('#app .ti[data-di]').forEach(function(t){if(t.querySelector(':scope > .tr1 > .tdpen'))return;var id=t.dataset.di;if(!S.today.some(function(x){return x.id===id}))return;var r1=t.querySelector(':scope > .tr1');if(!r1)return;var b=document.createElement('button');b.className='icon tdpen';b.dataset.id=id;b.title=T('tde_t');b.innerHTML=I('pen',16);r1.appendChild(b)})}catch(e){}return r};
(function(){var st=document.createElement('style');st.textContent=
'.tdpen{width:30px!important;height:30px!important;min-width:30px!important;min-height:30px!important;padding:0!important;opacity:.45;flex:none;margin-left:2px}.tdpen:hover{opacity:1}@media(hover:none){.tdpen{opacity:.6}}'+
/* правка прямо в строках на компьютере: название на всю ширину, ниже одна ровная строка кнопок */
'@media(min-width:900px){#app .ti.tied{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px 4px}'+'#app .ti.tied>*{order:5;flex:1 1 100%}#app .ti.tied>.tr1:first-child{order:0;min-width:0}#app .ti.tied>.tr1:first-child .fi.tn{width:100%}'+'#app .ti.tied>.tr1.edr{display:contents}#app .ti.tied>.tr1.edr>*{order:1;flex:none}#app .ti.tied>.tr1.edr>.pct{min-width:44px;margin:0!important;text-align:left}#app .ti.tied>.tr1.edr>span:not(.pct):empty,#app .ti.tied .sp{display:none!important}'+'#app .ti.tied>.tr1.edr>[data-act=tdlater]{order:3;margin-left:auto}#app .ti.tied>.tr1.edr>[data-act=tddel]{order:3}'+'#app .ti.tied>.acts{order:1;flex:none;margin:0!important;display:inline-flex;gap:4px}'+'#app .ti.tied>:is(.rw,.bar,.sk,.arow){order:5;flex:1 1 100%}}';
document.head.appendChild(st)})();
