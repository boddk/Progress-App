/* ---- профиль друга + выбор друга во вкладке «Друзья» ---- */
function fpFr(){return FU.filter(function(u){return u.st==='friend'})}
function fpHtml(id){
 var u=FU.find(function(x){return x.id===id&&x.st==='friend'});if(!u){UI.fp=null;return null}
 var h='<div class="card fpc" style="display:flex;gap:14px;align-items:center"><span class="fpbig">'+av(u.name,0,u.photo)+'</span><div style="min-width:0;flex:1"><h2 class="pt" style="margin:0;overflow-wrap:anywhere">'+esc(u.name)+onl(u.id)+'</h2><div class="muted small">@'+esc(u.un||u.id)+' · '+onlT(u.id)+'</div></div></div>';
 var td=ftdHtml([u]);h+=fsBar()+(td||'<div class="card"><div class="muted" style="padding:6px 0">'+T('td_none')+'</div></div>');
 var f=FDm[u.id],c=[];if(f)f.projects.forEach(function(p){if(p.sh&&p.sh.indexOf('me')>-1)c.push([u,p])});
 h+=c.length?fgridHtml(c):'<div class="empty">'+T('no_shared')+'</div>';return h}
P.eye='<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';P.eyex='<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/>';
try{SYX.push('fhid')}catch(e){}
function fpHid(id){return!!(PR.fhid&&PR.fhid[id])}
function fpPick(fr){
 return'<div class="fpp" style="display:flex;gap:8px;flex-wrap:wrap;margin:2px 0 14px">'+fr.map(function(u){var hd=fpHid(u.id);return'<span class="fqch'+(hd?' hd':'')+'"><button class="fqn" data-act="fprof" data-id="'+u.id+'" title="'+esc(u.name)+'">'+av(u.name,1,u.photo)+'<span class="small">'+esc(u.name)+'</span>'+onl(u.id)+'</button><button class="fqe" data-act="fphide" data-id="'+u.id+'" title="'+esc(T(hd?'fh_show':'fh_hide'))+'">'+I(hd?'eyex':'eye',16)+'</button></span>'}).join('')+'</div>'}
var _fpH=friendsHtml;friendsHtml=function(){
 if(!FV&&UI.fp&&!UI.chl&&PR.user){var p=fpHtml(UI.fp);if(p!==null)return p}
 if(FV||UI.chl||UI.ffp||!PR.user)return _fpH.apply(this,arguments);
 var fr=fpFr(),o=FU,h;
 if(!UI.facc&&PR.fhid)FU=FU.filter(function(u){return u.st!=='friend'||!fpHid(u.id)})
 try{h=_fpH.apply(this,arguments)}finally{FU=o}
 if(fr.length&&!UI.facc){var i=h.indexOf('<div class="top">');if(i>-1){var j=h.indexOf('</div>',i)+6;h=h.slice(0,j)+fpPick(fr)+h.slice(j)}}
 return h};
var _fpX=xAct;xAct=function(a,D2,b){
 if(a==='fprof'){var id=D2.id;if(UI.fp===id&&sec==='friends'&&!FV&&!UI.chl)return 1;var s0=bkSnap();closeM();UI.menu=null;UI.chl=false;UI.dm=null;FV=null;UI.fp=id;sec='friends';render();anim();scrollTo(0,0);bkNote(s0,false);return 1}
 if(a==='fphide'){PR.fhid=PR.fhid||{};PR.fhid[D2.id]=!PR.fhid[D2.id];if(!PR.fhid[D2.id])delete PR.fhid[D2.id];sp();render();return 1}
 return _fpX(a,D2,b)};
var _fpS=setSec;setSec=function(v){UI.fp=null;return _fpS.apply(this,arguments)};
var _fpN=nfNav;nfNav=function(g){UI.fp=null;return _fpN.apply(this,arguments)};
var _fpG=goP;goP=function(){UI.fp=null;return _fpG.apply(this,arguments)};
