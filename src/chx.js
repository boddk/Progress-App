/* Чат: реакции на сообщения, ответы, меню по правой кнопке / долгому нажатию */
(function(){var A={ru:{dm_td:'Сегодня',dm_rxm:'реакция на сообщение',dm_rep:'Ответить',dm_cp:'Копировать',dm_rm:'Удалить',dm_cpd:'Скопировано',dm_gone:'Сообщение удалено',dm_edt:'Изменить',dm_el:'Элемент',on_ls:'был(а) в сети {0}'},en:{dm_td:'Today',dm_rxm:'reacted to a message',dm_rep:'Reply',dm_cp:'Copy',dm_rm:'Delete',dm_cpd:'Copied',dm_gone:'Message deleted',dm_edt:'Edit',dm_el:'Item',on_ls:'last seen {0}'},uk:{dm_td:'Сьогодні',dm_rxm:'реакція на повідомлення',dm_rep:'Відповісти',dm_cp:'Копіювати',dm_rm:'Видалити',dm_cpd:'Скопійовано',dm_gone:'Повідомлення видалено',dm_edt:'Змінити',dm_el:'Елемент',on_ls:'був(ла) у мережі {0}'}};for(var l in A)Object.assign(D[l],A[l])})();
var DMM='⁣';
function dmP(c){var b=(c&&c.body)||'';if(b.charAt(0)===DMM){var m=/^\u2063([RQCI])\|([^|]*)\|([\s\S]*)$/.exec(b);if(m){if(m[1]==='C'){var i=m[3].indexOf('|');return{k:'C',ref:m[2],tx:i<0?m[3]:m[3].slice(0,i),lb:i<0?'':m[3].slice(i+1)}}return{k:m[1],ref:m[2],tx:m[3]}}}return{k:'',tx:b}}
function dmTx(b){var p=dmP({body:b});return p.k==='I'?'📷 '+(p.tx||T('ch_photo')):p.k==='R'?p.tx+' · '+T('dm_rxm'):p.k==='C'?p.tx+' · '+p.lb:p.tx}
function dmPv(b){return dmTx(String(b||''))}
function dmSend2(f,body,quiet){if(!ME||!sb)return;var row={owner:f,pid:'dm',sid:'dm',author:myName(),body:body.slice(0,2000),author_id:ME,by_owner:false};
 CMT.push(Object.assign({id:'tmp'+Date.now()+Math.random(),created_at:new Date().toISOString(),seen:false},row));UI.dmb=1;if(!quiet||UI.dm===f)render();
 sb.from('comments').insert(row).then(function(r){if(r.error){toast(T('sync_err'));return}loadComments()})}
var _dmPq=dmPost;dmPost=function(f,tx){if(UI.dmed&&UI.dmed.f===f&&tx){var e=UI.dmed,nb=(e.q||'')+tx;UI.dmed=null;CMT.forEach(function(z){if(String(z.id)===String(e.id))z.body=nb});UI.dmv[f]='';UI.dmb=1;render();sb.from('comments').update({body:nb.slice(0,2000)}).eq('id',e.id).then(function(r){if(r.error)toast(T('sync_err'));loadComments()});return}if(UI.dmr&&UI.dmr.f===f&&tx){tx=DMM+'Q|'+UI.dmr.id+'|'+tx;UI.dmr=null}return _dmPq(f,tx)};
dmBox=function(f){if(!PR.user||!ME||UI.dm!==f)return'';var all=dmTh(f).slice(-400),last='',byId={},rx={};
 all.forEach(function(c){byId[c.id]=c;var p=dmP(c);if(p.k==='R'){(rx[p.ref]=rx[p.ref]||[]).push({e:p.tx,me:c.author_id===ME,id:c.id})}});
 var th=all.filter(function(c){return dmP(c).k!=='R'});
 return'<div class="dmbox"><div class="dml">'+th.map(function(c){var m=c.author_id===ME,k=dmKey(c.created_at),sep=k!==last?'<div class="dmd">'+esc(dmDay(c.created_at))+'</div>':'';last=k;var p=dmP(c),q='',cd='';
  if(p.k==='C'){cd='<button class="dmcd" data-act="dmcgo" data-c="'+c.id+'"><span class="muted small">'+I('chat',13)+' '+esc(p.lb||T('dm_el'))+'</span></button>'}
  if(p.k==='I'){cd='<button class="dmimg" data-act="dmimg" data-src="'+esc(p.ref)+'"><img loading="lazy" decoding="async" alt="" src="'+esc(typeof chImgUrl==='function'?chImgUrl(p.ref):'')+'"></button>'}
  if(p.k==='Q'){var rc=byId[p.ref];q='<div class="dmqt" data-act="dmqgo" data-ref="'+esc(p.ref)+'">'+esc(rc?dmTx(rc.body).slice(0,90):T('dm_gone'))+'</div>'}
  var rl=rx[c.id]||[],rh=rl.length?'<span class="dmrx">'+rl.map(function(x){return'<i'+(x.me?' class="me"':'')+'>'+x.e+'</i>'}).join('')+'</span>':'';
  return sep+'<div class="dmm'+(m?' me':'')+(rl.length?' hasrx':'')+(p.k==='I'?' img':'')+'" data-cid="'+c.id+'" data-f="'+f+'" data-ts="'+c.created_at+'">'+cd+q+esc(p.tx)+'<span class="t">'+dmTm(c.created_at)+(m?' <span class="rd'+(c.seen?' on':'')+'" title="'+esc(T(c.seen?'dm_seen':(c.dlv?'dm_dlv':'dm_sent')))+'">'+((c.seen||c.dlv)?'✓✓':'✓')+'</span>':'')+'</span>'+rh+'</div>'}).join('')+'</div>'
 +'<button class="dmdn" data-act="dmdn" title="'+esc(T('dm_dn'))+'">'+I('cd',18)+'</button>'
 +(UI.dmed&&UI.dmed.f===f?'<div class="dmrp"><span>'+I('pen',14)+' '+esc(T('dm_edt'))+'</span>'+ib('dmedx','x','',T('back'))+'</div>':'')
 +(UI.dmr&&UI.dmr.f===f?'<div class="dmrp"><span>'+esc(UI.dmr.tx)+'</span>'+ib('dmrepx','x','',T('back'))+'</div>':'')
 +'<div class="dmc"><textarea class="ain dmq" rows="1" data-act="dmq" data-f="'+f+'" placeholder="'+esc(T('dm_ph'))+'">'+esc(UI.dmv[f]||'')+'</textarea>'+ib('dmemo','smile','data-f="'+f+'"','',UI.dme===f?'on':'')+ib('dmsend','check','data-f="'+f+'"',T('cm_send'),'on')+'</div>'
 +(UI.dme===f?'<div class="rxp dmep">'+EMO.map(function(e){return'<button data-act="dmi" data-e="'+e+'" data-f="'+f+'">'+e+'</button>'}).join('')+'</div>':'')+'</div>'};
function dmKb(ta){var vv=window.visualViewport;if(!vv||!ta)return;var kb=Math.max(0,innerHeight-vv.height-vv.offsetTop),pe=document.getElementById('app')||document.body,c=ta.closest('.dmc')||ta;
 if(kb>80){pe.style.paddingBottom=(kb+24)+'px';var r=c.getBoundingClientRect(),over=r.bottom-(vv.height+0)+16;if(over>1)window.scrollBy({top:over,behavior:'smooth'})}else pe.style.paddingBottom=''}
function dmFocus(ta){if(!ta)return;try{ta.focus({preventScroll:true})}catch(e){ta.focus()}var go=function(){dmKb(ta)};[80,250,500,800,1200].forEach(function(t){setTimeout(go,t)});
 if(window.visualViewport){visualViewport.addEventListener('resize',go);visualViewport.addEventListener('scroll',go);ta.addEventListener('blur',function(){visualViewport.removeEventListener('resize',go);visualViewport.removeEventListener('scroll',go);var pe=document.getElementById('app')||document.body;pe.style.paddingBottom=''},{once:true})}}
function dmMenuClose(imm){var m=document.getElementById('dmmenu');document.querySelectorAll('.dmhl').forEach(function(e){e.classList.remove('dmhl')});if(!m)return;if(imm===1){m.remove();return}if(m.classList.contains('out'))return;m.classList.add('out');setTimeout(function(){m.remove()},170)}
var DMT=0,dmI=0;
function dmMenu(el,x,y){dmMenuClose(1);var id=el.dataset.cid,f=el.dataset.f;if(!id||String(id).indexOf('tmp')===0)return;var c=CMT.find(function(z){return String(z.id)===String(id)});if(!c)return;var mine=c.author_id===ME||c.owner===ME,mr=CMT.filter(function(z){var p=dmP(z);return p.k==='R'&&p.ref===String(id)&&z.author_id===ME}).map(function(z){return dmP(z).tx}),A='data-c="'+id+'" data-f="'+f+'"',own=c.author_id===ME;
 dmI=0;var r=el.getBoundingClientRect(),m=document.createElement('div');m.id='dmmenu';DMT=Date.now();
 var acts=[['dmrep','rpl',T('dm_rep')],['dmcp','copy',T('dm_cp')]];if(typeof chPinned==='function')acts.push(['dmpin','pin',chPinned(c.id)?T('ch_unpin'):T('ch_pin')]);if(own&&dmP(c).k!=='C')acts.push(['dmed','pen',T('dm_edt')]);if(mine)acts.push(['dmrm','trash',T('dm_rm'),1]);
 m.innerHTML='<div class="dmbg"></div><div class="dmpop"><div class="dmme">'+EMO.map(function(e){return'<button class="'+(mr.indexOf(e)>-1?'on':'')+'" data-act="dmrx" data-e="'+e+'" '+A+'>'+e+'</button>'}).join('').replace(/<button /g,function(){return'<button style="--i:'+(dmI++)+'" '})+'</div><div class="dmma">'+acts.map(function(a){return'<button class="dmmi'+(a[3]?' rd':'')+'" data-act="'+a[0]+'" '+A+'><span>'+a[2]+'</span>'+I(a[1],20)+'</button>'}).join('')+'</div></div>';
 document.body.appendChild(m);el.classList.add('dmhl');var pop=m.querySelector('.dmpop'),w=pop.offsetWidth,h=pop.offsetHeight,vw=innerWidth,vh=innerHeight;
 var left=own?r.right-w:r.left;left=Math.max(10,Math.min(vw-w-10,left));
 var top=r.top-h-8;if(top<10){top=r.bottom+8;if(top+h>vh-10)top=Math.max(10,vh-h-10)}
 pop.style.left=left+'px';pop.style.top=top+'px'}
document.addEventListener('contextmenu',function(e){var el=e.target.closest&&e.target.closest('.dmm[data-cid]');if(!el)return;e.preventDefault();e.stopImmediatePropagation();dmMenu(el,e.clientX,e.clientY)},true);
(function(){var t=null,sx=0,sy=0,tgt=null;document.addEventListener('touchstart',function(e){var el=e.target.closest&&e.target.closest('.dmm[data-cid]');if(!el)return;tgt=el;var p=e.touches[0];sx=p.clientX;sy=p.clientY;clearTimeout(t);t=setTimeout(function(){if(tgt){dmMenu(tgt,sx,sy);try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}tgt=null}},450)},{passive:true});
 document.addEventListener('touchmove',function(e){var p=e.touches[0];if(Math.abs(p.clientX-sx)>8||Math.abs(p.clientY-sy)>8){clearTimeout(t);tgt=null}},{passive:true});
 ['touchend','touchcancel'].forEach(function(n){document.addEventListener(n,function(){clearTimeout(t);tgt=null},{passive:true})})})();
document.addEventListener('click',function(e){if(Date.now()-DMT<700){e.stopPropagation();e.preventDefault();return}if(!(e.target.closest&&e.target.closest('#dmmenu .dmpop')))dmMenuClose()},true);
document.addEventListener('scroll',function(e){var t=e.target;if(t&&t.closest&&t.closest('#dmmenu'))return;if(document.getElementById('dmmenu'))dmMenuClose()},true);
var _xchx=xAct;xAct=function(a,D2,b){
 if(a==='dmrx'){dmMenuClose();var id=D2.c,f=D2.f,ex=CMT.find(function(z){var p=dmP(z);return p.k==='R'&&p.ref===String(id)&&z.author_id===ME&&p.tx===D2.e});
  if(ex){CMT=CMT.filter(function(z){return z!==ex});UI.dmb=1;render();if(String(ex.id).indexOf('tmp')!==0)sb.from('comments').delete().eq('id',ex.id).then(function(r){if(r.error)toast(T('sync_err'));loadComments()})}
  else dmSend2(f,DMM+'R|'+id+'|'+D2.e);return 1}
 if(a==='dmrep'){dmMenuClose();var c=CMT.find(function(z){return String(z.id)===String(D2.c)});if(c){UI.dmr={f:D2.f,id:c.id,tx:dmTx(c.body).slice(0,90)};UI.dmb=1;render();dmFocus(document.querySelector('.dmq'))}return 1}
 if(a==='dmrepx'){UI.dmr=null;render();return 1}
 if(a==='dmcp'){dmMenuClose();var c2=CMT.find(function(z){return String(z.id)===String(D2.c)});if(c2){var tx=dmP(c2).tx;try{navigator.clipboard.writeText(tx).then(function(){toast(T('dm_cpd'))})}catch(e){}}return 1}
 if(a==='dmrm'){dmMenuClose();var c3=CMT.find(function(z){return String(z.id)===String(D2.c)});if(c3){CMT=CMT.filter(function(z){return z!==c3});UI.dmb=1;render();sb.from('comments').delete().eq('id',c3.id).then(function(r){if(r.error)toast(T('sync_err'));loadComments()})}return 1}
 return _xchx(a,D2,b)};

function avOn(u,sz){return'<span class="avw">'+av(u.name,sz,u.photo||u.avatar)+onl(u.id)+'</span>'}
function onlLb(id){if(isOn(id))return T('on_y');var t=PRS[id];return t&&t>Date.parse('2001-01-01')?T('on_ls',ago(new Date(t).toISOString())):T('on_n')}
function onlS(id){return'<span class="muted small onls" data-onls="'+id+'">'+esc(onlLb(id))+'</span>'}
var _puCh=presUpd;presUpd=function(){_puCh();document.querySelectorAll('[data-onls]').forEach(function(e){e.textContent=onlLb(e.dataset.onls)})};
function dmCard(f,kind,pid,sid,tx,lb){dmSend2(f,DMM+'C|'+kind+'~'+pid+'~'+String(sid||'').replace(/\|/g,'~~')+'|'+String(tx).replace(/\|/g,'/')+'|'+String(lb||'').replace(/\|/g,'/').slice(0,60),1)}
function dmGo(c){var p=dmP(c),q=String(p.ref).split('~'),kind=q[0],pid=q[1],sid=q.slice(2).join('~').replace(/~~/g,'|'),mine=c.author_id===ME,f=mine?c.owner:c.author_id;UI.chl=null;UI.dm=null;
 if(kind==='cm'){xAct('cmgo',{p:pid,s:sid,o:mine?f:ME});return}
 if(kind==='nd'){if(mine)nfNav({a:'fpj',f:f,p:pid});else nfNav({a:'pj',p:pid});return}
 if(mine){if(kind==='ti'||kind==='td')nfNav({a:'ftd',f:f});else nfNav({a:'fpj',f:f,p:pid});return}
 nfNav({a:'rx',kind:kind,pid:pid,sid:sid})}
function dmLbl(b){try{var h=b&&b.closest&&b.closest('.ti,.tk,.stg,.tdf,.card');var e=h&&h.querySelector('.tn,.sn,.pn,.stn,h2,b');return e?e.textContent.trim().slice(0,60):''}catch(x){return''}}
var _xchx2=xAct;xAct=function(a,D2,b){
 if(a==='dmcgo'){var c=CMT.find(function(z){return String(z.id)===String(D2.c)});if(c)dmGo(c);return 1}
 if(a==='dmed'){dmMenuClose();var c1=CMT.find(function(z){return String(z.id)===String(D2.c)});if(c1){var p=dmP(c1);UI.dmed={f:D2.f,id:c1.id,q:p.k==='Q'?DMM+'Q|'+p.ref+'|':''};UI.dmr=null;UI.dmv[D2.f]=p.tx;UI.dmb=1;render();var ta=document.querySelector('.dmq');if(ta){ta.style.height='auto';ta.style.height=Math.min(160,ta.scrollHeight)+'px';dmFocus(ta)}}return 1}
 if(a==='dmedx'){var f0=UI.dmed&&UI.dmed.f;UI.dmed=null;if(f0)UI.dmv[f0]='';render();return 1}
 if(a==='rx'&&ME&&D2.ro&&D2.ro!==ME){var had=RX.find(function(x){return x.from_id===ME&&x.owner===D2.ro&&x.kind===D2.rk&&x.pid===D2.rp&&(x.sid||'')===(D2.rs||'')&&x.emoji===D2.e}),lb=dmLbl(b),r=_xchx2(a,D2,b);if(!had)dmCard(D2.ro,D2.rk,D2.rp,D2.rs||'',D2.e,lb);return r}
 if(a==='fnudge'&&ME&&D2.k){var k=D2.k.split('|'),kk='nd_'+D2.k,t0=null;try{t0=localStorage.getItem(kk)}catch(e){}var r2=_xchx2(a,D2,b),t1=null;try{t1=localStorage.getItem(kk)}catch(e){}if(t1!==t0){var f=FDm&&FDm[k[0]],pj=f&&f.projects&&f.projects.find(function(x){return x.id===k[1]});dmCard(k[0],'nd',k[1],'','👋',pj?pj.name:'')}return r2}
 return _xchx2(a,D2,b)};
var _cmPch=cmPost;cmPost=function(o,day,tx){var r=_cmPch(o,day,tx);if(tx&&ME&&o!==ME)dmCard(o,'cm','td',day,tx,T('today')+' · '+day);return r};
