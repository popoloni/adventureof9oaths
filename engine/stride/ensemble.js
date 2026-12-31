// The same stride as volume II, fitted to the current age and costume.
// Geometry and distance use stage units. Only the cutouts use atlas pixels.
var stride74=(function(){
  // @stride travel
  // @stride joints
  // @stride pace
  var normal={pitch:pitch,support:1,lift:1,speed:1,lean:0};
  var lucius={pitch:104,support:.78,lift:.30,speed:.72,lean:.050};
  var shen={pitch:116,support:.85,lift:.60,speed:.81,lean:.034};
  function style(id){
    if(id==='lucius')return lucius;
    if(id==='shen'&&book.volume===7)return shen;
    return normal;
  }
  // Alternate a short load on the affected leg with a longer support
  // on the other one. In stance, d(foot.x)/d(distance) must stay -1.
  function step(t,hold,span,weight,lift){
    var z=t%2;
    if(hold===1)return foot(z,span,weight);
    var u=z<hold?z/hold:1+(z-hold)/(2-hold);
    var f=foot(u,span,weight*(1-(1-lift)*smooth((u-1)/.32)*(1-smooth((u-1.68)/.32))));
    f.x+=span*(hold-1)*(u<=1?.5-u:u-1.5);
    return f;
  }
  function contact(distance,delta){
    var m=style(heroId()),phase=distance/m.pitch%2;
    return phase+delta/m.pitch>=(phase<m.support?m.support:2);
  }
  function cloth(p,r){
    draw('img',p.sheet,r[4],r[5],r[2]*r[6],r[3]*r[7],
         p.col*512+r[0],p.row*512+r[1],r[2],r[3]);
  }
  // The grip follows the wrist. The tip remains at one world position
  // during support, then clears the floor as the staff is brought forward.
  function staff(p,hip,tilt,z,hold,span,weight){
    var a=p.grip,b=p.caneEnd,c=Math.cos(tilt),s=Math.sin(tilt);
    var dx=a[0]-p.hip[0],dy=a[1]-p.hip[1];
    var gx=dx*c-dy*s,gy=hip+dy*c+dx*s;
    var u=Math.max(0,(z-hold)/(2-hold));
    var tx=24+span*(z<hold?hold*.5-z:hold*(u-.5)-Math.sin(tau*u)/Math.PI);
    var ty=-17*weight*Math.pow(Math.sin(Math.PI*u),2);
    var theta=Math.atan2(b[0]-a[0],b[1]-a[1]);
    var scale=Math.hypot(tx-gx,ty-gy)/Math.hypot(b[0]-a[0],b[1]-a[1]);
    piece(p,p.cane,gx,gy,a[0],a[1],theta-Math.atan2(tx-gx,ty-gy),scale,scale);
  }
  function paint(id,x,y,ht,dir,distance,progress,left,heading){
    var p=walkAtlas74[id],m=style(id),k=ht/p.height;
    var z=(distance/m.pitch)%2,weight=smooth(Math.min(progress,left)/58);
    var span=Math.min(194,m.pitch/k)*weight*(.25+.75*heading);
    var a=step(z,m.support,span,weight,m.lift);
    var b=step(z+2-m.support,2-m.support,span,weight,1);
    var sway=weight*Math.cos(Math.PI*z),rise=.5-.5*Math.cos(tau*(z-.09));
    var load=weight*Math.pow(Math.max(0,Math.sin(Math.PI*z)),2);
    var hip=-213-weight*(rise*10-5)+m.lean*125*load,cx=p.hip[0],cy=p.hip[1];
    var tilt=p.lean*weight+.012*sway+m.lean*load;
    if(id!=='sailor74')footShade72(x,y,204*k,ht,false);
    draw('save');draw('move',x,y);draw('scale',dir*k,k);
    if(p.dress||p.skirt){draw('save');draw('clip',-203,hip+(p.skirt||125),406,260,0);}
    // The camera sees Lucius's left knee on a rightward journey. Reverse
    // depth order on his return without switching the injured leg.
    if(dir<0&&m!==normal){leg(p,0,hip,a,false);leg(p,0,hip,b,true);}
    else {leg(p,0,hip,b,false);leg(p,0,hip,a,true);}
    if(p.dress||p.skirt)draw('restore');
    draw('save');draw('move',0,hip);draw('turn',tilt);
    if(p.face===-1)draw('scale',-1,1);
    draw('move',-cx,-cy);
    if(p.hand){
      var f=p.far;
      piece(p,p.hand,f[0]+f[3],f[1]+f[4],f[0],f[1],f[2]-.38*sway*(p.face||1));
    }
    if(p.patch){
      // Follow the folds under the sleeve, including at the two extremes.
      if(p.lining){draw('save');draw('cut',p.lining);}
      cloth(p,p.patch);
      if(p.lining)draw('restore');
    }
    if(p.tile){
      var r=p.tile,src=p.source;
      draw('save');draw('cut',p.body);
      draw('img',p.sheet,r[0],r[1],r[2],r[3],src[0],src[1],src[2],src[3]);
      draw('restore');
    }else piece(p,p.body,cx,cy,cx,cy,p.dress&&!p.cane?.021*sway:0,1,1);
    if(p.cover)p.cover.forEach(function(r){cloth(p,r);});
    if(p.arm){
      var q=p.shoulder;
      piece(p,p.arm,q[0],q[1],q[0],q[1],p.rest+p.extent*sway*(p.face||1));
    }
    if(p.over)piece(p,p.over,cx,cy,cx,cy,0);
    draw('restore');
    if(p.cane)staff(p,hip,tilt,z,m.support,span,weight);
    draw('restore');
  }
  var pose=actBody;
  actBody=function(id,x,y,ht,dir,gait,moving,talking,seed,reach){
    if(!moving||reach||S.still6||!walkAtlas74[id])return pose.apply(null,arguments);
    var d=gait*49,lead=id===heroId(),w=lead&&U.walk,progress=d,left=Infinity,ratio=1;
    if(w){
      progress=d-(w.start||0);ratio=w.ratio===undefined?1:w.ratio;
      if(!w.via||!w.via.length)left=Math.hypot(w.x-S.x,w.y-S.y);
    }else if(lead&&U.explore6){
      var path=S.explore6.paths[walkingAtlas6.area().id];
      left=Math.abs(path.x-U.explore6.from)-d;
    }
    paint(id,x,y,ht,dir,d,progress,left,ratio);
  };
  // Count late frames only for the two choreographed arrivals. Keep the
  // dialogue clock capped. Persist the difference to resume the same pose.
  var stage=stageTime;
  stageTime=function(dt){
    if((book.volume===3&&S.id==='c16'||book.volume===7&&S.id==='c13')&&
       U.mode==='play'&&!U.panel&&U.talk&&(U.perform||0)<1900){
      var elapsed=T-U.lastArrivalFrame;
      if(dt===90&&elapsed>90&&elapsed<=600){
        U.talk.arrival74=lateTime()+Math.min(elapsed,360)-90;
      }
    }
    U.lastArrivalFrame=T;
    stage(dt);
  };
  function lateTime(){
    return Number.isFinite(U.talk.arrival74)?U.talk.arrival74:0;
  }
  // Short, one-off arrivals. The chapter clock already pauses and is saved.
  // Never move the interaction targets, and never repeat on an idle frame.
  var previous=performDirectedNPC;
  performDirectedNPC=function(q){
    var id=q.actor,archive=book.volume===3&&S.id==='c16'&&id==='lucius';
    var wall=book.volume===7&&S.id==='c13'&&(id==='lucius'||id==='shen');
    if((archive||wall)&&U.talk&&!S.still6&&U.perform<1900&&!f(S.id+'s0')&&
       U.talk.lines[0][1]===lines(episode().intro)[0][1]){
      var length=archive?142:id==='shen'?164:184,dir=archive?1:-1;
      var d=exploreStep(Math.max(0,U.perform+lateTime()-(id==='shen'?185:0))*style(id).speed,length);
      if(d<length){
        paint(id,q.mx-dir*(length-d),q.foot,q.ht,dir,d,d,length-d,1);
        return;
      }
    }
    previous(q);
  };
  function sailor(x,y,r){
    // The deck is a distant plane. One step occupies 55 screen pixels.
    paint('sailor74',x,y,113,1,pitch*r,pitch*r,pitch*(1-r),1);
  }
  return {
    advance:function(w,dt,r,dx){return storyStep(w,dt*style(heroId()).speed,r,dx);},
    travel:function(t,length){return exploreStep(t*style(heroId()).speed,length);},
    foot:foot,step:step,style:style,contact:contact,sailor:sailor
  };
})();
