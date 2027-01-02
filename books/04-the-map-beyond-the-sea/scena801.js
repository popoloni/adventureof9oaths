// Painted sheets and skyline in native 900 x 600 plate coordinates. A crop,
// a film still and an animated room all take their detail from this source.
var chartIV,rulerIV;
;(function(){
  var rust='#832e19',coal='#442815',blue='#405250',forms=[1,4,5,6];
  function patch(name,x,y,w,h,sx,sy,sw,sh){
    draw('img',name,x,y,w,h,sx,sy,sw,sh);
  }
  function paper(x,y,w,h){
    // Bare patch at the foot of the surveyor's chart, before any ink.
    patch('tools',x,y,w,h,90,72,148,157);
    draw('save');draw('alpha',.22);patch('carte_1_744',x,y,w,h,435,518,76,41);draw('restore');
  }
  function pin(x,y,r,c){
    oval(x,y,r,r,c||rust,'#efca86',1);
  }
  function coast(i){
    var shore=i?[0,172,26,161,53,138,84,135,131,164,179,161,197,174,197,203,241,192,312,175,331,159,410,158,459,139,500,108]:
      [0,135,38,151,82,168,91,188,128,201,156,182,222,199,254,192,264,181,355,170,380,176,421,195,444,194,449,149,500,160];
    poly(shore.concat([500,250,0,250]),'#4c66675b');
    line(shore,blue,2.4);
    for(var k=1;k<5;k++){
      var x=i?65+k*41:138+k*49,y=(k%3)*9+19;
      line([x-21,y+12,x,y-4,x+14,y+11,x+23,y+5,x+43,y+23],'#845a38',2);
      line([x,y-4,x-2,y+5,x+6,y+11],'#805330',1.8);
    }
    var a=i?97:115,b=i?277:393;
    line([a,105,b,105],rust,3);
    pin(a,105,6);pin(b,105,6);
    line([a,105,a-32,123,a-44,i?138:153],coal,1.4);
    line([b,105,b+28,132,b+32,i?173:189],coal,1.4);
    if(!i)line([275,105,312,80,330,73],coal,2);
  }
  function sheet(i,x,y,w,h){
    draw('save');draw('move',x,y);draw('scale',w/500,h/250);
    coast(i);draw('restore');
  }
  chartIV=function(x,y,w,h,i){
    draw('save');draw('clip',x,y,w,h,9);paper(x,y,w,h);sheet(i,x,y,w,h);draw('restore');
    box(x,y,w,h,9,null,coal,3);
  };
  rulerIV=function(x,y,w,h){
    draw('save');draw('move',x-w/2,y-h/2);draw('scale',w/331,h/79);
    draw('clip',0,0,331,79,6);
    patch('oggetti_0_744',0,0,331,79,40,4,407,88);
    box(1,1,329,77,5,'#c38b495e','#351702',3);
    line([4,6,327,6],'#f4cd8a',3);line([3,73,326,73],'#79502e',3);
    // The central cut sits too close to the right-hand neighbour.
    [24,71,118,184,212,259,307].forEach(function(at,j){
      var bottom=j%3===0?62:46;
      line([at-2,7,at-2,bottom],'#201106',7);
      line([at+1,7,at+1,bottom],'#edc683',3);
    });
    draw('restore');
  };
  function town(x,y,size){
    draw('save');draw('move',x,y);draw('scale',size,size);
    poly([-5,-5,-5,4,5,4,5,-5],'#d4ad72',coal,1);
    poly([-7,-5,0,-12,7,-5],rust,coal,.9);
    line([0,4,0,-1],coal,1.9);line([-3,-4,-3,-1],coal,.7);line([3,-4,3,-1],coal,.7);
    line([-6,6,6,6],coal,.8);draw('restore');
  }
  function fragment(x,y,w,h,torn){
    draw('save');draw('move',x,y);draw('scale',w/360,h/220);
    if(torn)draw('cut',[16,0,360,0,360,216,10,220,16,201,6,172,19,136,9,119,21,101,12,75,18,57,9,23]);
    paper(0,0,360,220);
    line([106,2,134,46,116,76,123,101,162,129,174,181,197,219],blue,3.8);
    line([121,84,172,66,201,28,220,13,258,5],blue,1.7);
    [[340,124,305,71,248,81,192,50,157,48,107,53,77,67],
     [330,109,270,131,201,121,165,102,106,120,93,115],
     [301,120,262,172,211,186,148,165,111,163,74,177]].forEach(function(r){
       line(r,coal,2);pin(r[0],r[1],3);pin(r[r.length-2],r[r.length-1],3);
     });
    [[170,26],[232,106],[285,153],[128,142]].forEach(function(q,i){
      marks801.glyph(forms[i],q[0],q[1],42,rust,3.1);
    });
    town(330,112,1.2);town(246,78,.92);
    draw('restore');
  }
  function roads(marked){
    line([29,358,146,265,233,238,347,274,441,264,538,221,628,214,708,205,833,165],rust,5);
    line([72,137,156,181,233,238,245,325,213,433],blue,4);
    line([315,437,339,357,347,274,359,206,433,158,460,85],blue,4);
    line([541,452,517,372,499,332,538,221,555,182,532,125],blue,4);
    line([677,441,637,305,628,214,650,151,630,116],blue,4);
    for(var k=0;k<6;k++)line([350+k*22,274+k*10,363+k*22,280+k*10],coal,3);
    [[233,238],[347,274],[538,221],[628,214]].forEach(function(q,i){
      var x=q[0],y=q[1];pin(x,y,7);
      if(marked)marks801.glyph(forms[i],x+34,y-40,69,rust,5.4);
    });
    [[246,332],[428,158],[518,371],[638,304],[142,262]].forEach(function(q){town(q[0],q[1],2.65);});
    if(f('c15s3'))oval(732,196,14,14,'#e4be8a',coal,4);
  }
  function windowPatch(name,parts){
    parts.forEach(function(a){patch(name,a[0],a[1],a[2],a[3],a[4],a[5],a[6]||a[2],a[7]||a[3]);});
  }
  // Match each gap to a piece of painted sky or roof from the same window.
  var replace={
    inizio_3_744:function(key){
      windowPatch(key,[[419,92,16,78,435,92],[455,94,15,56,432,94],[455,149,12,16,470,149]]);
    },
    prove_3_744:function(key){
      windowPatch(key,[[277,44,13,69,255,44],[290,54,13,57,256,54],[409,56,15,36,429,56],[410,92,15,33,425,92]]);
    },
    mani_0_744:function(key){windowPatch(key,[[544,0,23,51,519,0]]);},
    mani_1_744:function(key){windowPatch(key,[[860,17,23,60,882,17,17,60]]);},
    mani_2_744:function(key){windowPatch(key,[[599,0,27,65,638,0],[602,65,22,32,625,65]]);},
    prove_0_744:function(key){
      // Across the channel and in the little port drawing on the easel.
      windowPatch(key,[[504,158,18,42,494,144,9,42],[547,151,10,42,531,143]]);
      draw('save');draw('cut',[589,337,748,159,796,113,900,77,900,307,853,308,831,330,806,327,781,303,745,312,714,343,635,340]);
      paper(580,67,326,284);draw('move',579,103);draw('scale',.367,.49);
      roads(f('c15s3'));draw('restore');
      town(867,172,1.3);
    },
    inizio_0_744:function(){
      // A wall survey is still there years later. The secret half only
      // appears on the desk after Yue recovers it from under the board.
      draw('save');draw('cut',[650,82,843,72,843,115,829,221,649,228]);
      chartIV(645,72,199,156,0);draw('restore');
      if(f('c00s2'))fragment(705,321,119,25,true);
    },
    studio_1_744:function(){
      [[609,242,740,235,711,353,577,356],[748,236,890,228,878,357,727,355]].forEach(function(a,i){
        draw('save');draw('cut',a);
        var x=i?727:577,w=i?166:167;
        paper(x,224,w,135);sheet(i,x,231,w,122);
        draw('restore');
      });
    },
    mercanti_3_744:function(){
      draw('save');draw('cut',[414,422,451,354,504,350,479,430]);
      paper(409,348,104,89);marks801.glyph(1,460,389,60,rust,3.8);draw('restore');
      draw('save');draw('cut',[522,434,550,354,779,351,828,438]);
      paper(517,350,317,94);draw('move',560,374);draw('scale',1.28,.9);
      marks801.scroll(0,0,42,rust);draw('restore');
      draw('save');draw('cut',[62,256,160,252,205,347,99,357]);
      paper(56,250,152,113);marks801.row(134,305,13,coal,'stone');draw('restore');
    },
    carte_1_744:function(){
      draw('save');draw('cut',[14,124,117,43,146,21,516,14,520,555,14,576]);
      paper(11,11,513,570);sheet(0,17,45,502,522);draw('restore');
      draw('save');draw('cut',[561,104,878,87,887,463,557,467]);
      paper(552,78,339,392);sheet(1,557,109,330,359);draw('restore');
    },
    carte_3_744:function(){
      // Preserve the spindle and the two ports. Ink stops short of an
      // unverified road. Four junctions reappear on the playable sheet.
      draw('save');draw('cut',[6,12,811,8,833,91,765,98,814,307,875,303,884,568,276,567,301,441,223,405,120,377,3,378]);
      paper(0,0,889,600);
      for(var i=0;i<5;i++){
        var x=313+i*68,y=494+(i%2)*18;
        line([x-15,y+14,x,y-9,x+22,y+17,x+39,y+6,x+60,y+20],coal,2.2);
        line([x,y-9,x-1,y,x+7,y+6],coal,2);
      }
      roads(f('c15s3'));
      draw('restore');

      town(743,155,4.2);
      line([740,178,750,182,761,178,769,182,779,178],blue,2.4);
      line([734,186,746,189,757,186,768,189,781,186],blue,2.4);
    }
  };
  var nativeDraw=draw,busy=false;
  draw=function(cmd,name,x,y,w,h,sx,sy,sw,sh){
    nativeDraw.apply(null,arguments);
    if(busy||cmd!=='img'||!replace[name])return;
    busy=true;
    try{
      var ax=w/(sw||900),ay=h/(sh||600);
      draw('save');draw('clip',x,y,w,h,0);
      draw('move',x-ax*(sx||0),y-ay*(sy||0));draw('scale',ax,ay);
      replace[name](name);draw('restore');
    }finally{busy=false;}
  };
  var talk=storyDraw6;
  storyDraw6=function(){
    var t=U.talk,k=t&&(t.step74||t.storyKey6);
    if(k==='c00s2'||k==='c00s3'||k==='c08s4'&&!t.index){
      box(0,0,1500,1000,0,'#061322');
      patch('adunanza_3_744',0,0,1500,750,0,0,900,451);
      fragment(226,45,1048,647,true);box(0,750,1500,3,0,gold);return true;
    }
    return talk();
  };
})();
