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
// The sixth emerges during the third line and stays. Skipping yields the
// same tableau.
function arrivingBoat(){
  var shifted=f('c15s3')?1:0;
  if(sceneCue()==='count'&&U.talk.index<3)shifted=U.talk.index===2?cueEase(cueElapsed(),0,680):0;
  // The sixth sailor is fully occluded until he steps out. The original
  // hotspot and cue timer still coincide with the new painted mast.
  var x=765,y=464;
  draw('save');draw('clip',489,115,550,363,0);
  var crew=[['roles2',512,0,-169],['roles3',1024,0,-103],['roles1',0,0,-50],
            ['roles2',512,512,107],['roles2',1024,512,163],['roles1',512,0,55*shifted]];
  crew.forEach(function(a,i){
    if(i===5&&shifted<=0)return;
    // BEGIN atlas
    if(i===5&&shifted<1){
      stride74.sailor(x+a[3],y-10,shifted);
      return;
    }
    // END atlas
    var ht=i===5?116:108;
    draw('img',a[0],x+a[3]-ht/2,y-126,ht,ht,a[1],a[2],512,512);
  });
  draw('img','rientro72',x-263,y-307,526,351);
  draw('restore');
  draw('save');draw('alpha',.25);
  for(var r=0;r<5;r++)draw('img','rientro72',x-263+(r%2?5:0),478+r*5,526,4,0,918-r*12,1536,10);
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
