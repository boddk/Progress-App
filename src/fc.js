/* ---- Фокус: таймер на задачу, общая сессия с друзьями ---- */
P.timer='<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>';P.pause='<path d="M8 5v14M16 5v14"/>';P.play='<path d="M7 4l13 8-13 8z"/>';
(function(){var A={ru:{fc_t:'Фокус',fc_pick:'Выбери задачу или пункт',fc_free:'Без задачи',fc_work:'Работа',fc_brk:'Отдых',fc_rd:'Круг',fc_today:'Сегодня в фокусе',fc_inv:'Позвать друзей',fc_start:'Начать',fc_pause:'Пауза',fc_resume:'Продолжить',fc_stop:'Завершить',fc_min:'Свернуть',fc_in:'в фокусе',fc_br:'отдых',fc_ps:'на паузе',fc_join:'Присоединиться',fc_call:'зовёт в фокус',fc_cust:'Свой',fc_wend:'Пора отдохнуть',fc_bend:'Пора работать',fc_mn:'мин',fc_h:'ч',fc_addt:'Добавить задачи',fc_lb:'Ждём друзей',fc_wt:'Ждём',fc_ok:'готов',fc_hw:'Ждём старта от',fc_acc:'Принять',fc_go:'Старт',fc_nf:'Фокус отменён',fc_sel:'Выбрано',fc_wk:'Работа',fc_rs:'Перерыв',fc_free_t:'Фокус'},en:{fc_t:'Focus',fc_pick:'Pick a task or item',fc_free:'No task',fc_work:'Work',fc_brk:'Break',fc_rd:'Round',fc_today:'Focused today',fc_inv:'Invite friends',fc_start:'Start',fc_pause:'Pause',fc_resume:'Resume',fc_stop:'Finish',fc_min:'Minimize',fc_in:'in focus',fc_br:'break',fc_ps:'paused',fc_join:'Join',fc_call:'invites you to focus',fc_cust:'Custom',fc_wend:'Time for a break',fc_bend:'Back to work',fc_mn:'min',fc_h:'h',fc_addt:'Add tasks',fc_lb:'Waiting for friends',fc_wt:'Waiting',fc_ok:'ready',fc_hw:'Waiting for start from',fc_acc:'Accept',fc_go:'Start',fc_nf:'Focus cancelled',fc_sel:'Selected',fc_wk:'Work',fc_rs:'Break',fc_free_t:'Focus'},uk:{fc_t:'Фокус',fc_pick:'Обери завдання або пункт',fc_free:'Без завдання',fc_work:'Робота',fc_brk:'Відпочинок',fc_rd:'Коло',fc_today:'Сьогодні у фокусі',fc_inv:'Покликати друзів',fc_start:'Почати',fc_pause:'Пауза',fc_resume:'Продовжити',fc_stop:'Завершити',fc_min:'Згорнути',fc_in:'у фокусі',fc_br:'відпочинок',fc_ps:'на паузі',fc_join:'Приєднатися',fc_call:'кличе у фокус',fc_cust:'Свій',fc_wend:'Час відпочити',fc_bend:'Час працювати',fc_mn:'хв',fc_h:'г',fc_addt:'Додати завдання',fc_lb:'Чекаємо друзів',fc_wt:'Чекаємо',fc_ok:'готовий',fc_hw:'Чекаємо старту від',fc_acc:'Прийняти',fc_go:'Старт',fc_nf:'Фокус скасовано',fc_sel:'Обрано',fc_wk:'Робота',fc_rs:'Перерва',fc_free_t:'Фокус'}};for(var l in A)Object.assign(D[l],A[l])})();
try{SYX.push('fcs','fcd')}catch(e){}
var FC=null,FCF={},FCI=null,FCP=null;
function fcMin(m){m=Math.round(m);return m>=60?Math.floor(m/60)+' '+T('fc_h')+(m%60?' '+(m%60)+' '+T('fc_mn'):''):m+' '+T('fc_mn')}
function fcClk(ms){ms=Math.max(0,Math.ceil(ms/1000));var m=Math.floor(ms/60),s=ms%60;return(m<10?'0':'')+m+':'+(s<10?'0':'')+s}
function fcDur(ph,rd){return(ph==='w'?FC.w:FC.b*(rd%4===0?2:1))*60000}
function fcLoad(){try{var s=JSON.parse(localStorage.getItem('fc_s')||'null');if(s&&s.end)FC=s}catch(e){}}
function fcSave(){try{if(FC)localStorage.setItem('fc_s',JSON.stringify(FC));else localStorage.removeItem('fc_s')}catch(e){}}
function fcAdd(m){if(m<=0)return;PR.fcs=PR.fcs||{};var k=dayKey();PR.fcs[k]=(PR.fcs[k]||0)+m;var ks=Object.keys(PR.fcs).sort();while(ks.length>60)delete PR.fcs[ks.shift()];sp()}
function fcLeft(){return FC.ps!=null?FC.ps:Math.max(0,FC.end-Date.now())}
function fcSync(gone){try{if(!sb||!ME)return;if(gone||!FC){sb.from('focus').delete().eq('user_id',ME).then(function(){},function(){});return}
 var ts=Date.now(),f=FC;f.u=ts;fcSave();sb.from('focus').upsert({user_id:ME,w:f.w,b:f.b,phase:f.ps!=null?'p':f.ph,pp:f.ph,ends_at:new Date(f.end).toISOString(),left_s:f.ps!=null?Math.round(f.ps/1000):null,round:f.rd,host:null,inv:[],t:f.t||'',items:(f.it||[]).map(function(q){var r=fcFind(q);return r?{k:q.k,n:q.n,p:fcPct(r)}:null}).filter(Boolean),updated_at:new Date(ts).toISOString()}).then(function(r){if(r&&!r.error&&FC===f){f.ok=1;fcSave()}},function(){})}catch(e){}}
/* тот же фокус на другом устройстве */
function fcMe(){try{if(!sb||!ME||FL)return;sb.from('focus').select('*').eq('user_id',ME).maybeSingle().then(function(r){if(r.error||FL)return;var x=r.data;
 if(!x){if(FC&&FC.ok&&FC.u&&Date.now()-FC.u>15000){FC=null;fcSave();var v=$('fcv');if(v)v.remove();var p=$('fcp');if(p)p.remove();clearInterval(FCI);FCI=null;render()}return}
 if(x.phase==='q')return;var ru=Date.parse(x.updated_at)||0;if(FC&&ru<=(FC.u||0)+500)return;if(!FC&&Date.now()-ru>3*36e5)return;if(!FC&&x.phase!=='p'&&Date.parse(x.ends_at)<Date.now()-20*60000)return;
 var was=!!FC;FC={t:x.t||'',w:x.w,b:x.b,ph:x.phase==='p'?(x.pp||'w'):x.phase,rd:x.round||1,end:Date.parse(x.ends_at),ps:x.phase==='p'?(x.left_s||0)*1000:null,u:ru,ok:1,it:(FC&&FC.it)||(x.items||[]).filter(function(o){return o&&o.n}).map(function(o){return{k:o.k,n:o.n}}),o:was?FC&&FC.o:1};fcSave();fcLoop();if(FC.o)fcOpen();else fcDraw(true);if(!was)render()},function(){})}catch(e){}}
function fcSched(){try{if(!sb||!ME)return;sb.from('pushq').delete().eq('to_user',ME).like('k','fc|%').eq('sent',false).then(function(){if(!FC||FC.ps!=null)return;sb.from('pushq').insert({to_user:ME,from_user:ME,kind:'dl',k:'fc|'+ME+'|'+FC.end,title:T('fc_t'),body:T(FC.ph==='w'?'fc_wend':'fc_bend'),fire_at:new Date(FC.end).toISOString()}).then(function(){},function(){})})}catch(e){}}
function fcStart(o){try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission()}catch(e){}var d=PR.fcd||{w:25,b:5};FC={t:o.t||'',w:o.w||d.w,b:o.b||d.b,ph:'w',rd:1,end:0,ps:null,it:o.it||[]};FC.end=o.end||Date.now()+FC.w*60000;fcSave();fcSync();fcSched();
 if(o.inv&&o.inv.length&&sb&&ME){o.inv.forEach(function(id){sb.from('pushq').insert({to_user:id,from_user:ME,kind:'nudge',k:'fc|'+ME+'|'+Date.now()+'|'+id,title:myName(),body:T('fc_call')+' · '+FC.w+'/'+FC.b,fire_at:new Date().toISOString()}).then(function(){},function(){})})}
 fcOpen();fcLoop()}
function fcStop(){if(!FC)return;var el=0;if(FC.ph==='w'){el=Math.max(0,Math.min(FC.w*60000,FC.w*60000-fcLeft()))/60000}fcAdd(el);var n=Math.round(el);FC=null;fcSave();fcSync(true);try{sb&&ME&&sb.from('pushq').delete().eq('to_user',ME).like('k','fc|%').eq('sent',false).then(function(){},function(){})}catch(e){}
 var v=$('fcv');if(v)v.remove();var p=$('fcp');if(p)p.remove();clearInterval(FCI);FCI=null;toast(n>0?'+ '+fcMin(n):T('fc_t'));render()}
function fcPause(){if(!FC)return;if(FC.ps!=null){FC.end=Date.now()+FC.ps;FC.ps=null}else FC.ps=Math.max(0,FC.end-Date.now());fcSave();fcSync();fcSched();fcDraw()}
function fcNote(m){toast(m);fcBeep();try{if(navigator.vibrate)navigator.vibrate([200,100,200])}catch(e){}try{if('Notification' in window&&Notification.permission==='granted'&&document.hidden)new Notification(T('fc_t'),{body:m,icon:'icon-180.png'})}catch(e){}}
function fcTick(){if(!FC)return;if(!document.hidden&&Date.now()-(FC.u||0)>45000)fcSync();var ch=false;if(FC.ps==null){var n=Date.now();while(n>=FC.end){if(FC.ph==='w'){fcAdd(FC.w);FC.ph='b';FC.end+=FC.b*60000*(FC.rd%4===0?2:1);fcNote(T('fc_wend'))}else{FC.ph='w';FC.rd++;FC.end+=FC.w*60000;fcNote(T('fc_bend'))}ch=true}}
 if(ch){fcSave();fcSync();fcSched()}fcDraw()}
function fcLoop(){if(FCI)return;FCI=setInterval(fcTick,1000)}


var FCAX=null,FCWL=null;
function fcAudio(){try{if(!FCAX){var C=window.AudioContext||window.webkitAudioContext;if(C)FCAX=new C()}if(FCAX&&FCAX.state==='suspended')FCAX.resume()}catch(e){}}
['pointerdown','keydown'].forEach(function(n){document.addEventListener(n,fcAudio,{passive:true})});
function fcBeep(){try{fcAudio();if(!FCAX)return;var t=FCAX.currentTime;[[660,0],[880,.22],[1320,.44]].forEach(function(q){var o=FCAX.createOscillator(),g=FCAX.createGain();o.type='sine';o.frequency.value=q[0];g.gain.setValueAtTime(0,t+q[1]);g.gain.linearRampToValueAtTime(.25,t+q[1]+.03);g.gain.exponentialRampToValueAtTime(.001,t+q[1]+.5);o.connect(g);g.connect(FCAX.destination);o.start(t+q[1]);o.stop(t+q[1]+.55)})}catch(e){}}
function fcWake(){try{var v=$('fcv'),open=FC&&v&&v.style.display!=='none';if(open&&!FCWL&&navigator.wakeLock&&!document.hidden){navigator.wakeLock.request('screen').then(function(l){FCWL=l;l.addEventListener('release',function(){FCWL=null})},function(){})}else if(!open&&FCWL){FCWL.release();FCWL=null}}catch(e){}}
document.addEventListener('visibilitychange',function(){if(!document.hidden){fcWake();fcMe();fcPoll()}});

/* пункты в фокусе: ползунки и галочки прямо на экране */
function fcWalk(f){(S.today||[]).forEach(function(t){f(t,'t',0);(t.tasks||[]).forEach(function(u){f(u,'u',1)})});(S.projects||[]).forEach(function(p){(p.stages||[]).forEach(function(st){f(st,'s',0);(st.tasks||[]).forEach(function(u){f(u,'k',1)})})})}
function fcFind(q){var a=null,b=null;fcWalk(function(o,k){if(!a&&q.k&&o.id===q.k)a={o:o,k:k};if(!b&&o.name===q.n)b={o:o,k:k}});return a||b}
function fcPct(r){var o=r.o;if(o.tasks&&o.tasks.length){if(r.k==='s'&&typeof spct==='function')return spct(o);var d=o.tasks.filter(function(t){return t.d||t.done}).length;return Math.round(100*d/o.tasks.length)}return o.m==='slider'?(o.v||0):((o.done||o.d)?100:0)}
function fcItHtml(L){var h='';(L||[]).forEach(function(q,i){var r=fcFind(q);if(!r)return;var o=r.o,leaf=!(o.tasks&&o.tasks.length),p=fcPct(r);h+='<div class="fcir'+(leaf&&o.m!=='slider'?' fck':'')+'"><span class="fcin">'+esc(q.n)+'</span>';
 if(leaf&&o.m==='slider')h+='<div class="rw"><input type="range" class="fcsl" data-i="'+i+'" min="0" max="100" step="5" value="'+p+'" style="--p:'+p+'%"><div class="rt10"></div></div><b>'+p+'%</b>';
 else if(leaf)h+='<input type="checkbox" class="fcik" data-i="'+i+'"'+(p>=100?' checked':'')+'>';
 else h+='<i class="fcib"><b style="width:'+p+'%"></b></i><b>'+p+'%</b>';
 h+='</div>'});return h}
function fcItAll(){var L=FC?FC.it:FL&&FL.it,h=fcItHtml(L);if(FC)Object.keys(FCF).forEach(function(id){var a=fcAct(id),r=FCF[id];if(!a||!r||!Array.isArray(r.items)||!r.items.length)return;var u=FU.find(function(x){return x.id===id});h+='<div class="fcif">'+esc(u?u.name:'')+'</div>'+r.items.map(function(x){return'<div class="fcir"><span class="fcin">'+esc(x.n)+'</span><i class="fcib"><b style="width:'+(x.p||0)+'%"></b></i><b>'+(x.p||0)+'%</b></div>'}).join('')});return h}
function fcItUpd(){var c=$('fcit'),h=fcItAll();if(c&&c.dataset.h!==h&&!(document.activeElement&&c.contains(document.activeElement))){c.dataset.h=h;c.innerHTML=h}}
function fcItCur(){return FC?FC.it:FL&&FL.it}
document.addEventListener('input',function(e){var t=e.target;if(!t.classList||!t.classList.contains('fcsl'))return;var q=(fcItCur()||[])[+t.dataset.i],r=q&&fcFind(q);if(!r)return;r.o.v=+t.value;t.style.setProperty('--p',t.value+'%');var b=t.parentNode.nextElementSibling;if(b)b.textContent=t.value+'%'});
document.addEventListener('change',function(e){var t=e.target;if(!t.classList)return;var q=(fcItCur()||[])[+t.dataset.i],r=q&&fcFind(q);if(!r)return;if(t.classList.contains('fcsl')){var v=+t.value;mut(function(){r.o.v=v});fcSync();fcItUpd()}else if(t.classList.contains('fcik')){mut(function(){if(r.k==='t')r.o.done=!r.o.done;else r.o.d=!r.o.d});fcSync();fcItUpd()}});
/* режим ожидания (лобби) */
var FL=null,FLI=null,FLS={};
function fcInvN(){try{var first=null;Object.keys(FCF).forEach(function(k){var q=FCF[k];if(q.phase==='q'&&(q.inv||[]).indexOf(ME)>-1&&!FC&&!FL&&Date.now()-new Date(q.updated_at)<30*60000){if(!first)first=k;var key=k+'|'+q.updated_at;if(FLS[key])return;FLS[key]=1;var u=FU.find(function(x){return x.id===k});fcNote((u?u.name:'')+' '+T('fc_call'))}});var p=$('fci');if(!first){if(p)p.remove();return}var u2=FU.find(function(x){return x.id===first});if(!p){p=document.createElement('button');p.id='fci';p.setAttribute('data-act','fcacc');document.body.appendChild(p)}p.setAttribute('data-id',first);p.innerHTML=I('timer',16)+'<b>'+esc((u2?u2.name:'')+' · '+T('fc_acc'))+'</b>'+I('check',16)}catch(e){}}
function fcQSync(){try{if(!sb||!ME||!FL)return;var h=FL.role==='h';sb.from('focus').upsert({user_id:ME,w:FL.w,b:FL.b,phase:'q',ends_at:new Date().toISOString(),left_s:null,round:1,host:FL.host,inv:h?FL.inv:[],t:FL.t||'',updated_at:new Date().toISOString()}).then(function(){},function(){})}catch(e){}}
function fcLobby(o){FL={role:'h',host:ME,t:o.t||'',w:o.w,b:o.b,inv:o.inv.slice(),acc:[],it:o.it||[]};fcQSync();if(sb&&ME)o.inv.forEach(function(id){sb.from('pushq').insert({to_user:id,from_user:ME,kind:'nudge',k:'fc|'+ME+'|'+Date.now()+'|'+id,title:myName(),body:T('fc_call')+' · '+o.w+'/'+o.b,fire_at:new Date().toISOString()}).then(function(){},function(){})});fcQOpen();fcQLoop()}
function fcJoinQ(id){var r=FCF[id],u=FU.find(function(x){return x.id===id});if(!r||FC||FL)return;FL={role:'g',host:id,hn:u?u.name:'',t:r.t||'',w:r.w,b:r.b,t0:Date.now()};fcInvN();fcQSync();fcQOpen();fcQLoop()}
function fcQLoop(){clearInterval(FLI);FLI=setInterval(fcQTick,2000);fcQTick()}
function fcQClose(){var v=$('fcq');if(v)v.remove();clearInterval(FLI);FLI=null}
function fcQEnd(msg,del){var h=FL&&FL.role==='h';FL=null;fcQClose();if(del!==false)fcSync(true);if(msg)toast(msg);render()}
function fcQOpen(){var v=$('fcq');if(!v){v=document.createElement('div');v.id='fcq';document.body.appendChild(v)}fcQDraw()}
function fcQDraw(){var v=$('fcq');if(!v||!FL)return;var h=FL.role==='h',x='<div class="fct">'+esc(FL.t||T('fc_free_t'))+'</div><div class="fcq1">'+I('timer',40)+'</div><div class="muted">'+FL.w+' / '+FL.b+' '+T('fc_mn')+'</div>';
 if(h){x+='<div class="fcfr">'+FL.inv.map(function(id){var u=FU.find(function(y){return y.id===id})||{name:'?'},ok=(FL.acc||[]).indexOf(id)>-1;return'<span class="pill'+(ok?' on':'')+'">'+av(u.name,1,u.photo)+esc(u.name)+' · '+(ok?I('check',13)+' '+T('fc_ok'):I(P.hourglass?'hourglass':'clock',13)+' '+T('fc_wt'))+'</span>'}).join('')+'</div>'+(FL.it&&FL.it.length?'<div class="fcit">'+fcItHtml(FL.it)+'</div>':'')+'<div class="fcbt">'+ib('fcqgo','play','',T('fc_go'),'on')+ib('fcqx','x','',T('close'))+'</div>'}
 else x+='<div>'+esc(T('fc_hw')+' '+(FL.hn||''))+'</div><div class="fcbt">'+ib('fcqx','x','',T('close'))+'</div>';
 if(v.dataset.h!==x&&!(document.activeElement&&v.contains(document.activeElement)&&document.activeElement.tagName==='INPUT')){v.dataset.h=x;v.innerHTML=x}}
function fcQTick(){if(!FL||!sb||!ME)return;if(FL.role==='h'){sb.from('focus').select('user_id,phase,host').in('user_id',FL.inv).eq('host',ME).eq('phase','q').then(function(r){if(!FL||!r.data)return;var pv=FL.acc||[];FL.acc=r.data.map(function(x){return x.user_id});FL.acc.forEach(function(id){if(pv.indexOf(id)<0){var u=FU.find(function(y){return y.id===id});fcNote((u?u.name:'')+' · '+T('fc_ok'))}});fcQDraw()},function(){});if(Date.now()-(FL.t0||(FL.t0=Date.now()))>30*60000)fcQEnd(T('fc_nf'))}
 else sb.from('focus').select('*').eq('user_id',FL.host).maybeSingle().then(function(r){if(!FL||FL.role!=='g'||r.error)return;var x=r.data;if(!x||(x.phase==='q'&&Date.now()-new Date(x.updated_at)>31*60000)){fcQEnd(T('fc_nf'));return}if(x.phase==='w'||x.phase==='b'){var o={t:FL.t,w:x.w,b:x.b,end:new Date(x.ends_at).getTime()};FL=null;fcQClose();fcStart(o);fcAddMode()}},function(){})}
function fcQGo(){if(!FL||FL.role!=='h')return;var o={t:FL.t,w:FL.w,b:FL.b,it:FL.it};FL=null;fcQClose();fcStart(o)}
/* оверлей */
function fcFr(){var l=FU.filter(function(u){return u.st==='friend'&&fcAct(u.id)});return l}
function fcOpen(){var v=$('fcv');if(!v){v=document.createElement('div');v.id='fcv';v.innerHTML='<div class="fcx">'+ib('fcmin','cd','',T('fc_min'))+'</div><div class="fcr"><svg viewBox="0 0 220 220"><circle class="fcbg" cx="110" cy="110" r="96"/><circle class="fcfg" id="fcfg" cx="110" cy="110" r="96" transform="rotate(-90 110 110)"/></svg><div class="fcc"><div id="fctm"></div><div id="fcsb" class="muted small"></div></div></div><div class="fcrt"><div class="fct" id="fct"></div><div id="fcfr" class="fcfr"></div><div id="fcit" class="fcit"></div><div class="fcbt" id="fcbt"></div><div id="fctd" class="muted small"></div></div>';document.body.appendChild(v)}v.style.display='flex';var p=$('fcp');if(p)p.style.display='none';if(FC){FC.o=1;fcSave()}fcWake();fcDraw(true)}
function fcMinim(){var v=$('fcv');if(v)v.style.display='none';if(FC){FC.o=0;fcSave()}fcWake();fcDraw()}
function fcDraw(force){if(!FC)return;var v=$('fcv'),open=v&&v.style.display!=='none',L=fcLeft(),dur=fcDur(FC.ph,FC.rd),fr=Math.min(1,Math.max(0,1-L/dur));
 if(!open){var p=$('fcp');if(!p){p=document.createElement('button');p.id='fcp';p.setAttribute('data-act','fcopen');document.body.appendChild(p)}p.style.display='flex';p.innerHTML=I('timer',16)+'<b>'+fcClk(L)+'</b>';return}
 var g=$('fcfg');g.style.strokeDasharray='603.2';g.style.strokeDashoffset=String(603.2*(1-fr));
 $('fct').textContent=FC.t||T('fc_free_t');$('fctm').textContent=fcClk(L);$('fcsb').textContent=(FC.ps!=null?T('fc_ps'):FC.ph==='w'?T('fc_work'):T('fc_br'))+' · '+T('fc_rd')+' '+FC.rd;
 v.classList.toggle('brk',FC.ph==='b');v.classList.toggle('ps',FC.ps!=null);
 fcItUpd();var f=$('fcfr'),h='';fcFr().forEach(function(u){var a=fcAct(u.id);h+='<span class="pill">'+av(u.name,1,u.photo)+esc(u.name)+' · '+(a.ph==='p'?T('fc_ps'):fcClk(a.left))+'</span>'});if(f.innerHTML!==h)f.innerHTML=h;
 var b=$('fcbt');if(force||!b.dataset.s||b.dataset.s!==String(FC.ps!=null)){b.dataset.s=String(FC.ps!=null);b.innerHTML=ib('fcadd','plus','',T('fc_addt'))+ib('fcpause',FC.ps!=null?'play':'pause','',T(FC.ps!=null?'fc_resume':'fc_pause'),'on')+ib('fcstop','x','',T('fc_stop'))}
 var m=(PR.fcs&&PR.fcs[dayKey()])||0;$('fctd').textContent=m?T('fc_today')+': '+fcMin(m):''}
/* друзья */
function fcAct(id){var r=FCF[id];if(!r||r.phase==='q')return null;if(r.phase!=='p'&&Date.now()-new Date(r.updated_at)>150000)return null;var left=r.phase==='p'?(r.left_s||0)*1000:new Date(r.ends_at)-Date.now();if(r.phase==='p'){if(Date.now()-new Date(r.updated_at)>3*36e5)return null}else if(left<-20*60000)return null;return{ph:r.phase,left:Math.max(0,left),w:r.w,b:r.b}}
function fcBadge(id){var q=FCF[id];if(q&&q.phase==='q'&&(q.inv||[]).indexOf(ME)>-1&&!FC&&!FL&&Date.now()-new Date(q.updated_at)<30*60000)return'<span class="fcb">'+I('timer',13)+' '+esc(T('fc_call'))+'</span>'+ib('fcacc','check','data-id="'+id+'"',T('fc_acc'),'on');var a=fcAct(id);if(!a)return'';var t=a.ph==='p'?T('fc_ps'):(a.ph==='b'?T('fc_br'):T('fc_in'))+' · '+Math.max(1,Math.ceil(a.left/60000))+' '+T('fc_mn');return'<span class="fcb">'+I('timer',13)+' '+esc(t)+'</span>'+(FC?'':ib('fcjoin','play','data-id="'+id+'"',T('fc_join'),'on'))}
function fcPoll(){try{if(!sb||!ME||document.hidden)return;fcMe();var ids=FU.filter(function(u){return u.st==='friend'}).map(function(u){return u.id});if(!ids.length)return;sb.from('focus').select('*').in('user_id',ids).then(function(r){if(r.error||!r.data)return;var n={};r.data.forEach(function(x){n[x.user_id]=x});var a=JSON.stringify(Object.keys(n).map(function(k){return[k,n[k].phase,n[k].ends_at,n[k].left_s]})),b=JSON.stringify(Object.keys(FCF).map(function(k){return[k,FCF[k].phase,FCF[k].ends_at,FCF[k].left_s]}));FCF=n;fcInvN();if(a!==b&&(sec==='friends'||UI.fp)&&!UI.chl&&!document.querySelector('#modal .dlg,#fcv[style*=flex]'))render()},function(){})}catch(e){}}
/* выбор задачи и шторка */
function fcAddMode(){fcMinim();setSec('today');UI.fcadd=1;fcMode(true)}
var FCSEL='.sk,.ti:not(.ftdi),.tk,.st>.sr';
function fcKey(r){var p=r.classList.contains('sr')?r.parentNode:r;return p.getAttribute('data-di')||p.getAttribute('data-id')||fcNm(r)}
function fcNm(r){var n=r.querySelector('.tn,.sn');return n?String(n.value||n.textContent).trim():''}
function fcMark(){var L=UI.fcsel||[];try{document.querySelectorAll('#app .fcsel').forEach(function(x){x.classList.remove('fcsel')});if(UI.fcm)document.querySelectorAll('#app '+FCSEL.split(',').map(function(x){return x}).join(',#app ')).forEach(function(r){if(r.closest('.ftdi'))return;var k=fcKey(r);if(L.some(function(q){return q.k===k}))r.classList.add('fcsel')})}catch(e){}}
function fcBar(){var b=$('fcl');if(!b)return;var n=(UI.fcsel||[]).length;b.innerHTML='<span>'+esc(n?T('fc_sel')+': '+n:T('fc_pick'))+'</span>'+(n?ib('fcgo0',UI.fcadd?'check':'play','',UI.fcadd?T('fc_addt'):T('fc_start'),'on'):(UI.fcadd?'':ib('fcfree','play','',T('fc_free'))))+ib('fccx','x','',T('close'))}
function fcMode(on){UI.fcm=on;if(on)UI.fcsel=[];document.body.classList.toggle('fcm',on);var b=$('fcl');if(b)b.remove();if(on){b=document.createElement('div');b.id='fcl';document.body.appendChild(b);fcBar()}else UI.fcsel=[];fcMark();try{document.querySelectorAll('[data-act=fcm]').forEach(function(t){t.classList.toggle('on',on)})}catch(e){}}
function fcRd(){var d=UI.fcd,w=$('fcw'),b=$('fcb');if(d&&w&&b){d.w=Math.max(1,Math.min(180,+w.value||d.w));d.b=Math.max(1,Math.min(60,+b.value||d.b))}}
function fcSheet(t){UI.fct=t;var d=UI.fcd||(UI.fcd=Object.assign({w:25,b:5},PR.fcd||{})),pr=['25/5','50/10','90/20'],cur=d.w+'/'+d.b,cu=!!UI.fcc||pr.indexOf(cur)<0;UI.fci=UI.fci||[];
 var fr=FU.filter(function(u){return u.st==='friend'}),m=(PR.fcs&&PR.fcs[dayKey()])||0;
 modalUpd('<h2 style="margin:0 30px 6px 0">'+esc(t||T('fc_t'))+'</h2><div class="muted small" style="margin:0 0 12px">'+(m?T('fc_today')+': '+fcMin(m):'')+'</div><div class="seg fit" style="margin:0 0 12px">'+pr.map(function(x){return'<button data-act="fcmode" data-v="'+x+'"'+(x===cur&&!cu?' class="on"':'')+'>'+x+'</button>'}).join('')+'<button data-act="fcmode" data-v="c"'+(cu?' class="on"':'')+'>'+I('pen',16)+'</button></div>'
 +(cu?'<div style="display:flex;gap:12px;margin:0 0 14px"><label style="flex:1"><div class="muted small" style="margin:0 0 4px">'+T('fc_wk')+', '+T('fc_mn')+'</div><input class="fi" id="fcw" type="number" inputmode="numeric" min="1" max="180" value="'+d.w+'" style="width:100%;box-sizing:border-box"></label><label style="flex:1"><div class="muted small" style="margin:0 0 4px">'+T('fc_rs')+', '+T('fc_mn')+'</div><input class="fi" id="fcb" type="number" inputmode="numeric" min="1" max="60" value="'+d.b+'" style="width:100%;box-sizing:border-box"></label></div>':'')
 +(fr.length&&ME?'<div class="muted small" style="margin:0 0 6px">'+T('fc_inv')+'</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px">'+fr.map(function(u){var on=UI.fci.indexOf(u.id)>-1;return'<button class="icon'+(on?' on':'')+'" style="width:auto;padding:4px 12px 4px 4px;gap:8px;display:inline-flex;align-items:center" data-act="fcinv" data-id="'+u.id+'">'+av(u.name,1,u.photo)+'<span class="small">'+esc(u.name)+'</span></button>'}).join('')+'</div>':'')
 +'<div style="display:flex;justify-content:flex-end">'+ib('fcgo','check','',T('fc_start'),'on')+'</div>')}
document.addEventListener('click',function(e){if(!UI.fcm)return;var t=e.target;if(!t.closest||t.closest('#fcl,[data-act=fcm],#nav,#side,#mtop,#bkc'))return;var r=t.closest(FCSEL);if(!r||r.closest('.ftdi')||!$('app').contains(r))return;e.preventDefault();e.stopPropagation();var k=fcKey(r),L=UI.fcsel=UI.fcsel||[],i=L.findIndex(function(q){return q.k===k});if(i>-1)L.splice(i,1);else L.push({k:k,n:fcNm(r)});fcMark();fcBar()},true);
var _fcX=xAct;xAct=function(a,D2,b){
 switch(a){
 case'fcacc':fcJoinQ(D2.id);return 1;
 case'fcqgo':fcQGo();return 1;
 case'fcqx':fcQEnd('');return 1;
 case'fcm':if(FC){fcOpen();return 1}fcMode(!UI.fcm);return 1;
 case'fcadd':fcAddMode();return 1;
 case'fcgo0':{if(UI.fcadd&&FC){var Q0=(UI.fcsel||[]).filter(function(q){return q.n});UI.fcadd=0;fcMode(false);FC.it=(FC.it||[]).concat(Q0.filter(function(q){return!(FC.it||[]).some(function(z){return z.k===q.k&&z.n===q.n})}).map(function(q){return{k:q.k,n:q.n}}));fcSave();fcSync();fcOpen();return 1}var Q=(UI.fcsel||[]).filter(function(q){return q.n});UI.fcit=Q.map(function(q){return{k:q.k,n:q.n}});fcMode(false);fcSheet(Q.map(function(q){return q.n}).join(', '));return 1}
 case'fccx':{var ad=UI.fcadd;UI.fcadd=0;fcMode(false);if(ad&&FC)fcOpen();return 1}
 case'fcfree':UI.fcit=[];fcMode(false);fcSheet('');return 1;
 case'fcmode':{var d=UI.fcd||(UI.fcd={w:25,b:5});fcRd();if(D2.v==='c'){UI.fcc=true}else{UI.fcc=false;var q=D2.v.split('/');d.w=+q[0];d.b=+q[1]}fcSheet(UI.fct);return 1}
 case'fcinv':{fcRd();UI.fci=UI.fci||[];var i=UI.fci.indexOf(D2.id);if(i>-1)UI.fci.splice(i,1);else UI.fci.push(D2.id);fcSheet(UI.fct);return 1}
 case'fcgo':{var d=UI.fcd||{w:25,b:5},w=$('fcw'),bb=$('fcb');if(w&&bb){d.w=Math.max(1,Math.min(180,+w.value||25));d.b=Math.max(1,Math.min(60,+bb.value||5))}PR.fcd={w:d.w,b:d.b};sp();closeM();var inv=UI.fci||[];UI.fci=[];UI.fcc=false;var it=UI.fcit||[];UI.fcit=[];if(inv.length)fcLobby({t:UI.fct,w:d.w,b:d.b,inv:inv,it:it});else fcStart({t:UI.fct,w:d.w,b:d.b,it:it});return 1}
 case'fcpause':fcPause();return 1;
 case'fcstop':fcStop();return 1;
 case'fcmin':fcMinim();return 1;
 case'fcopen':fcOpen();return 1;
 case'fcjoin':{var r=FCF[D2.id],u=FU.find(function(x){return x.id===D2.id});if(r&&!FC){fcStart({t:u?u.name:'',w:r.w,b:r.b});fcAddMode()}return 1}
 }
 return _fcX(a,D2,b)};
var _fcR=render;render=function(){if(UI.fcm&&sec!=='today'&&sec!=='proj')fcMode(false);var r=_fcR.apply(this,arguments);if(UI.fcm)fcMark();return r};
var _fcP=projectView;projectView=function(p,ro){var h=_fcP.apply(this,arguments);if(ro)return h;var i=h.indexOf('data-act="zen"');if(i<0)return h;var j=h.lastIndexOf('<button',i);return h.slice(0,j)+ib('fcm','timer','',T('fc_t'),UI.fcm?'on':'')+h.slice(j)};
/* кнопка «Фокус» в шапке «Сегодня» */
var _fcT=todayHtml;todayHtml=function(){var h=_fcT.apply(this,arguments),i=h.indexOf('data-act="zen"');if(i<0)return h;var j=h.lastIndexOf('<button',i);return h.slice(0,j)+ib('fcm','timer','',T('fc_t'),(UI.fcm||FC)?'on':'')+h.slice(j)};
fcLoad();if(FC){fcLoop();setTimeout(function(){fcTick();if(FC&&FC.o)fcOpen();else fcDraw()},400)}
setInterval(fcPoll,7000);setInterval(function(){if(FC&&FC.o)fcPoll()},3000);setTimeout(fcPoll,3000);
