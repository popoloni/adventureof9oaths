// III · The same save-room can contain several actual sets. Each set has
// its own floor, entrance, cast, and illustrations in scene coordinates.
;(function(){

  function picture(ch,o){
    switch(ch){
      case 0:return 'scriptorio744';
      case 1:return 'lezioni744';
      case 2:return 'protocollo744';
      case 3:return o.c03s0?'westray744':'reggenza744';
      case 4:return 'sala';
      case 5:return 'conti744';
      case 6:return 'stanza';
      case 7:return o.c07s2?'camerata744':'sala';
      case 8:return 'reggenza744';
      case 9:case 11:return 'archivio';
      case 10:return 'nicchia744';
      case 12:return 'malattia744';
      case 13:return o.c13s3?'dublino744':o.c13s2?'deposito744':o.c13s0?'luogo6d':'mercato744';
      case 14:return o.c14s4?'porta74':o.c14s3?'libera744':o.c14s2?'chiusa744':'incendio744';
      case 15:return o.c15s4?'verbale744':o.c15s3?'alba744':o.c15s2?((S.trials6&&S.trials6.c15s3)?'lembo74':'nord744'):'vedetta744';
      case 16:return 'rogo744';
      case 17:return 'thing744';
      case 18:return o.c18s3?'irlandese744':o.c18s0?'aperture744':'ricostruzione744';
      case 19:return 'pacco744';
    }
  }
  function here(){return picture(page().ch,S.flags);}
  // Entrance, actors keyed by name, min/max X and ground line.
  var sets={
    scriptorio744:[541,{edwin:355,mara:925},140,1328,858],
    lezioni744:[616,{halli:953},492,1142,817],
    protocollo744:[547,{aila:313,otryg:954},154,1383,863],
    reggenza744:[552,{runa:265,einar:996,fionn:985},144,1352,835],
    westray744:[661,{einar:896},154,1367,833],
    sala:[680,{aila:895,sigurd:287,yrsa:375,einar:1155},140,1373,826],
    conti744:[651,{niall:356,runa:948},184,1360,852],
    stanza:[618,{einar:144,yrsa:359,aila:850},133,1392,833],
    camerata744:[697,{},566,1019,861],
    archivio:[523,{aila:266,einar:292,sigurd:974,runa:1227},155,1392,852],
    nicchia744:[572,{aila:343,yrsa:1103},135,1370,841],
    malattia744:[861,{haldor:482},197,1384,838],
    mercato744:[588,{},322,1387,829],
    luogo6d:[708,{torlak:967},148,1320,849],
    deposito744:[627,{},155,1327,844],
    dublino744:[601,{},272,1391,834],
    incendio744:[591,{sigurd:797,halli:1046,yrsa:1320},180,1375,851],
    chiusa744:[541,{yrsa:871},332,1358,855],
    libera744:[541,{yrsa:871},332,1358,855],
    porta74:[708,{yrsa:1110,halli:369},167,1392,915],
    vedetta744:[790,{einar:549,aila:1036},195,1380,821],
    nord744:[814,{einar:478},147,1350,834],
    lembo74:[846,{einar:559,aila:1142},503,1371,915],
    alba744:[587,{},188,794,852],
    verbale744:[590,{einar:875},165,1343,847],
    rogo744:[539,{lucius:331,fionn:741,yrsa:146},139,1395,865],
    thing744:[645,{einar:399,lucius:877,sigurd:1095},150,1386,836],
    ricostruzione744:[479,{sigurd:707,halli:939,otryg:1172},152,1377,845],
    aperture744:[479,{sigurd:707,halli:939,otryg:1172},152,1377,845],
    irlandese744:[695,{sigurd:932},201,1376,845],
    pacco744:[822,{svan:305,fionn:536},156,1376,841]
  };
  // The drawing provides the touch centre and the usable area. No point is
  // live before its location has been reached. Actor dialogue uses body bounds.
  var points={
    c00x0:[230,680,119,150],c00s1:[1243,441,206,141],c00s2:[1243,448,254,157],
    c00s3:[1399,510,111,135],c00s4:[1282,438,238,251],
    c01x0:[1177,221,195,127],c01s0:[891,278,300,194],c01s1:[1338,494,271,369],
    c02s0:[1211,443,203,191],c02s2:[1215,462,218,191],
    c02s3:[1392,504,155,134],c02x0:[1085,511,128,102],
    c03x0:[605,458,144,177],c03s1:[1303,480,341,248],c03s3:[926,216,301,136],
    c03s4:[1252,636,200,132],
    c04x0:[465,447,206,282],c04s0:[1240,544,196,166],c04s3:[1340,558,134,135],
    c04s4:[1193,530,151,166],c04s5:[1193,530,211,194],
    c05x0:[184,329,197,247],c05s2:[1314,468,216,156],
    c05s3:[1302,459,192,132],c05s4:[1151,444,219,129],
    c06s0:[1285,545,144,141],c06s1:[1057,433,171,242],
    c06s2:[1233,388,170,174],c06s3:[1398,404,138,181],
    c07x0:[527,511,119,135],c07s3:[1392,531,136,137],c07s4:[1297,456,210,226],
    c07s5:[993,414,229,374],
    c08x0:[1167,461,162,138],c08s0:[1411,490,171,150],c08s2:[1398,445,152,149],
    c09s0:[1222,471,130,124],c09s1:[1375,481,137,124],
    c09s3:[749,437,247,160],c09s4:[748,443,238,179],
    c10s0:[177,715,170,152],c10s1:[148,354,181,378],c10s3:[773,749,352,107],
    c10s4:[1299,589,211,137],c10s5:[1249,456,235,174],
    c11s0:[750,445,223,174],c11s1:[751,449,204,154],c11s2:[1265,516,238,146],
    c12x0:[134,570,183,298],c12s0:[1359,458,198,168],c12s2:[1366,462,211,160],
    c12s4:[1085,403,163,358],
    c13x0:[208,679,141,132],c13s0:[1258,386,419,393],
    c13s3:[1276,539,184,145],c13s4:[1192,469,568,533],
    c14s1:[566,553,153,145],c14s2:[565,550,181,154],c14s3:[213,631,216,431],
    c14s4:[1244,464,414,533],
    c15x0:[1299,282,312,332],c15s1:[336,439,294,243],
    c15s4:[1060,598,223,555],c15s5:[1382,508,184,147],
    c16s0:[1329,493,164,154],c16s1:[1124,511,285,142],
    c16s2:[972,490,133,144],c16s3:[1198,495,233,163],
    c17x0:[219,613,367,186],c17s0:[1359,421,151,135],c17s2:[1359,421,167,136],c17s4:[1351,439,183,133],
    c18s0:[226,553,230,195],c18s1:[432,345,323,315],
    c18s3:[112,603,148,125],c18s4:[1240,353,313,302],
    c19x0:[1222,395,209,128],c19s2:[1224,402,245,150],
    c19s3:[1179,458,487,316],c19s4:[1392,381,138,209]
  };
  function extraAllowed(k,o){
    switch(k){
      case 'c00x0':return !o.c00s0;
      case 'c03x0':return !o.c03s0;
      case 'c07x0':return !o.c07s2;
      case 'c13x0':return !o.c13s0;
      case 'c15x0':return !o.c15s2;
      case 'c19x0':return !o.c19s2;
    }
    return true;
  }
  var oldPoint=objectPoint,oldStage=populate,oldSettle=settleFeet,oldMap=navigationMesh;
  objectPoint=function(a){var p=points[a.flag];return p?p.slice(0,2):oldPoint(a);};
  function currentSet(){return sets[here()];}
  navigationMesh=function(){
    var mesh=oldMap();
    if(!S||!scenes[S.id])return mesh;
    var a=currentSet();if(!a)return mesh;
    mesh.areas=[navRect(a[2],a[4],a[3],940)];
    mesh.masks=[];mesh.blocked=[];
    return mesh;
  };
  settleFeet=function(spawn){
    oldSettle(spawn);
    if(!spawn||!S||!scenes[S.id])return;
    var p=currentSet();if(!p)return;
    S.x=p[0];S.y=passage75[here()]?935:915;S.facing=S.x>790?-1:1;
  };
  var oldMark=mark;
  mark=function(flag,memo){
    var before=here();
    oldMark(flag,memo);
    if(here()!==before||['c02s1','c04s2','c05s3','c06s0','c07s4','c09s3','c11s0','c15s4','c16s1','c19s2'].includes(flag))
      settleFeet(true);
  };
  // Use the jarl's older face for dialogue in the sickroom too.
  var previousFace75=faceState;
  faceState=function(id){
    if(id==='haldor'&&S&&S.id==='c12'&&U.talk&&!U.panel)return ['giuramento75',319,118,392];
    return previousFace75(id);
  };
  // The stair riser ends at 900. On both sides of the fire the boots
  // belong to the same strip of planking in front of it and of the jamb.
  var passage75={porta74:{halli:929,yrsa:922},lembo74:{einar:924,aila:931}};
  var oldSize=actorHeight;
  actorHeight=function(id,y,room){
    // Tovi's mother is painted in the near foreground. Keep Sigurd on
    // the same plane. Atlas visits retain their own perspective.
    if(S&&S.id==='c15'&&!room&&f('c15s3')&&!f('c15s4'))
      return 502+(y-735)*.84;
    if(S&&S.id==='c12'&&!room&&id==='einar')return 578+(y-838)*.71;
    if(S&&S.id==='c07'&&!room&&id==='fionn'&&f('c07s2'))return 537+(y-861)*.78;
    return oldSize(id,y,room);
  };
  function setup(){
    var c=episode(),set=currentSet(),key=here(),queued=S.resume&&(S.resume.walk||S.resume.reach);
    if(!set)return oldStage();
    var choice=restoringChoice&&S.resume&&S.resume.choice;
    function pending(id,title){
      return queued&&queued.id===id||choice&&choice.source&&choice.source.kind==='objects'&&
        Array.isArray(choice.options)&&choice.options.some(function(o){return o[0]===title;});
    }
    c.npc.forEach(function(id,i){
      var x=set[1][id],active=c.steps.find(function(a){return a.actor===id&&available(a);});
      var step=active||c.extras.find(function(a){return a.actor===id;});
      var act=interactable(names[id],step,!!active);
      if(id==='haldor'&&key==='malattia744'){
        // His hands and cloak touch the coverlet. The painted figure stays
        // seated, with the original public id for resumed walks and orders.
        h(id,names[id],483,451,316,474,act,active?active.need:'');
        building[building.length-1].stance72=[829,876];
      }else if(id==='sigurd'&&key==='lezioni744'){
        h(id,names[id],271,374,143,242,act);building[building.length-1].stance72=[566,868];
      }else{
        if(id==='edwin'&&f('c00s0'))x=null;
        if(S.id==='c16'&&id==='fionn'&&!f('c16s0'))x=889;
        if(S.id==='c11'){
          if(id==='runa')x=f('c11s2')?1210:null;
        }
        if(!x&&!pending(id,names[id])&&!active)return;
        var floor=passage75[key];
        n(id,x||205,floor&&floor[id]||set[4]+24+(i%3)*16,act,active?active.need:'');
      }
      var q=building[building.length-1];q.dialogue=step;
      if(S.room==='archivio')q.stance72=[set[0],897];
      if(key==='lezioni744'&&id==='halli')q.stance72=[636,909];
      if(key==='conti744')q.stance72=[set[0],915];
      if(S.id==='c04')q.stance72=[655,912];
      if(S.id==='c14'&&id==='sigurd')q.stance72=[327,922];
      if(passage75[key])q.stance72=[set[0],935];
    });
    c.steps.concat(c.extras).forEach(function(a){
      var p=points[a.flag],live=a.kind==='*'||a.kind==='?'||available(a);
      if(!p||!(a.kind==='*'?extraAllowed(a.flag,S.flags):live)&&!pending(a.id,a.label))return;
      h(a.id,a.label,p[0],p[1],p[2],p[3],interactable(a.label,a,live),live?a.need:'');
      var q=building[building.length-1];q.entry=a;
      q.stance72=[p[0]+(p[0]>810?-205:205),904];
      var place={c04s0:1098,c04s3:1098,c04s4:666,c14s1:345,c14s2:328,c15s1:337,c18s0:442};
      if(place[a.flag])q.stance72=[place[a.flag],904];
      if(S.id==='c06')q.stance72=[633,912];
      if(key==='lezioni744')q.stance72=[a.flag==='c01s1'?1142:626,910];
      if(key==='conti744')q.stance72=[a.flag==='c05x0'?set[0]:1219,918];
      if(S.room==='archivio')q.stance72=[set[0],899];
      if(S.id==='c12'&&a.flag==='c12s4')q.stance72=[867,891];
    });
  }
  storyData.forEach(function(c){scenes[c.id].setup=setup;});
  // One action, two physical windows. The right opening returns the same
  // unique object, so a saved walk can always recover it by its public id.
  var hitList=hits;
  hits=function(x,y){
    // A 7.4 object picker remembers the former overlap in screen space.
    // Rebind its entries by title on the isolated restore pass only. Early
    // targets still use their ordinary prerequisite and inventory checks.
    var choice=restoringChoice&&S.resume&&S.resume.choice;
    if(choice&&choice.source&&choice.source.kind==='objects'&&Array.isArray(choice.options)){
      var candidates=places(),prior=choice.options.slice(0,-1).map(function(row){
        return candidates.find(function(q){return q.title===row[0];});
      });
      if(prior.length>1&&prior.every(Boolean))return prior;
    }
    var a=hitList(x,y);
    if(S.id==='c18'&&x>=937&&x<=1234&&y>=188&&y<=489){
      var q=places().find(function(p){return p.id==='c18s1';});
      if(q)a.unshift(q);
    }
    return a;
  };
  // Inventory and stage share one cutout for every portable object.
  var previousIcon=icon;
  var sprites={
    loaf:0,itemc00s3:1,itemc07s3:2,half:3,itemc09s1:4,itemc14s1:4,
    itemc08s2:5,board:5,itemc14s3:6,itemc04s3:7,itemc05s3:8,
    itemc02s3:9,cup:9,folio:10,itemc16s0:1
  };
  icon=function(k,x,y,w){
    var n=sprites[k];
    if(n===undefined)return previousIcon(k,x,y,w);
    draw('img',n<6?'cose744':'strumenti744',x-w/2,y-w/2,w,w,n%3*300,Math.floor(n%6/3)*300,300,300);
  };
  function inset(k,x,y,w){
    box(x-5,y-5,w+10,w*2/3+10,9,ink,gold,2);
    draw('img',k+'744',x,y,w,w*2/3);
  }
  function at(k,what,w){
    var q=points[k];icon(what||'item'+k,q[0],q[1],w);
  }
  // The other crew is across the water. Composite Sigurd behind the
  // painted rim of his boat. His target is in the boat, on the same side.
  function otherBoat(){
    var p=players.sigurd.still;
    draw('img',p[0],226,248,81,259,p[1],p[2],p[3],p[4]);
    draw('save');draw('cut',[175,459,320,421,320,527,175,534]);scenePic('lezioni744');draw('restore');
  }
  function propsFor(c,o){
    switch(c){
      case 0:
        if(!o.c00s1)at('c00s1','loaf',138);
        if(o.c00s2&&!o.c00s4){
          box(1041,307,414,267,9,ink,gold,2);
          draw('img','distesa744',1046,312,404,257,2,20,755,397);
          if(!o.c00s3)at('c00s3',null,90);
        }
        break;
      case 1:otherBoat();break;
      case 2:
        box(1019,323,452,277,8,ink,gold,2);
        draw('img','solchi744',1024,328,442,267,0,45,685,500);
        if(!o.c02s3)at('c02s3',null,89);
        break;
      case 3:
        if(o.c03s0&&!o.c03s4){
          if(o.c03s2&&!o.c03s3){
            box(720,135,407,197,7,ink,gold,2);
            draw('img','patto74',725,140,397,187,715,161,440,208);
          }
          if(o.c03s3)at('c03s4','board',102);
        }
        break;
      case 4:
        draw('save');draw('cut',[413,569,415,337,447,292,552,328,566,349,480,566]);
        draw('img','birra744',398,260,197,328,191,8,198,371);draw('restore');
        if(!o.c04s0||o.c04s2&&!o.c04s5){
          box(1065,363,383,271,8,ink,gold,2);
          draw('img','birra744',1070,368,373,261,380,224,514,360);
        }
        if(!o.c04s0)at('c04s0',null,108);
        if(o.c04s2&&!o.c04s5){
          at('c04s4',o.c04s4?'lettera':'carta',132);
          if(!o.c04s3)at('c04s3',null,118);
        }
        break;
      case 5:
        if(!o.c05s2)at('c05s2','half',125);
        else if(!o.c05s3)at('c05s3',null,112);
        break;
      case 6:
        inset('lettere',973,297,492);
        if(!o.c06s0)at('c06s0',null,119);
        break;
      case 7:
        if(!o.c07s2)at('c07x0','cup',88);
        else if(!o.c07s3)at('c07s3',null,79);
        break;
      case 8:
        inset('custodia',1060,346,378);
        if(o.c08s0&&!o.c08s2)at('c08s2',null,107);
        break;
      case 9:
        if(!o.c09s0)at('c09s0',null,105);
        if(!o.c09s1)at('c09s1',null,93);
        inset(o.c09s3?'orcadi':'direzioni',603,354,285);
        break;
      case 10:
        if(!o.c10s0)at('c10s0',null,109);
        if(o.c10s3&&!o.c10s4)at('c10s4',null,104);
        break;
      case 11:
        if(!o.c11s0)at('c11s0','folio',169);
        else if(!o.c11s1)at('c11s1',null,114);
        if(!o.c11s2)at('c11s2','libro',119);
        break;
      case 12:
        if(!o.c12s0)at('c12s0',null,101);
        else if(o.c12s1&&!o.c12s3)at('c12s2','folio',129);
        break;
      case 13:
        if(o.c13s2&&!o.c13s3)at('c13s3',null,105);
        break;
      case 14:
        if(o.c14s0&&!o.c14s1)at('c14s1',null,109);
        if(o.c14s1&&!o.c14s2)at('c14s2','board',118);

        break;
      case 15:if(o.c15s4)at('c15s5','board',147);break;
      case 16:
        if(o.c16s1&&!o.c16s4)inset('fili',883,382,502);
        if(!o.c16s0)at('c16s0',null,100);
        break;
      case 17:
        if(!o.c17s0)at('c17s0',null,116);
        if(o.c17s1&&!o.c17s2)at('c17s2',null,120);
        if(o.c17s3){at('c17s4','carta',124);icon('sasso',o.c17s4?1352:1412,457,66);}
        break;
      case 18:if(o.c18s2&&!o.c18s3)at('c18s3','board',112);break;
      case 19:
        if(o.c19s2)inset('oriente',961,254,507);
        break;
    }
  }
  var oldRoom=drawRoom,oldAtmosphere=atmosphere;
  drawRoom=function(id,ch,flags){
    var c=ch===undefined?page().ch:ch,o=ch===undefined?S.flags:(flags||{});
    if(!storyData[c]||storyData[c].room!==id)return oldRoom(id,ch,flags);
    scenePic(picture(c,o));propsFor(c,o);
  };
  // A logical room may now be outdoors, in a different building or on
  // another coast. Keep the two atmosphere passes local to the depicted set.
  atmosphere=function(front){
    var room=here(),clock=(S.still6?4000:U.perform||0)*.001;
    // The detailed table now covers the lamp. Only the light it casts
    // on the back wall is visible beside the close-up.
    if(S.id==='c06'){
      if(!front)glow(847,515,93);
      return;
    }
    if(room===S.room)return oldAtmosphere(front);
    function dust(x,y,w,h,ash){
      for(var i=1;i<=8;i++){
        var t=i*45+clock*(.12+i*.02);
        oval(x+w*(.5+.45*Math.sin(t)),y+h*((t*.43)%1),1.9,1.8,ash?'#d4884566':'#ffe6b75b');
      }
    }
    function glow(x,y,r){
      oval(x,y,r*(1.02+.075*Math.sin(clock*5)),r*(1.04+.04*Math.cos(clock*7)),'#ffa24012');
      oval(x,y,r*.54,r*(.5+.045*Math.sin(clock*11)),'#ffb43813');
    }
    function water(x,y,w,h){
      for(var i=0;i<8;i++){
        var t=i*3+clock,px=x+(w-46)*((i*.41+.064*clock)%1),py=y+h*((i*.73)%1)+2*Math.cos(t);
        line([px,py,px+17,py-2,px+34+9*Math.sin(t),py],'#ffe8b951',2);
      }
    }
    if(front){
      if(room==='incendio744')dust(548,52,858,376,true);
      if(room==='vedetta744')dust(138,246,603,322,true);
      if(room==='ricostruzione744')dust(990,165,319,523,true);
      return;
    }
    switch(room){
      case 'scriptorio744':
        draw('save');draw('clip',673,209,204,315,36);
        for(var i=0;i<12;i++){
          var y=166+(i*113+clock*422)%390,x=663+(i*147+clock*21)%240;
          line([x,y,x-5,y+21],'#b3d2ee5a',1.45);
        }
        draw('restore');break;
      case 'lezioni744':water(536,365,442,56);break;
      case 'protocollo744':dust(135,190,242,326);break;
      case 'reggenza744':glow(499,269,87);glow(969,269,87);break;
      case 'westray744':water(17,552,123,67);break;
      case 'conti744':glow(644,351,133);break;
      case 'camerata744':dust(819,220,186,414);break;
      case 'nicchia744':
        glow(863,338,95);dust(282,421,248,303);
        if(f('c10s3')&&!f('c10s4'))glow(754,737,136);
        if(f('c10s5'))box(0,0,1500,1000,0,'#0812258c');
        break;
      case 'malattia744':dust(81,205,247,340);break;
      case 'mercato744':dust(481,205,379,325);break;
      case 'luogo6d':dust(1139,183,231,476);break;
      case 'deposito744':dust(555,203,269,368);break;
      case 'dublino744':water(541,505,263,112);break;
      case 'incendio744':glow(1215,110,242);glow(959,509,140);break;
      case 'chiusa744':case 'libera744':dust(125,94,175,313);break;
      case 'porta74':glow(684,210,137);break;
      case 'vedetta744':glow(357,477,249);glow(1318,337,98);water(842,451,376,126);break;
      case 'lembo74':glow(1282,476,271);break;
      case 'alba744':case 'verbale744':water(479,431,195,77);break;
      case 'rogo744':dust(527,121,360,485,true);break;
      case 'thing744':water(640,241,506,46);break;
      case 'ricostruzione744':water(534,445,313,39);break;
      case 'aperture744':dust(390,338,214,311);break;
      case 'irlandese744':water(730,479,581,167);break;
      case 'pacco744':water(362,510,226,76);break;
    }
  };
  atmosphere.cueFor=oldAtmosphere.cueFor;
  function paintSet(){
    drawRoom(S.room);atmosphere(false);backgroundCast75();
    var p=places(),cast=p.filter(function(q){return q.actor;});
    if(U.walk)oval(U.walk.x,U.walk.y,21,10,null,'#ffecbbb3',3);
    cast.push({foot:S.y});orientCast(cast);maskFurniture(cast);atmosphere(true);
    if(U.walk||U.reach||U.talk||U.panel||U.choices||S.assist==='classic')return;
    var q=p.find(function(a){return a.id===currentStep().id;});
    var phase=S.still6?576:(U.perform||0)%3890;
    if(q&&phase<1200)star(q.mx+27,q.my-23,14*Math.sin(Math.PI*phase/1200),cream);
  }
  scenery=function(){
    if(!S.still6)return paintSet();
    var clock=U.perform;
    try{U.perform=4000;paintSet();}finally{U.perform=clock;}
  };
})();
