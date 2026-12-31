// A stride is two footfalls. The same 153 stage units drive contact, the
// existing footstep sound and the passage between poses on both platforms.
// Each outline is in local pixels of an existing 512 px illustration.
var stride74=(function(){
  // @stride travel
  var figures={
    einar:{sheet:'einar',col:1,row:0,hip:[248,267],height:473,
      body:[38,0,323,0,298,131,293,184,287,194,287,219,292,255,317,295,290,300,261,311,226,319,197,316,180,309,207,268,229,199,236,163,251,141,208,161,165,204,120,240,40,208],
      arm:[246,135,257,158,230,202,189,251,179,270,159,286,136,274,142,250,169,221,193,172],
      hand:[242,146,283,143,307,187,344,216,371,235,358,270,328,256,301,238,270,217],
      shoulder:[246,146],lean:.013},
    fionn:{sheet:'cammino',col:1,row:0,hip:[247,268],height:468,
      body:[44,0,368,0,307,142,296,187,289,198,289,249,314,299,269,309,220,322,174,309,204,267,232,196,240,153,243,136,208,162,165,206,62,256],
      arm:[240,137,261,152,223,214,187,253,176,276,150,293,126,262,154,236,190,170],
      hand:[242,146,279,134,313,189,352,214,371,243,352,278,314,244,277,224],
      shoulder:[244,148],lean:.018},
    sigurd:{sheet:'age2',col:1,row:0,hip:[251,281],height:466,
      body:[134,0,340,0,295,115,287,154,289,181,293,205,320,315,275,315,229,333,202,333,184,327,192,305,207,251,225,209,226,183,225,155,216,124,224,97],
      arm:[219,115,234,130,208,204,198,250,192,271,193,294,179,320,160,311,147,278,155,228,174,166],
      hand:[289,150,308,148,315,178,385,186,422,161,420,236,307,228,295,205,296,167],
      shoulder:[218,126],lean:.006},
    aila:{sheet:'age2',col:0,row:1,hip:[264,271],height:468,dress:true,
      body:[92,0,414,0,414,422,363,426,350,429,306,445,280,457,243,455,200,446,162,422,124,424,89,421],
      lean:.008},
    lucio:{sheet:'roles0',col:0,row:0,hip:[261,282],height:489,
      body:[60,0,321,0,335,150,319,162,305,211,328,262,345,352,304,361,272,363,210,354,182,374,170,459,60,469],
      hand:[293,132,331,151,345,172,383,165,401,133,461,140,453,186,355,226,311,221],
      lean:.012},
    anna:{sheet:'actgiovani',col:0,row:0,hip:[269,284],height:491,dress:true,
      body:[84,0,363,0,337,140,318,151,314,175,312,194,352,242,371,447,334,451,309,456,273,446,225,456,181,450,98,447],
      hand:[326,140,352,145,418,107,472,91,468,133,404,163,397,195,345,197,315,184],
      lean:.008}
  };
  // @stride joints
  function paint(p,x,y,ht,dir,distance,progress,left,heading){
    var k=ht/p.height,z=(distance/pitch)%2;
    var weight=smooth(Math.min(progress,left)/58);
    var span=Math.min(194,pitch/k)*weight*(.25+.75*heading);
    var a=foot(z,span,weight),b=foot((z+1)%2,span,weight);
    var swing=Math.cos(Math.PI*z),rise=.5-.5*Math.cos(tau*(z-.09));
    var hip=-213-weight*(rise*10-5),cx=p.hip[0],cy=p.hip[1];
    var sway=weight*swing;
    footShade72(x,y,204*k,ht,false);
    draw('save');draw('move',x,y);draw('scale',dir*k,k);
    if(p.dress){draw('save');draw('clip',-203,hip+125,406,135,0);}
    leg(p,0,hip,b,false);leg(p,0,hip,a,true);
    if(p.dress)draw('restore');
    draw('move',0,hip);draw('turn',p.lean*weight+.012*sway);
    draw('move',-cx,-cy);
    if(p.hand){
      var ax=p===figures.anna?327:p===figures.lucio?308:p===figures.sigurd?281:265;
      var ay=p===figures.lucio?166:156;
      var base=p===figures.anna?1.52:p===figures.lucio?1.03:p===figures.sigurd?1.12:.72;
      piece(p,p.hand,ax-(p===figures.sigurd?8:0),ay-(p===figures.anna?12:0),ax,ay,base-.38*sway);
    }
    if(p.sheet==='einar'||p.sheet==='cammino'){
      // Interior of the cloak behind the swinging sleeve.
      tile(p.sheet,2,0,[115,156,202,128,206,205,178,264,97,307,71,180],
           219,158,183,165,.021*sway,1.16,1.16);
    }
    piece(p,p.body,cx,cy,cx,cy,p.dress?.021*sway:0,1,1);
    if(p.dress||p===figures.lucio){draw('restore');return;}
    var q=p.shoulder,rest=p===figures.sigurd?-.25:-.54;
    var extent=.39;
    piece(p,p.arm,q[0],q[1],q[0],q[1],rest+extent*sway);
    draw('restore');
  }
  var pose=actBody;
  actBody=function(id,x,y,ht,dir,gait,moving,talking,seed,reach){
    var p=figures[id];
    if(!moving||reach||!p||S.still6||id!==heroId())return pose.apply(null,arguments);
    var d=gait*49,w=U.walk,progress=d,left=Infinity,ratio=1;
    if(w){
      progress=d-(w.start||0);ratio=w.ratio===undefined?1:w.ratio;
      if(!w.via||!w.via.length)left=Math.hypot(w.x-S.x,w.y-S.y);
    }else if(U.explore6){
      var path=S.explore6.paths[walkingAtlas6.area().id];
      left=Math.abs(path.x-U.explore6.from)-d;
    }
    paint(p,x,y,ht,dir,d,progress,left,ratio);
  };
  // Only walking runs faster. Both modes retain the distance-based gait.
  var pace=1.25;
  function storyStep(w,dt,r,dx){
    var elapsed=dt*pace;
    // Integrate the short ramps even when a draw took several refreshes.
    // The local segment advances without changing the saved distance, the
    // actual waypoint list or the number of times we dispatch an arrival.
    var n=Math.max(1,Math.ceil(elapsed/20)),h=elapsed/n;
    var d=advance(w,h,r,dx);
    if(n===1||d>=r)return d;
    var segment={ratio:w.ratio,via:w.via},heading=dx/r;
    for(var i=1;i<n&&d<r;i++){
      segment.start=w.start-d;
      d+=advance(segment,h,r-d,heading*(r-d));
    }
    w.ratio=segment.ratio;
    return d;
  }
  function exploreStep(t,length){return travel(t*pace,length);}
  return {advance:storyStep,travel:exploreStep,foot:foot,
          base:{advance:advance,travel:travel}};
})();
