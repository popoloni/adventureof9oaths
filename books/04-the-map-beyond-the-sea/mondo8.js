// IV · The same nine streets at two dates, then the six approaches to
// the Thing. Stable addresses keep every old observation and its author.
;(function(){
 'use strict';
 var W=world8, extra=W.extra, L=caseL, T8=casePhrase;
 function area(id){return expeditions6.areas.find(function(a){return a.id===id;});}
 var arc=area('arco'),rear=area('retro'),assembly=area('thing');
 var streets=['room','room','detail','room','room','room','room','room','detail'];
 var doors={
   4:[7,'Camera~Bedroom','studio_0_744',176,512,1232,298],
   1:[8,'Sala delle carte~Map room','studio_1_744',407,338,1253,493],
   3:[9,'Banco dei pesi~Weighing counter','studio_2_744',543,374,1258,331]
 };
 // The rooms have individual thresholds on the court, warehouses and market.
 // The record office remains open at 5, even during the shelf investigation.
 function interior(i){
   var p=doors[i];
   return p&&S&&(page().ch===p[0]||page().ch>p[0]&&extra().ivInside===S.id+'/'+i);
 }
 function threshold(r){
   var i=r&&r.d.at,p=doors[i];
   if(!r||r.a!==arc||!p||page().ch<=p[0])return null;
   // The messenger's sealed letter takes over the whole view.
   if(!r.away&&S.id==='c10'&&f('c10s0')&&!f('c10s1'))return null;
   return p;
 }
 Object.keys(doors).forEach(function(key){
   var i=Number(key),original=arc.sites[i][0];
   Object.defineProperty(arc.sites[i],0,{get:function(){
     return S&&S.id&&interior(i)?doors[i][1]:original;
   }});
 });
 var arcRoom=arc.room;
 arc.sites[5]=['Archivio~Archive'].concat(arc.sites[5].slice(1));
 arc.room=function(i,ch){
   if(i===5)return 'mercanti_3_744';
   return interior(i)?doors[i][2]:arcRoom(i,ch);
 };
 arc.description7=function(i){
   if(!interior(i))return;
   if(i===4)return f('c07s2')?'Due chiodi pari, il terzo più alto e di ferro diverso. Yue li ha misurati.~Yue measured the nails. Two level, the third higher and made of different iron.':
     'Sotto la mensola cambia il colore della calce. Yue ha una corda per confrontare i tre chiodi.~The lime changes colour beneath the shelf. Yue has a cord to compare the three nails.';
   if(i===1)return 'Sulle carte due tratti di costa sembrano uguali. La distanza fra gli approdi cambia con la scala.~The coast looks the same on both maps. The distance between harbours changes with the scale.';
   return 'La bilancia misura il bronzo. Per risalire a chi lo ha portato qui servono le ricevute.~The scales weigh the bronze. To trace who brought it we need the receipts.';
 };
 var rubbing='Tre linee, un uncino e un cerchio aperto. Ho segnato l’arco presso i magazzini. La malta copre il bordo di una pietra riusata.~Three lines, a hook and an open circle. I marked the arch by the warehouses. Mortar covers the edge of a reused stone.';
 var names8='Il fratello morto si chiamava anche lui Stephanos. Fu lui ad affittare la camera. Il nome della donna del nord manca.~His dead brother was also named Stephanos. He let the room. The northern woman’s name is missing.';
 var reuse='La malta copre il bordo del cerchio. La pietra era incisa prima di entrare in questo muro.~Mortar covers the edge of the circle. The stone was carved before it went into this wall.';
 var through={
   '01':[1281,462],'03':[181,494],'12':[1308,383],'14':[741,392],'21':[1356,478],
   '25':[836,359],'30':[156,412],'34':[750,419],'36':[1353,453],
   '41':[1370,485],'43':[511,405],'45':[175,520],'47':[996,496],
   '52':[232,489],'54':[1340,457],'63':[187,435],'67':[735,479],
   '68':[1328,485],'74':[224,471],'76':[1313,454],'78':[780,369],
   '86':[221,591],'87':[1321,483]
 };
 function insideSpots(i){
   if(interior(i))return doors[i].slice(5);
   var p=expeditions6.views[arc.room(i,page().ch)];
   return p.slice(3);
 }
 W.define('arco',{
   // Walking under the arch moves the player with the scene, without
   // having to select the same passage a second time.
   anchors:{3:[1,1,1,2,2],4:1,5:4,6:5,7:4,8:1,9:3,10:4},
   kinds:streets,exits:through,spots:{1:insideSpots,3:insideSpots,4:insideSpots},
   source:{1:'voice',4:'hypothesis'},
   onArrive:function(){delete extra().ivInside;},
   inspect:function(i){
     if(interior(i))return arc.description7(i);
     if(i===1)return names8;
     if(i===2)return f('c03s4')?rubbing:reuse;
     if(i===4)return 'Dal cortile si vede la scala del locatore e la finestra sul tetto basso. Chi occupava la stanza?~The landlord’s steps and a window over the low roof face the courtyard. Who occupied the room?';
     if(i===5)return f('c03s4')?'Posso confrontare il calco dell’arco col foglio sul leggio. Una somiglianza non data la copia.~I can compare the arch rubbing with the sheet on the lectern. A resemblance cannot date the copy.':
       'Il foglio sul leggio raccoglie segni da molti edifici. A ciascuno serve un luogo.~The sheet on the lectern collects signs from many buildings. Each needs a location.';
     if(i===7)return 'Sul retro, tre rivetti tengono una bandella di ferro. Disegno anche il perno e la posizione rispetto al vicolo.~At the back three rivets hold an iron strap. I sketch the pin and its position relative to the alley.';
   },
   after:function(i){
     if(i===2&&!f('c03s0'))extra().ivStoneFirst=true;
     if(i===7)extra().ivStoreBy=heroId();
   },
   join:function(){return 'Segno il luogo e la pietra di recupero. Il locatore è noto, la donna del nord resta senza nome.~I record the location and the reused stone. We know the landlord. The northern woman remains unnamed.';}
 });
 function knowsRivets(){
   var d=W.data('arco');
   return !!(d&&d.seen.includes(7));
 }
 function found(){return extra().ivTrace==='light'||extra().ivTrace==='rivets';}
 function tapping(){return S.id==='c13'&&f('c13s3')&&!f('c13s4');}
 // The lenders close every entrance in winter. In the attack the broken
 // cart is a real obstruction, even to someone who knows the street.
 var oldLock=rear.lock;
 rear.lock=function(edge,ch,d){
   if(ch===15&&edge.includes('1'))return 'Il banco è chiuso per l’inverno. Resta libero il passaggio dal mercato.~The stall is closed for winter. The way through the market remains open.';
   if(ch===13&&edge==='68'&&!found())return 'Oltre il carro non vedo strada. Cerco un’apertura accanto alla ruota.~Beyond the cart I see no road. I’ll look for an opening beside the wheel.';
   return oldLock(edge,ch,d);
 };
 rear.reconstruction=function(){return null;};
 rear.fromChapter7=13;
 var light='Sotto la porta una riga di luce si interrompe. Qualcuno è passato dall’altra parte. Posso raggiungere il retro costeggiando il carro.~A line of light under the door breaks. Someone walked past on the other side. I can reach the back along the side of the cart.';
 var hinge='Tre rivetti sulla bandella. Come nel disegno del deposito. Il perno si raggiunge dal retro, oltre la ruota.~Three rivets on the strap. Just as in the sketch of the storehouse. The pin is round the back, past the wheel.';
 var rearRoom=rear.room;
 rear.room=function(i,ch){
   if(i===3&&ch===13&&f('c13s1'))return 'lotta_1_744';
   // From the alley the player sees the outside, never Einar's side.
   if(i===8&&ch===13&&!f('c13s4'))return 'lotta_2_744';
   return rearRoom(i,ch);
 };
 W.define('retro',{
   anchors:{12:1,13:function(){return found()?8:6;},14:4,15:5,16:1,17:5,18:0},
   kinds:streets,exits:through,source:{1:'voice'},
   enabled:function(ch){return ch===13?tapping():ch!==18||!f('c18s4');},
   edges:function(ch){return ch===13?'36 67 68':rear.edges;},
   noShortcut:function(){return tapping();},
   canInspect:function(i){return !(tapping()&&i===8&&extra().ivKnocks!==3);},
   spots:{6:function(){return tapping()?[1346,646]:[585,601];}},
   inspect:function(i){
     if(i===6&&tapping())return extra().ivTrace==='rivets'?hinge:light;
     if(i===8&&tapping()&&extra().ivKnocks===3)return 'Tre colpi sul perno. Qualcuno risponde dal deposito.~Three blows on the pin. An answer from the storehouse.';
     if(i===8&&tapping())return 'Fionn alza tre dita. Il perno di ferro trasmetterà i colpi.~Fionn holds up three fingers. The iron pin will carry the knocks.';
     if(i===3&&tapping())return 'La tenda è a terra. La custodia è già con me. Dal mercato si arriva al vicolo.~The canvas is down. I have the case. The alley leads off the market.';
     if(i===7)return 'Sul retro del deposito la bandella ha tre rivetti. Il perno è basso.~The strap behind the storehouse has three rivets. The pin is low.';
     if(i===1&&page().ch===12)return 'Un foglio va restituito fra due giorni. Segno la scadenza accanto al prestito.~One sheet must go back in two days. I mark the deadline beside the loan.';
     if(i===1&&page().ch>=16)return 'È primavera. Orm ha riaperto il banco. La sacca della posta è pronta.~Spring. Orm has reopened the stall. The mail satchel is ready.';
   },
   after:function(i){
     if(i===6&&tapping()&&!found())extra().ivTrace='light';
   }
 });
 // The same woman moves. After she has spoken, neither view of the
 // shipowners nor a return to the benches can put them in her way again.
 var meetingRoom=assembly.room;
 assembly.room=function(i,c){
   if((i===4||i===2)&&f('c19s2'))return 'adunanza_2_744';
   return meetingRoom(i,c);
 };
 W.define('thing',{
   anchors:{19:[3,3,5,3,1,1]},kinds:['room','room','room','room','room','detail'],
   // The label belongs below the faces of the men blocking the aisle.
   spots:{4:[438,417]},
   exits:{'01':[1225,395],'03':[228,517],'12':[1208,410],'14':[247,366],'25':[1011,452],
     '34':[505,404],'43':[1265,545],'45':[655,421],'52':[334,482],'54':[1191,494]},
   inspect:function(i){
     if(i===2||i===4||i===5){
       if(f('c19s2'))return 'Il varco è rimasto aperto. La madre di Tovi ha già posto la sua domanda.~The aisle is still clear. Tovi’s mother has already asked her question.';
       if(i===2)return 'Una donna in piedi ha rifiutato il posto sulla panca. Da qui vede solo le spalle degli armatori.~A woman standing has refused a seat. From here she can see only the shipowners’ backs.';
       if(i===4)return 'Dal campo si vede chi le chiude il passo. Gli armatori si sono stretti dietro l’ultima panca.~From the field I can see who blocks her path. The shipowners have closed ranks behind the last bench.';
       return 'Fra il capo della corda e la panca resta una striscia di terra. Posso spostarmi lì.~Between the end of the rope and the bench is a strip of ground. I can step into it.';
     }
   },
   after:function(i){if(i===2||i===4)extra()['ivThing'+i]=true;}
 });
 function label(ch,i,it,en,h1,h2){
   var s=storyData[ch].steps[i],t=scenes[storyData[ch].id].tasks[i];
   s.goal=t[1]=T8(it,en);s.hint=t[2]=T8(h1,h2);
 }
 label(13,1,'Come riprendo la custodia?','How can I get the case back?',
   'Tira la corda con due nodi a sinistra. Quando cade il telo, raccogli la custodia sulla destra.',
   'Pull the two-knot rope on the left. When the awning drops, pick up the case on the right.');
 label(13,4,'Come mi faccio sentire?','How do I make myself heard?',
   'Cerca la luce sotto la porta o riconosci i rivetti. Raggiungi la porta bassa e batti tre volte sul perno col martelletto.',
   'Look for light under the door or recognise the rivets. Reach the low door and strike its pin three times with the hammer.');
 label(19,2,'Dove posso farle spazio?','Where can I make room for her?',
   'Raggiungi i varchi oltre gli armatori. Spostati fra la panca a sinistra e il capo della corda.',
   'Reach the aisle past the shipowners. Step between the bench on the left and the end of the rope.');
 var metal=storyData[13].steps[4],hammer=metal.need,canvas=storyData[13].steps[1];
 var nailTip=T8('Prima di usare la lama confronta i chiodi con Yue.','Compare the nails with Yue before using the blade.');
 var doubleName=T8('Sulla targa dei magazzini c’è il nome del locatore. Per quello della donna non basta.','The warehouse plaque gives us the landlord’s name. It cannot tell us hers.');
 var recognised=T8('Ora riconosco la pietra. Tre linee, l’uncino, il cerchio sotto la malta.','Now I recognise the stone. Three lines, the hook, the circle beneath the mortar.');
 var where=T8('Arco accanto ai magazzini. Pietra di recupero. Questo posso scriverlo.','Arch by the warehouses. Reused stone. That much I can write.');
 var choose=T8('Chiudetevi verso la corda. Io passo accanto alla panca.','Move over towards the rope. I’ll slip past the bench.');
 var reply=T8('Al terzo colpo qualcuno rispose dal deposito. Una lama passò nella fessura. Era quella di Einar.','On the third knock someone answered from the storehouse. A blade slipped into the gap. It was Einar’s.');
 var question=T8('La madre di Tovi scelse di avanzare.','Tovi’s mother chose to step forward.');
 var voice=T8('Se il prezzo fosse lo stesso, salveresti ancora la Casa?','At the same cost, would you still save the House?');
 var nativeLine=caseLine;
 caseLine=function(s){
   var line=nativeLine(s),parts=line.split('|'),k=S.routes8&&S.routes8.extra||{};
   switch(s.flag){
    case 'c03s0':
     if(W.current())W.observe(1);
     if(k.ivStoneFirst)return line+'|einar>'+doubleName;
     break;
    case 'c03s2':
     if(k.ivStoneFirst)return 'einar>'+recognised;
     break;
    case 'c03s4':
     return ['einar>'+where].concat(parts).join('|');
    case 'c13s4':
     return ['n>'+reply].concat(parts.slice(1)).join('|');
    case 'c19s1':
     if(k.ivThing2||k.ivThing4)return line+'|einar>'+choose;
     break;
    case 'c19s2':
     return ['n>'+question,'n>«'+voice+'»'].concat(parts.slice(1)).join('|');
   }
   return line;
 };
 // The woman's voice is quoted directly, without inventing a portrait.
 translations.en['«'+voice+'»']='“'+translations.en[voice]+'”';
 var finish=finishAction;
 finishAction=function(s){
   var d=W.data('arco');
   if(s.flag==='c03s2'&&d){
     d.at=2;
     if(!d.visited.includes(2))d.visited.push(2);
     W.observe(2);
   }
   if(s.flag==='c03s4')extra().ivRubbing=true;
   finish(s);
   if(s.flag==='c03s4'&&d)W.observe(2);
   if(s.flag==='c19s2'){
     d=W.data('thing');
     if(d){d.at=3;if(!d.visited.includes(3))d.visited.push(3);}
   }
 };
 var taskHelp=advice,mainGoal=objective;
 advice=function(level){
   var s=currentStep();
   if(s&&s.flag==='c07s2'&&f('c07s1')&&level===3)return tr(nailTip);
   return taskHelp(level);
 };
 objective=function(){
   if(S.assist!=='classic'&&S.id==='c13'&&!U.talk){
     if(f('c13s0')&&!f('c13s1'))return extra().ivDown?L('Raccogli la custodia','Pick up the case'):L('Quale corda regge il telo?','Which rope holds the awning?');
     if(tapping()&&found()&&W.current()&&!W.current().away)return L('Batti sul perno','Strike the pin')+'  '+(extra().ivKnocks||0)+' / 3';
   }
   return mainGoal();
 };
 // Keep the 7.x definitions for a saved trial which was already open.
 // A new game resolves both puzzles in the scene, without a second panel.
 var perform=performStep;
 performStep=function(s,k,fromTrial){
   if(s.flag==='c07s4'&&k&&!f('c07s2')&&f('c07s1'))return note(tr(nailTip),3500);
   if(!fromTrial&&s===canvas){
     if(!extra().ivDown){
       soundCue('rope');extra().ivDown=true;
       return note(L('Il telo cade. La custodia è sulla stoffa gialla.','The awning falls. The case lies on the yellow cloth.'),2600);
     }
     return perform(s,k,true);
   }
   if(!fromTrial&&s===metal){
     var r=W.current();
     if(!r||r.d.at!==8||!found())return note(L('La strada finisce al carro. Cerco un’apertura accanto alla ruota.','The cart blocks the street. I need an opening by the wheel.'),3300);
     if(!k)return note(L('Fionn alza tre dita. Il martelletto è nella borsa.','Fionn holds up three fingers. The hammer is in my bag.'),3000);
     if(k!==hammer||!has(k))return;
     var count=extra().ivKnocks=(extra().ivKnocks||0)+1;
     soundCue('stone');
     if(count<3)return note(count===1?L('Uno. Il perno vibra.','One. The pin rings.'):L('Due. Sento passi rapidi.','Two. Quick footsteps.'),2600);
     W.observe(8);
     return perform(s,k,true);
   }
   return perform(s,k,fromTrial);
 };
 function crevice(){return tapping()&&W.current()&&W.current().d.at===8&&found();}
 function canvasView(){return S.id==='c13'&&f('c13s0')&&!f('c13s1');}
 function aisle(){var r=W.current();return S.id==='c19'&&r&&!r.away&&f('c19s1')&&!f('c19s2');}
 function fresh(list,key,rect,title){
   var q=list.find(function(p){return p.id===key;});
   building=list.filter(function(p){return p.loose;});
   if(!q)return;
   q.mx=rect[0];q.my=rect[1];q.w=rect[2];q.h=rect[3];q.x=q.mx-q.w/2;q.y=q.my-q.h/2;
   q.title=title;q.overlay72=true;building.push(q);return q;
 }
 function extraSpot(key,text,rect,fn,need){
   h(key,text,rect[0],rect[1],rect[2],rect[3],fn,need);
   var p=building[building.length-1];p.overlay72=true;return p;
 }
 var place=places;
 places=function(){
   var list=place();
   if(!S||!S.started||!U||U.mode!=='play'||U.talk||U.choices)return list;
   var r=W.current(),p=threshold(r),i=r&&r.d.at;
   building=list;
   if(p){
     var inside=interior(i);
     if(inside&&!r.away)building=list.filter(function(q){return q.loose;});
     var door=extraSpot('ivDoor'+i,inside?L('Esci','Leave'):L.apply(null,p[1].split('~')),
       inside?[221,396,256,80]:[Math.max(164,p[3]),p[4],264,80],function(){
         if(inside)delete extra().ivInside;else extra().ivInside=S.id+'/'+i;
         var lane=expeditions6.views[arc.room(i,page().ch)];
         S.x=lane[0];S.y=lane[2];S.facing=1;U.finding8=null;
         if(inside&&!r.away)settleFeet(true);
         r.d.x=S.x;
       });
     door.ivDoor=true;
   }
   if(canvasView()){
     if(!extra().ivDown){
       fresh(list,canvas.id,[342,325,204,290],L('Corda con due nodi','Two-knot rope'));
       extraSpot('ivStrap',L('Cinghia','Strap'),[1130,461,311,233],function(){
         note(L('La cinghia si stringe. È l’altra corda a reggere il telo.','The strap tightens. The other rope holds the awning.'),2800);
       });
       extraSpot('ivCase',L('Custodia','Case'),[1210,769,542,264],function(){
         note(L('L’uomo la tiene ancora. Devo coprirgli la vista.','He still has hold of it. I must block his view.'),2800);
       });
     }else fresh(list,canvas.id,[1278,677,213,289],L('Custodia','Case'));
   }else if(crevice()){
     fresh(list,metal.id,[1300,454,194,435],L('Perno di ferro','Iron pin'));
     extraSpot('ivWood',L('Legno','Wood'),[1447,623,93,196],function(k){
       if(k===hammer)soundCue('hollow');
       note(k?L('Il legno assorbe il colpo. Sul ferro non sento nulla.','The wood deadens the knock. Nothing rings on the iron.'):
         L('Il legno è spesso. Il perno attraversa la bandella.','The wood is thick. The pin runs through the strap.'),2800);
     },hammer);
   }else if(r&&!r.away&&tapping()&&i===6){
     // The bright sill and the three rivets are different targets. Reading
     // the earlier sketch is optional, and each can unlock the same walk.
     var doorPoint=list.find(function(q){return q.id===metal.id;});
     if(doorPoint){
       doorPoint.mx=1337;doorPoint.my=391;doorPoint.x=1221;doorPoint.y=321;doorPoint.w=232;doorPoint.h=140;
       doorPoint.title=L('Bandella della porta','Door strap');doorPoint.need='';
       doorPoint.action=function(){
         if(!knowsRivets())return note(L('Tre rivetti. Più in basso passa la luce.','Three rivets. Light shows lower down.'),2700);
         extra().ivTrace='rivets';W.show(6);
       };
     }
     extraSpot('ivCart',L('Carro senza ruota','Broken cart'),[715,440,440,230],function(){
       note(L('Manca una ruota. Se lo scavalco, si rovescia.','One wheel is missing. If I climb over, it’ll tip.'),2800);
     });
   }else if(aisle()){
     var gap=fresh(list,'c19s2',[753,698,279,218],L('Fra la panca e la corda','Between bench and rope'));
     if(gap){gap.overlay72=false;gap.px=731;gap.py=872;gap.stance72=[731,872];}
   }
   return building;
 };
 // The market uses the close-up with the two real knots. At the back of
 // the store the hammer, strap and wood remain on the same side of the door.
 var originalPic=scenePic;
 scenePic=function(name){
   // Once Yue lifts the case, frame the empty folds and the onion basket.
   // This also applies when she walks back here from the alley.
   if(name==='lotta_1_744'&&S.id==='c13'&&f('c13s1'))
     return draw('img',name,0,0,1500,1000,0,144,684,456);
   return originalPic(name);
 };
 var drawScene=scenery;
 scenery=function(){
   if(!U.talk&&!U.choices&&canvasView()){
     scenePic(extra().ivDown?'lotta_1_744':'mani_1_744');return;
   }
   if(!U.talk&&!U.choices&&crevice()){
     draw('img','lin74',0,0,992,1000,922,515,503,507);
     draw('img','indizi74',992,0,508,1000,869,684,171,337);
     line([992,0,992,1000],gold,3);
     if(S.assist!=='classic')badge(1234,791,L('Colpi','Knocks')+'   '+(extra().ivKnocks||0)+' / 3',359);
     return;
   }
   if(!U.talk&&!U.choices&&aisle()){
     scenePic('passi_1_744');
     actBody(heroId(),S.x,S.y,actorHeight(heroId(),S.y),S.facing,U.distance/49,!!U.walk,false,actorSeed(heroId()),!!U.reach);
     return;
   }
   var now=!U.talk&&!U.choices&&W.current(),door=threshold(now);
   if(door&&!now.away&&interior(now.d.at)){
     scenePic(door[2]);
     actBody(heroId(),S.x,S.y,actorHeight(heroId(),S.y,door[2]),S.facing,U.distance/49,!!U.walk,false,actorSeed(heroId()),!!U.reach);
   }else drawScene();
   if(door){
     var q=places().find(function(t){return t.ivDoor;});
     if(q)badge(q.mx,q.my,q.title,q.w);
   }
 };
 var hudRoute=expansionHUD6;
 expansionHUD6=function(){
   if(crevice()&&extra().ivKnocks)return;
   return hudRoute();
 };
 var screen=storyDraw6;
 storyDraw6=function(){
   if(U.talk&&(U.talk.step74||U.talk.storyKey6)==='c13s4'&&U.talk.index===0){
     draw('img','indizi74',0,0,1500,750,861,343,672,336);box(0,750,1500,250,0,'#071926');box(0,750,1500,3,0,gold);
     return true;
   }
   return screen();
 };
})();
