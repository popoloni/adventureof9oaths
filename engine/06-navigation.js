// Walkable polygons are unions of closed, axis-aligned cells. The cart
// separates the far and near lanes; passage is possible on its right.
// The debugger, projection, routing, deposits and masks use this same data.
function navRect(l,t,r,b){return {x:l,y:t,w:r-l,h:b-t};}
function navigationMesh(){
  var mesh={areas:[navRect(108,floorY(),1401,940)],blocked:[],masks:[]};
  if(!book.series&&S.room!=='archivio')return mesh;
  function mask(l,t,r,b,z){
    var a=navRect(l,t,r,b);a.depth=z;mesh.masks.push(a);
  }
  if(S.room==='cattedrale'){
    mesh.areas=[navRect(108,666,1401,804),navRect(296,804,1401,917),navRect(108,917,1401,940)];
    mesh.blocked=[navRect(108,804,296,917)];
    mask(0,757,258,903,912);
  }else if(S.room==='archivio'){
    // Short strips along the diagonal edge of the scribe's desk. The
    // foreground is cut from the background itself on both players.
    mesh.areas=[navRect(108,floorY(),1401,755),navRect(108,755,1100,803),navRect(108,803,1401,940)];
    mesh.blocked=[navRect(1100,755,1401,803)];
    mask(1132,505,1201,657,795);
    mask(1201,528,1270,656,795);
    mask(1270,560,1329,646,795);
    mask(1329,592,1500,770,795);
  }else if(book.volume===4&&S.id==='c02'){
    mesh.areas=[navRect(108,735,1401,940)];
    // The guard lets people through only after the second visit.
    var threshold=navRect(1028,650,1212,735);
    if(f('c02s1'))mesh.areas.push(threshold);
    else mesh.blocked.push(threshold);
  }
  return mesh;
}
function visibleTouch(q,x,y){
  if(!q.actor)return true;
  return !navigationMesh().masks.some(function(m){return q.foot<m.depth&&inside(m,x,y);});
}
function maskFurniture(people){
  var masks=navigationMesh().masks;
  // Insert the painted foreground between the two depth groups. A region
  // is never repainted above a person standing in front of it.
  // Keep the original room tint, including a night or Echo wash, on
  // any fragment cut out of the picture and painted in front of a body.
  var washes=masks.length?commands.filter(function(c){
    return c[0]==='box'&&c[1]===0&&c[2]===0&&c[3]===1500&&c[4]===1000;
  }):[];
  var index=0;
  function flush(y){
    while(index<masks.length&&masks[index].depth<=y){
      var m=masks[index++];
      if(!people.length||people[0].foot>=m.depth)continue;
      draw('save');draw('clip',m.x,m.y,m.w,m.h,0);
      if(book.series)drawRoom(S.room);else scenePic(S.room);
      washes.forEach(function(c){commands.push(c);});
      draw('restore');
    }
  }
  people.sort(function(a,b){return a.foot-b.foot;}).forEach(function(q){
    flush(q.foot);
    if(q.actor)performDirectedNPC(q);else hero(people);
  });
  flush(Infinity);
}
function navLength(p,q){return Math.hypot(p.x-q.x,p.y-q.y);}
function navClosest(areas,p){
  var cost=Infinity,best=null;
  areas.forEach(function(a){
    var v={x:clamp(p.x,a.x,a.x+a.w),y:clamp(p.y,a.y,a.y+a.h)};
    var d=navLength(p,v);
    if(d<cost){best=v;cost=d;}
  });
  return best;
}
// Intersect a candidate segment with each cell. The union of the resulting
// parameter intervals must cover [0,1] without a single gap, even at speed.
function clearSegment(areas,p,q){
  var intervals=[];
  areas.forEach(function(a){
    var lo=0,hi=1;
    function slice(v,d,l,h){
      if(!d)return v>=l&&v<=h;
      var s=(l-v)/d,t=(h-v)/d;
      lo=Math.max(lo,Math.min(s,t));hi=Math.min(hi,Math.max(s,t));
      return hi>=lo;
    }
    if(slice(p.x,q.x-p.x,a.x,a.x+a.w)&&slice(p.y,q.y-p.y,a.y,a.y+a.h))intervals.push([lo,hi]);
  });
  intervals.sort(function(a,b){return a[0]-b[0];});
  var end=0;
  for(var i=0;i<intervals.length;i++){
    if(intervals[i][0]>end+1e-8)return false;
    end=Math.max(end,intervals[i][1]);
    if(end>=1-1e-8)return true;
  }
  return false;
}
function walkRoute(areas,from,target){
  var goal=navClosest(areas,target);
  if(clearSegment(areas,from,goal))return [goal];
  // Small visibility graph. Only needed where a straight line is blocked.
  var points=[from,goal],dist=[0],prev=[],done=[];
  areas.forEach(function(a){
    [a.x,a.x+a.w].forEach(function(x){
      points.push({x:x,y:a.y},{x:x,y:a.y+a.h});
    });
  });
  for(;;){
    var idx=-1;
    for(var i=0;i<points.length;i++){
      if(!done[i]&&dist[i]!==undefined&&(idx<0||dist[i]<dist[idx]))idx=i;
    }
    if(idx<0)return [from]; // Disconnected islands are never teleported across.
    if(idx===1)break;
    done[idx]=true;
    for(var j=1;j<points.length;j++){
      if(done[j])continue;
      var cost=dist[idx]+navLength(points[idx],points[j]);
      if((dist[j]===undefined||cost<dist[j])&&clearSegment(areas,points[idx],points[j])){
        dist[j]=cost;prev[j]=idx;
      }
    }
  }
  var route=[];
  for(var k=1;k!==0;k=prev[k])route.unshift(points[k]);
  return route;
}
function planWalk(w){
  var mesh=navigationMesh();
  if(mesh.areas.length===1)return;
  var start=navClosest(mesh.areas,S);
  // A legacy save may stand on a cell now occupied by furniture.
  S.x=start.x;S.y=start.y;
  var route=walkRoute(mesh.areas,start,w),goal=route.pop();
  w.x=goal.x;w.y=goal.y;
  if(route.length)w.via=route;
}
function depositSite(x,y){
  var mesh=navigationMesh();
  if(mesh.areas.length===1)return {x:x,y:y};
  // Keep the entire footprint clear of masked furniture, including when
  // dropping from a previous save made before these areas existed.
  var areas=mesh.areas.map(function(a){
    var l=Math.max(180,a.x),t=a.y,r=a.x+a.w,b=Math.min(935,a.y+a.h);
    if(S.room==='archivio'&&t<803)r=Math.min(r,1080);
    if(S.room==='cattedrale'&&t<917)l=Math.max(308,l);
    return navRect(l,t,r,b);
  });
  return navClosest(areas,{x:x,y:y});
}
