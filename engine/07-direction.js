// A scheduled reach delays the normal action. A skip merely brings its
// deadline forward. No cinematic can mutate an inventory, log or decision.
var sceneShots={
  '2/c00s2':['lamp',1860],
  '2/c00s4':['line',1450],
  '4/c02s0':['refused',1380],
  '4/c02s1':['admitted',1650]
};
function beginReach(q,item,remaining){
  var cue=book.series&&q.entry&&q.entry.flag===currentStep().flag&&
          (item||'')===(q.need||'')&&sceneShots[book.volume+'/'+q.entry.flag];
  var duration=cue?cue[1]:((q.actor||S.fast)?50:236);
  return {obj:q,item:item,at:T+(remaining===undefined?duration:clamp(remaining,0,Math.max(duration,236))),
          shot:cue?cue[0]:'',duration:duration};
}
function activeShot(){return U.reach&&U.reach.shot;}
function shotProgress(){return activeShot()&&S.still6?1:activeShot()?clamp(1-(U.reach.at-T)/U.reach.duration,0,1):0;}
function skipShot(){
  if(!activeShot()||U.panel)return;
  U.reach.at=T;
  finishReach();
}
function finishReach(){
  var r=U.reach;U.reach=null;
  if(!puzzleStart(r.obj,r.item))act(r.obj,r.item);
}
function shotControls(){
  targets=[];
  zone('wait',0,0,1500,1000);
  oval(1433,69,41,41,shade,gold,2);
  line([1425,57,1425,81],cream,5);line([1441,57,1441,81],cream,5);
  zone('menu',1380,10,109,113);
  ribbon('skipShot','Salta',1355,908,204,76);
}
// Dialogue cues run once per line. Their local clocks survive save/load and
// depend on script IDs rather than either language's visible string.
var actorCues={
  '3/c09s0':'map',
  '4/c03s4':'sketch',
  '5/c05s1':'listen',
  '7/c15s3':'count'
};
function cueShot(d,flag){
  var key=book.volume+'/'+flag,setting=sceneShots[key];
  var id=setting?setting[0]:actorCues[key];
  if(id)d.cue={id:id,start:U.perform||0};
}
function sceneCue(){return activeShot()||(U.talk&&U.talk.cue&&U.talk.cue.id)||'';}
function cueEase(t,a,b){
  var v=clamp((t-a)/(b-a),0,1);
  return v*v*(3-2*v);
}
function cueElapsed(){
  return U.talk&&U.talk.cue&&S.still6?4000:U.talk&&U.talk.cue?Math.max(0,(U.perform||0)-U.talk.cue.start):0;
}
function directPlaces(group){
  if(!book.series)return;
  var cue=sceneCue(),progress=activeShot()?shotProgress():1;
  function relocate(id,x,y){
    var p=group.find(function(q){return q.id===id;});
    if(!p)return;
    p.mx=x;p.my=y;p.x=x-p.w/2;p.y=y-p.h/2;p.px=x+(x>760?-160:160);
  }
  if(book.volume===2&&S.id==='c00'){
    var dec=group.find(function(q){return q.actor==='decimus';});
    // Two deliberate, single journeys. The last foot position, unlike a
    // forever-looping idle cycle, is determined by the story.
    if(dec){
      var toLamp=f('c00s2')?1:cue==='lamp'?cueEase(progress,.32,.78):0;
      var toLine=f('c00s4')?1:cue==='line'?cueEase(progress,.08,.82):0;
      var travel=toLamp*329+toLine*209;
      dec.mx=1038-travel;dec.foot=740+toLamp*8+toLine*67;
      dec.ht=actorHeight(dec.actor,dec.foot);
      dec.px=dec.mx+(dec.mx>710?-189:189);dec.py=clamp(dec.foot+34,floorY()+28,883);
      blockActor(dec);
      dec.walking=(toLamp>0&&toLamp<1)||(toLine>0&&toLine<1);
      dec.routine=dec.walking;dec.gait=travel/49;
      if(dec.walking)dec.direction=-1;
      if(cue==='line'&&toLine===1)dec.gesture='reach';
      if(cue==='lamp'&&toLamp===1)dec.gesture='ponder';
    }
  }
  if(book.volume===4&&S.id==='c02'){
    relocate('c02s0',1034,409);
    relocate('c02s1',744,533);
  }
  if(book.volume===7&&S.id==='c15'){
    relocate('c15s3',769,446);
    // Until the sailor has moved clear of the mast he cannot steal a tap
    // or accidentally reveal himself through a press-and-hold label.
    if(f('c15s3')&&!U.talk){
      h('mast-man','Il sesto uomo',824,427,86,97,
        'einar>È bastato un passo. La barca è la stessa. È cambiato quello che vedevo.');
    }
  }
  if(!U.talk||!U.talk.cue)return;
  group.forEach(function(q){
    if(cue==='map'&&q.actor==='aila'){q.gesture='ponder';q.prop='carta';}
    if(cue==='sketch'&&q.actor==='fionn'){q.gesture='reach';q.prop='mappa';}
    if(cue==='listen'&&(q.actor==='sigurd'||q.actor==='leif')){
      q.direction=q.mx>S.x?-1:1;q.gesture='listen';
    }
    if(cue==='count'&&q.actor==='sigurd'){q.direction=-1;q.gesture='reach';}
  });
}
function performDirectedNPC(q){
  if(!q.gesture){performNPC(q);return;}
  var body=bodyFor(q.actor,q.gesture);
  peopleSprite(body.image,q.mx,q.foot,q.ht,q.direction*body.sign,q.gait,false,q.voice,q.seed,false,q.gesture);
  if(q.prop){
    var handUp=cueEase(cueElapsed(),0,560);
    var extension=q.actor==='fionn'?.334:.105;
    icon(q.prop,q.mx+q.direction*q.ht*extension,q.foot-q.ht*(.43+handUp*.18),q.ht*.21);
  }
}
// By the time the speaker names the obstruction five men are visible.
// The sixth emerges during the last line. Skipping yields the same tableau.
function arrivingBoat(){
  var shifted=f('c15s3')?1:0;
  if(sceneCue()==='count')shifted=U.talk.index===2?cueEase(cueElapsed(),0,680):0;
  var x=765,y=462;
  draw('save');draw('move',x,y);
  line([-195,-54,0,-227,197,-35],'#483d32',2);
  poly([-196,-53,-145,-69,-11,-173,0,-204,-11,-80,-136,-36],'#914c3a','#59392d',2);
  line([-190,-56,-120,-65,-63,-83,-11,-118],'#d49c68',4);
  line([-130,-56,143,-111],'#3e2e26',6);
  line([-136,-67,-122,-48,-109,-45,-52,-68,-14,-89],'#d2a27d',2);
  line([-91,-99,-70,-61,-58,-56],'#552f28',2);
  line([-29,-153,-18,-138,-10,-134],'#56332b',2);
  line([-6,-216,3,-211,3,-111],'#987049',3);
  function sailor(dx,cloak){
    oval(dx,-43,9,10,'#b38969','#30292a',2);
    oval(dx,-47,10,6,'#392b2c');
    line([dx+4,-45,dx+8,-42,dx+5,-36],'#d1a578',2);
    poly([dx-13,-8,dx-10,-33,dx-6,-37,dx+8,-35,dx+13,-9],cloak,'#382e2b',2);
  }
  var crew=[[-151,'#845849'],[-98,'#a58145'],[-47,'#5d686f'],[101,'#596473'],[151,'#7c3d2c']];
  crew.forEach(function(v){sailor(v[0],v[1]);});
  sailor(50*shifted,'#bd8031');
  poly([-15,-2,-6,-230,6,-230,15,-2],'#513a2b','#322728',2);
  for(var i=0;i<4;i++)line([-14,-70+i*5,14,-70+i*5],'#aa814b',3);
  poly([-222,-59,-185,-26,-95,-17,95,-17,187,-27,220,-55,195,-4,168,12,-169,12,-195,-3],
       '#583523','#2d2726',3);
  line([-213,-47,-181,-24,-90,-14,90,-14,182,-24,213,-45],'#e1ad72',4);
  line([-196,-24,-162,-9,-90,-4,88,-4,165,-10,194,-24],'#9c6742',3);
  line([-192,-9,-162,4,0,9,161,4,193,-10],'#2d2726',3);
  for(i=-5;i<=5;i++)oval(31*i,-9-Math.abs(i)*1.1,2.4,2.4,'#c89e73');
  line([-214,7,-158,11,-89,10,-10,15,34,11,166,12,216,3],'#eeefe4b0',3);
  line([-182,18,-136,14,-109,20,-28,19,30,22,153,16,197,6],'#332e3159',6);
  line([-148,23,-122,22,-86,26,-67,22,-32,23],'#eeefe4a4',2);
  draw('restore');
}
function directedBackground(){
  if(book.volume===7&&S.id==='c15')arrivingBoat();
}
function lamplight(k){
  var low=cueEase(k,0,.24),light=cueEase(k,.10,.41),detail=cueEase(k,.45,.67);
  var x=148,y=536+90*low;
  draw('save');draw('alpha',.28+light*.72);
  for(var i=6;i>0;i--)oval(x,y-22,i*35,i*31,'#ffb84e11');
  draw('restore');
  icon('fuoco',x,y,87);
  if(!detail)return;
  draw('save');draw('alpha',detail);
  // A magnified crop of the stonework; a fresh edge cuts one incision.
  box(864,278,563,305,19,'#162335','#e7c688',3);
  draw('save');draw('clip',877,291,537,279,12);
  draw('img','world0',877,291,537,279,29,181,125,94);
  box(877,291,537,279,0,'#1a172569');
  poly([882,540,1410,321,1410,522],'#ffb1483b');
  poly([1087,292,1095,343,1127,363,1113,407,1133,433,1090,452,1045,424,1039,374],
       '#b98257','#e9c292',4);
  for(i=0;i<9;i++){
    var u=920+i*55;
    line([u+4,388,u+17,483],'#332629',10);
    line([u+10,388,u+23,482],'#ffdd9e',3);
    if(i===2||i===5||i===7)line([u-7,420,u+30,439],'#352725',7);
  }
  poly([1323,444,1348,420,1386,430,1420,419,1420,565,1339,558],'#b4a094','#d5ba9b',3);
  draw('restore');draw('restore');
}
function officeTablet(second,k){
  // The boy, tablet, seal and frame occupy the same registered positions
  // both times. Only the companion and the response at the door change.
  var arrive=cueEase(k,.02,.43),opened=second?cueEase(k,.46,.88):0;
  box(460,264,584,455,19,'#14283c','#ebc383',3);
  draw('save');draw('clip',471,275,562,433,12);
  draw('img','porto',471,275,562,433,932,351,439,338);
  var left=859+175*opened;
  for(var i=0;i<6;i++)box(left+i*31,326,31,300,0,i%2?'#72462d':'#613924','#3c261b',2);
  line([left,382,left+180,382],'#28252a',10);line([left,572,left+180,572],'#28252a',10);
  oval(left+14,487,7,7,'#d4ab69');
  if(second)draw('img','roles1',494,335,168,321,619,517,264,502);
  draw('img','roles4',649,402,149,251,633,525,292,492);
  var ty=541-arrive*72;
  box(747,ty,82,63,4,'#c48548','#42281c',4);
  box(756,ty+7,64,47,3,'#654028','#f4bd71',2);
  for(i=0;i<3;i++)line([765,ty+17+i*11,800,ty+17+i*11],'#d7a262',2);
  oval(807,ty+42,11,11,'#aa4030','#d98953',2);
  draw('restore');
}
function directedForeground(group){
  var cue=sceneCue(),k=activeShot()?shotProgress():1;
  if(cue==='lamp')lamplight(k);
  if(cue==='refused'||cue==='admitted')officeTablet(cue==='admitted',k);
  if(cue==='line'){
    var dec=group.find(function(q){return q.actor==='decimus';});
    if(!dec)return;
    var heroHt=actorHeight(heroId(),S.y);
    var x=dec.mx+dec.ht*(dec.walking?-.20:.236),y=dec.foot-dec.ht*(dec.walking?.403:.35);
    var ex=S.x-heroHt*.385,ey=S.y-heroHt*.62;
    var slack=(1-k)*120;
    var rope=[x,y,(x+ex)*.5,(y+ey)*.5+slack,ex,ey];
    line(rope,'#432d1b',7);line(rope,'#dbaf71',3);
  }
}
