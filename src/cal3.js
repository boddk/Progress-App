/* ===== 2.1 · повторяющиеся напоминания, пуши событий, голос, кнопка голоса в «Идеях» ===== */
(function(){var A={
ru:{c2_rh:'Пуш каждые несколько часов или каждый день, например зарядка раз в 2 часа.',c2_np:'Пуши выключены: напоминания будут показываться только внутри приложения. Включить можно в настройках.',c2_rem:'Пока нет напоминаний',c2_rnw:'Новое напоминание',c2_rnm:'Что напомнить',c2_ev:'Каждые',c2_um:'мин',c2_uh:'ч',c2_ud:'дн',c2_tm:'Минуты',c2_th:'Часы',c2_td:'Дни',c2_tw:'Дни недели',c2_fr:'С',c2_tt:'до',c2_at:'В',c2_st:'С даты',c2_en:'До даты',c2_ps:'Быстро',c2_p1:'Каждые 2 часа',c2_p2:'Каждый час',c2_p3:'Каждый день',c2_p4:'По будням',c2_wdl:'Дни',c2_s_m:'Каждые {0} мин, {1}–{2}',c2_s_h1:'Каждый час, {0}–{1}',c2_s_h:'Каждые {0} ч, {1}–{2}',c2_s_d1:'Каждый день в {0}',c2_s_d:'Каждые {0} дн. в {1}',c2_s_w:'{0} в {1}',c2_rok:'Напоминание сохранено',c2_bk:'Назад'},
en:{c2_rh:'A push every few hours or every day, for example a stretch break every 2 hours.',c2_np:'Pushes are off: reminders will only show inside the app. You can turn them on in settings.',c2_rem:'No reminders yet',c2_rnw:'New reminder',c2_rnm:'What to remind',c2_ev:'Every',c2_um:'min',c2_uh:'h',c2_ud:'days',c2_tm:'Minutes',c2_th:'Hours',c2_td:'Days',c2_tw:'Weekdays',c2_fr:'From',c2_tt:'to',c2_at:'At',c2_st:'From date',c2_en:'Until date',c2_ps:'Quick',c2_p1:'Every 2 hours',c2_p2:'Every hour',c2_p3:'Every day',c2_p4:'Weekdays',c2_wdl:'Days',c2_s_m:'Every {0} min, {1}–{2}',c2_s_h1:'Every hour, {0}–{1}',c2_s_h:'Every {0} h, {1}–{2}',c2_s_d1:'Every day at {0}',c2_s_d:'Every {0} days at {1}',c2_s_w:'{0} at {1}',c2_rok:'Reminder saved',c2_bk:'Back'},
uk:{c2_rh:'Пуш кожні кілька годин або щодня, наприклад розминка раз на 2 години.',c2_np:'Пуші вимкнені: нагадування показуватимуться лише в застосунку. Увімкнути можна в налаштуваннях.',c2_rem:'Поки немає нагадувань',c2_rnw:'Нове нагадування',c2_rnm:'Що нагадати',c2_ev:'Кожні',c2_um:'хв',c2_uh:'год',c2_ud:'дн',c2_tm:'Хвилини',c2_th:'Години',c2_td:'Дні',c2_tw:'Дні тижня',c2_fr:'З',c2_tt:'до',c2_at:'О',c2_st:'З дати',c2_en:'До дати',c2_ps:'Швидко',c2_p1:'Кожні 2 години',c2_p2:'Щогодини',c2_p3:'Щодня',c2_p4:'У будні',c2_wdl:'Дні',c2_s_m:'Кожні {0} хв, {1}–{2}',c2_s_h1:'Щогодини, {0}–{1}',c2_s_h:'Кожні {0} год, {1}–{2}',c2_s_d1:'Щодня о {0}',c2_s_d:'Кожні {0} дн. о {1}',c2_s_w:'{0} о {1}',c2_rok:'Нагадування збережено',c2_bk:'Назад'}};
for(var l in A)Object.assign(D[l],A[l])})();
/* ---- расчёт времён срабатывания повторяющегося напоминания ---- */
function repTimes(r,from,to,cap){var out=[],d=new Date(from.getFullYear(),from.getMonth(),from.getDate());cap=cap||60;
 for(;d<=to&&out.length<cap;d.setDate(d.getDate()+1)){var s=ds(d),ts=[];if(r.s&&s<r.s)continue;if(r.e&&s>r.e)continue;
  var wd=r.wd||[],ok=!wd.length||wd.indexOf(d.getDay())>-1;
  if(r.u==='h'||r.u==='m'){if(!ok)continue;var a=m2(r.f||'09:00'),b=m2(r.t||'21:00'),st=(r.u==='h'?60:1)*Math.max(1,r.k||1);if(b<a)b=a;for(var m=a;m<=b;m+=st)ts.push(m)}
  else if(r.u==='d'){var df=c2dif(s,r.s||s);if(df<0||df%Math.max(1,r.k||1))continue;ts.push(m2(r.f||'09:00'))}
  else if(r.u==='w'){if(!ok)continue;ts.push(m2(r.f||'09:00'))}
  ts.forEach(function(m){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate(),Math.floor(m/60),m%60);if(x>from&&x<=to&&out.length<cap)out.push(x)})}
 return out}
function rpSum(r){var wd=r.wd||[],all=!wd.length||wd.length===7,wn=[1,2,3,4,5,6,0].filter(function(x){return wd.indexOf(x)>-1}).map(function(x){return c2wd(x)}).join(', ');
 if(r.u==='d')return r.k>1?T('c2_s_d',r.k,r.f):T('c2_s_d1',r.f);
 if(r.u==='w')return T('c2_s_w',all?T('c2_pd'):wn,r.f);
 var s=r.u==='m'?T('c2_s_m',r.k,r.f,r.t):(r.k>1?T('c2_s_h',r.k,r.f,r.t):T('c2_s_h1',r.f,r.t));return s+(all?'':' · '+wn)}
function c2pb(e,s){var r=+e.rm,p;if(e.at){p=r===0?T('c2_now'):r>=1440?T('c2_tmr')+' · '+e.at:T('c2_in',(r>=60?(r/60)+' '+T('tm_h'):r+' '+T('tm_min')))+' · '+e.at}else p=r>=1440?T('c2_tmr'):T('c2_tdy');if(e.pl)p+=' · '+e.pl;return p}
/* все срабатывания (события и повторы) в окне (from, to] */
function c2fl(from,to){var out=[],days=Math.ceil((to-from)/864e5)+1;
 (S.ev||[]).forEach(function(e){if(!(+e.rm>=0))return;var n=0,s0=ds(from);for(var k=-1;k<=days+1&&n<20;k++){var s=c2add(s0,k);if(!evStarts(e,s))continue;
  var t=new Date(new Date(s+'T'+(e.at||'09:00')+':00').getTime()-(e.at?+e.rm*6e4:(+e.rm>=1440?864e5:0)));if(t>from&&t<=to){out.push({k:'ev|'+e.id+'|'+s+'|'+e.rm+'|'+(e.at||''),t:t,title:e.n,body:c2pb(e,s)});n++}}});
 (S.rep||[]).forEach(function(r){if(r.off)return;var rt=new Date(Math.min(to.getTime(),from.getTime()+((r.u==='h'||r.u==='m')?3:14)*864e5));repTimes(r,from,rt,60).forEach(function(t){out.push({k:'rp|'+r.id+'|'+t.getTime(),t:t,title:r.n,body:rpSum(r)})})});
 return out}
/* ---- пуши: своя очередь, виды ev и rp ---- */
var EPT;function evPush(){clearTimeout(EPT);EPT=setTimeout(async function(){try{if(!PR.nt||!PR.user||!sb||!ME)return;var now=new Date(),list=c2fl(now,new Date(now.getTime()+45*864e5)).sort(function(a,b){return a.t-b.t}).slice(0,400),want={};list.forEach(function(x){want[x.k]=x});
 var ex=(await sb.from('pushq').select('id,k,title,body,fire_at').eq('to_user',ME).in('kind',['ev','rp']).eq('sent',false).limit(2000)).data||[],seen={},del=[];
 ex.forEach(function(e){var w=want[e.k];if(!w||seen[e.k]||e.body!==w.body||e.title!==w.title||new Date(e.fire_at).getTime()!==w.t.getTime())del.push(e.id);else seen[e.k]=1});
 for(var i=0;i<del.length;i+=100)await sb.from('pushq').delete().in('id',del.slice(i,i+100));
 var ins=list.filter(function(x){if(seen[x.k])return false;seen[x.k]=1;return true}).map(function(x){return{to_user:ME,from_user:ME,kind:x.k.slice(0,2),k:x.k,title:x.title,body:x.body,fire_at:x.t.toISOString()}});
 for(var j=0;j<ins.length;j+=100)await sb.from('pushq').insert(ins.slice(j,j+100))}catch(e){}},5000)}
var _sv21=save;save=function(){_sv21.apply(this,arguments);if(PR.nt)evPush()};
addEventListener('load',function(){setTimeout(function(){if(PR.nt)evPush()},6000)});
/* ---- без пушей: напоминания внутри открытого приложения ---- */
var CTK=Date.now();setInterval(function(){try{var now=Date.now(),from=new Date(CTK),to=new Date(now);CTK=now;if(PR.nt&&PR.user&&ME)return;
 c2fl(from,to).forEach(function(x){try{nfAdd('ev',x.title,x.body,x.k)}catch(e){}if(!(typeof dndNow==='function'&&dndNow()))toast(x.title+' · '+x.body)})}catch(e){}},20000);
/* ---- менеджер повторяющихся напоминаний ---- */
function rpMgr(){var L=S.rep||[],h='<h2 style="margin:0 30px 6px 0">'+T('c2_rps')+'</h2><p class="muted small" style="margin:0 0 8px">'+T('c2_rh')+'</p>';
 if(!PR.nt)h+='<p class="small" style="color:var(--ac);margin:0 0 8px">'+T('c2_np')+'</p>';
 L.forEach(function(r){h+='<div class="setrow"><span data-act="c2ropen" data-id="'+r.id+'" style="flex:1;min-width:0;cursor:pointer"><b>'+esc(r.n)+'</b><div class="muted small">'+esc(rpSum(r))+'</div></span><button class="sw'+(r.off?'':' on')+'" data-act="c2rtog" data-id="'+r.id+'"></button></div>'});
 if(!L.length)h+='<div class="muted" style="padding:10px 0">'+T('c2_rem')+'</div>';
 return h+'<button class="btn pri" data-act="c2rnew" style="margin-top:12px;width:100%">'+I('plus',18)+' '+T('c2_rnw')+'</button>'}
function rpDraft(o){return Object.assign({i0:'',n:'',u:'h',k:2,f:'09:00',t:'21:00',wd:[],s:dayKey(),e:'',off:0},o||{})}
function rpEd(){var r=UI.rpd,u=r.u,h='<h2 style="margin:0 30px 6px 0">'+T(r.i0?'c2_ed':'c2_rnw')+'</h2><input class="fi" id="c2rn" value="'+esc(r.n)+'" placeholder="'+esc(T('c2_rnm'))+'" autocomplete="off" style="margin:8px 0 6px;font-size:17px">';
 if(!r.i0)h+='<div class="muted small">'+T('c2_ps')+'</div>'+c2chips('c2rpre',[[1,T('c2_p1')],[2,T('c2_p2')],[3,T('c2_p3')],[4,T('c2_p4')]],'');
 h+=c2chips('c2ru',[['m',T('c2_tm')],['h',T('c2_th')],['d',T('c2_td')],['w',T('c2_tw')]],u);
 if(u!=='w')h+='<div class="c2r"><span class="c2l" style="width:auto">'+T('c2_ev')+'</span><input type="number" inputmode="numeric" class="fi" id="c2rk" min="1" max="999" value="'+r.k+'" style="width:84px"><span class="muted">'+T(u==='m'?'c2_um':u==='h'?'c2_uh':'c2_ud')+'</span></div>';
 if(u==='m'||u==='h')h+='<div class="c2r"><span class="c2l">'+T('c2_fr')+'</span><input type="time" class="fi" id="c2rf" value="'+r.f+'"><span class="muted">'+T('c2_tt')+'</span><input type="time" class="fi" id="c2rt" value="'+r.t+'"></div>';
 else h+='<div class="c2r"><span class="c2l">'+T('c2_at')+'</span><input type="time" class="fi" id="c2rf" value="'+r.f+'"></div>';
 if(u!=='d')h+='<div class="muted small">'+T('c2_wdl')+'</div><div class="c2p">'+[1,2,3,4,5,6,0].map(function(x){return'<button class="chp'+(r.wd.indexOf(x)>-1?' on':'')+'" data-act="c2rwd" data-v="'+x+'">'+c2wd(x)+'</button>'}).join('')+'</div>';
 h+='<div class="c2r"><span class="c2l" style="width:auto">'+T('c2_st')+'</span><input type="date" class="fi" id="c2rs" value="'+(r.s||'')+'"><span class="muted">'+T('c2_tt')+'</span><input type="date" class="fi" id="c2re" value="'+(r.e||'')+'"></div>';
 return h+'<div style="display:flex;gap:8px;margin-top:10px"><button class="btn" data-act="c2rbk" title="'+esc(T('c2_bk'))+'">'+I('back',18)+'</button><button class="btn pri" data-act="c2rsv" style="flex:1">'+I('check',18)+' '+T('c2_sv')+'</button>'+(r.i0?'<button class="btn" data-act="c2rdl" title="'+esc(T('c2_dl'))+'">'+I('trash',18)+'</button>':'')+'</div>'}
function rpRead(){var r=UI.rpd;if(!r)return;var g=function(i){var x=document.getElementById(i);return x?x.value:null},v;
 if((v=g('c2rn'))!==null)r.n=v;if((v=g('c2rk'))!==null&&v)r.k=Math.max(1,Math.min(999,Math.round(+v)||1));if((v=g('c2rf'))!==null&&v)r.f=v;if((v=g('c2rt'))!==null&&v)r.t=v;if((v=g('c2rs'))!==null)r.s=v;if((v=g('c2re'))!==null)r.e=v}
var RPP={1:{u:'h',k:2,f:'09:00',t:'21:00',wd:[]},2:{u:'h',k:1,f:'09:00',t:'21:00',wd:[]},3:{u:'d',k:1,f:'09:00',wd:[]},4:{u:'w',k:1,f:'09:00',wd:[1,2,3,4,5]}};
var _xc3=xAct;xAct=function(a,D2,b){
 switch(a){
 case'c2rps':modal(rpMgr());return 1;
 case'c2rnew':UI.rpd=rpDraft();modalUpd(rpEd());return 1;
 case'c2ropen':var r0=(S.rep||[]).find(function(x){return x.id===D2.id});if(r0){UI.rpd=rpDraft({i0:r0.id,n:r0.n,u:r0.u,k:r0.k,f:r0.f,t:r0.t||'21:00',wd:(r0.wd||[]).slice(),s:r0.s||'',e:r0.e||'',off:r0.off||0});modalUpd(rpEd())}return 1;
 case'c2rtog':var r1=(S.rep||[]).find(function(x){return x.id===D2.id});if(r1){mut(function(){r1.off=r1.off?0:1},'h_edit');modalUpd(rpMgr())}return 1;
 case'c2rpre':rpRead();Object.assign(UI.rpd,JSON.parse(JSON.stringify(RPP[D2.v])));modalUpd(rpEd());return 1;
 case'c2ru':rpRead();UI.rpd.u=D2.v;if(D2.v==='m'&&UI.rpd.k<5)UI.rpd.k=30;if(D2.v==='w'&&!UI.rpd.wd.length)UI.rpd.wd=[1,2,3,4,5];modalUpd(rpEd());return 1;
 case'c2rwd':rpRead();var w=UI.rpd.wd,i=w.indexOf(+D2.v);if(i>-1)w.splice(i,1);else w.push(+D2.v);modalUpd(rpEd());return 1;
 case'c2rbk':modalUpd(rpMgr());return 1;
 case'c2rsv':rpRead();var q=UI.rpd;if(!q.n.trim()){toast(T('c2_nr'));var ni=document.getElementById('c2rn');if(ni)ni.focus();return 1}
  var o={id:q.i0||uid(),n:q.n.trim().slice(0,200),u:q.u,k:q.u==='w'?1:(q.u==='m'?Math.max(5,q.k):q.k),f:q.f||'09:00',t:q.t||'21:00',wd:q.u==='d'?[]:q.wd.slice(),s:q.s||dayKey(),e:q.e&&q.e>=(q.s||'')?q.e:'',off:q.off?1:0};
  if(o.u==='w'&&!o.wd.length)o.wd=[1,2,3,4,5,6,0];
  mut(function(){var k=S.rep.findIndex(function(x){return x.id===o.id});if(k>-1)S.rep[k]=o;else S.rep.push(o)},'h_edit');UI.rpd=null;modalUpd(rpMgr());toast(T('c2_rok'));return 1;
 case'c2rdl':var id=UI.rpd&&UI.rpd.i0;if(id)mut(function(){S.rep=S.rep.filter(function(x){return x.id!==id})},'h_edit');UI.rpd=null;modalUpd(rpMgr());return 1}
 return _xc3(a,D2,b)};
/* ---- голос: события и повторы ---- */
function vcCal(it,ctx){var rest=[],evs=[],reps=[],dk=dayKey(),base=ctx&&ctx.cal&&CAL.sel?CAL.sel:dk,ne=0,nr=0,first='';
 it.forEach(function(x){if(x.rep&&typeof x.rep==='object')reps.push(x);else if(x.ev)evs.push(x);else rest.push(x)});
 if(evs.length||reps.length)mut(function(){
  evs.forEach(function(x){var d=vcDl(x.day)||base,e=vcDl(x.end),at=vcT(x.at),to=vcT(x.to),rp='dwmy'.indexOf(String(x.repeat||'x'))>-1?String(x.repeat):'',rm=(x.rm===''||x.rm==null)?(at?30:0):+x.rm;if(!(rm>=-1))rm=at?30:0;if(!at&&[-1,0,1440].indexOf(rm)<0)rm=0;
   var multi=e&&e>d;if(!first)first=d;S.ev.push({id:uid(),n:String(x.name||'').slice(0,200)||T('c2_ed'),d:d,e:multi?e:'',at:at,to:at&&to&&(multi||to>at)?to:'',pl:String(x.place||'').slice(0,200),nt:String(x.note||'').slice(0,2000),c:S.ev.length%EVC.length,rm:rm,rp:rp,ru:''});ne++});
  reps.forEach(function(x){var q=x.rep,u='mhdw'.indexOf(String(q.u||'x'))>-1?String(q.u):'h',k=Math.max(1,Math.min(999,Math.round(+q.k)||1));if(u==='m'&&k<5)k=5;if(u==='w')k=1;
   var wd=Array.isArray(q.wd)?q.wd.map(Number).filter(function(z){return z>=0&&z<=6}):[];if(u==='w'&&!wd.length)wd=[1,2,3,4,5,6,0];if(u==='d')wd=[];
   S.rep.push({id:uid(),n:String(x.name||'').slice(0,200)||T('c2_rps'),u:u,k:k,f:vcT(q.f)||'09:00',t:vcT(q.t)||'21:00',wd:wd,s:dk,e:'',off:0});nr++})},'h_new',[((evs[0]||reps[0]).name)||'']);
 if(ctx&&ctx.cal&&base>dk)rest.forEach(function(x){if(!x.day)x.day=base});
 var m=[];if(ne)m.push(T('c2_vn',ne));if(nr)m.push(T('c2_vr',nr));
 if(first&&sec==='cal'){CAL.sel=first;c2sync();render()}
 return{rest:rest,msg:m.join(' · ')}}
/* ---- кнопка голоса прямо в «Идеях» ---- */
var _id21=ideasHtml;ideasHtml=function(){var h=_id21.apply(this,arguments),m='<div class="fabs"><button class="fab';return h.indexOf(m)<0?h:h.replace(m,'<div class="fabs"><span class="pill">'+ib('vcrec','mic','data-idea="1"',T('vc_t'))+'</span><button class="fab')};
/* ---- после регистрации: сразу список всех людей и «Добавить в друзья» ---- */
(function(){var A={ru:{fob_t:'Добавь друзей',fob_p:'Это все, кто уже в Progress. Отправь заявку, и вы сможете делиться прогрессом и видеть друг друга в реальном времени.',fob_ok:'Готово',fob_e:'Пока здесь больше никого нет. Друзья появятся, когда зарегистрируются.'},en:{fob_t:'Add friends',fob_p:'Everyone who is already in Progress. Send a request to share progress and see each other in real time.',fob_ok:'Done',fob_e:'No one else is here yet. Friends will show up when they sign up.'},uk:{fob_t:'Додай друзів',fob_p:'Це всі, хто вже в Progress. Надішли заявку, і ви зможете ділитися прогресом та бачити одне одного в реальному часі.',fob_ok:'Готово',fob_e:'Поки тут більше нікого немає. Друзі з’являться, коли зареєструються.'}};for(var l in A)Object.assign(D[l],A[l])})();
function fobHtml(){var h='<div data-fob="1"><h2 style="margin:0 30px 8px 0">'+T('fob_t')+'</h2><p class="muted" style="margin:0 0 12px">'+T('fob_p')+'</p><div style="max-height:46vh;overflow:auto">';
 h+=FU.length?FU.map(function(u){var b=u.st==='friend'?ib('fno','x','data-id="'+u.id+'"',T('remove_fr')):u.st==='in'?ib('facc','check','data-id="'+u.id+'"',T('accept'),'on'):u.st==='out'?ib('fno','x','data-id="'+u.id+'"',T('cancel_req')):ib('fask','userp','data-id="'+u.id+'"',T('send_req'));
  return'<div class="setrow"><span style="display:flex;align-items:center;flex:1;min-width:0">'+av(u.name,1,u.photo)+'<div style="flex:1;min-width:0;margin-left:10px"><div style="overflow-wrap:anywhere">'+esc(u.name)+'</div><div class="muted small" style="overflow-wrap:anywhere">@'+esc(u.un||u.id)+' · '+T('st_'+u.st)+'</div></div></span><span style="display:flex;flex:none">'+b+'</span></div>'}).join(''):'<div class="muted">'+T('fob_e')+'</div>';
 return h+'</div><button class="btn pri" data-act="fobx" style="width:100%;margin-top:12px">'+T('fob_ok')+'</button></div>'}
async function fOnb(){try{await loadFriends(true)}catch(e){}if(!FU.length)return;modal(fobHtml())}
var _cf21=cloudFr;cloudFr=async function(){var r=await _cf21.apply(this,arguments);if(document.querySelector('#modal [data-fob]'))modalUpd(fobHtml());else if(document.querySelector('#modal [data-nu]')&&UI.nul)modalUpd(nuHtml(FU.filter(function(u){return UI.nul.indexOf(u.id)>-1})));return r};
var _xfo=xAct;xAct=function(a,D2,b){if(a==='fobx'){closeM();return 1}return _xfo.apply(this,arguments)};
/* ---- только для владельца: кто новый зарегистрировался ---- */
(function(){var A={ru:{nu_t:'Новый пользователь',nu_t2:'Новые пользователи',nu_p:'Профиль',nu_ok:'Понятно'},en:{nu_t:'New user',nu_t2:'New users',nu_p:'Profile',nu_ok:'Got it'},uk:{nu_t:'Новий користувач',nu_t2:'Нові користувачі',nu_p:'Профіль',nu_ok:'Зрозуміло'}};for(var l in A)Object.assign(D[l],A[l])})();
function nuHtml(l){UI.nul=l.map(function(u){return u.id});return'<div data-nu="1"><h2 style="margin:0 30px 12px 0">'+T(l.length>1?'nu_t2':'nu_t')+'</h2><div style="max-height:46vh;overflow:auto">'+l.map(function(u){return'<div class="setrow"><span style="display:flex;align-items:center;flex:1;min-width:0">'+av(u.name,1,u.photo)+'<div style="flex:1;min-width:0;margin-left:10px"><div style="overflow-wrap:anywhere">'+esc(u.name)+'</div><div class="muted small" style="overflow-wrap:anywhere">@'+esc(u.un||u.id)+' · '+T('st_'+u.st)+'</div></div></span><span style="display:flex;flex:none">'+(u.st==='none'?ib('fask','userp','data-id="'+u.id+'"',T('send_req')):u.st==='in'?ib('facc','check','data-id="'+u.id+'"',T('accept'),'on'):'')+ib('nup','users','data-id="'+u.id+'"',T('nu_p'))+'</span></div>'}).join('')+'</div><button class="btn pri" data-act="fobx" style="width:100%;margin-top:12px">'+T('nu_ok')+'</button></div>'}
var _lf21=loadFriends;loadFriends=async function(){var r=await _lf21.apply(this,arguments);try{
 if(!PR.user||PR.user.un!=='boddm'||!FU.length)return r;
 var ids=FU.map(function(u){return u.id});
 if(!Array.isArray(PR.nuSeen)){PR.nuSeen=ids;sp();return r}
 var nw=FU.filter(function(u){return PR.nuSeen.indexOf(u.id)<0});
 if(nw.length){PR.nuSeen=ids;PR.nf=PR.nf||[];nw.forEach(function(u){PR.nf.unshift({t:'newu',u:u.id,ti:u.name,b:'@'+(u.un||u.id),ts:new Date().toISOString()})});PR.nf=PR.nf.slice(0,60);sp();try{nfBadge()}catch(e){}if(!document.querySelector('#modal .dlg'))modal(nuHtml(nw))}
 }catch(e){}return r};
var _xnu=xAct;xAct=function(a,D2,b){if(a==='nuo'){var u0=FU.find(function(x){return x.id===D2.id});if(u0){closeM();modal(nuHtml([u0]))}return 1}if(a==='nup'){closeM();var u=FU.find(function(x){return x.id===D2.id});if(u){UI.fq=u.un||'';UI.fsec='u'}setSec('me');return 1}return _xnu.apply(this,arguments)};
/* ---- «Друзья»: компактные кнопки иконками, если не хватает места; попроситься в фокус; уведомление о старте фокуса друга ---- */
(function(){var A={ru:{fc_ask:'Попроситься в фокус',fc_askm:'Можно к тебе в фокус? 🙌',fc_asks:'Запрос отправлен',fc_strt:'начал фокус-сессию'},en:{fc_ask:'Ask to join focus',fc_askm:'Can I join your focus? 🙌',fc_asks:'Request sent',fc_strt:'started a focus session'},uk:{fc_ask:'Попроситися у фокус',fc_askm:'Можна до тебе у фокус? 🙌',fc_asks:'Запит надіслано',fc_strt:'почав фокус-сесію'}};for(var l in A)Object.assign(D[l],A[l])})();
var _db21=dmBtn;dmBtn=function(f){var h=_db21.apply(this,arguments);return h.replace(' '+T('dm_t'),' <span class="tx2">'+T('dm_t')+'</span>')};
var _fb21=fcBadge;fcBadge=function(id){var h=_fb21.apply(this,arguments);if(!h)return h;
 [T('fc_in'),T('fc_call')].forEach(function(w){h=h.replace('</svg> '+esc(w)+' · ','</svg> <span class="tx2">'+esc(w)+' · </span>')});
 try{var q9=FCF[id],can=!FC&&q9&&q9._d;if(fcAct(id)&&!(q9&&q9._d))h+=ib('fcask','users','data-id="'+id+'"',T('fc_ask'));if(fcAct(id)&&q9&&h.indexOf('class="fcb"')>-1)h=h.replace('<span class="fcb"','<span class="fcb" style="cursor:pointer" data-act="'+(can?'fcjoin':'fcask')+'" data-id="'+id+'"')}catch(e){}return h};
var _ft21=ftdHead;ftdHead=function(){var h=_ft21.apply(this,arguments);return h.replace(/(<span class="muted small">)(<svg[^>]*>.*?<\/svg>) ([^<]*)(<\/span>)/,'$1$2 <span class="tx3">$3</span>$4')};
function tdFit(){document.querySelectorAll('.tdsub').forEach(function(e){e.classList.remove('ic1','ic2');if(e.scrollWidth<=e.clientWidth+1)return;e.classList.add('ic1');if(e.scrollWidth<=e.clientWidth+1)return;e.classList.add('ic2')})}
var _rf21=render;render=function(){var r=_rf21.apply(this,arguments);try{tdFit();setTimeout(tdFit,350)}catch(e){}return r};
window.addEventListener('resize',function(){try{tdFit()}catch(e){}});
var _xfa=xAct;xAct=function(a,D2,b){if(a==='fcask'){try{dmPost(D2.id,T('fc_askm'));toast(T('fc_asks'))}catch(e){}return 1}return _xfa.apply(this,arguments)};
var _fn21=fcInvN;fcInvN=function(){var r=_fn21.apply(this,arguments);try{
 var cur={};FU.forEach(function(u){if(u.st==='friend'&&fcAct(u.id))cur[u.id]=1});
 if(window._fcSeen){Object.keys(cur).forEach(function(id){if(!window._fcSeen[id]){var u=FU.find(function(x){return x.id===id});if(u&&!(typeof mutedF==='function'&&mutedF(id)))nfAdd('friend',u.name,T('fc_strt'),'fcs|'+id+'|'+Date.now())}})}
 window._fcSeen=cur}catch(e){}return r};

/* Друзья: заголовок ниже колокольчика, панель вида в одно выпадающее меню */
var _fsb0=fsBar;fsBar=function(){var o=fsx(),op=!!UI.fsm,
 it=function(act,ic,att,lbl,on){return'<button class="fsdi'+(on?' on':'')+'" data-act="'+act+'" '+att+'>'+I(ic,16)+'<span>'+esc(lbl)+'</span></button>'};
 return'<div class="fsb fsm"><button class="icon'+(op?' on':'')+'" data-act="fsmenu" title="'+esc(T('fs_menu'))+'" aria-label="'+esc(T('fs_menu'))+'">'+I(op?'x':'more')+'</button>'
 +(op?'<div class="fsdd">'+it('fsv','pie','data-v="pie"',T('fs_pie'),o.v==='pie')+it('fsv','bar','data-v="bar"',T('fs_bar'),o.v==='bar')+it('fsst','seg','',T('with_st'),o.st)+it('fstk','ck','',T('sh_tk'),o.tk)+'</div>':'')+'</div>'};
var _xfm=xAct;xAct=function(a,D2,b){if(a==='fsmenu'){UI.fsm=!UI.fsm;render();return 1}return _xfm.apply(this,arguments)};
document.addEventListener('click',function(e){if(UI.fsm&&!(e.target.closest&&e.target.closest('.fsm'))){UI.fsm=false;render()}},true);
Object.assign(D.ru,{fs_menu:'Вид'});Object.assign(D.en,{fs_menu:'View'});Object.assign(D.uk,{fs_menu:'Вигляд'});

/* плавающая панель: главная кнопка раскрывает всё меню, внутри свой «+» */
function fabFix(){try{document.querySelectorAll('.fabs').forEach(function(f){var fb=f.querySelector('.fab');if(!fb)return;var pl=f.querySelector('.pill');if(!pl){pl=document.createElement('span');pl.className='pill';f.insertBefore(pl,fb)}
f.classList.toggle('fo',!!UI.fabo);if(!pl.querySelector('.fabadd')){var c=fb.cloneNode(false);c.className='icon fabadd';c.innerHTML=I('plus',20);c.title=fb.title||T('add');c.setAttribute('aria-label',c.title);pl.insertBefore(c,pl.firstChild);if(pl.children.length>1){var sp=document.createElement('span');sp.className='sep';pl.insertBefore(sp,pl.children[1])}}
fb.setAttribute('data-fabm','1');fb.setAttribute('aria-expanded',UI.fabo?'true':'false')})}catch(e){}}
var _rfab=render;render=function(){var r=_rfab.apply(this,arguments);fabFix();return r};
document.addEventListener('click',function(e){var t=e.target&&e.target.closest?e.target.closest('.fab[data-fabm]'):null;if(!t||!document.body.classList.contains('isbeta'))return;e.stopPropagation();e.preventDefault();UI.fabo=!UI.fabo;document.querySelectorAll('.fabs').forEach(function(f){f.classList.toggle('fo',!!UI.fabo)});t.setAttribute('aria-expanded',UI.fabo?'true':'false')},true);
Object.assign(D.ru,{fab_more:'Ещё'});Object.assign(D.en,{fab_more:'More'});Object.assign(D.uk,{fab_more:'Ще'});
