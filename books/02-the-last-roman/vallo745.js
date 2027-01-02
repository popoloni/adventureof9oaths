// The Wall and the two ports. Save data still describes ordinary story
// steps. The shot, posture and speaking distance are derived at paint time.
;(function(){
  function wall(){return S.id==='c16'&&f('c16s0');}
  function port(){return S.id==='c19'&&f('c19s1')&&!f('c19s3');}
  var height=actorHeight;
  actorHeight=function(id,y,room){
    if(S&&(!room||room===S.room)){
      // The packing table and the captain are on a much closer plane
      // than the old archive and open sea these room IDs also represent.
      if(S.id==='c18'&&!f('c18s3'))
        return (id==='lucius'?547:id==='aila'?500:510)+(y-850)*.62;
      if(S.id==='c19'&&id==='anna')
        return (port()?596:558)+(y-850)*.61;
      if(wall())return id==='lucius'?492:504+(y-850)*.55;
    }
    return height(id,y,room);
  };
  var castAt=castPoints;
  castPoints=function(n){
    // Leave the left of the reading stand empty, with all four pairs of
    // feet on the aisle. The flooded room has a staircase in its place.
    if(S.id==='c11'&&n===3&&!f('c11s0'))return [[441,885],[806,891],[986,923]];
    if(S.id==='c11'&&n===3)return [[277,915],[785,929],[990,889]];
    if(S.id==='c12'&&n===2)return [[371,907],[1306,921]];
    if(wall()&&n===1)return [[1196,858]];
    if(S.id==='c18'&&n===2&&!f('c18s3'))return [[284,884],[1113,922]];
    return castAt(n);
  };
  // The emphatic poses point a hand at the listener. Reserve that
  // gesture for actual speech, never for a silent two-person idle.
  var costume=bodyFor,standing={
    einar:['fermi_f745',173,18,399,984],lucius:['fermi_f745',838,18,456,984]
  };
  bodyFor=function(id,pose){
    if(S&&['c10','c11','c12','c13','c16','c18','c19'].includes(S.id)&&
      ['lucius','einar','anna'].includes(id)&&
      !['speak','insist','reach','step'].includes(pose))
      return {image:standing[id]||cast[id],sign:facesRight(id)};
    return costume(id,pose);
  };
  // Aila remains below while Einar goes up to speak to Lucius alone.
  // Preserve any pending interaction a player saved in the older version.
  var packing=scenes.c18.setup;
  scenes.c18.setup=function(){
    packing();
    if(f('c18s3')&&!f('c18s4')&&!restoringChoice){
      var r=S.resume;
      if(!r||!r.choice&&![r.walk,r.reach].some(function(w){return w&&w.id==='aila';}))
        building=building.filter(function(q){return q.actor!=='aila';});
    }
  };
  var floor=navigationMesh;
  navigationMesh=function(){
    var mesh=floor();
    if(S&&wall())mesh.areas=[navRect(555,828,1196,940)];
    else if(S&&port())mesh.areas=[navRect(222,856,837,940)];
    return mesh;
  };
  var place=settleFeet;
  settleFeet=function(spawn){
    place(spawn);
    if(!spawn)return;
    if(S.id==='c11'&&!f('c11s0')){S.x=622;S.y=922;}
    if(S.id==='c19'&&!f('c19s1')){S.x=963;S.y=917;S.facing=-1;}
  };
  var record=mark;
  mark=function(flag,memo){
    var changed=!f(flag);
    record(flag,memo);
    if(!changed)return;
    if(flag==='c11s0'){S.x=476;S.y=922;S.facing=1;}
    if(flag==='c19s0')S.facing=-1;
    if(flag==='c19s1'||flag==='c16s0')S.facing=1;
  };
  var stage=drawRoom;
  drawRoom=function(id,ch,flags){
    var live=ch===undefined,c=live?page().ch:ch,o=live?S.flags:(flags||{});
    if(c===16&&id===storyData[c].room&&o.c16s0)return scenePic('torre744');
    if(c===19&&id===storyData[c].room&&o.c19s1&&!o.c19s3)return scenePic('scalo_f745');
    return stage(id,ch,flags);
  };

  // In both poses the hips rest on the same stone. The small key is
  // painted into the open palm. Its finger-sized target includes the hand.
  function seated(x,y,offer){
    var h=492,w=h*660/(offer?724:752);
    draw('save');draw('move',x,y);
    oval(-169,-12,49,10,'#18120bb3');oval(81,0,39,9,'#18120b9c');
    draw('img',offer?'seduto_f745':'riposo_f745',-w/2,-h,w,h);
    draw('restore');
  }
  var npc=performDirectedNPC;
  performDirectedNPC=function(q){
    if(wall()&&q.actor==='lucius')return seated(q.mx,q.foot,f('c16s1')&&!f('c16s3'));
    return npc(q);
  };
  var points={
    c16s2:[1036,509,134,126],c16s3:[672,843,201,146],c16x0:[1431,565,125,124],
    c19s2:[1386,679,129,130],c19s3:[1231,625,154,168]
  };
  var point=objectPoint;
  objectPoint=function(a){return points[a.flag]?points[a.flag].slice(0,2):point(a);};
  var direct=directPlaces;
  directPlaces=function(group){
    direct(group);
    if(restoringChoice||!['c11','c12','c16','c18','c19'].includes(S.id))return;
    group.forEach(function(q){
      var p=points[q.id];
      if(p){
        q.mx=p[0];q.my=p[1];q.w=p[2];q.h=p[3];q.x=q.mx-q.w/2;q.y=q.my-q.h/2;
      }
      var k=q.id;
      if(S.id==='c11'){
        if(!f('c11s0'))q.stance72=[620,923];
        else q.stance72=k==='c11s3'||q.actor==='mara'?[1214,927]:[537,916];
      }
      if(S.id==='c12'){
        if(q.actor==='lucius'||k==='c12s3')q.stance72=[676,918];
        if(q.actor==='aila')q.stance72=[992,922];
      }
      if(wall()){
        if(q.actor==='lucius'){
          // Keep the body and the key independent touch targets.
          q.w=207;q.x=q.mx-q.w/2;q.stance72=[770,918];
        }
        if(k==='c16x0')q.stance72=[791,888];
        if(k==='c16s2')q.stance72=[811,915];
        if(k==='c16s3')q.stance72=[630,926];
      }
      if(S.id==='c18'&&!f('c18s3')){
        if(q.actor==='aila'||k==='c18s0')q.stance72=[520,903];
        if(q.actor==='lucius'||k==='c18s3')q.stance72=[895,928];
      }
      if(S.id==='c19'){
        if(k==='c19s1'||k==='redShip744')q.stance72=[947,910];
        if(k==='c19s2'||k==='c19s3'||k==='c19x0')q.stance72=[735,924];
      }
    });
  };
  var approach=floorApproach;
  floorApproach=function(areas,w){
    // These are surveyed marks, already clear of the furniture. The
    // default archive exclusion covers a desk in a different painting.
    if(w.obj&&w.obj.stance72&&['c11','c12','c16','c18','c19'].includes(S.id))
      return navClosest(areas,w);
    return approach(areas,w);
  };
  // By the time the key is shown, both men have already climbed the
  // steps. Keep the saved pace/approach choices on the rampart itself.
  var clasp=trialsByStep6.c16s0.pages[0];
  clasp.draw=function(p,button){
    draw('save');draw('clip',56,251,860,412,16);
    box(56,251,860,412,0,'#071926');
    draw('img',p.focus<0?'fibbia_f745':'avvolge_f745',177,251,618,412);
    draw('restore');
    button('decline',['Oggi no','Not today'],1183,312,473,p.focus===0);
    button('wrap',['Avvolgila','Wrap it up'],1183,453,473,p.focus===1);
  };
  var offer=trialsByStep6.c16s2,tower=offer.pages[0],well=trialsByStep6.c16s4.pages[0];
  offer.title=['La mano aperta','The open hand'];
  tower.question=['Lucius riprende fiato. Ha una chiave nel palmo. Che cosa faccio?',
    'Lucius catches his breath. There is a key in his palm. What do I do?'];
  function vignette(focus,gone){
    draw('save');draw('clip',56,251,860,412,16);
    if(!gone&&focus===2)draw('img','offerta_f745',56,251,860,412,0,15,900,431);
    else{
      draw('move',-15,37);draw('scale',.66,.66);scenePic('torre744');
      seated(1196,858,!gone);
      var x=gone?(focus===1?814:627):(focus===0?825:677);
      actBody('sigurd',x,901,528,1,0,false,false,actorSeed('sigurd'),false);
    }
    draw('restore');
  }
  tower.draw=function(p,button){
    vignette(p.focus,false);
    button('hurry',['Insisti','Press him'],1183,312,473,p.focus===0);
    button('slow',['Aspetta','Wait'],1183,453,473,p.focus===1);
    button('near',['Avvicinati','Step closer'],1183,594,473,p.focus===2);
  };
  tower.tap=function(p,id){
    if(id==='hurry')p.focus=0;
    if(id==='slow')p.focus=1;
    if(id==='near'){
      if(p.focus<1)return ['Lucius scuote la testa. «Lasciami un momento.»','Lucius shakes his head. “Give me a moment.”'];
      p.focus=2;
    }
  };
  tower.caption=function(p){
    return p.focus===2?['La chiave è piccola, consumata. Lucius la tiene sul palmo e mi guarda.',
      'The key is small and worn. Lucius holds it on his palm and looks at me.']:
      p.focus===1?['Aspetto. Il respiro di Lucius si calma. Mi fa cenno di avvicinarmi.',
        'I wait. His breathing eases. Lucius beckons me closer.']:
      p.focus===0?['«Allora?» Lucius non risponde. Guarda la sua gamba sinistra.',
        '“Well?” Lucius does not answer. He looks down at his left leg.']:
      ['Ha salito tutti quei gradini. Solo ora vedo quanto gli è costato.',
        'He climbed all those steps. Only now do I see what it cost him.'];
  };
  tower.hints=[['Osserva il suo respiro.','Watch his breathing.'],
    ['Dagli il tempo di riprendersi.','Give him time to recover.'],
    ['Aspetta il suo cenno, poi avvicinati.','Wait for his signal, then step closer.']];
  var farewell=well.draw;
  well.draw=function(p,button){
    if(p.focus===2)return farewell(p,button);
    vignette(p.focus,true);
    button('backstep',['Ripensa al rifiuto','Consider the refusal'],1183,312,473,p.focus===0);
    button('wait',['Resta un poco','Stay a while'],1183,453,473,p.focus===1);
    button('well',['Scendi al pozzo','Go to the well'],1183,594,473,false);
  };
  function hintFor(i,j,it,en){
    var c=storyData[i];c.steps[j].hint=scenes[c.id].tasks[j][2]=casePhrase(it,en);
  }
  hintFor(16,2,'Tocca la mano aperta di Lucius. Aspetta il suo cenno prima di avvicinarti.',
    'Tap Lucius’s open hand. Wait for his signal before you step closer.');
  hintFor(16,3,'Tocca le lastre piane alle spalle di Sigurd, prima dei gradini.',
    'Tap the flat stones behind Sigurd, just before the steps.');

  function begin(){
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);
  }
  function finish(){draw('restore');box(0,750,1500,3,0,gold);return true;}
  function plate(id,top){
    begin();
    // Seated poses, writing hands, and visible folds sometimes need
    // the whole 3:2 illustration. Never stretch it to fit the 2:1 frame.
    if(top===undefined)draw('img',id+'_f745',188,0,1125,750);
    else draw('img',id+'_f745',0,0,1500,750,0,top,900,450);
    return finish();
  }
  function show(id,cast,offset){
    begin();draw('move',0,-(offset===undefined?186:offset));scenePic(id);
    cast.forEach(function(a){
      actBody(a[0],a[1],a[2],a[3],a[4],0,false,voice()===a[0],actorSeed(a[0]),false);
    });
    return finish();
  }
  var previousPlate=showPlate6;
  showPlate6=function(i){
    if(i===4)return plate('offerta',0);
    return previousPlate(i);
  };
  var story=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;
    if(!d)return story();
    var k=d.step74||d.storyKey6,j=d.index;
    if(!k&&d.lines[0].join('>')===episode().intro.split('|')[0])k=S.id;
    switch(k){
      case 'c10':
        if(!j)return plate('cappucci',63);
        if(j===1)return show('presidio744',[['einar',557,895,465,1],['aila',1137,912,441,-1]]);
        return plate('pane');
      case 'c11':
        if(!j)return plate('accesso',13);
        if(j!==1)break;
        return show('archivio744',[['lucius',442,883,501,1],['einar',682,914,456,-1],['aila',939,893,444,-1]]);
      case 'c11s0':
        // Water arrives after the exchange on the register on both old and new saves.
        if(j<2||j>=5&&j<d.lines.length-1)return show('archivio744',[['lucius',442,883,501,1],['einar',682,914,456,-1],['aila',939,893,444,-1]]);
        if(j===d.lines.length-1)return plate('trave',0);
        break;
      case 'c11s5':
        if(j===2)return plate('pagine');
        if(j===3)return show('archivio744',[['lucius',442,883,501,1],['aila',692,914,448,-1],['fionn',939,893,437,-1]]);
        break;
      case 'c12s3':
        if(j===2)return show('appunti744',[['lucius',372,903,493,1],['einar',789,918,456,-1],['aila',1302,912,448,-1]]);
        break;
      case 'c12s4':
        if(j>=5)return plate('fossato',41);
        break;
      case 'c13s5':
        if(j>=3)return plate(j===5?'piega':'lettera');
        break;
      case 'c16':return plate('fibbia');
      case 'c16s0':return plate(j?'torre':'avvolge');
      case 'c16x0':return plate('sosta');
      case 'c16s2':return showPlate6(4);
      case 'c16s3':return plate('rifiuto');
      case 'c18s3':
        if(j<2)return show('magazzino744',[['aila',353,914,543,1],['einar',895,921,553,-1]]);
        if(j<6)return plate('yrsa');
        break;
      case 'c18s4':
        if(j>=6)return j===8?plate('svan',31):plate('mara',8);
        break;
      case 'c18s5':if(!j)return plate('saluto',39);break;
      case 'c19s1':
        if(!j)return plate('argento',0);
        if(j===1)return plate('consegna',0);
        if(j===2)return plate('marinaio',6);
        if(j===3)return plate('einar');
        if(j===4)return story();
        return show('scalo_f745',[['anna',679,918,633,1]]);
      case 'c19x0':return show('scalo_f745',[['anna',679,918,633,1]],44);
      case 'c19s4':
        if(j===1)return plate('glossa');
        if(j===2)return show('levante744',[['anna',865,916,584,1]]);
        break;
    }
    return story();
  };
})();
