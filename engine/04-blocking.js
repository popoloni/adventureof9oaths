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
  var t=U.stage||0,seed=actorSeed(q.actor),stage=typeof storyData!=='undefined';
  var mood=emotion(q.actor),quiet=mood==='grief'||direction().stage==='close';
  var limit=quiet?28:stage?66:34,leg=1350+seed%520,rest=1200+seed%2600;
  var period=leg+rest,local=Math.max(0,t-(seed%1350)),segment=Math.floor(local/period);
  var progress=clamp(local%period/leg,0,1),dir=(segment%2?1:-1)*(seed%2?1:-1);
  var step=progress*progress*(3-2*progress);
  var distance=dir*limit*(step-.5);
  var dy=Math.sin((step-.5)*Math.PI)*dir*(stage&&!quiet?19:6);
  q.baseX=q.mx;q.baseY=q.foot;
  q.x+=distance;q.mx+=distance;q.px+=distance;
  q.foot+=dy;q.py+=dy;
  q.ht=actorHeight(q.actor,q.foot);
  q.walking=progress>.015&&progress<.985&&!U.talk&&!U.choices&&!U.walk&&!U.reach;
  // Match the projected sprite even while it moves across the floor.
  var body=bodyFor(q.actor,poseFor(q.actor,q.walking,voice()===q.actor,false)).image;
  q.w=Math.max(125,body[3]/body[4]*q.ht*.88);
  q.h=q.ht*.99;q.my=q.foot-q.ht*.52;
  q.x=q.mx-q.w*.5;q.y=q.my-q.h*.5;
  q.gait=(segment+step)*Math.PI*2;
  q.direction=q.walking&&!U.talk&&!U.choices&&!U.walk&&!U.reach?dir:(S.x<q.mx?-1:1);
  q.voice=!!(U.talk&&U.talk.lines[U.talk.index][0]===q.actor);
  q.seed=seed;
}
function peopleSprite(region,x,y,ht,face,gait,moving,talking,seed,reach,pose){
  var w=region[3]*ht/region[4],wave=Math.sin(gait),swing=Math.sin(gait*2);
  var time=(U.perform||0)/1000,breath=Math.sin(time*2.35+seed)*1.6;
  var beat=talking?Math.sin(time*6+seed):0;
  var lift=moving?Math.abs(swing)*ht*.013:0;
  var tilt={step:.028*wave,brace:.083,bow:.097,ponder:.044,listen:.024,
            speak:.018,insist:-.028,reach:.19,relax:-.018,stand:0}[pose]||0;
  // The hand-extended lead already leans forward in the painted silhouette.
  if(/^act[1-7]$/.test(region[0])&&region[1]<512&&region[2]<512)tilt-=.089;
  tilt+=beat*(pose==='bow'?.007:.019);
  if(pose==='brace')tilt+=.015*Math.sin(time*3.1+seed);
  if(pose==='reach')breath+=.08*ht;
  if(pose==='bow')breath+=.032*ht;
  oval(x,y-2,w*.46,ht*.041,'#030d17a6');
  draw('save');draw('move',x,y);draw('scale',face,1);
  var sx=region[1],sy=region[2],sw=region[3],sh=region[4];
  // The boots are separate, articulated at the leg joint. A planted foot
  // counters the forward motion, the other foot steps up and forward.
  var joint=Math.round(sh*.805),ankle=ht*(1-joint/sh),half=Math.floor(sw*.5);
  var ankleCut=region[5]||half;
  if(moving){
    for(var side=-1;side<=1;side+=2){
      var l=side<0?0:ankleCut,r=side<0?ankleCut:sw;
      var bend=side*wave*.255,dy=Math.max(0,side*Math.cos(gait))*ht*.029;
      var pivot=side*w*.077;
      draw('save');draw('move',pivot,-ankle);draw('turn',bend);
      draw('img',region[0],w*(l/sw-.5)-pivot,-2-dy,w*(r-l)/sw,ankle+2,sx+l,sy+joint-2,r-l,sh-joint+2);
      draw('restore');
    }
  }
  draw('move',0,-(moving?ankle:0));draw('turn',tilt);
  var top=ht-(moving?ankle:0);
  draw('img',region[0],-w/2,-top+breath-lift+beat,w,top-breath+lift-beat+(moving?1:0),sx,sy,sw,moving?joint:sh);
  draw('restore');
}
function performNPC(q){
  actBody(q.actor,q.mx,q.foot,q.ht,q.direction,q.gait,q.walking,q.voice,q.seed,false);
}
