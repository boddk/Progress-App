/* ===== cloud: Supabase accounts, sync, friends, sharing ===== */
var RT=null,SBU='https://yabnaniczyvkpczseyjj.supabase.co',SBK='sb_publishable_Bt42jzLDNI6isRixZu3r7g_RVQ1jpD8',sb=null,ME=null,SHK={},PT=null,PF=null,PEND=false,UUID=/^[0-9a-f-]{36}$/;
try{sb=window.supabase.createClient(SBU,SBK)}catch(e){sb=null}
function typing(){var a=document.activeElement;return!!(a&&(/^(INPUT|TEXTAREA)$/.test(a.tagName)||a.isContentEditable))}
function authHtml(){var r=UI.ac==='reg';
 return'<div class="card"><p class="muted small" style="margin:0 0 12px">'+T('acc_need')+'</p><div class="seg" style="margin-bottom:10px"><button data-act="acm" data-v="login"'+(!r?' class="on"':'')+'>'+T('login')+'</button><button data-act="acm" data-v="reg"'+(r?' class="on"':'')+'>'+T('register')+'</button></div>'+
 '<input class="fi" id="au" placeholder="'+esc(T('un_ph'))+'" style="margin-bottom:8px" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false"><input class="fi" id="ap" type="password" placeholder="'+esc(T('pw_ph'))+'" style="margin-bottom:10px" autocomplete="'+(r?'new-password':'current-password')+'">'+
 (r?'<p class="muted small" style="margin:-2px 0 10px">'+T('pw_hint')+'</p>':'')+'<p id="amsg" class="muted small" style="margin:0 0 10px;min-height:1em"></p><button class="btn pri" data-act="signin">'+I('out',18)+' '+T(r?'register':'login')+'</button></div>'}
function errMsg(e){var m=((e&&e.message)||'').toLowerCase();
 if(m.indexOf('invalid login')>-1)return T('bad_login');
 if(m.indexOf('already')>-1||m.indexOf('database error')>-1)return T('un_taken');
 if(m.indexOf('fetch')>-1||m.indexOf('network')>-1)return T('no_net');
 return(e&&e.message)||'Error'}
async function doAuth(){
 var m=$('amsg'),u=(($('au')||{}).value||'').trim().toLowerCase().replace(/^@/,''),p=($('ap')||{}).value||'',reg=UI.ac==='reg';
 if(!m)return;
 if(!sb){m.textContent=T('no_net');return}
 if(!/^[a-z0-9_]{3,20}$/.test(u)){m.textContent=T('un_err');return}
 if(!p){m.textContent=T('pw_ph');return}
 var pw=p.length<6?p+'_pr0gress':p,em=u+'@progressbar.app';m.textContent='…';
 try{var r=reg?await sb.auth.signUp({email:em,password:pw,options:{data:{username:u}}}):await sb.auth.signInWithPassword({email:em,password:pw});
  if(r.error){m.textContent=errMsg(r.error);return}
  if(!r.data.session){m.textContent=T('confirm_err');return}
  await onSession(r.data.session);toast(T('welcome',PR.user.name||('@'+PR.user.un)));if(reg&&typeof fOnb==='function')setTimeout(fOnb,700)}
 catch(e){m.textContent=errMsg(e)}}
async function onSession(se){
 ME=se.user.id;var un=(se.user.user_metadata&&se.user.user_metadata.username)||(se.user.email||'').split('@')[0],pr=await sb.from('profiles').select('username,name,avatar').eq('id',ME).maybeSingle(),p=pr.data;
 if(!p){var ie=await sb.from('profiles').insert({id:ME,username:un});if(ie.error)toast('DB: '+ie.error.message);p={username:un}}
 PR.user={id:ME,un:p.username||un,name:p.name||''};PR.prof=PR.prof||{};PR.prof.un=PR.user.un;
 if(p.name)PR.prof.name=p.name;else PR.prof.name=PR.prof.name||'';
 if(p.avatar)PR.prof.photo=p.avatar;
 sp();if((!p.name&&PR.prof.name)||(!p.avatar&&PR.prof.photo))cloudProf();
 var sr=await sb.from('shares').select('viewer,pid').eq('owner',ME);SHK={};(sr.data||[]).forEach(function(x){SHK[x.viewer+'|'+x.pid]=1});
 try{if(RT)sb.removeChannel(RT);RT=sb.channel('rt-'+ME).on('postgres_changes',{event:'*',schema:'public',table:'shares'},cloudFriendsSoon).on('postgres_changes',{event:'*',schema:'public',table:'friends'},cloudFriendsSoon).on('postgres_changes',{event:'*',schema:'public',table:'profiles'},cloudFriendsSoon).on('postgres_changes',{event:'*',schema:'public',table:'trackers'},function(){pull(false)}).on('postgres_changes',{event:'*',schema:'public',table:'comments'},function(){loadComments()}).subscribe()}catch(e){}
 await pull(true);await loadFriends(true);loadComments();if(sec==='me'||sec==='set')qrender()}
async function pull(first){
 if(!ME||PEND)return;if(!first){var q0=await sb.from('trackers').select('updated_at').eq('user_id',ME).maybeSingle();if(q0.data&&q0.data.updated_at===LS('prog_ts'))return}
 var r=await sb.from('trackers').select('data,updated_at').eq('user_id',ME).maybeSingle();
 if(r.error){return}
 var ts=LS('prog_ts'),same=LS('prog_uid')===ME;
 if(r.data&&r.data.data&&r.data.data.projects){
  if((first&&!same)||r.data.updated_at!==ts){if(typing()&&!first)return;if(!same)LS('prog_data_bak',LS('prog_data'));S=r.data.data;norm();LS('prog_data',JSON.stringify(S));LS('prog_ts',r.data.updated_at);LS('prog_uid',ME);cur=cur&&S.projects.some(function(p){return p.id===cur})?cur:null;render()}}
 else await doPush()}
function cloudPush(){if(!ME||!sb)return;PEND=true;clearTimeout(PT);PT=setTimeout(doPush,1200)}
async function doPush(){
 if(!ME)return;if(!navigator.onLine){PEND=true;return}PEND=false;
 var r=await sb.from('trackers').upsert({user_id:ME,data:S,updated_at:new Date().toISOString()}).select('updated_at').single();
 if(r.error){PEND=true;renderSide();return}
 LS('prog_ts',r.data.updated_at);LS('prog_uid',ME);await pushShares();renderSide()}
async function pushShares(){
 var want={},rows=[],now=new Date().toISOString();
 S.projects.forEach(function(p){if(p.arch)return;effSh(p).forEach(function(v){if(!UUID.test(v))return;var c=pubProj(p);c.sh=['me'];if((p.sh||[]).indexOf(v)<0)c.lim=1;c.lc=p.lc;want[v+'|'+p.id]=1;rows.push({owner:ME,viewer:v,pid:p.id,data:c,updated_at:now})})});
 (S.tsh||[]).forEach(function(v){if(UUID.test(v)){want[v+'|__today__']=1;rows.push({owner:ME,viewer:v,pid:'__today__',data:tdSnap(),updated_at:now})}});
 if(rows.length)await sb.from('shares').upsert(rows);
 if(typeof pubRows==='function'){var pr=pubRows();if(pr.length)await sb.from('public_links').upsert(pr,{onConflict:'token'})}
 for(var k in SHK){if(!want[k]){var q=k.split('|');await sb.from('shares').delete().eq('owner',ME).eq('viewer',q[0]).eq('pid',q[1])}}
 SHK=want}
function cloudProf(){if(!ME||!sb)return;clearTimeout(PF);PF=setTimeout(function(){sb.from('profiles').update({name:PR.prof.name||null,avatar:PR.prof.photo||null}).eq('id',ME).then(function(){})},800)}
/* Coalesce Realtime bursts; retain a slow reconciliation poll for missed events. */
var CFT=0,CFR=false,CFD=false;
function cloudFriendsSoon(){
 if(!ME||document.hidden||navigator.onLine===false)return;
 CFD=true;if(CFT||CFR)return;
 CFT=setTimeout(async function(){
  CFT=0;if(!ME||document.hidden||navigator.onLine===false){CFD=false;return}
  CFD=false;CFR=true;try{await loadFriends(false)}catch(e){}finally{CFR=false;if(CFD)cloudFriendsSoon()}
 },500)
}
async function loadFriends(force){
 if(!ME||!sb)return;var uid=ME;
 var a=await sb.from('profiles').select('id,username,name,avatar'),b=await sb.from('friends').select('a,b,status'),c=await sb.from('shares').select('owner,pid,data,updated_at').eq('viewer',uid);
 if(ME!==uid)return;
 if(a.error||b.error||c.error){var er=a.error||b.error||c.error;if(!/Load failed|Failed to fetch|Network|fetch/i.test(er.message||''))toast('DB: '+(er.message||er.code));return}var st={};
 (b.data||[]).forEach(function(r){var o=r.a===ME?r.b:r.a;st[o]=r.status==='accepted'?'friend':(r.b===ME?'in':'out')});
 FU=(a.data||[]).filter(function(p){return p.id!==ME}).map(function(p){return{id:p.id,un:p.username,name:p.name||p.username,photo:p.avatar||'',st:st[p.id]||'none'}});
 FDm={};FTd={};(c.data||[]).forEach(function(r){if(r.pid==='__today__'){FTd[r.owner]={data:r.data,ts:r.updated_at};return}var f=FDm[r.owner]=FDm[r.owner]||{id:r.owner,projects:[]};f.projects.push(r.data)});Object.keys(FDm).forEach(function(k){normP(FDm[k].projects)});
 if(FV&&!FDm[FV.f])FV=null;
 if(typeof ntFriends==='function')ntFriends();var sig=JSON.stringify([FU,FDm,FTd]);if(!force&&sig===window._fsig)return;window._fsig=sig;if(force||!typing())qrender()}
async function cloudFr(a,id){
 if(!ME){toast(T('need_login'));return}
 var r;
 if(a==='fask')r=await sb.from('friends').insert({a:ME,b:id});
 else if(a==='facc')r=await sb.from('friends').update({status:'accepted'}).eq('a',id).eq('b',ME);
 else r=await sb.from('friends').delete().or('and(a.eq.'+ME+',b.eq.'+id+'),and(a.eq.'+id+',b.eq.'+ME+')');
 if(r&&r.error)toast(T('sync_err'));await loadFriends(true)}
async function logout(){try{await sb.auth.signOut()}catch(e){}ME=null;SHK={};PR.user=null;PR.prof={};FU=[];FDm={};FTd={};FV=null;try{if(RT)sb.removeChannel(RT)}catch(e){}RT=null;sp();render()}
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target&&(e.target.id==='ap'||e.target.id==='au')){e.preventDefault();doAuth()}});
/* Keep failed-save retries prompt; avoid fetching every avatar and shared project every 8s. */
setInterval(function(){if(ME&&!document.hidden&&PEND)doPush()},8000);
setInterval(function(){if(ME&&!document.hidden&&!PEND&&navigator.onLine!==false)pull(false)},30000);
setInterval(cloudFriendsSoon,60000);
addEventListener('online',function(){if(ME){if(PEND)doPush();else if(!document.hidden)pull(false);cloudFriendsSoon()}renderSide()});addEventListener('offline',function(){renderSide()});
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
document.addEventListener('visibilitychange',function(){if(ME&&!document.hidden){pull(false);cloudFriendsSoon()}});
(function(){if(PR.user&&!PR.user.id){PR.user=null;sp()}
 if(!sb||/^#v=/.test(location.hash))return;sb.auth.getSession().then(function(r){if(r.data&&r.data.session)onSession(r.data.session);else if(PR.user&&!PR.dev){PR.user=null;PR.prof={};sp();render()}})})();
