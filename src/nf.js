/* центр уведомлений + что нового */
SYX.push('nf','nfrd','nfb');
(function(){var A={ru:{nf_e:'Пока ничего нет',nf_new:'Что нового',nf_clr:'Очистить',nf_upd:'Обновление',nf_nd:'Тычок',nf_fr:'Друг выполнил',nf_dl:'Срок',nf_td:'Дела',nf_rx:'Реакция',nf_nu:'Новый пользователь',nf_open:'Что нового',nf_ok:'Понятно'},en:{nf_e:'Nothing yet',nf_new:'What’s new',nf_clr:'Clear',nf_upd:'Update',nf_nd:'Nudge',nf_fr:'Friend finished',nf_dl:'Deadline',nf_td:'To-do',nf_rx:'Reaction',nf_nu:'New user',nf_open:'What’s new',nf_ok:'Got it'},uk:{nf_e:'Поки нічого немає',nf_new:'Що нового',nf_clr:'Очистити',nf_upd:'Оновлення',nf_nd:'Штовхан',nf_fr:'Друг виконав',nf_dl:'Строк',nf_td:'Справи',nf_rx:'Реакція',nf_nu:'Новий користувач',nf_open:'Що нового',nf_ok:'Зрозуміло'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
function nfAdd(t,ti,b,k){PR.nf=PR.nf||[];if(k&&PR.nf.some(function(x){return x.k===k}))return;PR.nf.unshift({id:uid(),t:t,ti:ti,b:b||'',ts:new Date().toISOString(),k:k||''});if(PR.nf.length>100)PR.nf.length=100;sp();nfBadge()}
function nfUnread(){var n=(PR.nf||[]).filter(function(x){return x.ts>(PR.nfrd||'')}).length;try{if(ME)n+=inboxN()}catch(e){}if((PR.nfb||0)<BLD)n++;return n}
function bellHtml(){var n=nfUnread();return'<span class="ibx">'+ib('inbox','bell','',T('inbox'),n?'on':'')+(n?'<i class="bdg">'+(n>9?'9+':n)+'</i>':'')+'</span>'}
function bellBtn(){return bellHtml()}
function nfBadge(){var h=bellHtml();document.querySelectorAll('.ibx').forEach(function(e){e.outerHTML=h})}
var NFI={newu:'users',nudge:'bell',friend:'users',dl:'cal',td:'today'};
function chlHtml(){return CHL.map(function(c,i){return'<div style="margin:0 0 14px"><div style="display:flex;gap:8px;align-items:baseline"><b style="font-size:17px">v'+c.v+'</b><span class="muted small">'+T('build')+' '+c.b+' · '+new Date(c.d+'T12:00:00').toLocaleDateString(PR.lang,{day:'numeric',month:'long',year:'numeric'})+'</span></div><ul style="margin:6px 0 0;padding-left:18px">'+c.i.map(function(x){return'<li style="margin:3px 0">'+esc(x)+'</li>'}).join('')+'</ul></div>'}).join('')}
function nfHtml(){var tab=UI.nft||'n',seg='<div class="seg" style="margin:0 0 10px"><button data-act="nftab" data-v="n"'+(tab==='n'?' class="on"':'')+'>'+T('inbox')+'</button><button data-act="nftab" data-v="u"'+(tab==='u'?' class="on"':'')+'>'+T('nf_new')+'</button></div>',h='<h2 style="margin:0 30px 10px 0">'+(tab==='u'?T('nf_new'):T('inbox'))+'</h2>'+seg;
 if(tab==='u')return h+'<div style="max-height:56vh;overflow:auto">'+chlHtml()+'</div>';
 var rd=PR.nfrd||'',L=[];(PR.nf||[]).forEach(function(x){L.push({ts:x.ts,un:x.ts>rd,nu:x.t==='newu'?x.u:'',h:'<div class="cmi'+(x.ts>rd?' un':'')+'" style="display:flex;gap:10px;align-items:flex-start;text-align:left"><span style="flex:none;margin-top:2px">'+I(NFI[x.t]||'bell',18)+'</span><span style="min-width:0;flex:1"><div class="muted small">'+T('nf_'+({nudge:'nd',friend:'fr',dl:'dl',td:'td',react:'rx',newu:'nu'}[x.t]||'upd'))+' · '+ago(x.ts)+'</div><div style="overflow-wrap:anywhere"><b>'+esc(x.ti)+'</b>'+(x.b?' · '+esc(x.b):'')+'</div></span></div>'})});
 try{if(ME)inboxL().forEach(function(c){L.push({ts:c.created_at,h:'<button class="cmi'+(inboxUn(c)?' un':'')+'" data-act="cmgo" data-p="'+c.pid+'" data-s="'+c.sid+'" data-o="'+c.owner+'"><div class="muted small">'+esc(c.author)+' · '+(c.owner===ME?T('inbox_on'):T('inbox_re'))+' · '+esc(pname(c))+' · '+ago(c.created_at)+'</div><div>'+esc(c.body)+'</div></button>'})})}catch(e){}
 L.forEach(function(e){if(e.nu)e.h=e.h.replace('<div class="cmi','<div data-act="nuo" data-id="'+e.nu+'" style="cursor:pointer" class="cmi')});
 L.sort(function(a,b){return a.ts<b.ts?1:-1});
 var up=(PR.nfb||0)<BLD?'<button class="cmi un" data-act="nftab" data-v="u" style="display:flex;gap:10px;align-items:center;text-align:left"><span>'+I('info',18)+'</span><span><div class="muted small">'+T('nf_upd')+'</div><div><b>'+T('nf_new')+' · v'+VER+'</b></div></span></button>':'';
 return h+'<div style="max-height:52vh;overflow:auto">'+up+(L.length?L.map(function(x){return x.h}).join(''):(up?'':'<div class="muted small">'+T('nf_e')+'</div>'))+'</div>'+((PR.nf||[]).length?'<div class="row" style="margin-top:10px">'+ib('nfclr','trash','',T('nf_clr'))+'</div>':'')}
function nfOpen(tab){UI.nft=tab||'n';var h=nfHtml();if(document.querySelector('#modal .dlg'))modalUpd(h);else modal(h);PR.nfrd=new Date().toISOString();PR.cmrd=PR.nfrd;if(UI.nft==='u'||(PR.nfb||0)<BLD&&UI.nft==='u')PR.nfb=BLD;sp();nfBadge()}
function nfBanner(){if((PR.nfb||0)>=BLD||FV)return'';var c=CHL[0];return'<div class="hint"><div class="hb">'+I('info',20)+'</div><p><b>'+T('nf_new')+' · v'+c.v+'</b><br>'+c.i.slice(0,3).map(esc).join('<br>')+'</p>'+ib('nftab','list','data-v="u"',T('nf_open'))+ib('nfseen','check','',T('nf_ok'),'on')+'</div>'}
var _ovn=overview;overview=function(){return nfBanner()+_ovn()};
var _xnf=xAct;xAct=function(a,D2,b){
 if(a==='inbox'){nfOpen('n');return 1}
 if(a==='nftab'){nfOpen(D2.v);return 1}
 if(a==='nfclr'){PR.nf=[];PR.nfclr=new Date().toISOString();sp();nfOpen('n');return 1}
 if(a==='nfseen'){PR.nfb=BLD;sp();render();return 1}
 return _xnf(a,D2,b)};
var _dwn=devOwn;devOwn=function(){_dwn();if(!(PR.nf&&PR.nf.length)){var n=Date.now();PR.nf=[{id:'n1',t:'nudge',ti:'Тестовый Друг',b:'подталкивает вас по проекту «Короткометражка»',ts:new Date(n-6e5).toISOString(),k:'d1'},{id:'n2',t:'friend',ti:'✓ Разработчик',b:'Монтаж',ts:new Date(n-36e5).toISOString(),k:'d2'},{id:'n3',t:'dl',ti:'Завтра дедлайн',b:'Тест: все варианты · Звук',ts:new Date(n-72e5).toISOString(),k:'d3'}];sp()}};
