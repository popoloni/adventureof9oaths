  var pitch=153, tau=Math.PI*2;
  function speed(){return S.fast?.44:.309;}
  function smooth(a){a=clamp(a,0,1);return a*a*(3-2*a);}
  // Integrate a short start and finish ramp by distance, independent of FPS.
  function travel(t,length){
    var v=speed(),h=Math.min(110,length/v*.5),end=length/v+h;
    if(t<=0||!length)return 0;
    if(t>=end)return length;
    if(t<h)return v*t*t/(2*h);
    if(end-t<h)return length-v*(end-t)*(end-t)/(2*h);
    return v*(t-h*.5);
  }
  function advance(w,dt,r,dx){
    if(w.start===undefined){w.start=U.distance;w.ratio=r?Math.abs(dx)/r:1;}
    var ratio=r?Math.abs(dx)/r:w.ratio;
    w.ratio+=(ratio-w.ratio)*Math.min(1,dt/95);
    var done=U.distance-w.start;
    // The target may be a waypoint. Never brake twice at a corner.
    var left=w.via&&w.via.length?Infinity:r;
    var ramp=Math.min(done,left);
    return dt*speed()*Math.sqrt(.26+.74*clamp(ramp/24,0,1));
  }
