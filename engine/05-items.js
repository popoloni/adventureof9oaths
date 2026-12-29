// S.bag and S.loose are mutually exclusive. Removing something in a story
// (giving it away or using it in a recipe) is distinct from putting it down.
function onGround(k){
  return (S.loose||[]).find(function(p){return p.key===k;});
}
function validInventory(q){
  var keys=q.bag.slice(),loose=q.loose===undefined?[]:q.loose;
  if(!Array.isArray(loose))return false;
  return loose.every(function(p){
    if(!p||typeof p.key!=='string'||!Object.prototype.hasOwnProperty.call(labels,p.key)||
       !Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<180||p.x>1430||p.y<500||p.y>935)return false;
    keys.push(p.key);
    return true;
  })&&keys.every(function(k,i){return keys.indexOf(k)===i;});
}
function clearGround(k){
  if(S.loose&&S.loose.length)S.loose=S.loose.filter(function(p){return p.key!==k;});
}
function packForExit(){
  // These games advance in one direction. Collect unattended belongings before
  // a walk to a new scene, then apply any explicit change of character or gear.
  (S.loose||[]).forEach(function(p){if(!has(p.key))S.bag.push(p.key);});
  S.loose=[];
}
function looseSpots(){
  (S.loose||[]).forEach(function(p){
    h('loose:'+p.key,labels[p.key],p.x,p.y,128,112,function(){
      if(!onGround(p.key))return;
      give(p.key);U.reveal=0;
      note(tr('Ripreso')+' · '+tr(labels[p.key]),1300);
    });
    var q=building[building.length-1];
    q.loose=p.key;
    q.py=p.y;
  });
}
function canLeave(x,y){
  return U.mode==='play'&&!U.talk&&!U.choices&&book.closeups.indexOf(S.room)<0&&
    x>0&&x<1500&&y>=floorY(x)&&y<1000;
}
function placement(k,x,y){
  if(!has(k)||!Number.isFinite(x)||!Number.isFinite(y))return null;
  // All supported items fit within this strip, outside the bag and menu.
  x=Math.round(clamp(x,180,1430));y=Math.round(clamp(y,Math.max(floorY(x),500),935));
  var site=depositSite(x,y);x=site.x;y=site.y;
  return {id:'place:'+k+':'+x+':'+y,placing:k,need:k,mx:x,my:y,action:function(){
    if(!has(k))return;
    drop(k);
    if(!S.loose)S.loose=[];
    S.loose.push({key:k,x:x,y:y});
    if(!guided())note('Tocca l’oggetto a terra per riprenderlo.',1700);
  }};
}
function leaveItem(k,x,y){
  var q=placement(k,x,y);
  if(!q)return;
  U.selected=k;
  depart(q.mx+(q.mx>750?-117:117),q.my,q,k);
}
function worldItems(){
  (S.loose||[]).forEach(function(p){
    var w=79+(p.y-790)*.094;
    oval(p.x,p.y+w*.30,w*.48,w*.109,'#110e0bab');
    icon(p.key,p.x,p.y,w);
    if(!U.talk&&!U.choices)star(p.x+w*.36,p.y-w*.33,8+3*Math.sin((U.perform||0)*.005),'#ffdf89');
  });
}
function recoverGuide(pulse,tip){
  var p=(S.loose||[])[0];
  if(!p||U.talk||U.choices||hand&&hand.moved)return false;
  if(U.panel==='bag'){
    pulse(538,151,35);tip('Chiudi la borsa e riprendi l’oggetto a terra.',269,true);
  }else if(!U.panel){
    pulse(p.x,p.y,51);tip('Tocca l’oggetto a terra per riprenderlo.',195);
  }else return false;
  return true;
}
