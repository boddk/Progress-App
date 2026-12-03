/* 1.2: график по времени, реакции, чат в Today, колокольчик справа, дедлайн-напоминания */
(function(){var A={ru:{react:'Реакция',dlr_t:'Напоминать каждый день о сроке',dlr_on:'Буду напоминать каждый день',dlr_off:'Напоминания о сроке выключены',dlr_left:'Осталось {n} дн',dlr_one:'Остался 1 день',dlr_today:'Дедлайн сегодня',dlr_over:'Просрочено на {n} дн',nd_wait:'Подожди минуту'},en:{react:'Reaction',dlr_t:'Remind me about the deadline every day',dlr_on:'I will remind you every day',dlr_off:'Deadline reminders off',dlr_left:'{n} days left',dlr_one:'1 day left',dlr_today:'Deadline today',dlr_over:'{n} days overdue',nd_wait:'Wait a minute'},uk:{react:'Реакція',dlr_t:'Нагадувати щодня про строк',dlr_on:'Нагадуватиму щодня',dlr_off:'Нагадування про строк вимкнено',dlr_left:'Лишилось {n} дн',dlr_one:'Лишився 1 день',dlr_today:'Дедлайн сьогодні',dlr_over:'Прострочено на {n} дн',nd_wait:'Зачекай хвилину'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
if(PR.acc&&ACC.indexOf(PR.acc)<0&&!PR.accx)PR.accx=PR.acc;
/* ---- журнал изменений проекта (с временем) ---- */
function recLog(){var now=Date.now();S.projects.forEach(function(p){if(p.arch)return;if(!p.log)p.log=(p.snaps||[]).map(function(s){return[new Date(s.d+'T12:00:00').getTime(),s.pc]});var pc=ppct(p),l=p.log[p.log.length-1];if(!l||l[1]!==pc){p.log.push([now,pc]);if(p.log.length>2000)p.log.splice(0,p.log.length-2000)}})}
var _svl=save;save=function(){try{recLog()}catch(e){}return _svl.apply(this,arguments)};
function fakeLog(days){var n=Date.now(),pc=0,o=[[n-days*864e5,0]];for(var k=0;k<26;k++){var t=n-days*864e5+(k+1)*(days*864e5/27)+Math.random()*3e6;pc=Math.min(60,pc+(Math.random()<.35?0:Math.round(Math.random()*8)));o.push([t,pc])}return o}
dynCard=function(p){var lg=(p.log&&p.log.length>1)?p.log:(p.snaps||[]).map(function(s){return[new Date(s.d+'T12:00:00').getTime(),s.pc]});var h='<section class="card dyn"><div class="pgh" style="margin-bottom:8px"><h2 style="font-size:17px">'+T('dyn_t')+'</h2><span style="flex:1"></span>'+ib('dyninfo','info','',T('dyn_t'))+'</div>';
 if(lg.length<2)return h+'<div class="muted small">'+T('dyn_n')+'</div></section>';
 var t0=lg[0][0],now=Date.now(),t1=Math.max(now,p.dl?new Date(p.dl+'T23:59:59').getTime():0),span=Math.max(t1-t0,36e5),S0=[9e5,36e5,108e5,216e5,432e5,864e5,1728e5,6048e5,12096e5,2592e6],st=S0[S0.length-1],i;
 for(i=0;i<S0.length;i++)if(span/S0[i]<=40){st=S0[i];break}
 var n=Math.ceil(span/st)+1,inc=[];for(i=0;i<n;i++)inc.push(0);var prev=lg[0][1];
 lg.forEach(function(e,k){if(k===0)return;var b=Math.min(n-1,Math.floor((e[0]-t0)/st));inc[b]+=Math.abs(e[1]-prev);prev=e[1]});
 var mx=Math.max.apply(null,inc.concat([1])),W=300,H=84,bw=W/n,bars=inc.map(function(v,k){if(!v)return'';var hh=Math.max(4,v/mx*(H-6));return'<rect x="'+(k*bw+bw*.12).toFixed(1)+'" y="'+(H-hh).toFixed(1)+'" width="'+(bw*.76).toFixed(1)+'" height="'+hh.toFixed(1)+'" rx="'+Math.min(4,bw*.3).toFixed(1)+'" fill="var(--ac)"/>'}).join('');
 function lb(t){var d=new Date(t),s=fmtD(ds(d));return span<2*864e5?s+' '+d.toLocaleTimeString(PR.lang,{hour:'2-digit',minute:'2-digit'}):s}
 return h+'<svg viewBox="0 0 '+W+' '+H+'">'+bars+'</svg><div class="tll"><span>'+lb(t0)+'</span><span>'+lb(t1)+'</span></div></section>'};
var _dwo2=devOwn;devOwn=function(){_dwo2();S.projects.forEach(function(p){if(p.dev&&!(p.log&&p.log.length>1))p.log=fakeLog(16)})};
var _dvi=devInject;devInject=function(){_dvi();var f=FDm.dev1;if(f&&f.projects[0]&&!f.projects[0].log)f.projects[0].log=fakeLog(9)};
/* ---- напоминание о сроке каждый день ---- */
function dlrBtn(p){if(FV||!p.dl)return'';return ib('dlr','bell','data-p="'+p.id+'"',T('dlr_t'),p.dlr?'on':'')}
function dlrTick(){var now=new Date();if(now.getHours()<9)return;var td=ds(now);S.projects.forEach(function(p){if(p.arch||!p.dlr||!p.dl||ppct(p)>=100)return;var d=Math.round((new Date(p.dl+'T12:00:00')-new Date(td+'T12:00:00'))/864e5);if(d===0)return;var key='dr|'+p.id+'|'+td;if(!ntOnce(key))return;var m=d<0?T('dlr_over').replace('{n}',-d):(d===1?T('dlr_one'):T('dlr_left').replace('{n}',d));nfAdd('dl',p.name,m,key);if(PR.nt&&!dndNow()){toast(p.name+' · '+m);try{if('Notification' in window&&Notification.permission==='granted'&&document.hidden)new Notification(p.name,{body:m,icon:'icon-180.png',tag:key})}catch(e){}}})}
setInterval(dlrTick,30000);setTimeout(dlrTick,5000);
/* ---- реакции ---- */
var RX=[],RXM=null,RXS=null,EMO=['❤️','🔥','💀','🫡','😍','😭','😨','🤓','💩','🙏','🤡','❗'];
function rxKey(o,k,p,s){return o+'|'+k+'|'+p+'|'+(s||'')}
function rxOf(o,k,p,s){return RX.filter(function(x){return x.owner===o&&x.kind===k&&x.pid===p&&(x.sid||'')===(s||'')})}
function rxBar(o,k,p,s){if(!ME||!sb)return'';var l=rxOf(o,k,p,s),key=rxKey(o,k,p,s),mine=l.find(function(x){return x.from_id===ME}),g={};l.forEach(function(x){(g[x.emoji]=g[x.emoji]||[]).push(x)});
 var at='data-ro="'+o+'" data-rk="'+k+'" data-rp="'+p+'" data-rs="'+(s||'')+'"';
 var ch=EMO.filter(function(e){return g[e]}).map(function(e){var tt=g[e].map(function(x){return x.author||''}).join(', ');return o===ME?'<span class="rxc" title="'+esc(tt)+'">'+e+' '+g[e].length+'</span>':'<button class="rxc'+(mine&&mine.emoji===e?' on':'')+'" '+at+' data-e="'+e+'" data-act="rx" title="'+esc(tt)+'">'+e+' '+g[e].length+'</button>'}).join('');
 if(o===ME)return ch?'<div class="rxb">'+ch+'</div>':'';
 var op=UI.rxo===key;return'<div class="rxb">'+ch+ib('rxo','plus','data-k="'+key+'"',T('react'),op?'on':'')+(op?'<span class="rxp">'+EMO.map(function(e){return'<button '+at+' data-e="'+e+'" data-act="rx">'+e+'</button>'}).join('')+'</span>':'')+'</div>'}
function rxName(r){if(r.kind==='ti'){var it=S.today.find(function(x){return x.id===String(r.sid).split('|')[0]});return T('today')+(it?' \u00b7 '+it.name:'')}if(r.kind==='tk'){var pj2=S.projects.find(function(x){return x.id===r.pid}),tn='';if(pj2)pj2.stages.forEach(function(s){s.tasks.forEach(function(t){if(t.id===r.sid)tn=t.name})});return (pj2?pj2.name+' \u00b7 ':'')+tn}if(r.kind==='td')return T('today');var f=FDm[r.from_id],pj=S.projects.find(function(x){return x.id===r.pid});var pn=pj?pj.name:'';if(r.kind==='st'&&pj){var sg=pj.stages.find(function(x){return x.id===r.sid});return pn+(sg?' · '+sg.name:'')}return pn}
function loadReacts(){if(!ME||!sb)return;sb.from('reactions').select('*').or('owner.eq.'+ME+',from_id.eq.'+ME).then(function(r){if(r.error||!r.data)return;var seen=RXS;RX=r.data;RXS=RX.map(function(x){return rxKey(x.owner,x.kind,x.pid,x.sid)+'|'+x.from_id+'|'+x.emoji});if(seen){RX.forEach(function(x){var k=rxKey(x.owner,x.kind,x.pid,x.sid)+'|'+x.from_id+'|'+x.emoji;if(x.owner===ME&&x.from_id!==ME&&seen.indexOf(k)<0){if(!mutedF(x.from_id))nfAdd('react',x.author||'',x.emoji+' '+rxName(x),'rx|'+k,{a:'rx',kind:x.kind,pid:x.pid,sid:x.sid});if(!dndNow()&&!mutedF(x.from_id))toast((x.author||'')+' '+x.emoji)}})}if(!typing())qrender()})}
function rxInit(){if(!ME||!sb)return;loadReacts();try{sb.channel('rx-'+ME).on('postgres_changes',{event:'*',schema:'public',table:'reactions'},function(){loadReacts()}).subscribe()}catch(e){}}
setInterval(function(){if(ME&&RXM!==ME){RXM=ME;RXS=null;rxInit()}},2000);
NFI.react='smile';
/* ---- чат в Today ---- */
var _pn=pname;pname=function(c){return c.pid==='td'?T('today'):_pn(c)};
var _sth3=stageHtml;stageHtml=function(p,s,e,ro){var h=_sth3(p,s,e,ro);if(!ME||e)return h;var o=ro?(FV&&FDm[FV.f]?FV.f:null):ME;if(!o||(o!==ME&&!s.open))return h;var b=rxBar(o,'st',p.id,s.id);if(!b)return h;var i=h.indexOf('</div>');return h.slice(0,i)+b+h.slice(i)};
/* ---- колокольчик справа сверху ---- */
var BF=document.createElement('div');BF.id='bellfix';document.body.appendChild(BF);
var _rd5=render;render=function(){var r=_rd5.apply(this,arguments);try{BF.innerHTML=(wide()&&$('shell')&&$('shell').classList.contains('unp'))?bellHtml():'';var sbt=$('sbt');if(sbt)sbt.classList.toggle('hasn',nfUnread()>0)}catch(e){}return r};
var _nfb0=nfBadge;nfBadge=function(){_nfb0();try{var sbt=$('sbt');if(sbt)sbt.classList.toggle('hasn',nfUnread()>0)}catch(e){}};
/* ---- действия ---- */
var _xv12=xAct;xAct=function(a,D2,b){
 if(a==='tsm'){UI.tsm=UI.tsm==='slider'?'check':'slider';render();var f=document.querySelector('.ain[data-act="tdsadd"]');if(f)f.focus();return 1}
 if(a==='dlr'){var p=S.projects.find(function(x){return x.id===D2.p});if(p){mut(function(){p.dlr=!p.dlr},'h_edit');toast(T(p.dlr?'dlr_on':'dlr_off'));try{pushQueue()}catch(e){}}return 1}
 if(a==='rxo'){UI.rxo=UI.rxo===D2.k?null:D2.k;render();return 1}
 if(a==='rx'){if(!ME||!sb)return 1;var o=D2.ro,k=D2.rk,p2=D2.rp,s=D2.rs||'',mine=RX.find(function(x){return x.from_id===ME&&x.owner===o&&x.kind===k&&x.pid===p2&&(x.sid||'')===s});
  if(mine&&mine.emoji===D2.e){RX=RX.filter(function(x){return x!==mine});sb.from('reactions').delete().match({from_id:ME,owner:o,kind:k,pid:p2,sid:s}).then(function(r){if(r.error)toast('Sync: '+String(r.error.message).slice(0,70))})}
  else{var row={owner:o,from_id:ME,kind:k,pid:p2,sid:s,emoji:D2.e,author:myName()};RX=RX.filter(function(x){return x!==mine}).concat([row]);sb.from('reactions').upsert(row,{onConflict:'from_id,owner,kind,pid,sid'}).then(function(r){if(r.error)toast('Sync: '+String(r.error.message).slice(0,70))})}
  UI.rxo=null;render();return 1}
 if(a==='cmgo'&&D2.p==='td'){closeM();sec='today';UI.cm={p:'td',s:D2.s,o:D2.o};render();cmOpen();return 1}
 return _xv12(a,D2,b)};

/* ---- реакции на задачи/подзадачи ---- */
var _tkh3=taskHtml;taskHtml=function(p,s,t,e,ro){var h=_tkh3(p,s,t,e,ro);if(!ME||e)return h;var o=ro?(FV&&FDm[FV.f]?FV.f:null):ME;if(!o)return h;var b=rxBar(o,'tk',p.id,t.id);if(!b)return h;var i=h.indexOf('</div>');return h.slice(0,i)+b+h.slice(i)};
function rxOwnToday(it){var l=RX.filter(function(x){return x.owner===ME&&x.kind==='ti'&&(x.sid===it.id||String(x.sid).indexOf(it.id+'|')===0)});if(!l.length)return'';var g={};l.forEach(function(x){(g[x.emoji]=g[x.emoji]||[]).push(x.author||'')});return'<div class="rxb">'+EMO.filter(function(e){return g[e]}).map(function(e){return'<span class="rxc" title="'+esc(g[e].join(', '))+'">'+e+' '+g[e].length+'</span>'}).join('')+'</div>'}
var _ti4=titem;titem=function(it,dk,earl){var h=_ti4(it,dk,earl);if(!ME||!RX.length)return h;var b=rxOwnToday(it);if(!b)return h;var i=h.indexOf('</div>');return h.slice(0,i)+b+h.slice(i)};
/* ---- мини-чат ---- */
if(!P.smile)P.smile='<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>';
UI.cmqv=UI.cmqv||{};
function cmBox(o,day){if(!PR.user||!ME)return'';var th=thread('td',day,o),key=o+'|'+day;if(o===ME&&!th.length)return'';var open=UI.cmbx===key,un=o===ME&&th.some(function(c){return!c.by_owner&&!c.seen});
 var h='<div style="flex-basis:100%;margin:8px 0 2px"><button class="btn sm'+((open||un)?' pri':'')+'" data-act="cmbx" data-o="'+o+'" data-s="'+day+'">'+I('chat',16)+' '+T('comments')+(th.length?' · '+th.length:'')+'</button></div>';if(!open)return h;
 h+='<div class="cmbox">'+(th.length?th.slice(-6).map(function(c){var m=c.author_id===ME;return'<div class="cmq'+(m?' me':'')+'"><div class="muted small">'+esc(m?T('me'):c.author)+' · '+ago(c.created_at)+'</div><div>'+esc(c.body)+'</div></div>'}).join(''):'')
 +'<div class="cmqc"><textarea class="ain cmq" rows="1" data-act="cmq" data-k="'+key+'" placeholder="'+esc(T('cm_ph'))+'">'+esc(UI.cmqv[key]||'')+'</textarea>'+ib('cmqe','smile','data-k="'+key+'"','',UI.cmqe===key?'on':'')+ib('cmqs','check','data-o="'+o+'" data-s="'+day+'"',T('cm_send'),'on')+'</div>'
 +(UI.cmqe===key?'<div class="rxp" style="margin-top:6px">'+EMO.map(function(e){return'<button data-act="cmqi" data-e="'+e+'">'+e+'</button>'}).join('')+'</div>':'')+'</div>';return h}
function cmPost(o,day,tx){if(!tx||!ME||!sb)return;var own=o===ME,row={owner:o,pid:'td',sid:day,author:myName(),body:tx.slice(0,600),author_id:ME,by_owner:own};
 if(own){var l=thread('td',day,o).filter(function(x){return!x.by_owner}).pop();if(l){row.token=l.token||null;row.to_id=l.author_id||null}}
 CMT.push(Object.assign({id:'tmp'+Date.now(),created_at:new Date().toISOString(),seen:own},row));render();
 sb.from('comments').insert(row).then(function(r){if(r.error){toast(T('sync_err'));return}loadComments()})}
document.addEventListener('input',function(e){var t=e.target;if(t&&t.classList&&t.classList.contains('cmq')){t.style.height='auto';t.style.height=Math.min(160,t.scrollHeight)+'px';UI.cmqv[t.dataset.k]=t.value}},true);
document.addEventListener('keydown',function(e){var t=e.target;if(e.key==='Enter'&&!e.shiftKey&&t&&t.classList&&t.classList.contains('cmq')){e.preventDefault();e.stopImmediatePropagation();var b=t.parentNode.querySelector('[data-act=cmqs]');if(b)xAct('cmqs',b.dataset,b)}},true);
var _xv13=xAct;xAct=function(a,D2,b){
 if(a==='cmbx'){var key=D2.o+'|'+D2.s;UI.cmbx=UI.cmbx===key?null:key;if(UI.cmbx&&D2.o===ME){var ids=CMT.filter(function(c){return c.owner===ME&&c.pid==='td'&&c.sid===D2.s&&!c.by_owner&&!c.seen&&String(c.id).indexOf('tmp')!==0}).map(function(c){return c.id});if(ids.length){CMT.forEach(function(c){if(ids.indexOf(c.id)>-1)c.seen=true});sb.from('comments').update({seen:true}).in('id',ids).then(function(){})}}render();return 1}
 if(a==='cmqe'){UI.cmqe=UI.cmqe===D2.k?null:D2.k;render();return 1}
 if(a==='cmqi'){var t=document.querySelector('.cmq');if(t){t.value+=D2.e;UI.cmqv[t.dataset.k]=t.value;t.focus();t.dispatchEvent(new Event('input'))}return 1}
 if(a==='cmqs'){var ta=document.querySelector('.cmq'),tx=ta&&ta.value.trim();if(!tx)return 1;UI.cmqv[ta.dataset.k]='';UI.cmqe=null;cmPost(D2.o,D2.s,tx);return 1}
 if(a==='accph'){var ci=document.querySelector('.swa.cust input');if(ci)ci.click();return 1}
 return _xv13(a,D2,b)};
