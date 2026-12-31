  // A thigh, a greave and a boot have independent joints. The cropped leg
  // is the supporting leg in the illustrated passing pose of the first book.
  var thigh=[214,278,264,267,265,321,261,357,254,370,244,382,224,382,210,374,201,360,207,338],
      greave=[211,376,249,375,251,378,244,404,246,452,213,461,207,417],
      boot=[209,428,244,426,248,446,268,453,301,458,299,483,202,483];
  function tile(sheet,col,row,poly,x,y,px,py,angle,sx,sy){
    draw('save');draw('move',x,y);draw('turn',angle||0);
    if(sx!==undefined)draw('scale',sx,sy);
    draw('move',-px,-py);draw('cut',poly);
    draw('img',sheet,0,0,512,512,col*512,row*512,512,512);
    draw('restore');
  }
  function piece(p,poly,x,y,px,py,angle,sx,sy){
    tile(p.sheet,p.col,p.row,poly,x,y,px,py,angle,sx,sy);
  }
  // Support moves by exactly the distance travelled in the opposite direction.
  // Swing starts and ends with the same velocity. Rotate around the heel
  // on landing and the ball at toe-off, never around the centre of a sprite.
  function foot(phase,length,weight){
    var z=phase%2,u=Math.max(0,z-1),swing=Math.sin(Math.PI*u);
    var x=z<=1?.5-z:u-.5-Math.sin(tau*u)/Math.PI;
    var roll=z<1?-.17*(1-smooth(z/.13))+.30*smooth((z-.8)/.2):
        .30+.37*Math.sin(tau*u)-.47*smooth(u);
    roll*=weight;
    var pivot=roll>0?54:-18,c=Math.cos(roll),s=Math.sin(roll);
    var up=weight*swing*swing*(32+14*Math.cos(Math.PI*u));
    return {x:x*length+pivot*(1-c)+27*s,y:-27*c-pivot*s-up,roll:roll};
  }
  function leg(p,x,y,f,near){
    var dx=f.x-x,dy=f.y-y,r=Math.hypot(dx,dy);
    var upper=112,lower=91;
    // Knee is always forward, including when walking to the left (the
    // complete skeleton is mirrored only once at the stage anchor).
    var along=(r*r+upper*upper-lower*lower)/(2*r);
    var bend=Math.sqrt(Math.max(0,upper*upper-along*along));
    var kx=x+(dx*along+dy*bend)/r,ky=y+(dy*along-dx*bend)/r;
    var skin='einar';
    var w=p.dress?.90:near?1.08:1;
    if(!p.dress)tile(skin,2,0,thigh,x,y,240,270,-Math.atan2(kx-x,ky-y)-.13,w,Math.hypot(kx-x,ky-y)/104);
    tile(skin,2,0,greave,kx,ky,228,377,-Math.atan2(f.x-kx,f.y-ky),w,Math.hypot(f.x-kx,f.y-ky)/72);
    tile(skin,2,0,boot,f.x,f.y,227,449,f.roll,w,1);
  }
