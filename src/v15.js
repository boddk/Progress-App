/* ---- 1.3: не беспокоить в боковой панели, колокольчик рядом ---- */
(function(){var A={ru:{dnd_s:'Тихие часы',dnd_on:'Не беспокоить: включено',dnd_off:'Уведомления включены'},en:{dnd_s:'Quiet hours',dnd_on:'Do not disturb: on',dnd_off:'Notifications on'},uk:{dnd_s:'Тихі години',dnd_on:'Не турбувати: увімкнено',dnd_off:'Сповіщення увімкнено'}};['ru','en','uk'].forEach(function(l){Object.assign(D[l],A[l])})})();
P.bellz='<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0M4 4l16 16"/>';
SYX.push('dndm');
function dndNow(){if(PR.dndm)return true;var d=PR.dnd;if(!d||!d.on)return false;var n=new Date(),m=n.getHours()*60+n.getMinutes(),a=m2(d.f||'23:00'),b=m2(d.t||'08:00');return a<=b?(m>=a&&m<b):(m>=a||m<b)}
function dndBtn(){return ib('dndq','bellz','',T('dnd_t'),PR.dndm?'on':'')}
function sbExtra(){return dndBtn()+bellBtn()}
function mact(){return ib('undo','undo','',T('undo'))+ib('redo','redo','',T('redo'))+ib('hist','hist','',T('history'))+dndBtn()+bellBtn()}
var _xv16=xAct;xAct=function(a,D2,b){if(a==='dndq'){PR.dndm=!PR.dndm;sp();render();toast(T(PR.dndm?'dnd_on':'dnd_off'));return 1}return _xv16(a,D2,b)};
P.bell='<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>';
P.bellz='<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>';
