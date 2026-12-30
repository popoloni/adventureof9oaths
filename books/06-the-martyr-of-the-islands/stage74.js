// VI · All close-ups follow the existing speech cursor. A 7.3 save still
// carries the original Italian lines even when the reader plays in English.
;(function(){
 var l=caseL,legacy={},before=storyDraw6;
 [0,1,3,6,9,14].forEach(function(n){
   storyData[n].steps.forEach(function(a){legacy[a.after]=a.flag;});
 });
 function beat(d){
   if(d.step74||d.storyKey6)return d.step74||d.storyKey6;
   var k=legacy[d.lines.map(function(a){return a.join('>');}).join('|')];
   return k&&k.slice(0,3)===S.id?k:'';
 }
 function narration(it,en){return 'n>'+casePhrase(it,en);}
 storyData[0].steps[1].after=[
   narration('Cinque.','Five.'),
   narration('Una sesta vela.','A sixth sail.'),
   narration('Poi due ancora. Tutte coi colori della Casa.','Then two more. All flying the colours of the House.')
 ].join('|');
 storyData[0].steps[2].after=[
   narration('Dalle tre nuove vele, pericolo per lo jarl. Riserva.','From the three new sails, danger to the jarl. Reserve.'),
   narration('Dalla nave di Sigurd, una smentita. Avanti con l’incontro.','From Sigurd’s ship, no such order. Proceed with the meeting.')
 ].join('|');
 var belts=storyData[1].steps[4],lines=belts.after.split('|');
 lines.splice(0,1,
   narration('Arni appese la cintura per primo. Harek lo seguì.','Arni hung up his sword belt first. Harek followed.'),
   narration('Nella sala accanto Tomas allineò tre copie dell’accordo.','In the adjoining hall Tomas laid out three copies of the agreement.'));
 belts.after=lines.join('|');

 function still(i){
   draw('img','isole74',0,0,1500,750,4+Math.round(i%3*1448/3),16+Math.round(Math.floor(i/3)*1086/4),474,237);
 }
 function ground(room){
   draw('save');draw('clip',0,0,1500,750);draw('move',0,-110);drawRoom(room);draw('restore');
   box(0,0,1500,750,0,'#06131e78');
 }
 function paper(header,main,tail){
   draw('img','indizi74',219,38,1062,657,119,346,538,333);
   txt(header,750,204,49,'#6d3522','book','center',722);
   txt(main,750,343,70,'#482b21','italic','center',728);
   txt(tail,703,455,46,'#57301f','italic','center',595);
 }
 function signal(s,lower){
   box(lower?281:47,lower?651:45,lower?938:1046,74,13,shade,gold,2);
   txt(s,lower?750:570,lower?688:82,35,cream,'book','center',898);
 }
 function fleet(count,which){
   still(0);
   for(var i=0;i<count;i++){
     var near=i>=5,w=near?242:185,x=near?736+(i-5)*297:532+i*208,y=near?642:445;
     draw('save');draw('clip',x-w/2,y-w*.533,w,w*.533);
     draw('img','indizi74',x-w/2,y-w*.533,w,w*.542,71,0,627,340);
     draw('restore');
     // A signal comes from a particular hull. Nothing identifies who sent
     // the three ships. Their sails carry exactly the same colours.
     if((which===1&&near)||(which===2&&i===2))
       draw('img','indizi74',x+w*.31,y-w*.48,34,65,which===1?294:1058,681,which===1?172:188,342);
   }
   if(which===1)signal(l('Le tre vele · Pericolo per lo jarl','The three sails · The jarl is in danger'));
   if(which===2)signal(l('La nave di Sigurd · Avanti con l’incontro','Sigurd’s ship · Proceed with the meeting'));
 }
 storyDraw6=function(){
   var d=U.talk;if(!d)return before();
   var i=d.index,n=d.lines.length;
   switch(beat(d)){
     case 'c00s0':
       ground('nave');
       paper(l('Egilsay · Accordo','Egilsay · Agreement'),l('Cinque navi','Five ships'),l('per ciascuna parte','on either side'));
       break;
     case 'c00s1':fleet(n===1?8:[5,6,8][i]);break;
     case 'c00s2':fleet(8,n===1?2:i+1);break;
     case 'c01s0':
       if(i!==2)return before();
       fleet(8);signal(l('Le tre riserve restano ferme','The three reserves hold their position'));break;
     case 'c01s2':still(1);break;
     case 'c01s4':still(i===0?2:3);break;
     case 'c03s0':still(4);break;
     case 'c03s1':still(5);break;
     case 'c03s3':
       for(var j=0;j<3;j++){
         draw('img','mantelli74',500*j,0,500,750,456*j+76,3,300,450);
         box(500*j+18,642,464,76,10,shade,gold,1);
         txt([l('Dal muro','From the wall'),l('Dalla fonte','From the spring'),l('Dalla siepe','From the hedge')][j],250+500*j,680,33,cream,'book');
       }
       break;
     case 'c06s4':
       if(i===0)still(6);
       // Also holds for four-line saves where entry and impact share a line.
       else if(i===n-2)still(7);
       else return before();
       break;
     case 'c09s4':still(8);break;
     case 'c14s0':still(9);break;
     case 'c14s1':
       ground('luogo6b');
       paper(l('La lettera sui pascoli','The grazing letter'),l('… di chiedere …','… to request …'),l('il riesame','a review'));break;
     case 'c14s2':
       still(9);signal(l('Wick · Una richiesta di riesame','Wick · A request for a review'),true);break;
     case 'c14s3':
       still(10);signal(l('Kirkwall · Copia privata per Einar','Kirkwall · Private copy for Einar'),true);break;
     case 'c14s4':still(11);break;
     default:return before();
   }
   box(0,750,1500,250,0,'#071926');box(0,750,1500,3,0,gold);
   return true;
 };

 // The floor is shared with the shore. The cloth and spear must be touched
 // exactly where they are painted and not underneath a witness.
 storyData[3].backdrop=function(flags){return flags.c03s1||flags.c03s2?'fonte74':flags.c03s0?'luogo6a':'marea';};
 storyData[14].backdrop=function(flags){return flags.c14s3?'sala':'luogo6b';};
 // Use the indoor lamp and dust over the warehouse, never the harbour waves.
 var outside=caseWeather;
 caseWeather=function(id){return id==='c14'?'c04':outside(id);};
 var locate=objectPoint,arrange=directPlaces;
 objectPoint=function(a){
   if(a.flag==='c03s1')return [303,626];
   if(a.flag==='c03s3')return [741,900];
   if(a.flag==='c14s1')return [1230,465];
   return locate(a);
 };
 directPlaces=function(group){
   arrange(group);
   if(S.id!=='c03'||!f('c03s0'))return;
   group.forEach(function(q){
     if(q.actor==='lifolf'){q.mx=127;q.px=361;blockActor(q);}
   });
 };
 var views=trialsByStep6.c03s3.pages[0].tokens;
 views.forEach(function(v,i){
   v[0]='sguardo74_'+i;
   props[v[0]]=['mantelli74',i*456+2,2,452,452];
 });
 var trial=trialDraw6;
 trialDraw6=function(){
   var painted=trial();
   if(painted&&U.trial6==='c03s3'){
     var j=S.trials6.c03s3.hold;
     if(j>=0){
       box(673,333,266,266,5,gold);
       icon(views[j][0],806,466,260);
     }
   }
   return painted;
 };
 var island=expeditions6.areas.find(function(a){return a.id==='egilsay';});
 var description=island.description7;
 island.description7=function(i,c){
   if(i===1&&(f('c03s2')||c>3))
     return 'La tela del pane è stata usata per Hrafn. La cesta è scoperta.~The bread cloth went to Hrafn. The basket is uncovered.';
   return description(i,c);
 };
 island.icon7=function(i){if(i===1&&(f('c03s2')||page().ch>3))return 'acqua';};
})();
