/* ---- профиль друга + выбор друга во вкладке «Друзья» ---- */
function fpFr(){return FU.filter(function(u){return u.st==='friend'})}
function fpHtml(id){
 var u=FU.find(function(x){return x.id===id&&x.st==='friend'});if(!u){UI.fp=null;return null}
 var h='<div class="card fpc" style="display:flex;gap:14px;align-items:center"><span class="fpbig">'+av(u.name,0,u.photo)+'</span><div style="min-width:0;flex:1"><h2 class="pt" style="margin:0;overflow-wrap:anywhere">'+esc(u.name)+'</h2><div class="muted small">@'+esc(u.un||u.id)+'</div></div></div>';
 var td=ftdHtml([u]);h+=fsBar()+(td||'<div class="card"><div class="muted" style="padding:6px 0">'+T('td_none')+'</div></div>');
 var f=FDm[u.id],c=[];if(f)f.projects.forEach(function(p){if(p.sh&&p.sh.indexOf('me')>-1)c.push([u,p])});
 h+=c.length?fgridHtml(c):'<div class="empty">'+T('no_shared')+'</div>';return h}
function fpPick(fr){
 return'<div class="duop fpp" style="display:flex;gap:8px;flex-wrap:wrap;margin:2px 0 14px">'+ib('fpick','users','data-id=""',T('friends'),UI.ffil?'':'on')+fr.map(function(u){var on=UI.ffil===u.id;return'<button class="icon'+(on?' on':'')+'" style="width:auto;padding:4px 12px 4px 4px;gap:8px;display:inline-flex;align-items:center" data-act="fpick" data-id="'+u.id+'" title="'+esc(u.name)+'">'+av(u.name,1,u.photo)+'<span class="small">'+esc(u.name)+'</span></button>'}).join('')+'</div>'}
var _fpH=friendsHtml;friendsHtml=function(){
 if(!FV&&UI.fp&&!UI.chl&&PR.user){var p=fpHtml(UI.fp);if(p!==null)return p}
 if(FV||UI.chl||UI.ffp||!PR.user)return _fpH.apply(this,arguments);
 var fr=fpFr(),o=FU,h;
 if(UI.ffil&&!fr.some(function(u){return u.id===UI.ffil}))UI.ffil=null;
 if(UI.ffil&&!UI.facc){FU=FU.filter(function(u){return u.id===UI.ffil})}
 try{h=_fpH.apply(this,arguments)}finally{FU=o}
 if(fr.length>1&&!UI.facc){var i=h.indexOf('<div class="top">');if(i>-1){var j=h.indexOf('</div>',i)+6;h=h.slice(0,j)+fpPick(fr)+h.slice(j)}}
 return h};
var _fpX=xAct;xAct=function(a,D2,b){
 if(a==='fprof'){var id=D2.id;if(UI.fp===id&&sec==='friends'&&!FV&&!UI.chl)return 1;var s0=bkSnap();closeM();UI.menu=null;UI.chl=false;UI.dm=null;FV=null;UI.fp=id;sec='friends';render();anim();scrollTo(0,0);bkNote(s0,false);return 1}
 if(a==='fpick'){UI.ffil=D2.id||null;render();return 1}
 return _fpX(a,D2,b)};
var _fpS=setSec;setSec=function(v){UI.fp=null;return _fpS.apply(this,arguments)};
var _fpN=nfNav;nfNav=function(g){UI.fp=null;return _fpN.apply(this,arguments)};
var _fpG=goP;goP=function(){UI.fp=null;return _fpG.apply(this,arguments)};
