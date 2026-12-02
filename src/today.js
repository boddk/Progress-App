/* Today list: share with friends + image */
var FTd={};
function tdItems(){var dk=dayKey();return S.today.filter(function(x){return x.day===dk})}
function tdSnap(){return{day:dayKey(),items:tdItems().map(function(x){return{i:x.id,n:x.name,p:tpr(x),m:zmode(x)==='check'?'c':'s',t:(x.tasks||[]).map(function(t){return{n:t.name,p:tp(t),m:t.m==='slider'?'s':'c'}})}})}}
var BGIm=null,GRC=null;
function hexA(h,a){h=String(h||'#000');if(h[0]!=='#')return h;h=h.slice(1);if(h.length===3)h=h.split('').map(function(c){return c+c}).join('');var n=parseInt(h,16);return'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')'}
function grainTile(){if(GRC)return GRC;var c=document.createElement('canvas');c.width=c.height=180;var x=c.getContext('2d'),d=x.createImageData(180,180),i,v;for(i=0;i<d.data.length;i+=4){v=Math.random()<.5?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=Math.random()*7}x.putImageData(d,0,0);return GRC=c}
function paintBg(x,W,H,C,ac,th){x.fillStyle=C.bg;x.fillRect(0,0,W,H);if(!th)return;
 var im=BGIm&&BGIm.complete&&BGIm.naturalWidth?BGIm:null,g;
 if(BGI&&im){var r=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*r,h=im.naturalHeight*r;x.drawImage(im,(W-w)/2,(H-h)/2,w,h);x.fillStyle='rgba(0,0,0,'+((PR.bgdim||0)/100)+')';x.fillRect(0,0,W,H)}
 else if(PR.grad===1){g=x.createLinearGradient(0,0,W*.5,H);g.addColorStop(0,hexA(ac,.2));g.addColorStop(.62,hexA(ac,0));x.fillStyle=g;x.fillRect(0,0,W,H)}
 else if(PR.grad===2){g=x.createRadialGradient(W*.08,0,0,W*.08,0,W*.95);g.addColorStop(0,hexA(ac,.42));g.addColorStop(1,hexA(ac,0));x.fillStyle=g;x.fillRect(0,0,W,H);g=x.createRadialGradient(W,H,0,W,H,W*.85);g.addColorStop(0,hexA(ac,.32));g.addColorStop(1,hexA(ac,0));x.fillStyle=g;x.fillRect(0,0,W,H)}
 else if(PR.grad===3){var R=W*.7,q=[[.15,.1,ac,.34],[.85,.4,'#6a5cff',.26],[.4,1,'#ff4d8d',.2]];q.forEach(function(c){g=x.createRadialGradient(W*c[0],H*c[1],0,W*c[0],H*c[1],R);g.addColorStop(0,hexA(c[2],c[3]));g.addColorStop(1,hexA(c[2],0));x.fillStyle=g;x.fillRect(0,0,W,H)})}
 else if(PR.grad===4){g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,hexA(ac,.26));g.addColorStop(.7,hexA(ac,0));x.fillStyle=g;x.fillRect(0,0,W,H)}
 else if(PR.grad===5){g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,hexA(ac,.3));g.addColorStop(.45,hexA(ac,0));g.addColorStop(1,hexA('#6a5cff',.22));x.fillStyle=g;x.fillRect(0,0,W,H)}
 if(PR.grain){x.fillStyle=x.createPattern(grainTile(),'repeat');x.fillRect(0,0,W,H)}}
function shareBack(x,W,H,C,ac,o){paintBg(x,W,H,C,ac,o.bg);
 if(o.gl){try{x.save();rr(x,40,40,W-80,H-80,56);x.clip();x.filter='blur(22px)';paintBg(x,W,H,C,ac,o.bg);x.filter='none';x.restore()}catch(e){}
  x.fillStyle=hexA(C.cd,.36);rr(x,40,40,W-80,H-80,56);x.fill();x.strokeStyle='rgba(255,255,255,.14)';x.lineWidth=2;x.stroke()}
 else{x.fillStyle=C.cd;rr(x,40,40,W-80,H-80,56);x.fill()}}
function shOpts(bg,gl,kb,kg){return'<div class="setrow"><span>'+T('sh_bg')+'</span><button class="sw'+(bg?' on':'')+'" data-act="'+kb+'"></button></div><div class="setrow"><span>'+T('sh_gl')+'</span><button class="sw'+(gl?' on':'')+'" data-act="'+kg+'"></button></div>'}
function tdShareHtml(){
 var tab=UI.tdtab||'f',h='<h2>'+T('td_share')+'</h2><div class="seg" style="margin-bottom:12px"><button data-act="tdtab" data-v="f"'+(tab==='f'?' class="on"':'')+'>'+T('share_f')+'</button><button data-act="tdtab" data-v="i"'+(tab==='i'?' class="on"':'')+'>'+T('share_img')+'</button></div>';
 if(tab==='f'){var fr=FU.filter(function(u){return u.st==='friend'}),sh=S.tsh||[];
  h+='<p class="muted small">'+T('td_share_h')+'</p>'+(PR.user?(fr.length?fr.map(function(u){return'<div class="setrow">'+av(u.name,1,u.photo)+'<span style="flex:1;margin-left:10px">'+esc(u.name)+'</span><button class="sw'+(sh.indexOf(u.id)>-1?' on':'')+'" data-act="tdshtog" data-id="'+u.id+'"></button></div>'}).join(''):'<div class="muted">'+T('no_fr')+'</div>'):'<div class="muted">'+T('need_login')+'</div>')}
 else h+='<div style="display:flex;gap:8px;align-items:center"><span class="seg auto"><button data-act="tdiv" title="'+T('view_bar')+'"'+(UI.tdiv!=='pie'?' class="on"':'')+'>'+I('bar',18)+'</button><button data-act="tdiv" title="'+T('view_pie')+'"'+(UI.tdiv==='pie'?' class="on"':'')+'>'+I('pie',18)+'</button></span><span class="sp"></span><span class="muted small">'+T('by_st')+'</span><button class="sw'+(UI.tdisg!==false?' on':'')+'" data-act="tdisg"></button><span class="muted small">'+T('with_st')+'</span><button class="sw'+(UI.tdist!==false?' on':'')+'" data-act="tdist"></button></div>'+shOpts(UI.tdbg,UI.tdgl,'tdbg','tdgl')+'<img id="shimg" alt=""><div class="row"><button class="btn" data-act="tddl">'+I('dl',18)+' '+T('dl_img')+'</button><button class="btn pri" data-act="tdsend">'+I('share',18)+' '+T('send_img')+'</button></div>';
 return h}
function tdCanvas(){
 var it=tdItems(),W=1080,pie=UI.tdiv==='pie',sg=UI.tdisg!==false&&it.length>0,lst=UI.tdist!==false,rows=0,mc=document.createElement('canvas').getContext('2d'),ff0=FONTS[PR.font]||FONTS.narrow;
 function wl(font,tx,mw){mc.font=font;var out=[],cur='',ws=String(tx).split(/\s+/);ws.forEach(function(w){var t=cur?cur+' '+w:w;if(mc.measureText(t).width<=mw||!cur){if(mc.measureText(t).width>mw&&!cur){var s='';for(var k=0;k<w.length;k++){if(mc.measureText(s+w[k]).width>mw&&s){out.push(s);s=''}s+=w[k]}cur=s}else cur=t}else{out.push(cur);cur=w}});if(cur)out.push(cur);return out.length?out:['']}
 it.forEach(function(q){var ck=zmode(q)==='check',tx0=(UI.tdisg!==false?162:120)+(ck?56:0);q._tx=tx0;q._l=wl('500 38px '+ff0,q.name,W-tx0-(ck?120:230));q._tl=(q.tasks||[]).map(function(t){return wl('400 31px '+ff0,(t.m==='slider'?'':'○ ')+t.name,W-tx0-(t.m==='slider'?230:120))})});
 if(lst)it.forEach(function(x){rows+=(x._l.length-1)*46+84;x._tl.forEach(function(l){rows+=(l.length-1)*38+58})});
 var H=300+(pie?400:140)+rows+130,c=document.createElement('canvas');c.width=W;c.height=H;
 var x=c.getContext('2d'),C=(PAL[PR.pal]||PAL.pastel)[effDark()?'d':'l'],ff=FONTS[PR.font]||FONTS.narrow,ac=PR.acc==='#4d4d52'?C.tx:PR.acc,pc=todayPct(),y=150,n=it.length;
 shareBack(x,W,H,C,ac,{bg:UI.tdbg,gl:UI.tdgl});
 x.textAlign='center';x.fillStyle=C.tx;x.font='600 68px '+ff;x.fillText(T('today'),W/2,150,W-200);
 x.fillStyle=C.mu;x.font='400 34px '+ff;y+=56;x.fillText(new Date(Date.now()-6*36e5).toLocaleDateString(PR.lang,{weekday:'long',day:'numeric',month:'long'}),W/2,y,W-200);
 y+=130;x.fillStyle=C.tx;x.font='600 96px '+ff;x.fillText(pc+'%',W/2,y);y+=40;
 if(pie){var cx=W/2,cy=y+170,R=150,a0=-Math.PI/2;x.fillStyle=C.tr;x.beginPath();x.arc(cx,cy,R,0,7);x.fill();(sg?it:[{}]).forEach(function(q,i){var w=sg?(Math.PI*2/n)*tpr(q)/100:Math.PI*2*pc/100;if(w<=0)return;x.fillStyle=sg?COL[i%8]:ac;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,a0,a0+w);x.closePath();x.fill();a0+=w});y=cy+R+60}
 else{var bx=120,bw=W-240,xx=bx;x.fillStyle=C.tr;rr(x,bx,y,bw,40,20);x.fill();x.save();rr(x,bx,y,bw,40,20);x.clip();if(sg)it.forEach(function(q,i){var w=bw/n*tpr(q)/100;x.fillStyle=COL[i%8];x.fillRect(xx,y,w,40);xx+=w});else{x.fillStyle=ac;x.fillRect(bx,y,bw*pc/100,40)}x.restore();y+=100}
 if(lst)it.forEach(function(q,qi){var p=tpr(q),ck=zmode(q)==='check',dn=p>=100,tx0=q._tx;x.textAlign='left';
  if(sg){x.fillStyle=COL[qi%8];x.beginPath();x.arc(132,y-8,12,0,7);x.fill()}
  if(ck){var kx=tx0-56;x.strokeStyle=dn?ac:C.mu;x.lineWidth=4;x.fillStyle=dn?ac:'transparent';rr(x,kx,y-26,34,34,10);if(dn)x.fill();x.stroke();if(dn){x.strokeStyle=C.cd;x.lineWidth=5;x.beginPath();x.moveTo(kx+8,y-8);x.lineTo(kx+16,y);x.lineTo(kx+28,y-17);x.stroke()}}
  x.fillStyle=dn?C.mu:C.tx;x.font='500 38px '+ff;q._l.forEach(function(ln,j){x.fillText(ln,tx0,y+4+j*46)});
  if(!ck){x.textAlign='right';x.fillStyle=C.mu;x.fillText(p+'%',W-120,y+4)}
  y+=(q._l.length-1)*46+84;(q.tasks||[]).forEach(function(t,ti){var d=tdone(t),ls=q._tl[ti];x.textAlign='left';x.fillStyle=d?C.mu:C.tx;x.font='400 31px '+ff;ls.forEach(function(ln,j){if(j===0&&t.m!=='slider'&&d)ln=ln.replace('○','✓');x.fillText(ln,tx0,y-28+j*38)});if(t.m==='slider'){x.textAlign='right';x.fillStyle=C.mu;x.fillText((t.v||0)+'%',W-120,y-28)}y+=(ls.length-1)*38+58})});
 x.textAlign='center';x.fillStyle=C.mu;x.font='400 28px '+ff;x.fillText(T('name'),W/2,H-80);return c}
function drawTd(){var im=$('shimg');if(!im)return;try{UI.tdurl=tdCanvas().toDataURL('image/png');im.src=UI.tdurl}catch(e){}}
function ftdHead(u,f,pcs,col){var dt=new Date(Date.now()-6*36e5).toLocaleDateString(PR.lang,{day:'numeric',month:'short'});
 return'<div class="pgh"><span style="display:flex;align-items:center;gap:10px;min-width:0">'+av(u.name,1,u.photo)+'<b style="min-width:0;overflow-wrap:anywhere">'+esc(u.name)+'</b></span>'+(pcs!==''?'<span class="bigpct" style="font-size:34px;margin-left:auto">'+pcs+'%</span>':'')+'</div>'
 +'<div class="tdsub"><span class="muted small">'+I('today',14)+' '+T('today')+' · '+dt+'</span><span class="sp"></span>'+(typeof dmBtn==='function'?dmBtn(u.id):'')+(f?ib('fcol',col?'cd':'cu','data-id="'+u.id+'"',T(col?'fc_open':'fc_fold')):'')+'</div>'}
function ftdHtml(fr){
 var h='';fr.forEach(function(u){var f=FTd[u.id],dm=typeof dmBox==='function'?dmBox(u.id):'';
  if(!f){if(!UI.duoR&&typeof dmTh==='function'&&dmTh(u.id).length)h+='<div class="card tdf" data-fid="'+u.id+'">'+ftdHead(u,null,'',false)+dm+'</div>';return}
  var d=f.data||{},ok=d.day===dayKey()&&d.items&&d.items.length,its=ok?d.items:[],pc=its.length?Math.round(its.reduce(function(a,x){return a+x.p},0)/its.length):0,col=!!(PR.fcol&&PR.fcol[u.id]);
  h+='<div class="card tdf'+(col?' fcl':'')+'" data-fid="'+u.id+'">'+ftdHead(u,f,ok?pc:'',col)+dm;
  if(ok&&!col){var o2=fsx(),dR=0,fv=o2.v==='pie'?'pie':'bar',fp={id:'ftd'+u.id,seg:1,stages:its.map(function(x,i){return{id:'f'+i,name:x.n,m:'slider',v:x.p,tasks:[]}})};h+=(fv==='pie'?'<div class="pieleg">'+pieEl(fp,'',0)+'</div>':fv==='bar'?barP(fp):bar('ftd'+u.id,pc))+(o2.st||dR?its:[]).map(function(x,ix){var dn=x.p>=100,xk=x.i||('n'+ix);return'<div class="'+(dn?'done':'')+'" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:6px 0;font-size:18px"><span class="muted" style="width:20px;text-align:center">'+(x.m==='c'?(dn?'✓':'○'):'')+'</span><span class="tn" style="flex:1">'+esc(x.n)+'</span>'+(x.m==='s'?'<span class="pct">'+x.p+'%</span>':'')+(o2.tk||dR?(x.t||[]):[]).map(function(t,j){return'<div class="muted small" style="flex-basis:100%;padding-left:32px">'+(t.m==='s'?'':(t.p>=100?'✓ ':'○ '))+esc(t.n)+(t.m==='s'?' · '+t.p+'%':'')+(typeof rxBar==='function'?rxBar(u.id,'ti',d.day,xk+'|'+j):'')+'</div>'}).join('')+(typeof rxBar==='function'?rxBar(u.id,'ti',d.day,xk):'')+'</div>'}).join('')}
  else if(!ok)h+='<div class="muted" style="padding:6px 0">'+T('td_none')+'</div>';
  h+='</div>'});return h}
