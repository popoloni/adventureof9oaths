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
