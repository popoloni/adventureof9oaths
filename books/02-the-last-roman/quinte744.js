// One blocking plan per actual location. Legacy room IDs remain valid in saves.
// An observation exists only where the corresponding prop is on stage.
function secchio744(o){
  var hit=!!o.c10s4,x=hit?1010:1100,t=S.still6?0:(U.perform||0)*.001;
  oval(x,811,72,13,'#140e09a8');
  draw('save');draw('move',x-66,680);draw('scale',1.85,1.85);
  draw('cut',[2,10,5,3,13,1,16,10,55,10,59,1,66,1,69,7,68,19,64,68,59,72,12,72,7,68]);
  draw('img','cortile',0,0,72,73,1130,628,72,73);draw('restore');
  var h=hit?702:804;
  if(hit)oval(x,h,48,7,'#7896aa');
  for(var i=0;i<5;i++){
    var u=(t*1.27+.2*i)%1, y=347+u*u*(h-347);
    line([1010,y-9,1010,y+3],'#e1f4ffce',3);
  }
  for(var j=0;j<2;j++){
    var r=(t*2+j*.5)%1;
    oval(1010,h,5+(hit?32:44)*r,2+5*r,null,'#e1f4ffac',2);
  }
}
;(function(){
  var L=caseL,W=casePhrase;
  // Logical rooms for routing are deliberately unchanged. Paint from the
  // requested save, not the current screen, when drawing a slot thumbnail.
  function view(c,o){
    switch(c){
      case 3:return 'rimessa';
      case 4:return 'camera';
      case 7:return o.c07s0?'stalla':'oste';
      case 8:return o.c08s3?'luogo6a':o.c08s2?'varco':o.c08s1?'luogo6b':o.c08s0?'croce':'quercia745';
      case 9:return o.c09s1?'angolo':o.c09s0?'rovine':'cenere';
      case 10:return o.c10s3?'corte':'presidio';
      case 11:return o.c11s0&&!o.c11s5?'allagato':'archivio';
      case 12:return 'appunti';
      case 13:return o.c13s2&&!o.c13s4?'pozzo':'sigilli';
      case 14:return 'banco';
      case 15:return 'reliquie';
      case 16:return o.c16s0?'torre':'archivio';
      case 17:return o.c17s3?'archivio':'aldred';
      case 18:return o.c18s4?'corte':o.c18s3?'torre':'magazzino';
      case 19:return o.c19s3?'carta':o.c19s1?'scalo':'rosso';
    }
  }
  function asset(v){return ['luogo6a','luogo6b','quercia745'].includes(v)?v:v==='reliquie'?'reliquie745':v+'744';}
  function here(){return view(page().ch,S.flags);}
  function close(v){return v==='oste'||v==='carta';}
  // Rectangles are centred on the drawing. Inset approach coordinates
  // keep a hand, face or lamp from being covered by the protagonist.
  var points={
    c03s0:[1252,578,184,141,947,873],c03s1:[1283,592,407,195,752,879],
    c03s2:[935,802,206,140,764,891],c03x0:[328,416,561,315,654,836],
    c04s0:[1309,659,341,216,1037,871],c04s2:[1287,501,220,192,1037,871],
    c04s3:[232,459,255,503,351,877],c04x0:[1063,510,104,371,899,853],
    c07s0:[1022,570,197,225],c07s1:[1042,411,400,327,739,886],
    c07s2:[1042,484,395,289,739,886],c07s3:[1321,696,338,218,1010,900],
    c07x0:[772,381,304,445,675,866],
    c08s1:[1147,355,377,349,865,869],c08s2:[1118,587,293,179,899,886],
    c08s3:[1059,527,384,247,663,900],
    c09s0:[794,597,367,185,603,888],c09s2:[1175,421,171,139,728,905],
    c09s3:[660,711,262,182,505,918],c09s4:[1175,438,158,143,744,913],
    c09s5:[689,713,247,165,510,918],
    c10s2:[332,633,199,147,602,881],c10s4:[1100,749,166,171,922,890],
    c11s0:[186,483,298,213,479,891],c11s1:[600,727,272,192,750,916],
    c11s3:[1231,460,315,168,944,923],c11x0:[459,534,250,169,708,885],
    c12s1:[1076,566,199,125,772,912],c12s3:[837,556,192,144,645,897],
    c12x0:[622,565,163,127,566,895],
    c13s0:[833,631,264,122,687,911],c13s1:[839,574,315,173,637,910],
    c13s3:[1296,714,159,153,1001,893],c13x0:[759,631,93,105,642,912],
    c14s1:[218,725,229,136,438,872],c14s2:[819,633,742,146,555,876],
    c14s3:[1153,623,168,143,911,895],c14x0:[435,602,155,122,367,892],
    c15s0:[1149,453,259,178,947,917],c15s1:[670,529,211,137,905,930],
    c15s3:[1150,463,221,162,929,914],c15s4:[1143,492,224,155,933,916],
    c16s0:[1155,618,183,135,682,908],c16s2:[1073,562,167,168,802,892],
    c16s3:[585,797,204,173,593,898],c16s4:[392,620,237,304,558,898],
    c16x0:[1302,544,237,129,883,854],
    c17s1:[687,686,167,134,511,898],c17s4:[1206,597,367,151,953,904],
    c17x0:[197,530,283,150,463,855],
    c18s0:[722,388,190,152,558,870],c18s1:[935,598,232,181,675,871],
    c18s3:[1291,464,183,156,820,908],c18s5:[226,504,408,417,431,851],
    c19s0:[1394,666,183,146,1155,906],c19s1:[650,548,364,601,884,918],
    c19s2:[1398,672,135,136,1210,922],c19s3:[1228,622,176,179,969,902],
    c19s4:[1055,523,727,657],c19x0:[901,172,140,157,814,887]
  };
  function visible(k){
    switch(k){
      case 'c14x0':return !f('c14s0');
      case 'c07x0':return f('c07s0');
      case 'c11x0':return f('c11s0');
      case 'c13x0':return f('c13s0')&&!f('c13s2');
      case 'c16x0':return f('c16s0');
      case 'c17x0':return !f('c17s3');
      case 'c19x0':return f('c19s1')&&!f('c19s3');
    }
    return true;
  }
  var previousPoint=objectPoint,previousPlace=placeObject;
  objectPoint=function(a){return points[a.flag]?points[a.flag].slice(0,2):previousPoint(a);};
  placeObject=function(a,live){
    var p=points[a.flag];
    if(!p||restoringChoice)return previousPlace(a,live);
    var extra=a.kind==='*',resume=S.resume&&(S.resume.walk||S.resume.reach);
    var pending=S.resume&&S.resume.choice;
    var menu=pending&&pending.source&&pending.source.kind==='objects'&&Array.isArray(pending.options)&&
      pending.options.some(function(row){return Array.isArray(row)&&row[0]===a.label;});
    if(!(live||menu||extra&&visible(a.flag))&&(!resume||resume.id!==a.id))return;
    h(a.id,a.label,p[0],p[1],p[2],p[3],interactable(a.label,a,live||extra),live?a.need:'');
    var q=building[building.length-1];q.entry=a;
    if(p.length===6)q.stance72=p.slice(4);
    else q.overlay72=true;
  };
  var hints={
    c03s0:['Tre sassi sono sul tavolo da lavoro a destra, accanto allo scafo di Leif.','Three pebbles rest on the workbench on the right, by Leif’s hull.'],
    c03s1:['Scegli i sassi nella borsa e tocca il piano di legno a destra. Il bordo sarà la costa.','Choose the pebbles in the bag and touch the wooden tabletop on the right. Its edge stands for the coast.'],
    c03s2:['Il tavolo finisce troppo presto. Metti il terzo sasso sulle assi davanti al tavolo.','The table is too short. Set the third pebble on the floorboards in front of it.'],
    c04s0:['Apri la cassa di legno sotto la finestra, a destra della spada.','Open the chest under the window, to the right of the sword.'],
    c04s2:['Tocca la pila di tuniche sulla cassa per lasciarne due a casa.','Tap the tunics on the chest to leave two behind.'],
    c04s3:['Esci dalla porta ad arco a sinistra. Einar ti aspetta nella sala.','Leave by the arch on the left. Einar is waiting in the hall.'],
    c07s0:['La pedina è nella mano aperta del mercante, accanto al pollice.','Take the piece from the merchant’s open hand, near his thumb.'],
    c08s1:['Tocca la croce incisa nel masso a destra del sentiero.','Touch the cross carved into the boulder to the right of the path.'],
    c08s2:['All’ansa tocca la corrente a destra del masso. Guarda dove vanno le foglie.','At the bend touch the current to the right of the boulder. Watch the leaves.'],
    c09s0:['Cerca la lastra annerita sotto l’arco, vicino ai cocci.','Look for the blackened slab under the arch, beside the broken bowl.'],
    c09s2:['Aila ha posato la tavoletta sul muretto a destra.','Aila set the wax tablet on the low wall on the right.'],
    c09s3:['Scegli la tavoletta e tocca la curva argentea dei due rivoli nel prato.','Select the tablet and tap the silver bend of the twin streams in the grass.'],
    c09s4:['Prendi la lama che Aila ha lasciato sulla pietra, sopra la curva.','Pick up the blade Aila left on the stone above the bend.'],
    c09s5:['Usa la lama sulla zolla fra le pietre e il gomito dei rivoli.','Use the blade on the turf between the stones and the bend in the water.'],
    c10s2:['La striscia copiata dal mantello è sul tavolo di sinistra.','The strip copied from the cloak lies on the table at left.'],
    c11s0:['Apri il grande libro sul leggio a sinistra della scala.','Open the large book on the stand to the left of the stairs.'],
    c11s1:['Segui la crepa bagnata fra le lastre davanti alla scala.','Trace the wet crack in the paving by the stairs.'],
    c11s3:['Scegli le pergamene chiare sul tavolo a destra.','Choose the pale sheets on the table at right.'],
    c12s3:['A destra, sul tavolo di Astrid, tocca la cera accanto al foglio.','Touch the wax tablet beside the parchment on Astrid’s desk at right.'],
    c13s3:['Prendi il panno che Mara ha lasciato vicino al secchio del pozzo.','Take the cloth Mara left beside the bucket at the well.'],
    c14s1:['Cerca il mucchietto di sassi ai piedi del muro, a sinistra della panca.','Look for the pebbles at the foot of the wall, left of the bench.'],
    c14s2:['Scegli i sassi e tocca il ripiano di pietra lungo il muro.','Select the pebbles and tap the stone bench against the wall.'],
    c14s3:['Apri il borsello sulla panca a destra. C’è ancora la pedina del mercante.','Open the pouch on the right of the bench. The merchant’s piece is still there.'],
    c15s0:['Leggi la tavoletta sul leggio di destra prima di toccare la lama.','Read the tablet on the stand at right before touching the blade.'],
    c15s1:['Tocca l’impugnatura chiara del coltello sul piedistallo di pietra.','Touch the pale knife handle on the stone pedestal.'],
    c15s3:['Apri il registro sul leggio di destra. Conserva una copia della pagina nella borsa.','Open the register on the stand at right. Keep a copy of the page in your bag.'],
    c15s4:['Seleziona l’inventario e confrontalo con il foglio emerso sul leggio.','Select the inventory and compare it with the note uncovered on the stand.'],
    c16s0:['La fibbia di bronzo è sul panno chiaro, sul tavolo di destra.','The bronze buckle is on a pale cloth on the desk at right.'],
    c16s2:['Tocca la chiave che Lucius ti porge sulla muraglia.','Tap the key Lucius holds out on the rampart.'],
    c16s4:['Tocca i gradini a sinistra che scendono al pozzo.','Tap the steps on the left leading down to the well.'],
    c17s1:['Raccogli l’argento dal gradino davanti al cancello del mercato.','Pick up the silver on the step before the market gate.'],
    c17s4:['Guarda i nodi sulla carta, sul tavolo di destra.','Look at the knots across the map on the table at right.'],
    c18s1:['Prendi lo straccio dal baule subito a destra del leggio.','Take the rag from the chest just right of the lectern.'],
    c18s3:['Scegli l’involto e riponilo fra le provviste nella cassa sotto le candele.','Choose the bundle and put it with the supplies in the crate under the candles.'],
    c18s5:['Svan ti aspetta fuori. Attraversa il grande cancello a sinistra.','Svan is outside. Walk through the large gate on the left.'],
    c19s0:['I due pezzi d’argento sono accanto alla borsa sul banco di destra.','The two pieces of silver are by the purse on the bench at right.'],
    c19s1:['Seleziona i due pezzi nella borsa e pagali al capitano davanti alla nave rossa.','Select the two pieces and give them to the captain by the red ship.'],
    c19s2:['Prendi l’ago accanto al filo sul banco a destra del bambino.','Take the needle beside the thread on the bench to the right of the child.']
  };
  var labels={
    c14s3:['Borsello di Fionn','Fionn’s pouch'],
    c18s3:['Cassa delle provviste','Supply crate'],
    c19s1:['Capitano della nave rossa','Captain of the red ship']
  };
  var goals={
    c15s3:['Copia la pagina dell’inventario','Copy the inventory page'],
    c14s2:['Allinea i sassi sulla panca','Line up the stones on the bench'],
    c14s3:['Riprendi la pedina','Retrieve the playing piece'],
    c15s1:['Tocca il manico d’osso','Touch the bone handle'],
    c18s3:['Nascondi l’involto nella cassa','Hide the bundle in the crate'],
    c19s1:['Paga il capitano','Pay the captain']
  };
  storyData.forEach(function(c){
    c.steps.forEach(function(a,i){
      var k=a.flag;
      if(labels[k])a.label=W.apply(null,labels[k]);
      if(hints[k])a.hint=scenes[c.id].tasks[i][2]=W.apply(null,hints[k]);
      if(goals[k])a.goal=scenes[c.id].tasks[i][1]=W.apply(null,goals[k]);
    });
  });
  // Choose the starting mark of each new set independently from
  // the old room. Do not reposition players who reopen their own save.
  var stand=settleFeet;
  settleFeet=function(spawn){
    stand(spawn);
    var mark={rimessa:692,camera:417,stalla:539,quercia745:663,cenere:617,presidio:537,
      archivio:page().ch===16?663:570,appunti:658,sigilli:596,banco:806,
      reliquie:914,aldred:605,magazzino:533,rosso:935}[here()];
    if(spawn&&mark){if(here()==='reliquie')S.y=923;S.x=mark;S.facing=mark>790?-1:1;}
  };
  // Only characters still in the scene can speak. Preserve queued
  // interactions when migrating an older save taken during a walk.
  function pending(q){
    return S.resume&&[S.resume.walk,S.resume.reach].some(function(r){return r&&r.id===q.id;});
  }
  // Stage cuts: put the hero between the actors, away from the newly
  // revealed clue. The mark is applied just once, never during reload.
  var advanceSet=mark;
  mark=function(flag,memo){
    var start={c07s0:[642,881],c08s0:[707,895],c08s1:[667,893],c08s2:[647,893],
      c08s3:[621,880],c09s0:[629,870],c09s1:[611,899],c10s3:[435,873],
      c11s0:[573,917],c13s2:[548,889],c13s4:[656,903],c15s2:[924,925],
      c16s0:[628,898],c17s3:[566,910],c18s3:[785,917],c18s4:[490,918],
      c19s1:[684,916]}[flag];
    var move=start&&!f(flag);
    advanceSet(flag,memo);
    if(move){S.x=start[0];S.y=start[1];settleFeet(false);}
  };
  var gallery=scenes.c15.setup;
  scenes.c15.setup=function(){
    gallery();
    var q=building.find(function(q){return q.actor==='sigurd';});
    if(q)q.stance72=[955,905];
  };
  var court=scenes.c10.setup;
  scenes.c10.setup=function(){
    court();
    if(f('c10s3')&&!restoringChoice)
      building=building.filter(function(q){return !q.actor||q.actor==='lucius'||pending(q);});
  };
  var port=scenes.c19.setup;
  scenes.c19.setup=function(){
    port();
    var q=building.find(function(q){return q.id==='c19s1';});
    if(!q||restoringChoice||!f('c19s0'))return;
    h('redShip744',q.title,211,497,401,469,q.action,q.need);
    building[building.length-1].stance72=[490,908];
  };
  // The race is over. Only Sigurd is throwing pebbles from the landing.
  var quay=scenes.c01.setup;
  scenes.c01.setup=function(){
    quay();
    if(f('c01s3')&&!restoringChoice){
      building=building.filter(function(q){return !q.actor||q.actor==='sigurd'||S.resume&&[S.resume.walk,S.resume.reach].some(function(r){return r&&r.id===q.id;});});
    }
  };
  // Keep the correct casting on the near side of tables and in front
  // of gateways. These same coordinates are used for conversational hits.
  var castAt=castPoints;
  castPoints=function(n){
    var a={
      rimessa:[[420,875],[965,884]],camera:[[733,895]],
      quercia745:[[403,840],[918,863],[1173,894]],luogo6b:[[280,842],[500,896],[1356,889]],croce:[[242,898],[499,874],[946,903]],
      varco:[[230,845],[458,874],[883,933]],luogo6a:[[328,805],[905,839],[1116,915]],
      cenere:[[254,884],[1102,922],[1363,932]],rovine:[[294,883],[933,856],[1241,902]],
      angolo:[[297,871],[1040,896],[1367,904]],presidio:[[742,847],[1171,827],[1359,903]],
      corte:page().ch===10?[[727,856],[331,864],[1350,888]]:[[741,873],[1054,843]],
      archivio:page().ch===16?[[430,846]]:page().ch===17?[[409,858],[724,890],[937,872]]:[[346,856],[799,879],[986,896]],
      allagato:[[351,876],[818,923],[1040,911]],appunti:[[369,898],[1301,928]],
      sigilli:[[342,880],[1176,895]],pozzo:[[359,885],[717,928]],
      banco:[[1358,907]],reliquie:[[164,885],[385,934],[1371,897]],
      torre:page().ch===16?[[917,868]]:[[502,881],[1046,865]],
      aldred:[[352,873],[1011,874],[1265,904]],magazzino:[[336,888],[1111,925]]
    }[here()];
    return a&&a.length===n?a:castAt(n);
  };
  // A wider walking lane for each staging. In the archive the old desk
  // mask belonged to the House, and used to redraw the wrong tabletop.
  var oldMesh=navigationMesh;
  navigationMesh=function(){
    var mesh=oldMesh();
    if(!S||!scenes[S.id])return mesh;
    var bounds={rimessa:[332,828,1001],camera:[162,861,1380],stalla:[185,797,1056],
      croce:[202,842,1010],quercia745:[312,819,1277],luogo6b:[298,823,1260],luogo6a:[248,790,1200],varco:[188,825,989],
      cenere:[140,850,1370],rovine:[155,776,1355],angolo:[205,838,1398],
      presidio:[447,811,1384],corte:[125,792,1391],archivio:[326,827,989],
      allagato:[210,855,1243],appunti:[330,891,1360],sigilli:[189,860,1374],
      pozzo:[163,858,1308],banco:[130,835,1373],reliquie:[148,865,1380],
      torre:[362,807,1088],aldred:[310,828,1345],magazzino:[174,856,1154],
      rosso:[469,875,1188],scalo:[222,850,961]}[here()];
    if(!bounds)return mesh;
    mesh.areas=[navRect(bounds[0],bounds[1],bounds[2],940)];
    mesh.masks=[];mesh.blocked=[];
    return mesh;
  };
  var oldWeather=atmosphere;
  atmosphere=function(front){
    if(!S||!scenes[S.id]||!here())return oldWeather(front);
    // Rain belongs only to open skies. Do not leak old firelight or sea
    // glints through the new rooms, tables, faces or the pier.
    if(front||S.still6)return;
    var v=here(),t=(U.perform||0)*.001;
    if(v==='cenere'||v==='angolo'||v==='rovine'||v==='corte'&&page().ch===10){
      for(var i=0;i<32;i++){
        var y=(t*537+i*219.3)%1050,x=(1783+i*427.1-y*.26)%1536;
        line([x,y-23,x-6,y],'#bed9eb56',1.8);
      }
    }
    if(v==='reliquie'&&f('c15s1')&&!f('c15s2'))
      oval(731,524,88+Math.sin(t*2)*9,20,'#f4d39629');
  };
  atmosphere.cueFor=oldWeather.cueFor;
  function inset(sheet,sx,sy,sw,sh,x,y,w,h){
    box(x-6,y-6,w+12,h+12,14,ink,gold,3);
    draw('save');draw('clip',x,y,w,h,10);
    draw('img',sheet,x,y,w,h,sx,sy,sw,sh);draw('restore');
  }
  function paper(x,y,w){icon('carta',x,y,w);}
  function roll(x,y,w){icon('panno',x,y,w);}
  function peb(x,y,w){icon('sasso',x,y,w);}
  function set(v,c,o){
    scenePic(asset(v));
    switch(v){
      case 'rimessa':
        if(o.c03s1){
          peb(1190,551,46);peb(o.c03s3?1261:1333,603,51);
          if(o.c03s3)icon('legno',1210,608,34);
          if(o.c03s2)peb(935,802,63);
          else{oval(936,800,50,16,'#e1bd7635','#ffe6aec4',3);peb(1407,623,46);}
        }
        break;
      case 'camera':
        if(o.c04s0)for(var j=0;j<(o.c04s2?2:4);j++)
          draw('img','oggetti',1231+(j%2?7:0),502-j*26,114,106,372,16,347,347);
        break;
      case 'stalla':
        if(!o.c07s1)inset('piena74',767,2,483,496,867,241,356,366);
        else if(!o.c07s2){
          inset('piena74',771,11,490,405,854,258,375,310);
          icon('itemc07s2',1042,484,252);
        }
        break;
      case 'corte':
        if(c===10)secchio744(o);
        break;
      case 'appunti':
        if(!o.c12s1)paper(1076,562,109);
        if(!o.c12s3)icon('cera',837,548,116);
        break;
      case 'banco':
        if(!o.c14s0)icon('cera',435,603,122);
        if(o.c14s2)for(var i=0;i<11;i++)peb(487+i*51,627+(i%2)*4,36);
        if(!o.c14s3)icon('sacca',1154,594,111);
        break;
      case 'reliquie':
        if(!o.c15s0)icon('cera',1151,452,146);
        if(o.c15s3)paper(1140,483,131);
        break;
      case 'torre':
        if(c===16&&!o.c16s3)icon('chiave',1058,552,122);
        break;
      case 'archivio':
        if(c===16){roll(1155,618,122);icon('anello',1154,598,94);}
        if(c===17)draw('img','nodi744',1033,543,345,134,26,124,831,388);
        break;
      case 'magazzino':
        if(o.c18s0)draw('img','magazzino744',658,324,121,125,179,161,42,38);
        if(o.c18s1)draw('img','cassa6',734,477,440,322);
        if(!o.c18s3)icon('sacca',1291,464,108);
        else icon('itemc18s2',1291,464,96);
        break;
    }
  }
  var previousRoom=drawRoom;
  drawRoom=function(id,ch,flags){
    var live=ch===undefined,c=live?page().ch:ch,o=live?S.flags:(flags||{}),v=view(c,o);
    if(!v||!storyData[c]||id!==storyData[c].room)return previousRoom(id,ch,flags);
    set(v,c,o);
  };
  var previousStage=scenery;
  function active(p){
    return p.find(function(q){return q.id===currentStep().id;});
  }
  function glint(q){
    if(!q||S.assist==='classic'||U.talk||U.panel||U.choices)return;
    var time=S.still6?455:(U.perform||0)%3900;
    if(time<1120)star(q.mx+Math.min(q.w*.24,42),q.my-Math.min(q.h*.24,52),14*Math.sin(Math.PI*time/1120),'#fff2bb');
  }
  // These are recognisable pieces of the painting, not icons to draw
  // a second time over the real document, handle or coin.
  var embedded=['c07s0','c07s2','c11s3','c12s3','c14s1','c14s3','c15s3','c18s0','c18s1'];
  scenery=function(){
    var v=here();if(!v)return previousStage();
    var p=places(),q=active(p);
    drawRoom(episode().room);atmosphere(false);
    if(!close(v)){
      if(U.walk){oval(U.walk.x,U.walk.y,21,10,null,'#ffecbbb3',3);oval(U.walk.x,U.walk.y,4,3,gold);}
      var people=p.filter(function(a){return a.actor;});
      people.push({foot:S.y});orientCast(people);maskFurniture(people);
    }
    p.forEach(function(a){
      var e=a.entry;
      if(!e||!e.take||embedded.includes(e.flag))return;
      icon(e.take,a.mx,a.my,e.flag==='c03s0'?137:e.flag==='c09s2'?164:e.flag==='c09s4'?139:e.flag==='c10s2'?122:98);
    });
    if(q&&!q.actor)glint(q);
    atmosphere(true);
  };
  var prevInspect=inspect;
  inspect=function(x,y){
    if(close(here())&&!hits(x,y).length){note(tr(task()[1]),1900);return;}
    return prevInspect(x,y);
  };
})();
