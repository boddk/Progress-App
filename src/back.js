/* ---- кнопка «Назад» сверху: история переходов внутри приложения ---- */
var HS=[];
function bkSnap(){return{sec:sec,cur:cur,fv:FV?JSON.stringify(FV):'',fvo:FV,chl:!!UI.chl,lk:UI.lk||null,fp:UI.fp||null,y:window.scrollY}}
function bkSame(a,b){return a&&b&&a.sec===b.sec&&a.cur===b.cur&&a.fv===b.fv&&a.chl===b.chl&&a.lk===b.lk&&a.fp===b.fp}
function bkNote(s0,top){try{var s1=bkSnap();if(!bkSame(s0,s1)){if(top)HS=[];else if(HS.length&&bkSame(HS[HS.length-1],s1))HS.pop();else if(!HS.length||!bkSame(HS[HS.length-1],s0)){HS.push(s0);if(HS.length>30)HS.shift()}}bkChip()}catch(e){}}
function bkPop(){var s=HS.pop();if(!s){if(UI.chl&&sec==='friends'){if(UI.chl!=='list'){UI.chl='list';UI.dm=null}else UI.chl=null;render();scrollTo(0,0)}bkChip();return 1}closeM();UI.lk=s.lk;sec=s.sec;cur=s.cur;FV=s.fvo;UI.chl=s.chl;UI.fp=s.fp||null;render();scrollTo(0,s.y||0);bkChip();return 1}
function bkChip(){var el=$('bkc');if(!el){el=document.createElement('div');el.id='bkc';document.body.appendChild(el)}
 var bkS=HS.length||(sec==='friends'&&UI.chl&&PR.user);document.body.classList.toggle('hasbk',!!bkS);el.innerHTML=bkS?'<button class="bkb" data-act="nbback" title="'+esc(T('back'))+'">'+I('back',22)+'</button>':'';
 if(bkS&&wide()){var a=$('app'),r=a&&a.getBoundingClientRect();if(r)el.style.left=Math.max(12,r.left+6)+'px'}else el.style.left=''}
var _xbk=xAct;xAct=function(a,D2,b){
 if(a==='nbback')return bkPop();
 var s0=bkSnap(),top=!!(b&&b.closest&&b.closest('#nav,#side'));
 var r=_xbk.apply(this,arguments);if(r)bkNote(s0,top);else setTimeout(function(){bkNote(s0,top)},0);return r};
var _nbk=nfNav;nfNav=function(g){var s0=bkSnap();var r=_nbk.apply(this,arguments);bkNote(s0,false);return r};
var _rbk=render;render=function(){var r=_rbk.apply(this,arguments);try{bkChip()}catch(e){}return r};

function mtgIc(){var g=$('mtg'),m=$('mtop');if(g&&m)g.innerHTML=I(m.classList.contains('mtx')?'cr':'more',22)}
var _xmt=xAct;xAct=function(a,D2,b){if(a==='mtx'){var m=$('mtop');m.classList.toggle('mtx');mtgIc();return 1}return _xmt.apply(this,arguments)};
var _rmt=render;render=function(){var r=_rmt.apply(this,arguments);try{mtgIc()}catch(e){}return r};
