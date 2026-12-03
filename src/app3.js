function sf(){LS('prog_fu',JSON.stringify(FU))}
function objOf(el){var f=find(el);return f.t||f.s||f.p}
function touchP(el){var f=find(el);if(f.p)f.p.lc=Date.now()}
function d2b(u){var p=u.split(','),m=/:(.*?);/.exec(p[0])[1],b=atob(p[1]),n=b.length,a=new Uint8Array(n);while(n--)a[n]=b.charCodeAt(n);return new Blob([a],{type:m})}
function dl(name,text,type){var a=document.createElement('a');a.href=type==='url'?(/^data:/.test(text)?URL.createObjectURL(d2b(text)):text):URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove()}
function curP(){return S.projects.find(function(p){return p.id===cur})}
function reorder(g,order){
 var pt=g.split('|'),arr;
 function fill(list,vis){var pool=vis.slice(),seq=[],k=0;order.forEach(function(id){var i=pool.findIndex(function(v){return v.id===id});if(i>-1)seq.push(pool.splice(i,1)[0])});seq=seq.concat(pool);return list.map(function(x){return vis.indexOf(x)>-1?seq[k++]:x})}
 if(pt[0]==='p'){var vis=S.projects.filter(function(p){return !p.arch&&order.indexOf(p.id)>-1});S.projects=fill(S.projects,vis)}
 else if(pt[0]==='s'){var p=S.projects.find(function(x){return x.id===pt[1]});if(p)p.stages=fill(p.stages,p.stages.filter(function(s){return order.indexOf(s.id)>-1}))}
 else if(pt[0]==='t'){var p2=S.projects.find(function(x){return x.id===pt[1]}),s=p2&&p2.stages.find(function(x){return x.id===pt[2]});if(s)s.tasks=fill(s.tasks,s.tasks.filter(function(t){return order.indexOf(t.id)>-1}))}
 else if(pt[0]==='d'){S.today=fill(S.today,S.today.filter(function(t){return order.indexOf(t.id)>-1}))}}
function grpOf(el){el=el&&el.previousElementSibling;while(el){if(el.classList.contains('grp'))return el.dataset.gg===undefined?null:el.dataset.gg;el=el.previousElementSibling}return''}
document.addEventListener('pointerdown',function(e){var g=e.target.closest&&e.target.closest('.grip');if(!g)return;var it=g.closest('.zc')||g.closest('[data-dg]');if(!it)return;e.preventDefault();DG={it:it,g:it.dataset.dg,par:it.parentNode,id:it.dataset.di,y0:e.clientY,x0:e.clientX,sy0:window.scrollY||0,ex:e.clientX,ey:e.clientY,t:null,after:false};if(!DG_RAF)DG_RAF=requestAnimationFrame(dgAuto);it.classList.add('dragging');document.body.classList.add('drg')});
function dgMv(e){if(!DG)return;var it=DG.it,sd=(window.scrollY||0)-(DG.sy0||0);DG.ex=e.clientX;DG.ey=e.clientY;it.style.transform=it.classList.contains('zc')?'translate('+(e.clientX-DG.x0)+'px,'+(e.clientY-DG.y0+sd)+'px)':'translateY('+(e.clientY-DG.y0+sd)+'px)';
 var sibs=[].filter.call(DG.par.children,function(c){return c!==it&&c.dataset.dg===DG.g});sibs.forEach(function(c){c.classList.remove('dt','db')});DG.t=null;
 if(it.classList.contains('zc')){var bd=1e9;sibs.forEach(function(c){var r=c.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),dd=dx*dx+dy*dy;if(dd<bd){bd=dd;DG.t=c;DG.after=dy>0}});if(DG.t)DG.t.classList.add(DG.after?'db':'dt');return}
 for(var i=0;i<sibs.length;i++){var r=sibs[i].getBoundingClientRect();if(r.top+r.height/2>e.clientY){DG.t=sibs[i];DG.after=false;sibs[i].classList.add('dt');return}}
 if(sibs.length){DG.t=sibs[sibs.length-1];DG.after=true;DG.t.classList.add('db')}}
function dgInd(){var l=document.getElementById('dgl');if(!DG||!DG.t){if(l)l.remove();return}if(!l){l=document.createElement('div');l.id='dgl';document.body.appendChild(l)}var r=DG.t.getBoundingClientRect(),y=DG.after?r.bottom+3:r.top-3;l.style.cssText='position:fixed;z-index:9999;pointer-events:none;height:5px;border-radius:5px;background:var(--ac);box-shadow:0 0 0 4px color-mix(in srgb,var(--ac) 28%,transparent);left:'+(r.left+4)+'px;width:'+(r.width-8)+'px;top:'+(y-2)+'px'}
document.addEventListener('pointermove',function(e){dgMv(e);dgInd()});
function dgAuto(){if(!DG){DG_RAF=0;return}var y=DG.ey,h=window.innerHeight,top=110,bot=140,v=0;if(y!=null){if(y<top)v=-Math.ceil((top-y)/top*22);else if(y>h-bot)v=Math.ceil((y-(h-bot))/bot*22);v=Math.max(-26,Math.min(26,v))}
 if(v){var b=window.scrollY;window.scrollBy(0,v);if(window.scrollY!==b){dgMv({clientX:DG.ex,clientY:DG.ey});dgInd()}}
 DG_RAF=requestAnimationFrame(dgAuto)}
var DG_RAF=0;
function endDrag(ok){if(!DG)return;var l0=document.getElementById('dgl');if(l0)l0.remove();var d=DG;DG=null;document.body.classList.remove('drg');d.it.classList.remove('dragging');d.it.style.transform='';var sibs=[].filter.call(d.par.children,function(c){return c.dataset.dg===d.g});sibs.forEach(function(c){c.classList.remove('dt','db')});
 if(!ok||!d.t){return}
 var ids2=sibs.filter(function(c){return c!==d.it}).map(function(c){return c.dataset.di}),ti=ids2.indexOf(d.t.dataset.di)+(d.after?1:0);ids2.splice(ti,0,d.id);
 var grp=null;if(d.g==='d'&&!d.it.classList.contains('zc')){grp=d.after?grpOf(d.t.nextElementSibling&&d.t.nextElementSibling.classList.contains('grp')?d.t:d.t):grpOf(d.t);if(d.after)grp=grpOf(d.t)}
 mut(function(){reorder(d.g,ids2);if(d.g==='d'&&!d.it.classList.contains('zc')&&grp!==null){var it=S.today.find(function(x){return x.id===d.id});if(it)it.grp=grp}},'h_move')}
document.addEventListener('pointerup',function(){endDrag(true)});document.addEventListener('pointercancel',function(){endDrag(false)});
var _r=render;render=function(){_r();if(UI.zen){var z=$('zen');z.hidden=false;var zh=zenHtml(UI.zen);if(!(window.QR&&z._h===zh)){z._h=zh;z.innerHTML=zh}if(UI.zenF)z.querySelectorAll('input').forEach(function(i){i.disabled=true})}};
function goP(id,s){UI.sort='';UI.sortm=false;cur=id;sec='proj';FV=null;UI.q='';UI.qo=false;UI.peek=false;$('mtop').classList.remove('qo');$('q2').value='';if(s){var p=curP(),st=p&&p.stages.find(function(x){return x.id===s});if(st)st.open=true}render();anim();scrollTo(0,0)}
function setSec(v){UI.peek=false;UI.q='';$('q2').value='';$('mtop').classList.remove('qo');UI.sortm=false;FV=null;UI.menu=null;if(v==='proj'){if(sec==='proj'||sec==='arch'||!cur)cur=null}if(v==='arch')cur=null;sec=v;if(v==='cal'&&!CAL.sel){var n=new Date();CAL.y=n.getFullYear();CAL.m=n.getMonth();CAL.sel=ds(n)}render();anim();scrollTo(0,0)}
function newItem(it){it.m=it.m||'check';it.tasks=it.tasks||[];it.v=it.v||0;S.today.push(it)}
function addToday(p,s,k){var o=S.projects.find(function(x){return x.id===p}),st=o&&o.stages.find(function(x){return x.id===s}),t=st&&k?st.tasks.find(function(x){return x.id===k}):null;if(!st)return;mut(function(){newItem({id:uid(),name:t?t.name:st.name,done:false,grp:'',src:{p:p,s:s,k:k||''},day:dayKey()})},'h_td',[t?t.name:st.name]);toast(T('added'))}
function doAdd(inp){var v=inp.value.trim();if(!v)return;var a=inp.dataset.act;UI.dr[a]='';
 if(a==='tdsadd'){var ti=S.today.find(function(x){return x.id===inp.dataset.id});if(ti){mut(function(){ti.tasks.push({id:uid(),name:v,m:(UI.tsm==='slider'?'slider':'check'),d:false,v:0})},'h_td',[v]);var sn=document.querySelector('.ain[data-act="tdsadd"][data-id="'+ti.id+'"]');if(sn)sn.focus();else focusAdd()}return}
 if(a==='padd'){var id=uid(),tp=S.templates.find(function(x){return x.id===UI.tpl});mut(function(){S.projects.push({id:id,name:v,desc:'',dl:'',v:0,c:Date.now(),lc:Date.now(),notes:[],stages:tp?tp.stages.map(function(s){return{id:uid(),name:s.name,m:s.m,v:0,d:false,open:true,dl:'',tasks:(s.tasks||[]).map(function(t){return{id:uid(),name:t.name,m:t.m,v:0,d:false,dl:''}})}}):[]});cur=id;UI.add=null;UI.edit=false;sec='proj'},'h_new',[v]);anim();return}
 var f=find(inp);if(a==='sadd'&&f.p){mut(function(){f.p.stages.push({id:uid(),name:v,m:UI.nm,v:0,d:false,open:true,dl:'',c:Date.now(),tasks:[]});f.p.lc=Date.now()},'h_st',[v])}
 else if(a==='tadd'&&f.s){mut(function(){f.s.tasks.push({id:uid(),name:v,m:UI.nm,v:0,d:false,dl:''});f.p.lc=Date.now()},'h_st',[v])}
 focusAdd()}
function doToday(){var i=document.querySelector('[data-act=tdadd]');if(!i||!i.value.trim()){if(UI.cmo){UI.cmo=false;document.documentElement.classList.remove('kb');render()}return}var v=i.value.trim();UI.dr.tdadd='';mut(function(){newItem({id:uid(),name:v,done:false,m:UI.tnm,grp:PR.tod===false?'':UI.tg,day:dayKey()})},'h_td',[v]);focusAdd()}
function openShare(p){SHR.pid=p.id;modal(shareHtml(p));if(SHR.tab==='i')drawShare()}
function introShow(){UI.intro=true;modal(introHtml())}
function modalUpd(h){var d=document.querySelector('#modal .dlg');if(d)d.innerHTML='<button class="icon cl" data-act="no" title="'+T('close')+'">'+I('x')+'</button>'+h;else modal(h)}
function fobj(r){var f=find({dataset:r});return f.t||f.s||f.p}
var NR=null,NP=null;
var NN=null;
function ensureTail(ed){[].slice.call(ed.children).forEach(function(n){if(n.classList&&n.classList.contains('att')){var x=n.nextSibling;if(!x||(x.nodeType===1&&x.classList.contains('att'))){var d=document.createElement('div');d.innerHTML='<br>';ed.insertBefore(d,x)}}})}
function saveNote(ed){var p=S.projects.find(function(x){return x.id===ed.dataset.p}),n=p&&p.nts.find(function(x){return x.id===ed.dataset.n});if(n){n.h=cleanNote(ed.innerHTML);p.lc=Date.now();save()}}
function insNote(pid,nid,node){var ed=document.querySelector('.nedit[data-n="'+nid+'"]');if(!ed)return;snap('h_note');var r=NR&&NR.n===nid&&ed.contains(NR.r.startContainer)?NR.r:null,ref=null;
 if(r){var n=r.startContainer;while(n&&n.parentNode!==ed)n=n.parentNode;ref=(n&&n!==ed)?n:null}
 ed.insertBefore(node,ref?ref.nextSibling:null);ensureTail(ed);var tg=node.nextSibling;saveNote(ed);
 try{var s=getSelection(),rg=document.createRange();rg.setStart(tg,0);rg.collapse(true);s.removeAllRanges();s.addRange(rg);ed.focus()}catch(e){}}
function readFile(f,cb){var r=new FileReader();r.onload=function(){cb(r.result)};r.readAsText(f)}
document.addEventListener('click',function(e){
 var tg=e.target;
 if(UI.menu&&!tg.closest('.pm,[data-act=pm]')){UI.menu=null;renderSide()}
 if(UI.sortm&&!tg.closest('.sortm,[data-act=sortb]')){UI.sortm=false;render()}
 if(tg.matches&&tg.matches('input[type=date]')){try{tg.showPicker()}catch(x){}return}
 var b=tg.closest('[data-act]');if(!b||b.matches('input,textarea,select'))return;
 var a=b.dataset.act,D2=b.dataset,p=D2.p&&S.projects.find(function(x){return x.id===D2.p}),f;
 if(typeof xAct==='function'&&xAct(a,D2,b))return;
 switch(a){
 case'dpick':var o0=objOf(b),v0=o0.dl||'',dt=v0?new Date(v0+'T00:00:00'):new Date();UI.dp={ref:{p:D2.p,s:D2.s,k:D2.k,f:D2.f},val:v0,y:dt.getFullYear(),m:dt.getMonth()};modal(dpHtml());break;
 case'dpp':UI.dp.m--;if(UI.dp.m<0){UI.dp.m=11;UI.dp.y--}modalUpd(dpHtml());break;
 case'dpn':UI.dp.m++;if(UI.dp.m>11){UI.dp.m=0;UI.dp.y++}modalUpd(dpHtml());break;
 case'dpday':case'dpt':case'dpc':var o1=fobj(UI.dp.ref),nv=a==='dpday'?D2.d:a==='dpt'?ds(new Date()):'';closeM();if(o1)mut(function(){o1.dl=nv;var pp=find({dataset:UI.dp.ref}).p;if(pp)pp.lc=Date.now()},'h_dl');break;
 case'tnm':UI.tnm=D2.m;[].forEach.call(b.parentNode.children,function(x){x.classList.toggle('on',x===b)});var ta2=document.querySelector('.cmp .ain');if(ta2)ta2.focus();break;
 case'todtog':PR.tod=PR.tod===false;sp();render();break;
 case'tdlater':var it3=S.today.find(function(x){return x.id===D2.id});if(it3)mut(function(){S.today=S.today.filter(function(x){return x!==it3});S.later.push(it3)},'h_td',[it3.name]);break;
 case'lt2td':var it4=S.later.find(function(x){return x.id===D2.id});if(it4)mut(function(){S.later=S.later.filter(function(x){return x!==it4});it4.day=dayKey();S.today.push(it4)},'h_td',[it4.name]);break;
 case'ltdel':var it5=S.later.find(function(x){return x.id===D2.id});if(it5)mut(function(){S.later=S.later.filter(function(x){return x!==it5})},'h_del',[it5.name]);break;
 case'lateropen':UI.later=!UI.later;render();break;

 case'tdgrp':var itg=S.today.find(function(x){return x.id===D2.id});if(itg)mut(function(){itg.grp=D2.v},'h_edit');break;
 case'tdshare':UI.tdtab='f';modal(tdShareHtml());break;
 case'tdtab':UI.tdtab=D2.v;modal(tdShareHtml());if(UI.tdtab==='i')drawTd();break;
 case'tdshtog':mut(function(){S.tsh=S.tsh||[];var i=S.tsh.indexOf(D2.id);if(i>-1)S.tsh.splice(i,1);else S.tsh.push(D2.id)},'h_shr',[T('today')]);modal(tdShareHtml());break;
 case'tddl':if(UI.tdurl)dl('today.png',UI.tdurl,'url');break;
 case'tdsend':tdCanvas().toBlob(function(bl){var file=new File([bl],'today.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]}))navigator.share({files:[file]}).catch(function(){});else dl('today.png',UI.tdurl,'url')});break;
 case'tdview':PR.tdv=PR.tdv==='pie'?'bar':'pie';sp();render();break;
 case'tdseg':PR.tdseg=!PR.tdseg;sp();render();break;
 case'tdcol':PR.tdcol=!PR.tdcol;sp();render();break;
 case'tdleg':UI.tdleg=!UI.tdleg;render();break;
  case'tsub':UI.tsub=UI.tsub===D2.id?null:D2.id;render();var sf0=document.querySelector('.ain[data-act="tdsadd"][data-id="'+D2.id+'"]');if(sf0)sf0.focus();break;
 case'tskdel':var it6=S.today.find(function(x){return x.id===D2.id});if(it6)mut(function(){it6.tasks.splice(+D2.i,1)},'h_del',[it6.tasks[+D2.i].name]);break;
 case'tedit':UI.tedit=!UI.tedit;render();break;
 case'tdm':var it8=S.today.find(function(x){return x.id===D2.id});if(it8)mut(function(){it8.m=it8.m==='slider'?'check':'slider'},'h_edit');break;
 case'tskm':var it9=S.today.find(function(x){return x.id===D2.id});if(it9)mut(function(){var t=it9.tasks[+D2.i];t.m=t.m==='slider'?'check':'slider'},'h_edit');break;
 case'grad':PR.grad=+D2.v;sp();render();break;
 case'gcard':PR.gc=!PR.gc;if(PR.gc){PR.gcPrev=!!PR.glass;PR.glass=true}else{if(PR.gcPrev===false)PR.glass=false;delete PR.gcPrev}sp();render();break;
 case'bgpick':$('bgf').click();break;
 case'bgx':BGI='';try{localStorage.removeItem('prog_bg')}catch(x){}render();break;
 case'pseg':f=find(b);mut(function(){f.p.seg=!f.p.seg},'h_edit');break;
 case'pcol':f=find(b);mut(function(){f.p.col=!f.p.col},'h_edit');break;
 case'stv':PR.stg=stgMode()==='list'?'cards':'list';sp();render();break;
 case'addx':UI.add=null;render();break;
 case'glass':PR.glass=!PR.glass;delete PR.gcPrev;sp();render();break;
 case'sortb':UI.sortm=!UI.sortm;render();break;
 case'sorto':UI.sort=D2.v;UI.sortm=false;render();break;
 case'ovview':PR.ovv=PR.ovv==='grid'?'list':'grid';sp();render();break;
 case'acx':UI.acx[D2.p]=!UI.acx[D2.p];render();break;
 case'faccp':UI.facc=!UI.facc;render();break;
 case'pfoto':$('pf').click();break;
 case'hintx':PR.seen[D2.k]=1;sp();render();break;
 case'introx':UI.intro=false;PR.seen.intro=1;sp();closeM();break;
 case'bc':PR.bc=D2.v;sp();render();break;
 case'nnew':var pnn=S.projects.find(function(x){return x.id===D2.p});if(pnn){mut(function(){pnn.nts.push({id:uid(),h:''})},'h_note');var eds=document.querySelectorAll('.nedit[data-p="'+D2.p+'"]'),le=eds[eds.length-1];if(le){le.focus();setTimeout(function(){le.scrollIntoView({block:'center',behavior:'smooth'})},200)}}break;
 case'ndel':var pnd=S.projects.find(function(x){return x.id===D2.p});if(pnd&&pnd.nts.length>1)mut(function(){pnd.nts=pnd.nts.filter(function(x){return x.id!==D2.n})},'h_note');break;
 case'tlinfo':modal('<h2>'+T('tl_t')+'</h2><p class="muted" style="margin:8px 28px 0 0">'+T('tl_h')+'</p>');break;
 case'grain':PR.grain=!PR.grain;sp();render();break;
 case'nattach':NP=D2.p;NN=D2.n;$('ph').click();break;
 case'sec':setSec(D2.v);break;
 case'go':goP(D2.p);break;
 case'back':cur=null;UI.sort='';render();anim();break;
 case'arch':setSec('arch');break;
 case'pm':UI.menu=UI.menu===D2.p?null:D2.p;renderSide();e.stopPropagation();break;
 case'ppin':mut(function(){p.pin=!p.pin},'h_pin',[p.name]);UI.menu=null;renderSide();break;
 case'parch':mut(function(){p.arch=true;if(cur===p.id)cur=null},'h_arch',[p.name]);UI.menu=null;break;
 case'unarch':mut(function(){p.arch=false},'h_arch',[p.name]);break;
 case'pdel':case'adel':ask(T('del_q',p.name),function(){mut(function(){S.projects=S.projects.filter(function(x){return x!==p});if(cur===p.id)cur=null},'h_del',[p.name])});UI.menu=null;break;
 case'newp':if(!wide()||sec!=='proj'||cur){sec='proj';cur=null}UI.add={k:'p'};UI.peek=false;render();focusAdd();break;
 case'ovedit':UI.ov=!UI.ov;render();break;
 case'qtog':if(wide()){UI.qo=!UI.qo;if(!UI.qo)UI.q='';render();var q=$('q');if(q)q.focus()}else{var mt=$('mtop');mt.classList.toggle('qo');if(mt.classList.contains('qo'))$('q2').focus();else{UI.q='';$('q2').value='';renderApp()}}break;
 case'pin':PR.pin=!PR.pin;UI.peek=false;sp();render();break;
 case'undo':undo();break;case'redo':redo();break;
 case'hist':modal(histHtml());break;
 case'hrest':var x=US[+D2.i];if(x){var s0=x.s;mut(function(){S=JSON.parse(s0);norm()},'h_edit');closeM()}break;
 case'theme':PR.mode=PR.mode==='auto'?'light':PR.mode==='light'?'dark':'auto';sp();render();toast(T(PR.mode));break;
 case'share':openShare(p);break;
 case'shtab':SHR.tab=D2.v;modal(shareHtml(S.projects.find(function(x){return x.id===SHR.pid})));if(SHR.tab==='i')drawShare();break;
 case'shview':SHR.view=D2.v;modal(shareHtml(S.projects.find(function(x){return x.id===SHR.pid})));drawShare();break;
 case'shsg':SHR.sg=SHR.sg===false;modal(shareHtml(S.projects.find(function(x){return x.id===SHR.pid})));drawShare();break;
 case'shbg':case'shgl':SHR[a==='shbg'?'bg':'gl']=!SHR[a==='shbg'?'bg':'gl'];modal(shareHtml(S.projects.find(function(x){return x.id===SHR.pid})));drawShare();break;
 case'tdiv':UI.tdiv=UI.tdiv==='pie'?'bar':'pie';modal(tdShareHtml());drawTd();break;
 case'tdisg':UI.tdisg=UI.tdisg===false;modal(tdShareHtml());drawTd();break;
 case'tdist':UI.tdist=UI.tdist===false;modal(tdShareHtml());drawTd();break;
 case'tdbg':case'tdgl':UI[a]=!UI[a];modal(tdShareHtml());drawTd();break;
 case'shst':SHR.st=!SHR.st;modal(shareHtml(S.projects.find(function(x){return x.id===SHR.pid})));drawShare();break;
 case'shdl':if(SHR.url)dl((S.projects.find(function(x){return x.id===SHR.pid}).name||'progress')+'.png',SHR.url,'url');break;
 case'shsend':var pp=S.projects.find(function(x){return x.id===SHR.pid});shareCanvas(pp,SHR).toBlob(function(bl){var file=new File([bl],'progress.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]}))navigator.share({files:[file]}).catch(function(){});else dl('progress.png',SHR.url,'url')});break;
 case'scrim':if(tg.classList.contains('scrim')&&!UI.intro){closeM()}break;
 case'no':if(UI.intro){UI.intro=false;PR.seen.intro=1;sp()}closeM();break;
 case'yes':var fn=MF;closeM();if(fn)fn();break;
 case'zen':UI.zenF=(sec==='friends'&&FV)?FV.f:null;UI.zen=D2.p==='today'?'today':D2.p;render();try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(function(){})}catch(x){}break;
 case'zenx':UI.zen=null;UI.zenF=null;$('zen').hidden=true;$('zen').innerHTML='';break;
 case'ok':var inp=b.parentNode.querySelector('.ain');if(inp){if(inp.dataset.act==='tdadd')doToday();else{doAdd(inp);var k0=inp.dataset.act;}}break;
 case'tdok':doToday();break;
 case'nm':UI.nm=D2.m;[].forEach.call(b.parentNode.children,function(c){c.classList.toggle('on',c===b)});break;
 case'tg':UI.tg=D2.g;[].forEach.call(b.parentNode.children,function(c){c.classList.toggle('on',c===b)});var ta1=document.querySelector('.cmp .ain');if(ta1)ta1.focus();break;
 case'pview':f=find(b);f.p.view=f.p.view==='pie'?'bar':'pie';save();render();break;
 case'pleg':UI.leg=!UI.leg;render();break;
 case'open':f=find(b);f.s.open=!f.s.open;save();render();break;
 case'all':UI.all=!UI.all;f=curP();if(f){f.stages.forEach(function(s){s.open=!UI.all})}save();render();break;
 case'edit':UI.edit=!UI.edit;render();break;
 case'adds':UI.add=UI.add&&UI.add.k==='s'?null:{k:'s',p:D2.p};render();focusAdd();break;
 case'addt':UI.add=UI.add&&UI.add.k==='t'&&UI.add.s===D2.s?null:{k:'t',p:D2.p,s:D2.s};render();focusAdd();break;
 case'dlx':f=objOf(b);mut(function(){f.dl=''},'h_dl');break;
 case'nt':f=objOf(b);UI.nt[f.id]=!UI.nt[f.id];render();break;
 case'tm':f=objOf(b);mut(function(){f.m=f.m==='slider'?'check':'slider'},'h_edit');break;
 case'totoday':f=find(b);addToday(D2.p,D2.s,D2.k);break;
 case'sdel':f=find(b);mut(function(){f.p.stages=f.p.stages.filter(function(s){return s!==f.s})},'h_del',[f.s.name]);break;
 case'tdel':f=find(b);mut(function(){f.s.tasks=f.s.tasks.filter(function(t){return t!==f.t})},'h_del',[f.t.name]);break;
 case'savetpl':ask(T('save_tpl_q',p.name),function(){S.templates.push({id:uid(),name:p.name,stages:p.stages.map(function(s){return{name:s.name,m:s.m,tasks:s.tasks.map(function(t){return{name:t.name,m:t.m}})}})});save();render();toast(T('saved'))},T('save'));break;
 case'tpldel':mut(function(){S.templates=S.templates.filter(function(t){return t.id!==D2.id})},'h_tpl');break;
 case'expp':dl(p.name+'.json',JSON.stringify({v:5,projects:[p]}));break;
 case'tdmove':var it=S.today.find(function(x){return x.id===D2.id});mut(function(){it.day=dayKey()},'h_td',[it.name]);break;
 case'tddel':var it2=S.today.find(function(x){return x.id===D2.id});mut(function(){S.today=S.today.filter(function(x){return x!==it2})},'h_del',[it2.name]);break;
 case'earl':UI.earl=!UI.earl;render();break;
 case'pickop':UI.pick={};modal(pickHtml());break;
 case'pickok':var keys=Object.keys(UI.pick).filter(function(k){return UI.pick[k]});closeM();if(keys.length){mut(function(){keys.forEach(function(k){var q=k.split('|'),o=S.projects.find(function(x){return x.id===q[0]}),st=o&&o.stages.find(function(x){return x.id===q[1]}),t=st&&q[2]?st.tasks.find(function(x){return x.id===q[2]}):null;if(st)newItem({id:uid(),name:t?t.name:st.name,done:false,grp:'',src:{p:q[0],s:q[1],k:q[2]||''},day:dayKey()})})},'h_td',[keys.length])}break;
 case'cprev':CAL.m--;if(CAL.m<0){CAL.m=11;CAL.y--}render();break;
 case'cnext':CAL.m++;if(CAL.m>11){CAL.m=0;CAL.y++}render();break;
 case'ctoday':var n=new Date();CAL.y=n.getFullYear();CAL.m=n.getMonth();CAL.sel=ds(n);render();break;
 case'cfr':CAL.fr=!CAL.fr;render();break;
 case'cday':CAL.sel=D2.d;render();break;
 case'evgo':goP(D2.p);break;
 case'sgo':goP(D2.p,D2.s);break;
 case'fsec':UI.fsec=D2.v;render();break;
 case'fopen':FV={f:D2.f,p:D2.p};render();anim();scrollTo(0,0);break;
 case'fback':FV=null;render();anim();break;
 case'facc':case'fno':case'fask':cloudFr(a,D2.id);break;
 case'shtog':mut(function(){p.sh=p.sh||[];var i=p.sh.indexOf(D2.id);if(i>-1)p.sh.splice(i,1);else p.sh.push(D2.id)},'h_shr',[p.name]);break;
 case'cpid':try{navigator.clipboard.writeText('@'+(PR.prof.un||'user'))}catch(x){}toast(T('copied'));break;
 case'lang':PR.lang=D2.v;sp();render();if(UI.intro)modalUpd(introHtml());break;
 case'mode':PR.mode=D2.v;sp();render();break;
 case'pal':PR.pal=D2.v;sp();render();break;
 case'acc':PR.acc=D2.v;sp();render();break;
 case'dlp':PR.dlp=D2.v;sp();render();break;
 case'font':PR.font=D2.v;sp();render();break;
 case'exp':dl('progress-backup.json',JSON.stringify({v:5,S:S,prefs:PR}));break;
 case'imp':$('imp').click();break;
 case'acm':UI.ac=D2.v;render();break;
 case'signin':doAuth();break;
 case'logout':logout();break;
 case'tut':PR.seen={};sp();render();introShow();break;
 }});
document.addEventListener('change',function(e){var t=e.target,a=t.dataset&&t.dataset.act;if(!a){if(t.id==='imp'){var fl=t.files[0];if(fl)readFile(fl,function(x){try{var j=JSON.parse(x),ns=j.S||{projects:j.projects||[]};ask(T('imp_q'),function(){mut(function(){S=ns;norm()},'h_imp')},T('ok'))}catch(er){toast(T('imp_err'))}});t.value=''}
  if(t.id==='bgf'){var fb=t.files[0];t.value='';if(!fb)return;var rb=new FileReader();rb.onload=function(){var im=new Image();im.onload=function(){var m=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*m;c.height=im.height*m;c.getContext('2d').drawImage(im,0,0,c.width,c.height);var url=c.toDataURL('image/jpeg',.72);try{localStorage.setItem('prog_bg',url);BGI=url;render()}catch(er){toast(T('too_big'))}};im.src=rb.result};rb.readAsDataURL(fb);return}
  if(t.id==='ph'||t.id==='pf'){var f0=t.files[0],isP=t.id==='pf';t.value='';if(!f0)return;
   if(!isP&&f0.type.indexOf('image/')!==0){if(f0.size>3e6||JSON.stringify(S).length>25e6){toast(T('too_big'));return}var r2=new FileReader();r2.onload=function(){var d=document.createElement('div');d.className='att';d.setAttribute('contenteditable','false');var l=document.createElement('a');l.className='file';l.setAttribute('contenteditable','false');l.setAttribute('download',f0.name);l.href=r2.result;l.textContent=f0.name;d.appendChild(l);insNote(NP,NN,d)};r2.readAsDataURL(f0);return}
   var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var mx=isP?256:1280,m=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement('canvas');if(isP){var q=Math.min(im.width,im.height);c.width=c.height=160;c.getContext('2d').drawImage(im,(im.width-q)/2,(im.height-q)/2,q,q,0,0,160,160)}else{c.width=im.width*m;c.height=im.height*m;c.getContext('2d').drawImage(im,0,0,c.width,c.height)}var url=c.toDataURL('image/jpeg',isP?.7:.72);
    if(isP){PR.prof.photo=url;sp();render();if(typeof cloudProf==='function')cloudProf()}else{var d=document.createElement('div');d.className='att';d.setAttribute('contenteditable','false');var g=document.createElement('img');g.src=url;d.appendChild(g);insNote(NP,NN,d)}};im.src=rd.result};rd.readAsDataURL(f0)}return}
 var f;
 if(a==='dl'){f=objOf(t);var v=t.value;mut(function(){f.dl=v},'h_dl');touchP(t)}
 else if(a==='tdone'){f=find(t);mut(function(){f.t.d=t.checked;f.p.lc=Date.now()},'h_chk',[f.t.name])}
 else if(a==='sdone'){f=find(t);mut(function(){f.s.d=t.checked;f.p.lc=Date.now()},'h_chk',[f.s.name])}
 else if(a==='tidone'){var it=S.today.find(function(x){return x.id===t.dataset.id});mut(function(){setDone(it,t.checked)},'h_chk',[it.name])}
 else if(a==='pk'){UI.pick[t.dataset.key]=t.checked}
 else if(a==='shchk'){var p=S.projects.find(function(x){return x.id===t.dataset.p});mut(function(){p.sh=p.sh||[];var i=p.sh.indexOf(t.dataset.id);if(t.checked&&i<0)p.sh.push(t.dataset.id);if(!t.checked&&i>-1)p.sh.splice(i,1)},'h_shr',[p.name])}
 else if(a==='tsel'){UI.tpl=t.value}
 else if(a==='tsk'){var it7=S.today.find(function(x){return x.id===t.dataset.id});mut(function(){it7.tasks[+t.dataset.i].d=t.checked},'h_chk',[it7.tasks[+t.dataset.i].name])}
 else if(a==='tv'||a==='sv'||a==='pv'||a==='tdv'||a==='tsv'){UI.sn=0;render()}});
var SN=0;
document.addEventListener('input',function(e){var t=e.target,a=t.dataset&&t.dataset.act,f,v=t.value;
 if(t.id==='q'||t.id==='q2'){UI.q=v;renderApp();return}
 if(t.id==='fq'){UI.fq=v;var q=v.trim().toLowerCase();$('ulist').innerHTML=ulist(FU.filter(function(u){return !q||u.name.toLowerCase().indexOf(q)>-1||(u.un||'').toLowerCase().indexOf(q.replace(/^@/,''))>-1||u.id.indexOf(q)>-1}));return}
 if(!a)return;
 if(t.classList.contains('ain')){UI.dr[a]=v;if(t.tagName==='TEXTAREA')fitTA();return}
 if(a==='ned'){if(!SN){snap('h_note');SN=1}var pn=S.projects.find(function(x){return x.id===t.dataset.p});var nn=pn&&pn.nts.find(function(x){return x.id===t.dataset.n});if(nn){nn.h=cleanNote(t.innerHTML);pn.lc=Date.now();save()}return}
 if(a==='zoom'||a==='cw'){var nv=+v;t.style.setProperty('--p',(a==='zoom'?(nv-70)/.6:(nv-560)/9.4)+'%');var zl=document.querySelector('[data-zl="'+a+'"]');if(zl)zl.textContent=nv+(a==='zoom'?'%':'px');return}
 if(a==='gra'){PR.gra=+v;GRN='';GRC=null;t.style.setProperty('--p',v+'%');applyTheme();sp();return}
 if(a==='bgdim'){PR.bgdim=+v;t.style.setProperty('--p',(+v*1.25)+'%');applyTheme();sp();return}
 if(a==='tdname'||a==='tskname'){var itn=S.today.find(function(x){return x.id===t.dataset.id});if(itn){if(!SN){snap('h_edit');SN=1}if(a==='tdname')itn.name=v;else itn.tasks[+t.dataset.i].name=v;save()}return}
 if(a==='tsv'){var its=S.today.find(function(x){return x.id===t.dataset.id});if(!its)return;if(!UI.sn){snap('h_prog');UI.sn=1}its.tasks[+t.dataset.i].v=+v;t.style.setProperty('--p',v+'%');var pp=tpr(its);document.querySelectorAll('[data-pc="'+its.id+'_'+t.dataset.i+'"]').forEach(function(e){e.textContent=v+'%'});document.querySelectorAll('[data-pc="'+its.id+'"]').forEach(function(e){e.textContent=pp+'%'});document.querySelectorAll('[data-pc="tdtot"]').forEach(function(e){e.textContent=todayPct()+'%'});setB('tdtot',todayPct());save();return}
 if(a==='gfill'){PR.gfill=+v;t.style.setProperty('--p',(+v*3.33)+'%');applyTheme();sp();var lb2=t.closest('.setcol');if(lb2)lb2.firstChild.textContent=T('gfill')+' · '+v+'%';return}
 if(a==='blur'){PR.blur=+v;t.style.setProperty('--p',(+v*2.5)+'%');applyTheme();sp();var lb=t.closest('.setcol');if(lb)lb.firstChild.textContent=T('blur')+' · '+v+'px';return}
 if(a==='tdv'){var itv=S.today.find(function(x){return x.id===t.dataset.id});if(!itv)return;if(!UI.sn){snap('h_prog');UI.sn=1}var oo=srcOf(itv),tg=oo?(oo.t||oo.s):itv;tg.v=+v;t.style.setProperty('--p',v+'%');document.querySelectorAll('[data-pc="'+itv.id+'"]').forEach(function(e){e.textContent=v+'%'});document.querySelectorAll('[data-pc="tdtot"]').forEach(function(e){e.textContent=todayPct()+'%'});setB('tdtot',todayPct());bars();save();return}
 if(a==='accc'){PR.acc=v;PR.accx=v;document.querySelectorAll('.swa.on').forEach(function(e){e.classList.remove('on')});var rc=document.querySelector('.swa.recent');if(rc){rc.style.background=v;rc.textContent='';rc.classList.remove('ph');rc.classList.add('on');rc.dataset.act='acc';rc.dataset.v=v}if(!window._accr)window._accr=requestAnimationFrame(function(){window._accr=0;applyTheme()});clearTimeout(window._accs);window._accs=setTimeout(sp,500);return}
 if(a==='pfname'){PR.prof.name=v;if(PR.user)PR.user.name=v;sp();renderSide();if(typeof cloudProf==='function')cloudProf();return}
 if(a==='pfun'){var cv=v.replace(/[^\w.]/g,'').toLowerCase();if(cv!==v)t.value=cv;PR.prof.un=cv;sp();return}
 if(a==='tv'||a==='sv'||a==='pv'){if(!UI.sn){snap('h_prog');UI.sn=1}f=objOf(t);f.v=+v;t.style.setProperty('--p',v+'%');touchP(t);bars();save();return}
 var E={tname:['t','name'],sname:['s','name'],pname:['p','name'],pdesc:['p','desc'],note:null};
 if(a in E){if(!SN){snap('h_edit');SN=1}
  if(a==='note'){objOf(t).note=v;fitTA();save();return}
  f=find(t);f[E[a][0]][E[a][1]]=v;touchP(t);if(a==='pdesc')fitTA();save();renderSide()}});
document.addEventListener('focusout',function(){SN=0});
document.addEventListener('keydown',function(e){var t=e.target;
 if(e.key==='Enter'&&!e.shiftKey&&t.classList&&t.classList.contains('ain')){e.preventDefault();if(t.dataset.act==='tdadd')doToday();else doAdd(t);return}
 if(e.key==='Escape'){if(UI.zen){UI.zen=null;$('zen').hidden=true;return}if($('modal').innerHTML){TU=-1;closeM();return}if(UI.add){UI.add=null;render()}}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!(t.matches&&t.matches('input,textarea'))){e.preventDefault();e.shiftKey?redo():undo()}});
var eg=$('edge'),sd=$('side'),pk;
function peek(v){clearTimeout(pk);if(v){if(!UI.peek){UI.peek=true;$('shell').classList.add('peek')}}else pk=setTimeout(function(){UI.peek=false;$('shell').classList.remove('peek')},650)}
eg.addEventListener('mouseenter',function(){peek(true)});$('sbt').addEventListener('mouseenter',function(){peek(true)});$('sbt').addEventListener('mouseleave',function(){peek(false)});sd.addEventListener('mouseenter',function(){clearTimeout(pk)});sd.addEventListener('mouseleave',function(){peek(false)});
var lw=wide();addEventListener('resize',function(){applyTheme();if(wide()!==lw){lw=wide();render()}});
document.addEventListener('mousedown',function(e){if(e.target.closest&&e.target.closest('.cmp button'))e.preventDefault()});
document.addEventListener('focusin',function(e){var t=e.target;if(t.classList&&t.classList.contains('nedit')&&!wide())setTimeout(function(){t.scrollIntoView({block:'center',behavior:'smooth'})},350)});
document.addEventListener('selectionchange',function(){try{var s=getSelection();if(!s.rangeCount)return;var r=s.getRangeAt(0),n=r.startContainer,el=n&&(n.nodeType===1?n:n.parentNode),ed=el&&el.closest&&el.closest('.nedit:not(.ro)');if(ed)NR={r:r.cloneRange(),id:ed.dataset.p,n:ed.dataset.n}}catch(e){}});
document.addEventListener('paste',function(e){var t=e.target;if(t.closest&&t.closest('.nedit:not(.ro)')){e.preventDefault();var tx=e.clipboardData&&e.clipboardData.getData('text/plain');document.execCommand('insertText',false,tx||'')}});
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){render()})}catch(e){}
setInterval(function(){if(sec==='today'&&!UI.q)renderApp()},6e4);
(function boot(){
 UI.dr={};UI.acx={};UI.sort='';UI.facc=false;UI.fsec='f';UI.dp=null;UI.intro=false;
 var raw=LS('prog_data'),ok=false;if(raw){try{S=JSON.parse(raw);ok=!!(S&&S.projects)}catch(e){}}
 if(ok&&!LS('prog_v6')){if(S.projects.length<=1&&S.projects[0]&&/Afraid of Winter|Боюсь зимы|Боюся зими/.test(S.projects[0].name))ok=false;LS('prog_v6','1')}
 if(!ok){S={projects:[],log:[],templates:[],today:[]};seed()}norm();
 demo();
 var n=new Date();CAL.y=n.getFullYear();CAL.m=n.getMonth();CAL.sel=ds(n);
 render();anim();
 if(!PR.seen.intro)introShow()
})();

(function(){var r=$('rsz'),on=false;r.addEventListener('pointerdown',function(e){on=true;r.classList.add('on');document.body.classList.add('drg');try{r.setPointerCapture(e.pointerId)}catch(x){}});
r.addEventListener('pointermove',function(e){if(!on)return;var w=Math.max(220,Math.min(560,e.clientX));root.style.setProperty('--sw',w+'px');PR.sw=w});
function end(){if(!on)return;on=false;r.classList.remove('on');document.body.classList.remove('drg');sp()}
r.addEventListener('pointerup',end);r.addEventListener('pointercancel',end);
r.addEventListener('dblclick',function(){PR.sw=0;root.style.removeProperty('--sw');sp()})})();

document.addEventListener('click',function(e){var r=e.target.closest&&e.target.closest('.rowc[data-dg=p]');if(!r||e.target.closest('button,input,a,.pm'))return;if(r.dataset.di)goP(r.dataset.di)});
