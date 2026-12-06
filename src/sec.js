/* --- разделы над этапами и отправка задач из «Дел» в проект --- */
(function(){var A={
ru:{sec_add:'Раздел',sec_new:'Новый раздел',sec_ph:'Название раздела',sec_make:'Создать',sec_none:'Без раздела',sec_del:'Удалить раздел, этапы останутся',sec_stage:'Добавить этап в раздел',sec_set:'Раздел этапа',sec_plus:'Новый раздел…',sec_empty:'В разделе пока нет этапов',
tp_t:'В проект',tp_hint:'Выдели задачи из «Дел»',tp_sel:'Выбрано',tp_go:'Отправить в проект',tp_proj:'Проект',tp_sec:'Раздел',tp_stage:'Этап для задач без подпунктов',tp_newstage:'Новый этап «Задачи»',tp_info:'Задачи с подпунктами станут этапами: {0}. Остальные попадут в один этап: {1}. В «Делах» они останутся ссылками на проект.',tp_done:'Отправлено в проект «{0}»',tp_none:'Выбери хотя бы одну задачу из «Дел» без привязки к проекту',tp_noproj:'Сначала создай проект',tp_go2:'Отправить'},
en:{sec_add:'Section',sec_new:'New section',sec_ph:'Section name',sec_make:'Create',sec_none:'No section',sec_del:'Delete section, stages stay',sec_stage:'Add a stage to this section',sec_set:'Stage section',sec_plus:'New section…',sec_empty:'No stages in this section yet',
tp_t:'To project',tp_hint:'Select tasks from Today',tp_sel:'Selected',tp_go:'Send to project',tp_proj:'Project',tp_sec:'Section',tp_stage:'Stage for tasks without subtasks',tp_newstage:'New stage “Tasks”',tp_info:'Tasks with subtasks become stages: {0}. The rest go into one stage: {1}. In Today they stay as links to the project.',tp_done:'Sent to project “{0}”',tp_none:'Select at least one Today task that is not linked to a project',tp_noproj:'Create a project first',tp_go2:'Send'},
uk:{sec_add:'Розділ',sec_new:'Новий розділ',sec_ph:'Назва розділу',sec_make:'Створити',sec_none:'Без розділу',sec_del:'Видалити розділ, етапи залишаться',sec_stage:'Додати етап у розділ',sec_set:'Розділ етапу',sec_plus:'Новий розділ…',sec_empty:'У розділі поки немає етапів',
tp_t:'У проєкт',tp_hint:'Познач завдання з «Справ»',tp_sel:'Обрано',tp_go:'Надіслати в проєкт',tp_proj:'Проєкт',tp_sec:'Розділ',tp_stage:'Етап для завдань без підпунктів',tp_newstage:'Новий етап «Завдання»',tp_info:'Завдання з підпунктами стануть етапами: {0}. Решта потрапить в один етап: {1}. У «Справах» вони залишаться посиланнями на проєкт.',tp_done:'Надіслано в проєкт «{0}»',tp_none:'Обери хоча б одне завдання зі «Справ» без прив’язки до проєкту',tp_noproj:'Спочатку створи проєкт',tp_go2:'Надіслати'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
P.secf='<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>';
P.tpr='<path d="M4 6a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 16v-5M9.5 13.5L12 11l2.5 2.5"/>';
(function(){var st=document.createElement('style');st.textContent='.sec{display:contents}.sech{grid-column:1/-1;display:flex;align-items:center;gap:8px;padding:10px 6px 6px;margin-top:6px;cursor:pointer;border-bottom:1px solid var(--bd)}.sech .secn{flex:1;min-width:0;font-weight:600;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sech input.secin{flex:1;min-width:0;font-size:16px}.sech .icon{width:32px;height:32px;flex:none;opacity:.7}.secb{display:contents}.secem{grid-column:1/-1;padding:6px;opacity:.6}.secadd{grid-column:1/-1;display:flex;justify-content:center;padding:8px 0}#tpm select,#tpm input{width:100%;font-size:16px;margin:4px 0 10px}';document.head.appendChild(st)})();
function secList(p){return(p.secs||[]).filter(function(x){return x&&x.id})}
function secPct(p,id){var L=p.stages.filter(function(s){return s.sec===id}),sw=0,sm=0;L.forEach(function(s){var w=typeof sww==='function'?sww(s):1;sw+=w;sm+=w*spct(s)});return sw?Math.round(sm/sw):0}
/* --- показ разделов в проекте --- */
var _pvSec=projectView;projectView=function(p,ro){var h=_pvSec.apply(this,arguments);
 try{var S0=secList(p),ed=!ro&&UI.edit;if(!S0.length&&!ed)return h;
  var t=document.createElement('div');t.innerHTML=h;var sg=t.querySelector('section.stg');if(!sg)return h;
  var A='data-p="'+p.id+'"',made={},kids=[].slice.call(sg.children),ids={};S0.forEach(function(x){ids[x.id]=x});
  function head(x){var o=x.open!==false;return'<div class="sech" data-act="secopen" '+A+' data-sec="'+x.id+'">'+(ed?'<input class="fi secin" data-act="secname" '+A+' data-sec="'+x.id+'" value="'+esc(x.name)+'">':'<span class="secn">'+esc(x.name)+'</span><span class="pct">'+secPct(p,x.id)+'%</span>')+(ed?ib('secadds','plus',A+' data-sec="'+x.id+'"',T('sec_stage'))+ib('secdel','trash',A+' data-sec="'+x.id+'"',T('sec_del')):'')+(ed?'':'<span class="muted">'+I(o?'cu':'cd',16)+'</span>')+'</div>'}
  kids.forEach(function(c){if(!c.classList||!c.classList.contains('st'))return;var sid=c.getAttribute('data-di'),s=p.stages.find(function(z){return z.id===sid});if(!s||!s.sec||!ids[s.sec])return;var x=ids[s.sec],w=made[x.id];
   if(!w){w=document.createElement('div');w.className='sec';w.innerHTML=head(x)+'<div class="secb"></div>';sg.insertBefore(w,c);made[x.id]=w}
   if(x.open===false||(ed&&false))c.remove();else w.querySelector('.secb').appendChild(c)});
  S0.forEach(function(x){if(made[x.id])return;var w=document.createElement('div');w.className='sec';w.innerHTML=head(x)+(x.open===false?'':'<div class="secem small">'+T('sec_empty')+'</div>');sg.appendChild(w)});
  if(ed)sg.insertAdjacentHTML('beforeend','<div class="secadd">'+ib('secnew','secf',A,T('sec_new'))+'</div>');
  return t.innerHTML}catch(e){return h}};
/* стадии в режиме правки: кнопка выбора раздела */
var _stSec=stageHtml;stageHtml=function(p,s,e,ro){var h=_stSec.apply(this,arguments);if(!e||ro)return h;var i=h.indexOf('<div class="sr">');if(i<0)return h;var j=h.indexOf('data-act="open"',i);return h.replace(/(<button class="icon"[^>]*data-act="open"[^>]*>[\s\S]*?<\/button>)/,function(m){return ib('stsec','secf','data-p="'+p.id+'" data-s="'+s.id+'"',T('sec_set'))+m})};
function secModal(title,body,go){modal('<h2 style="margin:0 30px 8px 0">'+esc(title)+'</h2>'+body+'<button class="btn" data-act="'+go+'" style="width:100%;margin-top:6px">'+T('sec_make')+'</button>')}
var _xSec=xAct;xAct=function(a,D2,b){
 var p=D2&&D2.p?S.projects.find(function(x){return x.id===D2.p}):null;
 if(a==='secnew'&&p){UI.secd={p:p.id};secModal(T('sec_new'),'<input class="fi" id="secnm" placeholder="'+esc(T('sec_ph'))+'" autocomplete="off">','secmk');setTimeout(function(){var i=document.getElementById('secnm');if(i)i.focus()},120);return 1}
 if(a==='secmk'){var i=document.getElementById('secnm'),v=i&&i.value.trim(),pp=UI.secd&&S.projects.find(function(x){return x.id===UI.secd.p});if(!v||!pp)return 1;var st=UI.secd.st;mut(function(){pp.secs=pp.secs||[];var id=uid();pp.secs.push({id:id,name:v.slice(0,120),open:true});if(st){var s=pp.stages.find(function(z){return z.id===st});if(s)s.sec=id}pp.lc=Date.now()},'h_st',[v]);closeM();UI.secd=null;return 1}
 if(a==='secopen'&&p){var x=secList(p).find(function(z){return z.id===D2.sec});if(x&&!UI.edit){mut(function(){x.open=x.open===false})}return 1}
 if(a==='secdel'&&p){var x2=secList(p).find(function(z){return z.id===D2.sec});if(x2)mut(function(){p.secs=p.secs.filter(function(z){return z!==x2});p.stages.forEach(function(s){if(s.sec===x2.id)delete s.sec})},'h_del',[x2.name]);return 1}
 if(a==='secadds'&&p){UI.add={k:'s',p:p.id,sec:D2.sec};render();try{focusAdd()}catch(e){}return 1}
 if(a==='stsec'&&p){var s3=p.stages.find(function(z){return z.id===D2.s});if(!s3)return 1;var L=secList(p);modal('<h2 style="margin:0 30px 8px 0">'+esc(T('sec_set'))+'</h2><div class="seg" style="flex-direction:column;align-items:stretch;gap:4px">'+[{id:'',name:T('sec_none')}].concat(L).map(function(z){return'<button class="'+((s3.sec||'')===z.id?'on':'')+'" data-act="stsecset" data-p="'+p.id+'" data-s="'+s3.id+'" data-sec="'+z.id+'" style="text-align:left;padding:12px">'+esc(z.name)+'</button>'}).join('')+'<button data-act="secnew2" data-p="'+p.id+'" data-s="'+s3.id+'" style="text-align:left;padding:12px">'+esc(T('sec_plus'))+'</button></div>');return 1}
 if(a==='stsecset'&&p){var s4=p.stages.find(function(z){return z.id===D2.s});closeM();if(s4)mut(function(){if(D2.sec)s4.sec=D2.sec;else delete s4.sec},'h_edit');return 1}
 if(a==='secnew2'&&p){closeM();UI.secd={p:p.id,st:D2.s};secModal(T('sec_new'),'<input class="fi" id="secnm" placeholder="'+esc(T('sec_ph'))+'" autocomplete="off">','secmk');setTimeout(function(){var i=document.getElementById('secnm');if(i)i.focus()},120);return 1}
 return _xSec.apply(this,arguments)};
document.addEventListener('input',function(e){var t=e.target;if(!t||!t.classList||!t.classList.contains('secin'))return;var p=S.projects.find(function(x){return x.id===t.dataset.p}),x=p&&secList(p).find(function(z){return z.id===t.dataset.sec});if(x){x.name=t.value.slice(0,120);try{save()}catch(er){}}},true);
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target&&e.target.id==='secnm'){e.preventDefault();xAct('secmk',{})}},true);
/* новый этап в разделе: когда этап создан из «+» раздела, привязываем его */
var _daSec=doAdd;doAdd=function(inp){var ad=UI.add,sc=ad&&ad.k==='s'&&ad.sec,f=sc?find(inp):null,n0=f&&f.p?f.p.stages.length:0,r=_daSec.apply(this,arguments);try{if(sc&&f&&f.p&&f.p.stages.length>n0){var st=f.p.stages[f.p.stages.length-1];mut(function(){st.sec=sc},'h_edit')}}catch(e){}return r};
/* --- отправка задач из «Дел» в проект --- */
var _tpTd=todayHtml;todayHtml=function(){var h=_tpTd.apply(this,arguments);var i=h.indexOf('data-act="fcm"');if(i<0)return h;var j=h.lastIndexOf('<button',i);return h.slice(0,j)+ib('tpsel','tpr','',T('tp_t'),UI.tpm?'on':'')+h.slice(j)};
var _fmTp=fcMode;fcMode=function(on){if(!on)UI.tpm=0;return _fmTp.apply(this,arguments)};
var _fbTp=fcBar;fcBar=function(){if(!UI.tpm)return _fbTp.apply(this,arguments);var b=$('fcl');if(!b)return;var n=(UI.fcsel||[]).length;b.innerHTML='<span>'+esc(n?T('tp_sel')+': '+n:T('tp_hint'))+'</span>'+(n?ib('tpgo','check','',T('tp_go'),'on'):'')+ib('fccx','x','',T('close'))};
function tpPicked(){var out=[];(UI.fcsel||[]).forEach(function(q){var t=(S.today||[]).find(function(x){return x.id===q.k});if(t&&!t.src&&out.indexOf(t)<0)out.push(t)});return out}
function tpProjects(){return S.projects.filter(function(p){return!p.arch}).sort(function(a,b){return(b.lc||0)-(a.lc||0)})}
function tpHtml(){var Q=tpPicked(),X=UI.tpx,Ps=tpProjects(),p=Ps.find(function(x){return x.id===X.p})||Ps[0];X.p=p.id;var Ls=secList(p),ns=Q.filter(function(t){return t.tasks&&t.tasks.length}).length,np=Q.length-ns;
 var h='<div id="tpm"><h2 style="margin:0 30px 8px 0">'+esc(T('tp_go'))+'</h2>'
 +'<label class="muted small">'+T('tp_proj')+'</label><select class="fi" id="tpp">'+Ps.map(function(x){return'<option value="'+x.id+'"'+(x.id===p.id?' selected':'')+'>'+esc(x.name)+'</option>'}).join('')+'</select>'
 +'<label class="muted small">'+T('tp_sec')+'</label><select class="fi" id="tps"><option value="">'+esc(T('sec_none'))+'</option>'+Ls.map(function(x){return'<option value="'+x.id+'"'+(X.sec===x.id?' selected':'')+'>'+esc(x.name)+'</option>'}).join('')+'<option value="+"'+(X.sec==='+'?' selected':'')+'>'+esc(T('sec_plus'))+'</option></select>'
 +(X.sec==='+'?'<input class="fi" id="tpn" placeholder="'+esc(T('sec_ph'))+'" value="'+esc(X.nsec||'')+'" autocomplete="off">':'')
 +(np?'<label class="muted small">'+T('tp_stage')+'</label><select class="fi" id="tpt"><option value="+">'+esc(T('tp_newstage'))+'</option>'+p.stages.map(function(s){return'<option value="'+s.id+'"'+(X.st===s.id?' selected':'')+'>'+esc(s.name)+'</option>'}).join('')+'</select>':'')
 +'<p class="muted small" style="margin:0 0 10px">'+T('tp_info',ns,np)+'</p><button class="btn" data-act="tpdo" style="width:100%">'+T('tp_go2')+'</button></div>';return h}
function tpRead(){var X=UI.tpx;if(!X)return;var g=function(i){var e=document.getElementById(i);return e?e.value:null},v;if((v=g('tpp'))!==null)X.p=v;if((v=g('tps'))!==null)X.sec=v;if((v=g('tpn'))!==null)X.nsec=v;if((v=g('tpt'))!==null)X.st=v}
document.addEventListener('change',function(e){var t=e.target;if(t&&/^tp[pst]$/.test(t.id||'')&&UI.tpx){var pv=UI.tpx.p;tpRead();if(t.id==='tpp'&&UI.tpx.p!==pv){UI.tpx.sec='';UI.tpx.st=''}modalUpd(tpHtml())}},true);
var _xTp=xAct;xAct=function(a,D2,b){
 if(a==='tpsel'){if(UI.tpm){fcMode(false);return 1}if(UI.fcm)fcMode(false);fcMode(true);UI.tpm=1;fcBar();return 1}
 if(a==='fcm'){UI.tpm=0}
 if(a==='tpgo'){var Q=tpPicked();if(!Q.length){toast(T('tp_none'));return 1}if(!tpProjects().length){toast(T('tp_noproj'));return 1}UI.tpx={p:(tpProjects()[0]||{}).id,sec:'',nsec:'',st:'+'};modal(tpHtml());return 1}
 if(a==='tpdo'){tpRead();var X=UI.tpx,Q2=tpPicked(),p=S.projects.find(function(x){return x.id===X.p});if(!p||!Q2.length)return 1;if(X.sec==='+'&&!(X.nsec||'').trim()){toast(T('sec_ph'));return 1}
  var cnt=0;mut(function(){var secId=X.sec;if(secId==='+'){secId=uid();p.secs=p.secs||[];p.secs.push({id:secId,name:X.nsec.trim().slice(0,120),open:true})}var plain=null;
   Q2.forEach(function(t){cnt++;if(t.tasks&&t.tasks.length){var s={id:uid(),name:t.name,m:'check',v:0,d:false,open:true,dl:'',c:Date.now(),tasks:t.tasks.map(function(u){var q={id:uid(),name:u.name,m:u.m||'check',v:u.v||0,d:!!u.d,dl:''};if(u.w)q.w=u.w;return q})};if(secId)s.sec=secId;if(t.w)s.w=t.w;p.stages.push(s);t.tasks=[];t.src={p:p.id,s:s.id,k:''}}
    else{if(!plain){if(X.st&&X.st!=='+'){plain=p.stages.find(function(z){return z.id===X.st})}if(!plain){plain={id:uid(),name:T('tp_newstage').replace(/[«»“”]/g,function(c){return c}).replace(/^.*?([«“])(.*)([»”]).*$/,'$2')||'Задачи',m:'check',v:0,d:false,open:true,dl:'',c:Date.now(),tasks:[]};if(secId)plain.sec=secId;p.stages.push(plain)}}
     var k={id:uid(),name:t.name,m:t.m||'check',v:t.v||0,d:!!t.done,dl:''};if(t.w)k.w=t.w;plain.tasks.push(k);t.src={p:p.id,s:plain.id,k:k.id}}});p.lc=Date.now()},'h_edit',[p.name]);
  closeM();UI.tpx=null;fcMode(false);toast(T('tp_done',p.name));render();return 1}
 return _xTp.apply(this,arguments)};
/* --- привязанные к этапу задачи в «Делах»: подпункты, раздел, прогресс раздела; фокус по подпунктам --- */
(function(){var A={ru:{sc_pts:'{0} из {1} пунктов',sc_dl:'дедлайн {0}',sc_st:'этапов: {0}'},en:{sc_pts:'{0} of {1} items',sc_dl:'deadline {0}',sc_st:'stages: {0}'},uk:{sc_pts:'{0} з {1} пунктів',sc_dl:'дедлайн {0}',sc_st:'етапів: {0}'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
var SCSEEN={};
function secCnt(p,id){var n=0,d=0,dl='',k=0;p.stages.forEach(function(s){if(s.sec!==id)return;k++;if(s.dl&&(!dl||s.dl<dl))dl=s.dl;if(s.tasks.length)s.tasks.forEach(function(t){n++;if(tdone(t))d++});else{n++;if(spct(s)>=100)d++}});return{n:n,d:d,dl:dl,k:k}}
function secTdHtml(p,x){var pc=secPct(p,x.id),c=secCnt(p,x.id),o=UI.stc&&UI.stc[x.id];
 return'<div class="tdsec" data-act="secT" data-p="'+p.id+'" data-sec="'+x.id+'" style="margin:14px 4px 6px;cursor:pointer"><div class="rt" style="display:flex;align-items:center;gap:8px"><span class="secn" style="flex:1;min-width:0;font-weight:600;font-size:17px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(x.name)+'</span><span class="pct">'+pc+'%</span><span class="muted">'+I(o?'cd':'cu',16)+'</span></div>'+bar('sc'+x.id,pc)+'<div class="muted small" style="margin-top:4px">'+esc(p.name)+' · '+T('sc_pts',c.d,c.n)+(c.k>1?' · '+T('sc_st',c.k):'')+(c.dl?' · '+T('sc_dl',fmtD(c.dl)):'')+'</div></div>'}
var _tdSc=todayHtml;todayHtml=function(){SCSEEN={};return _tdSc.apply(this,arguments)};
var _tiSc=titem;titem=function(it,dk,earl){var H=_tiSc.apply(this,arguments),o=srcOf(it);if(!o)return H;
 var x=o.s.sec&&secList(o.p).find(function(z){return z.id===o.s.sec}),pre='';
 if(x){H=H.replace('<div class="sub">'+esc(o.p.name)+'</div>','<div class="sub">'+esc(o.p.name)+' › '+esc(x.name)+'</div>');
  if(!SCSEEN[x.id]){SCSEEN[x.id]=1;pre=secTdHtml(o.p,x)}
  if(UI.stc&&UI.stc[x.id])return pre}
 if(!o.t&&o.s.tasks.length&&!UI.tedit&&!UI.tdall){var s=o.s,p=o.p,body=s.tasks.map(function(t){var a=ids(p.id,s.id,t.id),sl=t.m==='slider';
  return'<div class="sk" data-di="'+t.id+'"><div class="skr">'+(sl?'':'<input type="checkbox" data-act="tdone" '+a+(t.d?' checked':'')+'>')+'<span class="tn'+(tdone(t)?' dn':'')+'">'+esc(t.name)+'</span>'+(sl?'<span class="pct" data-pc="'+t.id+'">'+(t.v||0)+'%</span>':'')+'</div>'+(sl?rng('tv',t.v||0,p.id,s.id,t.id):'')+'</div>'}).join('');
  var i=H.lastIndexOf('</div>');H=H.slice(0,i)+body+H.slice(i)}
 return pre+H};
var _fxSc=fcExp;fcExp=function(Q){var N=[];(Q||[]).forEach(function(q){var r=fcFind(q);if(r&&r.k==='t'&&r.o.src&&!(r.o.tasks&&r.o.tasks.length)){var o=srcOf(r.o);if(o&&!o.t&&o.s.tasks.length){o.s.tasks.forEach(function(u){N.push({k:u.id,n:u.name})});return}}N.push(q)});return _fxSc.call(this,N)};
var _xSc=xAct;xAct=function(a,D2,b){if(a==='secT'){UI.stc=UI.stc||{};UI.stc[D2.sec]=!UI.stc[D2.sec];render();return 1}return _xSc.apply(this,arguments)};
/* --- узкая панель только с иконками, когда меню откреплено (наведи на неё, и меню выедет целиком) --- */
(function(){var st=document.createElement('style');st.textContent='#rail{display:none}@media(min-width:900px){#shell.unp~#rail,body:has(#shell.unp) #rail{display:flex;flex-direction:column;align-items:center;gap:6px;position:fixed;left:0;top:0;bottom:0;width:60px;padding:68px 0 14px;z-index:19;background:color-mix(in srgb,var(--cd) 55%,transparent);border-right:1px solid var(--bd)}#shell.unp.peek~#rail,body:has(#shell.unp.peek) #rail{opacity:0}#shell.unp main{padding-left:76px!important}#rail .ri{width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;color:var(--mu)}#rail .ri:hover{background:var(--tr)}#rail .ri.on{background:color-mix(in srgb,var(--ac) 18%,var(--cd));color:var(--tx);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ac) 35%,transparent)}#rail .ri svg{width:22px;height:22px}#rail .rs{flex:1}}';document.head.appendChild(st);
 var r=document.createElement('nav');r.id='rail';document.body.appendChild(r);
 window.railDraw=function(){var h=SECS.filter(function(x){return x[0]!=='set'}).map(function(x){return'<button class="ri'+(sec===x[0]?' on':'')+'" data-act="sec" data-v="'+x[0]+'" title="'+esc(T(x[2]))+'">'+I(x[1])+'</button>'}).join('')+ib('newp','plus','',T('new_p'),'ri')+'<span class="rs"></span><button class="ri'+(sec==='set'?' on':'')+'" data-act="sec" data-v="set" title="'+esc(T('settings'))+'">'+I('gear')+'</button>';if(r._h!==h){r._h=h;r.innerHTML=h}};
 r.addEventListener('mouseenter',function(){peek(true)});r.addEventListener('mouseleave',function(){peek(false)})})();
var _rdRl=render;render=function(){var x=_rdRl.apply(this,arguments);try{railDraw()}catch(e){}return x};
