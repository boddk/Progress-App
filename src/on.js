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
