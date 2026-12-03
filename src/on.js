/* в сети, «позвать», возврат из идей */
(function(){var A={ru:{on_y:'в сети',on_n:'не в сети',call_t:'Позвать',call_b:'зовёт тебя в приложение',call_w:'Позвать можно через',call_ok:'Позвал'},en:{on_y:'online',on_n:'offline',call_t:'Call',call_b:'is calling you to the app',call_w:'You can call again in',call_ok:'Called'},uk:{on_y:'в мережі',on_n:'не в мережі',call_t:'Покликати',call_b:'кличе тебе в застосунок',call_w:'Покликати можна через',call_ok:'Покликав'}};for(var l in A)Object.assign(D[l],A[l])})();
var PRS={};
function isOn(id){var t=PRS[id];return!!t&&Date.now()-t<100000}
function onl(id){return'<i class="onl'+(isOn(id)?' on':'')+'" data-onl="'+id+'"></i>'}
function onlT(id){return'<span data-onlt="'+id+'">'+T(isOn(id)?'on_y':'on_n')+'</span>'}
function presPoll(){try{if(!sb||!ME||document.hidden)return;var ids=(FU||[]).map(function(u){return u.id});if(!ids.length)return;sb.from('presence').select('user_id,seen_at').in('user_id',ids).then(function(r){if(r.error||!r.data)return;PRS={};r.data.forEach(function(x){PRS[x.user_id]=Date.parse(x.seen_at)||0});presUpd()},function(){})}catch(e){}}
function presUpd(){document.querySelectorAll('[data-onl]').forEach(function(e){e.classList.toggle('on',isOn(e.dataset.onl))});document.querySelectorAll('[data-onlt]').forEach(function(e){e.textContent=T(isOn(e.dataset.onlt)?'on_y':'on_n')})}
setInterval(presPoll,20000);setTimeout(presPoll,4000);document.addEventListener('visibilitychange',function(){if(!document.hidden)presPoll()});
/* позвать с паузой 10 минут */
function callLeft(id){var t=0;try{t=+localStorage.getItem('call_'+id)||0}catch(e){}return Math.max(0,t+600000-Date.now())}
function callBtn(id){return ib('fcall','bell','data-id="'+id+'"',T('call_t'))}
var _onFpH=fpHtml;fpHtml=function(id){var h=_onFpH.apply(this,arguments);if(!h)return h;var i=h.indexOf('</h2>'),j=i<0?-1:h.indexOf('</div></div>',i);return j<0?h:h.slice(0,j+12)+callBtn(id)+h.slice(j+12)};
var _xon=xAct;xAct=function(a,D2,b){
 if(a==='fcall'){var id=D2.id,w=callLeft(id);if(w>0){toast(T('call_w')+' '+Math.ceil(w/60000)+' '+T('fc_mn'));return 1}if(!sb||!ME)return 1;try{localStorage.setItem('call_'+id,String(Date.now()))}catch(e){}sb.from('pushq').insert({to_user:id,from_user:ME,kind:'nudge',k:'call|'+ME+'|'+Date.now(),title:myName(),body:T('call_b'),fire_at:new Date().toISOString()}).then(function(){},function(){});toast(T('call_ok'));return 1}
 if(a==='nvi'){if(sec==='proj'&&cur)UI.pcur=cur;UI.psy=sec==='proj'?(window.pageYOffset||0):0;setSec('ideas');return 1}
 if(a==='nvp'){setSec('proj');var c=UI.pcur;if(c&&S.projects.some(function(p){return p.id===c})){cur=c;render()}UI.pcur=null;var y=UI.psy||0;if(y)setTimeout(function(){scrollTo(0,y)},60);return 1}
 return _xon.apply(this,arguments)};

(function(){var A={ru:{dl_to:'Дедлайн'},en:{dl_to:'Deadline'},uk:{dl_to:'Дедлайн'}};for(var l in A)Object.assign(D[l],A[l])})();
document.addEventListener('change',function(e){var t=e.target,a=t.dataset&&t.dataset.act;if(a!=='tddl')return;var it=S.today.find(function(x){return x.id===t.dataset.id});if(!it)return;mut(function(){it.dl=t.value||''},'h_edit');render()});

var _xon2=xAct;xAct=function(a,D2,b){
 if(a==='tddlp'){var it=S.today.find(function(x){return x.id===D2.id});if(!it)return 1;var v0=it.dl||'',dt=v0?new Date(v0+'T00:00:00'):new Date();UI.dp={ref:{td:it.id},val:v0,y:dt.getFullYear(),m:dt.getMonth()};modal(dpHtml());return 1}
 if(a==='tddlx'){var i2=S.today.find(function(x){return x.id===D2.id});if(i2)mut(function(){i2.dl=''},'h_edit');return 1}
 if((a==='dpday'||a==='dpt'||a==='dpc')&&UI.dp&&UI.dp.ref&&UI.dp.ref.td){var i3=S.today.find(function(x){return x.id===UI.dp.ref.td}),nv=a==='dpday'?D2.d:a==='dpt'?ds(new Date()):'';closeM();if(i3)mut(function(){i3.dl=nv},'h_edit');return 1}
 return _xon2.apply(this,arguments)};

/* время и дедлайн кнопками, красивый выбор времени */
(function(){var A={ru:{tp_f:'Начало',tp_b:'Назад'},en:{tp_f:'Start',tp_b:'Back'},uk:{tp_f:'Початок',tp_b:'Назад'}};for(var l in A)Object.assign(D[l],A[l])})();
tmEdit=function(it,A){var op=UI.tmo===it.id,cb=ib('tmo','clock',A,T('tm_set'),(op||it.at||it.dl)?'on':''),body='';
 if(op)body='<button class="tmb" data-act="tmat" '+A+'>'+(it.at||'--:--')+'</button><span class="muted small">'+T('tm_to')+'</span><button class="tmb" data-act="tmto" '+A+'>'+(it.to||'--:--')+'</button>'+(it.at?ib('tdtx','x',A,T('tm_clr')):'')+'<span style="flex-basis:100%;height:0"></span><button class="tmb" data-act="tddlp" '+A+'>'+I('cal',15)+' '+esc(it.dl?fmtD(it.dl):T('dl_to'))+'</button>'+(it.dl?ib('tddlx','x',A,T('tm_clr')):'');
 else if(it.at||it.dl)body='<span class="muted small">'+(it.at?it.at+(it.to?' – '+it.to:''):'')+(it.dl?' · '+fmtD(it.dl):'')+'</span>';
 return'<div class="acts tmr" style="margin:6px 0 2px 0;align-items:center;justify-content:flex-start;gap:8px;flex-wrap:wrap">'+cb+body+'</div>'};
function tpHtml(){var d=UI.tp,it=S.today.find(function(x){return x.id===d.id}),cur=it&&it[d.f]||'',h='<h2 style="margin:0 40px 12px 0">'+esc(d.f==='at'?T('tp_f'):T('tm_to'))+(d.h!=null?' · '+('0'+d.h).slice(-2)+':__':'')+'</h2>',i;
 if(d.h==null){h+='<div class="tpg">';for(i=0;i<24;i++){var hs=('0'+i).slice(-2);h+='<button class="tpb'+(cur.slice(0,2)===hs?' on':'')+'" data-act="tph" data-v="'+i+'">'+hs+'</button>'}h+='</div>'}
 else{h+='<div class="tpg">';for(i=0;i<60;i+=5){var ms=('0'+i).slice(-2);h+='<button class="tpb'+(cur===('0'+d.h).slice(-2)+':'+ms?' on':'')+'" data-act="tpm" data-v="'+i+'">'+ms+'</button>'}h+='</div>'}
 h+='<div class="row" style="justify-content:space-between">'+(d.h!=null?ib('tpb2','back','',T('tp_b')):'<span></span>')+(cur?ib('tpx','x','',T('tm_clr')):'')+'</div>';return h}
var _xon3=xAct;xAct=function(a,D2,b){
 if(a==='tmat'||a==='tmto'){UI.tp={id:D2.id,f:a==='tmat'?'at':'to',h:null};modal(tpHtml());return 1}
 if(a==='tph'){UI.tp.h=+D2.v;modalUpd(tpHtml());return 1}
 if(a==='tpb2'){UI.tp.h=null;modalUpd(tpHtml());return 1}
 if(a==='tpm'||a==='tpx'){var d=UI.tp,it=S.today.find(function(x){return x.id===d.id}),v=a==='tpx'?'':('0'+d.h).slice(-2)+':'+('0'+D2.v).slice(-2);closeM();if(it)mut(function(){it[d.f]=v;if(d.f==='at'&&!v)it.to=''},'h_edit');return 1}
 return _xon3.apply(this,arguments)};

/* выбор времени колёсиками, сразу текущее время */
function tpWheel(id,n,sel){var h='<div class="tpc" id="'+id+'">';for(var i=0;i<n;i++)h+='<div class="tpi'+(i===sel?' on':'')+'" data-i="'+i+'">'+('0'+i).slice(-2)+'</div>';return h+'</div>'}
function tpHtml2(){var d=UI.tp,it=S.today.find(function(x){return x.id===d.id}),cur=it&&it[d.f]||'';
 return'<h2 style="margin:0 40px 10px 0">'+esc(d.f==='at'?T('tp_f'):T('tm_to'))+'</h2><div class="tpw"><div class="tpband"></div>'+tpWheel('tph',24,d.hh)+'<span class="tpcl">:</span>'+tpWheel('tpm',60,d.mm)+'</div><div class="row" style="justify-content:space-between">'+(cur?ib('tpx','x','',T('tm_clr')):'<span></span>')+ib('tpok','check','',T('dpset')||'OK','on')+'</div>'}
function tpInit(){['tph','tpm'].forEach(function(id){var e=$(id);if(e)e.scrollTop=(id==='tph'?UI.tp.hh:UI.tp.mm)*44})}
function tpRead(){var h=$('tph'),m=$('tpm');return{h:Math.max(0,Math.min(23,Math.round(h.scrollTop/44))),m:Math.max(0,Math.min(59,Math.round(m.scrollTop/44)))}}
document.addEventListener('click',function(e){var t=e.target;if(!t.classList||!t.classList.contains('tpi'))return;var c=t.parentNode;c.scrollTo({top:(+t.dataset.i)*44,behavior:'smooth'})},true);
document.addEventListener('scroll',function(e){var c=e.target;if(!c.classList||!c.classList.contains('tpc'))return;clearTimeout(c._t);c._t=setTimeout(function(){var i=Math.round(c.scrollTop/44);[].forEach.call(c.children,function(x,k){x.classList.toggle('on',k===i)})},60)},true);
var _xon4=xAct;xAct=function(a,D2,b){
 if(a==='tmat'||a==='tmto'){var f=a==='tmat'?'at':'to',it=S.today.find(function(x){return x.id===D2.id});if(!it)return 1;var v=it[f],n=new Date();if(!v&&f==='to'&&it.at){var q=it.at.split(':');n=new Date(2000,0,1,(+q[0]+1)%24,+q[1])}var hh=v?+v.slice(0,2):n.getHours(),mm=v?+v.slice(3,5):n.getMinutes();UI.tp={id:D2.id,f:f,hh:hh,mm:mm};modal(tpHtml2());setTimeout(tpInit,30);return 1}
 if(a==='tpok'){var d=UI.tp,r=tpRead(),it2=S.today.find(function(x){return x.id===d.id}),val=('0'+r.h).slice(-2)+':'+('0'+r.m).slice(-2);closeM();if(it2)mut(function(){it2[d.f]=val},'h_edit');return 1}
 return _xon4.apply(this,arguments)};
