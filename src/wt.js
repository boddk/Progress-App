/* веса задач: размер 1/2/3, взвешенный процент, оценка нейросетью */
(function(){var A={ru:{wt_1:'Маленькая задача',wt_2:'Обычная задача',wt_3:'Большая задача',wt_ai:'Нейросеть оценит размер задач',wt_big:'Больших: {0}',wt_t:'Размеры задач',wt_wait:'Оцениваю…',wt_err:'Не получилось оценить',wt_none:'Пока нет задач',wt_ok:'Размеры расставлены'},en:{wt_1:'Small task',wt_2:'Regular task',wt_3:'Big task',wt_ai:'AI estimates task sizes',wt_big:'Big: {0}',wt_t:'Task sizes',wt_wait:'Estimating…',wt_err:'Could not estimate',wt_none:'No tasks yet',wt_ok:'Sizes set'},uk:{wt_1:'Мале завдання',wt_2:'Звичайне завдання',wt_3:'Велике завдання',wt_ai:'Нейромережа оцінить розмір завдань',wt_big:'Великих: {0}',wt_t:'Розміри завдань',wt_wait:'Оцінюю…',wt_err:'Не вдалося оцінити',wt_none:'Поки немає завдань',wt_ok:'Розміри розставлено'}};for(var l in A)Object.assign(D[l],A[l])})();
P.wt1='<rect x="4" y="6" width="4" height="14" rx="1.3" fill="currentColor" stroke="none"/><rect x="10" y="6" width="4" height="14" rx="1.3" fill="currentColor" fill-opacity=".25" stroke="none"/><rect x="16" y="6" width="4" height="14" rx="1.3" fill="currentColor" fill-opacity=".25" stroke="none"/>';P.wt2='<rect x="4" y="6" width="4" height="14" rx="1.3" fill="currentColor" stroke="none"/><rect x="10" y="6" width="4" height="14" rx="1.3" fill="currentColor" stroke="none"/><rect x="16" y="6" width="4" height="14" rx="1.3" fill="currentColor" fill-opacity=".25" stroke="none"/>';P.wt3='<rect x="4" y="6" width="4" height="14" rx="1.3" fill="currentColor" stroke="none"/><rect x="10" y="6" width="4" height="14" rx="1.3" fill="currentColor" stroke="none"/><rect x="16" y="6" width="4" height="14" rx="1.3" fill="currentColor" stroke="none"/>';
P.spk='<path d="M9 9.2V7.6a3 3 0 0 1 6 0v1.6"/><path d="M12 9.2c-4.3 0-7.2 2.9-7.2 6.3 0 2.7 1.7 4.7 3.7 4.7h7c2 0 3.7-2 3.7-4.7 0-3.4-2.9-6.3-7.2-6.3z"/><path d="M9.6 15h4.8"/>';
P.rpl='<path d="M9.5 5L4 10.5 9.5 16"/><path d="M4 10.5h9a7 7 0 0 1 7 7V19"/>';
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

function wmk(x,C,cx,cy,w){x.save();x.fillStyle=C.mu;[0,10,20].forEach(function(p,i){x.globalAlpha=i<w?1:.28;var X=cx-15+p;x.beginPath();if(x.roundRect)x.roundRect(X,cy-10,7,20,2);else x.rect(X,cy-10,7,20);x.fill()});x.restore()}

P.wand='<path d="M4.5 19.5L14 10"/><path d="M13 7.5l3.5 3.5"/><path d="M17.5 3v3M16 4.5h3"/><path d="M20 10.5v2.4M18.8 11.7h2.4"/><path d="M8.5 3.5v2.4M7.3 4.7h2.4"/>';
