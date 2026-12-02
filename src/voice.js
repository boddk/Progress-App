/* ---- voice input via Edge Function voice-ai (Groq), developer mode for now ---- */
P.mic='<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>';
(function(){var A={ru:{vc_t:'Голос',vc_login:'Войди в аккаунт, чтобы пользоваться голосом',vc_mic:'Нет доступа к микрофону',vc_work:'Разбираю запись…',vc_nokey:'Голос ещё не подключён: нужен ключ нейросети',vc_err:'Не получилось разобрать запись',vc_n:'Добавлено: {0}',vc_lim:'Лимит записей на сегодня исчерпан'},en:{vc_t:'Voice',vc_login:'Sign in to use voice',vc_mic:'No access to the microphone',vc_work:'Processing the recording…',vc_nokey:'Voice is not connected yet: an AI key is needed',vc_err:'Could not process the recording',vc_n:'Added: {0}',vc_lim:'Daily voice limit reached'},uk:{vc_t:'Голос',vc_login:'Увійди в акаунт, щоб користуватися голосом',vc_mic:'Немає доступу до мікрофона',vc_work:'Розбираю запис…',vc_nokey:'Голос ще не підключено: потрібен ключ нейромережі',vc_err:'Не вдалося розібрати запис',vc_n:'Додано: {0}',vc_lim:'Ліміт записів на сьогодні вичерпано'}};for(var l in A)Object.assign(D[l],A[l])})();
var VR=null;
function vcAdd(h,act){return PR.dev?h.replace('<button class="icon on" data-act="'+act+'"',ib('vcrec','mic','',T('vc_t'))+'<button class="icon on" data-act="'+act+'"'):h}
var _cm37=composer;composer=function(){return vcAdd(_cm37.apply(this,arguments),'tdok')};
var _ia37=ideasHtml;ideasHtml=function(){return vcAdd(_ia37.apply(this,arguments),'idok')};
var _ar37=arow;arow=function(k,p,s){var h=_ar37(k,p,s);return k==='sadd'?vcAdd(h,'ok'):h};
async function vcSend(blob,mt,ctx,btn){toast(T('vc_work'));
 var b64=await new Promise(function(res){var r=new FileReader();r.onloadend=function(){res(String(r.result).split(',')[1]||'')};r.readAsDataURL(blob)});
 var out;try{out=await sb.functions.invoke('voice-ai',{body:{audio:b64,mime:mt,mode:ctx.mode,lang:PR.lang==='uk'?'uk':PR.lang==='en'?'en':'ru'}})}catch(e){toast(T('vc_err'));return}
 var d=out.data,er=out.error;
 if(er){var m='';try{var j=await er.context.json();m=j.error}catch(e){}toast(T(m==='no_key'?'vc_nokey':m==='limit'?'vc_lim':'vc_err'));return}
 var it=(d&&d.items)||[];if(!it.length){toast(T('vc_err'));return}
 if(ctx.mode==='today'){mut(function(){it.forEach(function(x){if(x.name)newItem({id:uid(),name:String(x.name),done:false,grp:'',day:dayKey()})})},'h_td',[it[0].name]);toast(T('vc_n',it.length))}
 else if(ctx.mode==='idea'){var x=it[0];mut(function(){idList().unshift({id:uid(),t:String(x.name||d.text).slice(0,200),n:String(x.note||''),g:Array.isArray(x.tags)?x.tags.slice(0,3).map(String):[],c:Date.now()})},'h_new',[x.name||'']);toast(T('vc_n',1))}
 else if(ctx.mode==='stages'){var pr=S.projects.find(function(p){return p.id===ctx.p});if(pr){mut(function(){it.forEach(function(x){if(x.name)pr.stages.push({id:uid(),name:String(x.name),m:'check',v:0,d:false,open:true,dl:'',c:Date.now(),tasks:[]})});pr.lc=Date.now()},'h_st',[it[0].name]);toast(T('vc_n',it.length))}}}
async function vcToggle(btn){
 if(VR){VR.stop();return}
 if(!ME||!sb){toast(T('vc_login'));return}
 var ain=btn.parentNode.querySelector('.ain'),a=ain&&ain.dataset.act,ctx={mode:a==='idin'?'idea':a==='sadd'?'stages':'today',p:ain&&ain.dataset.p};
 var st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast(T('vc_mic'));return}
 var mt=window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':'audio/webm',mr,ch=[];
 try{mr=new MediaRecorder(st,{mimeType:mt})}catch(e){mr=new MediaRecorder(st);mt=mr.mimeType||mt}
 VR=mr;mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};
 mr.onstop=function(){st.getTracks().forEach(function(t){t.stop()});VR=null;btn.classList.remove('on');clearTimeout(vcT);var bl=new Blob(ch,{type:mt});if(bl.size>1500)vcSend(bl,mt,ctx,btn)};
 mr.start();btn.classList.add('on');var vcT=setTimeout(function(){if(VR)VR.stop()},60000)}
var _xv37=xAct;xAct=function(a,D2,b){if(a==='vcrec'){var el=b&&b.closest?b.closest('[data-act=vcrec]'):null;vcToggle(el||document.querySelector('[data-act=vcrec]'));return 1}return _xv37.apply(this,arguments)};
