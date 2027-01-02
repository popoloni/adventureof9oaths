// Volume II · 7.5. What a line says and what the picture shows now agree.
// Nothing here adds a flag, an item or a step. Every frame is derived from
// the saved line, the flags and the place, so old games open on the new art.
;(function(){
  // Retouched copies. Whoever asks for the old drawing receives the new one:
  // Einar's sleeves at the helm, Ketil before the wound, the mended handle,
  // the two views of the Epilogue, the planks behind Sigurd's sword at dusk.
  var retouched={
    presa_v745:'presa75',polso_v745:'polso75',ordine745:'ordine75',
    manico744:'manico75',levante744:'levante75',marinaio_f745:'marinaio75',
    partenza_v745:'partenza75'
  };
  // The same place at another hour. The copy depends on the chapter alone, so
  // a scene, its close-ups and Explore cannot disagree about the light. The
  // well has rain in XI, wet stones in XIII and dusk in XVI.
  var hour={
    pozzo744:function(c){return c===16?'pozzosera75':c>11?'pozzo75':'';},
    corte744:function(c){return c===10?'cortesera75':'';},
    torre744:function(c){return c===18?'torrealba75':'';},
    camera744:function(){return 'camera75';},
    rimessa744:function(c){return c===1||c===2||c===4?'rimessa75':'';},
    porta744:function(c){return c===1||c===2||c===4?'porta75':'';},
    // Yrsa's harp lies on the grass beside her, until she wraps it in cloth.
    tomba745:function(){
      var p=U.panel==='trial6'&&S.trials6&&S.trials6.c09s0;
      return p&&p.index===0&&p.choice===1?'':'tomba75';
    }
  };
  function copyOf(id){
    if(caseOwn(retouched,id))return retouched[id];
    return caseOwn(hour,id)&&S&&scenes[S.id]?hour[id](page().ch):'';
  }
  var brush=draw;
  draw=function(op,id){
    var copy=op==='img'?copyOf(id):'';
    if(!copy)return brush.apply(null,arguments);
    var a=Array.prototype.slice.call(arguments);a[1]=copy;
    return brush.apply(null,a);
  };

  function here(id){return !!S&&S.id===id;}
  function pending(id){
    return !!(S.resume&&[S.resume.walk,S.resume.reach].some(function(r){return r&&r.id===id;}));
  }
  function actor(a){
    actBody(a[0],a[1],a[2],a[3],a[4]||1,0,false,voice()===a[0],actorSeed(a[0]),!!a[5]);
  }
  // The 2:1 frame above a caption. show() stages people in a room, close()
  // moves the camera nearer, whole() keeps a 3:2 picture between two margins.
  function frame(paint){
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);paint();draw('restore');
    box(0,750,1500,3,0,gold);return true;
  }
  function show(asset,people,paint,offset){
    return frame(function(){
      draw('move',0,-(offset===undefined?183:offset));
      scenePic(asset);if(paint)paint();(people||[]).forEach(actor);
    });
  }
  function close(asset,x,y,w){
    return frame(function(){draw('img',asset,0,0,1500,750,x,y,w,w/2);});
  }
  function whole(asset,x,y,w){
    return frame(function(){draw('img',asset,188,0,1125,750,x,y,w,w*2/3);});
  }
  // Re-frame a plate another layer already knows how to paint.
  function nearer(paint,scale,x,y){
    var start=commands.length;
    if(!paint())return false;
    for(var i=start;i<commands.length;i++)if(commands[i][0]==='clip'){
      commands.splice(i+1,0,['scale',scale,scale],['move',-x,-y]);break;
    }
    return true;
  }
  // Slip something between a painting and the people standing in front of it.
  function behind(paint,asset,extra){
    var start=commands.length;
    if(!paint())return false;
    var end=commands.length;extra();
    var added=commands.splice(end);
    for(var i=start;i<end;i++)if(commands[i][0]==='img'&&commands[i][1]===asset){
      Array.prototype.splice.apply(commands,[i+1,0].concat(added));break;
    }
    return true;
  }
  function veil(color){box(0,0,1500,750,0,color);return true;}
  function shadow(x,y,rx,ry){oval(x,y,rx,ry||rx*.24,'#120b06a6');}

  // III · The pebbles of the bag are the pebbles on the bench: two grey, one
  // red. Svan stands clear of the one that marks the Wall.
  function pebble(n,x,y,w){
    var p=n===2?[1045,111,477,298]:[550,80,427,361];
    shadow(x,y+w*.25,w*.43,w*.11);
    draw('img','fidchell74',x-w/2,y-w*p[3]/p[2]/2,w,w*p[3]/p[2],p[0],p[1],p[2],p[3]);
  }
  function map3(o){
    if(!o.c03s1)return;
    pebble(1,1190,551,46);pebble(2,o.c03s3?1261:1333,603,51);
    if(o.c03s3)icon('legno',1210,608,34);
    if(o.c03s2)pebble(1,935,802,63);
    else{oval(936,800,50,16,'#e1bd7635','#ffe6aec4',3);pebble(1,1407,623,46);}
  }
  var spots=castPoints;
  castPoints=function(n){
    if(here('c03')&&n===2)return [[420,875],[1086,884]];
    return spots(n);
  };
  var shed=scenes.c03.setup;
  scenes.c03.setup=function(){
    shed();
    building.forEach(function(q){if(q.actor==='svan')q.stance72=[742,891];});
  };

  // IV · Runa comes in with her first line, not before.
  var wardrobe=scenes.c04.setup;
  scenes.c04.setup=function(){
    wardrobe();
    var d=U.talk,alone=!f('c04s0')||d&&d.step74==='c04s0'&&d.index<2;
    if(alone&&!restoringChoice&&!pending('runa'))
      building=building.filter(function(q){return q.actor!=='runa';});
  };

  // VI · Once read, Astrid's letter lies open on Muirenn's table.
  function openLetter(){
    draw('save');draw('move',1312,513);draw('scale',1,.44);draw('turn',-.2);
    shadow(5,14,104,46);
    draw('img','lettera75',-98,-58,196,116,112,45,670,350);draw('restore');
  }

  // VIII, XI · Nobody folds his arms under fire, or while the water rises.
  // Only the drawing changes. The area to touch is the one of before.
  var costume=bodyFor,settle=blockActor,measuring=false;
  bodyFor=function(id,pose){
    if(!measuring&&(here('c08')&&(id==='sigurd'||id==='ketil')||here('c11')&&id==='sigurd'))
      return {image:cast[id],sign:facesRight(id)};
    return costume(id,pose);
  };
  blockActor=function(q){
    measuring=true;
    try{return settle(q);}finally{measuring=false;}
  };

  // IX · Aila's tablet and knife rest on the top course of the wall.
  function onWall(k,w){
    var flat=k==='itemc09s2';
    draw('save');draw('move',1211,flat?375:380);draw('scale',1,flat?.44:.5);draw('turn',-.13);
    if(flat)box(-w*.45+5,-w*.25+13,w*.92,w*.54,12,'#120b0699');
    else oval(4,w*.07,w*.44,w*.06,'#120b068c');
    thing(k,0,0,w);draw('restore');
  }
  function lamp9(x,y,w){
    for(var i=6;i>0;i--)oval(x-w*.28,y-w*.3,w*.32*i,w*.21*i,'#ffb03c0b');
    shadow(x,y+w*.37,w*.5,w*.09);icon('fuoco',x,y,w);
  }

  // X · The copy is what it was in II, a strip one finger wide.
  function strip(x,y,w,turn){
    draw('save');draw('move',x,y);draw('turn',turn===undefined?-.16:turn);
    shadow(2,w*.13,w*.5,w*.05);
    draw('img','tools',-w*.56,-w*.125,w*1.12,w*.25,62,107,215,56);
    for(var i=-1;i<2;i++)line([-w*.46,i*w*.058,-w*.2,i*w*.058+1,w*.06,i*w*.058-1,w*(.44-.09*(i+1)),i*w*.058],'#4b2e1ccc',Math.max(1.2,w*.017));
    draw('restore');
  }
  var thing=icon;
  icon=function(k,x,y,w){
    if(k==='itemc10s2')return strip(x,y,w*1.05);
    return thing(k,x,y,w);
  };
  var paintStage=scenery;
  scenery=function(){
    // The generic stage draws a pickup upright over its spot. These lie flat.
    var upright=icon,flat={itemc09s2:160,itemc09s4:138};
    icon=function(k,x,y,w){
      if(caseOwn(flat,k)&&here('c09')&&!U.panel)return onWall(k,flat[k]);
      if(k==='itemc10s2'&&here('c10')){
        draw('save');draw('move',x,y+14);draw('scale',1,.62);strip(0,0,118,-.1);draw('restore');return;
      }
      return upright(k,x,y,w);
    };
    try{paintStage();}finally{icon=upright;}
  };

  // XI · Sigurd runs the line from the foot of the stairs while the water
  // rises. He takes no step of his own and keeps no evidence.
  var flood=scenes.c11.setup;
  scenes.c11.setup=function(){
    flood();
    if(!f('c11s0')||f('c11s5')||restoringChoice)return;
    n('sigurd',118,655,interactable(names.sigurd,null,false));
    building[building.length-1].stance72=[476,922];
  };

  // XVII · Fionn pays from the purse at his belt. Same step, same coin.
  var silver=storyData[17].steps[1],belt=placeObject,mark17=objectPoint;
  function purse(){
    var ht=actorHeight('fionn',S.y);
    return [S.x+S.facing*.05*ht,S.y-.44*ht];
  }
  objectPoint=function(a){return a===silver&&here('c17')?purse():mark17(a);};
  placeObject=function(a,live){
    if(a!==silver||restoringChoice)return belt(a,live);
    if(!live&&!pending(a.id))return;
    var p=purse();
    h(a.id,a.label,p[0],p[1],118,124,interactable(a.label,a,live),'');
    var q=building[building.length-1];q.entry=a;q.stance72=[S.x,S.y];
  };
  var market=scenery;
  scenery=function(){
    if(!here('c17'))return market();
    // Hide the large coin of the step. The purse follows Fionn instead.
    var draws=icon;
    icon=function(k,x,y,w){if(k===silver.take&&!U.panel)return;return draws(k,x,y,w);};
    try{market();}finally{icon=draws;}
    if(available(silver)&&!U.talk&&!U.walk&&!U.reach&&!U.choices){
      var p=purse();
      icon('sacca',p[0],p[1],74);icon(silver.take,p[0]+10,p[1]-15,38);
    }
  };

  // Explore shows the bench as the story left it.
  var house=expeditions6.areas.find(function(a){return a.id==='casa';}),rooms=house.paint;
  house.paint=function(i,c,d){
    if(rooms)rooms(i,c,d);
    if(i===3&&c===3)map3(S.flags);
  };
  var chamber=drawRoom;
  drawRoom=function(id,ch,flags){
    var c=ch===undefined?page().ch:ch,o=ch===undefined?S.flags:(flags||{});
    if(c===3&&id===storyData[3].room){scenePic('rimessa744');map3(o);return;}
    chamber(id,ch,flags);
    if(c===6&&id===storyData[6].room&&o.c06s4)openLetter();
  };

  // Two scenes of the album were painted with other faces. Show, full size
  // and in the small frames, the picture that belongs to the line.
  var album={2:['addio745',0,26,900,450],3:['famiglia74',631,885,619,310]};
  var plateAt=showPlate6,memories=fieldDraw6;
  // Ketil's command ends in the shelter. Fionn's lines are not part of it.
  plates6[2].to=5;
  showPlate6=function(i){
    var a=album[i];
    if(!a)return plateAt(i);
    box(0,0,1500,1000,0,'#071926');
    draw('img',a[0],0,0,1500,750,a[1],a[2],a[3],a[4]);
    box(0,750,1500,3,0,gold);
  };
  fieldDraw6=function(){
    var start=commands.length;memories();
    for(var i=start;i<commands.length;i++){
      var c=commands[i],k=c[0]==='img'&&/^scena6_([23])$/.exec(c[1]);
      if(k)commands[i]=c.slice(0,1).concat(album[k[1]][0],c.slice(2,6),album[k[1]].slice(1));
    }
  };

  function key(d){
    var k=d.step74||d.storyKey6;
    if((!k||k===S.id)&&d.lines[0].join('>')===episode().intro.split('|')[0])k=S.id;
    return k;
  }
  // Fionn's bag was ready the night before. It sails at his feet.
  function sack(x,y,w){shadow(x,y+w*.47,w*.42,w*.1);icon('sacca',x,y,w);}
  function crew(){
    return show('salpa744',[
      ['svan',245,759,414,1],['ketil',1138,769,405,-1],
      ['aila',451,835,386,1],['yrsa',928,825,387,-1],
      ['fionn',659,874,398,1],['einar',358,943,404,1],['sigurd',1040,940,416,-1]],function(){sack(752,836,92);},210);
  }
  function aside(){
    return show('salpa744',[['aila',560,905,548,1],['fionn',958,916,566,-1]],function(){sack(1096,858,132);});
  }
  function market17(extra){
    return show('aldred744',[['aldred',335,863,468,1]].concat(extra?[['lucius',748,836,420,1]]:[],
      [['svan',1169,904,474,-1],['fionn',568,922,445,1],['einar',921,928,459,-1]]));
  }
  function woods(alone){
    return show('bivio744',[['fionn',905,893,466,-1]].concat(alone?[]:[['einar',486,907,470,1]]),function(){
      box(0,0,1500,1000,0,'#06102cb0');
    });
  }
  var story=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;
    if(!d)return story();
    var k=key(d),j=d.index,n=d.lines.length,old;
    switch(k){
      case 'c03s3':
        if(j<4)return show('tavolo744',[],function(){
          pebble(1,496,646,102);pebble(2,j?868:990,697,106);
          if(j>=2)icon('legno',689,681,86);
        },193);
        return show('rimessa744',[['sigurd',350,865,418,1],['einar',632,928,465,1],['svan',1072,890,483,-1]],
          function(){map3(S.flags);});
      case 'c04s3':
        if(j===5)return show('porto',[['aila',614,799,361,1],['einar',945,831,384,-1]],null,182);
        if(j===8)return show('porto',[['runa',544,792,393,1],['einar',919,821,377,-1]],function(){},182);
        // Fionn's packed bag adds three lines before the ship leaves.
        if(n>11&&j>=9){
          if(j===n-1)return show('salpa744',[['ketil',484,911,621,1,true],['sigurd',935,915,568,-1]]);
          if(j===10||j===11)return aside();
          return crew();
        }
        break;
      case 'c06s4':
        if(j===0)return close('lettera75',150,30,520);
        if(j===2||j===3)return close('lettera75',j===2?0:110,j===2?0:60,j===2?900:780);
        if(j!==4)return behind(story,'lettera744',openLetter);
        break;
      case 'c06s5':
        if(j===2)return close('famiglia74',228,612,398);
        if(j===3)return close('lettera75',60,26,760);
        if(j<2)return behind(story,'lettera744',openLetter);
        break;
      case 'c08s4':
        // Blades, then the raised hand, then Svan holding Yrsa back.
        if(j===1)return close('lotta745',172,8,600);
        if(j===2){
          old=d.index;
          try{d.index=1;return story();}finally{d.index=old;}
        }
        if(n>7&&j>=6&&j<n-1)return woods(j===n-2);
        if(n>7&&j===n-1){
          try{d.index=6;return story();}finally{d.index=j;}
        }
        break;
      case 'c09s1':if(j===4)return nearer(story,1.62,38,166);break;
      case 'c09s5':
        if(j===2){
          old=d.step74;
          try{d.step74='c09s1';d.index=4;nearer(story,1.62,38,166);}finally{d.step74=old;d.index=2;}
          return veil('#04103099');
        }
        if(j>2)return show('cenere744',[['einar',267,905,451,1],['sigurd',523,872,430,1],
          ['aila',1062,863,416,-1],['svan',1296,927,456,-1]],function(){
            box(0,0,1500,1000,0,j>=4?'#050f21bd':'#0514266e');if(j<4)lamp9(776,664,112);
          });
        break;
      case 'c10':if(!j)return whole('cappucci_f745',0,128,666);break;
      case 'c10s3':
        if(j<6)return show('presidio744',[['lucius',555,847,471,1,true],['einar',879,903,468,-1,true],['aila',1260,918,442,-1]],
          function(){strip(742,646,120,-.07);});
        break;
      case 'c11':if(j===1)return close('accesso_f745',318,18,582);break;
      case 'c13x0':return close('cere744',520,304,380);
      case 'c13s0':if(!j)return close('cere744',262,308,400);break;
      case 'c13s2':
        if(j===4)return show('pozzo744',[['sigurd',289,862,449,1],['einar',593,919,461,-1],['mara',1040,898,486,1,true]],
          function(){icon('panno',1288,713,98);});
        if(j===5)return show('pozzo744',[['sigurd',289,862,449,1],['einar',593,919,461,-1],['mara',1002,898,486,-1]],
          function(){icon('panno',1288,713,98);});
        break;
      case 'c17s3':if(j>=1&&j<6)return market17(j>=2);break;
    }
    return story();
  };
})();
