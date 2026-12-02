
(function(){var A={ru:{sy_t:'Синхронизировать настройки',sy_d:'Тема, подсказки и оформление — одинаково на всех устройствах (масштаб и ширина у каждого свои)',ps_pick:'Сортировка проектов'},en:{sy_t:'Sync settings',sy_d:'Theme, hints and look are the same on all devices (zoom and width stay per device)',ps_pick:'Sort projects'},uk:{sy_t:'Синхронізувати налаштування',sy_d:'Тема, підказки та вигляд — однакові на всіх пристроях (масштаб і ширина в кожного свої)',ps_pick:'Сортування проєктів'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
var SYX=['dev','zoom','cw','pin','sy','prof','user','v6','v7','fpin'],PUL=0,PUT=0;
function syData(){var o={};Object.keys(PR).forEach(function(k){if(SYX.indexOf(k)>-1)return;var v=PR[k];if(typeof v==='string'&&v.length>20000)return;o[k]=v});return o}
function syPush(){clearTimeout(PUT);PUT=setTimeout(function(){if(!ME||!sb||PR.sy===false||!PUL)return;sb.from('prefs').upsert({user_id:ME,data:syData(),updated_at:new Date().toISOString()}).then(function(r){if(r&&r.error&&!window._syw){window._syw=1;toast('Sync: '+String(r.error.message).slice(0,70))}})},1500)}
var _sp0=sp;sp=function(){_sp0();syPush()};
async function syPull(){try{var r=await sb.from('prefs').select('data').eq('user_id',ME).maybeSingle();if(r.error){toast('Sync: '+String(r.error.message).slice(0,70));return}PUL=1;if(r.data&&r.data.data&&PR.sy!==false){var d=r.data.data;Object.keys(d).forEach(function(k){if(SYX.indexOf(k)<0)PR[k]=d[k]});_sp0();if(typeof applyTheme==='function')applyTheme();render()}else if(!r.error)syPush()}catch(e){}}
setInterval(function(){if(ME&&sb&&!PUL&&!window.SYB){window.SYB=1;syPull()}if(!ME)window.SYB=0,PUL=0},1200);
var _xsy=xAct;xAct=function(a,D2,b){
 if(a==='sytog'){PR.sy=PR.sy===false;sp();if(PR.sy!==false)syPull();render();return 1}
 if(a==='psrt'){var o=['','dl','pct','az','rec'],ic=['rows','cal','pie','list','hist'];modal('<h2 style="margin:0 30px 10px 0">'+T('ps_pick')+'</h2><div class="pm sortm" style="position:static;box-shadow:none;background:none;padding:0;width:100%;display:block">'+o.map(function(k,i){return'<button class="sorto'+((PR.ps||'')===k?' on':'')+'" data-act="psel" data-v="'+k+'">'+I(ic[i],18)+'<span>'+T('ps_'+(k||'c')).replace(/^[^:]*:\s*/,'')+'</span></button>'}).join('')+'</div>');return 1}
 if(a==='psel'){PR.ps=D2.v||'';sp();closeM();render();return 1}
 return _xsy(a,D2,b)};
var _sh5=setHtml;setHtml=function(){var h=_sh5();if(!PR.user)return h;var c='<div class="card"><div class="setrow"><span style="flex:1">'+T('sy_t')+'<div class="muted small">'+T('sy_d')+'</div></span>'+swx('sytog',PR.sy!==false)+'</div></div>',i=h.lastIndexOf('</div>');return h+c};
