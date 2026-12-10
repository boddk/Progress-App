/* --- на завтра: перенос, возврат, автоперенос каждый день --- */
(function(){var A={ru:{tm_btn:'Перенести на завтра',tm_back:'Вернуть на сегодня',tm_grp:'Завтра',tm_roll:'Переносить каждый день, пока не сделано',tm_done:'готово {0}',tm_moved:'Перенесено на завтра',tm_empty:'На завтра пока ничего'},en:{tm_btn:'Move to tomorrow',tm_back:'Move back to today',tm_grp:'Tomorrow',tm_roll:'Roll over every day until done',tm_done:'done {0}',tm_moved:'Moved to tomorrow',tm_empty:'Nothing for tomorrow yet'},uk:{tm_btn:'Перенести на завтра',tm_back:'Повернути на сьогодні',tm_grp:'Завтра',tm_roll:'Переносити щодня, доки не зроблено',tm_done:'готово {0}',tm_moved:'Перенесено на завтра',tm_empty:'На завтра поки нічого'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
function tmKey(){return ds(new Date(Date.now()-6*36e5+864e5))}
var TMR=0;
function tmAuto(){var dk=dayKey();if(!S||!S.today)return;var ch=0;S.today.forEach(function(x){if(x.roll&&!tdn(x)&&x.day<dk){x.day=dk;delete x.mvf;ch=1}});if(ch){try{save()}catch(e){}}}
var _tiTm=titem;titem=function(it,dk,earl){var H=_tiTm.apply(this,arguments);if(earl)return H;var pr=tpr(it),e=UI.tedit,part=pr>0&&pr<100;
 if(!TMR&&!(e||part||it.roll))return H;
 var A='data-id="'+it.id+'"',b='';
 if(TMR)b+=ib('tmback','back',A,T('tm_back'),'on');
 else if(tdn(it)===false||pr<100)b+=ib('tmgo','moon',A,T('tm_btn'));
 if(!tdn(it)&&(e||it.roll))b+=ib('tmroll','rep',A,T('tm_roll'),it.roll?'on':'');
 if(!b)return H;var i=H.lastIndexOf('</div>');return H.slice(0,i)+'<div class="acts" style="margin:2px 0 4px 34px">'+b+'</div>'+H.slice(i)};
var _tdTm=todayHtml;todayHtml=function(){tmAuto();var h=_tdTm.apply(this,arguments),tk=tmKey(),L=S.today.filter(function(x){return x.day===tk});
 if(!L.length&&!UI.tmo)return h;
 var dn=L.filter(function(x){return tdn(x)}).length,o=UI.tmo!==false&&UI.tmo!==0?UI.tmo:0,open=!!UI.tmo;
 var g='<div class="grp"><button style="padding:0;color:inherit;display:inline-flex;align-items:center;gap:8px" data-act="tmtog">'+I(open?'cu':'cd',16)+' '+I('moon',16)+' '+T('tm_grp')+' · '+L.length+(dn?' · '+T('tm_done',dn):'')+'</button></div>';
 if(open){TMR=1;try{g+=L.length?L.map(function(x){return titem(x,dayKey())}).join(''):'<div class="muted small" style="margin:6px 4px">'+T('tm_empty')+'</div>'}finally{TMR=0}}
 var i=h.indexOf('<p class="muted small" style="margin:16px 4px">');return i<0?h+g:h.slice(0,i)+g+h.slice(i)};
var _xTm=xAct;xAct=function(a,D2,b){
 if(a==='tmgo'||a==='tmback'||a==='tmroll'){var it=S.today.find(function(x){return x.id===D2.id});if(!it)return 1;
  if(a==='tmgo')mut(function(){it.mvf=dayKey();it.day=tmKey()},'h_td',[it.name]),toast(T('tm_moved'));
  else if(a==='tmback')mut(function(){it.day=dayKey();delete it.mvf},'h_td',[it.name]);
  else mut(function(){if(it.roll)delete it.roll;else it.roll=1},'h_td',[it.name]);return 1}
 if(a==='tmtog'){UI.tmo=!UI.tmo;render();return 1}
 return _xTm.apply(this,arguments)};
