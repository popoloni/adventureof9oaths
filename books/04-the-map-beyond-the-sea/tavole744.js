// The transitions are lines attached to an existing dialogue, so a save
// still resumes at the same cursor. The route and all evidence IDs survive.
(function(){
 var t=casePhrase,l=caseL,prev=storyDraw6;
 function bridge(ch,i,it,en,shot){
   var c=storyData[ch],a=c.steps[i],text=t(it,en);
   a.after+='|n>'+text;
   if(shot)bridges[text]=shot;
 }
 var bridges={};
 bridge(1,5,'Terminata la traversata, Aila prese il turno a terra. Per scaricare la nave occorreva passare dall’ufficio del porto.',
   'After the crossing Aila went ashore. Unloading the ship meant getting past the harbour office.','inizio_2');
 bridge(2,3,'Da quel magazzino ripartirono con un’altra nave. A Costantinopoli li aspettava Orm.',
   'At the warehouse they changed ships again. Orm was waiting in Constantinople.','svolte_3');
 bridge(3,4,'Orm li condusse dai mercanti. Sul loro tavolo era già aperta la copia di Astrid.',
   'Orm took them to the merchants. Astrid’s copy lay open on their table.','mercanti_1');
 bridge(4,4,'Per spiegare il costo di una strada, Shen condusse Sigurd nel cortile. Gli bastavano la polvere e qualche sasso.',
   'To show Sigurd what a road cost, Shen took him into the courtyard. All he needed was dust and a few stones.','mercanti_2');
 bridge(5,5,'Rientrarono con le scarpe bianche di polvere. Nell’archivio Yue srotolò le carte di suo padre.',
   'They came back with dust whitening their shoes. In the archive Yue unrolled her father’s maps.','mercanti_3');
 bridge(6,4,'Restava una traccia da controllare sul posto. Il locatore aprì la camera della donna del nord.',
   'One lead remained to check in person. The landlord unlocked the northern woman’s room.','studio_0');
 bridge(7,5,'Il foglio parlava di una strada. Nella sala delle carte, Yue chiese a Einar di seguirla su due scale diverse.',
   'The slip mentioned a road. In the map room Yue asked Einar to trace it at two different scales.','studio_1');
 bridge(8,4,'Dal confronto delle strade passarono a quello delle fonti. Sul banco dei pesi li aspettavano un foglio e una fibbia.',
   'From comparing routes they turned to comparing sources. A report and a buckle awaited them at the weighing counter.','studio_2');
 bridge(9,4,'Mentre Yue riponeva le ricevute, dal cortile chiamarono Sigurd. Era arrivato un messaggero.',
   'As Yue put away the receipts someone in the courtyard called for Sigurd. A messenger had arrived.','svolte_1');
 bridge(10,5,'All’alba Aila portò a bordo la copia di Runa. Einar rimase sulla banchina.',
   'At dawn Aila took Runa’s copy aboard. Einar stayed on the quay.','ritorno_0');
 bridge(12,4,'Restituiti i documenti, si divisero. Yue, Shen e Fionn tornarono per il mercato. Einar e Yrsa presero il vicolo.',
   'After returning the documents they split up. Yue, Shen and Fionn crossed the market. Einar and Yrsa took the alley.','luogo6a');
 bridge(13,3,'Col martelletto in mano Yue raggiunse il vicolo. Il carro chiudeva la strada, ma filtrava luce da sotto una porta.',
   'Hammer in hand, Yue reached the alley. A cart blocked the way, but light shone under a door.','lotta_2');
 bridge(13,5,'Rientrarono a casa di Shen con la custodia. Quella notte Yue non gli rivolse la parola.',
   'They took the case back to Shen’s house. That night Yue did not speak to him.','ritorno_3');
 bridge(14,3,'All’alba Yue tornò con due pile di fogli. Doveva decidere cosa lasciare sulla copia.',
   'At dawn Yue returned with two stacks of papers. She had to decide what belonged on the copy.','ritorno_3');
 bridge(16,5,'Nei tre giorni prima dell’imbarco restava il tempo di sentire un ultimo testimone. Orm trovò Theodoros tra i registri dei prestiti.',
   'Three days before sailing left time for one more witness. Orm found Theodoros among the loan registers.','prove_2');
 bridge(17,5,'Einar richiuse il registro. Al porto doveva ancora consegnare a Yue le rotte promesse.',
   'Einar closed the register. At the harbour he still owed Yue the promised routes.','prove_3');
 bridge(18,4,'Yue tornò da Shen. Quando la banchina sparì, Fionn raggiunse Einar a prua.',
   'Yue returned to Shen. Once the quay was out of sight, Fionn joined Einar in the bow.','viaggio_1');
 bridge(19,3,'Finita l’assemblea, Aila riaprì i fogli nella sala. Sigurd aveva già una prima domanda per Einar.',
   'After the assembly Aila spread the papers out in the hall. Sigurd already had a question for Einar.','thing_3');

 // Let the reader see both ways of passing the guard, in the order observed.
 var gate=storyData[2].steps[0];
 gate.after='n>'+t('Un ragazzo alzò una tavoletta. Lo respinsero.','A boy held up a tablet. The guard turned him away.')+
    '|n>'+t('Un marinaio pagò un uomo nel cortile e passò subito.','A sailor paid a man in the yard and walked straight through.');
 function caption(){
   box(0,750,1500,250,0,'#071926');box(0,750,1500,3,0,gold);return true;
 }
 function still(v,offset){
   draw('save');draw('clip',0,0,1500,750);draw('move',0,offset===undefined?-110:offset);
   scenePic(v.indexOf('luogo6')===0?v:v+'_744');draw('restore');return caption();
 }
 function castShot(v,cast,extra){
   draw('save');draw('clip',0,0,1500,750);draw('move',0,-169);scenePic(v+'_744');
   if(extra)extra();
   cast.forEach(function(a){actBody(a[0],a[1],a[2],a[3],a[4],0,false,voice()===a[0],actorSeed(a[0]),false);});
   draw('restore');return caption();
 }
 function key(d){
   if(d.step74||d.storyKey6)return d.step74||d.storyKey6;
   var c=episode(),first=d.lines[0].join('>');
   if(first===c.intro.split('|')[0])return c.id;
   var a=c.steps.find(function(s){return s.after.split('|')[0]===first;});
   return a&&a.flag;
 }
 storyDraw6=function(){
   if(!U.talk)return prev();
   var d=U.talk,k=key(d),i=d.index,link=bridges[d.lines[i][1]];
   if(link)return still(link);
   switch(k){
    case 'c01s4':return still('viaggio_0');
    case 'c02s0':return still(i?'svolte_2':'echi_0');
    case 'c02s1':return still('echi_1');
    case 'c03s2':return still('svolte_0');
    case 'c04s3':return still('passi_3');
    case 'c05s4':if(i>0)return still('viaggio_3',-151);break;
    case 'c06s1':return still('carte_2');
    case 'c06s2':case 'c06s4':return still('carte_0');
    case 'c07s1':if(!S.trials6||!S.trials6.c07s1||!S.trials6.c07s1.alt)return still(i?'mercanti_0':'echi_2');break;
    case 'c08s1':case 'c08s3':return still('carte_1');
    case 'c09s0':return still('echi_3',-149);
    case 'c13s0':return still('mani_1');
    case 'c13s2':if(i)return still('lotta_2');break;
    case 'c13s3':return still('passi_2');
    case 'c13s5':if(i===2)return still('carte_3');break;
    case 'c14s3':
      return castShot('ritorno_3',[['einar',682,902,405,1],['shen',892,896,407,-1],['fionn',1149,890,402,-1]],function(){mapIV744.orm(457,890,387);});
    case 'c15s1':case 'c15s2':return still('carte_3');
    case 'c17s3':return still('mani_2');
    case 'c18s5':if(i>=3)return still('viaggio_2');break;
    case 'c19':
     if(i===0)return castShot('passi_0',[['yrsa',922,848,413,-1],['aila',575,837,408,1]]);
     break;
    case 'c19x0':return castShot('adunanza_1',[['yrsa',1129,850,405,-1],['aila',838,851,406,1]]);
    case 'c19s1':return still('thing_0',-8);
    case 'c19s3':return still('thing_1',-8);
    case 'c19s5':
     if(i===3)return still('carte_3');
     return castShot('thing_2',[['einar',558,871,434,1],['sigurd',924,864,455,-1]]);
   }
   return prev();
 };
 // Keep "Classic" restrained. In adventure mode use a question that
 // follows the task rather than a chapter title that never changes.
 var oldObjective=objective;
 var prompts={
  c00s0:['Quale parte ha bruciato?','Which part did he burn?'],
  c00s3:['Dove finiscono le tre strade?','Where do all three roads end?'],
  c01s0:['Dove ho messo la pagina?','Where did I put the page?'],
  c01s1:['Come ripararla dagli spruzzi?','How can I keep the spray off?'],
  c01s4:['Da che parte tira il vento?','Which way is the wind blowing?'],
  c02s0:['Chi può entrare in ufficio?','Who may enter the office?'],
  c02s1:['Che farà il ragazzo?','What will the boy do?'],
  c02s3:['Dove tengono le merci?','Where do they keep the goods?'],
  c03s0:['Come si chiama il locatore?','What is the landlord’s name?'],
  c03s2:['Cosa c’è oltre l’arco?','What lies beyond the arch?'],
  c03s3:['Come fare un calco?','How do I take a rubbing?'],
  c04s1:['Cosa sposta Yue sul tavolo?','What is Yue moving?'],
  c05s0:['Con cosa conto gli uomini?','What can I count men with?'],
  c05s2:['Come tracciare un’altra via?','How can I mark a detour?'],
  c06s0:['Dove sono i nostri segni?','Where are our signs?'],
  c06s2:['Che cosa indicano le frecce?','What do the arrows mean?'],
  c08s0:['Come fermare il foglio?','How can I pin the sheet down?'],
  c08s2:['Come mostrare la distanza?','How can I show distance?'],
  c10s1:['Che cosa scrive Runa?','What has Runa written?'],
  c10s5:['Che cosa dico a mio padre?','What shall I tell my father?'],
  c11s0:['Dove annoto la data?','Where shall I record the date?'],
  c11s1:['Con cosa incido la cera?','What can mark the wax?'],
  c12s0:['Quando furono copiati?','When were they copied?'],
  c12s1:['Quale ha una nota a margine?','Which has a marginal note?'],
  c13s0:['Come liberare la mano?','How can I free my hand?'],
  c13s1:['Come riprendo la custodia?','How can I get the case back?'],
  c13s3:['Cosa porto nella custodia?','What do I carry in the case?'],
  c13s4:['Dove posso farmi sentire?','Where might they hear me?'],
  c14s3:['Posso lasciarli parlare?','Can I leave them to talk?'],
  c14s4:['Cosa resterà nella copia?','What belongs in the copy?'],
  c15s0:['Come seguire la rotta?','How can I trace the route?'],
  c15s3:['Come segno il porto?','How do I mark the port?'],
  c16s0:['Da quanto viaggia la lettera?','How old is the letter?'],
  c16s5:['Dove parte la posta?','Where does the mail leave?'],
  c17s0:['Cosa ricorda Theodoros?','What does Theodoros recall?'],
  c17s2:['Cosa risulta dai prestiti?','What do the records show?'],
  c17s3:['Cosa c’è sotto il sigillo?','What lies beneath the seal?'],
  c18s0:['Quali rotte posso copiare?','Which routes can I copy?'],
  c19s2:['Chi è dietro gli armatori?','Who is behind the shipowners?'],
  c19s5:['Dove mi aspetta Sigurd?','Where is Sigurd waiting?']
 };
 objective=function(){
   if(S.assist!=='adventure'||!page())return oldObjective();
   var a=currentStep(),p=prompts[a.flag];
   if(p)return l(p[0],p[1]);
   if(a.need||a.pair||a.actor)return tr(task()[1]);
   return oldObjective();
 };
 var hints={
   c00s0:['Guarda i frammenti nel braciere a sinistra.','Look at the pieces in the brazier on the left.'],
   c00s3:['Usa la mappa sul foglio bianco allo scrittoio.','Use the map on the blank sheet on the desk.'],
   c01s0:['La pagina aperta è sulla cassa di bordo, a sinistra.','The open page is on the sea chest to the left.'],
   c01s1:['Prendi la tela gialla ripiegata accanto alla pagina.','Pick up the folded yellow cloth beside the page.'],
   c02s0:['Osserva l’arco sopra il ragazzo con la tavoletta.','Look at the arch over the boy holding a tablet.'],
   c02s1:['Segui il ragazzo davanti alla porta a sinistra.','Follow the boy at the left doorway.'],
   c02s3:['Entra nel magazzino aperto a destra della nave.','Enter the open warehouse to the right of the ship.'],
   c03s0:['Leggi la targa con la rosetta accanto alla porta.','Read the rosette plaque beside the door.'],
   c03s2:['Svolta sotto l’arco di destra.','Turn under the arch on the right.'],
   c03s3:['Cerca il carbone sul davanzale accanto al braciere.','Find the charcoal on the ledge beside the brazier.'],
   c03s4:['Usa il carbone sulla pietra incisa a sinistra.','Use the charcoal on the carved stone at left.'],
   c04s1:['Il peso di bronzo è sul margine sinistro della carta.','The bronze weight is on the left edge of the map.'],
   c04s2:['Ferma il bordo arrotolato a destra con il peso.','Use the weight to pin down the rolled edge at right.'],
   c05s0:['Prendi i sassi accanto alla fontana.','Take the stones near the fountain.'],
   c05s1:['Posa i sassi nella traccia curva in mezzo al cortile.','Place the stones on the curved track in the court.'],
   c05s2:['Prendi il bastone appoggiato al muro di destra.','Take the staff leaning against the right wall.'],
   c05s3:['Traccia la deviazione col bastone vicino ai sassi.','Use the staff beside the stones to mark the detour.'],
   c06s0:['Prendi il disegno dal leggio di sinistra.','Take the drawing from the left lectern.'],
   c06s1:['Accosta il disegno al rotolo con i segni rossi.','Hold the sketch beside the scroll with the red signs.'],
   c06s2:['Osserva lo schema sul lato destro del tavolo.','Study the diagram on the right side of the table.'],
   c08s0:['Il coltello è sul mobile a sinistra, vicino alla brocca.','The knife is by the jug on the left sideboard.'],
   c08s1:['Blocca con il coltello l’angolo della carta a destra.','Pin the corner of the right-hand map with the knife.'],
   c08s2:['I cucchiai sono accanto alla coppa sul mobile.','The spoons are beside the bowl on the sideboard.'],
   c08s3:['Usa i cucchiai tra le due carte sul cavalletto.','Use the spoons between the two maps on the easel.'],
   c09s0:['Tocca la fibbia sul banco dei pesi a destra.','Touch the buckle on the right-hand counter.'],
   c09s1:['Il foglio di Orm è sul banco, a destra della fibbia.','Orm’s report lies to the right of the buckle.'],
   c10s5:['Cerca il foglio e la penna sul tetto, a destra.','Find the paper and quill to the right on the roof.'],
   c11s0:['La tavoletta è sulla cassa a dritta.','The tablet is on the starboard chest.'],
   c11s1:['Prendi lo stilo rimasto sulla cassa.','Pick up the stylus left on the chest.'],
   c12s0:['Leggi le date sul secondo leggio da sinistra.','Read the dates on the second stand from the left.'],
   c12s1:['Prendi il terzo foglio, sul margine ci sono segni rossi.','Take the third page, with red marks in its margin.'],
   c13s0:['Tocca il polso stretto dalla cinghia.','Touch the wrist trapped in the strap.'],
   c13s1:['Tocca la custodia di cuoio a destra per studiare la tenda.','Touch the leather case at right to inspect the awning.'],
   c13s3:['Tocca il martelletto che spunta dalla custodia.','Touch the little hammer sticking out of the case.'],
   c13s4:['Usa il martelletto sulla porta illuminata oltre il carro.','Use the hammer on the lit door beyond the cart.'],
   c14s3:['Chiudi la porta di legno sulla destra.','Close the wooden door on the right.'],
   c14s4:['Scegli i fogli sulla destra del banco.','Choose the pages on the right of the desk.'],
   c15s0:['Prendi il filo dal rocchetto rosso al bordo della carta.','Take thread from the red spool by the chart.'],
   c15s1:['Porta il filo sulla carta inclinata a destra.','Use the thread on the sloping chart at right.'],
   c15s3:['Osserva il porto sulla carta, in alto a destra.','Look at the harbour near the top right of the chart.'],
   c16s0:['Prendi la lettera sul tavolo a sinistra.','Pick up the letter on the table at left.'],
   c16s1:['Porta la lettera sul banco per aprire la seconda piega.','Move the letter to the desk to unfold it again.'],
   c16s2:['Sul banco c’è una penna. Disegna qui l’assemblea.','There is a quill on the desk. Draw the assembly there.'],
   c16s5:['Metti la risposta nella sacca di cuoio sotto il portico.','Put the reply in the leather satchel under the portico.'],
   c17s0:['Parla al vecchio seduto davanti ai rotoli.','Speak to the old man seated in front of the scrolls.'],
   c17s2:['Leggi il registro aperto sul leggio di destra.','Read the open register on the right lectern.'],
   c17s3:['Apri il foglio sigillato accanto al registro.','Open the sealed note beside the register.'],
   c17s5:['Copia la riga dal foglio di Astrid sul leggio.','Copy the line from Astrid’s paper on the lectern.'],
   c18s0:['Prendi la carta di Astrid dal tavolo sulla banchina.','Take Astrid’s chart from the table on the quay.'],
   c18s1:['Prendi il foglio accanto al compasso.','Take the paper beside the dividers.'],
   c19s2:['Apri un varco per la donna in grigio dietro gli armatori.','Make room for the woman in grey behind the shipowners.'],
   c19s3:['Leggi il foglio con i sigilli sul banco a destra.','Read the sealed sheet at the desk on the right.'],
   c19s5:['Esci dalla porta aperta a sinistra per tornare al porto.','Take the open door on the left to return to the port.']
 };
 storyData.forEach(function(c){
   c.steps.forEach(function(a,i){
     var h=hints[a.flag];if(h)a.hint=scenes[c.id].tasks[i][2]=t(h[0],h[1]);
   });
 });
})();
