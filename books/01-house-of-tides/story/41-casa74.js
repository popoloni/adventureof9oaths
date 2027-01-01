// Prologue through the archive. Every image state is a projection of the
// existing story flags and dialogue, so skipping or loading needs no timer.
Object.assign(translations.en,{
 'Porta la torcia a sinistra o a destra. Da che lato si vede il taglio?':'Set the torch to the left or the right. Which side reveals the cut?',
 'La tengo con me. Il mio letto è quello con la coperta rossa.':'I’ll keep it with me. My bed is the one with the red blanket.',
 'La cassa è nella borsa. Posso trascinarla su questo letto.':'The chest is in my bag. I can drag it onto this bed.',
 'La cassa è nella borsa. Nell’ala ovest, selezionala e tocca il letto a sinistra. Puoi anche trascinarla sul letto.':'The chest is in your bag. In the west wing, select it and tap the bed on the left. You can also drag it onto the bed.',
 'Dal cortile entra nell’ala ovest. Seleziona la cassa nella borsa e tocca il letto con la coperta rossa.':'Enter the west wing from the yard. Select the chest in your bag and tap the bed with the red blanket.',
 'Cima della vela':'Sail rope',
 'Prima ammaina la vela. Non lasciarla così con questo vento.':'Lower the sail first. Don’t leave it up in this wind.',
 'La cucitura si apre quando la tela è tesa.':'The seam opens when the cloth is taut.',
 'Prima allenta la cima.':'Slacken the rope first.',
 'Prendi la cima alla sinistra della vela. Esamina la tela quando è tesa.':'Take the rope to the left of the sail. Examine the canvas when it’s taut.',
 'Ammaina la vela':'Lower the sail',
 'Tocca di nuovo la cima a sinistra della vela, poi parla con Torsten.':'Tap the rope to the left of the sail again, then talk to Torsten.',
 'La chiave?':'The key?',
 'Einar entrò per ultimo.':'Einar was the last to enter.',
 'Runa posò sul tavolo il chiodo, il cuoio e il segno copiato da Aila.':'Runa laid the nail, the leather and Aila’s copy of the mark on the table.'
});
// The same physical wall has different props on different visits. Do not
// change the room id: saves, navigation and the map keep using 'muro'.
function seaWall752(id){
 if(id==='patto'||id==='fratelli17')return 'muro';
 if(id==='muro14'||id==='cortile14')return 'muroUmido752';
 if(id==='notte17')return 'muroNotte752';
 return 'muroGiorno752';
}
// Slot thumbnails have to follow the saved scene, even from the title.
var readHouseSlot752=slotRead;
slotRead=function(index){
 var slot=readHouseSlot752(index);
 if(slot&&slot.room==='muro')slot.room=seaWall752(JSON.parse(slot.raw).id);
 return slot;
};
function casaBackdrop74(room){
 if(room==='muro')return seaWall752(S.id);
 if(S.walk6)return room;
 // Same hull, other weather. The room key stays, so saves are unaffected.
 if(S.id==='i_mare')return 'scogli';
 // Leif's repair happens in the yard, not out at sea.
 if(S.id==='v8scafo')return 'porto';
 if(S.id==='domani'&&!f('nascosto'))return 'casa74floor';
 if(S.id==='vela'&&f('tesa6'))return 'casa74sail';
 if(S.id==='lampo3'){
  if(f('segno6'))return 'casa74light';
  if(f('v7Ombra'))return 'casa74shadow';
 }
 return room;
}
var casaProps74={
 coin:[53,61,375,398],shard:[510,32,394,443],hood:[1005,45,401,419],
 nail:[625,550,193,495],leather:[976,612,434,363]
};
function prop74(id,x,y,h){
 var p=casaProps74[id],w=h*p[2]/p[3];
 draw('img','casa74props',x-w/2,y-h/2,w,h,p[0],p[1],p[2],p[3]);
}
// The near fist changes position in each frame of Einar's walk. Split
// blade and pommel at the grip so the fingers remain in front of it.
function walkingSword74(frame,origin){
 var hand=[[0,0],[161,264],[294,228],[370,226],[178,259],[202,270]][frame];
 draw('save');draw('move',hand[0]-origin[0],hand[1]-origin[1]);
 draw('turn',2.10);
 draw('img','casa74props',-36,-186,72,172,154,508,182,436);
 draw('img','casa74props',-13,13,26,19,212,1015,66,48);
 draw('restore');
}
function table74(){
 // The old 11-line and the new 12-line entrances both end at the coffer.
 var d=U.talk,opening=d&&S.id==='domanda'&&d.lines.length>=11;
 if(opening&&d.index<d.lines.length-7)return;
 if(opening&&d.index<d.lines.length-1){
  draw('save');draw('move',667,435);draw('turn',1.31);prop74('nail',0,0,90);draw('restore');
  prop74('leather',755,438,53);icon('cera',855,432,81);
 }else{
  icon('fibbia',669,435,81);prop74('coin',759,439,57);prop74('shard',850,430,68);
 }
}
(function(){
 // Stand clear of the loose tile and the tear. Use the same rope screen
 // position while the sail is in either state.
 scenes.domani.x=330;
 scenes.vela.tasks[0][2]='Prendi la cima alla sinistra della vela. Esamina la tela quando è tesa.';
 // Keep Fionn's outstretched hand and key in the same accessible target.
 var block=blockActor;
 blockActor=function(q){
  block(q);
  if(S.id==='chiave3'&&q.actor==='fionn'&&!f('furto')){
   q.x-=45;q.w+=90;
  }
 };
 more6('vela',function(){
   building.forEach(function(q){if(q.id==='cima'||q.id==='vela')q.stance72=[597,798];});
 });
 var baseTask=task;
 task=function(){
  if(S.id==='vela'&&!S.walk6&&f('schiocco')&&f('tesa6'))
    return ['','Ammaina la vela','Tocca di nuovo la cima a sinistra della vela, poi parla con Torsten.'];
  return baseTask();
 };
 // Sprites have different cloak lengths and sword overhangs.
 // Anchor the soles at the same points as the interaction and its shadow.
 function pose(region,pivot,x,y,h,mirror){
  var scale=h/region[4];
  footShade72(x,y,.41*h,h,false);
  draw('save');draw('move',x,y);draw('scale',mirror*scale,scale);
  draw('img',region[0],region[1]-pivot,-region[4],region[3],region[4],
       region[1],region[2],region[3],region[4]);
  draw('restore');
 }
 var ordinaryActor=performDirectedNPC,ordinaryHero=hero;
 performDirectedNPC=function(q){
  if(S.id==='cortile2'&&q.actor==='sigurd')
   return pose(['casa74actors',755,2,577,715],1130,q.mx,q.foot,q.ht,q.direction>0?-1:1);
  if(S.id==='chiave3'&&q.actor==='fionn'&&!f('furto'))
   return pose(['casa74actors',1562,8,465,710],1784,q.mx,q.foot,q.ht,q.direction);
  if(S.id==='stivali'&&q.actor==='sigurd'){
   var d=U.talk,early=d&&d.lines.length===5&&d.index<2;
   var washing=f('battuta')&&d&&d.lines.length===2&&d.index===0;
   if(!early&&(!f('scuse')||washing))
    return pose(['casa74boots',0,4,240,760],116,q.mx,q.foot,q.ht,q.direction);
  }
  ordinaryActor(q);
 };
 hero=function(people){
  if(S.id==='cortile2'&&!U.walk&&!U.reach)
   return pose(['casa74actors',91,8,503,710],339,S.x,S.y,actorHeight('einar',S.y),S.x>1080?-1:1);
  ordinaryHero(people);
 };
})();
