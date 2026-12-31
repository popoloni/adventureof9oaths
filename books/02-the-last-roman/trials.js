(function(){
 var t=function(it,en){return [it,en];};
 function echo(title,question,room,points,hints,confirm){
   return {title:title,question:question,room:room,points:points,hints:hints,echo:true,confirm:confirm};
 }
 var metal=t('La fibbia del messo','The messenger’s buckle');
 trialDefine6('c02s0',{title:metal,pages:[
  echo(metal,t('La stoffa scivola. Che cosa mi arriva attraverso il metallo?','The cloth slips. What reaches me through the metal?'),'strada',[
   [294,451,'horse',t('La redine','The rein'),t('Tira da destra. Nel fango il cavallo scarta, di colpo.','A pull from the right. The horse swerves in the mud.')],
   [751,365,'buckle',t('Il fermaglio','The fastening'),t('Nove tagli. Il dolore è al fianco, ma non vedo il viso di chi lo sente.','Nine cuts. A pain in the side, but I cannot see whose face it is.')],
   [1210,451,'niche',t('La soglia','The threshold'),t('«Più a nord». Poi «Non entrare dalla porta». Non so se è la stessa voce.','“Further north.” Then “Do not use the door.” I cannot tell if it is the same voice.')]
  ],[t('Segui la tensione della redine.','Follow the tension on the rein.'),t('Il dolore non ha un volto.','The pain has no face.'),t('Esamina cavallo, fermaglio e soglia.','Examine horse, fastening and threshold.')],t('Ritrova Runa','Return to Runa'))
 ]});
 trialDefine6('c08s1',{title:t('Il bosco capovolto','The inverted wood'),
  record:{title:t('Le due rive','The two banks'),source:t('Einar · Croce','Einar · Cross'),columns:[
   t('Nell’Eco, acqua a destra e una radice bassa.','In the Echo, water to the right and a low root.'),
   t('Qui l’acqua corre a sinistra.','Here the water runs to our left.'),
   t('Percorrendo il sentiero al contrario le sponde combaciano.','Reversing the path brings the banks together.')]},
  pages:[
  echo(t('Il bosco capovolto','The inverted wood'),t('La stessa croce, da due direzioni. Ricorda su che lato scorre l’acqua.','The same cross from two directions. Remember which side the water runs on.'),'bosco',[
   [306,400,'croce',t('La croce','The cross'),t('La stessa pietra del sentiero laterale, vista oltre la curva.','The same stone on the side path, seen from beyond the bend.')],
   [710,468,'root',t('La discesa','The descent'),t('Sotto una radice, poi fra due rocce. Devo abbassare la testa.','Under a root, then between two rocks. I have to duck.')],
   [1198,377,'water',t('Il torrente','The stream'),t('Acqua alla mia destra. Quando siamo arrivati era a sinistra.','Water on my right. It was on the left when we arrived.')]
  ],[t('Tocca le tre tracce.','Touch all three traces.'),t('Da che lato è il fiume nei miei ricordi?','Which side was the river on in my memories?'),t('Da qui scende alla mia sinistra.','From here it runs down my left side.')],t('Traccia le rive','Trace the banks')),
  {title:t('Due disegni di una riva','Two drawings of a bank'),question:t('Ruota la seconda traccia finché acqua e radice sono sullo stesso lato del sentiero.','Turn the second trace until the water and root lie on the same side of the path.'),
   focusCount:4,draw:function(p,button){
    [403,1095].forEach(function(x,i){
      box(x-297,251,594,335,19,'#edd9ad','#a5814d',3);
      txt(i?caseL('Il segno','The mark'):caseL('La nostra strada','Our road'),x,282,30,ink,'book');
      draw('save');draw('move',x,444);draw('turn',i?(2+Math.max(0,p.focus))*Math.PI/2:0);
      line([-140,-115,-93,-80,-93,-23,-131,27,-104,116],'#307486',16);
      line([6,-113,-15,-62,0,-13,-5,57,15,113],'#624932',7);
      trialGlyph6('root',86,-45,60,'#783c22');trialGlyph6('croce',36,62,50);
      draw('restore');
    });
    button('turn',caseL('Ruota','Turn'),1095,636,275,true);
   },
   tap:function(p,id){if(id==='turn')p.focus=(Math.max(0,p.focus)+1)%4;},
   ready:function(p){return p.focus>=0;},
   check:function(p){if(p.focus!==2)return t('La radice finirebbe nel torrente o l’acqua attraverserebbe il sentiero.','The root would be in the stream or the water would cross the path.');},
   prompt:t('Il tratto azzurro indica l’acqua. La croce rimane sulla terraferma.','Blue marks the water. The cross stays on dry ground.'),
   confirm:t('Confronta','Compare'),
   hints:[t('Osserva la riva, non la direzione di marcia.','Watch the bank rather than the direction of travel.'),t('Il testimone poteva camminare verso di noi.','The witness might have been coming towards us.'),t('Due quarti di giro dalla posizione di partenza.','Two quarter turns from the starting position.')]
  }
 ]});
 trialDefine6('c09s0',{pages:[
  echo(t('Chi sedeva al fuoco?','Who sat at the fire?'),t('I piedi, la pietra, il racconto. Cerca il punto in cui cambia il tempo.','Feet, stone, story. Find where the time changes.'),'vallo',[
   [290,423,'light',t('Calore','Heat'),t('Stivali sul pavimento. Sento la pietra scaldarsi.','Boots on the floor. The stone grows warm.')],
   [746,396,'bowl',t('Una crepa','A crack'),t('Cade una ciotola. Il suono si spezza. Ancora silenzio.','A bowl falls. Its sound breaks. Silence again.')],
   [1180,435,'figures',t('Altre voci','Other voices'),t('La cenere è fredda da secoli. Ora due voci raccontano che qui morì un comandante.','The ash has been cold for centuries. Now two voices say a commander died here.')]
  ],[t('Segui il calore.','Follow the warmth.'),t('Dove si spezza il suono?','Where does the sound break?'),t('La storia del comandante arriva dopo il silenzio.','The commander’s story comes after the silence.')],t('Rispondi ad Aila','Answer Aila'))
 ]});
 trialDefine6('c15s1',{pages:[
  {title:t('La tavoletta coperta','The covered tablet'),label:t('Prima del contatto','Before contact'),
   question:t('Aila mi porge la cera. Distingui quello che speriamo di sentire dal dettaglio aggiunto più tardi.','Aila hands me the wax. Separate what we hope to hear from the detail added later.'),
   tokens:[
    ['corda',t('Corda tesa','A taut rope'),t('Si racconta che Decimus tagliò una corda.','They say Decimus cut a rope.'),1],
    ['panno',t('La ferita è al fianco','Wounded in the side'),t('Yrsa parla della ferita. Soltanto il testo tardo dice dove.','Yrsa mentions a wound. Only the late text says where.'),0],
    ['legno',t('Bambino dietro la porta','Child behind the door'),t('Il salvataggio appartiene alla storia che ho imparato.','The rescue is part of the story I learned.'),1]],
   to:[t('Aggiunta tarda','Later addition'),t('Racconto già noto','Familiar account')],
   hints:[t('Seleziona un dettaglio per rileggere Aila.','Select a detail to hear Aila again.'),t('Yrsa parla del bambino, della corda e di una ferita.','Yrsa mentions a child, a rope and a wound.'),t('Tra le aggiunte va solo la posizione della ferita.','Only the location of the wound is a later addition.')],confirm:t('Copri la cera','Cover the wax')},
  echo(t('Il manico d’osso','The bone handle'),t('Ritrova il punto in cui il fuoco cambia.','Find where the fire changes.'),'vallo',[
   [263,440,'light',t('Fiamme alte','High flames'),t('Pianto, corda, rosso sul fianco. La mano tira forte.','Crying, a rope, red on a side. A hand pulls hard.')],
   [746,381,'lama',t('Il manico','The handle'),t('Il pianto svanisce. Il manico sale lentamente sopra un altro fuoco.','The crying fades. The handle rises slowly over another fire.')],
   [1164,478,'light',t('Le braci','Embers'),t('Ora sono dita vecchie a stringerlo. «Era sua». Una voce mi richiama.','Old fingers hold it now. “It was his.” A voice calls me back.'),66]
  ],[t('Cerca entrambe le fiamme.','Find both flames.'),t('Quanto è grande il secondo fuoco?','How big is the second fire?'),t('Ascolta il vecchio alle braci.','Listen to the old man by the embers.')],t('Segui Sigurd','Follow Sigurd'))
 ]});
 trialDefine6('c15s4',{label:t('Casa di Edric','Edric’s house'),title:t('Quale coltello?','Which knife?'),
  record:{title:t('Due fuochi','Two fires'),source:t('Aila · Inventario','Aila · Inventory'),columns:[
   t('Un vecchio solleva il coltello.','An old man lifts the knife.'),
   t('La nota documenta una commemorazione.','The note records a commemoration.'),
   t('L’oggetto può custodire la storia di una lama perduta.','The object can preserve the story of a lost blade.')]},pages:[
   {question:t('A quale fonte puoi affidare ogni riga del cartiglio?','Which source supports each line of the label?'),
    tokens:[
     ['lama',t('Lama posseduta da Decimus','Blade owned by Decimus'),t('Nessuna data collega questo manico al primo Lucius.','No date links this handle to the first Lucius.'),2],
     ['fuoco',t('Due fuochi e una voce','Two fires and a voice'),t('Non vedo un fuoco sulla pagina. L’ho sentito.','There is no fire on the page. I felt it.'),0],
     ['carta',t('Lama scelta per ricordarlo','Blade chosen in his memory'),t('«Scelto per rappresentare il coltello di Decimus, essendo perduto l’originale».','“Chosen to represent the knife of Decimus, the original being lost.”'),1]],
    to:[t('Eco','Echo'),t('Nota di commemorazione','Memorial note'),t('Manca un riscontro','Unverified')],
    hints:[t('Quante mani hanno sollevato il manico?','How many hands raised the handle?'),t('Il secondo fuoco appartiene alla percezione.','The second fire belongs to the perception.'),t('La nota dice che l’originale è perduto. Nessuna prova del possesso.','The note says the original is lost. No proof of ownership.')]
   }
  ]});
})();
