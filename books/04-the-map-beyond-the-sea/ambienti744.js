// The map beyond the sea · physical sets for Book IV. Chapter and flag
// identifiers are unchanged, including in chapter snapshots and old saves.
// Every view specifies a hero entrance, cast in story order (0 = offstage),
// nominal height on the near floor, its back edge and any lateral limits.
var mapIV744=(function(){
 var sets={
   inizio_0:  [817,[0],566,856,180,1320],
   inizio_1:  [724,[938,1167,1378],424,854],
   inizio_2:  [577,[877,1108],415,767],
   svolte_3:  [516,[798,1098],394,840],
   inizio_3:  [697,[178,964,1226],386,835],
   svolte_0:  [589,[394,1179,1388],390,848],
   mercanti_1:[638,[1095,366,1300],436,877],
   mercanti_2:[205,[610,1007,1230],396,805],
   mercanti_3:[425,[623,936,1339],414,895],
   studio_0:  [818,[1022,391,1364],422,881],
   studio_1:  [716,[943,495],395,831],
   studio_2:  [558,[811,337,130],393,832],
   svolte_1:  [586,[228,809,1201],391,840],
   studio_3:  [548,[824,1055,0],394,815],
   ritorno_0: [582,[898],394,832],
   ritorno_1: [568,[837],394,834],
   ritorno_2: [664,[146,391,1398],393,833],
   lotta_0:   [906,[362,637,0],463,868],
   lotta_1:   [1022,[412,739,0],455,893],
   lotta_2:   [967,[345,630,0],410,794],
   lotta_3:   [878,[654,1131,395],425,840],
   ritorno_3: [861,[1079,646,1311],408,910],
   prove_0:   [569,[827,323],401,867],
   prove_1:   [516,[768,993,1396],400,822],
   adunanza_0:   [610,[790,970,1150],394,795],
   prove_3:   [630,[898,1143,1355],395,842],
   viaggio_1: [675,[0,919,1170],388,844],
   adunanza_1:   [709,[957,1186,458],409,791],
   adunanza_2:   [709,[957,1186,458],409,791],
   thing_3:   [594,[814,1096,0],422,842]
 };
 function view(i,o){
   switch(i){
    case 0:return 'inizio_0';
    case 1:return 'inizio_1';
    case 2:return o.c02s3?'svolte_3':'inizio_2';
    case 3:return o.c03s2?'svolte_0':'inizio_3';
    case 4:return 'mercanti_1';
    case 5:return 'mercanti_2';
    case 6:return 'mercanti_3';
    case 7:return 'studio_0';
    case 8:return 'studio_1';
    case 9:return 'studio_2';
    case 10:return o.c10s3?'studio_3':'svolte_1';
    case 11:return o.c11s0?'ritorno_1':'ritorno_0';
    case 12:return 'ritorno_2';
    case 13:return o.c13s4?'lotta_3':o.c13s3?'lotta_2':o.c13s1?'lotta_1':'lotta_0';
    case 14:return 'ritorno_3';
    case 15:return 'prove_0';
    case 16:return 'prove_1';
    case 17:return 'adunanza_0';
    case 18:return o.c18s4?'viaggio_1':'prove_3';
    case 19:return o.c19s3?'thing_3':o.c19s2?'adunanza_2':'adunanza_1';
   }
 }
 // The central point belongs to the pictured object. The last two values
 // allow a finger-sized target on a small detail, or the whole of a door.
 var targets={
   c00s0:[175,551,308,268],c00x0:[436,779,190,139],c00s3:[1268,551,266,126],
   c01s0:[177,590,329,139],c01s1:[474,587,244,131],c01s4:[1218,195,521,255],
   c02s0:[207,292,231,236],c02s1:[206,543,145,306],c02s3:[1266,459,307,397],
   c03s0:[411,334,174,174],c03s2:[1318,379,264,398],c03s3:[991,682,166,113],c03s4:[252,417,374,383],
   c04s1:[861,584,134,116],c04s2:[1410,565,163,165],c04x0:[183,369,297,577],
   c05s0:[456,667,269,143],c05s1:[796,643,248,172],c05s2:[1414,494,139,513],c05s3:[815,586,215,189],
   c06s0:[207,519,242,196],c06s1:[755,649,204,147],c06s2:[1111,654,320,177],
   c07s1:[1243,204,442,175],c07s3:[615,554,167,105],c07s4:[1266,421,171,234],c07s5:[781,554,156,111],c07x1:[184,671,319,222],
   c08s0:[173,552,144,122],c08s1:[1377,397,173,141],c08s2:[351,548,139,135],c08s3:[1187,501,292,189],
   c09s0:[1085,511,148,128],c09s1:[1315,505,166,139],c09s2:[1235,545,342,132],
   c10s1:[896,600,567,302],c10x0:[1359,832,180,118],c10s5:[1270,516,179,128],
   c11s0:[1167,532,152,119],c11s1:[1343,546,153,131],c11x0:[328,337,341,201],
   c12s0:[1044,509,156,157],c12s1:[1196,514,142,164],c12x0:[889,515,138,169],
   c13s0:[1252,527,188,128],c13s1:[1346,517,121,174],c13s3:[895,272,265,233],c13s4:[1345,553,231,235],c13x1:[142,671,241,245],
   c14s1:[157,568,221,154],c14s3:[1340,362,239,421],c14s4:[339,568,201,146],
   c15s0:[1432,557,129,130],c15s1:[1134,388,333,260],c15s3:[1302,343,213,194],c15x0:[217,441,225,222],
   c16s0:[235,523,205,121],c16s1:[235,523,227,144],c16s2:[235,523,226,137],c16s5:[1201,574,252,268],
   c17s0:[141,505,275,225],c17s2:[1287,448,205,172],c17s3:[1425,507,137,123],c17s5:[1425,507,145,143],c17x1:[986,560,238,172],
   c18s0:[128,508,251,146],c18s1:[376,504,188,121],c18x0:[59,361,115,157],
   c19s2:[338,343,127,164],c19s3:[1370,408,170,153],c19s5:[219,385,306,416],c19x0:[1237,413,97,100]
 };
 // Some nonessential sights can only be examined before leaving a place.
 var local={c00x0:'inizio_0',c10x0:'svolte_1',c11x0:'ritorno_0',c13x1:'lotta_0 lotta_1',c18x0:'prove_3',c19x0:'adunanza_1 adunanza_2'};
 function stage(){return view(page().ch,S.flags);}
 // After the two painted close-ups the same room is framed more tightly
 // around the desk. Keep Shen on the window side, away from the paper.
 var writingCorner=[914,[570],612,856,180,1320];
 function desk(){return S.id==='c00'&&f('c00s2');}
 function set(){return desk()?writingCorner:sets[stage()];}
 function target(a){
   return a.flag==='c00x0'&&desk()?[128,787,220,122]:targets[a.flag];
 }
 function pending(a){
   var r=S.resume||{},m=r.choice;
   return [r.walk,r.reach].some(function(w){return w&&w.id===a.id;})||
     m&&m.source&&m.source.kind==='objects'&&Array.isArray(m.options)&&m.options.some(function(row){return row[0]===a.label;});
 }
 // Rebuild pending choices against the new set first. A 7.4 save may
 // instead point to the former location of two overlapping hotspots.
 var oldLayout=false,reopen=restoreChoice;
 restoreChoice=function(c){
   reopen(c);
   if(!U.choices&&c.source&&c.source.kind==="objects"){
     oldLayout=true;try{reopen(c);}finally{oldLayout=false;}
   }
 };
 var oldPoint=objectPoint,oldPlace=placeObject,oldSlots=castPoints,oldDirect=directPlaces;
 objectPoint=function(a){
   var p=target(a);
   return !p||oldLayout?oldPoint(a):p.slice(0,2);
 };
 placeObject=function(a,live){
   var p=target(a),key=a.flag,optional=a.kind==='*';
   if(!p||oldLayout)return oldPlace(a,live);
   var inset=S.id==='c13'&&(f('c13s2')&&!f('c13s3'))||S.id==='c10'&&f('c10s0')&&!f('c10s1');
   var here=optional?(!inset&&(!local[key]||local[key].split(' ').includes(stage()))):
    live||key==='c07s4'||key==='c01s1'||key==='c18s1'||key==='c05s2'||key==='c02s3';
   if(!here&&!pending(a))return;
   h(a.id,a.label,p[0],p[1],p[2],p[3],interactable(a.label,a,live||optional),live?a.need:'');
   var q=building[building.length-1];q.entry=a;q.py=907;
   if(inset)q.overlay72=true;
 };
 castPoints=function(n){
   if(oldLayout||!set())return oldSlots(n);
   var base=Math.max(851,set()[3]+6);
   return set()[1].map(function(x,i){return [x||690,base+(i%2)*18];});
 };
 directPlaces=function(group){
   if(oldLayout||S.id!=='c02')oldDirect(group);
   if(oldLayout||!set())return;
   for(var i=group.length-1;i>=0;i--){
     var q=group[i];if(!q.actor)continue;
     if((S.id==='c13'&&(f('c13s2')&&!f('c13s3'))||S.id==='c10'&&f('c10s0')&&!f('c10s1'))&&!pending(q)){
       group.splice(i,1);continue;
     }
     var k=episode().npc.indexOf(q.actor);
     if(k>=0&&!set()[1][k]&&!pending(q)&&!(q.dialogue&&available(q.dialogue)&&episode().steps.includes(q.dialogue)))group.splice(i,1);
   }
 };
 var height=actorHeight,oldMesh=navigationMesh,stand=settleFeet,record=mark;
 actorHeight=function(id,y,room){
   if(oldLayout||room||!S||!page()||!set())return height(id,y,room);
   return set()[2]*(id==='yuebambina'?.80:id==='sigurd'?1.052:id==='shen'?1.018:1)*(1+(y-870)*.00115);
 };
 navigationMesh=function(){
   if(!S||!page()||!set())return oldMesh();
   var a=set(),mesh={areas:[navRect(a[4]||108,a[3],a[5]||1401,940)],blocked:[],masks:[]};
   if(stage()==='inizio_2'){
     var door=navRect(130,666,314,767);
     (f('c02s1')?mesh.areas:mesh.blocked).push(door);
   }
   return mesh;
 };
 function enterSet(){S.x=set()[0];S.y=Math.max(909,set()[3]+24);S.facing=S.x>790?-1:1;}
 settleFeet=function(spawn){
   stand(spawn);
   // Old chapter starts and the two old desk stances predate Shen's move.
   var former=S.id==='c00'&&!(S.resume&&S.resume.walk)&&
     (S.x===731&&S.y===909||desk()&&S.x===775&&S.y===883);
   if((spawn||former)&&set())enterSet();
 };
 var facing=faceSpeaker;
 faceSpeaker=function(points){
   if(desk()&&f('c00s3')&&!U.talk&&!U.walk&&!U.reach){
     var shen=points.find(function(q){return q.actor==='shen';});
     if(shen)return shen.mx<S.x?-1:1;
   }
   return facing(points);
 };
 mark=function(k,memo){
   var before=stage();record(k,memo);
   if(stage()!==before||k==='c00s2'||k==='c14s3'){
     enterSet();settleFeet(false);
   }
 };
 return {view:view,stage:stage,sets:sets,targets:targets};
})();
// Approaching a desk should never obscure the evidence that will be
// examined next, or put feet on another speaker. Apply the same rule to
// a resumed reach; all projected candidates are on connected walk lanes.
(function(){
 var approach=floorApproach;
 var clear={
   inizio_0:[174,436,1268],inizio_1:[177,474],inizio_2:[207,1266],inizio_3:[411,1318],
   svolte_0:[251,991],mercanti_1:[861,1410],mercanti_2:[456,796,1414],mercanti_3:[207,755,1111],
   studio_0:[184,615,781,1266],studio_1:[173,351,1187,1377],studio_2:[1085,1235,1315],
   svolte_1:[1058],studio_3:[1270],ritorno_0:[1167],ritorno_1:[1343],ritorno_2:[1044,1196],
   lotta_0:[142,1346],lotta_1:[142,1337],lotta_2:[1345],ritorno_3:[157,339],
   prove_0:[1432,1134],prove_1:[235,1201],adunanza_0:[140,1287,1425],prove_3:[128,353,376],
   adunanza_1:[338,1328],adunanza_2:[1328],thing_3:[219]
 };
 floorApproach=function(areas,w){
   var v=mapIV744.stage(),objects=clear[v];
   if(!objects||!w.obj||w.obj.loose||w.obj.id.indexOf('place:')===0)return approach(areas,w);
   if(v==='inizio_0'){
     // Keep the taller figures clear of one another and of the sheet.
     if(w.obj.actor==='shen')return navClosest(areas,{x:901,y:898});
     if(w.obj.id==='c00s3')return navClosest(areas,{x:1015,y:875});
   }
   var actors=places().filter(function(q){return q.actor;});
   var guests={inizio_3:452,svolte_1:399,ritorno_3:452,adunanza_0:416};
   if(guests[v])actors.push({mx:guests[v]});
   var goal=navClosest(areas,w);
   function cost(x){
     var loss=Math.abs(x-w.x);
     actors.forEach(function(a){loss+=Math.max(0,148-Math.abs(x-a.mx))*100000;});
     objects.forEach(function(a,i){
       var clearance=i===0&&S.room==='archivio'?145:99;
       loss+=Math.max(0,clearance-Math.abs(x-a))*(i===0?160:26);
     });
     return loss;
   }
   var m=cost(goal.x);
   if(m===0)return goal;
   areas.forEach(function(a){
     if(goal.y<a.y||goal.y>a.y+a.h)return;
     for(var x=a.x;x<=a.x+a.w;x+=4){
       var score=cost(x);
       if(score<m){goal.x=x;m=score;}
     }
   });
   return goal;
 };
})();
