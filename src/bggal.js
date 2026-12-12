/* ===== галерея фонов: все фоны хранятся (на сервере), переключение как обои на Mac, выключить не удаляя, фон для всех видов или только для одного ===== */
(function(){var A={
ru:{bgg_on:'Показывать фон',bgg_all:'Для всех видов',bgg_one:'Только для вида «{s}»',bgg_del:'Удалить фон',bgg_add:'Добавить фон',bgg_lg:'Войди в аккаунт, чтобы фоны сохранялись'},
en:{bgg_on:'Show background',bgg_all:'For all styles',bgg_one:'Only for “{s}” style',bgg_del:'Delete background',bgg_add:'Add background',bgg_lg:'Sign in to keep your backgrounds'},
uk:{bgg_on:'Показувати фон',bgg_all:'Для всіх видів',bgg_one:'Лише для виду «{s}»',bgg_del:'Видалити фон',bgg_add:'Додати фон',bgg_lg:'Увійди в акаунт, щоб фони зберігалися'}};
for(var l in A)Object.assign(D[l],A[l])})();

function bgL(){PR.bgs=PR.bgs||[];return PR.bgs}
function bgAdd(u){if(!thBgOk(u))return null;var e=bgL().find(function(x){return x.u===u});if(!e){e={id:'b'+uid(),u:u,sc:''};bgL().push(e)}return e}
/* какой фон сейчас должен стоять */
function bgWant(){if(PR.bgoff)return null;var s=styCur(),L=bgL();return L.find(function(x){return x.sc===s})||L.find(function(x){return x.id===PR.bga&&!x.sc})||null}
var BGLOAD=0;
function bgSync(){var w=bgWant();
 if(!w){if(BGI){BGI='';PR.bgu='';try{localStorage.removeItem('prog_bg')}catch(e){}sp();render0()}return}
 if(PR.bgu===w.u&&BGI)return;
 var my=++BGLOAD;thBgLoad(w.u).then(function(d){if(my!==BGLOAD)return;try{localStorage.setItem('prog_bg',d)}catch(e){}BGI=d;PR.bgu=w.u;PR.bgk=thBgKey();sp();render0()}).catch(function(){})}
function render0(){BGSKIP=1;try{render()}finally{BGSKIP=0}}
var BGSKIP=0;

/* перенос старого единственного фона в галерею */
(function(){try{if(PR.bgu&&thBgOk(PR.bgu)){var e=bgAdd(PR.bgu);if(e&&!PR.bga)PR.bga=e.id;sp()}}catch(e){}})();

/* фон из темы попадает в галерею */
var _thApG=thApply;thApply=function(t){if(t&&t.bg&&thBgOk(t.bg)){var e=bgAdd(t.bg);if(e){PR.bga=e.id;PR.bgoff=false}}return _thApG.apply(this,arguments)};

/* свой загруженный фон сразу уходит на сервер и в галерею */
document.addEventListener('change',function(e){if(!e.target||e.target.id!=='bgf')return;var t0=Date.now();(function wait(){if(BGI&&PR.bgk!==thBgKey()){thBgUp().then(function(u){if(u){var x=bgAdd(u);if(x){PR.bga=x.id;PR.bgoff=false}sp();render()}})}else if(Date.now()-t0<6000)setTimeout(wait,200)})()},true);

var _lkBg=lookApply;lookApply=function(){var r=_lkBg.apply(this,arguments);try{bgSync()}catch(e){}return r};

function bgGalHtml(){var L=bgL(),w=bgWant(),s=styCur(),sn=T('sty_'+s);
 var h='<div class="bggal">'+L.map(function(x){return'<button class="bgt'+(w&&w.id===x.id?' on':'')+'" data-act="bgsel" data-v="'+x.id+'" style="background-image:url(\''+x.u+'\')">'+(x.sc?'<i>'+esc(T('sty_'+x.sc))+'</i>':'')+'</button>'}).join('')+'<button class="bgt bgadd" data-act="bgpick" title="'+esc(T('bgg_add'))+'">'+I('plus',22)+'</button></div>';
 if(!ME&&!L.length)h+='<div class="muted small" style="margin:6px 0">'+esc(T('bgg_lg'))+'</div>';
 if(L.length)h+='<div class="setrow"><span>'+esc(T('bgg_on'))+'</span>'+swb('bgoff',!PR.bgoff)+'</div>';
 if(w){h+='<div class="seg" style="margin:6px 0 4px"><button data-act="bgsc" data-v=""'+(!w.sc?' class="on"':'')+'>'+esc(T('bgg_all'))+'</button><button data-act="bgsc" data-v="'+s+'"'+(w.sc===s?' class="on"':'')+'>'+esc(T('bgg_one').replace('{s}',sn))+'</button></div>'+
  '<div style="margin-top:6px"><button class="btn sm" data-act="bgdel" data-v="'+w.id+'">'+I('trash',16)+' '+esc(T('bgg_del'))+'</button></div>'}
 return h}

var _rdBgg=render;render=function(){var r=_rdBgg.apply(this,arguments);if(BGSKIP)return r;try{
 var pk=document.querySelector('main [data-act=bgpick]:not(.bgadd)');if(pk&&!document.querySelector('.bggal')){var row=pk.parentNode;row.style.display='none';var x=row.parentNode.querySelector('[data-act=bgx]');row.insertAdjacentHTML('afterend','<div class="bggw">'+bgGalHtml()+'</div>')}
}catch(e){}return r};

var _xBgg=xAct;xAct=function(a,D2,b){var v=D2&&D2.v;
 if(a==='bgsel'){var e=bgL().find(function(x){return x.id===v});if(!e)return 1;var s=styCur();if(e.sc&&e.sc!==s){e.sc=''}
  bgL().forEach(function(x){if(x!==e&&x.sc===s)x.sc=''});PR.bga=e.id;PR.bgoff=false;PR.bgu='';sp();bgSync();render();return 1}
 if(a==='bgoff'){PR.bgoff=!PR.bgoff;sp();if(PR.bgoff){BGI='';try{localStorage.removeItem('prog_bg')}catch(e){}PR.bgu=''}bgSync();render();return 1}
 if(a==='bgsc'){var w=bgWant();if(w){var s2=styCur();if(v){bgL().forEach(function(x){if(x.sc===s2)x.sc=''});w.sc=s2;if(PR.bga===w.id){var o=bgL().find(function(x){return!x.sc});PR.bga=o?o.id:''}}else{w.sc='';PR.bga=w.id}sp();render()}return 1}
 if(a==='bgdel'){PR.bgs=bgL().filter(function(x){return x.id!==v});if(PR.bga===v)PR.bga='';BGI='';PR.bgu='';try{localStorage.removeItem('prog_bg')}catch(e){}sp();bgSync();render();return 1}
 return _xBgg.apply(this,arguments)};

(function(){var st=document.createElement('style');st.textContent=
'.bggal{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;margin:4px 0 10px}'+
'.bgt{position:relative;aspect-ratio:16/10;border-radius:10px;border:2px solid transparent;background:var(--tr) center/cover no-repeat;padding:0;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.2);overflow:hidden}'+
'.bgt.on{border-color:var(--ac);box-shadow:0 0 0 2px color-mix(in srgb,var(--ac) 35%,transparent)}'+
'.bgt i{position:absolute;left:4px;bottom:4px;font-style:normal;font-size:10px;padding:1px 6px;border-radius:6px;background:rgba(0,0,0,.55);color:#fff}'+
'.bgt.bgadd{display:flex;align-items:center;justify-content:center;background:var(--tr);color:var(--tx);border:2px dashed var(--bd);box-shadow:none}'+
'body:is(.aero,.sq,.y00,.y10,.vk,.term,.aqua) .bgt{border-radius:4px}';
document.head.appendChild(st)})();
setTimeout(function(){try{bgSync()}catch(e){}},1200);
