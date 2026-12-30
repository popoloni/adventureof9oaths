// Coordinates refer to the painted 1500 × 1000 stage. Each book sets its own
// cues by scene ID. The after table follows persistent puzzle flags, including
// on chapter rewind. Drawing never changes game data or target geometry.
var atmosphere = (function () {
  var sin=Math.sin, cos=Math.cos, pi=Math.PI;
  var washes={night:'#05163075',blue:'#173a572a',dusk:'#83290d1b'};
  // Fire centre, glow radius, flame height. The removable lamps have a flame
  // on the pickup itself, so their light sources only cast a glow.
  var lights={
    focolare:[842,591,115,0],vecchia:[681,516,76,21],archivio:[1309,404,76,23],
    cortile:[767,536,69,12],stanza:[1116,476,96,23],sala:[810,559,158,42],
    sotto:[494,552,101,0],camera:[1320,457,95,0],stalle:[1015,504,85,18],
    muro:[1097,449,93,0],giuramento:[1160,823,126,0],consiglio:[84,654,111,35],
    chiesa:[182,285,108,41],cina:[896,467,118,36],bottega:[1047,344,61,23],
    campo:[815,624,103,34],assedio:[1274,332,305,74]
  };
  // Moonlight, flames and sunlight catch dust only along these shafts.
  var shafts={
    archivio:[818,525,1096,247],cortile:[79,434,252,239],stanza:[458,678,300,356],
    vecchia:[486,619,155,455],camera:[329,604,128,298],sotto:[1113,712,1368,441],
    sala:[668,537,664,152],consiglio:[883,665,392,362],focolare:[658,692,1160,349],
    cina:[879,523,916,280],bottega:[891,734,218,429],chiesa:[712,666,430,344],
    cattedrale:[1048,853,1348,410],mercato:[934,852,776,339]
  };
  // Rain beyond a window should never cross the people standing indoors.
  var windows={
    focolare:[[1095,311,111,93]],archivio:[[1116,160,40,153]],
    chiesa:[[401,301,39,145]],consiglio:[[78,222,39,209],[267,308,52,139],[485,354,44,119]]
  };
  // Visible layer of water between shoreline, structures and hulls.
  // [left, top, width, depth, vertical slope across width]
  var water={
    nave:[[540,395,389,60,10],[1006,393,471,41,-3]],
    porto:[[0,627,128,49,-2],[0,391,45,103,0]],
    marea:[[403,365,605,99,-43],[396,530,561,86,75]],
    tempesta:[[710,372,278,132,-7],[794,517,268,69,0]],
    isola:[[4,431,475,76,-2]],pietre:[[2,394,294,53,-9]],
    muro:[[829,345,244,55,-1]],giuramento:[[862,133,132,64,-4]],
    ovest:[[633,426,258,229,-11]],passerella:[[675,511,391,33,-2]],
    rovine:[[946,584,217,66,2]],bosco:[[927,462,511,53,179]],
    costantinopoli:[[705,522,442,56,-10]],bottega:[[142,408,71,82,0]],
    riva:[[393,434,1039,75,47]],cattedrale:[[2,602,282,29,1]],
    campo:[[546,494,335,35,0]]
  };
  function fraction(n){return n-Math.floor(n);}
  // Quantize only opacity; bound the palette cached by Core Graphics.
  function tint(hex,alpha){
    var a=Math.round(31*clamp(alpha,0,1))*8;
    return hex+(a<16?'0':'')+a.toString(16);
  }
  function breeze(t,wind){
    return (wind||0)*(.74+.21*sin(1.7*t)+.12*sin(4.09*t+.4));
  }
  function light(a,t,level,wind,room){
    var x=a[0],y=a[1],flicker=sin(t*8.6)+.45*sin(t*16.5+x)+.32*sin(t*4.3);
    var r=a[2]*(.83+.09*level+.069*flicker);
    var lamp=room==='sotto'||room==='camera';
    for(var i=1;i<=5;i++){
      var glow=r*i/5;
      oval(x,lamp?y:y-glow*.15,glow,glow*.91,i===1?'#ffca531a':'#ff922609');
    }
    if(a[3]){
      var count=level===3?4:level;
      for(i=0;i<count;i++){
        var u=t*6+i*1.7, h=a[3]*(.81+.21*sin(u)+.14*sin(u*2.35)),w=h*.23;
        var dx=x+(i-(count-1)*.5)*a[3]*.44, lean=h*(wind*.10+.19*sin(u*.71));
        poly([dx-w,y,dx-w*.79,y-h*.51,dx+lean,y-h,dx+w,y-h*.44,dx+w*.76,y],
             i%2?'#ff9b2873':'#ffdd757f');
        oval(dx,y-h*.19,w*.49,h*.24,'#fff6b8bf');
      }
    }
    if(level<2||!['sala','focolare','campo','cina','assedio','consiglio','stalle'].includes(room))return;
    var tall=room==='assedio'?367:185;
    for(i=0;i<level*3;i++){
      var p=fraction(t*(.36+.07*(i%4))+i*.3819);
      var sx=x+(sin(i*8)*r*.35)+p*p*wind*tall*.31+14*sin(i+t*2.7)*p;
      var sy=y-(.75+.17*cos(i))*p*tall;
      line([sx,sy,sx+wind*1.1,sy-4],tint('#ffcb5b',.89*sin(pi*p)),1.6+i%3*.45);
    }
  }
  function motes(a,t,level,wind){
    for(var i=0;i<level*7;i++){
      var p=fraction(i*.382+t*(.052+.013*(i%4)));
      var x=a[0]+(a[2]-a[0])*p+sin(i*7.7)*98+sin(t*.72+i)*18+wind*13;
      var y=a[1]+(a[3]-a[1])*p+cos(i*13+t)*12;
      var r=1.6+.55*sin(i*3.1+t*1.38);
      oval(x,y,r,r,tint('#ffe9b2',sin(p*pi)*(.39+.23*sin(i+t*1.9))));
    }
  }

  // Draw moving crests inside small exposed regions; the tide marker, distant
  // stacks, moorings and playable deck keep their fixed positions.
  function ripples(room,t,cue){
    var bands=water[room],speed=cue.sea;
    if(!bands)return;
    var moon=room==='muro'||room==='giuramento'||room==='ovest';
    var direction=room==='marea'?1:(cue.wind<0?-1:1);
    var back=room==='tempesta'&&cue.backwash;
    for(var b=0;b<bands.length;b++){
      var a=bands[b],count=Math.max(3,Math.min(11,Math.ceil(a[2]/65)+1));
      for(var i=0;i<count;i++){
        var j=i+b*8,ph=t*(.092+.048*speed+.017*(i%4))+j*.38197;
        var phase=fraction(ph),q=direction<0?1-phase:phase;
        var roll=.52+.35*sin(t*(.64+.27*speed)+j*2);
        if(room==='tempesta')roll=back?1-fraction(ph):roll;
        var x=a[0]+q*a[2],y=a[1]+q*a[4]+roll*a[3];
        var len=(23+28*speed+27*sin(j+1.6*t))*Math.min(1,a[2]/320)*sin(pi*phase);
        var ampl=(1.2+speed)*Math.min(1,a[3]/54);
        var points=[];
        for(var k=-3;k<=3;k++){
          var dx=k*len/6;
          points.push(x+dx,y+dx*a[4]/a[2]+ampl*(sin(k*1.4+j+t*3.7)+.33*cos(k*8+j+t*2)));
        }
        var color=moon?(room==='ovest'?'#ffda9d':'#d9ebff'):'#e6fff6';
        line(points,tint(color,(.31+.15*speed)*sin(pi*phase)),1.35+.53*speed);
      }
    }
    if(room==='tempesta'||room==='riva'){
      // Long front approaching shore, broken at the ends. Reverse the current
      // when the crew catches the returning wave in the cove.
      var tide=.5-.5*cos(t*1.64);
      if(back)tide=1-tide;
      var coast=room==='riva',start=coast?360:770,w=coast?1090:306;
      var edge=[];
      for(i=0;i<=24;i++){
        var u=i/24;
        var front=coast?482+u*87:488+u*12;
        edge.push(start+w*u,front+tide*(coast?41:73)+sin(u*19+t)*5+sin(i*2.2+t*3)*4);
      }
      poly(edge.concat([start+w,front-3,start,480]),'#a8deec28');
      line(edge,'#e1f3eb94',3.3);
    }
    var impacts={nave:[1152,445],marea:[613,524],tempesta:[719,329],isola:[496,490]};
    var impact=impacts[room];
    if(!impact||speed===1)return;
    var beat=fraction(t*(speed===3?.46:.31));
    if(beat>.68)return;
    for(i=1;i<=10;i++){
      var f1=beat/.68,h=(speed*29+23*cos(i*2))*4*f1*(1-f1);
      var tx=impact[0]+(sin(i*21)*97+cue.wind*20)*f1,ty=impact[1]-h;
      oval(tx,ty,1.4+i%3,2+i%4,tint('#f1fff8',.8*(1-f1)));
    }
  }
  function rainLayer(a,t,level,wind,near){
    var count=a?Math.min(12,Math.ceil(a[2]*a[3]/1300)):(near?level*6:level*10);
    if(a){draw('save');draw('clip',a[0],a[1],a[2],a[3],1);}
    var left=a?a[0]:0,top=a?a[1]:0,width=a?a[2]:1500,height=a?a[3]:1000;
    for(var i=0;i<count;i++){
      var p=fraction(i*.382+t*(near?1.19:.79)*(1+i%3*.085)*(a?3.6:1));
      var len=(a?12:near?45:24)*(1+.15*sin(i*7.1));
      var x=left+width*fraction(i*.732+(near?.3:0)+t*(.09*wind)+p*wind*.13);
      var y=top+(height+len)*p;
      line([x-len*wind*.29,y-len,x,y],near?'#bce3f75a':'#c6ebfc58',near?1.9:1.35);
    }
    if(a){draw('restore');return;}
    if(!near)return;
    for(var j=1;j<=level*2;j++){
      var depth=fraction(j*.63+t*1.6);
      var rx=2+depth*15;
      oval(49+fraction(j*.696)*1400,739+fraction(j*.31)*224,rx,rx*.29,null,tint('#d9f3ff',.47*(1-depth)),1.6);
    }
  }
  function leak(t,room){
    var x=room==='archivio'?490:552, y=room==='camera'?717:770;
    var p=fraction(t*.79),r=p/.59;
    if(r<1)line([x,y*r*r-16,x,y*r*r],'#c1dfe9aa',2.4);
    else{
      var d=(p-.59)/.41;
      oval(x,y,3+d*28,1+d*8,null,tint('#ddf7ff',.7*(1-d)),1.6);
    }
  }
  function blownLeaves(t,wind,petals){
    for(var i=0;i<8;i++){
      var p=fraction(i*.382+t*(.118+.02*(i%3)));
      var x=(wind<0?1-p:p)*1630-65+20*sin(i+t*2);
      var y=89+fraction(i*.713)*397+p*324+36*sin(t*3+i*8.4);
      var w=petals?6:11,dx=w*cos(t*4.86+i),dy=w*sin(t*5.31+i);
      poly([x-dx,y-dy,x+4,y-4,x+dx,y+dy,x-4,y+4],
           petals?(i%2?'#fdd9e7bc':'#ffb1c8b3'):(i%2?'#ca7a39dc':'#eba63acc'));
    }
  }
  function windblown(room,t,wind){
    // Wind ruffles the cloth in the race. Its hoist stays pinned to the pole.
    if((room==='passerella'&&raceDeck72())||room==='marea'||room==='campo'){
      var race=room==='passerella',sea=room==='marea';
      var x=race?1187:sea?823:1305,y=race?188:sea?320:130,k=race?1:sea?.19:-.56;
      var top=[],bottom=[],crease=[];
      for(var i=0;i<14;i++){
        var u=i/13,yy=y+Math.abs(k)*(48*u+u*wind*6*sin(t*6-7*u));
        var xx=x+k*u*209,depth=Math.abs(k)*(82-47*u);
        top.push(xx,yy);crease.push(xx,yy+depth*(.4+.22*sin(t*4-7*u)));
        bottom.unshift(xx,yy+depth);
      }
      poly(top.concat(bottom),'#ad161587');
      line(crease,'#f97b4ca8',2.4);
    }
    if(['vallo','pietre','isola','muro','strada','campo'].includes(room)){
      for(var j=0;j<14;j++){
        var x0=j%2?1459-153*fraction(j*.717):33+127*fraction(j*.931);
        var y0=842+139*fraction(j*.381);
        var lean=wind*(6+3*sin(j+t*3)),h=22+24*fraction(j*.73);
        poly([x0-2,y0,x0+lean*.23,y0-h*.6,x0+lean,y0-h,x0+4,y0],j%2?'#b8a35299':'#69804db3');
      }
    }
  }
  function birds(t,room){
    var against=room==='muro';
    var p=fraction((t+1.1)/(against?5:12));
    if(p>.7)return;
    for(var i=0;i<(against?1:3);i++){
      var x=1730-p*2840-i*51,y=142+86*sin(p*6)+i*28;
      if(against)y+=240*sin(p*4);
      var h=sin(t*5+i)*9-2,w=against?36:20-i*2;
      line([x-w,y+h,x-w*.47,y-6+h*.5,x,y+1,x+w*.44,y-6+h*.5,x+w,y+h],
           against?'#eee4c6df':'#252832c4',against?4:2.6);
    }
  }
  function haze(t,level,smoke,wind){
    for(var i=0;i<8;i++){
      var p=fraction(i*.618+t*(.023+.002*i));
      var x=smoke?1140+p*wind*357+162*sin(i*8):725+sin(pi*2*p)*765;
      var y=smoke?385-p*401+37*sin(i):223+i*26+sin(t*.19+i*2)*27;
      var r=smoke?120+p*196:571;
      oval(x,y,r,r*(smoke?.44:.167),tint(smoke?'#34262d':'#c6daea',level*(smoke?.15:.072)*sin(pi*p)));
    }
  }
  function cueFor(id){
    var cue=typeof weather==='undefined'?null:weather[id];
    if(!cue||!cue.after)return cue;
    var state=Object.assign({},cue);
    Object.keys(cue.after).forEach(function(k){if(f(k))Object.assign(state,cue.after[k]);});
    return state;
  }
  function render(front){
    var cue=cueFor(caseWeather(S.id));
    if(!cue)return;
    var room=cue.room,t=(U.perform||0)*.001,w=breeze(t,cue.wind);
    if(front){
      if(cue.rain&&!windows[room])rainLayer(null,t,cue.rain,w,true);
      if(cue.leaves)blownLeaves(t,w,cue.leaves===2);
      if(cue.ash)for(var j=0;j<11;j++){
        var v=fraction(t*.15+j*.381);
        var x=(w<0?1-v:v)*1540-20,y=66+v*635+83*sin(j+t);
        line([x,y,x+w*2,y+5],j%4?'#302629b8':'#ff85358a',2);
      }
      return;
    }
    if(cue.tone)box(0,0,1500,1000,0,washes[cue.tone]);
    if(cue.sea)ripples(room,t,cue);
    if(cue.wind)windblown(room,t,w);
    if(cue.gulls)birds(t,room);
    if(cue.rain){
      if(windows[room])windows[room].forEach(function(a){rainLayer(a,t,cue.rain,w,false);});
      else rainLayer(null,t,cue.rain,w,false);
    }
    if(cue.drip)leak(t,room);
    if(cue.fire)light(lights[room],t,cue.fire,w,room);
    if(cue.dust)motes(shafts[room],t,cue.dust,w);
    if(cue.fog)haze(t,cue.fog,false,w);
    if(cue.smoke)haze(t,cue.smoke,true,w);
    if(cue.echo){
      var pulse=.5-.5*cos(t*3.1);
      box(0,0,1500,1000,0,tint('#971825',(.038+.068*pulse)*cue.echo));
      if(room==='eco')for(var i=0;i<10;i++){
        var p=fraction(t*.24+i*.618);
        var ex=600+611*p+95*sin(i*13+t),ey=602-585*p;
        line([ex,ey,ex+8,ey-11],tint('#ffcb75',.93*sin(pi*p)),3);
      }
    }
  }
  render.cueFor=cueFor;
  return render;
})();

