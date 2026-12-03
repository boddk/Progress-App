/* веса задач: размер 1/2/3, взвешенный процент, оценка нейросетью */
(function(){var A={ru:{wt_1:'Маленькая задача',wt_2:'Обычная задача',wt_3:'Большая задача',wt_ai:'Нейросеть оценит размер задач',wt_big:'Больших: {0}',wt_t:'Размеры задач',wt_wait:'Оцениваю…',wt_err:'Не получилось оценить',wt_none:'Пока нет задач',wt_ok:'Размеры расставлены'},en:{wt_1:'Small task',wt_2:'Regular task',wt_3:'Big task',wt_ai:'AI estimates task sizes',wt_big:'Big: {0}',wt_t:'Task sizes',wt_wait:'Estimating…',wt_err:'Could not estimate',wt_none:'No tasks yet',wt_ok:'Sizes set'},uk:{wt_1:'Мале завдання',wt_2:'Звичайне завдання',wt_3:'Велике завдання',wt_ai:'Нейромережа оцінить розмір завдань',wt_big:'Великих: {0}',wt_t:'Розміри завдань',wt_wait:'Оцінюю…',wt_err:'Не вдалося оцінити',wt_none:'Поки немає завдань',wt_ok:'Розміри розставлено'}};for(var l in A)Object.assign(D[l],A[l])})();
P.wt1='<rect x="4" y="14" width="4" height="6" rx="1.3" fill="currentColor" stroke="none"/><rect x="10" y="9" width="4" height="11" rx="1.3" fill="currentColor" fill-opacity=".25" stroke="none"/><rect x="16" y="3" width="4" height="17" rx="1.3" fill="currentColor" fill-opacity=".25" stroke="none"/>';P.wt2='<rect x="4" y="14" width="4" height="6" rx="1.3" fill="currentColor" stroke="none"/><rect x="10" y="9" width="4" height="11" rx="1.3" fill="currentColor" stroke="none"/><rect x="16" y="3" width="4" height="17" rx="1.3" fill="currentColor" fill-opacity=".25" stroke="none"/>';P.wt3='<rect x="4" y="14" width="4" height="6" rx="1.3" fill="currentColor" stroke="none"/><rect x="10" y="9" width="4" height="11" rx="1.3" fill="currentColor" stroke="none"/><rect x="16" y="3" width="4" height="17" rx="1.3" fill="currentColor" stroke="none"/>';
P.spk='<path d="M11 3l1.9 5.6L18.5 10.5l-5.6 1.9L11 18l-1.9-5.6L3.5 10.5l5.6-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>';
function wtMark(o){var n=o.w||2;return'<span class="wtm" title="'+esc(T('wt_'+n))+'">'+I('wt'+n,18)+'</span>'}
function wtRow(o,a,st){return'<div class="ea">'+[1,2,3].map(function(n){return ib(st?'sw':'tw','wt'+n,a+' data-v="'+n+'"',T('wt_'+n),(o.w||2)===n?'on':'')}).join('')+'</div>'}
async function wtProj(p){
 if(!p||!p.stages.length){toast(T('wt_none'));return}
 if(!sb||!ME){toast(T('wt_err'));return}
 var st=p.stages.map(function(s){return{id:s.id,name:s.name,sub:s.tasks.map(function(t){return t.name})}}),tk=[];
 p.stages.forEach(function(s){s.tasks.forEach(function(t){tk.push({id:t.id,name:s.name+': '+t.name,sub:[]})})});
 toast(T('wt_wait'));
 try{var rs=await Promise.all([sb.functions.invoke('weigh-ai',{body:{items:st}}),tk.length?sb.functions.invoke('weigh-ai',{body:{items:tk}}):Promise.resolve({data:{items:[]}})]),
  a=rs[0]&&rs[0].data,b=rs[1]&&rs[1].data;
  if(!a||!a.items||!a.items.length){toast(T('wt_err'));return}
  mut(function(){var m={};(a.items||[]).concat((b&&b.items)||[]).forEach(function(o){m[o.id]=o.w});p.stages.forEach(function(s){if(m[s.id])s.w=m[s.id];s.tasks.forEach(function(t){if(m[t.id])t.w=m[t.id]})})},'h_edit',[T('wt_t')]);
  toast(T('wt_ok'))}catch(e){toast(T('wt_err'))}}
function wtBig(l){var k=l.filter(function(x){return x.w===3&&!tdn(x)}).length;return k?' · '+T('wt_big',k):''}
async function wtAi(ids,quiet){
 var dk=dayKey(),l=S.today.filter(function(x){return x.day===dk&&(!ids||ids.indexOf(x.id)>-1)});
 if(!l.length){if(!quiet)toast(T('wt_none'));return}
 if(!sb||!ME){if(!quiet)toast(T('wt_err'));return}
 var body=l.map(function(x){var o=srcOf(x),subs=o?(o.t?(o.t.tasks||[]):(o.s.tasks||[])):(x.tasks||[]);return{id:x.id,name:x.name,sub:subs.map(function(u){return u.name})}});
 if(!quiet)toast(T('wt_wait'));
 try{var r=await sb.functions.invoke('weigh-ai',{body:{items:body}}),d=r&&r.data;
  if(!d||!d.items||!d.items.length){if(!quiet)toast(T('wt_err'));return}
  mut(function(){d.items.forEach(function(o){var it=S.today.find(function(x){return x.id===o.id});if(it&&o.w>=1&&o.w<=3)it.w=o.w})},'h_edit',[T('wt_t')]);
  if(!quiet)toast(T('wt_ok'))}catch(e){if(!quiet)toast(T('wt_err'))}}
var _xwt=xAct;xAct=function(a,D2,b){
 if(a==='tdw'){var it=S.today.find(function(x){return x.id===D2.id}),v=+D2.v;if(it&&v>=1&&v<=3)mut(function(){it.w=v},'h_edit',[T('wt_t')]);return 1}
 if(a==='tdwai'){wtAi();return 1}
 if(a==='tdall'){UI.tdall=!UI.tdall;render();return 1}
 if(a==='sw'||a==='tw'){var f=find(b),o=a==='tw'?f.t:f.s,v=+(b.dataset?b.dataset.v:D2.v);if(o&&v>=1&&v<=3)mut(function(){o.w=v},'h_edit',[T('wt_t')]);return 1}
 if(a==='pwai'){wtProj(find(b).p);return 1}
 return _xwt.apply(this,arguments)};

function wmk(x,C,cx,cy,w){x.save();x.fillStyle=C.mu;[[0,8],[10,15],[20,22]].forEach(function(p,i){x.globalAlpha=i<w?1:.28;var h=p[1],X=cx-15+p[0];x.beginPath();if(x.roundRect)x.roundRect(X,cy+11-h,7,h,2);else x.rect(X,cy+11-h,7,h);x.fill()});x.restore()}
