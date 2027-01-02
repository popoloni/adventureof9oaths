// I · Beta 8. The new observations are optional. Both the scenery and the
// wayfinding controls use the existing paths, tide, inventory and save state.
Object.assign(translations.en,{
 'La striscia di luce arriva fino ai miei piedi. Aila, la lucerna!':'That streak of light reaches my feet. Aila, the lamp!',
 'Sotto la porta non passa più luce.':'No light comes through under the door now.',
 'Aila coprì la lucerna. Yrsa chiuse l’ultimo spiraglio con la coperta.':'Aila shielded the lamp. Yrsa closed the last gap with the blanket.',
 'Da questo lato si vedeva la luce. Per prendere la misura devo partire dallo stipite.':'The light showed on this side. To measure it I have to start at the jamb.',
 'Sotto, la coperta. A destra, lo stipite dove Aila ha segnato il lampo.':'The blanket below. On the right, the jamb where Aila marked the flash.',
 'La cima sembra intera. Ma dalla cornice ho visto dove si separa.':'The peak looks whole. But up on the ledge I saw where it splits.',
 'Dalla spiaggia non si vedeva. Ora fra le due punte passa un filo di cielo.':'I couldn’t see it from the beach. Now there’s a thread of sky between the peaks.',
 'Tieni d’occhio il tetto, io guardo la prua.':'Watch the roof. I’ll watch the bow.',
 'La schiuma passa dall’altro lato della prua. La corrente è cambiata.':'The foam is running past the other side of the bow. The current has turned.',
 'Guarda il tetto rispetto alla fenditura.':'Watch the roof against the cleft.',
 'Alle panche dicono che ha riso in faccia alla morte.':'On the benches they say he laughed in the face of death.',
 'Allora fra due giorni avrà ucciso il mare a mani nude.':'Then in two days he’ll have killed the sea with his bare hands.',
 'Fionn ha ragione. Dovrebbero chiederlo a Sigurd.':'Fionn’s right. They should ask Sigurd.',
 'Di nuovo quella risata. Ogni volta c’è un’onda più alta.':'That laugh again. The waves get higher with every telling.',
 'Conta i ribattini, Einar. Per cambiare una tavola devo toglierli e batterne di nuovi.':'Count the rivets, Einar. To replace a plank I have to take them out and hammer in new ones.',
 'Due per tavola. Il legno sotto resta dov’è.':'Two to a plank. The wood underneath stays put.',
 'Adesso batti sul legno, fra i due ribattini.':'Now tap the wood between the two rivets.',
 'I ribattini tengono giù la tavola. La curva continua sotto.':'The rivets hold the plank down. The curve goes on underneath.',
 'Allora era lì prima che tu la fissassi.':'Then it was there before you fastened it.',
 'Questa tavola, sì. Della barca non so dirti.':'Before this plank, yes. I couldn’t say about the boat.',
 'La via del ritorno voglio disegnarla io. Anche se la troviamo al buio.':'I want to draw the way back myself. Even if we find it in the dark.',
 'Hai promesso anche le mie braccia.':'You promised him my arms too.',
 'Le mie per prime. Se ti lasciavo trattare, gli davi la barca.':'Mine first. If I’d let you do the bargaining, you’d have given him the boat.',
 'Cinque a bordo. Einar, guarda a prua.':'Five aboard. Einar, look ahead.',
 'Le creste si rompevano verso est. Se cambiano verso, giriamo anche noi.':'The crests were breaking east. If they turn, so do we.',
 'Il nodo è qui, intorno al sasso. Se lo sciolgo adesso perdiamo la barca.':'Here’s the knot, round the rock. If I undo it now we’ll lose the boat.',
 'Tengo la poppa. Quando lasci la cima, prendiamo il canale.':'I’ll hold the stern. When you let go of the line, we’ll take the channel.',
 'La cima è a portata di mano. Prima dobbiamo essere tutti qui.':'The line is within reach. We all need to be here first.',
 'Dallo stipite allo spigolo. Undici passi dentro, quattordici fuori.':'From the jamb to the corner. Eleven paces inside, fourteen outside.',
 'Aspetta qui. Provo a contare dalla porta, da una parte e dall’altra.':'Wait here. I’ll count from the door, on both sides.',
 'Aila tornò sotto la scala, poi ripercorse il tratto lungo il muro.':'Aila went back under the stairs, then walked the length of the wall again.',
 'Undici passi dentro. Qui fuori me ne servono quattordici.':'Eleven paces inside. Out here it takes me fourteen.',
 'Adesso porta il nodo dall’altra parte. Vediamo dove cade.':'Now take the knot to the other side. Let’s see where it falls.'
});

// The room can close after the Echo. The outside of the same threshold
// remains inspectable on the way out and on later visits to the passage.
function doorLight8(outside){
 var p=outside?[1239,743,222,98]:[148,678,152,91];
 h('spiraglio8',caseL('Sotto la porta','Under the door'),p[0],p[1],p[2],p[3],function(){
   if(!f('luce'))return say('La striscia di luce arriva fino ai miei piedi. Aila, la lucerna!');
   if(f('sogliaBuia8'))return say('Sotto la porta non passa più luce.');
   mark('sogliaBuia8');
   if(outside)return say('n>Aila coprì la lucerna. Yrsa chiuse l’ultimo spiraglio con la coperta.|Da questo lato si vedeva la luce. Per prendere la misura devo partire dallo stipite.');
   say(f('segno6')?'Sotto, la coperta. A destra, lo stipite dove Aila ha segnato il lampo.':'Sotto la porta non passa più luce.');
 });
}
more6('arco',function(){doorLight8(false);}); // risveglio4 calls arco.setup
more6('esterno4',function(){doorLight8(true);});

// In the close-up a bare hand can feel the heads at either end. With
// the pebble selected the whole board still sounds, even at the ends.
more6('v8scafo',function(){
 if(U.selected)return;
 [0,1,2].forEach(function(i){
  var plank=building.find(function(q){return q.id==='asse'+i;});
  plank.x=475;plank.w=538;
  [426,1060].forEach(function(x,j){
   h('ribattino8_'+i+'_'+j,caseL('Ribattino','Rivet'),x,365+i*125,92,100,function(){
    if(f('ribattini8'))return say('leif>Adesso batti sul legno, fra i due ribattini.');
    mark('ribattini8');
    say('leif>Conta i ribattini, Einar. Per cambiare una tavola devo toglierli e batterne di nuovi.|Due per tavola. Il legno sotto resta dov’è.');
   });
  });
 });
});

// Clone only the active exit's action. A flooded path cannot reappear, and
// the lookout, the hidden track and the approach to the wall still apply.
[
 ['i_conca','i_riparo',1317,305,203,113],
 ['i_gradoni','i_soglia',1185,401,165,143],
 ['i_muro','i_soglia',1370,543,168,132],
 ['i_cappella','i_soglia',772,382,174,139]
].forEach(function(d){
 more6(d[0],function(){
  var path=building.find(function(q){return q.id==='via_'+d[1];});
  if(path)h('sentiero8_'+d[1],path.title,d[2],d[3],d[4],d[5],path.action);
 });
});

more6('i_cala',function(){
 h('nodo8','Cima di prua',631,546,118,113,function(){
   if(f('i_nodo8')&&!f('i_corrente'))return say('La cima è a portata di mano. Prima dobbiamo essere tutti qui.');
   mark('i_nodo8');
   say(f('i_corrente')?'aila>Tengo la poppa. Quando lasci la cima, prendiamo il canale.':'Il nodo è qui, intorno al sasso. Se lo sciolgo adesso perdiamo la barca.');
 });
 building[building.length-1].stance72=[736,789];
});

// A restored older save may lack the first survey. Aila can take it here,
// but the player still needs Otryg's cord and both ends of the wall.
replace6('fuori','aila',function(){
 if(!f('misura6')){
   mark('misura6');
   return say('aila>Aspetta qui. Provo a contare dalla porta, da una parte e dall’altra.|n>Aila tornò sotto la scala, poi ripercorse il tratto lungo il muro.|aila>Undici passi dentro. Qui fuori me ne servono quattordici.');
 }
 if(f('esterno'))return say('aila>Adesso porta il nodo dall’altra parte. Vediamo dove cade.');
 say('aila>Dallo stipite allo spigolo. Undici passi dentro, quattordici fuori.|aila>Usa la stessa corda, da fuori e da dentro. Segna il nodo dove finisce la parete.');
});
