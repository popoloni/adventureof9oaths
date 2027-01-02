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
     // Svan corrects the position of the port, then the inland road.
     // Keep the third stone on the floor, beyond the edge of the map.
     stone(1,779,flags.c03s3?419:440,54);
     stone(2,flags.c03s3?863:963,442,56);
     if(flags.c03s3)icon('legno',820,438,37);
     if(flags.c03s2)stone(1,852,715,81);
   }
 }
 // The iron peg, the pool of lamplight, the folded hem and the door belong
 // to the painting. Keep the same touch points at every presentation scale.
 var messenger={
   c02s0:[1265,530,241,332],c02s2:[870,744,144,128],
   c02s3:[1335,500,196,164],c02s5:[187,439,228,452],
   c02x0:[574,770,118,116]
 };
 var steps=storyData[2].steps;
 function instruction(i,goal,hint){
   var a=steps[i];
   a.goal=goal;a.hint=hint;scenes.c02.tasks[i]=[a.flag,goal,hint];
 }
 instruction(0,word('Raggiungi il messo','Go to the messenger'),
   word('Dal cortile entra nella stanza del morto. Tocca la porta di legno sotto la scala a destra.','From the yard, enter the dead man’s room. Tap the wooden door under the stairs on the right.'));
 instruction(1,steps[1].goal,word('Parla con Runa, accanto alla porta di sinistra.','Talk to Runa by the door on the left.'));
 instruction(2,word('Raccogli l’ago del morto','Pick up the dead man’s needle'),
   word('Tocca l’ago col filo blu sul pavimento illuminato, sotto il panno.','Tap the needle with the blue thread on the lit floor below the cloth.'));
 instruction(3,word('Scuci la fodera del mantello','Unpick the cloak lining'),
   word('Scegli l’ago nella borsa. Tocca la cucitura blu del mantello sul tavolo, a destra di Aila.',
        'Select the needle in the bag. Tap the blue stitching on the cloak on the table to Aila’s right.'));
 instruction(4,steps[4].goal,word('Parla con Aila, davanti al tavolo. Leggerà la pergamena.','Talk to Aila by the table. She can read the parchment.'));
 instruction(5,steps[5].goal,word('Hai preso una delle tre copie. Tocca la porta di legno a sinistra di Runa.','You have one of the three copies. Tap the wooden door to Runa’s left.'));
 var prompt=actionPrompt,early=earlyResponse;
 var unpick=word('Per scucire la fodera devo prima scegliere l’ago nella borsa.','I need to select the needle in my bag to unpick the lining.');
 actionPrompt=function(a){return a===steps[3]?unpick:prompt(a);};
 earlyResponse=function(a,label){
   if(S.id!=='c02'||S.assist==='classic')return early(a,label);
   return tr(label)+'  ·  '+tr(task()[1]);
 };
 // Leave the door and the tabletop uncovered. The other chapters using
 // this backdrop retain their regular cast positions.
 var slots=castPoints;
 castPoints=function(n){return S.id==='c02'&&n===2?(f('c02s0')?[[410,818],[1110,857]]:[[368,814],[992,840]]):slots(n);};
 function roomProps(flags){
   var hem=messenger.c02s3,x=hem[0],y=hem[1],rein=messenger.c02x0;
   oval(x,y+24,88,17,'#130d08a3');
   draw('img','oggetti',x-84,y-63,160,98,372,16,347,347);
   draw('save');draw('move',x+4,y-2);draw('turn',.19);
   draw('img','oggetti',-74,-48,148,94,372,740,342,331);draw('restore');
   if(flags.c02s3){
     draw('save');draw('move',x+8,y+13);draw('turn',-.17);
     draw('img','tools',-65,-13,130,26,62,107,215,56);draw('restore');
   }
   oval(rein[0],rein[1]+24,59,11,'#160d08a3');
   icon('corda',rein[0],rein[1],106);
 }
 // The map and ordinary scene use the same positions and number of stones.
 var house=expeditions6.areas.find(function(a){return a.id==='casa';});
 var previousStart=house.start,basePaint=house.paint,baseRead=house.description7;
 // This node is also visited in other chapters. Only chapter 2 looks at
 // the messenger’s cloak. Inspecting it never awards the needle.
 var originalSite=house.sites[4],hemSite=[originalSite[0],'stanza','panno',originalSite[3],messenger.c02s3[0],messenger.c02s3[1]];
 Object.defineProperty(house.sites,4,{enumerable:true,get:function(){
   return S&&S.id==='c02'?hemSite:originalSite;
 }});
 house.start=function(c){return c===3?3:c===2&&!f('c02s0')?1:previousStart(c);};
 house.paint=function(i,c,d){
   if(i===4&&c===2){
     if(!f('c02s0')){scenePic('morto743');return;}
     roomProps(S.flags);
     if(!f('c02s2'))icon('ago',messenger.c02s2[0],messenger.c02s2[1],80);
   }else if(i===3&&c===3)shed(S.flags);else if(basePaint)basePaint(i,c,d);
 };
 house.description7=function(i,c,d){
   if(i===4&&c===2){
     if(!f('c02s0'))return 'Il messo è nella stanza accanto alla cappella. Tocca «Esamina il messo» per avvicinarti con Aila.~The messenger lies beside the chapel. Tap “Examine the body” to approach with Aila.';
     if(f('c02s3'))return 'La striscia di pergamena era nascosta nella fodera.~The strip of parchment was hidden in the lining.';
     if(f('c02s2'))return 'L’orlo ha un punto nuovo. Tocca «Alla storia» per usare l’ago sulla cucitura blu.~There’s a new stitch in the hem. Tap “Story” to use the needle on the blue stitching.';
     return 'Un punto sull’orlo è più recente. Qui puoi solo osservare. Tocca «Alla storia» per raccogliere l’ago dopo aver parlato con Runa.~One stitch in the hem is newer. You can only look here. Tap “Story” to pick up the needle after speaking to Runa.';
   }
   if(i===3&&c===3&&f('c03s3'))return 'Svan ha mosso il porto e la strada. Fra i due, la scheggia misura il tempo. Il Vallo resta a terra.~Svan moved the port and the road. The chip between them measures time. The Wall is still on the floor.';
   if(i===3&&c===3&&f('c03s2'))return 'Due sassi sul piano e il terzo a terra. Dal bordo misuro la distanza del porto.~Two stones on the table, one below. I measure the harbour from the edge.';
   if(baseRead)return baseRead(i,c,d);
 };
 house.sites[3][4]=833;house.sites[3][5]=448;
 var objects=objectPoint;
 objectPoint=function(a){
   if(messenger[a.flag])return messenger[a.flag].slice(0,2);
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
 unthread.keep=[]; // The open piece is on the bench until the slip is read.
 pocket.take=token;
 pocket.goal=word('Estrai la pedina dalla tasca','Take the piece from your pocket');
 pocket.hint=word('Dopo aver allineato i rapporti, tocca la tasca di cuoio a destra.','After lining up the reports, tap the leather pocket on the right.');
 pocket.label=word('Tasca di Fionn','Fionn’s pocket');
 scenes.c14.tasks[3]=[pocket.flag,pocket.goal,pocket.hint];
 show.goal=word('Mostra la base ad Aila','Show Aila the base');
 show.hint=word('Scegli la pedina nella borsa e mostrala ad Aila. Poi conservala come prova.','Choose the piece in your bag and show it to Aila. Then keep it as evidence.');
 scenes.c14.tasks[4]=[show.flag,show.goal,show.hint];
 // 7.3 serialized a different name for the same object at the wall.
 // Accept it even if dragged, put down or waiting for the end of a walk.
 Object.defineProperty(show,'need',{enumerable:true,get:function(){
   return S&&S.id==='c14'&&(has(oldToken)||onGround(oldToken))?oldToken:token;
 }});
 show.keep=[token,oldToken];
 var place=placeObject;
 placeObject=function(a,live){
   if(messenger[a.flag]){
     if(!f('c02s0')&&a.flag!=='c02s0'&&a.flag!=='c02x0')return;
     var m=messenger[a.flag];
     h(a.id,a.label,m[0],m[1],m[2],m[3],interactable(a.label,a,live||a.kind==='*'),live?a.need:'');
     var q=building[building.length-1];q.entry=a;
     if(a.flag==='c02s0')q.stance72=[1265,778];
     if(a.flag==='c02s3')q.stance72=[1390,853];
     if(a.flag==='c02s5')q.stance72=[150,813];
     return;
   }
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
      f('c07s1')&&!f('c07s2')||has(token)||has(oldToken)||onGround(token)||onGround(oldToken))return;
   box(665,221,482,150,17,'#102634ef',gold,2);
   point(0,737,293,62);
   txt(f('c14s4')&&!f('c17s5')?L('Nella mia borsa','In my bag'):L('Nella mia tasca','In my pocket'),810,268,26,gold,'bold','left',294);
   txt(L('La pedina d’osso','The bone piece'),810,319,29,cream,'book','left',302);
 };
 var journal=fieldNotes6;
 fieldNotes6=function(){
   var entries=journal();
   if(f('c07s0')&&(heroId()==='fionn'||f('c14s4')&&heroId()==='aila')){
     var note=f('c17s5')?L('Ho ripreso la pedina dalla borsa per parlare a Yrsa. È ancora in tasca.','I took the piece out of my bag to talk to Yrsa. It’s still in my pocket.'):
       f('c14s4')?heroId()==='fionn'?L('Aila ha visto i tre tratti. Ho messo la pedina nella borsa, come prova.','Aila saw the three strokes. I put the piece in my bag as evidence.'):
        L('Ho visto i tre tratti. Fionn ha messo la pedina nella borsa, come prova.','I saw the three strokes. Fionn put the piece in his bag as evidence.'):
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
   if(c===2&&id==='stanza'&&!o.c02s0){
     scenePic('cortile');icon('corda',messenger.c02x0[0],messenger.c02x0[1],106);
     if(ch===undefined&&S.assist!=='classic'&&!U.talk&&!U.panel)badge(1265,408,L('Dal messo','Messenger'),313);
     return;
   }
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
   if(c===2&&id==='stanza'&&o.c02s0)roomProps(o);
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
 var drain=storyData[11].steps[5];
 drain.after='n>'+word('Edwin punta la leva sotto la grata nord. Scaviamo finché foglie e rami cedono.','Edwin wedges the lever under the north grate. We dig until the leaves and branches give way.')+
   '|n>'+word('L’acqua corre nel fossato romano. Fra le pietre bagnate resta il segno della piena.','Water rushes into the Roman ditch. A tide mark remains on the wet stones.')+
   '|n>'+word('Aila e Lucius separano due pagine incollate. Un conto di sei sacchi d’avena. Nel margine, un luogo sparito dalle mappe.','Aila and Lucius separate two stuck pages. A bill for six sacks of oats. In the margin, a place that vanished from the maps.')+
   '|fionn>'+word('Odio quando l’avena diventa interessante.','I hate it when oats get interesting.');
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

// Older saves may be sitting on an overlap menu. Its pixel coordinates no
// longer select both drawings. Rebind the same choices to the live objects,
// including anything set down by the player. Do not select one on reload.
;(function(){
  var restore=restoreChoice;
  restoreChoice=function(c){
    restore(c);
    if(U.choices||!c.source||c.source.kind!=='objects'||
       c.title!=='Che cosa scegli?'||!Array.isArray(c.anchor)||c.anchor.length!==2||
       !c.anchor.every(Number.isFinite)||!Array.isArray(c.options)||c.options.length<3)return;
    var list=places(),pairs=[],cancel='Lascia stare';
    for(var i=0;i<c.options.length;i++){
      var row=c.options[i];
      if(!Array.isArray(row)||row[1]!==String(i))return;
      if(i===c.options.length-1){
        if(row[0]!==cancel)return;
        pairs.push([cancel,null]);
      }else{
        var matches=list.filter(function(q){return q.title===row[0];});
        if(matches.length!==1)return;
        var q=matches[0];
        list.splice(list.indexOf(q),1);
        pairs.push([q.title,go.bind(null,q)]);
      }
    }
    U.anchor=c.anchor.slice();ask(c.title,pairs);U.choices.source={kind:'objects'};
  };
})();
