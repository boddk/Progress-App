/* ---- settings hub (account on top, groups as pages with a back button) ---- */
P.listr='<path d="M5 7h14M5 12h14M10 17h9"/>';
(function(){var A={ru:{hub_in:'Войти или создать аккаунт'},en:{hub_in:'Sign in or create an account'},uk:{hub_in:'Увійти або створити акаунт'}};for(var l in A)Object.assign(D[l],A[l])})();
var _sh41=setHtml;setHtml=function(){var h=_sh41.apply(this,arguments);if(UI.hs)return h;
 var t=document.createElement('div');t.innerHTML=h;var kids=[].slice.call(t.children),grps=kids.filter(function(e){return e.classList.contains('sgrp')});if(!grps.length)return h;
 var pt=kids.find(function(e){return e.classList.contains('pt')}),others=kids.filter(function(e){return e!==pt&&!e.classList.contains('sgrp')});
 if(UI.sgp!=null&&grps[UI.sgp]){var g=grps[UI.sgp],tt=g.querySelector('.sgh'),ttl=tt?tt.textContent:'';if(tt)tt.remove();return'<div class="top">'+ib('sgback','back','',T('back'))+'<span class="sp"></span></div><h2 class="pt">'+esc(ttl)+'</h2>'+g.outerHTML}
 var u=PR.user,row=function(act,attr,ic,title,sub){return'<div class="hubr" data-act="'+act+'" '+attr+'><span class="hubi">'+ic+'</span><span style="flex:1;min-width:0"><b style="font-weight:500">'+esc(title)+'</b>'+(sub?'<span class="muted small" style="display:block">'+esc(sub)+'</span>':'')+'</span>'+I('cr',18)+'</div>'};
 var out=pt?pt.outerHTML:'<h2 class="pt">'+T('settings')+'</h2>';
 out+='<div class="card">'+row('sec','data-v="me"',meAv(1),u?myName():T('hub_in'),u?'@'+(u.un||''):'')+(u?row('sec','data-v="friends"',I('users',22),T('friends'),''):'')+'</div>';
 var ic=['theme','bell','dl','info'];
 out+='<div class="card">'+grps.map(function(e,i){var tt=e.querySelector('.sgh');return row('sgo','data-i="'+i+'"',I(ic[i]||'gear',22),tt?tt.textContent:'','')}).join('')+'</div>';
 return out+others.map(function(e){return e.outerHTML}).join('')};
var _ss41=setSec;setSec=function(){UI.sgp=null;return _ss41.apply(this,arguments)};
var _xv41=xAct;xAct=function(a,D2,b){
 if(a==='sgo'){UI.sgp=+D2.i;render();scrollTo(0,0);return 1}
 if(a==='sgback'){UI.sgp=null;render();scrollTo(0,0);return 1}
 return _xv41.apply(this,arguments)};
