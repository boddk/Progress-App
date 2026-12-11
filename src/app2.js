var SECS=[['today','today','today'],['proj','list','projects'],['cal','cal','calendar'],['friends','users','friends'],['set','gear','settings']];
var NAVM=[SECS[3],SECS[2],SECS[0],SECS[1],SECS[4]];
function pdisp(){var a=S.projects.filter(function(p){return !p.arch}),k=PR.ps,ix=function(p){return S.projects.indexOf(p)};if(k)a=a.slice().sort(function(x,y){var r=0;if(k==='az')r=x.name.localeCompare(y.name,PR.lang);else if(k==='pct')r=ppct(y)-ppct(x);else if(k==='rec')r=(y.lc||y.c||0)-(x.lc||x.c||0);else if(k==='dl'){r=!x.dl&&!y.dl?0:!x.dl?1:!y.dl?-1:x.dl<y.dl?-1:x.dl>y.dl?1:0}return r||ix(x)-ix(y)});return a.filter(function(p){return p.pin}).concat(a.filter(function(p){return !p.pin}))}
function menuHtml(p){var a=ids(p.id);return '<div class="pm">'+ib('ppin','pin',a,T(p.pin?'unpin':'pin'))+ib('parch','arch',a,T('to_arch'))+ib('pdel','trash',a,T('delete'))+'</div>'}
function prow(p){var v=ppct(p);return '<div class="rowc'+(cur===p.id&&sec==='proj'?' on':'')+'" data-dg="p" data-di="'+p.id+'"><button class="grip" title="drag">'+I('grip',18)+'</button><button class="nm" style="text-align:left;color:inherit;padding:4px 2px" data-act="go" data-p="'+p.id+'">'+(p.pin?I('pin',14)+' ':'')+esc(p.name)+'</button>'+chip(p.dl,v>=100,'',false)+'<span class="pct small" data-pc="'+p.id+'">'+v+'%</span><button class="icon dots3" style="width:28px;height:28px" data-act="pm" data-p="'+p.id+'">'+I('dots',18)+'</button>'+(UI.menu===p.id?menuHtml(p):'')+'</div>'}
function sideHtml(){
 var h='<div class="sbtop"><span class="brand">'+esc(T('name'))+'</span>'+ib('qtog','search','',T('search'))+ib('pin','side','',T('pin_side'))+'</div>';
 if(UI.qo)h+='<div class="fi" style="display:flex;align-items:center;gap:8px;margin:0 4px 8px;padding:2px 10px">'+I('search',18)+'<input id="q" style="flex:1;padding:8px 0" placeholder="'+esc(T('search_ph'))+'" value="'+esc(UI.q)+'" autocomplete="off"></div>';
 h+=SECS.filter(function(x){return x[0]!=='set'}).map(function(x){return '<button class="ni'+(sec===x[0]?' on':'')+'" data-act="sec" data-v="'+x[0]+'">'+I(x[1])+'<span>'+T(x[2])+'</span></button>'}).join('');
 h+='<div class="sl"><span>'+T('projects')+'</span><span>'+ib('psrt','sort','',T('ps_'+(PR.ps||'c')),PR.ps?'on':'')+(typeof fNewBtn==='function'?fNewBtn():'')+ib('newp','plus','',T('new_p'))+'</span></div>';
 var a=pdisp().filter(function(p){return!(typeof fldOf==='function'&&fldOf(p))}),all4=a.length,lim=!UI.pall&&a.length>4;if(lim){var keep=a.slice(0,4);var cp=a.find(function(p){return p.id===cur&&sec==='proj'});if(cp&&keep.indexOf(cp)<0)keep[3]=cp;a=keep}h+='<div class="sbl">';h+=(typeof sideFold==='function'?sideFold():'')+(a.length?a.map(prow).join(''):((S.folders||[]).length?'':'<div class="muted small" style="padding:6px 12px">'+T('no_proj')+'</div>'));if(all4>4)h+='<button class="ni" style="margin-top:4px;color:var(--mu)" data-act="pall">'+I(UI.pall?'cu':'cd')+'<span>'+(UI.pall?T('show_less'):T('show_all')+' ('+all4+')')+'</span></button>';
 var n=S.projects.filter(function(p){return p.arch}).length;if(n)h+='<button class="ni" style="margin-top:6px;color:var(--mu)" data-act="arch">'+I('arch')+'<span>'+T('archive')+' ('+n+')</span></button>';h+='</div>';
 h+='<div class="sbfoot"><div class="pill">'+ib('undo','undo','',T('undo'),'').replace('class="icon"','class="icon" id="sundo"')+ib('redo','redo','',T('redo'))+ib('hist','hist','',T('history'))+ib('theme','theme','',T('mode'))+(typeof sbExtra==='function'?sbExtra():'')+'</div><div style="display:flex;gap:6px;align-items:center"><button class="ni'+(sec==='me'?' on':'')+'" style="flex:1;min-width:0" data-act="sec" data-v="me">'+meAv(1)+'<span>'+esc(myName())+'</span>'+(typeof synDot==='function'?synDot():'')+'</button>'+ib('sec','gear','data-v="set"',T('settings'),sec==='set'?'on':'')+'</div></div>';
 return h}
function mact(){return ib('undo','undo','',T('undo'))+ib('redo','redo','',T('redo'))+ib('hist','hist','',T('history'))+bellBtn()}
function arow(k,p,s){var h='<div class="arow'+(k==='sadd'?' comp':'')+'"><input class="ain" data-act="'+k+'" '+ids(p,s)+' placeholder="'+T({padd:'p_ph',sadd:'s_ph',tadd:'t_ph'}[k])+'" value="'+esc(UI.dr[k]||'')+'" autocomplete="off">';
 if(k==='sadd'||k==='tadd')h+='<span class="seg auto"><button data-act="nm" data-m="check" title="'+T('check')+'"'+(UI.nm==='check'?' class="on"':'')+'>'+I('ck',18)+'</button><button data-act="nm" data-m="slider" title="'+T('slider')+'"'+(UI.nm==='slider'?' class="on"':'')+'>'+I('sl',18)+'</button></span>';
 if(k==='padd'&&S.templates.length)h+='<select class="fi" style="width:auto" data-act="tsel"><option value="">'+T('blank')+'</option>'+S.templates.map(function(t){return '<option value="'+t.id+'"'+(UI.tpl===t.id?' selected':'')+'>'+esc(t.name)+'</option>'}).join('')+'</select>';
 return h+((k==='sadd'||k==='tadd')?ib('addx','x','',T('close')):'')+ib('ok','check','',T('add'),'on')+'</div>'}
function svgPie(p){var n=p.stages.length,s='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="var(--tr)"/>';
 function pt(a,r){var t=(a-90)*Math.PI/180;return(50+r*Math.cos(t)).toFixed(2)+' '+(50+r*Math.sin(t)).toFixed(2)}
 function wedge(a0,w,col,title){if(w<=0)return'';var t='<title>'+esc(title)+'</title>';if(w>=359.9)return'<circle cx="50" cy="50" r="48" fill="'+col+'">'+t+'</circle>';return'<path d="M50 50L'+pt(a0,48)+'A48 48 0 '+(w>180?1:0)+' 1 '+pt(a0+w,48)+'Z" fill="'+col+'">'+t+'</path>'}
 function tk(a0,m,sl){for(var k=1;k<m;k++){var q=pt(a0+k*sl/m,48).split(' ');s+='<line x1="50" y1="50" x2="'+q[0]+'" y2="'+q[1]+'" stroke="var(--cd)" stroke-width=".45"/>'}}
 var tw=p.stages.reduce(function(a,x){return a+sww(x)},0)||1;
 function tws(st){return st.tasks.reduce(function(a,t){return a+tww(t)},0)||1}
 function ln(a,wd){var q=pt(a,48).split(' ');s+='<line x1="50" y1="50" x2="'+q[0]+'" y2="'+q[1]+'" stroke="var(--cd)" stroke-width="'+wd+'"/>'}
 if(!n||!p.seg){if(n&&p.col){var ac=0;p.stages.forEach(function(st,i){var m=st.tasks.length,sa=360*sww(st)/tw;if(m){var sw=tws(st);st.tasks.forEach(function(t){var w=sa*tww(t)/sw*tp(t)/100;s+=wedge(ac,w,COL[i%8],st.name+' \u00b7 '+t.name+' \u00b7 '+tp(t)+'%');ac+=w})}else{var w=sa*spct(st)/100;s+=wedge(ac,w,COL[i%8],st.name+' \u00b7 '+spct(st)+'%');ac+=w}})}else s+=wedge(0,ppct(p)*3.6,'var(--ac)',p.name+' \u00b7 '+ppct(p)+'%')}
 else{var st0=[],ac2=0,i;p.stages.forEach(function(x){st0.push(ac2);ac2+=360*sww(x)/tw});
  p.stages.forEach(function(st,i){var sl=360*sww(st)/tw,a0=st0[i],pc=spct(st),m=st.tasks.length;if(m){var sw=tws(st),off=0;st.tasks.forEach(function(t){var q=sl*tww(t)/sw;s+=wedge(a0+off,q*tp(t)/100,COL[i%8],st.name+' \u00b7 '+t.name+' \u00b7 '+tp(t)+'%');off+=q})}else s+=wedge(a0,sl*pc/100,COL[i%8],st.name+' \u00b7 '+pc+'%')});
  p.stages.forEach(function(st,i){var sl=360*sww(st)/tw,sw=tws(st),off=0;st.tasks.forEach(function(t,k){if(k)ln(st0[i]+off,.45);off+=sl*tww(t)/sw})});
  if(n>1)for(i=0;i<n;i++)ln(st0[i],.8)}
 return s+'</svg>'}
function pieEl(p,cls,live){return'<div class="pie'+(cls||'')+'"'+(live?' data-pie="'+p.id+'"':'')+'>'+svgPie(p)+'<span'+(live?' data-pc="'+p.id+'"':'')+'>'+ppct(p)+'%</span></div>'}
function ovCard(p,grid){var v=ppct(p),A=ids(p.id),e=UI.ov,tools=e?'<span style="display:flex">'+ib('ppin','pin',A,T('pin'))+ib('parch','arch',A,T('to_arch'))+ib('pdel','trash',A,T('delete'))+'</span>':'';
 if(grid)return'<div class="ovc g"><button style="width:100%;color:var(--tx);padding:0;text-align:center" data-act="go" data-p="'+p.id+'">'+pieEl(p,' sm',1)+'<div class="nm" style="font-size:19px;font-weight:500;margin:6px 0 4px;overflow-wrap:anywhere">'+(p.pin?I('pin',15)+' ':'')+esc(p.name)+'</div>'+chip(p.dl,v>=100,'',false)+'<div class="muted small" style="margin-top:4px">'+T('stages_n',p.stages.length)+'</div></button>'+tools+'</div>';
 return'<div class="ovc" style="display:flex;align-items:center;gap:8px" data-dg="p" data-di="'+p.id+'">'+(e?'<button class="grip">'+I('grip',20)+'</button>':'')+'<button style="flex:1;text-align:left;color:var(--tx);padding:0;min-width:0" data-act="go" data-p="'+p.id+'"><div class="rt"><span class="nm">'+(p.pin?I('pin',16)+' ':'')+esc(p.name)+'</span><span style="display:flex;gap:8px;align-items:center">'+chip(p.dl,v>=100,'',false)+'<span class="pct" data-pc="'+p.id+'">'+v+'%</span></span></div>'+bar(p.id,v,1)+'</button>'+tools+'</div>'}
function overview(){
 var a=pdisp(),grid=PR.ovv==='grid',tot=a.length?Math.round(a.reduce(function(s,p){return s+ppct(p)},0)/a.length):0,nx=upcoming(1)[0];
 var h='<div class="top"><h2 class="pt" style="margin:0;flex:1">'+T('projects')+'</h2>'+ib('ovview',grid?'rows':'grid','',T(grid?'view_list':'view_grid'))+ib('psrt','sort','',T('ps_'+(PR.ps||'c')),PR.ps?'on':'')+ib('ovedit','pen','',T('edit'),UI.ov?'on':'')+ib('newp','plus','',T('new_p'))+'</div>';
 if(a.length)h+='<div class="card facts3"><div class="fact"><span>'+T('projects')+'</span><b>'+a.length+'</b></div><div class="fact"><span>'+T('ov_avg')+'</span><b>'+tot+'%</b></div><div class="fact"><span>'+T('f_nx')+'</span><b>'+(nx?chip(nx.d,false,'',false):'—')+'</b></div></div>';
 if(UI.add&&UI.add.k==='p')h+=arow('padd');
 if(!a.length)return h+'<div class="empty">'+T('no_proj')+'</div>';
 h+=grid?'<div class="ovgrid">'+a.map(function(p){return ovCard(p,1)}).join('')+'</div>':a.map(function(p){return ovCard(p,0)}).join('');
 var n=S.projects.length-a.length;if(n)h+='<button class="btn sm" data-act="arch">'+I('arch')+' '+T('archive')+' ('+n+')</button>';
 return h}
function pieBg(p){return''}
function segBar(p){var n=p.stages.length;if(!n)return bar(p.id,ppct(p),1);return'<div class="bar big seg">'+p.stages.map(function(s,i){var m=s.tasks.length,cl=COL[i%8];if(m)return'<b class="tk" style="flex:'+sww(s)+'" title="'+esc(s.name)+' · '+spct(s)+'%">'+s.tasks.map(function(t){return'<s style="flex:'+tww(t)+'" title="'+esc(t.name)+' · '+tp(t)+'%"><i data-b="'+t.id+'g" style="width:'+tp(t)+'%;background:'+cl+'"></i></s>'}).join('')+'</b>';return'<b style="flex:'+sww(s)+'" title="'+esc(s.name)+' · '+spct(s)+'%"><i data-b="'+s.id+'g" style="width:'+spct(s)+'%;background:'+cl+'"></i></b>'}).join('')+'</div>'}
function colBar(p){var n=p.stages.length,tw=p.stages.reduce(function(a,s){return a+sww(s)},0)||1;return'<div class="bar big col">'+p.stages.map(function(s,i){var m=s.tasks.length,cl=COL[i%8];if(m)return s.tasks.map(function(t){return'<i data-b="'+t.id+'c" title="'+esc(s.name+' · '+t.name)+' · '+tp(t)+'%" style="width:'+(tp(t)*sww(s)/tw*tww(t)/s.tasks.reduce(function(a,u){return a+tww(u)},0))+'%;background:'+cl+'"></i>'}).join('');return'<i data-b="'+s.id+'c" title="'+esc(s.name)+' · '+spct(s)+'%" style="width:'+(spct(s)*sww(s)/tw)+'%;background:'+cl+'"></i>'}).join('')+'</div>'}
function gbar(id,v){return'<div class="gb" data-g="'+id+'" style="--k:'+(v/100)+'"><div class="gt"></div><i class="gf"></i><b class="gh"></b><div class="rt10"></div></div>'}
function barP(p){var n=p.stages.length;return p.seg&&n?segBar(p):(p.col&&n?colBar(p):gbar(p.id,ppct(p)))}
function stgMode(){return PR.stg||(matchMedia('(min-width:700px)').matches?'cards':'list')}
function progCard(p,ro){
 var pc=ppct(p),pie=p.view==='pie',A=ids(p.id),n=p.stages.length,lg='';
 if(UI.leg&&n)lg='<div class="legend'+(pie?' col':'')+'">'+p.stages.map(legStage).join('')+'</div>';
 var h='<section class="card ov"><div class="pgh"><span><span class="bigpct" data-pc="'+p.id+'">'+pc+'%</span><div class="muted small ovl">'+T('ov_prog')+'</div></span>'+(ro?'':'<span class="pill">'+ib('pview',pie?'bar':'pie',A,T(pie?'view_bar':'view_pie'))+'<span class="sep"></span>'+(n>1?ib('pseg','seg',A,T('by_stages'),p.seg?'on':'')+(p.seg?'':ib('pcol','col',A,T('by_colors'),p.col?'on':''))+'<span class="sep"></span>':'')+ib('pleg','info',A,T('legend'),UI.leg?'on':'')+'</span>')+'</div>';
 h+=pie?'<div class="pieleg">'+pieEl(p,'',1)+lg+'</div>':barP(p)+lg;
 return h+'</section>'}
function noteBlock(o,a,ro){if(UI.nt[o.id]&&!ro)return '<div class="nta"><textarea data-act="note" '+a+' placeholder="'+T('note_ph')+'">'+esc(o.note||'')+'</textarea></div>';return o.note?'<div class="nline">'+esc(o.note)+'</div>':''}
function eaBar(o,a,st){var nt=st&&o.tasks.length;return '<div class="ea">'+chip(o.dl,false,a,true)+(o.dl?ib('dlx','x',a,T('delete')):'')+ib('nt','note',a,T('note'),(UI.nt[o.id]||o.note)?'on':'')+(nt?'':ib('tm',o.m==='slider'?'sl':'ck',a,T('type')))+ib('totoday','tdin',a,T('sc_t'))+'<span class="sp"></span>'+ib(st?'sdel':'tdel','trash',a,T('delete'))+'</div>'}
function taskHtml(p,s,t,e,ro){
 var a=ids(p.id,s.id,t.id),h='<div class="tk'+(tdone(t)?' done':'')+'" data-dg="t|'+p.id+'|'+s.id+'" data-di="'+t.id+'"><div class="tr1">';
 if(e)h+='<button class="grip">'+I('grip',18)+'</button>';
 if(t.m==='check')h+=ro?'<span class="muted" style="width:24px;text-align:center">'+(t.d?'✓':'○')+'</span>':'<input type="checkbox" data-act="tdone" '+a+(t.d?' checked':'')+'>';
 h+=e?'<input class="fi tn" data-act="tname" '+a+' value="'+esc(t.name)+'">':'<span class="tn">'+esc(t.name)+'</span>'+hidi(p,t.hid);
 if(!e)h+=wtMark(t)+chip(t.dl,tdone(t),a,!ro);
 if(t.m==='slider')h+='<span class="pct" data-pc="'+t.id+'">'+(t.v||0)+'%</span>';
 h+='</div>';
 if(t.m==='slider')h+=ro?rngRO(t.v||0):rng('tv',t.v,p.id,s.id,t.id);
 h+=noteBlock(t,a,ro);if(e)h+=eaBar(t,a,false)+wtRow(t,a,0);
 return h+'</div>'}
function stageHtml(p,s,e,ro){
 var pc=spct(s),a=ids(p.id,s.id),nt=s.tasks.length,h='<div class="st'+(s.open&&nt>=3?' swd':'')+'" style="--sc:'+COL[p.stages.indexOf(s)%8]+'" data-dg="s|'+p.id+'" data-di="'+s.id+'"><div class="sr">';
 if(e&&!UI.sort)h+='<button class="grip">'+I('grip',18)+'</button>';
 if(!nt&&s.m==='check')h+='<input type="checkbox" data-act="sdone" '+a+(s.d?' checked':'')+(ro?' disabled':'')+'>';
 h+=e?'<input class="fi sn" data-act="sname" '+a+' value="'+esc(s.name)+'">':'<button class="sn" data-act="open" '+a+'>'+esc(s.name)+'<span class="chv">'+I(s.open?'cu':'cd',14)+'</span></button>'+hidi(p,s.hid);
 h+=(e?'':wtMark(s)+chip(s.dl,pc>=100,a,!ro))+'<span class="pct" data-pc="'+s.id+'">'+pc+'%</span>'+(typeof cbtn==='function'?cbtn(p,s,ro):'')+(e?ib('open',s.open?'cu':'cd',a,''):'');
 h+='</div>'+((!nt&&s.m==='slider')?(ro?rngRO(s.v):rng('sv',s.v,p.id,s.id)):bar(s.id,pc));
 h+=noteBlock(s,a,ro);if(e)h+=eaBar(s,a,true)+wtRow(s,a,1);
 if(s.open){
  s.tasks.forEach(function(t){h+=taskHtml(p,s,t,e,ro)});
  if(!ro){var ad=UI.add,op=ad&&ad.k==='t'&&ad.s===s.id;h+='<div class="acts" style="margin:6px 0 0">'+ib('addt',op?'x':'plus',a,T('add'))+'</div>';if(op)h+=arow('tadd',p.id,s.id)}}
 return h+'</div>'}
function infoCard(p){
 var evs=events([p]),td=0,tt=0,sd=0,nx=evs.filter(function(x){return !x.done&&x.d>=ds(new Date())}).sort(function(a,b){return a.d<b.d?-1:1})[0];
 p.stages.forEach(function(s){if(spct(s)>=100)sd++;s.tasks.forEach(function(t){tt++;if(tdone(t))td++})});
 var h='<section class="card">';
 if(p.dl){var a=p.c||(Date.now()-864e5),b=new Date(p.dl+'T23:59:59').getTime(),tot=Math.max(b-a,1),fr=Math.min(1,Math.max(0,(Date.now()-a)/tot));
  h+='<div class="pgh" style="margin-bottom:6px"><h2 style="font-size:17px">'+T('tl_t')+'</h2><span style="flex:1"></span>'+ib('tlinfo','info','',T('tl_t'))+(typeof dlrBtn==='function'?dlrBtn(p):'')+'</div><div class="tl"><div class="tlb"><i style="width:'+(fr*100)+'%"></i>'+p.stages.map(function(s,i){if(!s.dl)return '';var f=(new Date(s.dl+'T12:00:00').getTime()-a)/tot;return(f<0||f>1)?'':'<b style="left:'+(f*100)+'%;background:'+COL[i%8]+'"></b>'}).join('')+'</div><div class="tll"><span>'+fmtD(ds(new Date(a)))+'</span><span>'+fmtD(p.dl)+'</span></div></div>'}
 h+='<div class="facts"><div class="fact"><span>'+T('f_st')+'</span><b>'+sd+' / '+p.stages.length+'</b></div><div class="fact"><span>'+T('f_tk')+'</span><b>'+td+' / '+tt+'</b></div>'+(nx?'<div class="fact" style="grid-column:1/-1"><span>'+T('f_nx')+'</span><b>'+esc(nx.x)+' · '+dtxt(dd(nx.d))+'</b></div>':'')+'</div></section>';
 return h}
function cn(n){var o='';[].forEach.call(n.childNodes,function(c){
 if(c.nodeType===3){o+=esc(c.nodeValue);return}
 if(c.nodeType!==1)return;var g=c.tagName.toLowerCase();
 if(g==='br')o+='<br>';
 else if(g==='img'){var s=c.getAttribute('src')||'';if(/^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+\/=]+$/.test(s))o+='<img src="'+s+'">'}
 else if(g==='a'&&c.classList.contains('file')){var h=c.getAttribute('href')||'';if(/^data:[\w\/+.\-]*;base64,[A-Za-z0-9+\/=]+$/.test(h))o+='<a class="file" contenteditable="false" download="'+esc(c.getAttribute('download')||'file')+'" href="'+h+'">'+esc(c.textContent)+'</a>'}
 else if(g==='div'&&c.classList.contains('att'))o+='<div class="att" contenteditable="false">'+cn(c)+'</div>';
 else if(g==='div'||g==='p')o+='<div>'+cn(c)+'</div>';
 else o+=cn(c)});return o}
function cleanNote(html){try{var t=document.createElement('template');t.innerHTML=html;return cn(t.content)}catch(e){return''}}
function notesHtml(p,ro){
 var L=p.nts||(p.nts=[{id:uid(),h:p.nh||''}]);
 if(ro){var t=L.map(function(n){return cleanNote(n.h||'')}).filter(Boolean);return t.map(function(x,i){return'<section class="card"><div class="pgh"><h2>'+(t.length>1?T('note1')+' '+(i+1):T('notes'))+'</h2></div><div class="nedit ro">'+x+'</div></section>'}).join('')}
 return L.map(function(n,i){var A='data-p="'+p.id+'" data-n="'+n.id+'"';return'<section class="card"><div class="pgh"><h2>'+(L.length>1?T('note1')+' '+(i+1):T('notes'))+hidi(p,!n.pub)+'</h2><span class="pill">'+ib('nnew','plus','data-p="'+p.id+'"',T('add_text'))+ib('nattach','clip',A,T('attach'))+(L.length>1?ib('ndel','trash',A,T('delete')):'')+'</span></div><div class="nedit" contenteditable="true" data-act="ned" '+A+' data-ph="'+esc(T('note_ph'))+'">'+cleanNote(n.h||'')+'</div></section>'}).join('')}
function sortedStages(p){var l=p.stages.slice(),k=UI.sort,idx=function(s){return p.stages.indexOf(s)};if(!k)return l;
 if(k==='da'||k==='dd')l.sort(function(a,b){if(!a.dl&&!b.dl)return idx(a)-idx(b);if(!a.dl)return 1;if(!b.dl)return-1;var r=a.dl<b.dl?-1:a.dl>b.dl?1:0;return(k==='dd'?-r:r)||idx(a)-idx(b)});
 else if(k==='add')l.sort(function(a,b){return(a.c||0)-(b.c||0)||idx(a)-idx(b)});
 else if(k==='az')l.sort(function(a,b){return a.name.localeCompare(b.name,PR.lang)});
 return l}
function sortMenu(){return'<div class="pm sortm">'+[['','so_custom','rows'],['da','so_dl_a','cal'],['dd','so_dl_d','cal'],['add','so_add','hist'],['az','so_az','list']].map(function(o){return'<button class="sorto'+(UI.sort===o[0]?' on':'')+'" data-act="sorto" data-v="'+o[0]+'">'+I(o[2],18)+'<span>'+T(o[1])+'</span></button>'}).join('')+'</div>'}
function projectView(p,ro){
 RF=ro||null;var e=!ro&&UI.edit,pid=p.id,A=ids(pid),pc=ppct(p),ad=UI.add;
 var h='<div class="top stk">'+(ro?ib('fback','back','',T('back')):ib('back','back','',T('projects'),'mob'))+'<span class="sp"></span>'+(ro&&p.stages.length?ib('expall',p.stages.every(function(s){return s.open})?'cu':'cd','',T(p.stages.every(function(s){return s.open})?'collapse_all':'expand_all')):'')+(ro||p.stages.length<2?'':ib('stv',stgMode()==='list'?'grid':'rows','',T(stgMode()==='list'?'view_grid':'view_list'))+ib('sortb','sort','',T('sort'),UI.sort?'on':''))+(ro?'<span class="muted small">'+T('read_only')+'</span>':ib('pwai','wand',A,T('wt_ai'))+ib('share','share',A,T('share')))+ib('zen','zen',A,T('zen'))+(UI.sortm&&!ro?sortMenu():'')+'</div>';
 h+='<div class="ptitle">'+(e?'<input class="fi pname" data-act="pname" '+A+' value="'+esc(p.name)+'"><textarea class="fi pdesc" data-act="pdesc" '+A+' placeholder="'+T('desc_ph')+'">'+esc(p.desc||'')+'</textarea>':'<h1>'+esc(p.name)+'</h1>'+(p.desc?'<p class="desc">'+esc(p.desc)+hidi(p,p.hdesc)+'</p>':''))+'<div style="margin-top:12px;display:flex;justify-content:center;align-items:center;gap:4px">'+chip(p.dl,pc>=100,A,!ro)+(e&&p.dl?ib('dlx','x',A,T('delete')):'')+'</div></div>';
 h+=progCard(p,ro);
 h+='<section class="card stg'+(e||stgMode()==='list'?'':' g')+'">';
 if(!p.stages.length&&!ro)h+=rng('pv',p.v,pid);
 sortedStages(p).forEach(function(s){h+=stageHtml(p,s,e,ro)});
 if(!p.stages.length&&ro)h+='<div class="empty">—</div>';
 h+='</section>';
 if(!ro){
  if(e)h+='<div class="acts"><span class="pill">'+ib('parch','arch',A,T('to_arch'))+ib('savetpl','tpl',A,T('save_tpl'))+ib('expp','dl',A,T('exp_proj'))+'<span class="sep"></span>'+ib('pdel','trash',A,T('del_p'))+'</span></div>'}
 h+=infoCard(p)+notesHtml(p,ro);
 if(!ro){if(ad&&ad.k==='s')h+=arow('sadd',pid);else h+='<div class="fabs"><span class="pill">'+ib('edit','pen','',T('edit'),e?'on':'')+(p.stages.length?'<span class="sep"></span>'+ib('all',UI.all?'cd':'cu','',T(UI.all?'exp_all':'col_all')):'')+'</span><button class="fab" data-act="adds" '+A+' title="'+T('s_ph')+'">'+I('plus',26)+'</button></div>'}
 RF=null;return h}
function archHtml(){var a=S.projects.filter(function(p){return p.arch});
 return '<h2 class="pt">'+T('archive')+'</h2>'+(a.length?a.map(function(p){var A=ids(p.id);return '<div class="card" style="display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><div class="rt"><span class="nm" style="font-size:19px">'+esc(p.name)+'</span><span class="pct">'+ppct(p)+'%</span></div>'+barP(p)+'</div>'+ib('unarch','undo',A,T('unarch'))+ib('adel','trash',A,T('delete'))+'</div>'}).join(''):'<div class="empty">'+T('arch_empty')+'</div>')}
var GR=[['','any','g_any'],['m','sunr','g_m'],['d','sun','g_d'],['e','suns','g_e'],['n','moon','g_n']];
function rngT(id,v,act,attrs){return'<div class="rw"><input type="range" min="0" max="100" step="5" value="'+v+'" style="--p:'+v+'%" data-act="'+(act||'tdv')+'" data-id="'+id+'" '+(attrs||'')+'><div class="rt10"></div></div>'}
function titem(it,dk,earl){
 var e=UI.tedit,o=srcOf(it),dl=tdl(it),pr=tpr(it),dn=pr>=100,nt=!o&&it.tasks&&it.tasks.length,mode=o?(o.t?o.t.m:(o.s.tasks.length?'agg':o.s.m)):(nt?'agg':(it.m||'check')),A='data-id="'+it.id+'"',H;
 H='<div class="ti'+(dn?' done':'')+'" data-dg="d" data-di="'+it.id+'"><div class="tr1">'+(earl?'':'<button class="grip">'+I('grip',18)+'</button>');
 if(mode==='check')H+='<input type="checkbox" data-act="tidone" '+A+(dn?' checked':'')+'>';
 H+='<div style="flex:1;min-width:0">'+(e?'<input class="fi tn" data-act="tdname" '+A+' value="'+esc(it.name)+'">':'<div class="tn">'+esc(it.name)+'</div>')+(o?'<div class="sub">'+esc(o.p.name)+'</div>':'')+'</div>'+(e?'':wtMark(it))+(dl&&!e?chip(dl,dn,'',false):'');
 if(e)H+='</div><div class="tr1 edr">';
 if(mode!=='check')H+='<span class="pct" data-pc="'+it.id+'">'+pr+'%</span>';
 if(e&&!o&&!nt)H+=ib('tdm',it.m==='slider'?'sl':'ck',A,T('type'));
 H+=(e?ib('tdlater','arch',A,T('to_later')):'')+(earl?ib('tdmove','tdin',A,T('to_today')):'')+(e?ib('tddel','trash',A,T('delete')):'')+'</div>';
 if(e&&PR.tod!==false)H+='<div class="acts" style="margin:2px 0 4px 34px">'+GR.map(function(g){return ib('tdgrp',g[1],A+' data-v="'+g[0]+'"',T(g[2]),(it.grp||'')===g[0]?'on':'')}).join('')+'</div>';
 if(e&&!(it.tasks&&it.tasks.some(function(u){return u.w})))H+='<div class="acts" style="margin:2px 0 4px 34px">'+[1,2,3].map(function(n){return ib('tdw','wt'+n,A+' data-v="'+n+'"',T('wt_'+n),(it.w||2)===n?'on':'')}).join('')+'</div>';
 if(mode==='slider')H+=rngT(it.id,pr);else if(mode==='agg')H+=bar('ti'+it.id,pr);
 if(!o&&(e||!UI.tdall)){(it.tasks||[]).forEach(function(t,i){var B=A+' data-i="'+i+'"',sl=t.m==='slider';
   H+='<div class="sk"'+(e?' data-dg="k|'+it.id+'" data-di="'+i+'"':'')+'><div class="skr">'+(e?'<button class="grip">'+I('grip',16)+'</button>':'')+(sl?'':'<input type="checkbox" data-act="tsk" '+B+(t.d?' checked':'')+'>')+(e?'<input class="fi tn" data-act="tskname" '+B+' value="'+esc(t.name)+'">':'<span class="tn'+(tdone(t)?' dn':'')+'">'+esc(t.name)+'</span>')+(sl?'<span class="pct" data-pc="'+it.id+'_'+i+'">'+(t.v||0)+'%</span>':'')+(e?ib('tskm',sl?'sl':'ck',B,T('type'))+ib('tskdel','x',B,T('delete')):'')+'</div>'+(sl?rngT(it.id,t.v||0,'tsv',B):'')+'</div>'});
  if(e){H+='<div class="acts" style="margin:4px 0 0">'+ib('tsub',UI.tsub===it.id?'x':'plus',A,T('sub_ph'))+'</div>';
   if(UI.tsub===it.id)H+='<div class="arow"><input class="ain" data-act="tdsadd" '+A+' placeholder="'+T('sub_ph')+'" value="'+esc(UI.dr.tdsadd||'')+'" autocomplete="off">'+ib('tsm',UI.tsm==='slider'?'sl':'ck','',T('type'))+ib('ok','check','',T('add'),'on')+'</div>'}}
 return H+'</div>'}
function composer(){var tod=PR.tod!==false;return'<div class="cmp"><div class="cmprow">'+(tod?'<span class="seg auto gsel">'+GR.map(function(g){return'<button data-act="tg" data-g="'+g[0]+'" title="'+T(g[2])+'"'+(UI.tg===g[0]?' class="on"':'')+'>'+I(g[1],18)+'</button>'}).join('')+'</span>':'')+'<span class="seg auto"><button data-act="tnm" data-m="check" title="'+T('check')+'"'+(UI.tnm==='check'?' class="on"':'')+'>'+I('ck',18)+'</button><button data-act="tnm" data-m="slider" title="'+T('slider')+'"'+(UI.tnm==='slider'?' class="on"':'')+'>'+I('sl',18)+'</button></span></div><div class="arow"><textarea class="ain" rows="1" data-act="tdadd" placeholder="'+T('today_ph')+'" autocomplete="off">'+esc(UI.dr.tdadd||'')+'</textarea>'+ib('tdok','check','',T('add'),'on')+'</div></div>'}
function todayPct(){var dk=dayKey(),l=S.today.filter(function(x){return x.day===dk});if(!l.length)return 0;var sw=0,s=0;l.forEach(function(x){var w=twx(x);sw+=w;s+=w*tpr(x)});return Math.round(s/sw)}
function todayCard(items,pc,dn){
 var p={id:'tdtot',view:PR.tdv,seg:PR.tdseg,col:PR.tdcol,stages:items.map(function(x){return{id:x.id,name:x.name,m:'slider',v:tpr(x),tasks:[],w:x.w,ww:twx(x)}}),pw:pc},n=p.stages.length,pie=p.view==='pie',lg='';
 if(UI.tdleg&&n)lg='<div class="legend'+(pie?' col':'')+'">'+p.stages.map(function(s,i){return'<span><b style="background:'+COL[i%8]+'"></b>'+esc(s.name)+wtMark(s)+' <span class="pc" data-pc="'+s.id+'">'+spct(s)+'%</span></span>'}).join('')+'</div>';
 var h='<div class="card"><div class="pgh"><span class="bigpct" data-pc="tdtot">'+pc+'%</span><span class="pill">'+ib('tdview',pie?'bar':'pie','',T(pie?'view_bar':'view_pie'))+'<span class="sep"></span>'+(n>1?ib('tdseg','seg','',T('by_stages'),p.seg?'on':'')+(p.seg?'':ib('tdcol','col','',T('by_colors'),p.col?'on':''))+'<span class="sep"></span>':'')+ib('tdleg','info','',T('legend'),UI.tdleg?'on':'')+'</span></div><div class="muted small" style="margin:-4px 0 6px">'+T('today_prog')+' · '+dn+'/'+items.length+wtBig(items)+'</div>';
 h+=pie?'<div class="pieleg">'+pieEl(p,'',1)+lg+'</div>':barP(p)+lg;
 return h+'</div>'}
function todayHtml(){
 var dk=dayKey(),items=S.today.filter(function(x){return x.day===dk}),earl=S.today.filter(function(x){return x.day<dk&&!tdn(x)}),w=wide(),tod=PR.tod!==false,pc=todayPct(),dn=items.filter(function(x){return tdn(x)}).length,all=items,items=items.filter(function(x){return!tdn(x)}),dnl=all.filter(function(x){return tdn(x)});
 var h='<div class="top stk"><span class="sp"></span>'+ib('tduo','users','',T('duo_t'),UI.duo?'on':'')+ib('tdtl','hours','',T('tm_tl'),UI.tl?'on':'')+ib('todtog','any','',T('tod_toggle'),tod?'on':'')+ib('tdshare','share','',T('td_share'))+ib('tdwai','wand','',T('wt_ai'))+ib('pickop','impt','',T('from_p'))+ib('zen','zen','data-p="today"',T('zen'))+'</div><div style="margin:2px 0 10px"><h2 class="pt" style="margin:0">'+T('today')+'</h2><div class="muted small">'+new Date(Date.now()-6*36e5).toLocaleDateString(PR.lang,{weekday:'long',day:'numeric',month:'long'})+'</div></div>';
 if(all.length)h+=todayCard(all,pc,dn);

 if(!all.length&&!earl.length)h+='<div class="empty">'+T('today_empty')+'</div>';
 if(tod)GR.forEach(function(g){var l=items.filter(function(x){return(x.grp||'')===g[0]});if(!l.length)return;h+=(g[0]?'<div class="grp" data-gg="'+g[0]+'">'+I(g[1],16)+' '+T(g[2])+'</div>':(items.length>l.length?'<div class="grp" data-gg="">'+I('any',16)+' '+T('g_any')+'</div>':''))+l.map(function(x){return titem(x,dk)}).join('')});
 else h+=items.map(function(x){return titem(x,dk)}).join('');
 if(dnl.length)h+='<div class="grp"><button style="padding:0;color:inherit;display:inline-flex;align-items:center;gap:8px" data-act="tddn">'+I(UI.dnc?'cd':'cu',16)+' '+T('td_done')+' · '+dnl.length+'</button><span style="float:right">'+ib('tdclr','trash','',T('td_clr'))+'</span></div>'+(UI.dnc?'':dnl.map(function(x){return titem(x,dk)}).join(''));
 if(earl.length)h+='<div class="grp"><button style="padding:0;color:inherit;display:inline-flex;align-items:center;gap:8px" data-act="earl">'+I(UI.earl?'cu':'cd',16)+' '+T('earlier')+' · '+earl.length+'</button></div>'+(UI.earl?earl.map(function(x){return titem(x,dk,true)}).join(''):'');
 h+=planGrp();
 h+='<p class="muted small" style="margin:16px 4px">'+T('day_rule')+'</p>';
 if(cmoOn())h+=composer();
 h+='<div class="fabs"><span class="pill">'+ib('tedit','pen','',T('edit'),UI.tedit?'on':'')+(all.some(function(x){return!srcOf(x)&&x.tasks&&x.tasks.length})?'<span class="sep"></span>'+ib('tdall',UI.tdall?'cd':'cu','',T(UI.tdall?'exp_all':'col_all')):'')+'</span><button class="fab'+(cmoOn()?' x':'')+'" data-act="cmto" title="'+T('add')+'">'+I('plus',26)+'</button></div>';
 return h}
function inToday(p,s,k){var dk=dayKey();return S.today.some(function(x){return x.day===dk&&x.src&&x.src.p===p&&x.src.s===s&&(x.src.k||'')===(k||'')})}
function pickHtml(){var h='<h2>'+T('from_p')+'</h2>',n=0;
 S.projects.filter(function(p){return !p.arch}).forEach(function(p){var r='';p.stages.forEach(function(s){
  function row(t){var key=p.id+'|'+s.id+'|'+(t?t.id:'');return '<label class="ev"><input type="checkbox" data-act="pk" data-key="'+key+'"'+(UI.pick[key]?' checked':'')+'><span style="flex:1">'+esc(t?t.name:s.name)+(t?'<br><small class="muted">'+esc(s.name)+'</small>':'')+'</span></label>'}
  if(s.tasks.length)s.tasks.forEach(function(t){if(!tdone(t)&&!inToday(p.id,s.id,t.id)){r+=row(t);n++}});else if(spct(s)<100&&!inToday(p.id,s.id,'')){r+=row(null);n++}});
  if(r)h+='<div class="grp" style="margin-top:10px">'+esc(p.name)+'</div>'+r});
 if(!n)h+='<div class="empty">'+T('pick_empty')+'</div>';
 return h+'<div class="row"><button class="btn pri" data-act="pickok">'+I('check',18)+' '+T('pick_add')+'</button></div>'}
function monthGrid(y,m,ev){
 var off=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate(),t=ds(new Date()),h='<div class="mg">',i;
 for(i=0;i<7;i++)h+='<span class="wd">'+new Date(2024,0,1+i).toLocaleDateString(PR.lang,{weekday:'short'})+'</span>';
 for(i=0;i<off;i++)h+='<span></span>';
 for(var d=1;d<=n;d++){var s=y+'-'+p2(m+1)+'-'+p2(d),ks={};ev.forEach(function(x){if(x.d===s)ks[x.k+(x.w?' f':'')]=1});S.today.forEach(function(x){if(x.day===s)ks.tm=1});
  h+='<button class="dc'+(s===t?' td':'')+(s===CAL.sel?' sel':'')+'" data-act="cday" data-d="'+s+'"><span>'+d+'</span><i>'+Object.keys(ks).slice(0,3).map(function(k){return '<b class="dot '+k+'"></b>'}).join('')+'</i></button>'}
 return h+'</div>'}
function dlLegend(){var r=[['gn','>10',20],['yl','4–10',7],['rd','0–3',2],['ov','<0',-1]];return'<div class="card"><h2 style="margin-bottom:10px;font-size:18px">'+T('dlcol')+'</h2><div class="lgd">'+r.map(function(x){return'<span class="lg"><span class="dchip '+x[0]+'">'+dtxt(x[2])+'</span><span class="muted small">'+x[1]+' '+T('d')+'</span></span>'}).join('')+'</div></div>'}
function calHtml(){
 var ev=allEv(CAL.fr),title=new Date(CAL.y,CAL.m,1).toLocaleDateString(PR.lang,{month:'long'})+' '+CAL.y,day=ev.filter(function(x){return x.d===CAL.sel}),K={p:'k_p',s:'k_s',t:'k_t'},u=upcoming(40);
 return'<h2 class="pt">'+T('calendar')+'</h2><div class="calw"><div><div class="card"><div class="calhead"><h2>'+title+'</h2><span class="pill">'+ib('cprev','back','',T('back'))+ib('ctoday','today','',T('t_btn'))+ib('cnext','cr','','')+'<span class="sep"></span>'+ib('cfr','users','',T('show_fr'),CAL.fr?'on':'')+'</span></div>'+monthGrid(CAL.y,CAL.m,ev)+'</div>'+dlLegend()+'</div><div>'+
 '<div class="card"><h2 style="margin-bottom:6px;font-size:18px;text-transform:capitalize">'+new Date(CAL.sel+'T00:00:00').toLocaleDateString(PR.lang,{weekday:'long',day:'numeric',month:'long'})+'</h2>'+(day.length?day.map(function(x){return'<button class="ev" '+(x.f?'':'data-act="evgo" data-p="'+x.p+'"')+'><b class="dot '+x.k+(x.w?' f':'')+'"></b><span style="flex:1">'+esc(x.x)+'<br><small class="muted">'+(x.w?esc(x.w)+' · ':'')+T(K[x.k])+(x.pn?' · '+esc(x.pn):'')+'</small></span></button>'}).join(''):(typeof tmList==='function'&&tmList(CAL.sel).length?'':'<span class="muted">'+T('day_empty')+'</span>'))+'</div>'+
 (typeof tlHtml==='function'?tlHtml(CAL.sel):'')+'<div class="card"><h2 style="margin-bottom:6px;font-size:18px">'+T('upc')+'</h2><div class="upcl">'+(u.length?(function(){var ld='',h='';u.forEach(function(x){if(x.d!==ld){ld=x.d;h+='<div class="grp" style="margin:10px 0 2px;text-transform:capitalize">'+new Date(x.d+'T00:00:00').toLocaleDateString(PR.lang,{weekday:'short',day:'numeric',month:'long'})+'</div>'}h+='<button class="ev" data-act="evgo" data-p="'+x.p+'"><span style="flex:1;min-width:0">'+esc(x.x)+(x.pn?'<br><small class="muted">'+esc(x.pn)+'</small>':'')+'</span>'+chip(x.d,false,'',false)+'</button>'});return h})():'<span class="muted">'+T('no_upc')+'</span>')+'</div></div>'+'</div>'+'</div></div>'}
function fpie(p){return pieEl(p,'',0)}
function accessHtml(){var fr=FU.filter(function(u){return u.st==='friend'}),ps=S.projects.filter(function(p){return!p.arch}),h='<div class="card"><div class="muted small" style="margin-bottom:6px">'+T('access_h')+'</div>';
 if(!ps.length||!fr.length)return h+'<div class="muted">'+T('no_fr')+'</div></div>';
 ps.forEach(function(p){var sh=p.sh||[],vis=fr.filter(function(u){return sh.indexOf(u.id)>-1}),op=UI.acx[p.id];
  h+='<div class="accp"><button class="accb" data-act="acx" data-p="'+p.id+'"><span class="nm">'+esc(p.name)+'</span><span class="avs">'+(vis.length?vis.slice(0,5).map(function(u){return av(u.name,1,u.photo)}).join(''):'<span class="muted small">—</span>')+'</span>'+I(op?'cu':'cd',18)+'</button>';
  if(op)h+='<div class="accl">'+fr.map(function(u){return'<div class="setrow">'+av(u.name,1,u.photo)+'<span style="flex:1;margin-left:10px">'+esc(u.name)+'</span><button class="sw'+(sh.indexOf(u.id)>-1?' on':'')+'" data-act="shtog" data-p="'+p.id+'" data-id="'+u.id+'"></button></div>'}).join('')+'</div>';
  h+='</div>'});
 return h+'</div>'}
function friendsHtml(){
 if(FV){var f=FDm[FV.f],p=f&&f.projects.find(function(x){return x.id===FV.p});if(p)return projectView(p,f.id)}
 var fr=FU.filter(function(u){return u.st==='friend'});
 var h='<div class="top"><h2 class="pt" style="margin:0;flex:1">'+T('friends')+'</h2>'+ib('faccp','users','',T('fr_a'),UI.facc?'on':'')+'<button class="icon" data-act="sec" data-v="me" title="'+T('me')+'">'+meAv(1)+'</button></div>';
 if(!PR.user)h+='<div class="card"><p class="muted small" style="margin:0 0 10px">'+T('acc_need')+'</p><button class="btn pri" data-act="sec" data-v="me">'+I('out',18)+' '+T('login')+' / '+T('register')+'</button></div>';
 if(UI.facc)h+=accessHtml();
 h+=ftdHtml(fr);
 var c=[];fr.forEach(function(u){var f=FDm[u.id];if(f)f.projects.forEach(function(p){if(p.sh&&p.sh.indexOf('me')>-1)c.push([u,p])})});
 c.sort(function(x,y){var f=function(z){return(PR.fpin||[]).indexOf(z[0].id+'|'+z[1].id)>-1?1:0};return f(y)-f(x)});h+=c.length?fgridHtml(c):'<div class="empty">'+T('no_shared')+'</div>';
 return h}
function meHtml(){
 var q=UI.fq.trim().toLowerCase(),fr=FU.filter(function(u){return u.st==='friend'});
 function urow(u,btns){return'<div class="setrow"><span '+(u.st==='friend'?'data-act="fprof" data-id="'+u.id+'" style="display:flex;align-items:center;flex:1;min-width:0;cursor:pointer"':'style="display:flex;align-items:center;flex:1;min-width:0"')+'>'+av(u.name,1,u.photo)+'<div style="flex:1;min-width:0;margin-left:10px"><div>'+esc(u.name)+onl(u.id)+'</div><div class="muted small">@'+esc(u.un||u.id)+' · '+T('st_'+u.st)+'</div></div></span><span style="display:flex">'+btns+'</span></div>'}
 if(!PR.user)return'<h2 class="pt">'+T('me')+'</h2>'+authHtml();
 var h='<h2 class="pt">'+T('me')+'</h2><div class="card"><div style="display:flex;gap:14px;align-items:center"><button class="pfb" data-act="pfoto" title="'+T('photo')+'">'+meAv()+'<span class="pfe">'+I('pen',14)+'</span></button><div style="flex:1;min-width:0"><input class="fi" data-act="pfname" value="'+esc(PR.prof.name||(PR.user&&PR.user.name)||'')+'" placeholder="'+esc(T('name_ph'))+'" style="margin-bottom:8px" autocomplete="off"><div class="fi" style="display:flex;align-items:center;gap:6px;padding-right:4px"><span class="muted">@</span><input style="flex:1" readonly value="'+esc(PR.user.un)+'">'+ib('cpid','copy','',T('copy'))+ib('logout','out','',T('logout'))+'</div></div></div></div>';
 h+='<div class="seg" style="margin-bottom:14px">'+[['f','fr_f'],['a','fr_a'],['r','fr_r'],['u','fr_u']].map(function(x){return'<button class="rel'+(UI.fsec===x[0]?' on':'')+'" data-act="fsec" data-v="'+x[0]+'">'+T(x[1])+(x[0]==='r'&&FU.some(function(u){return u.st==='in'})?'<i class="dotb"></i>':'')+'</button>'}).join('')+'</div>';
 if(UI.fsec==='f')h+='<div class="card">'+(fr.length?fr.map(function(u){return urow(u,ib('fno','x','data-id="'+u.id+'"',T('remove_fr')))}).join(''):'<div class="muted">'+T('no_fr')+'</div>')+'</div>';
 else if(UI.fsec==='a')h+=accessHtml();
 else if(UI.fsec==='r'){var inc=FU.filter(function(u){return u.st==='in'}),out=FU.filter(function(u){return u.st==='out'});
  h+='<div class="card"><div class="muted small">'+T('req_in')+'</div>'+(inc.length?inc.map(function(u){return urow(u,ib('facc','check','data-id="'+u.id+'"',T('accept'),'on')+ib('fno','x','data-id="'+u.id+'"',T('decline')))}).join(''):'<div class="muted" style="padding:8px 0">'+T('no_req')+'</div>')+'</div><div class="card"><div class="muted small">'+T('req_out')+'</div>'+(out.length?out.map(function(u){return urow(u,ib('fno','x','data-id="'+u.id+'"',T('cancel_req')))}).join(''):'<div class="muted" style="padding:8px 0">'+T('no_req')+'</div>')+'</div>'}
 else{var l=FU.filter(function(u){return!q||u.name.toLowerCase().indexOf(q)>-1||(u.un||'').toLowerCase().indexOf(q.replace(/^@/,''))>-1||u.id.indexOf(q)>-1});
  h+='<div class="card"><div class="fi" style="display:flex;align-items:center;gap:8px;margin-bottom:6px">'+I('search',18)+'<input id="fq" style="flex:1" placeholder="'+T('find_ph')+'" value="'+esc(UI.fq)+'" autocomplete="off"></div><div class="muted small" style="margin:6px 2px">'+T('users_n',FU.length)+'</div><div id="ulist">'+ulist(l)+'</div></div>'}
 return h}
function ulist(l){return l.length?l.map(function(u){var b=u.st==='friend'?ib('fno','x','data-id="'+u.id+'"',T('remove_fr')):u.st==='in'?ib('facc','check','data-id="'+u.id+'"',T('accept'),'on'):u.st==='out'?ib('fno','x','data-id="'+u.id+'"',T('cancel_req')):ib('fask','userp','data-id="'+u.id+'"',T('send_req'));
 return'<div class="setrow">'+av(u.name,1,u.photo)+'<div style="flex:1;min-width:0;margin-left:10px"><div>'+esc(u.name)+(u.st==='friend'?' <span class="fb">'+I('userc',14)+T('st_friend')+'</span>':'')+'</div><div class="muted small">@'+esc(u.un||u.id)+(u.st==='friend'?'':' · '+T('st_'+u.st))+'</div></div>'+b+'</div>'}).join(''):'<div class="muted" style="padding:10px 0">'+T('no_res')+'</div>'}
function prevHtml(){return'<div class="prev"><div class="bar big seg">'+[60,35,10].map(function(w,i){return'<b><i style="width:'+w+'%;background:'+COL[i]+'"></i></b>'}).join('')+'</div><div class="prevrow"><span class="dchip gn">'+dtxt(14)+'</span><span class="dchip yl">'+dtxt(7)+'</span><span class="dchip rd">'+dtxt(2)+'</span><span class="dchip ov">'+dtxt(-1)+'</span><input type="checkbox" checked disabled><span class="sw on" style="pointer-events:none;display:inline-block"></span><span class="btn pri" style="padding:3px 14px;font-size:14px">Aa Абв</span></div></div>'}
function setHtml(){
 function seg(act,cu,o){return'<div class="seg">'+o.map(function(x){return'<button data-act="'+act+'" data-v="'+x[0]+'"'+(cu===x[0]?' class="on"':'')+'>'+x[1]+'</button>'}).join('')+'</div>'}
 function col(l,sub,sw){return'<div class="setcol"><div class="muted small">'+l+(sub?' · <span style="color:var(--tx)">'+sub+'</span>':'')+'</div><div class="swatches">'+sw+'</div></div>'}
 function sw(act,on){return'<button class="sw'+(on?' on':'')+'" data-act="'+act+'"></button>'}
 var d=effDark()?'d':'l',dk=effDark()?1:0;
 var lg=PR.user?'<div class="setrow">'+meAv(1)+'<span style="flex:1;margin-left:10px"><div>'+esc(myName())+'</div><div class="muted small">@'+esc(PR.user.un)+'</div></span>'+ib('sec','users','data-v="me"',T('me'))+ib('logout','out','',T('logout'))+'</div>':'<p class="muted small" style="margin:0 0 10px">'+T('acc_need')+'</p><button class="btn pri" data-act="sec" data-v="me">'+I('out',18)+' '+T('login')+' / '+T('register')+'</button>';
 var hasX=PR.accx&&ACC.indexOf(PR.accx)<0,sa=ACC.map(function(c){return'<button class="swa'+(PR.acc===c?' on':'')+'" style="background:'+c+'" data-act="acc" data-v="'+c+'" title="'+c+'"></button>'}).join('')+'<label class="swa cust'+(ACC.indexOf(PR.acc)<0&&PR.acc!==PR.accx?' on':'')+'" title="'+T('custom')+'"><input type="color" data-act="accc" value="'+PR.acc+'"></label>'+(hasX?'<button class="swa recent'+(PR.acc===PR.accx?' on':'')+'" style="background:'+PR.accx+'" data-act="acc" data-v="'+PR.accx+'" title="'+PR.accx+'"></button>':'<button class="swa recent ph" data-act="accph" title="'+T('custom')+'">?</button>');
 var sp2=['pure'].concat(Object.keys(PAL).filter(function(k){return k!=='pure'})).map(function(k){var c=PAL[k][d];return'<button class="swa'+(PR.pal===k?' on':'')+'" style="background:linear-gradient(135deg,'+c.bg+' 0 34%,'+c.cd+' 34% 67%,'+c.tr+' 67%)" data-act="pal" data-v="'+k+'" title="'+T('pal_'+k)+'"></button>'}).join('');
 var dp=Object.keys(DLP).map(function(k){var c=DLP[k][dk];return'<button class="swa'+(PR.dlp===k?' on':'')+'" style="background:linear-gradient(90deg,'+c[0]+' 25%,'+c[1]+' 25% 50%,'+c[2]+' 50% 75%,'+c[3]+' 75%)" data-act="dlp" data-v="'+k+'" title="'+T('dp_'+k)+'"></button>'}).join('');
 var bp=Object.keys(BCP).map(function(k){var c=BCP[k];return'<button class="swa'+(PR.bc===k?' on':'')+'" style="background:linear-gradient(90deg,'+c[0]+' 25%,'+c[1]+' 25% 50%,'+c[2]+' 50% 75%,'+c[3]+' 75%)" data-act="bc" data-v="'+k+'" title="'+T('bc_'+k)+'"></button>'}).join('');
 var FN={sans:'Sans',narrow:'Narrow',geo:'Manrope',serif:'Serif',book:'Lora',round:'Round',mono:'Mono',bold:'Montserrat',wide:'Unbounded',grot:'Grotesk',slab:'Slab',disp:'Playfair',rub:'Rubik',soft:'Comfortaa',segoe:'Frutiger',verd:'Verdana',arial:'Arial',tnr:'Times',comic:'Comic'};
 var fs='<div class="seg wrap">'+Object.keys(FN).map(function(k){return'<button data-act="font" data-v="'+k+'"'+(PR.font===k?' class="on"':'')+' style="font-family:'+FONTS[k].replace(/"/g,"'")+'">'+FN[k]+' Абв</button>'}).join('')+'</div>';
 return'<h2 class="pt">'+T('settings')+'</h2>'+
 '<div class="card"><h2 style="margin-bottom:10px">'+T('language')+'</h2>'+seg('lang',PR.lang,[['ru','Русский'],['en','English'],['uk','Українська']])+'</div>'+
 '<div class="card"><h2 style="margin-bottom:10px">'+T('look')+'</h2>'+prevHtml()+seg('mode',PR.mode,[['auto',T('auto')],['light',T('light')],['dark',T('dark')]])+col(T('palette'),T('pal_'+PR.pal),sp2)+col(T('accent'),'',sa)+col(T('dlcol'),T('dp_'+PR.dlp),dp)+col(T('bc'),T('bc_'+PR.bc),bp)+'<div class="setcol"><div class="muted small">'+T('font')+'</div>'+fs+'</div>'+(wide()?'<div class="setrow"><span>'+T('pin_side')+'</span>'+sw('pin',PR.pin)+'</div>':'')+'<div class="setcol"><div class="muted small">'+T('zoom')+' · <span data-zl="zoom">'+(PR.zoom||100)+'%</span></div><div class="rw"><input type="range" min="70" max="130" step="5" value="'+(PR.zoom||100)+'" style="--p:'+(((PR.zoom||100)-70)/.6)+'%" data-act="zoom"></div></div>'+(wide()?'<div class="setcol"><div class="muted small">'+T('cwid')+' · <span data-zl="cw">'+(PR.cw||1100)+'px</span></div><div class="rw"><input type="range" min="560" max="1500" step="20" value="'+(PR.cw||1100)+'" style="--p:'+(((PR.cw||1100)-560)/9.4)+'%" data-act="cw"></div></div>':'')+'<div class="setcol"><div class="muted small">'+T('grad')+'</div>'+seg('grad',String(PR.grad||0),[['0',T('g_off')],['1',T('g_soft')],['2',T('g_vivid')],['3',T('g_aur')],['4',T('g_vert')],['5',T('g_diag')]]).replace('class="seg"','class="seg wrap"')+'</div>'+'<div class="setrow"><span>'+T('grain')+'</span>'+sw('grain',PR.grain)+'</div>'+'<div class="setrow'+(PR.gc?' dis':'')+'"><span>'+T('glass')+'</span>'+sw('glass',PR.glass)+'</div>'+'<div class="setrow"><span>'+T('gc')+'</span>'+sw('gcard',PR.gc)+'</div>'+((PR.glass||PR.gc)?'<div class="setcol"><div class="muted small">'+T('gfill')+' · '+(PR.gfill==null?7:PR.gfill)+'%</div><div class="rw"><input type="range" min="0" max="30" step="1" value="'+(PR.gfill==null?7:PR.gfill)+'" style="--p:'+((PR.gfill==null?7:PR.gfill)*3.33)+'%" data-act="gfill"></div></div><div class="setcol"><div class="muted small">'+T('blur')+' · '+PR.blur+'px</div><div class="rw"><input type="range" min="0" max="40" step="1" value="'+PR.blur+'" style="--p:'+(PR.blur*2.5)+'%" data-act="blur"><div class="rt10"></div></div></div>':'')+'</div>'+
 '<div class="card"><h2 style="margin-bottom:10px">'+T('bg')+'</h2><div style="display:flex;gap:8px"><button class="btn sm" data-act="bgpick">'+I('impt',18)+' '+T('bg_pick')+'</button>'+(BGI?ib('bgx','trash','',T('delete')):'')+'</div>'+(BGI?'<div class="setcol" style="margin-top:10px"><div class="muted small">'+T('bg_dim')+'</div><div class="rw"><input type="range" min="0" max="80" step="1" value="'+(PR.bgdim||0)+'" style="--p:'+((PR.bgdim||0)*1.25)+'%" data-act="bgdim"><div class="rt10"></div></div></div>':'')+'</div>'+
 '<div class="card"><h2 style="margin-bottom:6px">'+T('history')+'</h2><button class="btn sm" data-act="hist">'+I('hist',18)+' '+T('history')+'</button></div>'+
 tplCard()+
 '<div class="card"><h2 style="margin-bottom:6px">'+T('backup')+'</h2><p class="muted small" style="margin:0 0 10px">'+T('backup_h')+'</p><div style="display:flex;gap:8px"><button class="btn sm" data-act="exp">'+I('dl',18)+' '+T('export')+'</button><button class="btn sm" data-act="imp">'+I('impt',18)+' '+T('import')+'</button></div></div>'+
 '<div class="card"><h2 style="margin-bottom:10px">'+T('account')+'</h2><button class="btn sm" style="margin-bottom:12px" data-act="sec" data-v="me">'+meAv(1)+' '+esc(myName())+'</button>'+lg+'</div>'+
 '<div class="card"><h2 style="margin-bottom:10px">'+T('support')+'</h2><a class="tgb" href="https://t.me/boddm" target="_blank" rel="noopener">'+I('tg',20)+' '+T('support_t')+'</a><div style="margin-top:10px"><button class="btn sm" data-act="tut">'+T('tut_open')+'</button></div></div>'}
function searchHtml(){
 var q=UI.q.trim().toLowerCase(),r=[],has=function(s){return s&&String(s).toLowerCase().indexOf(q)>-1};
 S.projects.forEach(function(p){var pn=esc(p.name)+(p.arch?' ('+T('archive')+')':''),nt=((p.nts||[]).map(function(n){return n.h||''}).join(' ')+(p.nh||'')).replace(/<[^>]*>/g,' ');
  if(has(p.name)||has(p.desc))r.push([pn,esc(p.desc||''),p.id,'']);
  if(has(nt))r.push([pn+' › '+T('notes'),esc(nt.trim().slice(0,90)),p.id,'']);
  p.stages.forEach(function(s){if(has(s.name)||has(s.note))r.push([pn+' › '+esc(s.name),esc(s.note||''),p.id,s.id]);
   s.tasks.forEach(function(t){if(has(t.name)||has(t.note))r.push([pn+' › '+esc(s.name)+' › '+esc(t.name),esc(t.note||''),p.id,s.id])})})});
 return'<h2 class="pt">'+T('search')+'</h2>'+(r.length?r.slice(0,40).map(function(x){return'<button class="ovc" style="padding:12px 16px" data-act="sgo" data-p="'+x[2]+'" data-s="'+x[3]+'"><div>'+x[0]+'</div>'+(x[1]?'<div class="muted small">'+x[1]+'</div>':'')+'</button>'}).join(''):'<div class="empty">'+T('no_res')+'</div>')}
function histHtml(){
 var h='<h2>'+T('history')+'</h2>';
 h+=US.length?US.map(function(x,i){return[x,i]}).reverse().map(function(z){var x=z[0];return '<div class="setrow"><span style="min-width:0">'+esc(T.apply(null,[x.k].concat(x.a||[])))+'<br><small class="muted">'+ft(x.t)+'</small></span>'+ib('hrest','undo','data-i="'+z[1]+'"',T('restore'))+'</div>'}).join(''):'<div class="muted">'+T('h_empty')+'</div>';
 return h}
function shareHtml(p){
 var h='<h2>'+T('share')+'</h2><div class="seg" style="margin-bottom:12px"><button data-act="shtab" data-v="f"'+(SHR.tab==='f'?' class="on"':'')+'>'+T('share_f')+'</button><button data-act="shtab" data-v="i"'+(SHR.tab==='i'?' class="on"':'')+'>'+T('share_img')+'</button></div>';
 if(SHR.tab==='f'){var fr=FU.filter(function(u){return u.st==='friend'});h+='<p class="muted small">'+T('share_h')+'</p>'+(fr.length?fr.map(function(u){return '<div class="setrow">'+av(u.name,1,u.photo)+'<span style="flex:1;margin-left:10px">'+esc(u.name)+'</span><input type="checkbox" data-act="shchk" data-p="'+p.id+'" data-id="'+u.id+'"'+((p.sh||[]).indexOf(u.id)>-1?' checked':'')+'></div>'}).join(''):'<div class="muted">'+T('no_fr')+'</div>')}
 else{h+='<div style="display:flex;gap:8px;align-items:center"><span class="seg auto"><button data-act="shview" data-v="bar" title="'+T('view_bar')+'"'+(SHR.view==='bar'?' class="on"':'')+'>'+I('bar',18)+'</button><button data-act="shview" data-v="pie" title="'+T('view_pie')+'"'+(SHR.view==='pie'?' class="on"':'')+'>'+I('pie',18)+'</button></span><span class="sp"></span><span class="muted small">'+T('by_st')+'</span><button class="sw'+(SHR.sg!==false?' on':'')+'" data-act="shsg"></button><span class="muted small">'+T('with_st')+'</span><button class="sw'+(SHR.st?' on':'')+'" data-act="shst"></button></div>'+shOpts(SHR.bg,SHR.gl,'shbg','shgl')+'<img id="shimg" alt=""><div class="row"><button class="btn" data-act="shdl">'+I('dl',18)+' '+T('dl_img')+'</button><button class="btn pri" data-act="shsend">'+I('share',18)+' '+T('send_img')+'</button></div>'}
 return h}
function rr(x,X,Y,W,H,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+W,Y,X+W,Y+H,r);x.arcTo(X+W,Y+H,X,Y+H,r);x.arcTo(X,Y+H,X,Y,r);x.arcTo(X,Y,X+W,Y,r);x.closePath()}
function shareCanvas(p,o){
 var W=1080,n=p.stages.length,sn=(o.sg!==false&&n)?n:0,pie=o.view==='pie',rows=o.st?n:0,H=370+(p.desc?60:0)+(pie?360:90)+rows*96+130,c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d'),C=(PAL[PR.pal]||PAL.pastel)[effDark()?'d':'l'],ff=FONTS[PR.font]||FONTS.narrow,ac=PR.acc==='#4d4d52'?C.tx:PR.acc,y=150,pc=ppct(p);
 shareBack(x,W,H,C,ac,o);
 x.textAlign='center';x.fillStyle=C.tx;x.font='600 68px '+ff;x.fillText(p.name,W/2,150,W-200);
 if(p.desc){x.fillStyle=C.mu;x.font='400 34px '+ff;y+=60;x.fillText(p.desc,W/2,y,W-200)}
 y+=140;x.fillStyle=C.tx;x.font='600 96px '+ff;x.fillText(pc+'%',W/2,y);x.fillStyle=C.mu;x.font='400 30px '+ff;x.fillText(T('ov_prog'),W/2,y+44);y+=84;
 if(pie){var cx=W/2,cy=y+160,R=150,a0=-Math.PI/2;x.fillStyle=C.tr;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();if(sn){var sl=Math.PI*2/sn;p.stages.forEach(function(s,i){var m=s.tasks.length,u=m?s.tasks:[s],q=sl/u.length;u.forEach(function(t,k){var w=q*(m?tp(t):spct(s))/100,st=-Math.PI/2+i*sl+k*q;if(w<=0)return;x.fillStyle=COL[i%8];x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,st,st+w);x.closePath();x.fill()})});x.strokeStyle=C.cd;x.lineWidth=2;for(var i2=0;i2<sn;i2++){var an=-Math.PI/2+i2*sl;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+R*Math.cos(an),cy+R*Math.sin(an));x.stroke()}x.lineWidth=1;p.stages.forEach(function(s,i){var m=s.tasks.length;for(var k=1;k<m;k++){var an=-Math.PI/2+i*sl+k*sl/m;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+R*Math.cos(an),cy+R*Math.sin(an));x.stroke()}})}else{var w0=Math.PI*2*pc/100;if(w0>0){x.fillStyle=ac;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,a0,a0+w0);x.closePath();x.fill()}}y=cy+R+50}
 else{var bx=120,bw=W-240,xx=bx;x.fillStyle=C.tr;rr(x,bx,y,bw,40,20);x.fill();x.save();rr(x,bx,y,bw,40,20);x.clip();if(sn){p.stages.forEach(function(s,i){var m=s.tasks.length,u=m?s.tasks:[s],cw=bw/n/u.length;u.forEach(function(t,k){var w=cw*(m?tp(t):spct(s))/100,x0=bx+i*(bw/n)+k*cw;x.fillStyle=COL[i%8];x.fillRect(x0,y,w,40)});for(var k=1;k<m;k++){x.fillStyle=C.cd;x.fillRect(bx+i*(bw/n)+k*cw-1,y,2,40)}if(i){x.fillStyle=C.cd;x.fillRect(bx+i*(bw/n)-3,y,6,40)}})}if(!sn){x.fillStyle=ac;x.fillRect(bx,y,bw*pc/100,40)}x.restore();y+=90}
 if(o.st)p.stages.forEach(function(s,i){x.textAlign='left';x.fillStyle=COL[i%8];x.beginPath();x.arc(130,y+14,12,0,7);x.fill();x.fillStyle=C.tx;x.font='500 36px '+ff;x.fillText(s.name,160,y+26,600);x.textAlign='right';x.fillStyle=C.mu;x.fillText(spct(s)+'%',W-120,y+26);y+=96});
 x.textAlign='center';x.fillStyle=C.mu;x.font='400 28px '+ff;x.fillText(T('name'),W/2,H-80);return c}
function drawShare(){var p=S.projects.find(function(x){return x.id===SHR.pid}),im=$('shimg');if(!p||!im)return;try{SHR.url=shareCanvas(p,SHR).toDataURL('image/png');im.src=SHR.url}catch(e){}}
function zmode(x){var o=srcOf(x);return o?(o.t?o.t.m:(o.s.tasks.length?'agg':o.s.m)):(x.tasks.length?'agg':(x.m||'check'))}
function zenHtml(id){
 var close='<div class="zt"><h1>'+(id==='today'?esc(T('today')):esc((S.projects.find(function(p){return p.id===id})||{}).name||''))+'</h1>'+ib('zenx','x','',T('close'))+'</div>';
 if(id==='today'){var dk=dayKey(),it=S.today.filter(function(x){return x.day===dk}),h=close+'<div class="zc">';
  GR.forEach(function(g){var l=it.filter(function(x){return(x.grp||'')===g[0]});if(!l.length)return;h+='<div class="zg">'+(g[0]?'<div class="grp">'+I(g[1],16)+' '+T(g[2])+'</div>':'')+l.map(function(x){var dn=tdn(x);return'<div class="zi'+(dn?' done':'')+'" style="flex-wrap:wrap">'+(zmode(x)==='check'?'<input type="checkbox" style="width:30px;height:30px" data-act="tidone" data-id="'+x.id+'"'+(dn?' checked':'')+'>':'')+'<span class="tn">'+esc(x.name)+'</span>'+(zmode(x)==='slider'?'<span class="pct" data-pc="'+x.id+'">'+tpr(x)+'%</span><div style="flex-basis:100%">'+rngT(x.id,tpr(x))+'</div>':'')+'</div>'}).join('')+'</div>'});
  return h+'</div>'}
 var p=(UI.zenF&&FDm[UI.zenF]?FDm[UI.zenF].projects:S.projects).find(function(x){return x.id===id});if(!p)return close;
 return close+'<div style="max-width:900px;margin:0 auto"><div class="bigpct" style="font-size:72px;text-align:center">'+ppct(p)+'%</div>'+(UI.zenF?'':zenCtl(p))+(p.view==='pie'?pieEl(p,'',1):barP(p))+'<div class="zc" style="margin-top:28px">'+p.stages.map(function(s,si){var nt=s.tasks.length,a=ids(p.id,s.id);return'<div class="zg" style="--sc:'+COL[si%8]+'"><div class="rt" style="font-size:24px">'+(!nt&&s.m==='check'?'<input type="checkbox" style="width:28px;height:28px;margin-right:10px" data-act="sdone" '+a+(s.d?' checked':'')+'>':'')+'<span style="flex:1">'+esc(s.name)+'</span><span class="pct" data-pc="'+s.id+'">'+spct(s)+'%</span></div>'+((!nt&&s.m==='slider')?rng('sv',s.v,p.id,s.id):bar(s.id,spct(s)))+s.tasks.map(function(t){var b=ids(p.id,s.id,t.id);return'<div class="zi'+(tdone(t)?' done':'')+'" style="font-size:20px;padding:6px 0;flex-wrap:wrap">'+(t.m==='check'?'<input type="checkbox" style="width:26px;height:26px" data-act="tdone" '+b+(t.d?' checked':'')+'>':'')+'<span class="tn" style="font-size:20px;flex:1">'+esc(t.name)+'</span>'+(t.m==='slider'?'<span class="pct" data-pc="'+t.id+'">'+(t.v||0)+'%</span><div style="flex-basis:100%">'+rng('tv',t.v,p.id,s.id,t.id)+'</div>':'')+'</div>'}).join('')+'</div>'}).join('')+'</div></div>'}
var TUT=[['sun','t1t','t1d'],['list','t2t','t2d'],['sun','t3t','t3d'],['cal','t4t','t4d'],['users','t5t','t5d']];
function hintHtml(k){if(PR.seen[k])return'';var t=T('hn_'+k).replace(/\[(\w+)\]/g,function(m,n){return'<span class="hi">'+I(n,16)+'</span>'});return'<div class="hint"><div class="hb">'+I('info',20)+'</div><p>'+t+'</p>'+ib('hintx','check','data-k="'+k+'"',T('ok'))+'</div>'}
function introHtml(){return'<div class="tut"><div class="big">'+I('pie')+'</div><h2 style="margin:0 0 12px">'+T('name')+'</h2><div class="seg" style="margin-bottom:14px">'+[['ru','Русский'],['en','English'],['uk','Українська']].map(function(x){return'<button data-act="lang" data-v="'+x[0]+'"'+(PR.lang===x[0]?' class="on"':'')+'>'+x[1]+'</button>'}).join('')+'</div><p class="muted" style="margin:0">'+T('hn_intro')+'</p><div class="row" style="justify-content:center"><button class="btn pri" data-act="introx">'+T('tut_go')+'</button></div></div>'}
function dpHtml(){var d=UI.dp,y=d.y,m=d.m,off=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate(),t=ds(new Date()),i,h='<div class="calhead" style="margin-right:44px"><h2 style="font-size:22px;text-transform:capitalize">'+new Date(y,m,1).toLocaleDateString(PR.lang,{month:'long'})+' '+y+'</h2><span style="display:flex">'+ib('dpp','back','',T('back'))+ib('dpn','cr','','')+'</span></div><div class="mg">';
 for(i=0;i<7;i++)h+='<span class="wd">'+new Date(2024,0,1+i).toLocaleDateString(PR.lang,{weekday:'short'})+'</span>';
 for(i=0;i<off;i++)h+='<span></span>';
 for(var k=1;k<=n;k++){var s=y+'-'+p2(m+1)+'-'+p2(k);h+='<button class="dc'+(s===t?' td':'')+(s===d.val?' sel':'')+'" data-act="dpday" data-d="'+s+'"><span>'+k+'</span></button>'}
 return h+'</div><div class="row" style="justify-content:space-between">'+ib('dpt','today','',T('dl_today'))+(d.val?ib('dpc','trash','',T('dl_clear')):'<span></span>')+'</div>'}
function renderSide(){var sh=sideHtml();if(window.QR&&$('side')._h===sh)return;$('side')._h=sh;$('side').innerHTML=sh;var u=$('sundo');if(u)u.disabled=!US.length;var r=document.querySelector('#side [data-act=redo]');if(r)r.disabled=!RS.length}
function renderApp(){
 var h,hk,p=cur&&S.projects.find(function(x){return x.id===cur&&!x.arch}),ae=document.activeElement,keep=ae&&ae.classList&&ae.classList.contains('ain')?ae.dataset.act:null,y=typeof scrollY==='number'?scrollY:0;
 if(UI.q.trim()){h=searchHtml();hk=''}
 else if(sec==='friends'){h=friendsHtml();hk=(FV||UI.chl)?'':'friends'}else if(sec==='me'){h=meHtml();hk='me'}else if(sec==='ideas'&&typeof ideasHtml==='function'){h=ideasHtml();hk='ideas'}else if(sec==='cal'){h=calHtml();hk='cal'}else if(sec==='set'){h=setHtml();hk='set'}else if(sec==='arch'){h=archHtml();hk=''}else if(sec==='today'){h=todayHtml();hk='today'}else{h=p?projectView(p):overview();hk='proj'}
 var nh=(typeof remBanner==='function'&&!cur&&sec==='proj'?remBanner():'')+(hk?hintHtml(hk):'')+h;if(window.QR&&app._h===nh)return;app._h=nh;app.innerHTML=nh;app.classList.toggle('col',sec==='today'&&!wide()&&!UI.q.trim());fitTA();
 if(keep){var n=document.querySelector('.ain[data-act="'+keep+'"]');if(n){n.focus();try{var l=n.value.length;n.setSelectionRange(l,l)}catch(e){}}}
 scrollTo(0,y)}
function render(){
 applyTheme();
 if(cur&&!S.projects.some(function(p){return p.id===cur&&!p.arch}))cur=null;
 $('sbt').innerHTML=I('side');$('mact').innerHTML=mact();$('mq').innerHTML=I('search');$('mqx').innerHTML=I('x');$('qi2').innerHTML=I('search',18);$('q2').placeholder=T('search_ph');
 $('nav').innerHTML=NAVM.map(function(x){var on=sec===x[0]||(x[0]==='set'&&sec==='me')||(x[0]==='proj'&&sec==='ideas');var dt=0;if(x[0]==='set'){try{dt=nfUnread()+chUn()}catch(e){}}return'<button class="'+(on?'on':'')+'" data-act="sec" data-v="'+x[0]+'" title="'+T(x[2])+'">'+I(x[1],23)+(dt?'<i class="ndot"></i>':'')+'</button>'}).join('');
 renderSide();renderApp();
 document.querySelectorAll('[data-act=undo]').forEach(function(b){if(b.id!=='sundo')b.disabled=!US.length});document.querySelectorAll('[data-act=redo]').forEach(function(b){b.disabled=!RS.length})}
function fitTA(){document.querySelectorAll('textarea').forEach(function(t){if(t.id==='idnote'||t.id==='fsnt'){t.style.height='';return}t.style.height='auto';t.style.height=Math.min(t.scrollHeight,t.classList.contains('ain')?180:99999)+'px'})}
function anim(){app.classList.remove('anim');void app.offsetWidth;app.classList.add('anim');clearTimeout(anim._t);anim._t=setTimeout(function(){app.classList.remove('anim')},450)}
function focusAdd(){var l=document.querySelectorAll('.ain');for(var i=0;i<l.length;i++){if(l[i].offsetParent){l[i].focus();return}}}
function setB(id,v){document.querySelectorAll('[data-b="'+id+'"]').forEach(function(b){b.style.width=v+'%'});document.querySelectorAll('[data-g="'+id+'"]').forEach(function(e){e.style.setProperty('--k',v/100)});document.querySelectorAll('[data-pc="'+id+'"]').forEach(function(t){t.textContent=Math.round(v)+'%'})}
function bars(){S.projects.forEach(function(p){setB(p.id,ppct(p));document.querySelectorAll('[data-pie="'+p.id+'"]').forEach(function(e){var sv=e.querySelector('svg');if(sv)sv.outerHTML=svgPie(p)});p.stages.forEach(function(s){setB(s.id,spct(s));setB(s.id+'g',spct(s));setB(s.id+'c',spct(s)/p.stages.length);var sl=document.querySelector('[data-b="'+s.id+'g"]');if(sl&&sl.parentNode)sl.parentNode.title=s.name+' · '+spct(s)+'%';var mm=s.tasks.length;s.tasks.forEach(function(t){setB(t.id,t.v||0);setB(t.id+'g',tp(t));setB(t.id+'c',tp(t)/(p.stages.length*mm))})})})}

function zenCtl(p){var n=p.stages.length,A=ids(p.id),pie=p.view==='pie';return'<div style="display:flex;justify-content:center;margin:0 0 14px"><span class="pill">'+ib('pview',pie?'bar':'pie',A,T(pie?'view_bar':'view_pie'))+(n>1&&!pie?'<span class="sep"></span>'+ib('pseg','seg',A,T('by_stages'),p.seg?'on':'')+(p.seg?'':ib('pcol','col',A,T('by_colors'),p.col?'on':'')):'')+'</span></div>'}
