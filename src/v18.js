/* v18: Today pick accordion + sticky confirm, collapse memory, schedule at deadline */
(function(){var A={ru:{pk_ok:'Добавить выбранное',sc_dl:'В день дедлайна'},en:{pk_ok:'Add selected',sc_dl:'On the deadline'},uk:{pk_ok:'Додати вибране',sc_dl:'У день дедлайну'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
UI.pko=UI.pko||{};
PR.tdc=PR.tdc||{};UI.dnc=PR.tdc.d!==undefined?PR.tdc.d:true;if(PR.tdc.e!==undefined)UI.earl=PR.tdc.e;if(PR.tdc.l!==undefined)UI.later=PR.tdc.l;
function pickHtml(){var h='<h2 style="margin:0 30px 8px 0">'+T('from_p')+'</h2>',n=0,sel=Object.keys(UI.pick||{}).filter(function(k){return UI.pick[k]}).length;
 S.projects.filter(function(p){return !p.arch}).forEach(function(p){var r='',c=0,cs=0;p.stages.forEach(function(s){
  function row(t){var key=p.id+'|'+s.id+'|'+(t?t.id:'');if(UI.pick[key])cs++;c++;return '<label class="ev"><input type="checkbox" data-act="pk" data-key="'+key+'"'+(UI.pick[key]?' checked':'')+'><span style="flex:1">'+esc(t?t.name:s.name)+(t?'<br><small class="muted">'+esc(s.name)+'</small>':'')+'</span></label>'}
  if(s.tasks.length)s.tasks.forEach(function(t){if(!tdone(t)&&!inToday(p.id,s.id,t.id)){r+=row(t);n++}});else if(spct(s)<100&&!inToday(p.id,s.id,'')){r+=row(null);n++}});
  if(r){var op=UI.pko[p.id];h+='<button class="pkh" data-act="pko" data-p="'+p.id+'">'+I(op?'cd':'cr',16)+'<span class="nm">'+esc(p.name)+'</span>'+(cs?'<i class="pkn">'+cs+'</i>':'')+'<span class="muted small">'+c+'</span></button>'+(op?'<div class="pkb">'+r+'</div>':'')}});
 if(!n)h+='<div class="empty">'+T('pick_empty')+'</div>';
 return h+'<div class="pkbar"><button class="btn pri" data-act="pickok">'+I('check',18)+' '+T('pk_ok')+(sel?' · '+sel:'')+'</button></div>'}
function schedHtml(p,s,k){var tm=ds(new Date(Date.now()+864e5)),o=S.projects.find(function(x){return x.id===p}),st=o&&o.stages.find(function(x){return x.id===s}),t=st&&k?st.tasks.find(function(x){return x.id===k}):null,dl=(t&&t.dl)||(st&&st.dl)||(o&&o.dl)||'',B=function(d,l){return'<button class="btn" data-act="scgo" data-p="'+p+'" data-s="'+s+'" data-k="'+(k||'')+'" data-d="'+d+'">'+l+'</button>'};
 return'<h2 style="margin:0 30px 10px 0">'+T('sc_t')+'</h2><div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap">'+B(dayKey(),T('sc_now'))+B(tm,T('sc_tm'))+(dl&&dl>dayKey()?B(dl,T('sc_dl')):'')+'</div><div class="ldt"><input type="date" id="scd" class="fi" value="'+(dl&&dl>dayKey()?dl:dayKey())+'" min="'+dayKey()+'"><input type="time" id="sct" class="fi"></div><div class="row"><button class="btn pri" data-act="scgo" data-p="'+p+'" data-s="'+s+'" data-k="'+(k||'')+'" data-c="1">'+T('sc_ok')+'</button></div>'}
var _xv18=xAct;xAct=function(a,D2,b){
 if(a==='pko'){UI.pko[D2.p]=!UI.pko[D2.p];var m=document.querySelector('#modal .dlg'),sc=m?m.scrollTop:0;modalUpd(pickHtml());m=document.querySelector('#modal .dlg');if(m)m.scrollTop=sc;return 1}
 var r=_xv18(a,D2,b);
 if(a==='tddn'||a==='earl'||a==='lateropen'){PR.tdc={d:UI.dnc,e:UI.earl,l:UI.later};sp()}
 return r};
/* присутствие: пока приложение открыто, сервер не шлёт пуши (всё видно в колокольчике) */
function presBeat(gone){try{if(!sb||!ME)return;sb.from('presence').upsert({user_id:ME,seen_at:gone?new Date(Date.now()-150000).toISOString():new Date().toISOString()}).then(function(){},function(){})}catch(e){}}
setInterval(function(){if(!document.hidden)presBeat()},45000);setTimeout(function(){if(!document.hidden)presBeat()},6000);
document.addEventListener('visibilitychange',function(){presBeat(document.hidden)});window.addEventListener('pagehide',function(){presBeat(true)});
/* свёрнутость этапов у друга не должна сбрасываться обновлением данных */
UI.fo=UI.fo||{};
var _stg19=stageHtml;stageHtml=function(p,s,e,ro){if(ro&&FV){var k=p.id+'|'+s.id;if(k in UI.fo)s.open=UI.fo[k]}return _stg19(p,s,e,ro)};
var _xv19=xAct;xAct=function(a,D2,b){
 if(FV&&(a==='open'||a==='expall')){var fp=FDm[FV.f]&&FDm[FV.f].projects.find(function(x){return x.id===FV.p});if(fp){
  if(a==='open'){var st=fp.stages.find(function(x){return x.id===D2.s});if(st){st.open=!st.open;UI.fo[fp.id+'|'+st.id]=st.open}}
  else{var v=!fp.stages.every(function(s){return s.open});fp.stages.forEach(function(s){s.open=v;UI.fo[fp.id+'|'+s.id]=v})}
  render();return 1}}
 return _xv19(a,D2,b)};
/* второе «доставлено» в чате: получатель сам отмечает, что сообщение дошло */
setInterval(function(){try{if(!ME||!sb)return;var ids=CMT.filter(function(c){return c.pid==='dm'&&c.owner===ME&&c.author_id!==ME&&!c.dlv&&String(c.id).indexOf('tmp')!==0}).map(function(c){return c.id});if(!ids.length)return;CMT.forEach(function(c){if(ids.indexOf(c.id)>-1)c.dlv=true});sb.from('comments').update({dlv:true}).in('id',ids).then(function(){},function(){})}catch(e){}},6000);
/* ---- вкладка «Чаты» внутри «Друзей» ---- */
(function(){var A={ru:{ch_t:'Чаты',ch_none:'Пока нет друзей для чата',ch_you:'Вы: ',ch_new:'Начать чат'},en:{ch_t:'Chats',ch_none:'No friends to chat with yet',ch_you:'You: ',ch_new:'Start chat'},uk:{ch_t:'Чати',ch_none:'Поки немає друзів для чату',ch_you:'Ви: ',ch_new:'Почати чат'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
UI.chl=null;
function chUn(){return(FU||[]).filter(function(u){return u.st==='friend'}).reduce(function(a,u){return a+dmUn(u.id)},0)}
function chBtn(){var n=chUn();return'<span class="cbx">'+ib('chats','chat','',T('ch_t'),UI.chl?'on':'')+(n?'<i class="bdg">'+(n>9?'9+':n)+'</i>':'')+'</span>'}
function chPage(){
 var fr=FU.filter(function(u){return u.st==='friend'}),th=UI.chl&&UI.chl!=='list'?FU.find(function(u){return u.id===UI.chl}):null,h;
 if(th){
  h='<div class="top stk">'+ib('chb','back','',T('back'))+'<span class="chn" data-act="fprof" data-id="'+th.id+'" style="cursor:pointer">'+avOn(th,1)+'<span class="chnn"><b>'+esc(th.name||'')+'</b>'+onlS(th.id)+'</span></span><span class="sp"></span></div><div class="chpg">'+dmBox(th.id)+'</div>';return h}
 h='<div class="top stk">'+ib('chb','back','',T('friends'))+'<h2 class="pt" style="margin:0;flex:1">'+T('ch_t')+'</h2></div>';
 if(!fr.length)return h+'<div class="empty">'+T('ch_none')+'</div>';
 var rows=fr.map(function(u){var l=dmTh(u.id),c=l[l.length-1];return{u:u,c:c,t:c?c.created_at:'',un:dmUn(u.id)}});
 rows.sort(function(a,b){return a.t<b.t?1:a.t>b.t?-1:0});
 return h+'<div class="chl">'+rows.map(function(r){var u=r.u,c=r.c;return'<button class="chr'+(r.un?' un':'')+'" data-act="chto" data-f="'+u.id+'">'+avOn(u,0)+'<span class="chm"><b>'+esc(u.name||'')+'</b><span class="muted small">'+(c?esc((c.author_id===ME?T('ch_you'):'')+dmTx(c.body)):T('ch_new'))+'</span></span>'+(c?'<span class="muted small">'+ago(c.created_at)+'</span>':'')+(r.un?'<i class="bdg2">'+r.un+'</i>':'')+'</button>'}).join('')+'</div>'}
var _fh19=friendsHtml;friendsHtml=function(){if(!FV&&UI.chl&&PR.user)return chPage();var h=_fh19.apply(this,arguments);if(FV||!PR.user)return h;var i=h.indexOf(ib('faccp','users','',T('fr_a'),UI.facc?'on':''));return i>-1?h.slice(0,i)+chBtn()+h.slice(i):h};
var _ss19=setSec;setSec=function(v){UI.chl=null;return _ss19.apply(this,arguments)};
var _xv20=xAct;xAct=function(a,D2,b){
 if(a==='chats'){UI.chl=UI.chl?null:'list';UI.dm=null;render();scrollTo(0,0);return 1}
 if(a==='chto'){UI.chl=D2.f;UI.dm=D2.f;UI.dme=null;dmSeen(D2.f);render();scrollTo(0,document.body.scrollHeight);var t=document.querySelector('.dmq');if(t)t.focus();return 1}
 if(a==='chb'){if(UI.chl&&UI.chl!=='list'){UI.chl='list';UI.dm=null}else UI.chl=null;render();scrollTo(0,0);return 1}
 return _xv20(a,D2,b)};
/* порядок подзадач в «Сегодня» */
var _ro19=reorder;reorder=function(g,order){if(g.indexOf('k|')===0){var it=S.today.find(function(x){return x.id===g.slice(2)});if(it&&it.tasks){var old=it.tasks.slice(),nw=order.map(function(i){return old[+i]}).filter(Boolean);if(nw.length===old.length)it.tasks=nw}return}return _ro19(g,order)};
/* время задачи: поля появляются по кнопке-часам */
function tmEdit(it,A){var op=UI.tmo===it.id;return'<div class="acts tmr" style="margin:2px 0 4px 34px;align-items:center;justify-content:flex-start;gap:8px;flex-wrap:wrap">'+ib('tmo','clock',A,T('tm_set'),(op||it.at)?'on':'')+(op?'<input type="time" class="fi tmi" data-act="tdat" '+A+' value="'+(it.at||'')+'"><span class="muted small">'+T('tm_to')+'</span><input type="time" class="fi tmi" data-act="tdto" '+A+' value="'+(it.to||'')+'">'+(it.at?ib('tdtx','x',A,T('tm_clr')):'')+'<span style="flex-basis:100%;height:0"></span>'+ib('tddlp','cal',A,T('dl_to'),it.dl?'on':'')+(it.dl?'<span class="muted small">'+fmtD(it.dl)+'</span>'+ib('tddlx','x',A,T('tm_clr')):'<span class="muted small">'+T('dl_to')+'</span>'):(it.at?'<span class="muted small">'+it.at+(it.to?' – '+it.to:'')+'</span>':''))+'</div>'}
var _xv21=xAct;xAct=function(a,D2,b){if(a==='tmo'){UI.tmo=UI.tmo===D2.id?null:D2.id;render();return 1}return _xv21(a,D2,b)};
/* ---- чат: даты, разделители дней, кнопка «вниз», сохранение прокрутки ---- */
(function(){var A={ru:{dm_yd:'Вчера',dm_dn:'Вниз'},en:{dm_yd:'Yesterday',dm_dn:'Down'},uk:{dm_yd:'Вчора',dm_dn:'Вниз'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
function dmTm(t){var d=new Date(t),p=function(n){return(n<10?'0':'')+n};if(Date.now()-d.getTime()<864e5)return ago(t);return d.toLocaleDateString(PR.lang,{day:'numeric',month:'short'})+', '+p(d.getHours())+':'+p(d.getMinutes())}
function dmDay(t){var d=new Date(t),n=new Date(),k=function(x){return x.getFullYear()+'-'+x.getMonth()+'-'+x.getDate()},y=new Date(Date.now()-864e5);if(k(d)===k(n))return T('dm_td');if(k(d)===k(y))return T('dm_yd');return d.toLocaleDateString(PR.lang,d.getFullYear()===n.getFullYear()?{day:'numeric',month:'long'}:{day:'numeric',month:'long',year:'numeric'})}
function dmKey(t){var d=new Date(t);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate()}
function dmBox(f){if(!PR.user||!ME||UI.dm!==f)return'';var th=dmTh(f).slice(-100),last='';
 return'<div class="dmbox"><div class="dml">'+th.map(function(c){var m=c.author_id===ME,k=dmKey(c.created_at),sep=k!==last?'<div class="dmd">'+esc(dmDay(c.created_at))+'</div>':'';last=k;return sep+'<div class="dmm'+(m?' me':'')+'">'+esc(c.body)+'<span class="t">'+dmTm(c.created_at)+(m?' <span class="rd'+(c.seen?' on':'')+'" title="'+esc(T(c.seen?'dm_seen':(c.dlv?'dm_dlv':'dm_sent')))+'">'+((c.seen||c.dlv)?'✓✓':'✓')+'</span>':'')+'</span></div>'}).join('')+'</div>'
 +'<button class="dmdn" data-act="dmdn" title="'+esc(T('dm_dn'))+'">'+I('cd',18)+'</button>'
 +'<div class="dmc"><textarea class="ain dmq" rows="1" data-act="dmq" data-f="'+f+'" placeholder="'+esc(T('dm_ph'))+'">'+esc(UI.dmv[f]||'')+'</textarea>'+ib('dmemo','smile','data-f="'+f+'"','',UI.dme===f?'on':'')+ib('dmsend','check','data-f="'+f+'"',T('cm_send'),'on')+'</div>'
 +(UI.dme===f?'<div class="rxp dmep">'+EMO.map(function(e){return'<button data-act="dmi" data-e="'+e+'" data-f="'+f+'">'+e+'</button>'}).join('')+'</div>':'')+'</div>'}
function dmBtnUpd(l){var b=l.parentNode&&l.parentNode.querySelector('.dmdn');if(b)b.classList.toggle('on',l.scrollHeight-l.scrollTop-l.clientHeight>140)}
document.addEventListener('scroll',function(e){var t=e.target;if(t&&t.classList&&t.classList.contains('dml'))dmBtnUpd(t)},true);
var _rd22=render;render=function(){var l=document.querySelector('.dml'),dist=l?l.scrollHeight-l.scrollTop-l.clientHeight:0,keep=l&&dist>140&&!UI.dmb;var r=_rd22.apply(this,arguments);try{var n=document.querySelector('.dml');if(n){if(keep)n.scrollTop=Math.max(0,n.scrollHeight-n.clientHeight-dist);dmBtnUpd(n)}UI.dmb=0}catch(e){}return r};
var _xv22=xAct;xAct=function(a,D2,b){if(a==='dmdn'){UI.dmb=1;var l=document.querySelector('.dml');if(l){l.scrollTop=l.scrollHeight;dmBtnUpd(l)}return 1}if(a==='dmsend'||a==='dmi'||a==='chto'||a==='dmo')UI.dmb=1;return _xv22(a,D2,b)};
