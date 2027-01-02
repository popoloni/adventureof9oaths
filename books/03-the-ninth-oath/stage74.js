// III · Use the line in the saved dialogue, never an animation timer, to
// identify who is present and what the current observer has actually seen.
function panel74(sheet,n,x,y,w,h,top){
  var rw=619,rh=Math.min(410,Math.round(rw*h/w));
  draw('img',sheet,x,y,w,h,n%2*627+4,Math.floor(n/2)*418+4+Math.min(top||0,410-rh),rw,rh);
}
;(function(){
 var word=casePhrase,L=caseL,voyage='patto74',house='promessa74';
 function plate(sheet,n,top){
   box(0,0,1500,1000,0,'#071926');
   if(sheet===house&&[0,1,2,4,5].includes(n)||sheet===voyage&&[1,3,4].includes(n)){
     // Keep faces and hands in the same frame on both sides of the table.
     panel74(sheet,n,0,0,1500,750,top);
     box(0,0,1500,750,0,'#071926d9');
     panel74(sheet,n,128,0,1244,750,Math.min(18,top));
     box(126,0,2,750,0,gold);box(1372,0,2,750,0,gold);
   }else panel74(sheet,n,0,0,1500,750,top);
   box(0,750,1500,3,0,gold);return true;
 }
 function token(x,y,w,bottom){
   if(bottom)draw('img','fidchell74',x-w*.5,y-w*.458,w,w*.917,34,570,432,397);
   else draw('img','fidchell74',x-w*.307,y-w*.5,w*.614,w,109,24,294,477);
 }
 var icon6=icon;
 icon=function(id,x,y,w){
   if(id==='itemc06s0')return token(x,y,w,false);
   icon6(id,x,y,w);
 };
 // The same bottom and seam drawings serve the inspection and the journal.
 function compare(){
   box(0,0,1500,1000,0,'#071926');draw('save');draw('clip',0,0,1500,750,0);
   scenePic('conti744');draw('restore');box(0,0,1500,750,0,'#110e0d9b');
   token(342,351,577,true);draw('img','fidchell74',846,31,606,597,520,516,499,491);
   txt(L('Pedina del Vallo','Piece from the Wall'),357,673,33,gold,'book','center',621);
   txt(L('Fondo della sacca','Bottom of the pouch'),1147,673,33,gold,'book','center',621);
   box(0,750,1500,3,0,gold);return true;
 }
 var mark=storyData[6].steps[1];mark.keep=['itemc06s0'];
 var entry=fieldNotes6;
 fieldNotes6=function(){
   var notes=entry();
   if(f('c06s1'))notes.push({
     title:L('Pedina e sacca','Piece and pouch'),
     body:L('Tre tratti incrociati sul fondo. I segni si somigliano. Non provano chi ha ordinato l’agguato.',
       'Three crossed strokes underneath. The marks are alike. They do not prove who ordered the ambush.')
   });
   return notes;
 };
 // Westray, then the return to Orkney. Re-examining the saved dialogue
 // cannot update inventory or resolve the question about the sailmaker.
 var ship=storyData[3].steps,landing=storyData[13].steps[4];
 ship[1].after='n>'+word('Diciotto sacchi d’orzo. Solleviamo il cordame. Tre sacchi sono nascosti sotto le spire.','Eighteen sacks of barley. We lift the ropes. Three sacks are hidden under the coils.')+
   '|n>'+word('Il capitano sostiene che fossero bagnati.','The captain claims they were wet.');
 ship[3].after='n>'+word('Il capitano mi mostra la toppa. Ammette di aver speso due sacchi senza permesso.','The captain shows me the patch. He admits spending two sacks without permission.')+
   '|n>'+word('Rischiava di perdere nave ed equipaggio.','He was in danger of losing both ship and crew.');
 landing.after='n>'+word('Alle Orcadi, Sigurd mi aspetta sul molo. Gli porgo la lista col braccio fasciato.','Back in Orkney, Sigurd is waiting on the quay. I offer him the list with my bandaged arm.')+'|'+landing.after;
 var original=storyDraw6;
 storyDraw6=function(){
   var d=U.talk;if(!d)return original();
   var key=d.step74||d.storyKey6,j=d.index;
   if(!key){
     var old=episode().steps.find(function(a){return f(a.flag)&&a.after.split('|')[0]===d.lines[0].join('>');});
     key=old&&old.flag;
     if(!key&&f('c13s4')&&S.id==='c13'&&d.next==='c14')key='c13s4';
   }
   if(key==='c03s1'||key==='c03s2'&&j===0)return plate(voyage,0,68);
   if(key==='c03s3'||key==='c03s2'&&j>0)return plate(voyage,1,39);
   if(key==='c06s1')return compare();
   if(key==='c07s5'&&S.trials6&&S.trials6.c07s5&&S.trials6.c07s5.focus===0)return plate(house,5,45);
   if(key==='c10s5')return j?plate(voyage,3,8):plate(house,4,14);
   if(key==='c13s4')return j<d.lines.length-2?plate(voyage,4,41):plate(house,2,43);
   if(key==='c14s4'&&j===0)return plate(house,3,44);
   if(key==='c14s4'&&j===1){
     box(0,0,1500,1000,0,'#071926');
     draw('img','porta74',0,0,1500,750,0,76,1536,768);
     box(0,750,1500,3,0,gold);
     return true;
   }
   if(key==='c15s2'){
     if(!j)return plate(voyage,5,85);
     box(0,0,1500,1000,0,'#071926');
     draw('img','lembo74',0,0,1500,750,0,189,1536,768);
     box(0,750,1500,3,0,gold);return true;
   }
   if(key==='c18s4'&&d.index>0&&S.trials6&&S.trials6.c18s4)
     return plate(house,S.trials6.c18s4.focus===0?0:1,67);
   return original();
 };
 var area=expeditions6.areas.find(function(a){return a.id==='casa';});
 var desc=area.description7,read=area.returned,paint=area.paint;
 var after='La leva ha aperto il battente. La scala di legno è alla sua sinistra.~The lever opened the door. Wooden stairs stand to its left.';
 var smoke='Il battente è ancora aperto. Il fumo rasenta il pavimento. La scala è a sinistra.~The door is still open. Smoke hugs the floor. The stairs are on the left.';
 function description(i,c){
   if(i===7&&c===14&&f('c14s4'))return after;
   if(i===7&&c===15)return smoke;
   if(i===4&&c===15)return 'Il lembo si tende verso la scala. Il fumo invade solo il passaggio basso.~The cloth streams towards the stairs. Only the low passage is choked with smoke.';
 }
 area.description7=function(i,c,d){return description(i,c)||desc&&desc(i,c,d);};
 area.returned=function(i,c,d){return description(i,c)||read&&read(i,c,d);};
 area.paint=function(i,c,d){
   if(i===7&&c===14&&f('c14s4')){draw('img','porta74',0,0,1500,1000);return;}
   if(i===4&&c===15){draw('img','lembo74',0,0,1500,1000);return;}
   if(i===7&&c===15)return panel74(voyage,5,0,0,1500,1000);
   paint(i,c,d);
 };
})();
