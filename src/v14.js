/* ---- 1.3: папки ---- */
(function(){var A={
ru:{f_new:'Новая папка',f_name:'Название папки',f_in:'В папку',f_none:'Без папки',f_add:'Добавить проекты',f_newp:'Новый проект',f_out:'Убрать из папки',f_del_q:'Удалить папку «{0}»? Проекты останутся.',f_empty:'В папке пока пусто',f_share:'Поделиться папкой',f_share_h:'Друзья видят все проекты папки общим видом, с этапами, а новые проекты появляются у них сами. Внутрь можно зайти только в те проекты, которыми ты поделился отдельно',f_ic:'Иконки',f_em:'Смайлики',f_own:'Свой смайлик',f_open:'Открыть папку',f_def:'Папка',f_ov:'Общий прогресс папки',f_sh_n:'Доступ у друзей',f_lim:'Этот проект виден только общим видом'},
en:{f_new:'New folder',f_name:'Folder name',f_in:'Move to folder',f_none:'No folder',f_add:'Add projects',f_newp:'New project',f_out:'Remove from folder',f_del_q:'Delete folder “{0}”? Projects stay.',f_empty:'This folder is empty',f_share:'Share folder',f_share_h:'Friends see the whole folder, and new projects appear for them automatically',f_ic:'Icons',f_em:'Emoji',f_own:'Your emoji',f_open:'Open folder',f_def:'Folder',f_ov:'Folder progress',f_sh_n:'Friends with access',f_lim:'This project is view-only'},
uk:{f_new:'Нова тека',f_name:'Назва теки',f_in:'У теку',f_none:'Без теки',f_add:'Додати проєкти',f_newp:'Новий проєкт',f_out:'Прибрати з теки',f_del_q:'Видалити теку «{0}»? Проєкти залишаться.',f_empty:'У теці поки порожньо',f_share:'Поділитися текою',f_share_h:'Друзі побачать теку повністю, а нові проєкти зʼявляться самі',f_ic:'Іконки',f_em:'Смайли',f_own:'Свій смайл',f_open:'Відкрити теку',f_def:'Тека',f_ov:'Прогрес теки',f_sh_n:'Доступ у друзів',f_lim:'Цей проєкт видно лише загальним виглядом'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
/* набор иконок для папок */
(function(){function c(x,y,r){return(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0'}
var L=[['folder','M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'],
['film','M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4'],
['clap','M4 10h16v10H4zM4 10l2-5 4 1-2 4M10 6l4 1-2 4M14 7l4 1-2 4'],
['tv','M3 7h18v12H3zM8 22h8M10 3l2 4 2-4'],
['camera','M4 8h3l2-2h6l2 2h3v11H4zM'+c(12,13.5,3)],
['mic','M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6'],
['music','M9 18V5l11-2v13M'+c(6,18,3)+'M'+c(17,16,3)],
['head','M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H5a1 1 0 0 1-1-1zM20 15h-3v5h2a1 1 0 0 0 1-1z'],
['book','M5 4h13a1 1 0 0 1 1 1v14H6a2 2 0 0 0-2 2V5a1 1 0 0 1 1-1zM4 19a2 2 0 0 1 2-2h13'],
['pen','M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4'],
['palette','M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.5-2.5H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5zM7.5 11h.01M10 7.5h.01M14.5 7.5h.01'],
['mount','M3 19l6-11 4 7 3-4 5 8z'],
['planet','M'+c(12,12,5)+'M3.5 15.5C2 13 5.5 9 11 7s9-1.5 9.5.5-3 5.5-8.5 7.5-8.5 1.5-8.5.5'],
['globe','M'+c(12,12,9)+'M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18'],
['star','M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z'],
['spark','M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z'],
['heart','M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z'],
['bolt','M13 3L5 14h6l-1 7 8-11h-6z'],
['bulb','M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z'],
['target','M'+c(12,12,9)+'M'+c(12,12,4)],
['flag','M5 21V4M5 4h11l-2 4 2 4H5'],
['crown','M3 18h18l-1-10-5 4-3-6-3 6-5-4z'],
['gift','M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2 0-4-1-4-3s3-2 4 3zM12 7c2 0 4-1 4-3s-3-2-4 3z'],
['shield','M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'],
['code','M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14'],
['cap','M2 9l10-5 10 5-10 5zM6 11v5c0 1 3 3 6 3s6-2 6-3v-5'],
['case','M3 8h18v12H3zM9 8V5h6v3M3 13h18'],
['home','M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6'],
['cart','M3 4h2l2 11h11l2-8H6M'+c(9,20,1)+'M'+c(17,20,1)],
['coin','M'+c(12,12,9)+'M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5v1.5M12 16v1.5'],
['plane','M21 3L3 11l7 3 3 7zM10 14l11-11'],
['pin2','M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM'+c(12,10,2)],
['coffee','M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h2a2 2 0 0 1 0 5h-2M8 3v2M12 3v2'],
['game','M6 8h12a4 4 0 0 1 4 4v1a3 3 0 0 1-5.5 1.7L15 13H9l-1.5 1.7A3 3 0 0 1 2 13v-1a4 4 0 0 1 4-4zM8 10.5v3M6.5 12h3M16 11.5h.01M18 13h.01'],
['gym','M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12'],
['leaf','M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19c2-5 5-8 9-10'],
['mask','M4 5h16v7a8 8 0 0 1-16 0zM8.5 10h.01M15.5 10h.01M9 14.5c1.5 1.5 4.5 1.5 6 0']];
L.forEach(function(x){P['fi_'+x[0]]='<path d="'+x[1]+'"/>'});window.FIC=L.map(function(x){return x[0]});
if(!P.cr)P.cr='<path d="M9 6l6 6-6 6"/>'})();
var FEM=['📁','🎬','🎥','📽️','🎞️','📝','✍️','📖','📚','🎭','🎨','🖌️','🎵','🎧','🎤','📷','🌍','🌌','🪐','🚀','⭐','✨','🔥','💡','🧠','🎓','🏫','💼','🏢','🏠','🛒','💰','💳','📈','🧾','✈️','🚗','🚲','🏔️','🌲','🌿','🌸','☕','🍕','🍳','🏋️','⚽','🎮','🧩','🎲','♟️','🛠️','⚙️','🔧','💻','📱','🖥️','🔬','🧪','🧬','🩺','💊','🎁','🎉','🎂','❤️','💙','💚','💜','🖤','🤍','🐱','🐶','🦊','🐻','🦁','🐉','🦋','🌙','☀️','🌈','⚡','❄️','💧','🪵','🧱','🗝️','🔒','🛡️','⚔️','👑','📌','🗓️','⏰','🏆','🥇','🎯','🚩'];
/* ---- данные ---- */
var _nm14=norm;norm=function(){_nm14();if(!Array.isArray(S.folders))S.folders=[];S.folders.forEach(function(f){if(!Array.isArray(f.sh))f.sh=[];if(f.open===undefined)f.open=true});S.projects.forEach(function(p){if(p.fid&&!S.folders.some(function(f){return f.id===p.fid}))delete p.fid})};
function fldOf(p){return p&&p.fid?(S.folders||[]).find(function(f){return f.id===p.fid})||null:null}
function fldById(id){return(S.folders||[]).find(function(f){return f.id===id})||null}
function fldProj(f){return S.projects.filter(function(p){return p.fid===f.id&&!p.arch})}
function fldPct(f){var l=fldProj(f);return l.length?Math.round(l.reduce(function(a,p){return a+ppct(p)},0)/l.length):0}
function fIco(f,sz){var ic=f&&(f.ic||f.i)||'';sz=sz||20;if(ic.indexOf('e:')===0)return'<span class="fe" style="font-size:'+Math.round(sz*.95)+'px;width:'+sz+'px">'+esc(ic.slice(2))+'</span>';return I('fi_'+(P['fi_'+ic]?ic:'folder'),sz)}
function effSh(p){var a=(p.sh||[]).slice(),f=fldOf(p);if(f)(f.sh||[]).forEach(function(v){if(a.indexOf(v)<0)a.push(v)});return a}
var _pp14=pubProj;pubProj=function(p){var c=_pp14.apply(this,arguments),f=fldOf(p);if(f)c.fd={id:f.id,n:f.name,i:f.ic||''};return c};
/* ---- боковая панель ---- */
function fNewBtn(){return ib('fnew','fi_folder','',T('f_new'))}
function sideFold(){return(S.folders||[]).map(function(f){var l=fsortL(fldProj(f),PR.ps),op=f.open!==false,on=UI.fid===f.id&&sec==='proj'&&!cur;
 return'<div class="rowc fr'+(on?' on':'')+'"><button class="icon" style="width:28px;height:28px" data-act="fldo" data-f="'+f.id+'" title="'+esc(T(op?'collapse_all':'expand_all'))+'">'+I(op?'cd':'cr',16)+'</button><button class="nm" style="text-align:left;color:inherit;padding:4px 2px;display:flex;align-items:center;gap:8px;min-width:0" data-act="fgo" data-f="'+f.id+'">'+fIco(f,18)+'<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(f.name)+'</span></button><span class="pct small">'+fldPct(f)+'%</span></div>'+(op&&l.length?'<div class="fsd">'+l.map(prow).join('')+'</div>':'')}).join('')}
/* ---- вкладка «Проекты» ---- */
function fHead(f,l){var op=f.open!==false;return'<div class="fld"><button class="fh" data-act="fldo" data-f="'+f.id+'">'+I(op?'cd':'cr',18)+fIco(f,24)+'<span class="nm">'+esc(f.name)+'</span><span class="muted small">'+l.length+'</span><span class="pct">'+fldPct(f)+'%</span></button>'+ib('fgo','cr','data-f="'+f.id+'"',T('f_open'))+'</div>'}
function overview(){
 var a=pdisp(),grid=PR.ovv==='grid',fl=S.folders||[],tot=a.length?Math.round(a.reduce(function(s,p){return s+ppct(p)},0)/a.length):0,nx=upcoming(1)[0],h;
 if(UI.fid){var f0=fldById(UI.fid);if(f0)return folderView(f0);UI.fid=null}
 h='<div class="top"><h2 class="pt" style="margin:0;flex:1">'+T('projects')+'</h2>'+ib('newp','plus','',T('new_p'))+ib('fnew','fi_folder','',T('f_new'))+ib('ovedit','pen','',T('edit'),UI.ov?'on':'')+ib('ovview',grid?'rows':'grid','',T(grid?'view_list':'view_grid'))+ib('psrt','sort','',T('ps_'+(PR.ps||'c')),PR.ps?'on':'')+'</div>';
 if(a.length)h+='<div class="card facts3"><div class="fact"><span>'+T('projects')+'</span><b>'+a.length+'</b></div><div class="fact"><span>'+T('ov_avg')+'</span><b>'+tot+'%</b></div><div class="fact"><span>'+T('f_nx')+'</span><b>'+(nx?chip(nx.d,false,'',false):'—')+'</b></div></div>';
 if(UI.add&&UI.add.k==='p')h+=arow('padd');
 if(!a.length&&!fl.length)return h+'<div class="empty">'+T('no_proj')+'</div>';
 var loose=a.filter(function(p){return!fldOf(p)}),card=function(p){return ovCard(p,grid?1:0)};
 var fh=fl.map(function(f){var l=a.filter(function(p){return p.fid===f.id}),op=f.open!==false;return fHead(f,l)+(op&&l.length?(grid?'<div class="ovgrid">'+l.map(card).join('')+'</div>':'<div class="fbody">'+l.map(card).join('')+'</div>'):'')}).join('');
 h+=fh;
 if(loose.length)h+=(fl.length?'<div class="muted small" style="margin:16px 4px 8px">'+T('f_none')+'</div>':'')+(grid?'<div class="ovgrid">'+loose.map(card).join('')+'</div>':loose.map(card).join(''));
 var n=S.projects.length-a.length;if(n)h+='<button class="btn sm" data-act="arch">'+I('arch')+' '+T('archive')+' ('+n+')</button>';
 return h}
/* ---- страница папки ---- */
UI.fit=UI.fit||'i';
function fPicker(f){var tab=UI.fit||'i',cur2=f.ic||'';
 var h='<div class="card"><input class="fi" data-fname="'+f.id+'" value="'+esc(f.name)+'" placeholder="'+esc(T('f_name'))+'" autocomplete="off"><div class="seg" style="margin:12px 0 10px"><button data-act="fit" data-v="i"'+(tab==='i'?' class="on"':'')+'>'+T('f_ic')+'</button><button data-act="fit" data-v="e"'+(tab==='e'?' class="on"':'')+'>'+T('f_em')+'</button></div><div class="fpick">';
 if(tab==='i')h+=FIC.map(function(k){return'<button class="icon'+((cur2===k||(!cur2&&k==='folder'))?' on':'')+'" data-act="fic" data-f="'+f.id+'" data-v="'+k+'">'+I('fi_'+k,22)+'</button>'}).join('');
 else h+=FEM.map(function(e){return'<button class="icon fem'+(cur2==='e:'+e?' on':'')+'" data-act="fic" data-f="'+f.id+'" data-v="e:'+e+'">'+e+'</button>'}).join('');
 h+='</div>';if(tab==='e')h+='<input class="fi" data-femo="'+f.id+'" placeholder="'+esc(T('f_own'))+'" style="margin-top:10px;max-width:220px" autocomplete="off">';
 return h+'</div>'}
/* общий вид прогресса папки: те же кнопки, что у проекта */
function fopt(k){PR.fvo=PR.fvo||{};return PR.fvo[k]||(PR.fvo[k]={v:'bar',s:1,c:0,ps:''})}
var FPS=['','dl','pct','az','rec'];
function fsortL(l,k){if(!k)return l;var a=l.map(function(p,i){return[p,i]});a.sort(function(x,y){var p=x[0],q=y[0],r=0;if(k==='az')r=p.name.localeCompare(q.name,PR.lang);else if(k==='pct')r=ppct(q)-ppct(p);else if(k==='rec')r=(q.lc||q.c||0)-(p.lc||p.c||0);else if(k==='dl'){r=!p.dl&&!q.dl?0:!p.dl?1:!q.dl?-1:p.dl<q.dl?-1:p.dl>q.dl?1:0}return r||x[1]-y[1]});return a.map(function(z){return z[0]})}
function fProg(key,l,label){var o=fopt(key),n=l.length,pie=o.v==='pie',A='data-k="'+key+'"';if(!n)return'';
 var fp={id:'fp'+key.replace(/\W/g,''),seg:o.s?1:0,col:o.c?1:0,stages:fsortL(l,o.ps).map(function(p){return{id:p.id,name:p.name,m:'slider',v:ppct(p),tasks:[]}})},pc=Math.round(l.reduce(function(a,p){return a+ppct(p)},0)/n),
 lg=UI.leg?'<div class="legend'+(pie?' col':'')+'">'+fp.stages.map(legStage).join('')+'</div>':'';
 return'<section class="card ov"><div class="pgh"><span><span class="bigpct">'+pc+'%</span><div class="muted small ovl">'+label+'</div></span><span class="pill">'+ib('fv',pie?'bar':'pie',A,T(pie?'view_bar':'view_pie'))+'<span class="sep"></span>'+(n>1?ib('fsg','seg',A,T('by_stages'),o.s?'on':'')+(o.s?'':ib('fcl','col',A,T('by_colors'),o.c?'on':''))+'<span class="sep"></span>':'')+ib('pleg','info','',T('legend'),UI.leg?'on':'')+'</span></div>'+(pie?'<div class="pieleg">'+pieEl(fp,'',0)+lg+'</div>':barP(fp)+lg)+'</section>'}
function folderView(f){var l=fldProj(f),e=UI.fed===f.id,o=fopt(f.id),h;
 h='<div class="top stk">'+ib('fgb','back','',T('projects'))+'<span class="sp"></span>'+ib('fadd','plus','data-f="'+f.id+'"',T('f_add'))+ib('fed','pen','data-f="'+f.id+'"',T('edit'),e?'on':'')+(l.length>1?ib('fps','sort','data-k="'+f.id+'"',T('ps_'+(o.ps||'c')),o.ps?'on':''):'')+ib('fshare','share','data-f="'+f.id+'"',T('f_share'),(f.sh||[]).length?'on':'')+'<i class="vsep"></i>'+ib('fdel','trash','data-f="'+f.id+'"',T('delete'))+'</div>';
 h+='<div class="ptitle"><div class="fbig">'+fIco(f,44)+'</div><h1>'+esc(f.name)+'</h1><div class="muted small" style="margin-top:6px">'+l.length+' · '+T('projects').toLowerCase()+((f.sh||[]).length?' · '+T('f_sh_n')+': '+f.sh.length:'')+'</div></div>';
 if(e)h+=fPicker(f);
 if(UI.add&&UI.add.k==='p')h+=arow('padd');
 h+=fProg(f.id,l,T('f_ov'));
 h+=l.length?fsortL(l,o.ps).map(function(p){var A=ids(p.id);return'<div style="display:flex;align-items:center;gap:4px"><div style="flex:1;min-width:0">'+ovCard(p,0)+'</div>'+(e?ib('fout','x',A,T('f_out')):'')+'</div>'}).join(''):'<div class="empty">'+T('f_empty')+'</div><div style="text-align:center"><button class="btn" data-act="fadd" data-f="'+f.id+'">'+I('plus',18)+' '+T('f_add')+'</button></div>';
 return h}
/* ---- окна ---- */
function fmoveHtml(p){var fl=S.folders||[];return'<h2 style="margin:0 30px 10px 0">'+T('f_in')+'</h2><div class="muted small" style="margin-bottom:8px">'+esc(p.name)+'</div><div style="max-height:52vh;overflow:auto">'
 +'<button class="cmi'+(!p.fid?' un':'')+'" data-act="fset" data-p="'+p.id+'" data-f="" style="width:100%;text-align:left;display:flex;gap:10px;align-items:center">'+I('fi_folder',20)+'<span>'+T('f_none')+'</span></button>'
 +fl.map(function(f){return'<button class="cmi'+(p.fid===f.id?' un':'')+'" data-act="fset" data-p="'+p.id+'" data-f="'+f.id+'" style="width:100%;text-align:left;display:flex;gap:10px;align-items:center">'+fIco(f,20)+'<span>'+esc(f.name)+'</span></button>'}).join('')
 +'<button class="cmi" data-act="fnewp" data-p="'+p.id+'" style="width:100%;text-align:left;display:flex;gap:10px;align-items:center">'+I('plus',20)+'<span>'+T('f_new')+'</span></button></div>'}
function faddHtml(f){var l=S.projects.filter(function(p){return!p.arch});return'<h2 style="margin:0 30px 10px 0">'+T('f_add')+'</h2><div style="max-height:52vh;overflow:auto">'
 +'<button class="cmi" data-act="fnewin" data-f="'+f.id+'" style="width:100%;text-align:left;display:flex;gap:10px;align-items:center">'+I('plus',20)+'<span>'+T('f_newp')+'</span></button>'
 +l.map(function(p){var o=fldOf(p);return'<div class="setrow"><span style="flex:1;min-width:0;overflow-wrap:anywhere">'+esc(p.name)+(o&&o.id!==f.id?'<div class="muted small">'+fIco(o,14)+' '+esc(o.name)+'</div>':'')+'</span><button class="sw'+(p.fid===f.id?' on':'')+'" data-act="fadd1" data-p="'+p.id+'" data-f="'+f.id+'"></button></div>'}).join('')+'</div>'}
function fshHtml(f){var fr=FU.filter(function(u){return u.st==='friend'}),sh=f.sh||[];return'<h2 style="margin:0 30px 8px 0">'+T('f_share')+'</h2><p class="muted small">'+T('f_share_h')+'</p>'+(PR.user?(fr.length?fr.map(function(u){return'<div class="setrow">'+av(u.name,1,u.photo)+'<span style="flex:1;margin-left:10px">'+esc(u.name)+'</span><button class="sw'+(sh.indexOf(u.id)>-1?' on':'')+'" data-act="fshtog" data-f="'+f.id+'" data-id="'+u.id+'"></button></div>'}).join(''):'<div class="muted">'+T('no_fr')+'</div>'):'<div class="muted">'+T('need_login')+'</div>')}
/* ---- у друзей ---- */
function fcard(z){var u=z[0],p=z[1],k=u.id+'|'+p.id,pn=(PR.fpin||[]).indexOf(k)>-1,sc=sumCard(u,p);if(p.lim)sc=sc.replace('data-act="fopen"','data-act="flim"').replace('class="fc','class="fc lim');return'<div class="fcw">'+sc+'<span class="fpn">'+ib('fnudge','bell','data-k="'+k+'"',T('nudge'))+ib('fpin','pin','data-k="'+k+'"',T('pin'),pn?'on':'')+'</span></div>'}
function fgrpOf(c){var G={},O=[],loose=[];c.forEach(function(z){var fd=z[1].fd;if(fd){var k=z[0].id+'|'+fd.id;if(!G[k]){G[k]={k:k,u:z[0],fd:fd,l:[]};O.push(k)}G[k].l.push(z)}else loose.push(z)});return{G:G,O:O,loose:loose}}
function fgridHtml(c){var g=fgrpOf(c);
 return g.O.map(function(k){var q=g.G[k],op=!(PR.ffo&&PR.ffo[k]),pc=Math.round(q.l.reduce(function(a,z){return a+ppct(z[1])},0)/q.l.length);
  return'<div class="fgf"><div class="fld"><button class="fh" data-act="ffold" data-k="'+k+'">'+I(op?'cd':'cr',18)+fIco(q.fd,24)+'<span class="nm">'+esc(q.fd.n)+'</span><span class="muted small">'+esc(q.u.name)+' · '+q.l.length+'</span><span class="pct">'+pc+'%</span></button>'+ib('ffgo','cr','data-k="'+k+'"',T('f_open'))+'</div>'+(op?'<div class="fgrid">'+q.l.map(fcard).join('')+'</div>':'')+'</div>'}).join('')+(g.loose.length?'<div class="fgrid">'+g.loose.map(fcard).join('')+'</div>':'')}
function ffPage(){var k=UI.ffp,q=k.split('|'),u=FU.find(function(x){return x.id===q[0]}),f=FDm[q[0]],l=f?f.projects.filter(function(p){return p.sh&&p.sh.indexOf('me')>-1&&p.fd&&p.fd.id===q[1]}):[];if(!u||!l.length){UI.ffp=null;return null}
 var fd=l[0].fd,o=fopt(k),z=fsortL(l,o.ps).map(function(p){return[u,p]});
 return'<div class="top stk">'+ib('ffb','back','',T('friends'))+'<span class="sp"></span>'+(l.length>1?ib('fps','sort','data-k="'+k+'"',T('ps_'+(o.ps||'c')),o.ps?'on':''):'')+'</div>'
 +'<div class="ptitle"><div class="fbig">'+fIco(fd,44)+'</div><h1>'+esc(fd.n)+'</h1><div class="muted small" style="margin-top:6px">'+esc(u.name)+' · '+l.length+' · '+T('projects').toLowerCase()+'</div></div>'
 +fProg(k,l,T('f_ov'))+'<div class="fgrid">'+z.map(fcard).join('')+'</div>'}
var _fh15=friendsHtml;friendsHtml=function(){if(!FV&&UI.ffp){var h=ffPage();if(h)return h}return _fh15.apply(this,arguments)};
/* ---- поиск ---- */
var _se14=searchHtml;searchHtml=function(){var h=_se14(),q=UI.q.trim().toLowerCase();if(!q)return h;var m=(S.folders||[]).filter(function(f){return f.name.toLowerCase().indexOf(q)>-1});if(!m.length)return h;
 return m.map(function(f){return'<button class="cmi" data-act="fgo" data-f="'+f.id+'" style="width:100%;text-align:left;display:flex;gap:10px;align-items:center;margin-bottom:8px">'+fIco(f,22)+'<span style="flex:1">'+esc(f.name)+'</span><span class="pct">'+fldPct(f)+'%</span></button>'}).join('')+h};
/* ---- кнопка «В папку» на странице проекта и в меню ---- */
var _pv14=projectView;projectView=function(p,ro){var h=_pv14.apply(this,arguments);if(ro)return h;var i=h.indexOf('data-act="zen"');if(i<0)return h;i=h.lastIndexOf('<button',i);return h.slice(0,i)+ib('fmove','fi_folder','data-p="'+p.id+'"',T('f_in'),p.fid?'on':'')+h.slice(i)};
var _mh14=menuHtml;menuHtml=function(p){var h=_mh14(p);return h.replace(/<\/div>$/,ib('fmove','fi_folder','data-p="'+p.id+'"',T('f_in'))+'</div>')};
/* ---- действия ---- */
var _gp14=goP;goP=function(){UI.fid=null;return _gp14.apply(this,arguments)};
var _ss14=setSec;setSec=function(){UI.fid=null;UI.ffp=null;return _ss14.apply(this,arguments)};
function fgo(id){UI.fid=id;sec='proj';cur=null;FV=null;UI.q='';UI.peek=false;try{$('mtop').classList.remove('qo');$('q2').value=''}catch(e){}render();scrollTo(0,0)}
document.addEventListener('input',function(e){var t=e.target,id=t&&t.dataset&&t.dataset.fname;if(id){var f=fldById(id);if(f){f.name=t.value;save()}}});
document.addEventListener('change',function(e){var t=e.target,id=t&&t.dataset&&(t.dataset.fname||t.dataset.femo);if(!id)return;var f=fldById(id);if(!f)return;if(t.dataset.femo){var ch=Array.from(t.value.trim())[0];if(ch){mut(function(){f.ic='e:'+ch},'h_edit',[f.name])}}else{if(!f.name.trim())f.name=T('f_def');save();render()}});
var _xv15=xAct;xAct=function(a,D2,b){var n0=S.projects.length,r=fAct(a,D2,b);if(r===undefined)r=_xv15(a,D2,b);
 if(UI.newIn&&S.projects.length>n0){var np=S.projects[S.projects.length-1];if(np&&!np.fid){np.fid=UI.newIn;UI.newIn=null;save();render()}}return r};
function fAct(a,D2,b){var f=D2.f?fldById(D2.f):null,p=D2.p?S.projects.find(function(x){return x.id===D2.p}):null;
 switch(a){
 case'fnew':{var id=uid();mut(function(){(S.folders=S.folders||[]).push({id:id,name:T('f_def'),ic:'',open:true,sh:[],c:Date.now()})},'h_new',[T('f_def')]);UI.fed=id;fgo(id);setTimeout(function(){var i=document.querySelector('[data-fname]');if(i){i.focus();i.select()}},80);return 1}
 case'fldo':if(f){f.open=f.open===false;save();render()}return 1;
 case'fgo':if(f){closeM();fgo(f.id)}return 1;
 case'fgb':UI.fid=null;UI.fed=null;render();scrollTo(0,0);return 1;
 case'fed':UI.fed=UI.fed===D2.f?null:D2.f;render();return 1;
 case'fit':UI.fit=D2.v;render();return 1;
 case'fic':if(f){mut(function(){f.ic=D2.v==='folder'?'':D2.v},'h_edit',[f.name])}return 1;
 case'fview':PR.fvw=PR.fvw==='pie'?'bar':'pie';sp();render();return 1;
 case'fdel':if(f){ask(T('f_del_q',f.name),function(){mut(function(){S.projects.forEach(function(x){if(x.fid===f.id)delete x.fid});S.folders=S.folders.filter(function(x){return x!==f});UI.fid=null;UI.fed=null},'h_del',[f.name])})}return 1;
 case'fout':if(p){mut(function(){delete p.fid},'h_edit',[p.name])}return 1;
 case'fmove':if(p){modal(fmoveHtml(p))}return 1;
 case'fset':if(p){mut(function(){if(D2.f)p.fid=D2.f;else delete p.fid},'h_edit',[p.name]);closeM()}return 1;
 case'fnewp':if(p){var id2=uid();mut(function(){(S.folders=S.folders||[]).push({id:id2,name:T('f_def'),ic:'',open:true,sh:[],c:Date.now()});p.fid=id2},'h_new',[T('f_def')]);closeM();UI.fed=id2;fgo(id2);setTimeout(function(){var i=document.querySelector('[data-fname]');if(i){i.focus();i.select()}},80)}return 1;
 case'fadd':if(f)modal(faddHtml(f));return 1;
 case'fadd1':if(f&&p){mut(function(){if(p.fid===f.id)delete p.fid;else p.fid=f.id},'h_edit',[p.name]);modalUpd(faddHtml(f))}return 1;
 case'fnewin':if(f){closeM();UI.newIn=f.id;UI.add={k:'p'};render();if(typeof focusAdd==='function')focusAdd()}return 1;
 case'fshare':if(f)modal(fshHtml(f));return 1;
 case'fshtog':if(f){mut(function(){f.sh=f.sh||[];var i=f.sh.indexOf(D2.id);if(i>-1)f.sh.splice(i,1);else f.sh.push(D2.id)},'h_edit',[f.name]);modalUpd(fshHtml(f))}return 1;
 case'fv':{var o1=fopt(D2.k);o1.v=o1.v==='pie'?'bar':'pie';sp();render();return 1}
 case'fsg':{var o2=fopt(D2.k);o2.s=!o2.s;if(o2.s)o2.c=0;sp();render();return 1}
 case'fcl':{var o3=fopt(D2.k);o3.c=!o3.c;sp();render();return 1}
 case'fps':{var o4=fopt(D2.k);modal('<h2 style="margin:0 30px 10px 0">'+T('ps_pick')+'</h2><div class="pm sortm" style="position:static;box-shadow:none;background:none;padding:0;width:100%;display:block">'+FPS.map(function(k,i){return'<button class="sorto'+((o4.ps||'')===k?' on':'')+'" data-act="fpsel" data-k="'+D2.k+'" data-v="'+k+'">'+I(['rows','cal','pie','list','hist'][i],18)+'<span>'+T('ps_'+(k||'c')).replace(/^[^:]*:\s*/,'')+'</span></button>'}).join('')+'</div>');return 1}
 case'fpsel':{var o5=fopt(D2.k);o5.ps=D2.v||'';sp();closeM();render();return 1}
 case'ffgo':UI.ffp=D2.k;FV=null;render();scrollTo(0,0);return 1;
 case'ffb':UI.ffp=null;render();scrollTo(0,0);return 1;
 case'flim':toast(T('f_lim'));return 1;
 case'ffold':PR.ffo=PR.ffo||{};PR.ffo[D2.k]=!PR.ffo[D2.k];sp();render();return 1}}
SYX.push('ffo','fvw','fvo');
try{norm()}catch(e){}
