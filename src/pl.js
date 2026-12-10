/* planned window: future-dated tasks + undated "later" */
(function(){var A={ru:{pl_nod:'Без даты',pl_empty:'Пока ничего не запланировано'},en:{pl_nod:'No date',pl_empty:'Nothing planned yet'},uk:{pl_nod:'Без дати',pl_empty:'Поки нічого не заплановано'}};for(var l in A)Object.assign(D[l],A[l])})();
function plFut(){var dk=dayKey();return S.today.filter(function(x){return x.day&&x.day>dk&&x.day!==tmKey()&&!tdn(x)}).sort(function(a,b){return a.day<b.day?-1:a.day>b.day?1:(a.at||'')<(b.at||'')?-1:1})}
function plCount(){return plFut().length+(S.later||[]).length}
function planGrp(){return plCount()?'<div class="grp"><button style="padding:0;color:inherit;display:inline-flex;align-items:center;gap:8px" data-act="planopen">'+I('cal',16)+' '+T('vc_plan')+' · '+plCount()+'</button></div>':''}
function plDn(u){return!!u.d||(u.m==='slider'&&(u.v||0)>=100)}
function plRow(x){
 var A='data-id="'+x.id+'"',so=srcOf(x),pr='',dl=x.dl||'',subs=x.tasks||[];
 if(so){pr=so.p.name+(so.s&&so.s.name&&so.s.name!==so.p.name?' · '+so.s.name:'');dl=dl||(so.t&&so.t.dl)||so.s.dl||so.p.dl||'';subs=so.t?(so.t.tasks||[]):(so.s.tasks||[])}
 var pend=subs.filter(function(u){return!plDn(u)}),meta=[];
 if(pr)meta.push('<span>'+esc(pr)+'</span>');
 if(x.at)meta.push('<span class="tmc">'+I('clock',13)+' '+x.at+'</span>');
 if(dl)meta.push('<span class="tmc">'+I('cal',13)+' '+fmtD(dl)+'</span>');
 var sl=subs.length?'<div class="plm"><span>'+(subs.length-pend.length)+'/'+subs.length+(pend.length?' · '+pend.slice(0,3).map(function(u){return esc(u.name)}).join(', ')+(pend.length>3?' +'+(pend.length-3):''):'')+'</span></div>':'';
 return'<div class="plr"><div class="plh"><div class="tn">'+esc(x.name)+'</div>'+ib('plgo','today',A,T('to_today'))+ib('pldel','trash',A,T('delete'))+'</div>'+(meta.length?'<div class="plm">'+meta.join('')+'</div>':'')+sl+'</div>'}
function plBody(){var f=plFut(),h='',ld='';
 f.forEach(function(x){if(x.day!==ld){ld=x.day;h+='<div class="grp" style="margin:10px 0 2px;text-transform:capitalize">'+new Date(x.day+'T00:00:00').toLocaleDateString(PR.lang,{weekday:'short',day:'numeric',month:'long'})+'</div>'}h+=plRow(x)});
 if((S.later||[]).length){h+='<div class="grp" style="margin:10px 0 2px">'+T('pl_nod')+'</div>'+S.later.map(plRow).join('')}
 return'<h2>'+T('vc_plan')+'</h2><div class="upcl" style="margin-top:8px">'+(h||'<div class="muted">'+T('pl_empty')+'</div>')+'</div>'}
var _xpl=xAct;xAct=function(a,D2,b){
 if(a==='planopen'){modal(plBody());return 1}
 if(a==='plgo'||a==='pldel'){var id=D2.id,lt=(S.later||[]).find(function(x){return x.id===id}),it=lt||S.today.find(function(x){return x.id===id});if(it){mut(function(){if(a==='pldel'){if(lt)S.later=S.later.filter(function(x){return x!==it});else S.today=S.today.filter(function(x){return x!==it})}else if(lt){S.later=S.later.filter(function(x){return x!==it});it.day=dayKey();delete it.pl;S.today.push(it)}else{it.day=dayKey();delete it.pl}},a==='pldel'?'h_del':'h_td',[it.name])}
  if(!plCount())closeM();else modalUpd(plBody());return 1}
 return _xpl.apply(this,arguments)};
