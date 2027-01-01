// The island plates are local to book I. Keep the 7.3 room keys, exits and
// checkpoint identities so an existing save can resume during an expedition.
Object.assign(translations.en,{
 'Cerca la lana dietro la rimessa e un sasso sul molo. Uniscili nella sacca.':'Find the wool behind the boathouse and a stone on the quay. Combine them in the bag.',
 'Parla in privato con Leif':'Talk to Leif in private',
 'Dietro la rimessa, di’ a Leif come pensate di tornare tutti e cinque.':'Behind the boathouse, tell Leif how the five of you plan to return together.',
 'Torna alle reti. Tocca la barca rossa ormeggiata a sinistra.':'Go back to the nets. Tap the red boat moored on the left.',
 'Il cesto della lana è sul retro, dove si rammendano le reti.':'The wool basket is round the back, where they mend the nets.',
 'Prima devo parlare con Leif. Mi aspetta dietro la rimessa.':'I need to talk to Leif first. He’s waiting behind the boathouse.',
 'Lo avvolgo nella lana. Pesa come il mio. Da dieci passi non li distingueranno.':'I’ll wrap it in the wool. It weighs as much as mine. At ten paces they won’t tell them apart.',
 'Una pezza di lana. Ci posso avvolgere un sasso della stessa misura del frammento.':'A scrap of wool. I can wrap it round a stone the size of the fragment.',
 'Vista dalla cappella':'View from the chapel',
 'Da quale struttura viene la lana?':'Which structure did the wool come from?',
 'Dal muro lungo il mare.':'From the wall along the shore.',
 'Tocca il dettaglio al centro della vista.':'Tap the detail in the middle of the view.',
 'Torna alla cala':'Back to the cove',
 'Torna alla barca rossa e scruta il largo.':'Return to the red boat and look out to sea.',
 'Esamina gli scogli e la corrente, oppure scruta il largo per cercare gli inseguitori.':'Study the rocks and the current, or look out to sea for the pursuers.',
 'Quanto distano le rocce?':'How far away are the rocks?',
 'In che direzione va la schiuma?':'Which way is the foam moving?',
 'Otto passi':'Eight paces',
 'Risacca':'Undertow',
 'Devo poter vedere il largo. Potrebbero averci seguiti.':'I need a clear view out to sea. They may have followed us.',
 'Scruta il largo':'Look out to sea'
});

function islandGround74(){
 var d=U.talk;
 // Releasing the mooring is visible throughout the departure speech. The
 // duplicate boat in the shed is permanently out of service.
 if(S.id==='partenza'||S.id==='i_reti'){
   scenePic('isola74reti');
   if(!(d&&d.next==='i_imbarco'))draw('img','isola74nodo',368.16,449.22,173.83,242.19);
 }
 if(S.id==='i_rimessa')scenePic('isola74rimessa');
 // A clean negative plate removes the arriving boat at first, and the knot
 // only AFTER the player unfastens it. Both decisions survive save/reload.
 if(S.id==='i_cala'){
   if(!d||d.next!=='tempesta'||d.index<d.lines.length-1)
     draw('img','isola74libera',1020,0,480,1000,1044,0,492,1024);
 }
 if(S.id==='tempesta'&&f('i_cima')){
   draw('img','isola74libera',0,0,875,1000,0,0,896,1024);
 }
}

// A fixed hinge and a few twisted fibres, leaning in the draught. The reduced
// motion version uses a readable still silhouette instead of an idle loop.
function wool74(){
 var wind=S.still6?0:Math.sin((U.perform||0)*.0034)*4;
 var x=226+wind,y=653-wind*.32;
 line([183,594,182,606,188,620,207,642,x,y],'#241e22ae',9);
 line([183,594,182,606,188,620,207,642,x,y],'#26627d',6);
 line([181,594,181,606,186,620,205,642,x-1,y],'#9dd6e0',2.4);
 line([184,596,184,610,193,622,204,638,x+2,y-2],'#649dc0',1.8);
 line([x-9,y-5,x+4,y-2,x+10,y-4],'#94cddd',1.7);
 line([x-6,y-2,x+6,y+3,x+12,y+3],'#b3dfe2',1.4);
 line([x-16,y-10,x-9,y-1,x+1,y+7],'#599bb2',1.5);
}
function islandDetailView74(){
 if(S.id==='i_cappella'&&f('i_nicchia')&&!f('i_origine')){
   if(U.choices&&U.choices.title==='Da quale struttura viene la lana?'){
     // The low wall, open strip of grass and high tomb remain above the choices.
     scenePic('isola74vista');
     islandSign6('Vista dalla cappella',750,86,476);
   }else if(!U.talk&&!U.choices&&!U.selected){
     box(49,169,476,218,14,'#0b2436f5','#d7b477',2);
     draw('img','isola74vista',55,175,464,158,0,83,1080,368);
     txt('Vista dalla cappella',287,359,30,cream,'book','center',454);
   }
 }
 // Fill the view with the exact rock face or current seen from the beach.
 // Neither close-up has a separate party of characters or leads to a third
 // room. Tapping the detail records the observation, not opening the view.
 if(S.id==='i_affiora'||S.id==='i_canale'){
   if(S.id==='i_affiora')draw('img','tempesta',0,0,1500,1000,0,144,756,504);
   else draw('img','isola74libera',0,0,1500,1000,640,148,837,558);
 }
 var shot=islandPlate75();
 // The third drawing covers the scene after the other details, in islandAfter6.
 if(shot&&shot!=='arvid')scenePic(shot);
}
// The full-page drawings of chapter 13. Each one replaces the whole scene for
// a few lines, with the faces in the upper third of the picture.
function islandPlate75(){
 if(S.id!=='tempesta'||!U.talk)return '';
 if(sceneCue()==='spallaIsola')return 'arvid';
 if(sceneCue()==='lancioIsola')return U.talk.index===4?'isola74presa':'';
 return U.talk.lines[0][1].indexOf('Dalla seconda barca')===0&&U.talk.index<2?'isola74sbarco':'';
}
// Move the speech box below them, as the close-up rooms in book.json do.
var boxAtTop75=speech;
speech=function(){
 if(!islandPlate75())return boxAtTop75();
 var rooms=book.bottomDialogue;
 try{book.bottomDialogue=rooms.concat(S.room);boxAtTop75();}
 finally{book.bottomDialogue=rooms;}
};
