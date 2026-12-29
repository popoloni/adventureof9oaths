// The flag records the discovery even after the item is used, handed over or
// placed on the floor. A pickup and its picture share the same lifetime.
function pickup(flag,key,width,id,title,x,y,w,d,action){
  if(f(flag)||has(key)||onGround(key))return;
  h(id,title,x,y,w,d,action);
  var q=building[building.length-1];
  q.pickup=key;q.iconWidth=width;
}
function unlitLamp(x,y,w){
  // The flame occupies only the upper left of the oil-lamp sprite.
  var q=props.lume,p=w/q[3],sx=x-w/2,sy=y-p*q[4]/2;
  function part(dx,dy,sw,sh){
    draw('img',q[0],sx+dx*p,sy+dy*p,sw*p,sh*p,q[1]+dx,q[2]+dy,sw,sh);
  }
  part(0,114,104,q[4]-114);
  part(104,0,q[3]-104,q[4]);
}
function sceneItems(){
  // At the archive these are the two documents observed in chapter nine.
  if(S.id==='carte'){
    icon('lettera',1381,539,92);icon('rapporto',752,427,118);
  }
  places().forEach(function(q){
    if(!q.pickup||q.pickup==='filo'&&!f('i_secco'))return;
    var x=q.pickup==='lettera'?1381:q.mx,y=q.pickup==='lettera'?539:q.my,w=q.iconWidth;
    oval(x,y+w*.3,w*.5,w*.08,'#0e08066e');
    icon(q.pickup,x,y,w);
  });
}
