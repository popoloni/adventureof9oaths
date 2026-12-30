// The same foot position is used by painting, hit testing and approach planning.
function actorSeed(name){
  var h=0;
  for(var i=0;i<name.length;i++)h=(h*31+name.charCodeAt(i))%10007;
  return h;
}
function stageTime(dt){
  if(U.mode!=='play'||U.panel)return;
  U.perform=(U.perform||0)+dt;
  if(U.talk||U.choices||hand||U.walk||U.reach)return;
  U.stage=(U.stage||0)+dt;
}
function blockActor(q){
  // Idle is a held drawing. Only an authored cue may move a character.
  // Never pick a new body, foot or heading on the basis of elapsed time.
  var seed=actorSeed(q.actor);
  q.baseX=q.mx;q.baseY=q.foot;
  q.walking=false;
  q.ht=actorHeight(q.actor,q.foot);
  // Match the projected sprite even while it moves across the floor.
  var body=bodyFor(q.actor,poseFor(q.actor,q.walking,voice()===q.actor,false)).image;
  q.w=Math.max(125,body[3]/body[4]*q.ht*.88);
  q.h=q.ht*.99;q.my=q.foot-q.ht*.52;
  q.x=q.mx-q.w*.5;q.y=q.my-q.h*.5;
  q.gait=0;
  q.direction=S.x<q.mx?-1:1;
  q.voice=!!(U.talk&&U.talk.lines[U.talk.index][0]===q.actor);
  q.seed=seed;
}
// The contact lies under the soles, not the full width of a cloak or hand.
// Three translucent bands soften the falloff on both rendering backends.
function footShade72(x,y,w,ht,heroSheet){
  var rx=clamp(w*.275,ht*.096,ht*.137);
  oval(x,y+1,rx*1.52,ht*.036,'#27150921');
  oval(x,y,rx*1.23,ht*.025,'#24161045');
  oval(x,y-(heroSheet?3:2),rx,ht*.014,heroSheet?'#03111fb3':'#030d17a6');
}
function peopleSprite(region,x,y,ht,face,gait,moving,talking,seed,reach,pose){
  var w=region[3]*ht/region[4],wave=Math.sin(gait);
  // A single weight transfer per footfall. A stationary drawing has an
  // invariant outline, including during speech. Pose changes are story cues.
  var lift=moving?wave*wave*ht*.005:0;
  var tilt={step:.014,brace:.035,bow:.065,ponder:.024,listen:.012,
            speak:.008,insist:-.018,reach:.12,relax:-.012,stand:0}[pose]||0;
  if(/^act[1-7]$/.test(region[0])&&region[1]<512&&region[2]<512)tilt-=.089;
  var breath=pose==='reach'?.05*ht:pose==='bow'?.024*ht:0;
  footShade72(x,y,w,ht,false);
  draw('save');draw('move',x,y);draw('scale',face,1);
  var sx=region[1],sy=region[2],sw=region[3],sh=region[4];
  // The boots are separate, articulated at the leg joint. A planted foot
  // counters the forward motion, the other foot steps up and forward.
  var joint=Math.round(sh*.805),ankle=ht*(1-joint/sh),half=Math.floor(sw*.5);
  var ankleCut=region[5]||half;
  if(moving){
    for(var side=-1;side<=1;side+=2){
      var l=side<0?0:ankleCut,r=side<0?ankleCut:sw;
      var bend=side*wave*.20,dy=Math.pow(Math.max(0,side*Math.cos(gait)),2)*ht*.018;
      var pivot=side*w*.077;
      draw('save');draw('move',pivot,-ankle);draw('turn',bend);
      draw('img',region[0],w*(l/sw-.5)-pivot,-2-dy,w*(r-l)/sw,ankle+2,sx+l,sy+joint-2,r-l,sh-joint+2);
      draw('restore');
    }
  }
  draw('move',0,-(moving?ankle:0));draw('turn',tilt);
  var top=ht-(moving?ankle:0);
  draw('img',region[0],-w/2,-top+breath-lift,w,top-breath+lift+(moving?1:0),sx,sy,sw,moving?joint:sh);
  draw('restore');
}
function performNPC(q){
  actBody(q.actor,q.mx,q.foot,q.ht,q.direction,q.gait,q.walking,q.voice,q.seed,false);
}
