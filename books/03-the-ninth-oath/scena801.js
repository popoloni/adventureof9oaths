// The tabletop is part of the room. One tap on its free surface opens a
// full-bleed view. Tapping the evidence still performs the original action.
var table801;
;(function(){
  var house=expeditions6.areas[0],yard=house.sites[1].slice(),name=yard[0],room=house.room;
  Object.defineProperty(yard,0,{get:function(){
    return S&&S.id==='c18'?'Nuovo dormitorio~New dormitory':name;
  }});
  house.sites[1]=yard;
  // Keep the site number in old saves, but name the room actually shown.
  var records=house.sites[6],archive=records[0];
  Object.defineProperty(records,0,{get:function(){
    return S&&S.id==='c06'?'Stanza dei conti~Accounts room':archive;
  }});
  expeditions6.views.conti744=[184,1360,852,1218,474];
  expeditions6.views.aperture744=[173,1275,855,862,545];
  house.room=function(i,c,d){
    if(c===6&&i===6)return 'conti744';
    if(c===18&&i===1&&f('c18s0'))return 'aperture744';
    return room(i,c,d);
  };
  var spec=world8.sites.casa,see=spec.inspect;
  spec.inspect=function(i,d,a){
    if(i===1&&S.id==='c18'&&f('c18s0'))
      return 'Le due finestre si aprono sul mare. Qui c’era il letto di Einar.~Both windows look out to sea. Einar’s bed used to stand here.';
    return see(i,d,a);
  };
  // The rebuilt dormitory has neither of the old yard's visible doors.
  // Use the ordinary edge tabs on return visits as well as on arrival.
  ['12','14'].forEach(function(edge){
    var door=spec.exits[edge];
    Object.defineProperty(spec.exits,edge,{get:function(){
      return S&&S.id==='c18'?null:door;
    }});
  });
  spec.homeExits=function(j,i){
    if(j===6&&i===3)return ({c02:[695,434],c06:[669,395],c11:[147,493]})[S.id];
    if(j===1&&i===0&&S.id==='c18'&&!f('c18s0'))return [765,475];
  };

  var desk={2:[965,307,512,362,'solchi'],6:[1017,363,474,306,'lettere'],
    8:[1110,404,379,265,'custodia'],9:[583,329,353,284,'direzioni'],16:[836,397,652,292,'fili']};
  function title(c,o){
    if(!desk[c]||c===16&&!o.c16s1)return '';
    return (c===9&&o.c09s3?'orcadi':desk[c][4])+'744';
  }
  function slab(){
    // Two rows on the actual unmarked stone, with no magnified strip.
    draw('save');draw('turn',-.036);
    marks801.row(604,433,78,'#21160f','stone');
    marks801.row(604,558,78,'#2e2119','slab');
    draw('restore');
  }
  function chamber(){
    draw('save');draw('cut',[75,225,222,215,201,530,61,533]);
    draw('img','nicchia744',60,211,172,327,37,310,78,100);draw('restore');
    draw('save');draw('move',373,133);draw('turn',.114);
    marks801.row(0,0,58,'#291810','lintel');draw('restore');
    marks801.row(136,349,18,'#382616','faint');
    line([135,438,135,498],'#432c1d',4);line([115,456,155,456],'#432c1d',4);
    marks801.row(133,537,15,'#35231a','small');
  }
  var pic=scenePic;
  scenePic=function(key){
    pic(key);
    if(key==='solchi744')slab();
    if(key==='oriente744'){
      // North and south of Astrid's river. The tenth drawing lies off the
      // chart, on the same loose slip Anna used, with its skewed sides.
      [1,2,3,4,5,6,7,8,9].forEach(function(n,i){
        marks801.glyph(n,i<5?327+i*177:410+(i-5)*177,i<5?271:646,130,'#412312',9);
      });
      marks801.glyph('slant',1352,411,159,'#812f1c',11);
    }
    if(key==='nicchia744')chamber();
  };
  table801=function(c,o){
    var key=title(c,o);if(!key)return;
    draw('save');
    if(c===2){
      draw('cut',[1022,480,1081,384,1307,382,1324,475,1252,486]);
      draw('move',967,313);draw('scale',.36,.264);scenePic(key);
    }else{
      // Crop to the object outline. No framed picture on the back wall.
      var seat=c===6?[1024,411,456,130]:c===8?[1123,437,367,112]:
        c===9?[619,367,307,139]:[865,469,482,79];
      var x=seat[0],y=seat[1],w=seat[2],h=seat[3];
      draw('cut',[x+14,y+3,x+w-12,y,x+w,y+h-5,x,y+h]);
      draw('img',key,x,y,w,h,4,0,890,c===6?375:590);
    }
    draw('restore');
  };
  function preview(c){
    var r=world8.current();
    return !(r&&r.away)&&title(c,S.flags);
  }
  var inspectRoom=inspect,screen=expansionDraw6,tap=click,film=storyDraw6;
  inspect=function(x,y){
    var c=page().ch,d=desk[c];
    if(d&&!U.selected&&!U.walk&&!U.reach&&preview(c)&&
       x>d[0]&&x<d[0]+d[2]&&y>d[1]&&y<d[1]+d[3]&&!hits(x,y).length){
      U.finding8=null;panel('desk801');return;
    }
    inspectRoom(x,y);
  };
  expansionDraw6=function(){
    if(U.panel!=='desk801')return screen();
    var key=preview(page().ch);
    if(!key){panel('');return screen();}
    scenePic(key);
    badge(750,930,caseL('Tocca per tornare alla stanza','Tap to return to the room'),680);
    zone('desk801:back',0,0,1500,1000);return true;
  };
  click=function(id,x,y){
    if(id==='desk801:back'){panel('');return;}
    tap(id,x,y);
  };
  storyDraw6=function(){
    var t=U.talk,k=t&&(t.step74||t.storyKey6);
    if(t&&/^c(02s[03]|06s[023]|08s[02]|09s4|16s[123]|19s[234])$/.test(k)){
      var image=k.slice(1,3)==='19'?'oriente744':title(+k.slice(1,3),S.flags);
      if(image){
        draw('save');draw('clip',0,0,1500,750,0);draw('move',0,-110);scenePic(image);draw('restore');
        box(0,750,1500,250,0,'#071926');box(0,750,1500,3,0,gold);return true;
      }
    }
    return film();
  };
  function hint(n,it,en){
    var a=storyData[6].steps[n];a.hint=casePhrase(it,en);scenes.c06.tasks[n][2]=a.hint;
  }
  hint(0,'La pedina è sul tavolo a destra, davanti alle lettere.','The piece is on the right-hand table in front of the letters.');
  hint(3,'La pianta è sul bordo destro del tavolo.','The plan lies at the right edge of the table.');
})();
