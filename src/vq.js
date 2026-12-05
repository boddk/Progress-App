/* vq: запись сохраняется на телефоне и сразу уходит на сервер, разбирается там в фоне; если не вышло, остаётся с кнопкой «Повторить» */
(function(){var A={
ru:{vq_run:'Разбираю запись',vq_up:'Отправляю запись',vq_fail:'Запись не обработана',vq_re:'Повторить',vq_x:'Удалить запись',vq_empty:'В записи не нашлось речи',vq_net:'нет связи с сервером',vq_srv:'сервер не ответил',vq_stt:'не распозналась речь',vq_busy:'сервис перегружен',vq_lim:'лимит голоса на сегодня исчерпан',vq_key:'не подключён ключ нейросети',vq_big:'запись слишком большая',vq_auth:'нужно войти в аккаунт',vq_sv:'Запись сохранена, её можно повторить'},
en:{vq_run:'Processing the recording',vq_up:'Sending the recording',vq_fail:'Recording not processed',vq_re:'Retry',vq_x:'Delete recording',vq_empty:'No speech found in the recording',vq_net:'no connection to the server',vq_srv:'the server did not answer',vq_stt:'speech was not recognised',vq_busy:'service is overloaded',vq_lim:'daily voice limit reached',vq_key:'AI key is not connected',vq_big:'recording is too big',vq_auth:'sign in needed',vq_sv:'Recording saved, you can retry it'},
uk:{vq_run:'Розбираю запис',vq_up:'Надсилаю запис',vq_fail:'Запис не оброблено',vq_re:'Повторити',vq_x:'Видалити запис',vq_empty:'У записі не знайшлося мовлення',vq_net:'немає зв’язку із сервером',vq_srv:'сервер не відповів',vq_stt:'не розпізналося мовлення',vq_busy:'сервіс перевантажений',vq_lim:'ліміт голосу на сьогодні вичерпано',vq_key:'не підключено ключ нейромережі',vq_big:'запис завеликий',vq_auth:'потрібно увійти в акаунт',vq_sv:'Запис збережено, його можна повторити'}};
['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
var VQM={},VQD=null,VQL=0;
function vqId(){return'v'+Date.now().toString(36)+Math.random().toString(36).slice(2,9)}
function vqDb(){return new Promise(function(res){if(VQD)return res(VQD);try{var r=indexedDB.open('progvq',1);r.onupgradeneeded=function(){r.result.createObjectStore('j',{keyPath:'id'})};r.onsuccess=function(){VQD=r.result;res(VQD)};r.onerror=function(){res(null)}}catch(e){res(null)}})}
function vqOp(f){return vqDb().then(function(db){return new Promise(function(res){if(!db)return res(null);try{var tx=db.transaction('j','readwrite'),out=f(tx.objectStore('j'));tx.oncomplete=function(){res(out&&out.result!==undefined?out.result:null)};tx.onerror=tx.onabort=function(){res(null)}}catch(e){res(null)}})})}
function vqPut(j){VQM[j.id]=j;var c=Object.assign({},j);delete c.lk;return vqOp(function(s){return s.put(c)})}
function vqDrop(id){delete VQM[id];return vqOp(function(s){return s.delete(id)})}
function vqLoad(){return vqOp(function(s){return s.getAll()}).then(function(a){(a||[]).forEach(function(j){if(!VQM[j.id]){j.lk=0;VQM[j.id]=j}})})}
function vqWhy(w){return T('vq_'+({net:'net',srv:'srv',stt:'stt',busy:'busy',lim:'lim',key:'key',big:'big',auth:'auth'}[w]||'srv'))}
function vqMine(){return Object.keys(VQM).map(function(k){return VQM[k]}).filter(function(j){return j&&(!j.u||j.u===ME)}).sort(function(a,b){return a.t-b.t})}
function vqUi(){var L=vqMine(),o=document.getElementById('vqc');if(!L.length){if(o)o.remove();return}
 if(!o){o=document.createElement('div');o.id='vqc';document.body.appendChild(o)}
 var h=L.slice(-3).map(function(j){var d=Math.max(1,j.dur||0),tm=Math.floor(d/60)+':'+('0'+d%60).slice(-2);
  if(j.st==='err')return'<div class="vqp er"><span class="vqt"><b>'+T('vq_fail')+'</b> '+tm+'<br><span class="muted small">'+vqWhy(j.why)+'</span></span><button class="vqb on" data-act="vqre" data-id="'+j.id+'">'+T('vq_re')+'</button><button class="vqb" data-act="vqx" data-id="'+j.id+'" title="'+T('vq_x')+'" aria-label="'+T('vq_x')+'">'+I('x',16)+'</button></div>';
  return'<div class="vqp"><span class="vsp"></span><span class="vqt">'+T(j.st==='up'?'vq_up':'vq_run')+'… '+tm+'</span></div>'}).join('');
 if(o.innerHTML!==h)o.innerHTML=h}
function vqB64(bl){return new Promise(function(res,rej){var r=new FileReader();r.onloadend=function(){res(String(r.result).split(',')[1]||'')};r.onerror=rej;r.readAsDataURL(bl)})}
function vqFail(j,why){j.st='err';j.why=why;return vqPut(j).then(vqUi)}
async function vqLock(j,f){if(j.lk)return;j.lk=1;try{await f()}finally{j.lk=0}}
function vqUp(j){return vqLock(j,async function(){
 j.st='up';j.why='';vqUi();var b64;try{b64=await vqB64(j.blob)}catch(e){return vqFail(j,'srv')}
 var o;try{o=await sb.functions.invoke('voice-job',{body:{jid:j.id,audio:b64,mime:j.mt,mode:j.ctx.mode==='fb'?'note':j.ctx.mode,dur:j.dur,now:j.now,stages:j.ctx.stages,tree:j.ctx.tree,hist:j.hist}})}catch(e){return vqFail(j,'net')}
 if(o.error){var m='';try{m=(await o.error.context.json()).error}catch(e){}return vqFail(j,m==='auth'?'auth':(o.error.name==='FunctionsFetchError'||!navigator.onLine)?'net':'srv')}
 if(o.data&&o.data.done)return vqFinish(j,o.data);
 j.st='run';j.t2=Date.now();await vqPut(j);vqUi();setTimeout(vqTick,1500)})}
function vqPoll(j){return vqLock(j,async function(){
 var o;try{o=await sb.functions.invoke('voice-job',{body:{poll:j.id}})}catch(e){return}
 if(o.error||!o.data)return;var d=o.data;
 if(d.st==='none'){j.lk=0;return vqUp(j)}
 if(d.st!=='done'){if(Date.now()-(j.t2||j.t)>240000)await vqFail(j,'srv');return}
 return vqFinish(j,d)})}
async function vqFinish(j,d){var r=d.res||{},m=r.error||'';
 if(d.code===200&&!m){await vqDrop(j.id);vqUi();try{await vcApplyRes(r,j.ctx)}catch(e){toast(T('vc_err'))}return}
 if(m==='empty'){await vqDrop(j.id);vqUi();toast(T('vq_empty'));return}
 await vqFail(j,m==='busy'?'busy':m==='limit'?'lim':m==='stt'?'stt':m==='no_key'?'key':m==='too_big'?'big':'srv')}
async function vqRetry(id){var j=VQM[id];if(!j||j.lk)return;await vqDrop(id);j.id=vqId();j.t2=0;j.tr=(j.tr||0)+1;await vqPut(j);vqUp(j)}
function vqTick(){if(typeof ME==='undefined'||!ME||!sb)return;if(!VQL){VQL=1;vqLoad().then(function(){VQL=2;vqUi()});return}if(VQL<2)return;
 vqMine().forEach(function(j){if(j.lk)return;if(j.st==='run')vqPoll(j);else if(j.st==='up')vqUp(j)});vqUi()}
setInterval(vqTick,3000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)vqTick()});
window.addEventListener('online',function(){vqMine().forEach(function(j){if(j.st==='err'&&j.why==='net')vqRetry(j.id)})});
var _vqS=vcSend;vcSend=function(blob,mt,ctx,dur){
 var j={id:vqId(),u:ME,blob:blob,mt:mt,ctx:{mode:ctx.mode,p:ctx.p,s:ctx.s,cal:ctx.cal,stages:ctx.stages,tree:ctx.tree},dur:dur,now:vcNow(),hist:ctx.mode==='edit'?vcHist():'',st:'up',t:Date.now()};
 return vqPut(j).then(function(){vqUi();return vqUp(j)})};
var _vqX=xAct;xAct=function(a,D2,b){
 if(a==='vqre'){var e=b&&b.closest?b.closest('[data-act=vqre]'):null;if(e)vqRetry(e.dataset.id);return 1}
 if(a==='vqx'){var e2=b&&b.closest?b.closest('[data-act=vqx]'):null;if(e2){vqDrop(e2.dataset.id).then(vqUi)}return 1}
 return _vqX.apply(this,arguments)};
var _vqR=render;render=function(){var r=_vqR.apply(this,arguments);try{vqUi()}catch(e){}return r};
