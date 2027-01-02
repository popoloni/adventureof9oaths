// Book V. The logical rooms in saves identify episodes. A view within one
// episode derives only from completed actions, including in slot thumbnails.
var corone744=(function(){
  var pair=casePhrase;
  function view(c,o){
    switch(c){
      case 0:return o.c00s4?'seggio':o.c00s3?'thing':'scrigno';
      case 1:return 'approdo';
      case 2:return 'scorte';
      case 3:return 'tutele';
      case 4:return o.c04s4?'muro':o.c04s3?'confine':o.c04s1?'fonte':o.c04s0?'tracce':'confine';
      case 5:return o.c05s2?'cortile':'canto';
      case 6:return 'aringhe';
      case 7:return 'tribunale';
      case 8:return 'seggio';
      case 9:return 'stoffe';
      case 10:return o.c10s1?'colloquio':'costa';
      case 11:return 'alberoGenealogico';
      case 12:return o.c12s4?'cortile':o.c12s2?'seggio':'slitta';
      case 13:return 'leif';
      case 14:return o.c14s3?'zuppa':'privato';
      case 15:return 'cortile';
      case 16:return o.c16s3?'copia':'seggio';
      case 17:return 'seggio';
      case 18:return o.c18s4?'albero':o.c18s1?'cantiere':'imbarco';
      case 19:return o.c19s1?'poppa':o.c19s0?'prua':'albero';
    }
  }
  function here(){return view(page().ch,S.flags);}
  function asset(v){return v==='cortile'||v.indexOf('luogo6')===0?v:v+'744';}
  // Cells on the transparent sheet. Keep individual aspect ratios in the
  // world, inventory, drag previews, thrown-down items and investigations.
  var cells={
    carbone:[14,40,282,252],borsello:[321,21,290,276],fogli:[640,30,308,257],ceralacca:[967,42,286,235],
    registro:[13,316,287,297],piuma:[349,313,273,303],chiodo:[717,325,174,289],ciottolo:[956,357,305,231],
    tavola:[8,661,299,222],tacca:[349,629,241,269],rotolo:[633,634,309,265],segnali:[950,635,311,269],
    nave:[6,938,307,258],barca:[354,909,263,317],arpa:[658,913,273,312],moneta:[960,927,299,292]
  };
  Object.keys(cells).forEach(function(k){props[k+'V']=['utensili744'].concat(cells[k]);});
  props.legno=props.taccaV;
  function sprite(k,x,y,w){icon(k+'V',x,y,w);}
  // The six numbered counters on Runa's board use the pebbles she picks
  // up. Keep the existing drag controls, number labels, and saved bins.
  var councilBoard=puzzleBoards.council.draw;
  puzzleBoards.council.draw=function(){
    var first=commands.length,answer=councilBoard(),stone=cells.ciottolo;
    for(var i=first;i<commands.length;i++){
      var c=commands[i];
      if(c[0]==='oval'&&c[5]==='#758485')
        commands[i]=['img','utensili744',c[1]-41,c[2]-31,82,62].concat(stone);
    }
    return answer;
  };
  var icons={c01s2:'carbone',c03s0:'registro',c05s3:'carbone',c07s1:'rotolo',c08s4:'ceralacca',
    c11s0:'fogli',c12s3:'rotolo',c13s0:'tavola',c14s0:'fogli',c15s2:'piuma',c15s3:'fogli',
    c16s1:'rotolo',c17s0:'ceralacca',c17s1:'fogli',c18s2:'rotolo',c19s3:'segnali'};
  Object.keys(icons).forEach(function(k){storyIcons['item'+k]=icons[k]+'V';});
  var originalIcon=icon;
  icon=function(k,x,y,w){
    var nails=k==='itemc06s1',stones=k==='itemc08s0';
    if(nails||stones){
      var cols=nails?5:3,r=w/cols;
      for(var i=0;i<cols*2;i++)sprite(nails?'chiodo':'ciottolo',x+(i%cols-(cols-1)/2)*r,
        y+(i<cols?-1:1)*r*(nails?.81:.38),r*(nails?1.65:.97));
      return;
    }
    return originalIcon(k,x,y,w);
  };
  // Each anchor is the object itself, followed by its touch box and the
  // place on the walkable strip from which the protagonist examines it.
  var points={
    c00s0:[929,451,243,156,743],c00s5:[794,566,287,136,626],c00x0:[207,429,291,453,385],
    c01s1:[84,399,147,479,312],c01s2:[1287,448,148,128,1002],c01s3:[1134,438,283,154,954],c01s4:[971,291,190,224,824],
    c02s0:[684,461,177,100,474],c02s1:[695,463,193,110,473],c02s2:[813,298,220,126,611],c02s4:[1328,420,214,537,1121],c02x0:[914,457,191,110,767],
    c03s0:[682,473,180,144,331],c03s1:[571,539,145,112,441],c03s2:[1175,520,418,137,936],c03x0:[410,519,144,115,300],
    c04s0:[730,662,314,141,568],c04s1:[894,634,373,174,718],c04s4:[1347,441,170,152,1120],c04s5:[362,466,396,239,551],
    c05s0:[134,550,238,445,293],c05s1:[148,543,238,436,288],c05s2:[1159,389,539,177,916],
    c05s3:[1144,578,158,124,929],c05s4:[1154,570,235,139,934],
    c06s0:[463,612,224,161,659],c06s1:[892,454,179,128,576],c06s2:[770,491,321,121,631],
    c06s3:[671,458,256,146,546],c06s4:[971,428,182,135,777],c06x0:[1377,478,211,228,1170],
    c07s0:[577,508,525,144,833],c07s1:[457,512,174,145,635],c07s3:[1392,473,182,243,1191],
    c08s0:[617,545,143,119,397],c08s1:[767,524,318,117,549],c08s4:[1049,557,161,114,835],
    c08s5:[654,543,155,135,476],c08x1:[479,551,109,108,319],
    c09s0:[1320,453,284,429,1120],c09s1:[932,329,197,222,722],c09s5:[1329,493,263,440,1082],c09x0:[277,356,473,220,455],
    c10s3:[1168,447,273,467,941],c10x0:[666,251,123,253,476],
    c11s0:[258,474,263,155,434],c11s1:[795,265,448,344,605],c11s3:[582,505,273,114,784],c11x0:[1405,372,136,135,1105],
    c12s1:[1247,659,444,264,935],c12s3:[601,553,185,121,420],c12s4:[889,548,247,126,682],
    c12s5:[1125,592,250,438,855],c12x0:[220,742,357,211,442],
    c13s0:[398,548,166,130,597],c13s2:[889,389,357,299,594],c13s4:[226,358,403,295,461],c13x0:[1359,511,193,231,1137],
    c14s0:[987,623,261,139,798],c14s3:[339,401,244,197,510],c14s4:[1066,668,341,127,902],c14x0:[142,294,141,166,371],
    c15s0:[1128,565,217,134,932],c15s1:[1170,564,175,135,906],c15s2:[1302,566,181,137,1052],
    c15s4:[736,626,202,190,557],c15s5:[182,538,241,262,347],
    c16s0:[747,375,204,256,577],c16s1:[802,568,206,116,598],c16s4:[1083,551,281,139,848],c16x1:[189,437,165,123,344],
    c17s0:[558,554,168,133,393],c17s1:[991,558,184,134,813],c17s4:[759,554,309,121,562],
    c18s2:[945,524,172,137,732],c18s3:[1042,492,236,174,776],c18s5:[895,445,945,153,657],c18x0:[308,563,258,181,525],
    c19s0:[1340,623,222,169,1109],c19s1:[884,454,972,167,624],c19s3:[982,566,205,158,830],c19x0:[495,563,212,90,544]
  };
  function point(k){
    if(k==='c19x0'&&f('c19s1'))return [1159,348,248,91,998];
    if(k==='c18x0'&&f('c18s1'))return [1198,412,120,133,927];
    return points[k];
  }
  function offered(k){
    if(k==='c00x0')return !f('c00s3');
    if(k==='c10x0')return f('c10s1');
    if(k==='c12x0')return !f('c12s2');
    if(k==='c18x0')return !f('c18s4');
    return true;
  }
  // An older overlap prompt stores its two coordinates, not the action ID.
  // Rebuild it on the frozen 7.4 layout only if the live one cannot match.
  var legacyLayout=false,previousRestore=restoreChoice,desk74=scenes.c02.setup;
  restoreChoice=function(c){
    previousRestore(c);
    if(!U.choices&&c&&c.source&&c.source.kind==="objects"){
      legacyLayout=true;try{previousRestore(c);}finally{legacyLayout=false;}
    }
  };
  var prevPoint=objectPoint,prevPlace=placeObject;
  objectPoint=function(a){var p=point(a.flag);return p&&!legacyLayout?p.slice(0,2):prevPoint(a);};
  placeObject=function(a,live){
    var p=point(a.flag);
    if(!p||legacyLayout)return prevPlace(a,live);
    var active=live||a.kind==='*'&&offered(a.flag),r=S.resume&&(S.resume.walk||S.resume.reach);
    if(!active&&(!r||r.id!==a.id))return;
    h(a.id,a.label,p[0],p[1],p[2],p[3],interactable(a.label,a,active),live?a.need:'');
    var q=building[building.length-1];q.entry=a;
    q.stance72=[p[4],900];
  };
  // The old two-point crop was tied to a sloping desk in the wrong room.
  scenes.c02.setup=function(){if(legacyLayout)desk74();else populate();};
  // Entry marks, then witnesses in episode order. The House's great hall,
  // council and yard keep their identity on every return.
  var positions={
    scrigno:[618,410,1117,1355],thing:[435,691,937,1232],approdo:[663,318,896],
    scorte:[408,1102],tutele:[320,126,906,1392],confine:[939,535,1191,217],
    tracce:[474,194,1052,1328],fonte:[392,197,1084,1352],muro:[697,927,1133,1348],
    canto:[526,763,1001,1337],aringhe:[211,1150],tribunale:[899,184,1109,1297],
    stoffe:[677,1029],costa:[456,926],colloquio:[505,275,955],
    alberoGenealogico:[925,416,1116,1302],slitta:[665,436,906],leif:[625,1114,132],
    privato:[564,141],zuppa:[562,195],copia:[542],
    imbarco:[562,768,1015,1270],cantiere:[620,194,410,1314],albero:[314,702],prua:[293,571],poppa:[382,760]
  };
  function row(v,c){
    if(v==='seggio')return ({
      0:[512,1013,233,1285],8:[864,240,1191,1383],12:[418,1167,1332],
      16:[572,1053,365,1295],17:[414,136,1199,1392]
    })[c];
    if(v==='cortile')return ({5:[853,207,436,643],12:[674,359,165],15:[703,396,889,f('c15s4')?1292:184]})[c];
    return positions[v];
  }
  var prevEpisode=episode;
  episode=function(){
    var c=prevEpisode();
    if(legacyLayout)return c;
    if(c.id==='c10'&&!f('c10s1'))return Object.assign({},c,{npc:['astrid']});
    if(c.id==='c18'&&f('c18s4'))return Object.assign({},c,{npc:[]});
    return c;
  };
  var mesh=navigationMesh,stand=settleFeet,record=mark,scale=actorHeight,direct=directPlaces;
  navigationMesh=function(){
    if(legacyLayout||!S||!page()||!here())return mesh();
    var v=here(),bed=v==='privato'||v==='zuppa';
    return {areas:[navRect(v==='albero'?268:108,bed?885:v==='poppa'?835:824,
      bed?730:v==='prua'?814:v==='albero'?1120:v==='poppa'?1213:1394,940)],blocked:[],masks:[]};
  };
  actorHeight=function(id,y,room){
    if(room==='prua744'||room==='albero744')return scale(id,y,room)*.81;
    if(legacyLayout||room||!S||!page()||!here()||S.room!==episode().room)return scale(id,y,room);
    var v=here(),h=id==='halli'?303:id==='sigurd'?439:420;
    var m={albero:.85,prua:.85,canto:1.1,cortile:.87,slitta:.86,leif:.84,approdo:.9,imbarco:.89,privato:1.1,zuppa:1.1,tribunale:.94,scorte:.99,confine:.91,fonte:.89,muro:.9,tracce:.9,thing:.89,cantiere:.91};
    return h*(m[v]||1)*(1+(y-840)*.00113);
  };
  function start(){
    S.x=row(here(),page().ch)[0];S.y=914;S.facing=S.x>779?-1:1;
  }
  settleFeet=function(spawn){if(spawn&&here())start();stand(false);};
  mark=function(flag,note){
    var was=here();record(flag,note);
    if(was!==here()){start();settleFeet(false);}
  };
  directPlaces=function(group){
    direct(group);
    if(legacyLayout||!here())return;
    var c=episode(),pos=row(here(),page().ch),area=navigationMesh().areas[0],actors=group.filter(function(q){return q.actor;});
    actors.forEach(function(q,i){
      q.mx=pos[c.npc.indexOf(q.actor)+1];
      q.foot=here()==='privato'||here()==='zuppa'||here()==='albero'?903:856+i%2*34;
      q.py=915;q.px=q.mx+(q.mx>750?-184:184);
      blockActor(q);
    });
    // Aim for the side of a desk, not its middle. Choose the closest
    // unoccupied stance even if the previous saved position has changed.
    group.forEach(function(q){
      if(!q.actor&&!q.stance72)return;
      var pref=q.actor?q.px:q.stance72[0],x=pref,best=Infinity;
      var action=q.entry||q.dialogue,next=c.steps[c.steps.indexOf(action)+1],target=next&&point(next.flag);
      for(var p=area.x+4;p<area.x+area.w-2;p+=10){
        if(S.room==='archivio'&&Math.abs(p-738)<146)continue;
        var cost=Math.abs(pref-p)*.33+Math.abs(Math.abs(q.mx-p)-192)*.52;
        actors.forEach(function(a){cost+=Math.max(0,170-Math.abs(a.mx-p))*4;});
        if(action&&target&&target[1]>360)cost+=Math.max(0,142-Math.abs(target[0]-p))*3;
        if(q.my>418)cost+=Math.max(0,115-Math.abs(q.mx-p))*2;
        if(cost<best){best=cost;x=p;}
      }
      q.stance72=[x,913];
    });
  };

  function prop(k,x,y,w){
    var rect={
      banco:[67,86,706,373],leggio:[990,11,281,449],
      aslak:[202,466,420,554],uomo:[961,465,374,552]
    }[k],height=w*rect[3]/rect[2];
    draw('img','arredi744',x-w/2,y-height,w,height,rect[0],rect[1],rect[2],rect[3]);
  }
  // Ship silhouettes are individual samples of two painted hulls. Leave
  // a clear strip of water between the last mast and the gunwale.
  function fleet(n,stern){
    var aft=[167,305,668,806,944,1078,1213,1357];
    for(var i=0;i<n;i++){
      var x=stern?aft[i]:475+879*i/(n-1),size=stern?(i%2?76:95):114-i%3*13;
      sprite(i%3?'nave':'barca',x,(stern?273:429)+i%3*13,size);
    }
  }
  function paint(v,o,c){
    switch(v){
      case 'scrigno':prop('aslak',785,791,268);break;
      case 'scorte':
        for(var i=0;i<8;i++)sprite('tacca',855+(i%4)*37,437+(i>3?37:0),42);
        if(o.c02s0){icon('carta',699,460,100);if(o.c02s1)icon('itemc02s0',699,461,106);}
        break;
      case 'tutele':
        icon('lettera',410,519,97);sprite('rotolo',571,539,110);break;
      case 'confine':if(o.c04s3)sprite('rotolo',1347,441,128);break;
      case 'cortile':
        if(c===5||c===15&&!o.c15s3){
          prop('banco',1150,804,547);
          if(c===5)sprite('tavola',1154,570,145);
          else if(!o.c15s1)icon('carta',1128,565,125);
        }else if(c===12)prop('uomo',1125,817,305);
        else if(c===15&&!o.c15s4)prop('leggio',736,844,182);
        break;
      case 'aringhe':
        if(o.c06s1&&!o.c06s2)sprite('tavola',768,500,130);
        if(o.c06s2){
          for(var j=0;j<10;j++)sprite('chiodo',j<6?557+j*33:795+(j-6)*34,477,51);
          if(o.c06s3)sprite('registro',973,430,121);
        }
        break;
      case 'tribunale':
        if(!o.c07s0)for(var k=0;k<7;k++)sprite('tavola',k<4?381+k*52:641+(k-4)*54,515,48);
        break;
      case 'seggio':
        if(c===0)sprite('fogli',794,565,107);
        if(c===8){
          icon('lettera',477,558,87);
          if(o.c08s0)icon('mappa',763,554,142);
          if(o.c08s1)for(var n=0;n<6;n++)sprite('ciottolo',n<3?640+n*40:777+(n-3)*45,537,43);
          if(o.c08s4)sprite('borsello',640,564,112);
        }
        if(c===12)icon('carta',889,548,103);
        if(c===17&&o.c17s3)icon('mappa',759,554,157);
        break;
      case 'cantiere':if(o.c18s2)sprite('ceralacca',1086,513,131);break;
      case 'albero':
        if(c===19&&!o.c19s0)sprite('borsello',1340,623,147);
        fleet(5,false);break;
      case 'prua':fleet(5,false);break;
      case 'poppa':fleet(8,true);break;
    }
  }
  var originalRoom=drawRoom,originalScenery=scenery;
  drawRoom=function(id,ch,flags){
    var live=ch===undefined,c=live?page().ch:ch,o=live?S.flags:(flags||{}),v=view(c,o);
    if(!v||!storyData[c]||storyData[c].room!==id)return originalRoom(id,ch,flags);
    scenePic(asset(v));paint(v,o,c);
  };
  // A chapter can now move indoors and out. Place glints, reflections
  // and rain in the current painting, independent of the legacy room name.
  var oldWeather=atmosphere;
  atmosphere=function(front){
    var v=here(),t=(S.still6?3200:U.perform||0)*.001;
    if(!v)return oldWeather(front);
    function glow(x,y,r){
      oval(x,y,r*(.99+.08*Math.sin(5.2*t+x)),r*(1.16+.1*Math.cos(8*t+y)),'#ffa34112');
      oval(x,y,r*.54,r*(.69+.07*Math.sin(12*t+y)),'#ffb75a1b');
    }
    function dust(x,y,w,h){
      for(var i=1;i<=7;i++){
        var a=t*(.064+i*.007)+i*13.53;
        oval(x+w*(.5+.47*Math.sin(a)),y+h*(a%1),1.9,1.7,'#ffeabd55');
      }
    }
    function ripple(x,y,w,h){
      for(var i=0;i<6;i++){
        var a=t+i*2.7,l=x+(w-41)*((.053*t+i*.42)%1),m=y+h*((.27*i)%1)+1.9*Math.cos(a);
        line([l,m,l+11,m-1.6,l+27+9*Math.sin(a),m],'#ffe8c656',1.8);
      }
    }
    if(front){
      if(v==='slitta')for(var i=0;i<22;i++){
        var x=50+(i*557+t*180)%1450,y=(i*173+t*893)%1000;
        line([x,y,x-9,y+29],'#cfddf347',1.75);
      }
      if(v==='colloquio')dust(525,168,287,493);
      if(v==='tutele')dust(102,191,201,293);
      return;
    }
    switch(v){
      case 'scrigno':glow(304,405,102);glow(648,378,68);break;
      case 'thing':ripple(805,317,195,36);break;
      case 'seggio':glow(449,281,93);glow(1008,286,95);break;
      case 'approdo':ripple(204,469,119,63);break;
      case 'scorte':dust(244,178,205,344);break;
      case 'tutele':glow(398,414,60);break;
      case 'confine':ripple(474,263,245,88);break;
      case 'tracce':ripple(885,581,129,28);break;
      case 'fonte':ripple(642,604,181,49);break;
      case 'muro':ripple(209,235,267,30);break;
      case 'canto':glow(650,417,158);break;
      case 'cortile':glow(739,509,91);break;
      case 'aringhe':glow(878,356,126);break;
      case 'tribunale':glow(297,360,61);glow(823,362,59);break;
      case 'stoffe':
        oval(926,322,71+6*Math.cos(2*t),75,'#e1f3ff12');
        if(!f('c09s2'))dust(1199,332,119,264);
        break;
      case 'costa':ripple(1117,428,261,123);break;
      case 'colloquio':glow(278,237,124);break;
      case 'alberoGenealogico':glow(533,312,77);dust(883,246,281,209);break;
      case 'slitta':ripple(539,768,334,57);break;
      case 'leif':glow(993,344,60);break;
      case 'privato':case 'zuppa':glow(974,253,104);break;
      case 'copia':glow(274,506,167);break;
      case 'imbarco':glow(63,468,68);break;
      case 'cantiere':glow(1062,368,51);glow(1282,133,67);break;
      case 'albero':ripple(321,532,809,48);break;
      case 'poppa':ripple(710,332,482,14);break;
    }
  };
  atmosphere.cueFor=oldWeather.cueFor;
  scenery=function(){
    if(!here())return originalScenery();
    drawRoom(S.room);atmosphere(false);
    var group=places(),s=currentStep(),q=group.find(function(p){return p.entry===s;});
    group.forEach(function(p){
      var a=p.entry;if(!a||!a.take||!available(a))return;
      icon(a.take,p.mx,p.my,a.flag==='c02s0'?129:a.flag==='c06s1'?124:113);
    });
    if(U.walk)oval(U.walk.x,U.walk.y,21,10,null,'#ffecbbb3',3);
    var list=group.filter(function(p){return p.actor;});list.push({foot:S.y});
    orientCast(list);maskFurniture(list);atmosphere(true);
    if(!q||S.assist==='classic'||U.talk||U.panel||U.choices)return;
    var t=S.still6?520:(U.perform||0)%3900;
    if(t<1120)star(q.mx,q.my,14*Math.sin(Math.PI*t/1120),'#fff2bb');
  };
  // The narration and the new blocking share exact directions in both
  // languages. A bare tap on an inventory target repeats that instruction.
  var hints={
    c00s0:['Tocca il cofano dorato sul tavolo rosso.','Touch the gold-bound chest on the red-draped table.'],
    c00s5:['Sul tavolo sotto il seggio sono pronte le carte della sera.','The evening papers are on the table below the high seat.'],
    c01s1:['A sinistra del molo la trave annerita porta ancora i segni del fuoco.','The black beam at the left of the quay still bears the marks of the fire.'],
    c01s2:['Cerca il carbone sul banco del registro, a destra.','Look for the charcoal beside the open register on the right.'],
    c01s3:['Prendi il carbone dalla borsa e tocca il registro aperto sul banco del porto.','Select the charcoal in the bag and touch the open register on the harbour desk.'],
    c01s4:['Sali la scalinata in fondo al molo per raggiungere il consiglio.','Take the steps at the end of the pier to reach the council.'],
    c02s0:['Scegli il gruppo più numeroso sul banco. Gli otto pezzi a destra sono capovolti.','Take the larger stack on the workbench. The eight on the right are face down.'],
    c02s1:['Seleziona i diciassette pezzi nella borsa e posali sul foglio al centro del banco.','Select the seventeen counters in the bag and lay them on the sheet on the bench.'],
    c02s2:['Leggi il calendario appeso sopra i contatori.','Read the schedule pinned above the tallies.'],
    c02s4:['Dalla porta aperta a destra parte la strada per Halla.','Take the road to Halla’s cottage through the open door on the right.'],
    c03s0:['Apri il registro al centro del tavolo.','Open the register in the middle of the desk.'],
    c03s1:['Seleziona il registro e confrontalo con il rotolo vicino alla candela.','Select the register and compare it with the scroll by the candle.'],
    c03s2:['Raccogli la carta delle rotte sul lato destro del tavolo.','Take the route chart on the right of the desk.'],
    c04s0:['Guarda ai piedi della grande pietra. Misura il terreno scuro che le sta accanto.','Inspect the dark patch of soil beside the foot of the standing stone.'],
    c04s1:['Segui il rigagnolo dove attraversa il sentiero fangoso.','Follow the stream across the muddy track.'],
    c04s4:['Sul palo a destra è legato il patto. Rileggilo prima di decidere la sanzione.','The agreement hangs from the post on the right. Read it before setting the penalty.'],
    c04s5:['Tocca la breccia e decidi come pagare il danno senza punire gli innocenti.','Touch the breach to decide how to pay for the damage without punishing the innocent.'],
    c05s0:['L’arpa è a sinistra del focolare. Tocca le corde.','The harp is to the left of the hearth. Touch the strings.'],
    c05s1:['Suona di nuovo l’arpa per la seconda strofa.','Play the harp again for the second verse.'],
    c05s2:['Tocca i convitati seduti a destra del focolare.','Listen to the guests at the table to the right of the hearth.'],
    c05s3:['Prendi il carbone sulla tavoletta del cortile. Confronta il verso della sala con quello che cantano qui.','Take the charcoal from the tablet in the yard. Compare the hall’s verse with what they sing here.'],
    c05s4:['Scegli il carbone e annota sulla tavoletta la parte perduta.','Select the charcoal and mark the lost words on the tablet.'],
    c06s0:['Sposta la panca vicina alla porta del magazzino.','Move the bench by the warehouse door.'],
    c06s1:['Prendi i chiodi sul tavolo davanti al fuoco.','Pick up the nails from the table in front of the fire.'],
    c06s2:['Dalla borsa porta i dieci chiodi sulla tavola centrale per dividere i due gruppi.','Take the ten nails from the bag to the central table to separate the two groups.'],
    c06s3:['Tocca il gruppo di sei chiodi per proporre lo scambio.','Touch the group of six nails to propose the exchange.'],
    c06s4:['Il registro dei viaggi è aperto in fondo al tavolo.','The travel register is open at the back of the table.'],
    c07s0:['Sul banco ci sono sette tavolette. Confronta le deposizioni dei due gruppi.','Compare the two groups of statements on the seven tablets on the bench.'],
    c07s1:['Prendi il conto arrotolato sul banco dei testimoni.','Take the rolled bill from the witnesses’ bench.'],
    c07s3:['Le due travi sono fuori dalla porta della chiesa. Esamina l’offerta.','Two beams lie outside the church door. Consider the offer.'],
    c08s0:['I sei sassolini sono sul tavolo davanti a Sigurd.','The six pebbles are on the table in front of Sigurd.'],
    c08s1:['Seleziona i sei sassolini e disponili sulla carta al centro del tavolo.','Select the six pebbles and lay them on the chart in the middle of the table.'],
    c08s4:['Prendi il debito sigillato sul lato destro del tavolo.','Take the sealed note of debt on the right of the table.'],
    c08s5:['Seleziona il debito e confrontalo con la borsa del fondo sul tavolo.','Select the debt and compare it with the crew purse on the table.'],
    c09s0:['Fra il banco e il cancello a destra si apre un vicolo.','The alley runs between the stall and the gate on the right.'],
    c09s1:['Tocca il vetro rotondo sul banco e spostati di lato per vedere oltre la porta.','Touch the round glass on the counter and step sideways to see past the door.'],
    c09s5:['Varca il cancello a destra per rientrare alla Casa con Astrid.','Go through the gate on the right to return to the House with Astrid.'],
    c10s3:['Lascia la stanza dalla porta a destra per raggiungere Aila sul molo.','Use the door on the right to meet Aila on the jetty.'],
    c11s0:['Esamina le carte sul lato sinistro del banco, davanti ai fascicoli legati.','Inspect the papers on the left of the desk, in front of the tied bundles.'],
    c11s1:['Seleziona il quarto fascicolo. Confrontalo con l’albero genealogico sulla parete.','Select the fourth file and compare it with the family tree on the wall.'],
    c11s3:['Confronta le date sui rotoli accanto alla lente.','Compare the dates on the scrolls by the lens.'],
    c12s1:['Lascia passare la slitta carica di pietre sulla destra.','Give way to the stone sledge on the right.'],
    c12s3:['Sul tavolo del consiglio, apri il rotolo a sinistra.','Open the scroll on the left of the council table.'],
    c12s4:['Porta la proposta dalla borsa al foglio da leggere in pubblico.','Apply the proposal from the bag to the notice for the public reading.'],
    c12s5:['Tocca l’uomo del porto con il mantello bruno, a destra nel cortile.','Touch the harbour man in the brown cloak on the right of the yard.'],
    c13s0:['La tavoletta è sul cavalletto sotto lo scafo di Leif.','The tablet rests on the trestle under Leif’s hull.'],
    c13s2:['Osserva la coda davanti alla casa, oltre lo scafo.','Look at the queue outside the house beyond the hull.'],
    c13s4:['Tocca lo scafo in costruzione sulla sinistra per parlare a Leif lontano dalla coda.','Touch the unfinished hull on the left to speak to Leif away from the queue.'],
    c14s0:['Raccogli le lettere sul tavolo della stanza privata.','Collect the letters on the table in the private room.'],
    c14s3:['C’è qualcuno alla porta. Controlla il chiavistello.','Someone is at the door. Check the latch.'],
    c14s4:['Sul tavolo, osserva il cucchiaio tra le due ciotole.','Look at the spoon between the two bowls on the table.'],
    c15s0:['Sul banco nel cortile trovi il conto di Arne.','Read Arne’s account on the table in the yard.'],
    c15s1:['Raccogli il resoconto sul banco, a destra nel cortile.','Pick up the report from the table on the right of the yard.'],
    c15s2:['Raccogli la penna sul bordo destro del banco. Valuta ogni affermazione.','Take the quill on the right edge of the table. Weigh each claim.'],
    c15s3:['Apri la borsa. Seleziona il resoconto e poi la penna per preparare le copie.','Open the bag. Select the report and then the quill to prepare the copies.'],
    c15s4:['Seleziona le dodici copie e portale al leggio al centro del cortile.','Select the twelve copies and take them to the lectern in the centre of the yard.'],
    c15s5:['Passa sotto l’arco a sinistra. Dalla strada raggiungi la porta di Ingrid.','Go through the arch on the left. Follow the road to Ingrid’s door.'],
    c16s0:['Guarda il posto rimasto vuoto sotto il grande arazzo rosso.','Look at the empty seat below the red tapestry.'],
    c16s1:['Prendi la bozza sul tavolo davanti al posto vuoto.','Take the draft on the table in front of the empty seat.'],
    c16s4:['Nel Caithness esamina la copia sotto il sasso, sul tavolo accanto alla finestra.','In Caithness inspect the copy under the stone on the table by the window.'],
    c17s0:['Raccogli la lettera sigillata a sinistra sul tavolo.','Take the sealed letter on the left of the table.'],
    c17s1:['Raccogli la lettera senza sigillo sul lato destro del tavolo.','Pick up the unsealed letter on the right of the table.'],
    c17s2:['Apri la borsa e accosta le due lettere per confrontare le richieste.','Open the bag and combine the two letters to compare the requests.'],
    c17s4:['Ritorna sulla carta al centro del tavolo e segui le nuove alleanze.','Return to the chart in the middle of the table and trace the new alliances.'],
    c18s2:['Sul banco davanti al cantiere cerca il rotolo affidato al ragazzo.','Look for the boy’s scroll on the desk by the shipyard.'],
    c18s3:['Seleziona la copia e confrontala con l’accordo sul piano inclinato.','Select the copy and compare it with the agreement on the sloping desk.'],
    c18s5:['Dal ponte guarda gli scafi al largo del promontorio, sopra la murata.','From the deck count the hulls off the headland above the gunwale.'],
    c19s0:['Apri la sacca sulla cassa a destra del ponte.','Open the bag on the chest to the right of the deck.'],
    c19s1:['Tocca le vele oltre la murata per controllare quante ne spuntano da nord.','Touch the sails above the gunwale to see how many appear to the north.'],
    c19s3:['Prendi le bandiere sulla panca di poppa.','Take the flags from the stern bench.']
  };
  var ties={
    c00s3:['Aslak riprese il cofano. Fuori, nell’anello di pietre del Thing, Runa aspettava Sigurd con il testo.','Aslak took back the chest. Outside in the stone circle of the Thing, Runa waited for Sigurd with the text.'],
    c00s4:['Quella sera il tavolo del consiglio era già coperto di pratiche.','That evening the council table was already covered in papers.'],
    c04s0:['Dal solco lasciato dalla pietra partiva un filo d’acqua. Sigurd indicò ai compagni il sentiero del canale.','A trickle ran from the furrow left by the stone. Sigurd pointed out the channel path to his companions.'],
    c04s3:['Misero per iscritto il patto. Adesso dovevano legarlo al palo del confine.','They wrote down the agreement. Now they had to tie it to the boundary post.'],
    c05s2:['Il ritornello passò la porta prima di Yrsa. La tavoletta era fuori, in cortile. Doveva fermare quelle parole.','The refrain reached the yard before Yrsa. The tablet was outside, in the yard. She had to catch those words.'],
    c10s1:['Lasciarono la scogliera. Nella Casa, Runa li aspettava nella vecchia stanza degli interrogatori.','They left the cliff. Back at the House Runa was waiting in the old interrogation room.'],
    c10s2:['Al tramonto Aila era già sul molo. Einar doveva trovare il coraggio di raggiungerla.','At sunset Aila was already on the jetty. Einar had to find the courage to join her.'],
    c12s2:['Einar rimise in linea il palo e lasciò il cantiere. Al consiglio lo aspettavano con la proposta ancora da scrivere.','Einar straightened the stake and left the building site. The council was waiting and he still had a proposal to write.'],
    c12s4:['Dal cortile della Casa, finita la lettura, un uomo chiese la parola.','The reading in the House courtyard had just ended. A man stepped forward.'],
    c13s3:['Leif imboccò il sentiero di casa. Tornati allo scafo, potevano parlare senza essere sentiti.','Leif took the path home. Back by the hull they could speak without being overheard.'],
    c14s3:['Lifolf posò il vassoio e accostò la porta.','Lifolf put down the tray and pulled the door to.'],
    c18s1:['Runa chiamò Sigurd al banco del cantiere. Sul leggio, accanto all’accordo, c’era un’altra copia.','Runa called Sigurd to the shipyard desk. There was another copy beside the agreement.'],
    c18s4:['All’alba Sigurd doveva controllare la formazione dalla prima nave.','At dawn Sigurd had to check the formation from the first ship.']
  };
  storyData.forEach(function(c,index){
    c.steps.forEach(function(a,i){
      var k=a.flag,h=hints[k],b=ties[k];
      if(h)a.hint=scenes[c.id].tasks[i][2]=pair(h[0],h[1]);
      if(b)a.after+='|n>'+pair(b[0],b[1]);
    });
  });
  storyData[5].steps[3].after='n>'+pair(
    'Nel cortile due voci si alternavano. «Leif conosce il volto.» «E Sigurd il prezzo.» Yrsa prese il carbone.',
    'Two voices traded lines in the yard. “Leif knows the face.” “And Sigurd the cost.” Yrsa picked up the charcoal.');
  var oldPrompt=actionPrompt;
  actionPrompt=function(a){return a&&a.need&&hints[a.flag]?a.hint:oldPrompt(a);};
  // Directed beats stay on the speech cursor, also after a mid-speech
  // save, a language switch, or a return to a chapter from the title.
  function frame(v,people,n,configure){
    draw('save');draw('clip',0,0,1500,750,0);var top={cerimonia:8,vicolo:38,lifolf:7,manovali:31,domanda:57,arne:61,inviate:21,cipolle:28,testimoni:55};
    draw('move',0,-(top[v]||110));scenePic(asset(v));
    if(n)fleet(n,v==='poppa');
    if(configure)configure();
    (people||[]).forEach(function(person){
      var id=person[0],x=person[1],speaker=U.talk.lines[U.talk.index][0];
      actBody(id,x,person[3]||837,person[4]||436,person[2]||1,0,false,id===speaker,actorSeed(id),false);
    });
    draw('restore');box(0,750,1500,250,0,'#071926');box(0,750,1500,3,0,gold);return true;
  }
  var beforeStory=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;
    if(!d)return beforeStory();
    var i=d.index,k=d.step74||d.storyKey6||'',line=d.lines[i];
    if(!k&&episode().intro===d.lines.map(function(a){return a.join('>');}).join('|'))k=S.id;
    if(ties[k]&&line[1]===ties[k][0])return k==='c10s2'?frame('sera',[['aila',939,-1,824,389]]):false;
    switch(k){
      case 'c00s0':return frame('corone');
      case 'c00s3':return frame('scrigno',[['sigurd',396],['runa',1210,-1]],0,function(){prop('aslak',676,819,300);});
      case 'c00s4':return frame('cerimonia');
      case 'c01s3':if(!i)return frame('slitta');break;
      case 'c01s4':return i===0?frame('tutele',[['aila',515],['einar',679,-1]]):
        frame('seggio',[['einar',522],['sigurd',986,-1]]);
      case 'c02s4':return frame('halla',[['aila',1019,-1,830,392],['einar',1322,-1,844,396]]);
      case 'c04s0':return frame('confine',[['aila',626,-1,790,340],['sigurd',907,-1,824,369]]);
      case 'c04s3':return frame('fonte',[['aila',330],['sigurd',1195,-1]]);
      case 'c05s2':return frame('canto',[['yrsa',399],['leif',996,-1,809,396]]);
      case 'c05s4':if(i>0)return frame('approdo',[['fionn',591,1,838,404]]);break;
      case 'c07s0':return frame('testimoni');
      case 'c07s2':if(i>0)return frame('tribunale',[['sigurd',985,-1],['arnald',464],['aila',236]]);break;
      case 'c09s0':return frame('vicoloMercato');
      case 'c09s1':draw('img','scena6_0',0,0,1500,750);box(0,750,1500,250,0,'#071926');return true;
      case 'c09s5':return frame('corridoio',[['sigurd',575],['einar',923,-1]]);
      case 'c10s1':return frame('costa',[['einar',583],['astrid',938,-1]]);
      case 'c10x0':return frame('cipolle');
      case 'c11':if(!i)return frame('fascicoli');break;
      case 'c11s2':return frame('fascicoli');
      case 'c12s1':return frame('manovali');
      case 'c12s2':return i===3?frame('manovali'):frame('slitta',[['einar',694],['arnald',969,-1]]);
      case 'c12s4':return frame('seggio',[['sigurd',291],['runa',604],['yrsa',1032,-1],['einar',1280,-1]]);
      case 'c12s5':return i===0?frame('domanda'):frame('cortile',[['runa',526],['einar',218]],0,function(){prop('uomo',1062,817,296);});
      case 'c13s2':return frame('vicolo');
      case 'c13s3':if(i>0)return frame('visita');break;
      case 'c14s3':return frame('lifolf');
      case 'c14s4':if(!i)return frame('vassoio');break;
      case 'c15s0':if(!i)return frame('arne');break;
      case 'c15s4':if(!i)return frame('incendio');break;
      case 'c15s5':if(currentPlate6(d)<0)return frame('seggio',[['einar',508],['sigurd',955,-1]]);break;
      case 'c16':return frame('corridoio',[['aila',556],['einar',739,-1]]);
      case 'c16s3':
        if(i===2)return frame('cortile',[['aila',543],['yrsa',1069,-1]],0,function(){prop('leggio',716,830,184);});
        if(i<2)return frame('seggio',[['sigurd',418],['aila',648],['yrsa',999,-1]]);
        break;
      case 'c17':if(!i)return frame('inviate');break;
      case 'c17s5':if(i===2)return frame('approdo',[['einar',531],['sigurd',881,-1]]);break;
      case 'c18x0':return frame('imbarco',[['runa',541],['arnald',920,-1],['sigurd',1220,-1]]);
      case 'c18s1':return frame('imbarco',[['einar',711],['sigurd',1016,-1]]);
      case 'c18s4':return frame('cantiere',[['sigurd',490],['runa',794,-1]]);
      case 'c18s5':
        if(i===0)return frame('albero',[],5);
        return frame('torfi',[],0,function(){for(var j=0;j<3;j++)sprite('nave',173+j*210,416-j*13,145);});
      case 'c19s0':if(i<2)return frame('provviste');break;
      case 'c19s1':return frame('prua',[],5);
      case 'c19s2':if(i===0&&line[0]==='n')return frame('poppa',[],8);break;
      case 'c19s4':return frame('segnali');
      case 'c19s5':if(i>1)return frame('poppa',[['leif',674,-1,842,414]],8);break;
    }
    return beforeStory();
  };

  // In exploration the detail picture comes from the same painting and
  // the same location the player touches, including optional observations.
  var atlas=expeditions6,walks={
    voci:[
      ['approdo',483,364,402],['scorte',293,568,370],['halla',605,506,410],
      ['stoffe',484,582,407],['cortile',727,491,309],['tutele',657,521,301],
      ['vicolo',802,438,553],['leif',1079,421,327],['luogo6b',1283,431,350]
    ],
    birsay:[
      ['arni',492,599,328],['confine',268,512,452],['thorstein',1240,509,429],
      ['tracce',813,629,322],['fonte',745,570,355],['muro',387,521,450]
    ],
    flotta:[
      ['cantiere',1049,504,305],['imbarco',306,566,285],['segnali',264,322,300],
      ['albero',1094,675,276],['sacca',1067,649,343],['ragazzi',751,547,569]
    ],
    mare:[
      ['prua',698,435,408],['albero',481,438,312],['poppa',1081,324,432],
      ['albero',1335,614,332],['poppa',508,428,339],['poppa',989,604,280]
    ]
  };
  function path(a){return S.explore6&&S.explore6.paths&&S.explore6.paths[a.id];}
  function spec(a,j){
    if(a.id==='voci'&&j===0&&f('c15s4'))return ['incendio',493,414,500];
    if(a.id==='voci'&&j===6&&page().ch!==13)return ['vicoloMercato',783,481,328];
    if(a.id==='voci'&&j===5&&page().ch===16)return ['seggio',749,377,296];
    if(a.id==='voci'&&j===5&&page().ch===11)return ['alberoGenealogico',798,342,371];
    if(a.id==='flotta'&&j===5&&f('c18s0'))return ['sacca',287,576,356];
    if(a.id==='flotta'&&j===4&&f('c18s0'))return ['ragazzi',751,547,569];
    return walks[a.id][j];
  }
  atlas.areas.forEach(function(a){
    if(!walks[a.id])return;
    var description=a.description7,oldPaint=a.paint;
    function art(i){
      var q=spec(a,i),v=asset(q[0]);
      var lane={albero:[313,794,856],poppa:[357,1099,855],prua:[211,476,855]}[q[0]]||[162,1327,856];
      atlas.views[v]=lane.concat([q[1],q[2]]);
      a.sites[i][4]=q[1];a.sites[i][5]=q[2];
      return v;
    }
    a.sites.forEach(function(site,i){
      var q=walks[a.id][i],v=asset(q[0]);
      site[1]=v;site[4]=q[1];site[5]=q[2];atlas.views[v]=[166,1322,856,q[1],q[2]];
    });
    a.room=function(i){return art(i);};
    if(a.id==='voci')Object.defineProperty(a.sites[5],'0',{get:function(){
      return S&&S.id==='c16'?'Consiglio~Council':'Archivio~Archive';
    }});
    a.icon7=function(){return 'ritaglioV';};
    a.reconstruction=function(){
      var d=path(a),q=d&&spec(a,d.at);
      if(!q)return;
      if(q[0]==='vicolo')return 'La strada sul retro~The back lane';
      if(q[0]==='incendio')return 'Il magazzino la notte dell’incendio~The storehouse on the night of the fire';
      if(q[0]==='ragazzi')return f('c18s0')?'Dopo l’ordine~After the order':'Alla seconda nave~At the second ship';
    };
    a.description7=function(i,c){
      if(a.id==='voci'){
        if(i===0&&f('c15s4'))return 'Un magazzino ha bruciato sul molo. La via del mercato resta aperta.~A storehouse burned on the quay. The way through the market remains open.';
        if(i===2)return 'Halla e i due figli devono far durare la farina fino alla paga.~Halla and her two sons have to make the flour last until payday.';
        if(i===5&&c===11)return 'La genealogia non basta. Due copie collocano la stessa clausola in generazioni diverse.~The family tree is not enough. Two copies give different generations for the same clause.';
        if(c<13&&i===6)return 'Sul retro del banco il vicolo svolta verso il cantiere. Da qui non vedo più la coda.~The alley behind the stall turns towards the shipyard. I can no longer see the queue.';
        if(i===7)return 'La fila continua fino alla soglia. Nessuno registra chi chiede aiuto.~The queue reaches the doorstep. No one records the names of those asking for help.';
        if(i===8)return 'La porta del cantiere dà direttamente sul retro della casa.~The shipyard gate opens straight onto the back of the house.';
      }
      if(a.id==='flotta'&&!f('c18s0')&&i===4)return 'La passerella conduce ai sacchi della seconda nave. Uno dei ragazzi torna a prendere la coperta.~The gangway leads to the bags by the second ship. A lad comes back to fetch his blanket.';
      return description&&description(i,c);
    };
    a.paint=function(i,c,d){
      if(a.id==='birsay'){oldPaint(i,c,d);return;}
      // These inserts have faces close to the top edge of the source.
      // Place them beneath the title instead of obscuring eyes with text.
      var v=spec(a,i)[0];
      if(v==='ragazzi'||v==='vicolo'){
        box(0,0,1500,1000,0,'#071926');
        draw('img',asset(v),0,184,1500,1000);
      }
      if(a.id==='voci'){
        if(i===1)paint('scorte',S.flags,2);
        if(i===4&&(c===5||c===15))paint('cortile',S.flags,c);
        if(c===16&&f('c16s3')&&v!=='incendio'){
          box(375,761,750,58,12,'#071926e8');
          txt(caseL('Fionn ricorda la Casa prima di partire','Fionn recalls the House before leaving'),750,790,27,cream,'italic','center',710);
        }
      }
      if(a.id==='mare'){
        fleet([5,6,8,5,7,8][i],i===2||i===4||i===5);
        if(i===3)sprite('borsello',1335,614,153);
        if(i===5&&!f('c19s3'))sprite('segnali',989,604,137);
      }
    };
  });
  function focus(){
    if(!U.explore6||U.panel!=='explore6')return;
    var a=walkingAtlas6.area(),d=a&&path(a);
    if(!d||d.map||!walks[a.id])return;
    var q=spec(a,d.at);
    return {a:a,d:d,p:q};
  }
  var detail=icon;
  icon=function(k,x,y,w){
    if(k!=='ritaglioV')return detail(k,x,y,w);
    var q=focus();if(!q)return;
    var p=q.p,z=w/p[3],r=p[3]/2;
    draw('save');draw('clip',x-w/2,y-w/2,w,w,w*.18);
    draw('move',x-z*clamp(p[1],r,1500-r),y-z*clamp(p[2],r,1000-r));draw('scale',z,z);
    scenePic(asset(p[0]));q.a.paint(q.d.at,page().ch,q.d);
    draw('restore');box(x-w/2,y-w/2,w,w,w*.18,null,gold,2);
  };
  var oldExplore=exploreDraw6;
  exploreDraw6=function(){
    if(!oldExplore())return false;
    var q=focus();if(!q||U.explore6.question)return true;
    var p=q.p,area=targets.find(function(t){return t.id==='x6find';});
    if(area){
      var size=clamp(p[3]*.34,72,126);
      area.x=p[1]-size;area.w=2*size;
      area.y=p[2]-70;area.h=70+Math.min(size,858-p[2]);
    }
    return true;
  };
  return {view:view,asset:asset,points:points,walks:walks};
})();
