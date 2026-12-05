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
function vcLeft(){var q=document.getElementById('vcq');if(q&&VQ)q.textContent=T('vc_left',vcFmt(VQ.owner?VQ.key_left:VQ.left))}
async function vcQuota(){try{var o=await sb.functions.invoke('voice-ai',{body:{quota:1}});var d=o.data;if(d&&d.left!=null){VQ=d;vcLeft();
 if(VX&&!d.owner){var cap=Math.min(VC_MAX,d.left);if(cap<10){toast(T('vc_lim'));vcStop(false);return}VX.cap=cap;clearTimeout(VX.to);VX.to=setTimeout(function(){vcStop(true)},Math.max(0,cap*1000-(Date.now()-VX.t0)))}}}catch(e){}}
async function vcSend(blob,mt,ctx,dur){
 var b64=await new Promise(function(res){var r=new FileReader();r.onloadend=function(){res(String(r.result).split(',')[1]||'')};r.readAsDataURL(blob)});
 var out;try{out=await sb.functions.invoke('voice-ai',{body:{audio:b64,mime:mt,mode:ctx.mode==='fb'?'note':ctx.mode,dur:dur,now:vcNow(),stages:ctx.stages,tree:ctx.tree,hist:ctx.mode==='edit'?vcHist():''}})}catch(e){toast(T('vc_err'));return}
 var d=out.data,er=out.error;
 if(er){var m='';try{var j=await er.context.json();m=j.error}catch(e){}toast(T(m==='no_key'?'vc_nokey':m==='limit'?'vc_lim':m==='busy'?'vc_busy':'vc_err'));return}
 return vcApplyRes(d,ctx)}
async function vcApplyRes(d,ctx){
 if(ctx.mode==='fb'&&typeof fbAdd==='function'){fbAdd(d);return}
 if(ctx.mode==='edit'){var ops=(d&&d.ops)||[];if(!ops.length&&d&&d.text&&/перев[еёо]д|переклад|translate/i.test(d.text)){await vcTranslate(d.text);return}if(!ops.length){toast(T('vc_ednone'));return}vcApply(ops);return}
 var it=(d&&d.items)||[];if(!it.length){toast(T(d&&d.empty?'vc_none':'vc_err'));return}
 var tl=d.left!=null&&!(VQ&&VQ.owner)?' · '+T('vc_left',vcFmt(d.left)):'';if(VQ&&d.left!=null){VQ.left=d.left;if(VQ.owner)VQ.key_left=Math.max(0,VQ.key_left-(d.charged||0))}
 if(ctx.mode==='today'&&window.vcCal){var rc=vcCal(it,ctx);it=rc.rest;if(rc.msg)toast(rc.msg+tl);if(!it.length)return}
 var PL='',NI=[];if(ctx.mode==='today'){mut(function(){it.forEach(function(x){if(!x.name)return;var at=vcT(x.at),o={id:uid(),name:String(x.name).slice(0,200),done:false,m:x.kind==='slider'?'slider':'check',tasks:vcSubs(x.sub),grp:vcPart(x,at),day:dayKey()};if(at){o.at=at;var to=vcT(x.to);if(to&&to>at)o.to=to}var dy=vcDl(x.day);if(dy&&dy>dayKey()){o.day=dy;if(!at)o.pl=1;PL=dy}NI.push(o.id);newItem(o)})},'h_td',[it[0].name]);toast((PL?T('vc_pl',fmtD(PL)):T('vc_n',it.length))+tl);if(typeof wtAi==='function'&&NI.length)wtAi(NI,1)}
 else if(ctx.mode==='note'){var ta=document.getElementById('idnote'),nt=idPara(String((it[0]&&it[0].note)||'').trim());if(ta&&nt){ta.value=(ta.value.trim()?ta.value.replace(/\s+$/,'')+'\n\n':'')+nt;try{ta.dispatchEvent(new Event('input',{bubbles:true}))}catch(e){}var fs=document.getElementById('fsnt');if(fs)fs.value=ta.value;toast(T('vc_nt')+tl)}}
 else if(ctx.mode==='idea'){var x=it[0];mut(function(){var ni={id:uid(),t:String(x.name||d.text).slice(0,200),n:idPara(String(x.note||'')),g:Array.isArray(x.tags)?x.tags.slice(0,2).map(String):[],c:Date.now()};var rm={d:1,w:7,m:30}[x.remind];if(rm)ni.r=Date.now()+rm*864e5;idList().unshift(ni)},'h_new',[x.name||'']);toast(T('vc_n',1)+tl)}
 else if(ctx.mode==='stages'){var pr=S.projects.find(function(p){return p.id===ctx.p});if(pr){mut(function(){it.forEach(function(x){if(!x.name)return;var tg=String(x.target||'').trim().toLowerCase(),st=tg&&(pr.stages.find(function(q){return q.name.trim().toLowerCase()===tg})||pr.stages.find(function(q){var n=q.name.trim().toLowerCase();return n&&(n.indexOf(tg)>-1||tg.indexOf(n)>-1)}));if(st){st.tasks.push({id:uid(),name:String(x.name).slice(0,200),m:x.kind==='slider'?'slider':'check',v:0,d:false,dl:vcDl(x.dl)});st.open=true;return}pr.stages.push({id:uid(),name:String(x.name).slice(0,200),m:x.kind==='slider'?'slider':'check',v:0,d:false,open:true,dl:'',c:Date.now(),tasks:vcSubs(x.sub,1),dl:vcDl(x.dl)})});pr.lc=Date.now()},'h_st',[it[0].name]);toast(T('vc_n',it.length)+tl)}}
 else if(ctx.mode==='tasks'){var f=find({dataset:{p:ctx.p,s:ctx.s}});if(f.p&&f.s){mut(function(){it.forEach(function(x){if(x.name)f.s.tasks.push({id:uid(),name:String(x.name).slice(0,200),m:x.kind==='slider'?'slider':'check',v:0,d:false,dl:''})});f.s.open=true;f.p.lc=Date.now()},'h_st',[it[0].name]);toast(T('vc_n',it.length)+tl)}}}
function vcLogin(){modal('<h2>'+T('vc_lt')+'</h2><p class="muted" style="margin:8px 28px 14px 0">'+T('vc_login')+'</p><button class="icon on" data-act="vcgo" title="'+T('vc_gt')+'" style="width:auto;padding:0 18px">'+T('vc_gt')+'</button>')}
function vcStop(send){if(!VX)return;VX.send=!!send;if(VR&&VR.state!=='inactive')VR.stop();else vcEnd(false)}
function vcDone(){document.body.classList.remove('vrecing');var o=document.getElementById('vrec');if(o)o.remove()}
function vcBusy(){var o=document.getElementById('vrec');if(o)o.innerHTML='<div class="vrow vbz"><span class="vsp"></span><span>'+T('vc_work')+'</span></div>'}
function vcEnd(keep){if(!keep)vcDone();if(VX){clearInterval(VX.iv);clearTimeout(VX.to);try{VX.st.getTracks().forEach(function(t){t.stop()})}catch(e){}try{VX.ac.close()}catch(e){}}VX=null;VR=null}
function vcDraw(){var c=document.getElementById('vcv');if(!c||!VX)return;var w=c.clientWidth,h=c.clientHeight,r=window.devicePixelRatio||1;if(c.width!==w*r){c.width=w*r;c.height=h*r}var g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);var col=getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()||'#2dd4a0',mu=getComputedStyle(document.documentElement).getPropertyValue('--mu').trim()||'#888',step=6,n=Math.floor(w/step),L=VX.lv;while(L.length<n)L.unshift(0);if(L.length>n)L.splice(0,L.length-n);
 for(var i=0;i<n;i++){var v=L[i],x=i*step+3;if(v<.06){g.fillStyle=mu;g.globalAlpha=.85;g.beginPath();g.arc(x,h/2,1.8,0,7);g.fill()}else{var bh=Math.max(4,Math.min(h-2,v*h*1.6));g.fillStyle=col;g.globalAlpha=1;g.fillRect(x-1.5,(h-bh)/2,3,bh)}}
 var s=Math.floor((Date.now()-VX.t0)/1000),t=document.getElementById('vct'),rem=Math.max(0,(VX.cap||VC_MAX)-s);if(t){t.textContent=Math.floor(rem/60)+':'+('0'+rem%60).slice(-2);t.classList.toggle('lo',rem<=30)}}
function vcGraph(ac,st){try{ac.resume()}catch(e){}var an=ac.createAnalyser();an.fftSize=512;var src=ac.createMediaStreamSource(st),zg=ac.createGain();zg.gain.value=0;src.connect(an);an.connect(zg);zg.connect(ac.destination);try{var sp=ac.createScriptProcessor(1024,1,1);sp.onaudioprocess=function(e){var d=e.inputBuffer.getChannelData(0),m=0;for(var i=0;i<d.length;i++)m+=d[i]*d[i];if(VX&&VX.ac===ac)VX.pl=Math.sqrt(m/d.length)};src.connect(sp);sp.connect(zg)}catch(e){}VX.an=an;VX.buf=new Uint8Array(an.fftSize)}
function vcLevel(){var ac=VX.ac;if(ac.state!=='running'){try{ac.resume()}catch(e){}}var an=VX.an,buf=VX.buf;an.getByteTimeDomainData(buf);var m=0,pk=0;for(var i=0;i<buf.length;i++){var d=(buf[i]-128)/128;m+=d*d;if(Math.abs(d)>pk)pk=Math.abs(d)}var raw=Math.min(1,Math.max(Math.sqrt(m/buf.length)*9,pk*1.4,(VX.pl||0)*9)),lv=raw;if(VX.fl==null)VX.fl=raw;VX.fl=raw<VX.fl?raw:VX.fl+(raw-VX.fl)*.01;VX.lv.push(Math.min(1,Math.max(0,(raw-VX.fl-.05)/(1-VX.fl))*1.35));
 if(lv<.02){if(++VX.zr===25&&!VX.rb){VX.rb=1;try{var n=new (window.AudioContext||window.webkitAudioContext)(),o=VX.ac;n.resume();VX.ac=n;vcGraph(n,VX.st);try{o.close()}catch(e){}}catch(e){}}}else VX.zr=0;
 vcDraw()}
async function vcStart(btn){
 if(VX)return;
 if(!ME||!sb){vcTip(false);return}if(!vcSeen()){VCB=btn;vcMark();vcTip(true);return}
 var ain=btn.parentNode.querySelector('.ain'),a=ain&&ain.dataset.act,ctx={mode:btn.dataset.fb?'fb':btn.dataset.ctl?'edit':btn.dataset.note?'note':(btn.dataset.idea||a==='idin')?'idea':a==='sadd'?'stages':a==='tadd'?'tasks':'today',cal:!!btn.dataset.cal,p:ain&&ain.dataset.p,s:ain&&ain.dataset.s};if(ctx.mode==='edit')ctx.tree=vcTree();if(ctx.mode==='stages'){var pr0=S.projects.find(function(q){return q.id===ctx.p});ctx.stages=pr0?pr0.stages.map(function(q){return q.name}):[]}
 var AC0=null;try{AC0=new (window.AudioContext||window.webkitAudioContext)();AC0.resume()}catch(e){AC0=null}
 var st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){try{AC0&&AC0.close()}catch(e2){}toast(T('vc_mic'));return}
 var mt=window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':'audio/webm',mr,ch=[];
 try{mr=new MediaRecorder(st,{mimeType:mt,audioBitsPerSecond:32000})}catch(e){try{mr=new MediaRecorder(st,{mimeType:mt})}catch(e2){mr=new MediaRecorder(st);mt=mr.mimeType||mt}}
 var AX=window.AudioContext||window.webkitAudioContext,ac=AC0;try{var a2=new AX();a2.resume();if(ac){try{ac.close()}catch(e){}}ac=a2}catch(e){}
 VR=mr;VX={st:st,ac:ac,lv:[],send:false,t0:Date.now(),zr:0};vcGraph(ac,st);document.body.classList.add('vrecing');
 var o=document.createElement('div');o.id='vrec';o.innerHTML='<div id="vcq" class="muted small"></div><div class="vrow"><button class="icon" data-act="vcx" title="'+T('vc_x')+'">'+I('x')+'</button><canvas id="vcv"></canvas><span id="vct">0:00</span><button class="icon on" data-act="vcok" title="'+T('vc_ok')+'">'+I('check')+'</button></div>';document.body.appendChild(o);
 vcQuota();
 VX.iv=setInterval(function(){if(VX)vcLevel()},60);
 mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};
 mr.onstop=function(){var dur=VX?Math.round((Date.now()-VX.t0)/1000):0,snd=VX&&VX.send,bl=new Blob(ch,{type:mt}),go=snd&&bl.size>1500;vcEnd(go);if(go){vcBusy();vcSend(bl,mt,ctx,dur).then(vcDone,vcDone)}};
 mr.start();VX.to=setTimeout(function(){vcStop(true)},VC_MAX*1000)}
var _xv37=xAct;xAct=function(a,D2,b){
 if(a==='vcrec'){var el=b&&b.closest?b.closest('[data-act=vcrec]'):null;vcStart(el||document.querySelector('[data-act=vcrec]'));return 1}
 if(a==='vcx'){vcStop(false);return 1}
 if(a==='vcok'){vcStop(true);return 1}
 if(a==='vcgo'){closeM();setSec('me');return 1}
 return _xv37.apply(this,arguments)};

(function(){var A={ru:{vc_sp:'Потрачено',vc_of:'из',vc_mn:'мин',vc_key:'Голос',vc_rs:'Обновится в полночь по Москве'},en:{vc_sp:'Used',vc_of:'of',vc_mn:'min',vc_key:'Voice',vc_rs:'Resets at midnight Moscow time'},uk:{vc_sp:'Витрачено',vc_of:'з',vc_mn:'хв',vc_key:'Голос',vc_rs:'Оновиться опівночі за Москвою'}};for(var l in A)Object.assign(D[l],A[l])})();
var VQT=0;
function vcCardIn(){var q=VQ,tot=q?(q.owner?q.key_total:q.per):0,lf=q?(q.owner?q.key_left:q.left):0,us=Math.max(0,tot-lf),pc=tot?Math.min(100,Math.round(us/tot*100)):0,m=function(x){return Math.round(x/60)};
 return'<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><span style="display:flex">'+I('mic',22)+'</span><b style="font-weight:500;flex:1">'+(q&&q.owner?T('vc_key'):T('vc_use'))+'</b><span class="muted small">'+(q?T('vc_sp')+' '+m(us)+' '+T('vc_of')+' '+m(tot)+' '+T('vc_mn'):'')+'</span></div><div style="height:8px;border-radius:8px;background:rgba(128,128,128,.28);overflow:hidden"><div style="height:100%;width:'+pc+'%;background:var(--ac);border-radius:8px"></div></div><div class="muted small" style="margin-top:9px">'+(q?T('vc_left',vcFmt(lf))+' · ':'')+T('vc_rs')+'</div>'}
function vcCard(){if(!ME||!sb)return'';if(Date.now()-VQT>20000){VQT=Date.now();sb.functions.invoke('voice-ai',{body:{quota:1}}).then(function(o){var d=o.data;if(d&&d.left!=null){VQ=d;var e=document.getElementById('vcc');if(e)e.innerHTML=vcCardIn()}}).catch(function(){})}
 return'<div class="card" id="vcc" style="padding:16px 18px">'+vcCardIn()+'</div>'}

var VCB=null;
function vcSeen(){try{return localStorage.getItem('vc_tip')==='1'||!!PR.vtip}catch(e){return !!PR.vtip}}
function vcMark(){try{localStorage.setItem('vc_tip','1')}catch(e){}if(!PR.vtip){PR.vtip=1;try{sp()}catch(e){}}}
(function(){var A={ru:{vt_h:'Голосовой ввод',vt_p:'Говори как удобно, нейросеть сама всё поймёт: разделит на задачи, поставит время и сроки, добавит подзадачи.',vt_e1:'«В два часа ночи почистить зубы»',vt_e2:'«Вечером позвонить маме, а через час выпить воды»',vt_e3:'«Пойти покушать, а внутри добавь ползунок помыть посуду»',vt_e4:'В проекте: «Этап монтаж до пятницы, внутри склеить, цвет и звук»',vt_f:'Можно по-русски, по-украински, по-английски и вперемешку. До 5 минут за раз.',vt_l:'Чтобы воспользоваться, войдите в аккаунт или зарегистрируйтесь.',vt_ok:'Понятно'},en:{vt_h:'Voice input',vt_p:'Speak however you like, the AI will figure it out: it splits tasks, sets times and deadlines, adds subtasks.',vt_e1:'“Brush my teeth at two in the morning”',vt_e2:'“Call mom in the evening, and drink water in an hour”',vt_e3:'“Go eat, and inside add a slider: wash the dishes”',vt_e4:'In a project: “Stage editing by Friday, inside: cut, color and sound”',vt_f:'Russian, Ukrainian, English or mixed. Up to 5 minutes at a time.',vt_l:'To use it, sign in or create an account.',vt_ok:'Got it'},uk:{vt_h:'Голосовий ввід',vt_p:'Говори як зручно, нейромережа сама все зрозуміє: розділить на завдання, поставить час і терміни, додасть підзавдання.',vt_e1:'«О другій ночі почистити зуби»',vt_e2:'«Ввечері зателефонувати мамі, а за годину випити води»',vt_e3:'«Піти поїсти, а всередині додай повзунок помити посуд»',vt_e4:'У проєкті: «Етап монтаж до п’ятниці, всередині склеїти, колір і звук»',vt_f:'Можна українською, російською, англійською та вперемішку. До 5 хвилин за раз.',vt_l:'Щоб скористатися, увійди в акаунт або зареєструйся.',vt_ok:'Зрозуміло'}};for(var l in A)Object.assign(D[l],A[l])})();
function vcTip(auth){modal('<h2>'+T('vt_h')+'</h2><p class="muted" style="margin:10px 28px 12px 0">'+T('vt_p')+'</p><div style="display:flex;flex-direction:column;gap:8px">'+['vt_e1','vt_e2','vt_e3','vt_e4'].map(function(k){return'<div style="display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:14px;background:var(--tr)"><span style="display:flex;margin-top:2px;color:var(--ac)">'+I('mic',16)+'</span><span style="flex:1;font-size:15px">'+T(k)+'</span></div>'}).join('')+'</div><p class="muted small" style="margin:12px 0 14px">'+T('vt_f')+'</p>'+(auth?'<button class="btn pri" data-act="vctok" style="width:100%">'+T('vt_ok')+'</button>':'<p style="margin:0 0 12px;font-weight:500">'+T('vt_l')+'</p><button class="btn pri" data-act="vcgo" style="width:100%">'+I('user',18)+' '+T('vc_gt')+'</button>')) }
var _xt37=xAct;xAct=function(a,D2,b){if(a==='vctok'){try{localStorage.setItem('vc_tip','1')}catch(e){}closeM();var bt=VCB;VCB=null;setTimeout(function(){vcStart(bt&&document.body.contains(bt)?bt:document.querySelector('[data-act=vcrec]'))},150);return 1}return _xt37.apply(this,arguments)};

(function(){var A={ru:{vc_nt:'Текст добавлен в заметку'},en:{vc_nt:'Text added to the note'},uk:{vc_nt:'Текст додано до нотатки'}};for(var l in A)Object.assign(D[l],A[l])})();
var _im55=idModal;idModal=function(x){var r=_im55.apply(this,arguments);var m=document.querySelector('#modal .idmb');if(m&&!m.querySelector('[data-note]'))m.insertAdjacentHTML('afterbegin',ib('vcrec','mic','data-note="1"',T('vc_t')));return r};

/* ---- голосовое управление: изменить или добавить в существующее ---- */
P.micc='<rect x="8" y="3" width="6" height="10" rx="3"/><path d="M4 10a6 6 0 0 0 9.5 4.9M11 17v4M19 3v5M16.5 5.5h5"/>';
(function(){var A={ru:{vc_ctl:'Голосовое управление',vc_ed:'Готово: {0}',vc_ednone:'Не нашёл, что изменить'},en:{vc_ctl:'Voice control',vc_ed:'Done: {0}',vc_ednone:'Could not find what to change'},uk:{vc_ctl:'Голосове керування',vc_ed:'Готово: {0}',vc_ednone:'Не знайшов, що змінити'}};for(var l in A)Object.assign(D[l],A[l])})();
function vcTree(){var L=[],q=function(o){return(o.m==='slider'?' | slider v='+(o.v||0):' | check')+(o.w?' | w='+o.w:'')},ex=function(o){return(o.grp?' | part='+o.grp:'')+(o.at?' | at='+o.at+(o.to?'-'+o.to:''):'')+(o.dl?' | dl='+o.dl:'')+(o.day&&o.day>dayKey()?' | day='+o.day:'')};
 var dk=dayKey();(S.today||[]).filter(function(t){return t.day>dk||t.day===dk||(!t.done&&(!t.day||t.day<=dk))}).slice(0,50).forEach(function(t){L.push('['+t.id+'] task | '+t.name+q(t)+ex(t)+(t.done?' | done':'')+(t.day&&t.day<dk&&!t.done?' | earlier':''));(t.tasks||[]).slice(0,25).forEach(function(u){L.push('  ['+u.id+'] sub | '+u.name+q(u)+(u.d?' | done':''))})});
 (S.later||[]).slice(0,40).forEach(function(t){L.push('['+t.id+'] task | '+t.name+q(t)+' | later')});
 (S.projects||[]).filter(function(p){return!p.arch}).slice(0,25).forEach(function(p){L.push('['+p.id+'] project | '+p.name+(p.dl?' | dl='+p.dl:'')+((p.secs||[]).length?' | sections='+p.secs.map(function(z){return z.name}).join(', '):''));(p.stages||[]).slice(0,30).forEach(function(st){var sz=st.sec&&(p.secs||[]).find(function(z){return z.id===st.sec});L.push('  ['+st.id+'] stage | '+st.name+(sz?' | sec='+sz.name:'')+q(st)+(st.dl?' | dl='+st.dl:'')+(st.d?' | done':''));(st.tasks||[]).slice(0,25).forEach(function(u){L.push('    ['+u.id+'] step | '+u.name+q(u)+(u.dl?' | dl='+u.dl:'')+(u.d?' | done':''))})})});
 var t=L.join('\n');return t.length>11000?t.slice(0,11000):t}
function vcFindId(id){var r=null;if(!id)return r;(S.later||[]).forEach(function(t){if(t.id===id)r={o:t,k:'task',a:S.later}});(S.today||[]).forEach(function(t){if(t.id===id)r={o:t,k:'task',a:S.today};(t.tasks||[]).forEach(function(u){if(u.id===id)r={o:u,k:'sub',a:t.tasks,p:t}})});(S.projects||[]).forEach(function(p){if(p.id===id)r={o:p,k:'project',a:S.projects};(p.stages||[]).forEach(function(st){if(st.id===id)r={o:st,k:'stage',a:p.stages,p:p};(st.tasks||[]).forEach(function(u){if(u.id===id)r={o:u,k:'step',a:st.tasks,p:st}})})});return r}
var VH=[];try{VH=JSON.parse(localStorage.getItem('vc_hist')||'[]')}catch(e){VH=[]}
function vcHSave(){try{localStorage.setItem('vc_hist',JSON.stringify(VH.slice(0,8)))}catch(e){}}
function vcHist(){return VH.slice(0,5).map(function(b,i){return(i+1)+') '+b.d.join('; ')}).join('\n').slice(0,2500)}
var VK=['name','at','to','grp','dl','m','done','d','v','day','pl','w','arch'];
function vcSnapO(o){var s={};VK.forEach(function(k){if(k in o)s[k]=o[k]});return s}
function vcArrOf(r){return r.k==='task'?{k:r.a===S.later?'later':'today'}:r.k==='sub'?{k:'tasks',p:r.p.id}:r.k==='stage'?{k:'stages',p:r.p.id}:r.k==='step'?{k:'tasks',p:r.p.id}:{k:'projects'}}
function vcArr(d){if(d.k==='today')return S.today;if(d.k==='later')return S.later;if(d.k==='projects')return S.projects;var p=vcFindId(d.p);return p?p.o[d.k]:null}
function vcUndoE(e){
 if(e.u==='rm'){var r=vcFindId(e.id);if(r){var i=r.a.indexOf(r.o);if(i>-1)r.a.splice(i,1)}}
 else if(e.u==='set'){var r2=vcFindId(e.id);if(r2)VK.forEach(function(k){if(k in e.old)r2.o[k]=e.old[k];else delete r2.o[k]})}
 else if(e.u==='bk'){var it=null;[S.today,S.later].forEach(function(a){var i=a.findIndex(function(x){return x.id===e.id});if(i>-1){it=a[i];a.splice(i,1)}});if(it){if(e.day==null)delete it.day;else it.day=e.day;var ar=e.w==='l'?S.later:S.today;ar.splice(Math.min(e.i,ar.length),0,it)}}
 else if(e.u==='ordr'){var oa=vcArr(e.at);if(oa){var ix=function(o){var k=e.ids.indexOf(o.id);return k<0?1e6:k};oa.sort(function(a,b){return ix(a)-ix(b)})}}
 else if(e.u==='secs'){var sp=vcFindId(e.p);if(sp&&sp.k==='project'){if(e.secs)sp.o.secs=e.secs;else delete sp.o.secs;sp.o.stages.forEach(function(z){if(e.m[z.id])z.sec=e.m[z.id];else delete z.sec})}}
 else if(e.u==='res'){var a=vcArr(e.at);if(a&&!a.some(function(x){return x.id===e.o.id}))a.splice(Math.min(e.i,a.length),0,e.o)}}
async function vcTranslate(text){
 var pr=/проект|етап|этап|project|stage/i.test(text)||(typeof sec!=='undefined'&&sec==='proj'),it=[],dk=dayKey(),
 fd=/выполнен|виконан|сделанн|зроблен|завершен|done|completed/i.test(text),fa=!fd&&/запланиров|заплановани|невыполнен|невиконан|незавершен|активн|планируем|planned|upcoming|not done|active|остав/i.test(text),
 fl=/отложен|відкладен|later/i.test(text),fe=/раньше|раніше|earlier/i.test(text),
 ok=function(dn){return fd?!!dn:fa?!dn:true},add=function(o,dn){if(o&&o.name&&ok(dn))it.push({id:o.id,name:o.name})},tk=function(t){add(t,t.done||t.d);(t.tasks||[]).forEach(function(u){add(u,u.d)})};
 if(pr)(S.projects||[]).filter(function(p){return!p.arch}).forEach(function(p){add(p,false);(p.stages||[]).forEach(function(st){add(st,st.d);(st.tasks||[]).forEach(function(u){add(u,u.d)})})});
 else{if(!fl)(S.today||[]).filter(function(t){return fe?(t.day&&t.day<dk&&!t.done):(t.day>=dk||!t.done||fd)}).forEach(tk);if(!fe&&(fl||!fd))(S.later||[]).forEach(tk)}
 if(!it.length){toast(T('vc_ednone'));return}
 var o;try{o=await sb.functions.invoke('translate-ai',{body:{text:text,items:it.slice(0,120)}})}catch(e){toast(T('vc_err'));return}
 var r=o.data&&o.data.items;if(o.error||!r){toast(T('vc_busy'));return}
 if(!r.length){toast(T('vc_ednone'));return}
 vcApply(r.map(function(x){return{op:'set',id:x.id,name:x.name}}))}
function vcApply(ops){var n=0,nm='',E=[],Ds=[],und=0,pl='';
 mut(function(){ops.forEach(function(x){if(!x)return;
  if(x.op==='undo'){var k=Math.max(1,Math.min(3,+x.n||1)),c=0;while(k-->0&&VH.length){VH.shift().e.slice().reverse().forEach(vcUndoE);c++}if(c){n+=c;und+=c}vcHSave()}
  else if(x.op==='add'&&x.name){var t=String(x.name).slice(0,200),m=x.kind==='slider'?'slider':'check',to=vcFindId(String(x.to||'')),leaf=function(dl){return{id:uid(),name:t,m:m,d:false,v:0,dl:dl||''}},par=null,nid='',lf;nm=nm||t;
   if(to&&to.k==='task'){lf=leaf();(to.o.tasks=to.o.tasks||[]).push(lf);par=to.o}
   else if(to&&to.k==='sub'){lf=leaf();to.p.tasks.push(lf);par=to.p}
   else if(to&&to.k==='stage'){lf=leaf(vcDl(x.dl));to.o.tasks.push(lf);to.o.open=true;par=to.o}
   else if(to&&to.k==='step'){lf=leaf(vcDl(x.dl));to.p.tasks.push(lf);par=to.p}
   else if(to&&to.k==='project'){lf={id:uid(),name:t,m:m,v:0,d:false,open:true,dl:vcDl(x.dl),c:Date.now(),tasks:[]};to.o.stages.push(lf);par=to.o}
   else{var at=vcT(x.at),dy=vcDl(x.day);lf={id:uid(),name:t,done:false,m:m,tasks:[],grp:vcPart(x,at),day:dayKey()};if(at)lf.at=at;if(vcDl(x.dl))lf.dl=vcDl(x.dl);if(dy&&dy>dayKey()){lf.day=dy;if(!at)lf.pl=1;pl=dy}if(Array.isArray(x.sub))x.sub.slice(0,30).forEach(function(u){if(u&&u.name){var sw=[1,2,3].indexOf(+u.w)>-1?+u.w:0,so={id:uid(),name:String(u.name).slice(0,200),m:u.kind==='slider'?'slider':'check',d:false,v:0};if(sw)so.w=sw;lf.tasks.push(so)}});newItem(lf)}
   if([1,2,3].indexOf(+x.w)>-1)lf.w=+x.w;
   n++;E.push({u:'rm',id:lf.id});Ds.push('добавлено «'+t+'» ['+lf.id+']'+(par?' в «'+par.name+'» ['+par.id+']':''))}
  else if(x.op==='set'){var r=vcFindId(String(x.id||''));if(!r)return;var o2=r.o,ch=0,old=vcSnapO(o2);nm=nm||o2.name;
   if(x.name){o2.name=String(x.name).slice(0,200);ch=1}
   if(r.k==='task'&&x.at!=null&&x.at!==''){if(x.at==='none'){delete o2.at;delete o2.to;ch=1}else{var a2=vcT(x.at);if(a2){o2.at=a2;o2.grp=vcPart({},a2);ch=1}}}
   if(r.k==='task'&&x.to){var t2=vcT(x.to);if(t2&&o2.at&&t2>o2.at){o2.to=t2;ch=1}}
   if(r.k==='task'&&x.day){var d2=vcDl(x.day);if(d2){o2.day=d2;if(d2>dayKey()&&!o2.at){o2.pl=1}else delete o2.pl;if(d2>dayKey())pl=d2;ch=1}}
   if(x.dl!=null&&x.dl!==''){o2.dl=x.dl==='none'?'':vcDl(x.dl);ch=1}
   if([1,2,3].indexOf(+x.w)>-1){o2.w=+x.w;ch=1}
   if(r.k==='task'&&x.part){if(x.part==='none'){o2.grp='';ch=1}else if('mden'.indexOf(x.part)>-1&&x.part.length===1){o2.grp=x.part;ch=1}}
   if(r.k==='project'&&(x.arch==='yes'||x.arch==='no')){o2.arch=x.arch==='yes';ch=1}
   if(x.kind==='slider'||x.kind==='check'){o2.m=x.kind;ch=1}
   if(x.done==='yes'||x.done==='no'){var dv=x.done==='yes';if(r.k==='task')o2.done=dv;else o2.d=dv;if(o2.m==='slider')o2.v=dv?100:0;ch=1}
   if(typeof x.v==='number'&&isFinite(x.v)){o2.v=Math.max(0,Math.min(100,Math.round(x.v)));ch=1}
   if(ch){n++;E.push({u:'set',id:o2.id,old:old});Ds.push('изменено «'+(old.name||o2.name)+'» ['+o2.id+']')}}
  else if(x.op==='move'){var r4=vcFindId(String(x.id||''));if(!r4)return;var to4=x.to?vcFindId(String(x.to)):null,cur=r4.o,i4=r4.a.indexOf(cur);if(i4<0||(to4&&to4.o===cur))return;
   var nu=null,dest=null,more=[],mk=function(o,dn){return{id:uid(),name:o.name,m:o.m||'check',d:!!dn,v:o.v||0}};
   if(r4.k==='task'&&to4&&to4.k==='task'){nu=mk(cur,cur.done);dest=(to4.o.tasks=to4.o.tasks||[]);more=(cur.tasks||[]).map(function(u){return mk(u,u.d)})}
   else if((r4.k==='task'||r4.k==='sub')&&to4&&to4.k==='stage'){nu=mk(cur,r4.k==='task'?cur.done:cur.d);nu.dl='';dest=to4.o.tasks;to4.o.open=true}
   else if(r4.k==='sub'&&to4&&to4.k==='task'){nu=mk(cur,cur.d);dest=(to4.o.tasks=to4.o.tasks||[])}
   else if(r4.k==='sub'&&!to4){nu={id:uid(),name:cur.name,done:!!cur.d,m:cur.m||'check',v:cur.v||0,tasks:[],grp:'',day:dayKey()};dest=S.today}
   if(!nu||!dest)return;nm=nm||cur.name;
   E.push({u:'res',at:vcArrOf(r4),i:i4,o:JSON.parse(JSON.stringify(cur))});r4.a.splice(i4,1);
   dest.push(nu);E.push({u:'rm',id:nu.id});more.forEach(function(u){dest.push(u);E.push({u:'rm',id:u.id})});
   Ds.push('перенесено «'+cur.name+'» в '+(to4?'«'+to4.o.name+'» ['+to4.o.id+'] (новый id ['+nu.id+'])':'задачи на сегодня'));n++}
  else if(x.op==='mv'){var fr=x.from,tt=x.to,dk0=dayKey(),yd=ds(new Date(Date.now()-6*36e5-864e5)),ids=Array.isArray(x.ids)&&x.ids.length?x.ids.map(String):null,src=fr==='later'?S.later:S.today,pick=src.filter(function(t){if(ids&&ids.indexOf(t.id)<0)return false;if(fr==='earlier')return t.day&&t.day<dk0&&!tdn(t);if(fr==='today')return t.day===dk0;if(fr==='done')return t.day===dk0&&tdn(t);return fr==='later'});
   if(tt!=='today'&&tt!=='earlier'&&tt!=='later')return;
   pick.forEach(function(t){var w=src===S.later?'l':'t',i=src.indexOf(t),od=t.day;
    if(tt==='later'){if(src===S.later)return;E.push({u:'bk',id:t.id,w:w,i:i,day:od==null?null:od});src.splice(src.indexOf(t),1);S.later.push(t);n++}
    else{var nd=tt==='today'?dk0:yd;if(src===S.later){E.push({u:'bk',id:t.id,w:w,i:i,day:od==null?null:od});S.later.splice(S.later.indexOf(t),1);t.day=nd;S.today.push(t);n++}else{if(t.day===nd)return;E.push({u:'bk',id:t.id,w:w,i:i,day:od==null?null:od});t.day=nd;n++}}});
   if(pick.length)Ds.push('перенесено задач: '+pick.length+' ('+fr+' → '+tt+')')}
  else if(x.op==='swap'){var ra=vcFindId(String(x.a||'')),rb=vcFindId(String(x.b||''));if(!ra||!rb||ra.a!==rb.a||ra.o===rb.o)return;var ia=ra.a.indexOf(ra.o),ib2=rb.a.indexOf(rb.o);if(ia<0||ib2<0)return;E.push({u:'ordr',at:vcArrOf(ra),ids:ra.a.map(function(y){return y.id})});ra.a[ia]=rb.o;ra.a[ib2]=ra.o;nm=nm||ra.o.name;Ds.push('поменял местами «'+ra.o.name+'» и «'+rb.o.name+'»');n++}
  else if(x.op==='order'){var ro=vcFindId(String(x.id||''));if(!ro)return;var ar=ro.a,io=ar.indexOf(ro.o);if(io<0)return;var tp2=io;
   if(x.pos==='first')tp2=0;else if(x.pos==='last')tp2=ar.length-1;else if(x.pos==='up')tp2=Math.max(0,io-1);else if(x.pos==='down')tp2=Math.min(ar.length-1,io+1);
   else if(x.pos==='before'||x.pos==='after'){var rr=vcFindId(String(x.ref||''));if(!rr||rr.a!==ar||rr.o===ro.o)return;var ir=ar.indexOf(rr.o);tp2=x.pos==='before'?(io<ir?ir-1:ir):(io<ir?ir:ir+1)}else return;
   if(tp2===io)return;E.push({u:'ordr',at:vcArrOf(ro),ids:ar.map(function(y){return y.id})});ar.splice(io,1);ar.splice(tp2,0,ro.o);nm=nm||ro.o.name;Ds.push('переставлено «'+ro.o.name+'» ('+x.pos+')');n++}
  else if(x.op==='dup'){var rd=vcFindId(String(x.id||''));if(!rd)return;var cp=JSON.parse(JSON.stringify(rd.o));(function rid(o){o.id=uid();(o.tasks||[]).forEach(rid);(o.stages||[]).forEach(rid)})(cp);rd.a.splice(rd.a.indexOf(rd.o)+1,0,cp);E.push({u:'rm',id:cp.id});nm=nm||cp.name;Ds.push('скопировано «'+cp.name+'» ['+cp.id+']');n++}
  else if(x.op==='newp'&&x.name){var np={id:uid(),name:String(x.name).slice(0,200),desc:'',dl:vcDl(x.dl),v:0,c:Date.now(),lc:Date.now(),notes:[],stages:(Array.isArray(x.stages)?x.stages:[]).slice(0,20).map(function(sn){return{id:uid(),name:String(sn).slice(0,200),m:'check',v:0,d:false,open:false,dl:'',c:Date.now(),tasks:[]}})};S.projects.push(np);E.push({u:'rm',id:np.id});nm=nm||np.name;Ds.push('создан проект «'+np.name+'» ['+np.id+']');n++}
  else if(x.op==='sec'&&x.name){var sps=(Array.isArray(x.stages)?x.stages:[]).map(function(i){return vcFindId(String(i))}).filter(function(r){return r&&r.k==='stage'}),spr=x.project?vcFindId(String(x.project)):null,sp2=(spr&&spr.k==='project')?spr.o:(sps[0]&&sps[0].p);if(!sp2)return;
   var sn=String(x.name).slice(0,120),om={};sp2.stages.forEach(function(z){if(z.sec)om[z.id]=z.sec});E.push({u:'secs',p:sp2.id,secs:sp2.secs?JSON.parse(JSON.stringify(sp2.secs)):null,m:om});
   sp2.secs=sp2.secs||[];var sx=sp2.secs.find(function(z){return z.name.toLowerCase()===sn.toLowerCase()});if(!sx){sx={id:uid(),name:sn,open:true};sp2.secs.push(sx)}
   sps.forEach(function(r){if(r.p===sp2)r.o.sec=sx.id});sp2.lc=Date.now();nm=nm||sp2.name;Ds.push('раздел «'+sn+'»'+(sps.length?': этапов '+sps.length:' создан'));n++}
  else if(x.op==='del'){var r3=vcFindId(String(x.id||''));if(r3){var i=r3.a.indexOf(r3.o);if(i>-1){nm=nm||r3.o.name;E.push({u:'res',at:vcArrOf(r3),i:i,o:JSON.parse(JSON.stringify(r3.o))});Ds.push('удалено «'+r3.o.name+'»');r3.a.splice(i,1);n++}}}})},'h_edit',[nm]);
 if(E.length){VH.unshift({e:E,d:Ds});VH=VH.slice(0,8);vcHSave()}
 toast(und&&n===und?T('vc_und'):pl?T('vc_pl',fmtD(pl)):n?T('vc_ed',n):T('vc_ednone'))}
function vcPill(h){var r=/<\/span>(<button class="fab)/;return h.indexOf('class="fabs"')<0||!r.test(h)?h:h.replace(r,'<span class="sep vs"></span>'+ib('vcrec','mic','data-ctl="1"',T('vc_ctl'))+'</span>$1')}
var _vcT=todayHtml;todayHtml=function(){return vcPill(_vcT.apply(this,arguments))};
var _vcP=projectView;projectView=function(p,ro){var h=_vcP.apply(this,arguments);return ro?h:vcPill(h)};
(function(){var A={ru:{vc_und:'Отменено',vc_pl:'Запланировано на {0}',vc_plan:'Запланировано'},en:{vc_und:'Undone',vc_pl:'Planned for {0}',vc_plan:'Planned'},uk:{vc_und:'Скасовано',vc_pl:'Заплановано на {0}',vc_plan:'Заплановано'}};for(var l in A)Object.assign(D[l],A[l])})();
var _vcC=calHtml;calHtml=function(){var h=_vcC.apply(this,arguments);try{var dk=dayKey(),l=S.today.filter(function(x){return x.day===CAL.sel&&x.day>dk&&!x.at&&!tdn(x)});if(!l.length)return h;var c='<div class="card"><h2 style="margin-bottom:6px;font-size:18px">'+T('vc_plan')+'</h2>'+l.map(function(x){var A='data-id="'+x.id+'"';return'<div class="ev"><span style="flex:1;min-width:0;text-align:left">'+esc(x.name)+'</span>'+ib('tdmove','tdin',A,T('to_today'))+ib('tddel','trash',A,T('delete'))+'</div>'}).join('')+'</div>',i;h=h.replace('<span class="muted">'+T('day_empty')+'</span>','');i=h.indexOf('<div class="card"><h2 style="margin-bottom:6px;font-size:18px">'+T('upc'));return i<0?h:h.slice(0,i)+c+h.slice(i)}catch(e){return h}};
