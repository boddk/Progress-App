/* Today: times, now/next strip, hour timeline */
P.clock='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';P.hours='<path d="M4 6h16M4 12h16M4 18h16"/><path d="M8 3v18" opacity=".35"/>';
(function(){var A={ru:{tm_set:'Время',tm_tl:'Шкала часов',tm_now:'Сейчас',tm_next:'Дальше',tm_in:'через',tm_min:'мин',tm_h:'ч',tm_clr:'Убрать время',td_done:'Выполнено',tm_to:'до'},en:{tm_set:'Time',tm_tl:'Hour timeline',tm_now:'Now',tm_next:'Next',tm_in:'in',tm_min:'min',tm_h:'h',tm_clr:'Clear time',td_done:'Done',tm_to:'until'},uk:{tm_set:'Час',tm_tl:'Шкала годин',tm_now:'Зараз',tm_next:'Далі',tm_in:'через',tm_min:'хв',tm_h:'год',tm_clr:'Прибрати час',td_done:'Виконано',tm_to:'до'}};for(var l in A)Object.assign(D[l],A[l])})();
function m2(t){if(!t)return null;var a=t.split(':');return+a[0]*60+ +a[1]}
function mh(m){return p2(Math.floor(m/60)%24)+':'+p2(m%60)}
function tEnd(it){var s=m2(it.at);if(s==null)return null;var e=m2(it.to);return e!=null&&e>s?e:s+60}
function nowM(){var d=new Date();return d.getHours()*60+d.getMinutes()}
function tmChip(it){var h='';if(it.at)h+='<span class="tmc">'+I('clock',13)+' '+it.at+(it.to?'–'+it.to:'')+'</span>';if(it.dl)h+='<span class="tmc" style="margin-left:6px">'+I('cal',13)+' '+fmtD(it.dl)+'</span>';return h}
function tmEdit(it,A){return'<div class="acts tmr" style="margin:2px 0 4px 34px;align-items:center;justify-content:flex-start;gap:8px;flex-wrap:wrap">'+I('clock',16)+'<input type="time" class="fi tmi" data-act="tdat" '+A+' value="'+(it.at||'')+'"><span class="muted small">'+T('tm_to')+'</span><input type="time" class="fi tmi" data-act="tdto" '+A+' value="'+(it.to||'')+'">'+(it.at?ib('tdtx','x',A,T('tm_clr')):'')+'</div>'}
function dur(m){m=Math.max(0,Math.round(m));return m>=60?Math.floor(m/60)+T('tm_h')+(m%60?' '+m%60+T('tm_min'):''):m+T('tm_min')}
function tmList(dk){dk=dk||dayKey();return S.today.filter(function(x){return x.day===dk&&x.at}).sort(function(a,b){return m2(a.at)-m2(b.at)})}
function nowNext(){var l=tmList().filter(function(x){return tpr(x)<100}),n=nowM(),cur=l.filter(function(x){return m2(x.at)<=n&&tEnd(x)>n}),nx=l.filter(function(x){return m2(x.at)>n})[0];if(!cur.length&&!nx)return'';
 var h='<div class="card nn" style="padding:14px 18px">';
 cur.forEach(function(x){h+='<div class="vrw"><span class="nl">'+T('tm_now')+'</span><b>'+esc(x.name)+'</b><span class="muted">'+T('tm_to')+' '+mh(tEnd(x))+' · '+dur(tEnd(x)-n)+'</span></div>'});
 if(nx)h+='<div class="vrw"><span class="nl dim">'+T('tm_next')+'</span><b>'+esc(nx.name)+'</b><span class="muted">'+nx.at+' · '+T('tm_in')+' '+dur(m2(nx.at)-n)+'</span></div>';
 return h+'</div>'}
function tlHtml(dk){var l=tmList(dk),isT=!dk||dk===dayKey();if(!l.length&&dk)return'';if(!l.length)return'<div class="card muted small">'+I('clock',16)+' '+T('tm_clr').replace(T('tm_clr'),T('tm_set'))+'…</div>';
 var n=isT?nowM():-1,a=Math.max(0,Math.floor((isT?Math.min(m2(l[0].at),n):m2(l[0].at))/60)-1),b=Math.min(24,Math.max(a+4,Math.ceil(Math.max.apply(0,l.map(tEnd).concat(isT?[n]:[]))/60)+1)),HP=52,h='<div class="card hrc" style="padding:14px 14px 14px 14px"><div class="hrw" style="height:'+((b-a)*HP)+'px">',i;
 for(i=a;i<=b;i++)h+='<div class="hrh" style="top:'+((i-a)*HP)+'px"><span>'+p2(i)+':00</span></div>';
 var cols=[];l.forEach(function(x,k){var s=m2(x.at),e=tEnd(x),c=0;while(cols[c]&&cols[c]>s)c++;cols[c]=e;x._c=c});var mc=Math.max.apply(0,l.map(function(x){return x._c}))+1;
 l.forEach(function(x,k){var s=m2(x.at),e=tEnd(x),d=tpr(x)>=100;h+='<div class="hrb'+(d?' dn':'')+((e-s)/60*HP<46?' sm':'')+(mc>1?' nr':'')+'" data-act="tlgo" data-id="'+x.id+'" style="top:'+((s/60-a)*HP)+'px;height:'+Math.max(26,(e-s)/60*HP-3)+'px;left:calc(50px + (100% - 50px)*'+(x._c/mc)+');width:calc((100% - 50px)/'+mc+' - 4px);--c:'+COL[k%8]+'"><em>'+esc(x.name)+'</em><span>'+x.at+(mc>1?'':'–'+mh(e))+'</span></div>'});
 if(isT&&n/60>=a&&n/60<=b)h+='<div class="hrn" style="top:'+((n/60-a)*HP)+'px"><i></i></div>';
 return h+'</div></div>'}
/* wrap todayHtml: strip + timeline after the progress card */
var _th=todayHtml;todayHtml=function(){var h=_th(),i=h.indexOf('<div class="card"><div class="pgh">'),ins=nowNext()+(UI.tl?tlHtml():'');if(!ins)return h;var c=['<div class="card"><div class="pgh">','<div class="cmp">','<div class="empty">','<div class="grp"'].map(function(m){return h.indexOf(m)}).filter(function(x){return x>=0}),t=c.length?Math.min.apply(0,c):h.length;return h.slice(0,t)+ins+h.slice(t)};
var _ti=titem;titem=function(it,dk,earl){var H=_ti(it,dk,earl),e=UI.tedit;
 if((it.at||it.dl)&&!e)H=H.replace('<div class="tn">'+esc(it.name)+'</div>','<div class="tn">'+esc(it.name)+'</div><div class="sub">'+tmChip(it)+'</div>');
 if(e){var A='data-id="'+it.id+'"',op=UI.tmo===it.id,cb=ib('tmo','clock',A,T('tm_set'),(op||it.at||it.dl)?'on':''),pn=tmEdit(it,A).replace(cb,'');
  H=H.replace(/<span style="margin-right:auto;display:inline-flex;align-items:center;gap:8px"><button class="icon[^"]*" data-act="tmo"[\s\S]*?<\/button><\/span>/,'<span style="margin-right:auto"></span>');
  var tag='<div class="acts" style="margin:4px 0 0">',j=H.lastIndexOf(tag);
  if(j>-1){var rs='<div class="acts" style="margin:4px 0 0;justify-content:space-between">'+cb+H.slice(j+tag.length),re=rs.indexOf('</div>')+6;H=H.slice(0,j)+rs.slice(0,re)+pn+rs.slice(re)}
  else{var k=H.indexOf('class="tr1 edr"'),q=k>-1?H.indexOf('</div>',k):-1,i=q>-1?q+6:H.length-6;H=H.slice(0,i)+tmEdit(it,A)+H.slice(i)}}
 return H};
document.addEventListener('change',function(e){var t=e.target,a=t.dataset&&t.dataset.act;if(a!=='tdat'&&a!=='tdto')return;var it=S.today.find(function(x){return x.id===t.dataset.id});if(!it)return;mut(function(){if(a==='tdat'){it.at=t.value||'';if(!it.at)it.to=''}else it.to=t.value||''},'h_edit');render()});
var _xa=xAct;xAct=function(a,D2,b){if(a==='tdtx'){var it=S.today.find(function(x){return x.id===D2.id});if(it)mut(function(){it.at='';it.to=''},'h_edit');render();return 1}if(a==='tddn'){UI.dnc=!UI.dnc;render();return 1}if(a==='tdtl'){UI.tl=!UI.tl;render();return 1}if(a==='tlgo'){var id0=D2.id;setSec('today');render();setTimeout(function(){var el=document.querySelector('.ti[data-di="'+id0+'"]');if(!el)return;var r=el;r.scrollIntoView({block:'center',behavior:'smooth'});r.classList.add('flash');setTimeout(function(){r.classList.remove('flash')},1600)},120);return 1}return _xa(a,D2,b)};

(function(){var A={ru:{grain_a:'Сила зерна',vis_t:'Что показывать',vis_desc:'Описание',hid_note:'Скрыто при отправке'},en:{grain_a:'Grain strength',vis_t:'What to show',vis_desc:'Description',hid_note:'Hidden when shared'},uk:{grain_a:'Сила зерна',vis_t:'Що показувати',vis_desc:'Опис',hid_note:'Приховано при надсиланні'}};for(var l in A)Object.assign(D[l],A[l])})();
function hidi(p,f){return f&&p&&((p.sh&&p.sh.length)||p.pl)?'<span class="hidi" title="'+esc(T('hid_note'))+'">'+I('eyeoff',15)+'</span>':''}

function qrender(){window.QR=1;try{render()}finally{window.QR=0}}
(function(){var A={ru:{fs_pie:'Диаграмма',fs_bar:'Ползунок'},en:{fs_pie:'Pie',fs_bar:'Bar'},uk:{fs_pie:'Діаграма',fs_bar:'Повзунок'}};for(var l in A)Object.assign(D[l],A[l])})();
function fsx(){var o=PR.fs||{};return{v:o.v||'pie',st:o.st!==false,tk:o.tk!==false}}
function sumCard(u,p){var o=fsx(),n=p.stages.length,nt=p.stages.reduce(function(a,s){return a+(s.tasks||[]).length},0),big=o.st&&(n+(o.tk?nt:0))>9,
 lg=o.st?'<div class="legend col'+(big?' two':'')+'" style="margin-top:8px">'+p.stages.map(function(s,i){var h=legStage(s,i);if(!o.tk)h=h.replace(/<span class="lt[^"]*">.*?<\/span>/g,'');return h}).join('')+'</div>':'',
 inf='<div style="min-width:0;flex:1"><div style="font-size:19px;font-weight:500">'+esc(p.name)+'</div>'+(p.dl?'<div style="margin:4px 0">'+chip(p.dl,ppct(p)>=100,'',false)+'</div>':'')+(o.v==='bar'?'<div class="bigpct" style="font-size:30px;margin:6px 0 4px">'+ppct(p)+'%</div>'+barP(p):'')+lg+'<div class="muted small" style="margin-top:8px">'+T('changed',relT(p.lc||Date.now()))+'</div></div>';
 return'<button class="fc'+(big?' w':'')+'" data-act="fopen" data-f="'+u.id+'" data-p="'+p.id+'"><div class="hd"><span class="fpl" data-act="fprof" data-id="'+u.id+'" style="display:flex;gap:10px;align-items:center;min-width:0">'+av(u.name,0,u.photo)+'<span style="min-width:0;display:block"><div>'+esc(u.name)+'</div><div class="muted small">@'+esc(u.un||u.id)+'</div></span></span></div><div class="bd'+(o.v==='bar'?' bv':'')+'">'+(o.v==='pie'?pieEl(p,'',0):'')+inf+'</div></button>'}
function fsBar(){var o=fsx();return'<div class="fsb"><span class="pill">'+ib('fsv','pie','data-v="pie"',T('fs_pie'),o.v==='pie'?'on':'')+ib('fsv','bar','data-v="bar"',T('fs_bar'),o.v==='bar'?'on':'')+'<span class="sep"></span>'+ib('fsst','seg','',T('with_st'),o.st?'on':'')+ib('fstk','ck','',T('sh_tk'),o.tk?'on':'')+'</span></div>';}
var _fh=friendsHtml;friendsHtml=function(){var h=_fh();if(FV)return h;var o=fsx(),i=h.indexOf('<div class="card tdf"');if(i<0)i=h.indexOf('<div class="fgrid">');if(i<0)return h;
 var bar=fsBar();
 return h.slice(0,i)+bar+h.slice(i)};
var _xb=xAct;xAct=function(a,D2,b){if(a==='fsv'||a==='fsst'||a==='fstk'){var o=fsx();if(a==='fsv')o.v=D2.v;else if(a==='fsst')o.st=!o.st;else o.tk=!o.tk;PR.fs=o;sp();render();return 1}return _xb(a,D2,b)};

(function(){var A={ru:{duo_t:'Вместе с друзьями',duo_none:'Друзья пока не делятся «Дела»',duo_me:'Я',zbg_t:'Фон: приложение / чёрный'},en:{duo_t:'Together with friends',duo_none:'No friend shares To-do yet',duo_me:'Me',zbg_t:'Background: app / black'},uk:{duo_t:'Разом з друзями',duo_none:'Друзі поки не діляться «Справи»',duo_me:'Я',zbg_t:'Фон: застосунок / чорний'}};for(var l in A)Object.assign(D[l],A[l])})();
function duoFr(){var l=FU.filter(function(u){var f=FTd[u.id],d=f&&f.data;return u.st==='friend'&&d&&d.day===dayKey()&&d.items&&d.items.length});return l}
function duoSel(){var all=duoFr(),s=PR.duo;return s?all.filter(function(u){return s.indexOf(u.id)>-1}):all}
function duoPick(){var all=duoFr(),sel=duoSel().map(function(u){return u.id});if(!all.length)return'<div class="muted small" style="margin:6px 0 12px">'+T('duo_none')+'</div>';
 return'<div class="duop" style="display:flex;gap:8px;flex-wrap:wrap;margin:4px 0 14px">'+all.map(function(u){var on=sel.indexOf(u.id)>-1;return'<button class="icon'+(on?' on':'')+'" style="width:auto;padding:4px 12px 4px 4px;gap:8px;display:inline-flex;align-items:center" data-act="duopick" data-id="'+u.id+'" title="'+esc(u.name)+'">'+av(u.name,1,u.photo)+'<span class="small">'+esc(u.name)+'</span></button>'}).join('')+'</div>'}
function duoCols(){UI.duoR=1;try{return duoSel().map(function(u){return'<div class="duoc">'+ftdHtml([u])+'</div>'}).join('')}finally{UI.duoR=0}}
var _td=todayHtml;todayHtml=function(){var h=_td().replace('<div class="cmp">','<div class="cmpsp"></div><div class="cmp tdc">');if(!UI.duo)return h;return duoPick()+fsBar()+'<div class="duo" style="--dc:'+Math.min(3,1+duoSel().length)+'"><div class="duoc mine">'+h+'</div>'+duoCols()+'</div>'};
function zenToday(duo){var dk=dayKey(),it=S.today.filter(function(x){return x.day===dk}).sort(function(a,b){return tdn(a)-tdn(b)}),pc=todayPct();
 var mine='<div class="duoc mine'+(duo?mcls():'')+'">'+(!duo?todayCard(it,pc,it.filter(tdn).length):duoMine())+zcList(it,dk)+'</div>';
 return'<div class="zt"><h1>'+esc(T(duo?'duo_t':'today'))+'</h1><span style="position:absolute;right:0;top:0;display:flex;gap:6px">'+ib('zbg','eye'+(PR.zbg==='black'?'off':''),'style="position:static"',T('zbg_t'))+ib('zenx','x','style="position:static"',T('close'))+'</span></div>'+(duo?duoPick()+fsBar():'')+'<div class="duo zd'+(duo?'':' s')+'">'+mine+(duo?duoCols():'')+'</div>'}
var _zh=zenHtml;zenHtml=function(id){if(id==='today'||id==='duo')return zenToday(id==='duo');return _zh(id)};
var _rr=render;render=function(){_rr();var on=!!UI.zen,z=$('zen');document.body.classList.toggle('zenon',on&&PR.zbg!=='black');if(z)z.classList.toggle('zblk',on&&PR.zbg==='black')};
var _xc0=function(){return 0},_xc=xAct;xAct=function(a,D2,b){
 if(a==='zenx'){var r=_xc0(a,D2,b);UI.zen=null;UI.zenF=null;$('zen').hidden=true;$('zen').innerHTML='';$('zen')._h='';document.body.classList.remove('zenon');render();return 1}if(a==='tduo'){UI.duo=!UI.duo;render();return 1}
 if(a==='duopick'){var all=duoFr().map(function(u){return u.id}),s=PR.duo||all.slice();var i=s.indexOf(D2.id);if(i>-1)s.splice(i,1);else s.push(D2.id);PR.duo=s;sp();render();return 1}
 if(a==='zbg'){PR.zbg=PR.zbg==='black'?'app':'black';sp();render();return 1}
 if(a==='zen'&&D2.p==='today'){UI.zenF=null;UI.zen=UI.duo?'duo':'today';render();try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(function(){})}catch(x){}return 1}
 return _xc(a,D2,b)};


/* ---- notifications (in-app + system while app is open) ---- */
(function(){var A={ru:{nt_t:'Уведомления',nt_d:'Когда друг выполняет пункт, наступает дедлайн или время задачи из «Дела». Работает, пока приложение открыто.',nt_dl_t:'Сегодня дедлайн',nt_dl_n:'Завтра дедлайн',nt_blocked:'Разреши уведомления в настройках браузера'},en:{nt_t:'Notifications',nt_d:'When a friend completes an item, a deadline arrives, or a To-do task time comes. Works while the app is open.',nt_dl_t:'Deadline today',nt_dl_n:'Deadline tomorrow',nt_blocked:'Allow notifications in browser settings'},uk:{nt_t:'Сповіщення',nt_d:'Коли друг виконує пункт, настає дедлайн або час завдання з «Справи». Працює, поки застосунок відкритий.',nt_dl_t:'Сьогодні дедлайн',nt_dl_n:'Завтра дедлайн',nt_blocked:'Дозволь сповіщення в налаштуваннях браузера'}};for(var l in A)Object.assign(D[l],A[l])})();
var NTM=null;
function ntSend(title,body,key){try{nfAdd(/^\u2713/.test(title)?'friend':(/^(dl|dn)\|/.test(key||'')?'dl':(/^tt\|/.test(key||'')?'td':'dl')),title,body,(key||title+body)+'|'+ds(new Date()))}catch(e){}if(!PR.nt||dndNow())return;toast(title+(body?' · '+body:''));try{if('Notification' in window&&Notification.permission==='granted'&&document.hidden)new Notification(title,{body:body||'',icon:'icon-180.png',tag:'p|'+title+'|'+(body||'')})}catch(e){}}
function ntOnce(key){var s={};try{s=JSON.parse(localStorage.getItem('prog_nt')||'{}')}catch(e){}if(s[key])return false;s[key]=1;var ks=Object.keys(s);if(ks.length>400)ks.slice(0,200).forEach(function(k){delete s[k]});try{localStorage.setItem('prog_nt',JSON.stringify(s))}catch(e){}return true}
function ntFriends(){var m={},nm={};FU.forEach(function(u){nm[u.id]=u.name});
 Object.keys(FDm).forEach(function(uid){(FDm[uid].projects||[]).forEach(function(p){(p.stages||[]).forEach(function(s){var ts=s.tasks||[];if(ts.length)ts.forEach(function(t){m[uid+'|'+p.id+'|'+t.id]=[tp(t),t.name,nm[uid],p.name]});else m[uid+'|'+p.id+'|'+s.id]=[spct(s),s.name,nm[uid],p.name]})})});
 Object.keys(FTd).forEach(function(uid){var d=FTd[uid].data;if(!d||d.day!==dayKey())return;(d.items||[]).forEach(function(x,i){m[uid+'|td|'+i+x.n]=[x.p,x.n,nm[uid],T('today')];(x.t||[]).forEach(function(t,j){m[uid+'|td|'+i+x.n+'|'+j+t.n]=[t.p,t.n,nm[uid],T('today')]})})});
 if(NTM){Object.keys(m).forEach(function(k){var o=NTM[k];if(o&&o[0]<100&&m[k][0]>=100)ntSend('✓ '+(m[k][2]||''),m[k][1],k)})}NTM=m}
function ntTick(){var now=new Date(),td=ds(now),tm=ds(new Date(now.getTime()+864e5));
 S.projects.forEach(function(p){if(p.arch)return;var chk=function(dl,name,id,done){if(!dl||done)return;if(dl===td&&ntOnce('dl|'+id+'|'+td))ntSend(T('nt_dl_t'),name,id);else if(dl===tm&&ntOnce('dn|'+id+'|'+tm))ntSend(T('nt_dl_n'),name,id)};chk(p.dl,p.name,p.id,ppct(p)>=100);(p.stages||[]).forEach(function(s){chk(s.dl,p.name+' · '+s.name,s.id,spct(s)>=100)})});
 var hm=p2(now.getHours())+':'+p2(now.getMinutes()),dk=dayKey();S.today.forEach(function(x){if(x.day===dk&&x.at&&x.at<=hm&&m2(hm)-m2(x.at)<=5&&tpr(x)<100&&ntOnce('tt|'+x.id+'|'+x.at+'|'+dk))ntSend(x.at,x.name,'tt|'+x.id);if(x.pl&&!x.at&&x.day===dk&&hm>='09:00'&&tpr(x)<100&&ntOnce('pl|'+x.id+'|'+dk))ntSend(T('today'),x.name,'tt|'+x.id)})}
setInterval(ntTick,30000);setTimeout(ntTick,4000);
var _sh2=setHtml;setHtml=function(){var h=_sh2(),c='<div class="card"><h2 style="margin-bottom:8px">'+T('nt_t')+'</h2><div class="setrow"><span class="muted small" style="flex:1">'+T('nt_d')+'</span>'+swx('ntoggle',!!PR.nt)+'</div></div>',i=h.lastIndexOf('</div>');return h+c};
var _xn=xAct;xAct=function(a,D2,b){if(a==='ntoggle'){PR.nt=!PR.nt;sp();if(PR.nt&&'Notification' in window&&Notification.permission==='default')Notification.requestPermission().then(function(r){if(r!=='granted')toast(T('nt_blocked'))});else if(PR.nt&&'Notification' in window&&Notification.permission==='denied')toast(T('nt_blocked'));render();return 1}return _xn(a,D2,b)};

/* zoom/width apply on release */
document.addEventListener('change',function(e){var t=e.target,a=t.dataset&&t.dataset.act;if(a==='zoom'||a==='cw'){if(a==='zoom')PR.zoom=+t.value;else PR.cw=+t.value;applyTheme();sp()}});
/* app-like: no pinch / ctrl-wheel zoom */
['gesturestart','gesturechange','gestureend'].forEach(function(n){document.addEventListener(n,function(e){e.preventDefault()},{passive:false})});
document.addEventListener('wheel',function(e){if(e.ctrlKey)e.preventDefault()},{passive:false});
document.addEventListener('touchmove',function(e){if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
/* send/copy image */
function isMob(){return/iPhone|iPad|Android/.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&!matchMedia('(pointer:fine)').matches)}
function sendImg(bl,name,title,url,done){var file=new File([bl],name,{type:'image/png'});
 if(isMob()&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file]}).then(function(){done&&done()}).catch(function(){});return}
 if(navigator.clipboard&&window.ClipboardItem){navigator.clipboard.write([new ClipboardItem({'image/png':bl})]).then(function(){toast(T('img_cp'));done&&done()}).catch(function(){dl(name,url,'url')});return}
 dl(name,url,'url')}
(function(){var A={ru:{img_cp:'Картинка скопирована',nt_ask:'Включить уведомления: выполнение друзей, дедлайны, время задач',nt_on:'Включить'},en:{img_cp:'Image copied',nt_ask:'Turn on notifications: friends’ progress, deadlines, task times',nt_on:'Turn on'},uk:{img_cp:'Картинку скопійовано',nt_ask:'Увімкнути сповіщення: виконання друзів, дедлайни, час завдань',nt_on:'Увімкнути'}};for(var l in A)Object.assign(D[l],A[l])})();
function ntBanner(){if(PR.nt||PR.ntno||!('Notification' in window)||FV)return'';return'<div class="hint"><div class="hb">'+I('bell',20)+'</div><p>'+T('nt_ask')+'</p>'+ib('ntgo','check','',T('nt_on'),'on')+ib('ntno','x','',T('close'))+'</div>'}
['todayHtml','friendsHtml','calHtml'].forEach(function(n){var f=window[n];if(typeof f!=='function')return;window[n]=function(){return ntBanner()+f.apply(this,arguments)}});
var _xs=xAct;xAct=function(a,D2,b){
 if(a==='ntgo'){PR.nt=true;sp();if('Notification' in window&&Notification.permission==='default')Notification.requestPermission().then(function(r){if(r!=='granted')toast(T('nt_blocked'))});else if(Notification.permission==='denied')toast(T('nt_blocked'));render();return 1}
 if(a==='ntno'){PR.ntno=true;sp();render();return 1}
 if(a==='tdsend'){tdCanvas().toBlob(function(bl){sendImg(bl,'today.png',T('today'),UI.tdurl)});return 1}
 if(a==='shsend'){var p=SP();if(p){var cv=shareCanvas(p,SHR);cv.toBlob(function(bl){sendImg(bl,(p.name||'progress')+'.png',p.name,cv.toDataURL(),function(){markSent(p)})})}return 1}
 return _xs(a,D2,b)};

P.more='<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>';
var _xt=xAct;xAct=function(a,D2,b){if(a==='tbxt'){UI.tbx=!UI.tbx;render();return 1}return _xt(a,D2,b)};
var LY=0;['pointerdown','pointermove','touchstart','touchmove','mousemove'].forEach(function(n){document.addEventListener(n,function(e){var y=e.touches&&e.touches[0]?e.touches[0].clientY:e.clientY;if(typeof y==='number')LY=y},{passive:true,capture:true})});
function scrollP(el){while(el&&el!==document.body){var s=getComputedStyle(el);if(/(auto|scroll)/.test(s.overflowY)&&el.scrollHeight>el.clientHeight)return el;el=el.parentElement}return document.scrollingElement||document.documentElement}
document.addEventListener('change',function(e){var t=e.target,a=t.dataset&&t.dataset.act;if(a!=='zoom'&&a!=='cw')return;var y=LY;function fix(){var r=t.getBoundingClientRect(),d=r.top+r.height/2-y;if(Math.abs(d)>1)scrollP(t).scrollTop+=d}requestAnimationFrame(function(){fix();setTimeout(fix,150)})});

function cmoOn(){return !!UI.cmo}
(function(){var A={ru:{ps_c:'Сортировка: мои',ps_dl:'Сортировка: по дедлайну',ps_pct:'Сортировка: по заполненности',ps_az:'Сортировка: по алфавиту',ps_rec:'Сортировка: недавние',td_clr:'Очистить сделанное',td_clr_q:'Очистить сделанное? Оно сохранится в истории.',td_hist:'Очищенные задачи'},en:{ps_c:'Sort: custom',ps_dl:'Sort: by deadline',ps_pct:'Sort: by progress',ps_az:'Sort: A–Z',ps_rec:'Sort: recent',td_clr:'Clear done',td_clr_q:'Clear done tasks? They are kept in history.',td_hist:'Cleared tasks'},uk:{ps_c:'Сортування: мої',ps_dl:'Сортування: за дедлайном',ps_pct:'Сортування: за заповненістю',ps_az:'Сортування: за алфавітом',ps_rec:'Сортування: нещодавні',td_clr:'Очистити зроблене',td_clr_q:'Очистити зроблене? Воно збережеться в історії.',td_hist:'Очищені завдання'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
var _xp=xAct;xAct=function(a,D2,b){
 if(a==='psrt'){var o=['','dl','pct','az','rec'],n=o[(o.indexOf(PR.ps||'')+1)%o.length];PR.ps=n;sp();render();toast(T('ps_'+(n||'c')));return 1}
 if(a==='cmto'){UI.cmo=!cmoOn();render();if(UI.cmo)setTimeout(function(){var x=document.querySelector('.cmp .ain');if(x)x.focus()},60);return 1}
 if(a==='tdclr'){ask(T('td_clr_q'),function(){var dk=dayKey();mut(function(){S.tdh=S.tdh||[];S.today=S.today.filter(function(x){if(x.day===dk&&tdn(x)){S.tdh.push({n:x.name,d:x.day,t:Date.now()});return false}return true});if(S.tdh.length>300)S.tdh=S.tdh.slice(-300)},'td_clr');render()});return 1}
 return _xp(a,D2,b)};
var _hh=histHtml;histHtml=function(){var h=_hh();if(S.tdh&&S.tdh.length)h+='<div class="grp" style="margin-top:14px">'+esc(T('td_hist'))+'</div>'+S.tdh.slice(-40).reverse().map(function(x){return'<div class="muted small" style="padding:3px 0">'+esc(x.d)+' · '+esc(x.n)+'</div>'}).join('');return h};
