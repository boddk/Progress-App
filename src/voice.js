/* ---- voice input via Edge Function voice-ai (Groq), developer mode for now ---- */
P.mic='<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>';
(function(){var A={ru:{vc_t:'Голос',vc_login:'Войди в аккаунт, чтобы пользоваться голосом',vc_mic:'Нет доступа к микрофону',vc_work:'Разбираю запись…',vc_nokey:'Голос ещё не подключён: нужен ключ нейросети',vc_err:'Не получилось разобрать запись',vc_n:'Добавлено: {0}',vc_lim:'Лимит записей на сегодня исчерпан'},en:{vc_t:'Voice',vc_login:'Sign in to use voice',vc_mic:'No access to the microphone',vc_work:'Processing the recording…',vc_nokey:'Voice is not connected yet: an AI key is needed',vc_err:'Could not process the recording',vc_n:'Added: {0}',vc_lim:'Daily voice limit reached'},uk:{vc_t:'Голос',vc_login:'Увійди в акаунт, щоб користуватися голосом',vc_mic:'Немає доступу до мікрофона',vc_work:'Розбираю запис…',vc_nokey:'Голос ще не підключено: потрібен ключ нейромережі',vc_err:'Не вдалося розібрати запис',vc_n:'Додано: {0}',vc_lim:'Ліміт записів на сьогодні вичерпано'}};for(var l in A)Object.assign(D[l],A[l])})();
(function(){var A={ru:{vc_none:'В записи не нашлось задач'},en:{vc_none:'No tasks found in the recording'},uk:{vc_none:'У записі не знайшлося завдань'}};for(var l in A)Object.assign(D[l],A[l])})();
(function(){var A={ru:{vc_left:'Осталось: {0}',vc_own:'Без личного лимита',vc_gt:'Войти',vc_x:'Отменить',vc_ok:'Готово',vc_lt:'Голосовой ввод'},en:{vc_left:'Left: {0}',vc_own:'No personal limit',vc_gt:'Sign in',vc_x:'Cancel',vc_ok:'Done',vc_lt:'Voice input'},uk:{vc_left:'Залишилось: {0}',vc_own:'Без особистого ліміту',vc_gt:'Увійти',vc_x:'Скасувати',vc_ok:'Готово',vc_lt:'Голосовий ввід'}};for(var l in A)Object.assign(D[l],A[l])})();
(function(){var A={ru:{vc_busy:'Сервис занят, попробуй через минуту',vc_use:'Голос',vc_us1:'Осталось сегодня',vc_us2:'Из {0} в день. Обновляется в полночь по Москве.',vc_us3:'Ключ нейросети: осталось сегодня',vc_us4:'Ты без личного лимита.',vc_lt1:'меньше минуты',vc_min:'{0} мин'},en:{vc_busy:'Service is busy, try again in a minute',vc_use:'Voice',vc_us1:'Left today',vc_us2:'Out of {0} per day. Resets at midnight Moscow time.',vc_us3:'AI key: left today',vc_us4:'You have no personal limit.',vc_lt1:'less than a minute',vc_min:'{0} min'},uk:{vc_busy:'Сервіс зайнятий, спробуй за хвилину',vc_use:'Голос',vc_us1:'Залишилось сьогодні',vc_us2:'З {0} на день. Оновлюється опівночі за Москвою.',vc_us3:'Ключ нейромережі: залишилось сьогодні',vc_us4:'Ти без особистого ліміту.',vc_lt1:'менше хвилини',vc_min:'{0} хв'}};for(var l in A)Object.assign(D[l],A[l])})();
var VR=null,VX=null,VC_MAX=300,VQ=null;
function vcFmt(sec){sec=Math.max(0,+sec||0);return sec<60?T('vc_lt1'):T('vc_min',Math.floor(sec/60))}
function vcAdd(h,act){return h.replace('<button class="icon on" data-act="'+act+'"',ib('vcrec','mic','',T('vc_t'))+'<button class="icon on" data-act="'+act+'"')}
var _cm37=composer;composer=function(){return vcAdd(_cm37.apply(this,arguments),'tdok')};
var _ia37=ideasHtml;ideasHtml=function(){return vcAdd(_ia37.apply(this,arguments),'idok')};
var _ar37=arow;arow=function(k,p,s){var h=_ar37(k,p,s);return(k==='sadd'||k==='tadd')?vcAdd(h,'ok'):h};
function vcT(v){var m=/^([01]?\d|2[0-3]):([0-5]\d)$/.exec(String(v||'').trim());return m?(m[1].length<2?'0':'')+m[1]+':'+m[2]:''}
function vcPart(x,at){var p=String(x.part||'');if('mden'.indexOf(p)>-1&&p)return p;if(at){var h=+at.slice(0,2);return h>=5&&h<11?'m':h>=11&&h<17?'d':h>=17&&h<23?'e':'n'}return''}
function vcDl(v){return/^\d{4}-\d{2}-\d{2}$/.test(String(v||''))?String(v):''}
function vcNow(){var d=new Date();return ds(d)+' '+p2(d.getHours())+':'+p2(d.getMinutes())+', '+d.toLocaleDateString('ru-RU',{weekday:'long'})}
function vcSubs(a,k){return(Array.isArray(a)?a:[]).filter(function(x){return x&&x.name}).slice(0,15).map(function(x){var o={id:uid(),name:String(x.name).slice(0,200),m:x.kind==='slider'?'slider':'check',d:false,v:0};if(k)o.dl='';return o})}
function vcLeft(){var q=document.getElementById('vcq');if(q&&VQ)q.textContent=VQ.owner?T('vc_own')+' · '+T('vc_left',vcFmt(VQ.key_left)):T('vc_left',vcFmt(VQ.left))}
async function vcQuota(){try{var o=await sb.functions.invoke('voice-ai',{body:{quota:1}});var d=o.data;if(d&&d.left!=null){VQ=d;vcLeft();
 if(VX&&!d.owner){var cap=Math.min(VC_MAX,d.left);if(cap<10){toast(T('vc_lim'));vcStop(false);return}VX.cap=cap;clearTimeout(VX.to);VX.to=setTimeout(function(){vcStop(true)},Math.max(0,cap*1000-(Date.now()-VX.t0)))}}}catch(e){}}
async function vcSend(blob,mt,ctx,dur){
 var b64=await new Promise(function(res){var r=new FileReader();r.onloadend=function(){res(String(r.result).split(',')[1]||'')};r.readAsDataURL(blob)});
 var out;try{out=await sb.functions.invoke('voice-ai',{body:{audio:b64,mime:mt,mode:ctx.mode,dur:dur,now:vcNow()}})}catch(e){toast(T('vc_err'));return}
 var d=out.data,er=out.error;
 if(er){var m='';try{var j=await er.context.json();m=j.error}catch(e){}toast(T(m==='no_key'?'vc_nokey':m==='limit'?'vc_lim':m==='busy'?'vc_busy':'vc_err'));return}
 var it=(d&&d.items)||[];if(!it.length){toast(T(d&&d.empty?'vc_none':'vc_err'));return}
 var tl=d.left!=null&&!(VQ&&VQ.owner)?' · '+T('vc_left',vcFmt(d.left)):'';if(VQ&&d.left!=null){VQ.left=d.left;if(VQ.owner)VQ.key_left=Math.max(0,VQ.key_left-(d.charged||0))}
 if(ctx.mode==='today'){mut(function(){it.forEach(function(x){if(!x.name)return;var at=vcT(x.at),o={id:uid(),name:String(x.name).slice(0,200),done:false,m:x.kind==='slider'?'slider':'check',tasks:vcSubs(x.sub),grp:vcPart(x,at),day:dayKey()};if(at){o.at=at;var to=vcT(x.to);if(to&&to>at)o.to=to}newItem(o)})},'h_td',[it[0].name]);toast(T('vc_n',it.length)+tl)}
 else if(ctx.mode==='idea'){var x=it[0];mut(function(){var ni={id:uid(),t:String(x.name||d.text).slice(0,200),n:String(x.note||''),g:Array.isArray(x.tags)?x.tags.slice(0,3).map(String):[],c:Date.now()};var rm={d:1,w:7,m:30}[x.remind];if(rm)ni.r=Date.now()+rm*864e5;idList().unshift(ni)},'h_new',[x.name||'']);toast(T('vc_n',1)+tl)}
 else if(ctx.mode==='stages'){var pr=S.projects.find(function(p){return p.id===ctx.p});if(pr){mut(function(){it.forEach(function(x){if(x.name)pr.stages.push({id:uid(),name:String(x.name).slice(0,200),m:x.kind==='slider'?'slider':'check',v:0,d:false,open:true,dl:'',c:Date.now(),tasks:vcSubs(x.sub,1),dl:vcDl(x.dl)})});pr.lc=Date.now()},'h_st',[it[0].name]);toast(T('vc_n',it.length)+tl)}}
 else if(ctx.mode==='tasks'){var f=find({dataset:{p:ctx.p,s:ctx.s}});if(f.p&&f.s){mut(function(){it.forEach(function(x){if(x.name)f.s.tasks.push({id:uid(),name:String(x.name).slice(0,200),m:x.kind==='slider'?'slider':'check',v:0,d:false,dl:''})});f.p.lc=Date.now()},'h_st',[it[0].name]);toast(T('vc_n',it.length)+tl)}}}
function vcLogin(){modal('<h2>'+T('vc_lt')+'</h2><p class="muted" style="margin:8px 28px 14px 0">'+T('vc_login')+'</p><button class="icon on" data-act="vcgo" title="'+T('vc_gt')+'" style="width:auto;padding:0 18px">'+T('vc_gt')+'</button>')}
function vcStop(send){if(!VX)return;VX.send=!!send;if(VR&&VR.state!=='inactive')VR.stop();else vcEnd(false)}
function vcDone(){document.body.classList.remove('vrecing');var o=document.getElementById('vrec');if(o)o.remove()}
function vcBusy(){var o=document.getElementById('vrec');if(o)o.innerHTML='<div class="vrow vbz"><span class="vsp"></span><span>'+T('vc_work')+'</span></div>'}
function vcEnd(keep){if(!keep)vcDone();if(VX){clearInterval(VX.iv);clearTimeout(VX.to);try{VX.st.getTracks().forEach(function(t){t.stop()})}catch(e){}try{VX.ac.close()}catch(e){}}VX=null;VR=null}
function vcDraw(){var c=document.getElementById('vcv');if(!c||!VX)return;var w=c.clientWidth,h=c.clientHeight,r=window.devicePixelRatio||1;if(c.width!==w*r){c.width=w*r;c.height=h*r}var g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);var col=getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()||'#2dd4a0',mu=getComputedStyle(document.documentElement).getPropertyValue('--mu').trim()||'#888',step=6,n=Math.floor(w/step),L=VX.lv;while(L.length<n)L.unshift(0);if(L.length>n)L.splice(0,L.length-n);
 for(var i=0;i<n;i++){var v=L[i],x=i*step+3;if(v<.06){g.fillStyle=mu;g.globalAlpha=.6;g.beginPath();g.arc(x,h/2,1.4,0,7);g.fill()}else{var bh=Math.max(4,Math.min(h-2,v*h*1.6));g.fillStyle=col;g.globalAlpha=1;g.fillRect(x-1.5,(h-bh)/2,3,bh)}}
 var s=Math.floor((Date.now()-VX.t0)/1000),t=document.getElementById('vct'),rem=Math.max(0,(VX.cap||VC_MAX)-s);if(t){t.textContent=Math.floor(rem/60)+':'+('0'+rem%60).slice(-2);t.classList.toggle('lo',rem<=30)}}
async function vcStart(btn){
 if(VX)return;
 if(!ME||!sb){vcLogin();return}
 var ain=btn.parentNode.querySelector('.ain'),a=ain&&ain.dataset.act,ctx={mode:a==='idin'?'idea':a==='sadd'?'stages':a==='tadd'?'tasks':'today',p:ain&&ain.dataset.p,s:ain&&ain.dataset.s};
 var st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast(T('vc_mic'));return}
 var mt=window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':'audio/webm',mr,ch=[];
 try{mr=new MediaRecorder(st,{mimeType:mt,audioBitsPerSecond:32000})}catch(e){try{mr=new MediaRecorder(st,{mimeType:mt})}catch(e2){mr=new MediaRecorder(st);mt=mr.mimeType||mt}}
 var ac=new (window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();an.fftSize=512;try{ac.resume()}catch(e){}ac.createMediaStreamSource(st).connect(an);var buf=new Uint8Array(an.fftSize);
 VR=mr;VX={st:st,ac:ac,lv:[],send:false,t0:Date.now()};document.body.classList.add('vrecing');
 var o=document.createElement('div');o.id='vrec';o.innerHTML='<div id="vcq" class="muted small"></div><div class="vrow"><button class="icon" data-act="vcx" title="'+T('vc_x')+'">'+I('x')+'</button><canvas id="vcv"></canvas><span id="vct">0:00</span><button class="icon on" data-act="vcok" title="'+T('vc_ok')+'">'+I('check')+'</button></div>';document.body.appendChild(o);
 vcQuota();
 VX.iv=setInterval(function(){an.getByteTimeDomainData(buf);var m=0;for(var i=0;i<buf.length;i++){var d=(buf[i]-128)/128;m+=d*d}VX.lv.push(Math.min(1,Math.sqrt(m/buf.length)*5));vcDraw()},60);
 mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};
 mr.onstop=function(){var dur=VX?Math.round((Date.now()-VX.t0)/1000):0,snd=VX&&VX.send,bl=new Blob(ch,{type:mt}),go=snd&&bl.size>1500;vcEnd(go);if(go){vcBusy();vcSend(bl,mt,ctx,dur).then(vcDone,vcDone)}};
 mr.start();VX.to=setTimeout(function(){vcStop(true)},VC_MAX*1000)}
var _xv37=xAct;xAct=function(a,D2,b){
 if(a==='vcrec'){var el=b&&b.closest?b.closest('[data-act=vcrec]'):null;vcStart(el||document.querySelector('[data-act=vcrec]'));return 1}
 if(a==='vcx'){vcStop(false);return 1}
 if(a==='vcok'){vcStop(true);return 1}
 if(a==='vcgo'){closeM();setSec('me');return 1}
 return _xv37.apply(this,arguments)};

(function(){var A={ru:{vc_sp:'Потрачено',vc_of:'из',vc_mn:'мин',vc_key:'Голос · ключ нейросети',vc_rs:'Обновится в полночь по Москве'},en:{vc_sp:'Used',vc_of:'of',vc_mn:'min',vc_key:'Voice · AI key',vc_rs:'Resets at midnight Moscow time'},uk:{vc_sp:'Витрачено',vc_of:'з',vc_mn:'хв',vc_key:'Голос · ключ нейромережі',vc_rs:'Оновиться опівночі за Москвою'}};for(var l in A)Object.assign(D[l],A[l])})();
var VQT=0;
function vcCardIn(){var q=VQ,tot=q?(q.owner?q.key_total:q.per):0,lf=q?(q.owner?q.key_left:q.left):0,us=Math.max(0,tot-lf),pc=tot?Math.min(100,Math.round(us/tot*100)):0,m=function(x){return Math.round(x/60)};
 return'<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><span style="display:flex">'+I('mic',22)+'</span><b style="font-weight:500;flex:1">'+(q&&q.owner?T('vc_key'):T('vc_use'))+'</b><span class="muted small">'+(q?T('vc_sp')+' '+m(us)+' '+T('vc_of')+' '+m(tot)+' '+T('vc_mn'):'')+'</span></div><div style="height:8px;border-radius:8px;background:rgba(128,128,128,.28);overflow:hidden"><div style="height:100%;width:'+pc+'%;background:var(--ac);border-radius:8px"></div></div><div class="muted small" style="margin-top:9px">'+(q?T('vc_left',vcFmt(lf))+' · ':'')+T('vc_rs')+'</div>'}
function vcCard(){if(!ME||!sb)return'';if(Date.now()-VQT>20000){VQT=Date.now();sb.functions.invoke('voice-ai',{body:{quota:1}}).then(function(o){var d=o.data;if(d&&d.left!=null){VQ=d;var e=document.getElementById('vcc');if(e)e.innerHTML=vcCardIn()}}).catch(function(){})}
 return'<div class="card" id="vcc" style="padding:16px 18px">'+vcCardIn()+'</div>'}
