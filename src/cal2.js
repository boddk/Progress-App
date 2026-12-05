/* ===== 2.1 · календарь: события, виды «месяц / неделя / день» ===== */
P.rep='<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>';
var EVC=['#e0607f','#e8864a','#d9b43f','#5fbf78','#44b3ad','#5b8def','#9a72d8','#8f97a3'];
(function(){var A={
ru:{c2_evs:'События',c2_new:'Новое событие',c2_ed:'Событие',c2_nph:'Название',c2_dt:'Дата',c2_to:'до',c2_all:'Весь день',c2_wh:'Время',c2_pl:'Место',c2_nt:'Заметка',c2_rm:'Напомнить',c2_r0:'В момент начала',c2_r10:'За 10 мин',c2_r30:'За 30 мин',c2_r60:'За час',c2_r1d:'За день',c2_rn:'Нет',c2_a0:'В 9:00 в этот день',c2_a1:'В 9:00 накануне',c2_rp:'Повтор',c2_pd:'Каждый день',c2_pw:'Каждую неделю',c2_pm:'Каждый месяц',c2_py:'Каждый год',c2_un:'Повторять до',c2_sv:'Сохранить',c2_dl:'Удалить',c2_vm:'Месяц',c2_vw:'Неделя',c2_vd:'День',c2_rps:'Повторяющиеся напоминания',c2_in:'Через {0}',c2_now:'Начинается сейчас',c2_tmr:'Завтра',c2_tdy:'Сегодня',c2_day:'день {0} из {1}',c2_nr:'Введи название',c2_up:'Ближайшие события',c2_tk:'Задачи',c2_pln:'Запланировано',c2_vn:'События: {0}',c2_vr:'Напоминания: {0}',c2_ok:'Событие сохранено',c2_dd:'Событие удалено'},
en:{c2_evs:'Events',c2_new:'New event',c2_ed:'Event',c2_nph:'Title',c2_dt:'Date',c2_to:'to',c2_all:'All day',c2_wh:'Time',c2_pl:'Place',c2_nt:'Note',c2_rm:'Remind',c2_r0:'At start',c2_r10:'10 min before',c2_r30:'30 min before',c2_r60:'1 hour before',c2_r1d:'1 day before',c2_rn:'None',c2_a0:'At 9:00 that day',c2_a1:'At 9:00 the day before',c2_rp:'Repeat',c2_pd:'Every day',c2_pw:'Every week',c2_pm:'Every month',c2_py:'Every year',c2_un:'Repeat until',c2_sv:'Save',c2_dl:'Delete',c2_vm:'Month',c2_vw:'Week',c2_vd:'Day',c2_rps:'Repeating reminders',c2_in:'In {0}',c2_now:'Starting now',c2_tmr:'Tomorrow',c2_tdy:'Today',c2_day:'day {0} of {1}',c2_nr:'Enter a title',c2_up:'Upcoming events',c2_tk:'Tasks',c2_pln:'Planned',c2_vn:'Events: {0}',c2_vr:'Reminders: {0}',c2_ok:'Event saved',c2_dd:'Event deleted'},
uk:{c2_evs:'Події',c2_new:'Нова подія',c2_ed:'Подія',c2_nph:'Назва',c2_dt:'Дата',c2_to:'до',c2_all:'Увесь день',c2_wh:'Час',c2_pl:'Місце',c2_nt:'Нотатка',c2_rm:'Нагадати',c2_r0:'На початку',c2_r10:'За 10 хв',c2_r30:'За 30 хв',c2_r60:'За годину',c2_r1d:'За день',c2_rn:'Немає',c2_a0:'О 9:00 цього дня',c2_a1:'О 9:00 напередодні',c2_rp:'Повтор',c2_pd:'Щодня',c2_pw:'Щотижня',c2_pm:'Щомісяця',c2_py:'Щороку',c2_un:'Повторювати до',c2_sv:'Зберегти',c2_dl:'Видалити',c2_vm:'Місяць',c2_vw:'Тиждень',c2_vd:'День',c2_rps:'Повторювані нагадування',c2_in:'Через {0}',c2_now:'Починається зараз',c2_tmr:'Завтра',c2_tdy:'Сьогодні',c2_day:'день {0} з {1}',c2_nr:'Введи назву',c2_up:'Найближчі події',c2_tk:'Завдання',c2_pln:'Заплановано',c2_vn:'Події: {0}',c2_vr:'Нагадування: {0}',c2_ok:'Подію збережено',c2_dd:'Подію видалено'}};
for(var l in A)Object.assign(D[l],A[l])})();
(function(){var A={
ru:{c2_sb:'Подпись (например, УСЗН)',c2_cat:'Категория',c2_tv:'Дорога до, минут',c2_ta:'Дорога после, минут',c2_lk:'Связать с проектом или задачей',c2_lkn:'Без привязки',c2_lkgo:'Открыть связанное',c2_skip:'Пропустить {0}',c2_trv:'Дорога',c2_min:'мин',cat_study:'Учёба',cat_shoot:'Съёмки',cat_trip:'Поездка',cat_work:'Работа',cat_personal:'Личное'},
en:{c2_sb:'Label (e.g. the office)',c2_cat:'Category',c2_tv:'Travel before, min',c2_ta:'Travel after, min',c2_lk:'Link to a project or task',c2_lkn:'No link',c2_lkgo:'Open linked item',c2_skip:'Skip {0}',c2_trv:'Travel',c2_min:'min',cat_study:'Study',cat_shoot:'Shoot',cat_trip:'Trip',cat_work:'Work',cat_personal:'Personal'},
uk:{c2_sb:'Підпис (наприклад, УСЗН)',c2_cat:'Категорія',c2_tv:'Дорога до, хвилин',c2_ta:'Дорога після, хвилин',c2_lk:'Пов’язати з проєктом або завданням',c2_lkn:'Без прив’язки',c2_lkgo:'Відкрити пов’язане',c2_skip:'Пропустити {0}',c2_trv:'Дорога',c2_min:'хв',cat_study:'Навчання',cat_shoot:'Зйомки',cat_trip:'Поїздка',cat_work:'Робота',cat_personal:'Особисте'}};
for(var l in A)Object.assign(D[l],A[l])})();
if(!Array.isArray(S.ev))S.ev=[];if(!Array.isArray(S.rep))S.rep=[];
var _nm21=norm;norm=function(){var r=_nm21.apply(this,arguments);if(!Array.isArray(S.ev))S.ev=[];if(!Array.isArray(S.rep))S.rep=[];return r};
CAL.v=(function(){try{var v=localStorage.getItem('cal_v');return v==='w'||v==='d'?v:'m'}catch(e){return'm'}})();
/* ---- даты ---- */
function c2add(s,n){var d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return ds(d)}
function c2dif(a,b){return Math.round((new Date(a+'T12:00:00')-new Date(b+'T12:00:00'))/864e5)}
function c2wk(s){return c2add(s,-((new Date(s+'T12:00:00').getDay()+6)%7))}
function c2wd(i,l){return new Date(2024,0,i===0?7:i).toLocaleDateString(PR.lang,{weekday:l||'short'})}
function c2sync(){var d=new Date(CAL.sel+'T12:00:00');CAL.y=d.getFullYear();CAL.m=d.getMonth()}
function evCol(e){return EVC[(e.c||0)%EVC.length]}
/* ---- повторы событий ---- */
function evStarts(e,s){if(s<e.d)return false;if(e.ex&&e.ex.length&&e.ex.indexOf(s)>-1)return false;if(e.ru&&s>e.ru)return false;if(!e.rp)return s===e.d;if(e.rp==='d')return true;
 var a=new Date(e.d+'T12:00:00'),b=new Date(s+'T12:00:00');
 if(e.rp==='w')return a.getDay()===b.getDay();if(e.rp==='m')return a.getDate()===b.getDate();if(e.rp==='y')return a.getDate()===b.getDate()&&a.getMonth()===b.getMonth();return false}
var CATS=[['study',5],['shoot',1],['trip',2],['work',6],['personal',3]];
function c2lkItems(){var L=[];(S.projects||[]).filter(function(p){return!p.arch}).forEach(function(p){L.push(['p|'+p.id,p.name])});(S.today||[]).filter(function(t){return!tdn(t)}).slice(0,40).forEach(function(t){L.push(['t|'+t.id,t.name])});return L}
function c2lkSel(cur){var L=c2lkItems(),h='<select class="fi" id="c2lk" style="margin:0 0 6px"><option value="">'+esc(T('c2_lkn'))+'</option>';L.forEach(function(x){h+='<option value="'+esc(x[0])+'"'+(x[0]===cur?' selected':'')+'>'+esc((x[0][0]==='p'?'':'· ')+x[1])+'</option>'});h+='</select>';if(cur)h+='<button class="btn" data-act="c2lkgo" data-v="'+esc(cur)+'" style="margin:0 0 6px">'+T('c2_lkgo')+'</button>';return h}
function c2lkName(e){if(!e.lk)return'';var id=e.lk.slice(2),n='';if(e.lk[0]==='p'){var p=(S.projects||[]).find(function(x){return x.id===id});if(p)n=esc(p.name)+' '+ppct(p)+'%'}else{var t=(S.today||[]).find(function(x){return x.id===id});if(t)n=esc(t.name)}return n}
function evOcc(d){var out=[];(S.ev||[]).forEach(function(e){var L=e.e&&e.e>e.d?c2dif(e.e,e.d):0;for(var k=0;k<=L;k++){var s=c2add(d,-k);if(evStarts(e,s)){out.push({e:e,d:d,s:s,i:k,n:L+1,f:k===0});break}}});
 out.sort(function(a,b){var x=a.e.at&&a.f?m2(a.e.at):-1,y=b.e.at&&b.f?m2(b.e.at):-1;return x-y});return out}
function c2tm(o){var e=o.e;if(e.at&&o.f)return e.at+(e.to&&o.n===1?'–'+e.to:'')+(o.n>1?' · '+T('c2_day',1,o.n):'');return o.n>1?T('c2_day',o.i+1,o.n):T('c2_all')}
function c2row(o){var e=o.e;return'<button class="ev c2e" data-act="c2open" data-id="'+e.id+'"><b class="dot" style="background:'+evCol(e)+'"></b><span style="flex:1;min-width:0;text-align:left"><b>'+esc(e.n)+'</b>'+(e.sb?' <span class="muted">· '+esc(e.sb)+'</span>':'')+'<br><small class="muted">'+[c2tm(o),e.pl?esc(e.pl):'',e.cat?T('cat_'+e.cat):'',+e.tv?T('c2_trv')+' '+e.tv+' '+T('c2_min'):'',c2lkName(e)].filter(Boolean).join(' · ')+'</small></span>'+(e.rp?'<span class="muted">'+I('rep',15)+'</span>':'')+'</button>'}
/* ---- заголовок ---- */
function c2title(){var v=CAL.v;if(v==='m')return new Date(CAL.y,CAL.m,1).toLocaleDateString(PR.lang,{month:'long'})+' '+CAL.y;
 if(v==='w'){var a=c2wk(CAL.sel),f=function(s){return new Date(s+'T12:00:00').toLocaleDateString(PR.lang,{day:'numeric',month:'short'})};return f(a)+' – '+f(c2add(a,6))}
 return new Date(CAL.sel+'T12:00:00').toLocaleDateString(PR.lang,{weekday:'long',day:'numeric',month:'long'})}
function c2head(){var vs=[['m','c2_vm'],['w','c2_vw'],['d','c2_vd']];
 return'<div class="c2h"><div class="c2h1"><h2>'+esc(c2title())+'</h2><span class="pill">'+ib('cprev','back','',T('back'))+ib('ctoday','today','',T('t_btn'))+ib('cnext','cr','','')+'</span></div><div class="c2h2"><div class="seg">'+vs.map(function(x){return'<button class="rel'+(CAL.v===x[0]?' on':'')+'" data-act="c2v" data-v="'+x[0]+'">'+T(x[1])+'</button>'}).join('')+'</div><span class="pill">'+ib('evnew','plus','data-d="'+CAL.sel+'"',T('c2_new'))+ib('c2rps','rep','',T('c2_rps'))+ib('vcrec','mic','data-cal="1"',T('vc_t'))+ib('cfr','users','',T('show_fr'),CAL.fr?'on':'')+'</span></div></div>'}
/* ---- месяц ---- */
function c2month(){var y=CAL.y,m=CAL.m,off=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate(),t=ds(new Date()),h='<div class="mg cm">',i,evd=allEv(CAL.fr);
 for(i=0;i<7;i++)h+='<span class="wd">'+c2wd(i===6?0:i+1)+'</span>';
 for(i=0;i<off;i++)h+='<span></span>';
 for(var d=1;d<=n;d++){var s=y+'-'+p2(m+1)+'-'+p2(d),oc=evOcc(s),ks={},dots='',chips='';
  evd.forEach(function(x){if(x.d===s)ks[x.k+(x.w?' f':'')]=1});
  oc.slice(0,3).forEach(function(o){dots+='<b class="dot" style="background:'+evCol(o.e)+'"></b>'});
  Object.keys(ks).slice(0,2).forEach(function(k){dots+='<b class="dot '+k+'"></b>'});
  if(S.today.some(function(x){return x.day===s}))dots+='<b class="dot tm"></b>';
  oc.slice(0,2).forEach(function(o){chips+='<span class="cme" style="--c:'+evCol(o.e)+'">'+(o.e.at&&o.f?o.e.at+' ':'')+esc(o.e.n)+'</span>'});
  if(oc.length>2)chips+='<span class="cme more">+'+(oc.length-2)+'</span>';
  h+='<button class="dc cmc'+(s===t?' td':'')+(s===CAL.sel?' sel':'')+'" data-act="cday" data-d="'+s+'"><span>'+d+'</span><i>'+dots+'</i><em class="cmx">'+chips+'</em></button>'}
 return h+'</div>'}
/* ---- содержимое дня: события, дела по времени, дедлайны, запланированное ---- */
function c2extra(d,noTimed){var h='',K={p:'k_p',s:'k_s',t:'k_t'},dk=dayKey();
 S.today.filter(function(x){return x.day===d&&!x.at}).forEach(function(x){var fut=d>dk&&!tdn(x),A='data-id="'+x.id+'"';
  h+='<div class="ev"><b class="dot tm"></b><span style="flex:1;min-width:0;text-align:left'+(tdn(x)?';text-decoration:line-through;opacity:.55':'')+'">'+esc(x.name)+(fut?'':'<br><small class="muted">'+T('c2_tk')+'</small>')+'</span>'+(fut?ib('tdmove','tdin',A,T('to_today'))+ib('tddel','trash',A,T('delete')):'')+'</div>'});
 allEv(CAL.fr).filter(function(x){return x.d===d}).forEach(function(x){h+='<button class="ev" '+(x.f?'':'data-act="evgo" data-p="'+x.p+'"')+'><b class="dot '+x.k+(x.w?' f':'')+'"></b><span style="flex:1;min-width:0;text-align:left">'+esc(x.x)+'<br><small class="muted">'+(x.w?esc(x.w)+' · ':'')+T(K[x.k])+(x.pn?' · '+esc(x.pn):'')+'</small></span></button>'});
 return h}
function c2dayCard(d){var oc=evOcc(d),tk=S.today.filter(function(x){return x.day===d&&x.at}).sort(function(a,b){return m2(a.at)-m2(b.at)}),h='';
 oc.forEach(function(o){h+=c2row(o)});
 tk.forEach(function(x){h+='<div class="ev"><b class="dot tm"></b><span style="flex:1;min-width:0;text-align:left'+(tdn(x)?';text-decoration:line-through;opacity:.55':'')+'">'+esc(x.name)+'<br><small class="muted">'+x.at+(x.to?'–'+x.to:'')+'</small></span></div>'});
 h+=c2extra(d);
 return'<div class="card"><div style="display:flex;align-items:center;margin-bottom:6px"><h2 style="flex:1;margin:0;font-size:18px;text-transform:capitalize">'+new Date(d+'T12:00:00').toLocaleDateString(PR.lang,{weekday:'long',day:'numeric',month:'long'})+'</h2>'+ib('evnew','plus','data-d="'+d+'"',T('c2_new'))+'</div>'+(h||'<span class="muted">'+T('day_empty')+'</span>')+'</div>'}
function c2upc(){var out=[],t=ds(new Date()),i;for(i=0;i<45&&out.length<6;i++){var d=c2add(t,i);evOcc(d).forEach(function(o){if(o.f||i===0)out.push(o)})}
 var h='',ld='';out.slice(0,6).forEach(function(o){if(o.d!==ld){ld=o.d;h+='<div class="grp" style="margin:10px 0 2px;text-transform:capitalize">'+new Date(o.d+'T12:00:00').toLocaleDateString(PR.lang,{weekday:'short',day:'numeric',month:'long'})+'</div>'}h+=c2row(o)});
 return h?'<div class="card"><h2 style="margin-bottom:6px;font-size:18px">'+T('c2_up')+'</h2>'+h+'</div>':''}
/* ---- неделя ---- */
function c2week(){var s0=c2wk(CAL.sel),t=ds(new Date()),h='<div class="wkg">';
 for(var i=0;i<7;i++){var d=c2add(s0,i),b='';
  evOcc(d).forEach(function(o){b+='<button class="wke" data-act="c2open" data-id="'+o.e.id+'" style="--c:'+evCol(o.e)+'"><small>'+(o.e.at&&o.f?o.e.at:'')+'</small><span>'+esc(o.e.n)+'</span></button>'});
  S.today.filter(function(x){return x.day===d&&x.at}).sort(function(a,c){return m2(a.at)-m2(c.at)}).forEach(function(x){b+='<div class="wke tk"><small>'+x.at+'</small><span>'+esc(x.name)+'</span></div>'});
  allEv(CAL.fr).filter(function(x){return x.d===d}).forEach(function(x){b+='<div class="wke dlx"><span>'+esc(x.x)+'</span></div>'});
  S.today.filter(function(x){return x.day===d&&!x.at&&d>dayKey()&&!tdn(x)}).forEach(function(x){b+='<div class="wke tk"><span>'+esc(x.name)+'</span></div>'});
  h+='<div class="wkd'+(d===t?' td':'')+'"><div class="wkh"><button class="wkt" data-act="c2dv" data-d="'+d+'"><span class="muted">'+c2wd(new Date(d+'T12:00:00').getDay())+'</span><b>'+new Date(d+'T12:00:00').getDate()+'</b></button>'+ib('evnew','plus','data-d="'+d+'"',T('c2_new'))+'</div>'+(b||'<span class="muted small">—</span>')+'</div>'}
 return h+'</div>'}
/* ---- день: сетка по часам ---- */
function c2grid(d){var it=[];
 evOcc(d).forEach(function(o){if(o.e.at&&o.f){var s=m2(o.e.at),e=o.e.to&&o.n===1?m2(o.e.to):s+60;if(e<=s)e=s+60;it.push({s:s,e:e,id:o.e.id,k:'c2open',n:o.e.n,col:evCol(o.e),t:o.e.at+(o.e.to&&o.n===1?'–'+o.e.to:'')});if(+o.e.tv>0)it.push({s:Math.max(0,s-o.e.tv),e:s,id:o.e.id,k:'c2open',n:T('c2_trv'),col:'#8f97a3',t:o.e.tv+' '+T('c2_min')});if(+o.e.ta>0)it.push({s:e,e:Math.min(1440,e+ +o.e.ta),id:o.e.id,k:'c2open',n:T('c2_trv'),col:'#8f97a3',t:o.e.ta+' '+T('c2_min')})}});
 S.today.filter(function(x){return x.day===d&&x.at}).forEach(function(x){var s=m2(x.at),e=tEnd(x);it.push({s:s,e:e,id:x.id,k:'tlgo',n:x.name,col:'#8f97a3',t:x.at+(x.to?'–'+x.to:''),dn:tdn(x)})});
 var isT=d===ds(new Date()),n=nowM(),a=7,b=22,HP=52,i;
 if(it.length){a=Math.min(a,Math.floor(Math.min.apply(0,it.map(function(x){return x.s}))/60));b=Math.max(b,Math.ceil(Math.max.apply(0,it.map(function(x){return x.e}))/60)+1)}
 if(isT){a=Math.min(a,Math.floor(n/60));b=Math.max(b,Math.ceil(n/60)+1)}a=Math.max(0,a);b=Math.min(24,b);
 var h='<div class="card hrc" style="padding:14px"><div class="hrw" style="height:'+((b-a)*HP)+'px">';
 for(i=a;i<=b;i++)h+='<div class="hrh" style="top:'+((i-a)*HP)+'px"><span>'+p2(i)+':00</span></div>';
 for(i=a;i<b;i++)h+='<div class="hrs" data-act="evnew" data-d="'+d+'" data-h="'+i+'" style="top:'+((i-a)*HP)+'px;height:'+HP+'px"></div>';
 it.sort(function(x,y){return x.s-y.s});var cols=[];it.forEach(function(x){var c=0;while(cols[c]&&cols[c]>x.s)c++;cols[c]=x.e;x._c=c});var mc=Math.max.apply(0,it.map(function(x){return x._c}).concat([0]))+1;
 it.forEach(function(x){h+='<div class="hrb'+(x.dn?' dn':'')+((x.e-x.s)/60*HP<46?' sm':'')+(mc>1?' nr':'')+'" data-act="'+x.k+'" data-id="'+x.id+'" data-d="'+d+'" style="top:'+((x.s/60-a)*HP)+'px;height:'+Math.max(26,(x.e-x.s)/60*HP-3)+'px;left:calc(50px + (100% - 50px)*'+(x._c/mc)+');width:calc((100% - 50px)/'+mc+' - 4px);--c:'+x.col+'"><em>'+esc(x.n)+'</em><span>'+x.t+'</span></div>'});
 if(isT&&n/60>=a&&n/60<=b)h+='<div class="hrn" style="top:'+((n/60-a)*HP)+'px"><i></i></div>';
 return h+'</div></div>'}
function c2dayView(d){var ad=evOcc(d).filter(function(o){return!(o.e.at&&o.f)}),h='',ex=c2extra(d);
 if(ad.length)h+='<div class="card">'+ad.map(c2row).join('')+'</div>';
 h+=c2grid(d);if(ex)h+='<div class="card">'+ex+'</div>';return h}
/* ---- главный экран ---- */
var _cal0=calHtml;calHtml=function(){var old=_cal0.apply(this,arguments),pre=old.indexOf('<h2 class="pt">')>0?old.slice(0,old.indexOf('<h2 class="pt">')):'';
 if(!CAL.sel){var n=new Date();CAL.y=n.getFullYear();CAL.m=n.getMonth();CAL.sel=ds(n)}
 var b;
 if(CAL.v==='w')b=c2week()+'';
 else if(CAL.v==='d')b=c2dayView(CAL.sel);
 else b='<div class="calw"><div><div class="card">'+c2month()+'</div></div><div>'+c2dayCard(CAL.sel)+c2upc()+(typeof dlLegend==='function'?dlLegend():'')+'</div></div>';
 return pre+'<h2 class="pt">'+T('calendar')+'</h2>'+c2head()+b};
/* ---- окно события ---- */
function c2draft(o){return Object.assign({i0:'',n:'',d:CAL.sel||ds(new Date()),e:'',ad:false,at:'',to:'',pl:'',nt:'',c:0,rm:30,rp:'',ru:'',sb:'',tv:0,ta:0,cat:'',lk:'',ex:[]},o||{})}
function c2chips(act,opts,cur){return'<div class="c2p">'+opts.map(function(o){return'<button class="chp'+(String(o[0])===String(cur)?' on':'')+'" data-act="'+act+'" data-v="'+o[0]+'">'+o[1]+'</button>'}).join('')+'</div>'}
function c2evm(){var e=UI.evd,h='<h2 style="margin:0 30px 6px 0">'+T(e.i0?'c2_ed':'c2_new')+'</h2>'+
 '<input class="fi" id="c2n" value="'+esc(e.n)+'" placeholder="'+esc(T('c2_nph'))+'" autocomplete="off" style="margin:8px 0 4px;font-size:17px">'+
 '<input class="fi" id="c2sb" value="'+esc(e.sb||'')+'" placeholder="'+esc(T('c2_sb'))+'" autocomplete="off" style="margin:0 0 4px">'+
 '<div class="c2r"><span class="c2l">'+T('c2_dt')+'</span><input type="date" class="fi" id="c2d" value="'+e.d+'"><span class="muted">'+T('c2_to')+'</span><input type="date" class="fi" id="c2e" value="'+(e.e||'')+'" min="'+e.d+'"></div>'+
 '<div class="setrow c2s"><span>'+T('c2_all')+'</span><button class="sw'+(e.ad?' on':'')+'" data-act="c2ad"></button></div>'+
 (e.ad?'':'<div class="c2r"><span class="c2l">'+T('c2_wh')+'</span><input type="time" class="fi" id="c2a" value="'+e.at+'"><span class="muted">'+T('c2_to')+'</span><input type="time" class="fi" id="c2t" value="'+e.to+'"></div>')+
 '<input class="fi" id="c2p" value="'+esc(e.pl)+'" placeholder="'+esc(T('c2_pl'))+'" autocomplete="off" style="margin:6px 0">'+
 '<div class="muted small">'+T('c2_cat')+'</div>'+c2chips('c2cat',[['',T('c2_rn')]].concat(CATS.map(function(c){return[c[0],T('cat_'+c[0])]})),e.cat||'')+
 (e.ad?'':'<div class="muted small">'+T('c2_tv')+'</div>'+c2chips('c2tv',[[0,T('c2_rn')],[15,'15'],[30,'30'],[45,'45'],[60,'60'],[90,'90']],e.tv||0)+'<div class="muted small">'+T('c2_ta')+'</div>'+c2chips('c2ta',[[0,T('c2_rn')],[15,'15'],[30,'30'],[60,'60']],e.ta||0))+
 '<div class="muted small">'+T('c2_lk')+'</div>'+c2lkSel(e.lk)+
 '<textarea class="fi" id="c2o" rows="2" placeholder="'+esc(T('c2_nt'))+'" style="margin:0 0 6px;resize:none">'+esc(e.nt)+'</textarea>'+
 '<div class="c2c">'+EVC.map(function(c,i){return'<button class="c2k'+((e.c||0)===i?' on':'')+'" data-act="c2col" data-v="'+i+'" style="background:'+c+'"></button>'}).join('')+'</div>'+
 '<div class="muted small">'+T('c2_rm')+'</div>'+c2chips('c2rm',e.ad?[[-1,T('c2_rn')],[0,T('c2_a0')],[1440,T('c2_a1')]]:[[-1,T('c2_rn')],[0,T('c2_r0')],[10,T('c2_r10')],[30,T('c2_r30')],[60,T('c2_r60')],[1440,T('c2_r1d')]],e.ad&&[-1,0,1440].indexOf(+e.rm)<0?0:e.rm)+
 '<div class="muted small">'+T('c2_rp')+'</div>'+c2chips('c2rp',[['',T('c2_rn')],['d',T('c2_pd')],['w',T('c2_pw')],['m',T('c2_pm')],['y',T('c2_py')]],e.rp)+
 (e.rp?'<div class="c2r"><span class="c2l" style="width:auto">'+T('c2_un')+'</span><input type="date" class="fi" id="c2u" value="'+(e.ru||'')+'" min="'+e.d+'"></div>':'')+
 '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn pri" data-act="c2save" style="flex:1">'+I('check',18)+' '+T('c2_sv')+'</button>'+(e.i0&&e.rp?'<button class="btn" data-act="c2skip">'+T('c2_skip',CAL.sel)+'</button>':'')+(e.i0?'<button class="btn" data-act="c2del" title="'+esc(T('c2_dl'))+'">'+I('trash',18)+'</button>':'')+'</div>';
 return h}
function c2read(){var e=UI.evd;if(!e)return;var g=function(i){var x=document.getElementById(i);return x?x.value:null},v;
 if((v=g('c2n'))!==null)e.n=v;if((v=g('c2d'))!==null&&v)e.d=v;if((v=g('c2e'))!==null)e.e=v;if((v=g('c2a'))!==null)e.at=v;if((v=g('c2t'))!==null)e.to=v;if((v=g('c2p'))!==null)e.pl=v;if((v=g('c2o'))!==null)e.nt=v;if((v=g('c2u'))!==null)e.ru=v;if((v=g('c2sb'))!==null)e.sb=v;if((v=g('c2lk'))!==null)e.lk=v}
function c2new(d,h){var e=c2draft({d:d||CAL.sel||ds(new Date())}),n=new Date();if(h==null||h==='')h=Math.min(22,e.d===ds(n)?n.getHours()+1:10);h=+h;
 e.at=p2(h)+':00';e.to=p2(Math.min(23,h+1))+':00';e.c=(S.ev||[]).length%EVC.length;UI.evd=e;modal(c2evm())}
function c2open(id){var e=(S.ev||[]).find(function(x){return x.id===id});if(!e)return;UI.evd=c2draft({i0:e.id,n:e.n,d:e.d,e:e.e||'',ad:!e.at,at:e.at||'',to:e.to||'',pl:e.pl||'',nt:e.nt||'',c:e.c||0,rm:e.rm==null?30:e.rm,rp:e.rp||'',ru:e.ru||'',sb:e.sb||'',tv:e.tv||0,ta:e.ta||0,cat:e.cat||'',lk:e.lk||'',ex:(e.ex||[]).slice()});modal(c2evm())}
function c2save(){c2read();var e=UI.evd;if(!e.n.trim()){toast(T('c2_nr'));var i=document.getElementById('c2n');if(i)i.focus();return}
 var o={id:e.i0||uid(),n:e.n.trim().slice(0,200),d:e.d,e:e.e&&e.e>e.d?e.e:'',at:e.ad?'':e.at,to:e.ad?'':e.to,pl:e.pl.trim().slice(0,200),nt:e.nt.trim().slice(0,2000),c:e.c||0,rm:+e.rm,rp:e.rp||'',ru:e.rp&&e.ru&&e.ru>=e.d?e.ru:'',sb:(e.sb||'').trim().slice(0,80),tv:e.ad?0:+e.tv||0,ta:e.ad?0:+e.ta||0,cat:e.cat||'',lk:e.lk||'',ex:e.rp?(e.ex||[]):[]};
 if(!o.at)o.to='';else if(o.to&&!o.e&&o.to<=o.at)o.to='';
 if(!o.at&&[-1,0,1440].indexOf(o.rm)<0)o.rm=0;
 mut(function(){var k=S.ev.findIndex(function(x){return x.id===o.id});if(k>-1)S.ev[k]=o;else S.ev.push(o)},'h_edit');
 closeM();UI.evd=null;CAL.sel=o.d;c2sync();render();toast(T('c2_ok'))}
function c2del(){var e=UI.evd;if(!e||!e.i0)return;mut(function(){S.ev=S.ev.filter(function(x){return x.id!==e.i0})},'h_edit');closeM();UI.evd=null;toast(T('c2_dd'))}
var _xc2=xAct;xAct=function(a,D2,b){
 switch(a){
 case'c2v':CAL.v=D2.v;try{localStorage.setItem('cal_v',D2.v)}catch(e){}c2sync();render();return 1;
 case'cprev':case'cnext':var k=a==='cprev'?-1:1;if(CAL.v==='m'){CAL.m+=k;if(CAL.m<0){CAL.m=11;CAL.y--}if(CAL.m>11){CAL.m=0;CAL.y++}}else{CAL.sel=c2add(CAL.sel,k*(CAL.v==='w'?7:1));c2sync()}render();return 1;
 case'ctoday':var n=new Date();CAL.sel=ds(n);CAL.y=n.getFullYear();CAL.m=n.getMonth();render();return 1;
 case'c2dv':CAL.sel=D2.d;CAL.v='d';try{localStorage.setItem('cal_v','d')}catch(e){}c2sync();render();scrollTo(0,0);return 1;
 case'evnew':c2new(D2.d,D2.h);return 1;
 case'c2open':c2open(D2.id);return 1;
 case'c2ad':c2read();UI.evd.ad=!UI.evd.ad;if(UI.evd.ad&&[-1,0,1440].indexOf(+UI.evd.rm)<0)UI.evd.rm=0;if(!UI.evd.ad&&!UI.evd.at){UI.evd.at='10:00';UI.evd.to='11:00'}modalUpd(c2evm());return 1;
 case'c2col':c2read();UI.evd.c=+D2.v;modalUpd(c2evm());return 1;
 case'c2rm':c2read();UI.evd.rm=+D2.v;modalUpd(c2evm());return 1;
 case'c2cat':c2read();UI.evd.cat=D2.v;var cc=CATS.find(function(c){return c[0]===D2.v});if(cc)UI.evd.c=cc[1];modalUpd(c2evm());return 1;
 case'c2tv':c2read();UI.evd.tv=+D2.v;modalUpd(c2evm());return 1;
 case'c2ta':c2read();UI.evd.ta=+D2.v;modalUpd(c2evm());return 1;
 case'c2skip':c2read();var ev0=UI.evd;if(ev0&&ev0.i0){var d0=CAL.sel;ev0.ex=(ev0.ex||[]);if(ev0.ex.indexOf(d0)<0)ev0.ex.push(d0);c2save()}return 1;
 case'c2lkgo':{var lk=D2.v||'';if(lk.indexOf('p|')===0){closeM();UI.evd=null;goP(lk.slice(2))}else if(lk.indexOf('t|')===0){closeM();UI.evd=null;setSec('today')}return 1}
 case'c2rp':c2read();UI.evd.rp=D2.v;if(!D2.v)UI.evd.ru='';modalUpd(c2evm());return 1;
 case'c2save':c2save();return 1;
 case'c2del':c2del();return 1}
 return _xc2(a,D2,b)};
/* блок «События» в «Делах» */
var _tdk21=todayHtml;todayHtml=function(){var h=_tdk21.apply(this,arguments);try{var oc=evOcc(dayKey());if(!oc.length)return h;
 var c='<div class="card c2tc"><div class="muted small" style="margin-bottom:2px">'+T('c2_evs')+'</div>'+(typeof c2digest==='function'?c2digest():'')+oc.map(c2row).join('')+'</div>',i=h.indexOf('<div class="card nn"');
 if(i<0){var m=['<div class="card"><div class="pgh">','<div class="cmp">','<div class="empty">','<div class="grp"'].map(function(x){return h.indexOf(x)}).filter(function(x){return x>=0});i=m.length?Math.min.apply(0,m):h.length}
 return h.slice(0,i)+c+h.slice(i)}catch(e){return h}};
