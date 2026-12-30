// II · Every tableau uses the saved speech cursor. A skip commits only the
// original action. Paint, previews and exploration never transfer ownership.
;(function(){
 var word=casePhrase, L=caseL, coast='romano74', family='famiglia74';
 function tile(sheet,n,x,y,w,h,top){
   draw('img',sheet,x,y,w,h,n%2*627+4,Math.floor(n/2)*418+4+(top||0),619,top===undefined?410:310);
 }
 function plate(sheet,n,top){
   box(0,0,1500,1000,0,'#071926');
   tile(sheet,n,0,0,1500,750,top);box(0,750,1500,3,0,gold);return true;
 }
 function point(n,x,y,w){
   var p=[[109,24,294,477],[550,80,427,361],[1045,111,477,298],[34,570,432,397]][n];
   draw('img','fidchell74',x-w/2,y-w*p[3]/p[2]/2,w,w*p[3]/p[2],p[0],p[1],p[2],p[3]);
 }
 function stone(n,x,y,w){oval(x,y+w*.25,w*.43,w*.11,'#21160d71');point(n,x,y,w);}
 function shed(flags){
   tile(coast,0,0,0,1500,1000);
   if(flags.c03s1){
     stone(1,779,440,54);
     stone(2,flags.c03s3?863:963,442,56);
     if(flags.c03s2)stone(1,852,715,81);
   }
 }
 // The map and ordinary scene use the same positions and number of stones.
 var house=expeditions6.areas.find(function(a){return a.id==='casa';});
 var previousStart=house.start,basePaint=house.paint,baseRead=house.description7;
 house.start=function(c){return c===3?3:previousStart(c);};
 house.paint=function(i,c,d){
   if(i===3&&c===3)shed(S.flags);else if(basePaint)basePaint(i,c,d);
 };
 house.description7=function(i,c,d){
   if(i===3&&c===3&&f('c03s3'))return 'Svan ha spostato soltanto il porto di Muirenn. Il Vallo è rimasto per terra.~Svan only moved Muirenn’s port. The Wall stayed on the floor.';
   if(i===3&&c===3&&f('c03s2'))return 'Due sassi sul piano e il terzo a terra. Dal bordo misuro la distanza del porto.~Two stones on the table, one below. I measure the harbour from the edge.';
   if(baseRead)return baseRead(i,c,d);
 };
 house.sites[3][4]=833;house.sites[3][5]=448;
 var objects=objectPoint;
 objectPoint=function(a){
   if(a.flag==='c03s0')return [776,440];
   if(a.flag==='c03s1')return [1032,442];
   if(a.flag==='c03s2')return [852,715];
   if(a.flag==='c06s3')return [467,522];
   if(a.flag==='c06s4')return [1005,435];
   if(a.flag==='c14s3')return [1262,344];
   return objects(a);
 };
 var drawIcon=icon;
 icon=function(id,x,y,w){
   if(id==='itemc03s0'){
     stone(1,x-.31*w,y+.09*w,.44*w);stone(1,x+.28*w,y+.1*w,.39*w);
     stone(2,x,y-.14*w,.48*w);return;
   }
   if(id==='itemc07s0'||id==='itemc14s3'){point(0,x,y,w*.61);return;}
   drawIcon(id,x,y,w);
 };
 // The token stays in Fionn's personal effects between viewpoints. The
 // active bag is always the current hero's. Use one token ID in new games.
 var token='itemc07s0',oldToken='itemc14s3',unthread=storyData[7].steps[1];
 var pocket=storyData[14].steps[3],show=storyData[14].steps[4];
 unthread.keep=[token];
 pocket.take=token;
 pocket.goal=word('Estrai la pedina dalla tasca','Take the piece from your pocket');
 pocket.hint=word('Dopo aver allineato i rapporti, tocca la tasca di cuoio a destra.','After lining up the reports, tap the leather pocket on the right.');
 pocket.label=word('Tasca di Fionn','Fionn’s pocket');
 scenes.c14.tasks[3]=[pocket.flag,pocket.goal,pocket.hint];
 show.goal=word('Mostra la base ad Aila','Show Aila the base');
 show.hint=word('Prendi la pedina dalla borsa e mostrala ad Aila. Poi torna in tasca.','Choose the piece from the bag to show it to Aila. Then put it back in your pocket.');
 scenes.c14.tasks[4]=[show.flag,show.goal,show.hint];
 // 7.3 serialized a different name for the same object at the wall.
 // Accept it even if dragged, put down or waiting for the end of a walk.
 Object.defineProperty(show,'need',{enumerable:true,get:function(){
   return S&&S.id==='c14'&&(has(oldToken)||onGround(oldToken))?oldToken:token;
 }});
 show.keep=[token,oldToken];
 var place=placeObject;
 placeObject=function(a,live){
   if(a.flag==='c06s4'&&!f('c06s3'))return;
   if(a===pocket&&!live){
     // The pocket exists from the start. Only reveal its contents when
     // Fionn is ready to identify the mark, after arranging his reports.
     h(a.id,a.label,1262,344,154,150,interactable(a.label,a,false));return;
   }
   place(a,live);
 };
 var bagView=bag;
 bag=function(){
   bagView();
   if(hand&&hand.item&&hand.moved||heroId()!=='fionn'||!f('c07s0')||
      has(token)||has(oldToken)||onGround(token)||onGround(oldToken))return;
   box(665,221,482,150,17,'#102634ef',gold,2);
   point(0,737,293,62);
   txt(L('Nella mia tasca','In my pocket'),810,268,26,gold,'bold','left',294);
   txt(L('La pedina d’osso','The bone piece'),810,319,29,cream,'book','left',302);
 };
 var journal=fieldNotes6;
 fieldNotes6=function(){
   var entries=journal();
   if(f('c07s0')&&(heroId()==='fionn'||f('c14s4')&&heroId()==='aila')){
     var note=f('c14s4')?L('Aila ha visto i tre tratti. Fionn ha rimesso la pedina in tasca.','Aila saw the three strokes. Fionn put the piece back in his pocket.'):
       f('c07s3')?L('Ho bruciato la richiesta di Niall. La pedina è rimasta con me.','I burned Niall’s request. I kept the piece.'):
       L('Il mercante mi ha lasciato una pedina d’osso. La base gira.','The merchant left me a bone piece. The base turns.');
     entries.unshift({title:L('La pedina di Fionn','Fionn’s piece'),body:note});
   }
   return entries;
 };
 var wall=expeditions6.areas.find(function(a){return a.id==='vallo';});
 var oldPaint=wall.paint,readWall=wall.description7,readAgain=wall.returned;
 function water(i){
   if(i===5&&f('c11s5'))return 'Il canale scarica nel fossato. La grata è sollevata.~Water runs into the ditch. The grate is raised.';
   if(i===7&&f('c11s5'))return 'Una striscia umida segna l’altezza della piena.~A damp line marks the high water.';
   if(i===7&&f('c11s1'))return 'L’acqua sale ancora fra le pietre. Il canale non scarica.~Water still rises between the stones. The channel cannot drain.';
 }
 wall.description7=function(i,c,d){return water(i)||readWall&&readWall(i,c,d);};
 wall.returned=function(i,c,d){return water(i)||readAgain(i,c,d);};
 function flooded(){draw('img','piena74',0,0,1500,1000,388,516,758,504);}
 wall.paint=function(i,c,d){
   if(i===7&&f('c11s1')&&!f('c11s5'))return flooded();
   if(i===7&&f('c11s5'))tile(family,3,0,0,1500,1000);
   else oldPaint(i,c,d);
 };
 // Keep the chapter ID stable for old saves and for the links in Explore.
 var room=drawRoom;
 drawRoom=function(id,ch,flags){
   var c=ch===undefined?page().ch:ch,o=ch===undefined?S.flags:(flags||{});
   var talk=ch===undefined&&U.talk;
   if(c===1&&id==='nave'&&o.c01s3)return room('porto',ch,flags);
   if(c===3&&id==='porto')return shed(o);
   if(c===6&&id==='strada'&&o.c06s2&&!(talk&&talk.step74==='c06s2'&&!talk.index)){
     room('focolare',ch,flags);
     if(o.c06s3)icon('lettera',1005,435,103);
     return;
   }
   if(c===11&&id==='archivio'&&o.c11s1&&!o.c11s5)return flooded();
   if(c===12&&id==='archivio'&&o.c11s5)return tile(family,3,0,0,1500,1000);
   if(c===13&&id==='archivio'&&o.c13s2&&!(talk&&talk.step74==='c13s2'&&talk.index<3))return room('cortile',ch,flags);
   room(id,ch,flags);
   if(c===14&&id==='cortile'&&!o.c14s3){
     icon('sacca',1262,344,158);
   }
 };
 var caith=expeditions6.areas.find(function(a){return a.id==='caithness';});
 caith.start=function(){return f('c06s2')?5:1;};
 // A late inspection reconstructs the debt. Neither the map nor its
 // journal entry can ask Aila to make the payment or repeat the treatment.
 var readCart=caith.description7;
 caith.description7=function(i,c,d){
   if(f('c06s2')){
     if(i===1)return 'La ruota ha tirato a sinistra per tutta la discesa.~The wheel pulled left all the way down.';
     if(i===4)return 'Il carro ha portato il bambino da Muirenn. La striscia di cuoio ha tenuto.~The cart took the boy to Muirenn. The leather binding held.';
     if(i===5&&f('c06s3'))return 'La stecca è fissata al braccio del bambino. Muirenn mi ha dato la lettera di Astrid.~The splint is bound to the boy’s arm. Muirenn has given me Astrid’s letter.';
   }
   if(readCart)return readCart(i,c,d);
 };
 var paid={
   quest:'Che cosa tratteneva il carro?~What held up the cart?',
   ask:'Come ho convinto l’amministratore a lasciar partire il carro?~How did I persuade the steward to let the cart go?',
   answers:['Ho pagato le due giornate arretrate.~I paid for the two days of labour.','Ho impegnato un altro figlio della famiglia.~I pledged another child of the family.'],
   retry:'Sul conto c’erano giornate di lavoro. Nessun nome.~The account listed days of labour. No names.',
   result:'Ho pagato le due giornate in argento. Ora devo reggere la stecca.~I paid for the two days in silver. Now I need to hold the splint steady.'
 };
 Object.keys(paid).forEach(function(key){
   var before=caith[key];
   Object.defineProperty(caith,key,{enumerable:true,get:function(){
     if(!S||!f('c06s2'))return before;
     if(key==='result'&&f('c06s3'))return 'Ho pagato le due giornate in argento. Muirenn ha fasciato il braccio mentre reggevo la stecca.~I paid for the two days in silver. Muirenn bandaged the arm while I held the splint steady.';
     return paid[key];
   }});
 });
 var here=exploreOpen6;
 exploreOpen6=function(){
   if(!here())return false;
   if(S.id==='c06'&&f('c06s2')){
     var d=S.explore6.paths.caithness;
     if(!d.visit74){
       d.visit74=true;d.at=5;d.map=false;d.x=290;
       if(!d.visited.includes(5))d.visited.push(5);
       save();
     }
   }
   return true;
 };
 // Give each change of place and each handover a separate saveable beat.
 var splint=storyData[6].steps[3],drain=storyData[11].steps[5];
 splint.after='n>'+word('Tengo ferma la stecca mentre Muirenn fascia il braccio del bambino.','I hold the splint steady as Muirenn binds the boy’s arm.')+
   '|n>'+word('Soltanto allora Muirenn mi consegna la lettera di Astrid.','Only then does Muirenn hand me Astrid’s letter.');
 drain.after='n>'+word('Edwin punta la leva sotto la grata nord. Scaviamo finché foglie e rami cedono.','Edwin wedges the lever under the north grate. We dig until the leaves and branches give way.')+
   '|n>'+word('L’acqua corre nel fossato romano. Fra le pietre bagnate resta il segno della piena.','Water rushes into the Roman ditch. A tide mark remains on the wet stones.');
 var story=storyDraw6;
 storyDraw6=function(){
   var d=U.talk;if(!d)return story();
   var key=d.step74||d.storyKey6,j=d.index;
   if(!key){
     var old=episode().steps.find(function(a){return f(a.flag)&&a.after.split('|')[0]===d.lines[0].join('>');});
     key=old&&old.flag;
   }
   if(key==='c01s3')return plate(family,j?1:0,j?4:42);
   if(key==='c01s4'&&j===2)return plate(family,1,6);
   if(key==='c06s2'&&j===1)return plate(coast,2,70);
   if(key==='c06s3')return j?plate(family,2,55):plate(coast,1,54);
   if(key==='c07s3'&&!j){
     box(0,0,1500,1000,0,'#071926');
     draw('img','piena74',0,0,1500,750,264,3,1008,504);
     box(0,750,1500,3,0,gold);return true;
   }
   if(key==='c11s1')return plate(coast,3,44);
   if(key==='c11s5')return j?plate(family,3,74):plate(coast,4,43);
   if(key==='c13s2'&&j===3)return plate(family,4,22);
   if(key==='c13s2'&&j===4){showPlate6(3);return true;}
   if(key==='c13s3'||key==='c13s4'&&!j)return plate(family,5,45);
   if(key==='c13s4')return plate(coast,5,21);
   if(key==='c14s3'){
     box(0,0,1500,1000,0,'#071926');
     draw('save');draw('clip',0,0,1500,750,0);drawRoom('cortile');draw('restore');
     box(0,0,1500,750,0,'#0e1117a0');point(3,750,365,635);
     return true;
   }
   return story();
 };
})();
