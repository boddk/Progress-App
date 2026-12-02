/* ---- saved shared links (in-app viewer) ---- */
var LKS=[],LKLD=0,LKSV={};
(function(){var A={ru:{lk_sh:'Со мной поделились',lk_in:'Ссылки, которыми с тобой поделились. Открываются внутри приложения'},en:{lk_sh:'Shared with me',lk_in:'Links shared with you. They open inside the app'},uk:{lk_sh:'Зі мною поділилися',lk_in:'Посилання, якими з тобою поділилися. Відкриваються всередині застосунку'}};for(var l in A)Object.assign(D[l],A[l])})();
(function(){var st=document.createElement('style');st.textContent='#pv.inapp{max-width:760px;margin:0 auto;padding:4px 0 90px;font-family:var(--ff)}#pv .card{margin:14px 0}#pv .vr{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:4px 0}#pv .vc{padding:8px 12px;margin:6px 0;border-radius:16px;background:var(--tr)}#pv .stg{display:block}#pv .vc.o{background:color-mix(in srgb,var(--ac) 14%,var(--cd))}#pv input{font:inherit;color:inherit}#pv .legend .lgs{display:block}#pv .legend .lt{display:block;padding-left:20px;font-size:.86em;opacity:.8}.lkr{display:flex;align-items:center;gap:10px;padding:8px 4px;cursor:pointer}.lkr .lkt{flex:1;min-width:0}.lkr .lkt b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';document.head.appendChild(st)})();
var _vlg=vLogo;vLogo=function(){return UI.lk?'<div style="margin:0 0 6px">'+ib('slkback','back','',T('back'))+'</div>':_vlg()};
var _vp33=vPaint;vPaint=function(h){_vp33(UI.lk?vLogo()+h:h)};
var _vl33=vLoad;vLoad=async function(){await _vl33.apply(this,arguments);lkSave()};
function lkSave(){if(!UI.lk||!ME||!sb||!VD||!VD.data||!VD.data.p||LKSV[VIEW])return;try{if(pubRows().some(function(x){return x.token===VIEW}))return}catch(e){}LKSV[VIEW]=1;var t=VIEW,ti=VD.data.p.name||'',by=VD.data.by||'';sb.from('saved_links').upsert({user_id:ME,token:t,title:ti,by:by,added_at:new Date().toISOString()},{onConflict:'user_id,token'}).then(function(){LKLD=0;lkList()})}
async function lkList(){if(!ME||!sb||LKLD)return;LKLD=1;var r=await sb.from('saved_links').select('token,title,by,added_at').order('added_at',{ascending:false});if(r.error){LKLD=0;return}LKS=r.data||[];if(sec==='friends'&&!FV&&!UI.chl&&!UI.ffp&&!typing())render()}
function lkBlock(){if(!PR.user)return'';if(!LKLD&&ME)setTimeout(lkList,0);if(!LKS.length)return'';return'<section class="card"><h2 style="margin-bottom:4px">'+T('lk_sh')+'</h2>'+LKS.map(function(x){return'<div class="lkr" data-act="slkopen" data-t="'+esc(x.token)+'"><span class="lkt"><b>'+esc(x.title||'—')+'</b><span class="muted small">'+esc(x.by||'')+'</span></span>'+ib('slkdel','x','',T('del'))+'</div>'}).join('')+'</section>'}
var _mh33=meHtml;meHtml=function(){if(UI.lk){VIEW=UI.lk;VK='';setTimeout(vLoad,0);return'<div id="pv" class="inapp"></div>'}return _mh33()};
var _fh33=friendsHtml;friendsHtml=function(){var h=_fh33.apply(this,arguments);if(FV||UI.chl||UI.ffp)return h;return h+lkBlock()};
var _ss33=setSec;setSec=function(v){UI.lk=null;VIEW=undefined;return _ss33.apply(this,arguments)};
var _xv33=xAct;xAct=function(a,D2,b){
 if(a==='slkopen'){UI.lk=D2.t;VIEW=D2.t;VD=null;VK='';LKSV[D2.t]=0;sec='me';FV=null;UI.chl=false;render();scrollTo(0,0);return 1}
 if(a==='slkback'){UI.lk=null;VIEW=undefined;VD=null;sec='friends';render();scrollTo(0,0);return 1}
 if(a==='slkdel'){var t=D2.t;LKS=LKS.filter(function(x){return x.token!==t});if(sb&&ME)sb.from('saved_links').delete().eq('token',t).eq('user_id',ME).then(function(){});render();return 1}
 return _xv33.apply(this,arguments)};
document.addEventListener('click',function(e){if(UI.lk&&e.target.closest&&e.target.closest('#pv.inapp'))vClick(e)},true);
setInterval(function(){if(UI.lk&&sec==='me'&&!document.hidden)vLoad()},10000);
if(LKIN){setTimeout(function(){UI.lk=LKIN;VIEW=LKIN;sec='me';FV=null;render()},60);var _lkw=setInterval(function(){if(ME){clearInterval(_lkw);lkSave()}},400);setTimeout(function(){clearInterval(_lkw)},20000)}
