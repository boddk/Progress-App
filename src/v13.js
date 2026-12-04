/* ---- 1.3: общий чат, переходы из уведомлений, итоги недели, не беспокоить ---- */
(function(){var A={
ru:{dm_t:'Чат',dm_seen:'Просмотрено',dm_sent:'Отправлено',dm_dlv:'Доставлено',dm_ph:'Сообщение',fc_open:'Развернуть',fc_fold:'Свернуть',undo_b:'Отменить',deleted:'Удалено',dnd_t:'Не беспокоить',dnd_from:'С',dnd_to:'До',mute_t:'Тишина от друзей',wk_t:'Итоги недели',wk_done:'Сделано',wk_best:'Дальше всех',nf_wk:'Итоги',nf_pf:'Друг',nf_dm:'Сообщение',nf_more:'Подробнее',pf_name:'теперь',pf_ph:'сменил аватарку',pf_nm:'сменил имя',streak_d:'дн. подряд',dnd_h:'Без всплывающих уведомлений в эти часы'},
en:{dm_t:'Chat',dm_seen:'Seen',dm_sent:'Sent',dm_dlv:'Delivered',dm_ph:'Message',fc_open:'Expand',fc_fold:'Collapse',undo_b:'Undo',deleted:'Deleted',dnd_t:'Do not disturb',dnd_from:'From',dnd_to:'To',mute_t:'Mute friends',wk_t:'Weekly summary',wk_done:'Done',wk_best:'Most progress',nf_wk:'Summary',nf_pf:'Friend',nf_dm:'Message',nf_more:'Details',pf_name:'now',pf_ph:'changed the avatar',pf_nm:'changed the name',streak_d:'days in a row',dnd_h:'No pop-up notifications during these hours'},
uk:{dm_t:'Чат',dm_seen:'Переглянуто',dm_sent:'Надіслано',dm_dlv:'Доставлено',dm_ph:'Повідомлення',fc_open:'Розгорнути',fc_fold:'Згорнути',undo_b:'Скасувати',deleted:'Видалено',dnd_t:'Не турбувати',dnd_from:'З',dnd_to:'До',mute_t:'Тиша від друзів',wk_t:'Підсумки тижня',wk_done:'Зроблено',wk_best:'Найбільше',nf_wk:'Підсумки',nf_pf:'Друг',nf_dm:'Повідомлення',nf_more:'Докладніше',pf_name:'тепер',pf_ph:'змінив аватарку',pf_nm:'змінив імʼя',streak_d:'дн. поспіль',dnd_h:'Без сповіщень у ці години'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
SYX.push('fpf','dnd','mute','wk','wkd','fcol');
NFI.wk='cal';NFI.prof='users';NFI.dm='chat';
/* ---- не беспокоить ---- */
function mutedF(id){return!!(id&&PR.mute&&PR.mute.indexOf(id)>-1)}
function dndNow(){var d=PR.dnd;if(!d||!d.on)return false;var n=new Date(),m=n.getHours()*60+n.getMinutes(),a=m2(d.f||'23:00'),b=m2(d.t||'08:00');return a<=b?(m>=a&&m<b):(m>=a||m<b)}
/* ---- общий чат с другом ---- */
UI.dmv=UI.dmv||{};
function dmTh(f){return CMT.filter(function(c){return c.pid==='dm'&&((c.owner===ME&&c.author_id===f)||(c.owner===f&&c.author_id===ME))}).sort(function(a,b){return a.created_at<b.created_at?-1:1})}
function dmUn(f){return dmTh(f).filter(function(c){return c.owner===ME&&!c.seen}).length}
function dmBtn(f){if(!PR.user||!ME)return'';var n=dmTh(f).length,un=dmUn(f),op=UI.dm===f;return'<button class="btn sm dmb'+((op||un)?' pri':'')+'" data-act="dmo" data-f="'+f+'">'+I('chat',16)+' '+T('dm_t')+(n?' <span>· '+(un?un+'/':'')+n+'</span>':'')+'</button>'}
function dmBox(f){if(!PR.user||!ME||UI.dm!==f)return'';var th=dmTh(f).slice(-40);
 return'<div class="dmbox"><div class="dml">'+th.map(function(c){var m=c.author_id===ME;return'<div class="dmm'+(m?' me':'')+'">'+esc(c.body)+'<span class="t">'+ago(c.created_at)+(m?' <span class="rd'+(c.seen?' on':'')+'" title="'+esc(T(c.seen?'dm_seen':(c.dlv?'dm_dlv':'dm_sent')))+'">'+((c.seen||c.dlv)?'\u2713\u2713':'\u2713')+'</span>':'')+'</span></div>'}).join('')+'</div>'
 +'<div class="dmc"><textarea class="ain dmq" rows="1" data-act="dmq" data-f="'+f+'" placeholder="'+esc(T('dm_ph'))+'">'+esc(UI.dmv[f]||'')+'</textarea>'+ib('dmemo','smile','data-f="'+f+'"','',UI.dme===f?'on':'')+ib('dmsend','check','data-f="'+f+'"',T('cm_send'),'on')+'</div>'
 +(UI.dme===f?'<div class="rxp dmep">'+EMO.map(function(e){return'<button data-act="dmi" data-e="'+e+'" data-f="'+f+'">'+e+'</button>'}).join('')+'</div>':'')+'</div>'}
function dmSeen(f){var ids=dmTh(f).filter(function(c){return c.owner===ME&&!c.seen&&String(c.id).indexOf('tmp')!==0}).map(function(c){return c.id});if(!ids.length||!sb)return;CMT.forEach(function(c){if(ids.indexOf(c.id)>-1)c.seen=true});sb.from('comments').update({seen:true}).in('id',ids).then(function(){});nfBadge()}
function dmPost(f,tx){if(!tx||!ME||!sb)return;var row={owner:f,pid:'dm',sid:'dm',author:myName(),body:tx.slice(0,2000),author_id:ME,by_owner:false};
 CMT.push(Object.assign({id:'tmp'+Date.now(),created_at:new Date().toISOString(),seen:false},row));UI.dmv[f]='';UI.dme=null;render();
 sb.from('comments').insert(row).then(function(r){if(r.error){toast(T('sync_err'));return}loadComments()})}
document.addEventListener('input',function(e){var t=e.target;if(t&&t.classList&&t.classList.contains('dmq')){t.style.height='auto';t.style.height=Math.min(160,t.scrollHeight)+'px';UI.dmv[t.dataset.f]=t.value}},true);
document.addEventListener('keydown',function(e){var t=e.target;if(e.key==='Enter'&&!e.shiftKey&&t&&t.classList&&t.classList.contains('dmq')){e.preventDefault();e.stopImmediatePropagation();dmPost(t.dataset.f,t.value.trim())}},true);
/* ---- реакции: якорь для перехода ---- */
function rxBar(o,k,p,s){if(!ME||!sb)return'';var l=rxOf(o,k,p,s),key=rxKey(o,k,p,s),mine=l.find(function(x){return x.from_id===ME}),g={};l.forEach(function(x){(g[x.emoji]=g[x.emoji]||[]).push(x)});
 var at='data-ro="'+o+'" data-rk="'+k+'" data-rp="'+p+'" data-rs="'+(s||'')+'"';
 var ch=EMO.filter(function(e){return g[e]}).map(function(e){var tt=g[e].map(function(x){return x.author||''}).join(', ');return o===ME?'<span class="rxc" title="'+esc(tt)+'">'+e+' '+g[e].length+'</span>':'<button class="rxc'+(mine&&mine.emoji===e?' on':'')+'" '+at+' data-e="'+e+'" data-act="rx" title="'+esc(tt)+'">'+e+' '+g[e].length+'</button>'}).join('');
 if(o===ME)return ch?'<div class="rxb" data-hl="'+esc(key)+'">'+ch+'</div>':'';
 var op=UI.rxo===key;return'<div class="rxb">'+ch+ib('rxo','plus','data-k="'+key+'"',T('react'),op?'on':'')+(op?'<span class="rxp">'+EMO.map(function(e){return'<button '+at+' data-e="'+e+'" data-act="rx">'+e+'</button>'}).join('')+'</span>':'')+'</div>'}
function rxOwnToday(it){var l=RX.filter(function(x){return x.owner===ME&&x.kind==='ti'&&(x.sid===it.id||String(x.sid).indexOf(it.id+'|')===0)});if(!l.length)return'';var g={};l.forEach(function(x){(g[x.emoji]=g[x.emoji]||[]).push(x.author||'')});return'<div class="rxb" data-hl="'+esc(rxKey(ME,'ti',l[0].pid,it.id))+'">'+EMO.filter(function(e){return g[e]}).map(function(e){return'<span class="rxc" title="'+esc(g[e].join(', '))+'">'+e+' '+g[e].length+'</span>'}).join('')+'</div>'}
/* ---- уведомления: переходы ---- */
function nfGuess(t,k,ti,b){k=k||'';var q=k.split('|'),p;
 if(t==='friend'){return q[1]==='td'?{a:'ftd',f:q[0]}:{a:'fpj',f:q[0],p:q[1]}}
 if(t==='dl'){var id=q[0]==='dr'?q[1]:q[0];p=S.projects.find(function(x){return x.id===id});if(p)return{a:'pj',p:p.id};S.projects.forEach(function(x){x.stages.forEach(function(s){if(s.id===id)p={a:'pj',p:x.id,s:s.id}})});return p||{a:'sec',v:'proj'}}
 if(t==='td')return{a:'sec',v:'today'};
 if(t==='nudge'){var m=/«(.+)»/.exec(b||'');if(m){p=S.projects.find(function(x){return x.name===m[1]});if(p)return{a:'pj',p:p.id}}return{a:'sec',v:'friends'}}
 if(t==='prof')return{a:'sec',v:'friends'};
 return null}
function nfAdd(t,ti,b,k,g){PR.nf=PR.nf||[];if(k&&PR.nf.some(function(x){return x.k===k}))return;var x={id:uid(),t:t,ti:ti,b:b||'',ts:new Date().toISOString(),k:k||''};try{x.g=g||nfGuess(t,k,ti,b)}catch(e){}if(!x.g)delete x.g;PR.nf.unshift(x);if(PR.nf.length>100)PR.nf.length=100;sp();nfBadge()}
function nfNav(g){if(!g)return;closeM();UI.hl=null;UI.hs=null;var f;
 switch(g.a){
 case'pj':goP(g.p,g.s);break;
 case'sec':setSec(g.v);render();break;
 case'ftd':case'dm':sec='friends';FV=null;UI.q='';if(g.a==='dm'){UI.dm=g.f;PR.fcol=PR.fcol||{};PR.fcol[g.f]=false;dmSeen(g.f)}UI.hf=g.f;render();break;
 case'fpj':sec='friends';FV={f:g.f,p:g.p};render();scrollTo(0,0);break;
 case'upd':nfOpen('u');break;
 case'rx':{var kind=g.kind,pid=g.pid,sid=String(g.sid||''),st=null;
  if(kind==='ti'){sec='today';FV=null;UI.hl=rxKey(ME,'ti',pid,sid.split('|')[0]);render();break}
  if(kind==='td'){sec='today';FV=null;render();break}
  var pj=S.projects.find(function(x){return x.id===pid});
  if(!pj){setSec('proj');render();break}
  if(kind==='tk'){pj.stages.forEach(function(s){s.tasks.forEach(function(t){if(t.id===sid)st=s.id})})}else if(kind==='st')st=sid;
  UI.hl=rxKey(ME,kind,pid,sid);goP(pid,st);render();break}
 }
 UI.hlT=Date.now()}
function hlText(txt){var best=null;document.querySelectorAll('#app .setrow span,#app .setrow div,#app .setcol div,#app .btn,#app h2,#app h3,#app b,#app label').forEach(function(e){if(!best&&e.children.length<3&&e.textContent.trim().indexOf(txt)===0)best=e});return best}
function hlRun(){var el=null;if(UI.hl){el=document.querySelector('[data-hl="'+UI.hl+'"]');if(!el&&/\|ti\|/.test(UI.hl))el=null}else if(UI.hs){el=hlText(UI.hs)}else if(UI.hf){el=document.querySelector('.tdf[data-fid="'+UI.hf+'"]');UI.hf=null;if(el){el.scrollIntoView({block:'center'})}return}
 if(!el){if(UI.hlT&&Date.now()-UI.hlT>4000){UI.hl=UI.hs=null}return}
 UI.hl=UI.hs=null;var t=el.closest('.setrow,.card,.stg,.task')||el;try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}t.classList.remove('hlf');void t.offsetWidth;t.classList.add('hlf');setTimeout(function(){t.classList.remove('hlf')},2600)}
function chlFmt(s){return esc(s).replace(/\[\[(.+?)\|(.+?)\]\]/g,function(m,a,b){return'<button class="lnk" data-act="nfto" data-t="'+b+'">'+a+'</button>'})}
function chlHtml(){return CHL.map(function(c){return'<div style="margin:0 0 14px"><div style="display:flex;gap:8px;align-items:baseline"><b style="font-size:17px">v'+c.v+'</b><span class="muted small">'+T('build')+' '+c.b+' · '+new Date(c.d+'T12:00:00').toLocaleDateString(PR.lang,{day:'numeric',month:'long',year:'numeric'})+'</span></div><ul style="margin:6px 0 0;padding-left:18px">'+c.i.map(function(x){return'<li style="margin:3px 0">'+chlFmt(x)+'</li>'}).join('')+'</ul></div>'}).join('')}
function nfHtml(){var tab=UI.nft||'n',seg='<div class="seg" style="margin:0 0 10px"><button data-act="nftab" data-v="n"'+(tab==='n'?' class="on"':'')+'>'+T('inbox')+'</button><button data-act="nftab" data-v="u"'+(tab==='u'?' class="on"':'')+'>'+T('nf_new')+'</button></div>',h='<h2 style="margin:0 30px 10px 0">'+(tab==='u'?T('nf_new'):T('inbox'))+'</h2>'+seg;
 if(tab==='u')return h+'<div style="max-height:56vh;overflow:auto">'+chlHtml()+'</div>';
 var rd=PR.nfrd||'',L=[],TN={nudge:'nd',friend:'fr',dl:'dl',td:'td',react:'rx',wk:'wk',prof:'pf',newu:'nu'};
 (PR.nf||[]).forEach(function(x){var un=x.ts>rd,inn='<span style="flex:none;margin-top:2px">'+I(NFI[x.t]||'bell',18)+'</span><span style="min-width:0;flex:1"><div class="muted small">'+T('nf_'+(TN[x.t]||'upd'))+' · '+ago(x.ts)+'</div><div style="overflow-wrap:anywhere"><b>'+esc(x.ti)+'</b>'+(x.b?' · '+esc(x.b):'')+'</div></span>';
  L.push({ts:x.ts,h:x.t==='newu'?'<button class="cmi'+(un?' un':'')+'" data-act="nuo" data-id="'+x.u+'" style="display:flex;gap:10px;align-items:flex-start;text-align:left;width:100%">'+inn+'</button>':x.g?'<button class="cmi'+(un?' un':'')+'" data-act="nfgo" data-i="'+x.id+'" style="display:flex;gap:10px;align-items:flex-start;text-align:left;width:100%">'+inn+'</button>':'<div class="cmi'+(un?' un':'')+'" style="display:flex;gap:10px;align-items:flex-start;text-align:left">'+inn+'</div>'})});
 try{if(ME){var seenF={};inboxL().forEach(function(c){if(c.pid==='dm'){if(seenF[c.author_id])return;seenF[c.author_id]=1;L.push({ts:c.created_at,h:'<button class="cmi'+(inboxUn(c)?' un':'')+'" data-act="nfgo" data-dm="'+c.author_id+'" style="width:100%;text-align:left"><div class="muted small">'+esc(c.author)+' · '+T('nf_dm')+' · '+ago(c.created_at)+'</div><div style="overflow-wrap:anywhere">'+esc(typeof dmTx==='function'?dmTx(c.body):c.body)+'</div></button>'});return}
  L.push({ts:c.created_at,h:'<button class="cmi'+(inboxUn(c)?' un':'')+'" data-act="cmgo" data-p="'+c.pid+'" data-s="'+c.sid+'" data-o="'+c.owner+'" style="width:100%;text-align:left"><div class="muted small">'+esc(c.author)+' · '+(c.owner===ME?T('inbox_on'):T('inbox_re'))+' · '+esc(pname(c))+' · '+ago(c.created_at)+'</div><div>'+esc(c.body)+'</div></button>'})})}}catch(e){}
 L.sort(function(a,b){return a.ts<b.ts?1:-1});
 var up=(PR.nfb||0)<BLD?'<button class="cmi un" data-act="nftab" data-v="u" style="display:flex;gap:10px;align-items:center;text-align:left;width:100%"><span>'+I('info',18)+'</span><span><div class="muted small">'+T('nf_upd')+'</div><div><b>'+T('nf_new')+' · v'+VER+'</b></div></span></button>':'';
 return h+'<div style="max-height:52vh;overflow:auto">'+up+(L.length?L.map(function(x){return x.h}).join(''):(up?'':'<div class="muted small">'+T('nf_e')+'</div>'))+'</div>'+((PR.nf||[]).length?'<div class="row" style="margin-top:10px">'+ib('nfclr','trash','',T('nf_clr'))+'</div>':'')}
function nfBanner(){if((PR.nfb||0)>=BLD||FV)return'';var c=CHL[0];return'<div class="hint"><div class="hb">'+I('info',20)+'</div><p><b>v'+c.v+'</b> · '+esc(c.s||'')+'</p>'+ib('nftab','list','data-v="u"',T('nf_more'))+ib('nfseen','check','',T('nf_ok'),'on')+'</div>'}
/* ---- смена имени/аватарки друга ---- */
function phash(s){s=String(s||'');var h=s.length;for(var i=0;i<s.length;i+=Math.max(1,Math.floor(s.length/40)))h=(h*31+s.charCodeAt(i))%1e9;return h}
function profWatch(){PR.fpf=PR.fpf||{};var ch=false;FU.forEach(function(u){if(u.st!=='friend')return;var cur2=[u.name||'',phash(u.photo)],o=PR.fpf[u.id];if(!o){PR.fpf[u.id]=cur2;ch=true;return}
  if(o[0]!==cur2[0]){if(!mutedF(u.id))nfAdd('prof',u.name,T('pf_nm')+': '+o[0]+' → '+u.name,'pf|'+u.id+'|n|'+phash(u.name),{a:'sec',v:'friends'});PR.fpf[u.id]=cur2;ch=true}
  else if(o[1]!==cur2[1]){if(!mutedF(u.id))nfAdd('prof',u.name,T('pf_ph'),'pf|'+u.id+'|p|'+cur2[1],{a:'sec',v:'friends'});PR.fpf[u.id]=cur2;ch=true}});
 if(ch)sp()}
var _lf13=loadFriends;loadFriends=async function(){var r=await _lf13.apply(this,arguments);try{profWatch()}catch(e){}return r};
/* ---- плашка отмены ---- */
var UB=document.createElement('div');UB.id='ubar';document.body.appendChild(UB);var _ubt;
function ubar(a){UB.innerHTML='<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(T('deleted')+(a&&a[0]?': «'+a[0]+'»':''))+'</span>'+ib('ubundo','undo','',T('undo_b'),'on');UB.classList.add('on');clearTimeout(_ubt);_ubt=setTimeout(function(){UB.classList.remove('on')},6500)}
var _mut13=mut;mut=function(fn,k,a){var r=_mut13.apply(this,arguments);if(k==='h_del')try{ubar(a)}catch(e){}return r};
/* ---- серия дней ---- */
function streakN(){var days={};S.today.forEach(function(x){if(tdn(x))days[x.day]=1});var d=new Date(Date.now()-6*36e5),n=0;if(!days[ds(d)])d.setDate(d.getDate()-1);while(days[ds(d)]&&n<2000){n++;d.setDate(d.getDate()-1)}return n}
var _td13=todayHtml;todayHtml=function(){var h=_td13();var n=streakN();if(n<2)return h;return h.replace(/(<h2 class="pt"[^>]*>[^<]*<\/h2><div class="muted small">)([^<]*)(<\/div>)/,'$1$2 · 🔥 '+n+' '+T('streak_d')+'$3')};
/* ---- итоги недели ---- */
function wkTick(){if(PR.wk===false)return;var n=new Date(),cs=new Date(n.getFullYear(),n.getMonth(),n.getDate());cs.setDate(cs.getDate()-((cs.getDay()+6)%7));var key=ds(cs);if(PR.wkd===key)return;
 var ps=new Date(cs);ps.setDate(ps.getDate()-7);var t0=ps.getTime(),t1=cs.getTime(),d0=ds(ps),d1=key;
 var done=S.today.filter(function(x){return x.day>=d0&&x.day<d1&&tdn(x)}).length,best=null;
 S.projects.forEach(function(p){var L=p.log||[];if(!L.length)return;var inR=L.filter(function(e){return e[0]>=t0&&e[0]<t1});if(!inR.length)return;var bf=L.filter(function(e){return e[0]<t0}).pop(),b0=bf?bf[1]:inR[0][1],dl=inR[inR.length-1][1]-b0;if(dl>0&&(!best||dl>best.d))best={n:p.name,d:dl,id:p.id}});
 PR.wkd=key;sp();if(!done&&!best)return;
 nfAdd('wk',T('wk_t'),T('wk_done')+': '+done+(best?' · '+T('wk_best')+': '+best.n+' +'+best.d+'%':''),'wk|'+key,best?{a:'pj',p:best.id}:{a:'sec',v:'today'})}
setInterval(wkTick,60000);setTimeout(wkTick,7000);
/* ---- настройки: не беспокоить, итоги, тишина от друзей ---- */
var _sh13=setHtml;setHtml=function(){var h=_sh13(),d=PR.dnd||{},fr=FU.filter(function(u){return u.st==='friend'});
 var c='<div class="card"><div class="setrow"><span>'+T('dnd_s')+'</span><button class="sw'+(d.on?' on':'')+'" data-act="dndtog"></button></div>'
 +(d.on?'<div class="setrow"><span>'+T('dnd_from')+'</span><input type="time" data-dnd="f" value="'+(d.f||'23:00')+'" style="margin-left:auto"></div><div class="setrow"><span>'+T('dnd_to')+'</span><input type="time" data-dnd="t" value="'+(d.t||'08:00')+'" style="margin-left:auto"></div>':'')
 +'<div class="setrow"><span>'+T('wk_t')+'</span><button class="sw'+(PR.wk!==false?' on':'')+'" data-act="wktog"></button></div>'
 +(fr.length?'<div class="muted small" style="margin:10px 0 4px">'+T('mute_t')+'</div>'+fr.map(function(u){return'<div class="setrow">'+av(u.name,1,u.photo)+'<span style="flex:1;margin-left:10px">'+esc(u.name)+'</span><button class="sw'+(mutedF(u.id)?' on':'')+'" data-act="mutetog" data-id="'+u.id+'"></button></div>'}).join(''):'')+'</div>';
 return h+c};
document.addEventListener('change',function(e){var t=e.target,k=t&&t.dataset&&t.dataset.dnd;if(k){PR.dnd=PR.dnd||{};PR.dnd[k]=t.value;sp()}});
/* ---- действия ---- */
var _xv14=xAct;xAct=function(a,D2,b){
 if(a==='dmo'){var f=D2.f;UI.dm=UI.dm===f?null:f;UI.dme=null;if(UI.dm)dmSeen(f);render();if(UI.dm){var t=document.querySelector('.dmq');if(t)t.focus()}return 1}
 if(a==='dmsend'){var ta=document.querySelector('.dmq[data-f="'+D2.f+'"]'),tx=ta&&ta.value.trim();if(tx)dmPost(D2.f,tx);return 1}
 if(a==='dmemo'){UI.dme=UI.dme===D2.f?null:D2.f;render();return 1}
 if(a==='dmi'){UI.dme=null;dmPost(D2.f,D2.e);render();return 1}
 if(a==='fcol'){PR.fcol=PR.fcol||{};PR.fcol[D2.id]=!PR.fcol[D2.id];sp();render();return 1}
 if(a==='nfgo'){if(D2.dm){nfNav({a:'dm',f:D2.dm});return 1}var x=(PR.nf||[]).find(function(y){return y.id===D2.i});if(x)nfNav(x.g);return 1}
 if(a==='nfto'){var q=String(D2.t).split(':');closeM();if(q[0]==='set'){sec='set';FV=null;UI.hs=T(q[1]);UI.hlT=Date.now();render();scrollTo(0,0)}else if(q[0]==='sec'){setSec(q[1]);render()}else if(q[0]==='bell'){nfOpen('n')}return 1}
 if(a==='ubundo'){UB.classList.remove('on');undo();return 1}
 if(a==='dndtog'){PR.dnd=PR.dnd||{};PR.dnd.on=!PR.dnd.on;sp();render();return 1}
 if(a==='wktog'){PR.wk=PR.wk===false?true:false;sp();render();return 1}
 if(a==='mutetog'){PR.mute=PR.mute||[];var i=PR.mute.indexOf(D2.id);if(i>-1)PR.mute.splice(i,1);else PR.mute.push(D2.id);sp();render();return 1}
 return _xv14(a,D2,b)};
/* ---- после отрисовки: чат вниз, панель реакций, переход ---- */
var _rd13=render;render=function(){var r=_rd13.apply(this,arguments);try{
 document.querySelectorAll('.dml').forEach(function(e){e.scrollTop=e.scrollHeight});
 document.querySelectorAll('.dmq').forEach(function(t){t.style.height='auto';t.style.height=Math.min(160,t.scrollHeight)+'px'});
 document.querySelectorAll('.rxb>.rxp').forEach(function(p){var r2=p.getBoundingClientRect();if(r2.top<70)p.classList.add('dn')});
 if(UI.dm&&dmUn(UI.dm)&&document.querySelector('.dmq'))dmSeen(UI.dm);
 if(UI.hl||UI.hs||UI.hf)setTimeout(hlRun,60)}catch(e){}return r};
document.addEventListener('click',function(e){if(UI.rxo&&!(e.target.closest&&e.target.closest('.rxb'))){UI.rxo=null;render()}});
