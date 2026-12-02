/* ---- voice input via Edge Function voice-ai (Groq), developer mode for now ---- */
P.mic='<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>';
(function(){var A={ru:{vc_t:'Голос',vc_login:'Войди в аккаунт, чтобы пользоваться голосом',vc_mic:'Нет доступа к микрофону',vc_work:'Разбираю запись…',vc_nokey:'Голос ещё не подключён: нужен ключ нейросети',vc_err:'Не получилось разобрать запись',vc_n:'Добавлено: {0}',vc_lim:'Лимит записей на сегодня исчерпан'},en:{vc_t:'Voice',vc_login:'Sign in to use voice',vc_mic:'No access to the microphone',vc_work:'Processing the recording…',vc_nokey:'Voice is not connected yet: an AI key is needed',vc_err:'Could not process the recording',vc_n:'Added: {0}',vc_lim:'Daily voice limit reached'},uk:{vc_t:'Голос',vc_login:'Увійди в акаунт, щоб користуватися голосом',vc_mic:'Немає доступу до мікрофона',vc_work:'Розбираю запис…',vc_nokey:'Голос ще не підключено: потрібен ключ нейромережі',vc_err:'Не вдалося розібрати запис',vc_n:'Додано: {0}',vc_lim:'Ліміт записів на сьогодні вичерпано'}};for(var l in A)Object.assign(D[l],A[l])})();
(function(){var A={ru:{vc_left:'Осталось записей: {0}',vc_own:'Без личного лимита',vc_gt:'Войти',vc_x:'Отменить',vc_ok:'Готово',vc_lt:'Голосовой ввод'},en:{vc_left:'Recordings left: {0}',vc_own:'No personal limit',vc_gt:'Sign in',vc_x:'Cancel',vc_ok:'Done',vc_lt:'Voice input'},uk:{vc_left:'Залишилось записів: {0}',vc_own:'Без особистого ліміту',vc_gt:'Увійти',vc_x:'Скасувати',vc_ok:'Готово',vc_lt:'Голосовий ввід'}};for(var l in A)Object.assign(D[l],A[l])})();
var VR=null,VX=null,VC_MAX=300;
function vcAdd(h,act){return h.replace('<button class="icon on" data-act="'+act+'"',ib('vcrec','mic','',T('vc_t'))+'<button class="icon on" data-act="'+act+'"')}
var _cm37=composer;composer=function(){return vcAdd(_cm37.apply(this,arguments),'tdok')};
var _ia37=ideasHtml;ideasHtml=function(){return vcAdd(_ia37.apply(this,arguments),'idok')};
var _ar37=arow;arow=function(k,p,s){var h=_ar37(k,p,s);return(k==='sadd'||k==='tadd')?vcAdd(h,'ok'):h};
function vcSubs(a,k){return(Array.isArray(a)?a:[]).filter(function(x){return x&&x.name}).slice(0,15).map(function(x){var o={id:uid(),name:String(x.name).slice(0,200),m:x.kind==='slider'?'slider':'check',d:false,v:0};if(k)o.dl='';return o})}
function vcLeft(n){var q=document.getElementById('vcq');if(q&&n!=null)q.textContent=n==='own'?T('vc_own'):T('vc_left',n)}
async function vcQuota(){try{var o=await sb.functions.invoke('voice-ai',{body:{quota:1}});var d=o.data;if(d)vcLeft(d.owner?'own':d.left)}catch(e){}}
async function vcSend(blob,mt,ctx){toast(T('vc_work'));
 var b64=await new Promise(function(res){var r=new FileReader();r.onloadend=function(){res(String(r.result).split(',')[1]||'')};r.readAsDataURL(blob)});
 var out;try{out=await sb.functions.invoke('voice-ai',{body:{audio:b64,mime:mt,mode:ctx.mode}})}catch(e){toast(T('vc_err'));return}
 var d=out.data,er=out.error;
 if(er){var m='';try{var j=await er.context.json();m=j.error}catch(e){}toast(T(m==='no_key'?'vc_nokey':m==='limit'?'vc_lim':'vc_err'));return}
 var it=(d&&d.items)||[];if(!it.length){toast(T('vc_err'));return}
 var tl=d.left!=null?' · '+T('vc_left',d.left):'';
 if(ctx.mode==='today'){mut(function(){it.forEach(function(x){if(x.name)newItem({id:uid(),name:String(x.name).slice(0,200),done:false,m:x.kind==='slider'?'slider':'check',tasks:vcSubs(x.sub),grp:'',day:dayKey()})})},'h_td',[it[0].name]);toast(T('vc_n',it.length)+tl)}
 else if(ctx.mode==='idea'){var x=it[0];mut(function(){idList().unshift({id:uid(),t:String(x.name||d.text).slice(0,200),n:String(x.note||''),g:Array.isArray(x.tags)?x.tags.slice(0,3).map(String):[],c:Date.now()})},'h_new',[x.name||'']);toast(T('vc_n',1)+tl)}
 else if(ctx.mode==='stages'){var pr=S.projects.find(function(p){return p.id===ctx.p});if(pr){mut(function(){it.forEach(function(x){if(x.name)pr.stages.push({id:uid(),name:String(x.name).slice(0,200),m:x.kind==='slider'?'slider':'check',v:0,d:false,open:true,dl:'',c:Date.now(),tasks:vcSubs(x.sub,1)})});pr.lc=Date.now()},'h_st',[it[0].name]);toast(T('vc_n',it.length)+tl)}}
 else if(ctx.mode==='tasks'){var f=find({dataset:{p:ctx.p,s:ctx.s}});if(f.p&&f.s){mut(function(){it.forEach(function(x){if(x.name)f.s.tasks.push({id:uid(),name:String(x.name).slice(0,200),m:x.kind==='slider'?'slider':'check',v:0,d:false,dl:''})});f.p.lc=Date.now()},'h_st',[it[0].name]);toast(T('vc_n',it.length)+tl)}}}
function vcLogin(){modal('<h2>'+T('vc_lt')+'</h2><p class="muted" style="margin:8px 28px 14px 0">'+T('vc_login')+'</p><button class="icon on" data-act="vcgo" title="'+T('vc_gt')+'" style="width:auto;padding:0 18px">'+T('vc_gt')+'</button>')}
function vcStop(send){if(!VX)return;VX.send=!!send;if(VR&&VR.state!=='inactive')VR.stop();else vcEnd()}
function vcEnd(){document.body.classList.remove('vrecing');var o=document.getElementById('vrec');if(o)o.remove();if(VX){clearInterval(VX.iv);clearTimeout(VX.to);try{VX.st.getTracks().forEach(function(t){t.stop()})}catch(e){}try{VX.ac.close()}catch(e){}}VX=null;VR=null}
function vcDraw(){var c=document.getElementById('vcv');if(!c||!VX)return;var w=c.clientWidth,h=c.clientHeight,r=window.devicePixelRatio||1;if(c.width!==w*r){c.width=w*r;c.height=h*r}var g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);var col=getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()||'#2dd4a0',mu=getComputedStyle(document.documentElement).getPropertyValue('--mu').trim()||'#888',step=6,n=Math.floor(w/step),L=VX.lv;while(L.length<n)L.unshift(0);if(L.length>n)L.splice(0,L.length-n);
 for(var i=0;i<n;i++){var v=L[i],x=i*step+3;if(v<.06){g.fillStyle=mu;g.globalAlpha=.6;g.beginPath();g.arc(x,h/2,1.4,0,7);g.fill()}else{var bh=Math.max(4,Math.min(h-2,v*h*1.6));g.fillStyle=col;g.globalAlpha=1;g.fillRect(x-1.5,(h-bh)/2,3,bh)}}
 var s=Math.floor((Date.now()-VX.t0)/1000),t=document.getElementById('vct'),rem=Math.max(0,VC_MAX-s);if(t){t.textContent=Math.floor(rem/60)+':'+('0'+rem%60).slice(-2);t.classList.toggle('lo',rem<=30)}}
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
 mr.onstop=function(){var snd=VX&&VX.send;vcEnd();var bl=new Blob(ch,{type:mt});if(snd&&bl.size>1500)vcSend(bl,mt,ctx)};
 mr.start();VX.to=setTimeout(function(){vcStop(true)},VC_MAX*1000)}
var _xv37=xAct;xAct=function(a,D2,b){
 if(a==='vcrec'){var el=b&&b.closest?b.closest('[data-act=vcrec]'):null;vcStart(el||document.querySelector('[data-act=vcrec]'));return 1}
 if(a==='vcx'){vcStop(false);return 1}
 if(a==='vcok'){vcStop(true);return 1}
 if(a==='vcgo'){closeM();setSec('me');return 1}
 return _xv37.apply(this,arguments)};
