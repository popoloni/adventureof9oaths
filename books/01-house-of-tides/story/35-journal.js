// Only the character's own notes travel to the other desk. The transcript
// remains a separate reading archive for the player, with no citation action.
(function(){
 function evidence(key,it,en,witnesses){
  var rows=it.map(function(t,i){return [t,en[i]];});
  caseFiles[key]={title:rows[0],source:rows[1],columns:rows.slice(2),present:witnesses||[]};
 }
 evidence('ferita6',['La spada di legno','Fatto · Cortile','Sigurd ha perso il controllo del colpo.','Torsten ha fermato l’assalto.','Posso dargli il tempo di parlare.'],
 ['The wooden sword','Fact · Yard','Sigurd lost control of the stroke.','Torsten stopped the bout.','I can give him time to speak.'],['sigurd','torsten','aila']);
 evidence('stuoia6',['Sotto il banco','Fatto · Prua','Due sacchi col marchio della nave.','Sigurd conta un sacco al giorno.','Si aggiungono ai sei visibili sul ponte.'],
 ['Under the seat','Fact · Bow','Two sacks bearing the ship’s mark.','Sigurd counts one sack per day.','Add them to the six visible sacks.']);
 evidence('registro6',['Le scorte','Conto · Magazzino','Due a prua, sei in vista, quattro a terra.','Un sacco al giorno per tutti.','Le riserve a terra non viaggiano.'],
 ['Provisions','Tally · Stores','Two forward, six visible, four ashore.','One sack per day for the crew.','Supplies ashore do not travel.']);
 evidence('tempo',['La candela di Runa','Voce · Archivio','Undici minuti alle tacche. Runa nomina Lucius.','Mi ha chiesto se Astrid lo conoscesse.','È un nome che ora mi aspetto di sentire.'],
 ['Runa’s candle','Account · Archive','Eleven minutes by the notches. Runa names Lucius.','She asked whether Astrid knew him.','It is a name I now expect to hear.'],['runa']);
 evidence('segno6',['Il lato della torcia','Eco · Corridoio','Una luce taglia lo stipite a destra.','Aila mi ha visto fermarmi.','Non so chi corresse.'],
 ['The torch side','Echo · Passage','Light cuts across the right jamb.','Aila saw me stop.','I cannot tell who ran.'],['aila']);
 evidence('paura',['Uscire','Eco · Arco','Mi è rimasta addosso la fretta.','Sigurd mi ha afferrato i polsi.','La sensazione non indica una via.'],
 ['Get out','Echo · Arch','I still feel that urgency.','Sigurd held my wrists.','A feeling is not a map.'],['aila','sigurd','yrsa','fionn']);
 evidence('misura6',['Due estremi fissi','Misura · Corridoio','Stipite e spigolo. Undici passi dentro.','Sigurd ne ha contati almeno quattordici fuori.','Cosa occupa i tre passi di scarto?'],
 ['Fixed points','Measure · Passage','Jamb to corner. Eleven paces inside.','Sigurd counted at least fourteen outside.','What occupies the extra three paces?'],['aila','sigurd']);
 evidence('sogliaBuia8',['Lo spiraglio','Fatto · Porta','La luce non passa più sotto la porta.','Cuoio sulla lucerna, coperta alla soglia.','Da dove veniva il lampo sullo stipite?'],
 ['The gap','Fact · Door','Light no longer shows under the door.','Leather over the lamp, a blanket at the sill.','Where did the flash on the jamb come from?'],['aila','yrsa']);
 evidence('cuoio',['Il chiodo','Fatto · Arco','Un chiodo nero, cuoio e una M sulla pietra.','Aila dice che potrebbe essere un’iniziale.','Quanto è antica?'],
 ['The nail','Fact · Arch','A black nail, leather and an M on stone.','Aila says it could be an initial.','How old is it?'],['aila','fionn']);
 evidence('esame',['La fibbia','Reperto · Archivio','Tre tagli e una spina come sul calco.','Runa chiede di chi fosse la fibbia.','Riconoscerei qualcosa di mia madre?'],
 ['The buckle','Find · Archive','Three cuts and a thorn, as on the rubbing.','Runa asks whose buckle this was.','Would I know something of my mother’s?'],['runa']);
 evidence('p6costa',['La costa','Fatto · Mare','Due scogli, spiaggia di rame, cima spezzata.','Il profilo cambia secondo la rotta.','Quale punto resta riconoscibile?'],
 ['The coast','Fact · Sea','Twin rocks, a copper beach and a split peak.','The outline changes with our course.','Which landmark can we still recognise?'],['aila','sigurd']);
 evidence('v6Sight8',['La fenditura','Fatto · Rientro','Dal mare la cima sembra intera.','Aila segue la prua. Io tengo d’occhio il tetto.','Da che lato passa la schiuma?'],
 ['The cleft','Fact · Return','From the sea the peak looks whole.','Aila watches the bow. I watch the roof.','Which way is the foam running?'],['aila','sigurd']);
 evidence('v7Panche8',['Alle panche','Voci · Sala','Un marinaio riprende la strofa.','Sigurd avrebbe riso in faccia alla morte.','Chi era con noi in barca?'],
 ['On the benches','Voices · Hall','A sailor takes up the verse.','They say Sigurd laughed in the face of death.','Who was in the boat with us?']);
 evidence('v7Stalle8',['Alle stalle','Voce · Fionn','Fionn ha già sentito parlare della risata.','Dice che quella risata è di Sigurd.','A chi spetta raccontarla?'],
 ['At the stables','Account · Fionn','Fionn has heard about the laugh.','He says that laugh belongs to Sigurd.','Whose story is it to tell?'],['fionn']);
 evidence('ribattini8',['I ribattini','Fatto · Cantiere','Due teste alle estremità di ogni tavola.','Leif le ribatte quando cambia il legno.','Che cosa resta sotto la tavola?'],
 ['The rivets','Fact · Yard','A rivet head at each end of every plank.','Leif resets them when he replaces the wood.','What stays beneath the plank?'],['leif']);
 evidence('p8asse',['Sotto l’asse','Fatto · Cantiere','La linea curva corre sotto l’asse marcia.','La tavola la copriva già quando fu fissata.','Il segno è più vecchio dell’asse. E della barca?'],
 ['Under the plank','Fact · Yard','A curved line runs under the rotten plank.','It was covered when the plank was fastened.','The mark predates the plank. What about the boat?'],['leif','sigurd','aila']);
 evidence('p8segno',['La curva','Indizio · Prua','C’è una sola linea curva.','Servono altri segni uguali.','Chi ha inciso il legno della barca?'],
 ['The curve','Clue · Bow','There is only one curved line.','We need other matching marks.','Who cut the wood of the boat?'],['leif','aila','fionn']);
 evidence('i_ascolto',['Due viaggi','Voce · Costa','Yrsa ha ascoltato i marinai al porto.','Due viaggi di Astrid. Olaf ne ammette uno.','Quanto tempo prima che ci cerchino?'],
 ['Two trips','Account · Coast','Yrsa listened to sailors in the harbour.','Two trips by Astrid. Olaf admits to one.','How long until they come looking for us?'],['yrsa']);
 evidence('i_vento8',['Le creste','Fatto · Costa','Le creste si spezzano verso est.','Al ritorno avremo il mare di traverso.','E se il vento girasse?'],
 ['The crests','Fact · Coast','The crests break east.','We’ll have a beam sea on the way back.','What if the wind turns?'],['yrsa']);
 evidence('i_solco',['Il solco','Fatto · Gradoni','Il muschio è strappato fino alla soglia.','Qualcosa è stato trascinato.','È passato anche dal muro norreno?'],
 ['The groove','Fact · Steps','Torn moss leads to the threshold.','Something was dragged.','Did it pass by the Norse wall too?']);
 evidence('i_fibra',['La fibra','Fatto · Soglia','Una fibra accanto a un’impronta rettangolare.','Aila vuole confrontarla con la lana.','Corda e lana hanno la stessa origine?'],
 ['The fibre','Fact · Threshold','A fibre beside a rectangular impression.','Aila wants to compare it with the wool.','Do rope and wool have the same origin?'],['aila']);
 evidence('i_nodo8',['Il nodo','Fatto · Cala','La cima lega la prua al sasso.','Scioglierla troppo presto ci costa la barca.','Da che parte girerà la poppa?'],
 ['The knot','Fact · Cove','The bow line is tied to a rock.','Let go too early and we’ll lose the boat.','Which way will the stern swing?'],['aila']);
 evidence('i_corrente',['La risacca','Fatto · Canale','La schiuma esce di lato.','La prua si alza allentando la cima.','Come uscire senza finire sugli scogli?'],
 ['The backwash','Fact · Channel','The foam sweeps out to one side.','The bow rises when the line goes slack.','How do we get out clear of the rocks?'],['aila']);
 evidence('i_distanza',['Le rocce','Fatto · Cala','Otto passi dalle rocce all’acqua.','Da qui la lancia non arriva alla barca.','Dov’è la via più breve per raggiungere il canale?'],
 ['The rocks','Fact · Cove','Eight paces from the rocks to the water.','A spear cannot reach the boat from here.','Where is the shortest way to the channel?']);
 evidence('v7ys7',['Yrsa a prua','Voce · Deposizioni','Teneva la cima accanto alla prua.','Il ferro spuntava sopra la mia spalla.','Dov’era il pugno?'],
 ['Yrsa at the bow','Witness · Statements','She was holding the line by the bow.','The blade showed above my shoulder.','Where was the fist?'],['yrsa','runa']);
 evidence('v7fn7',['Fionn alle rocce','Voce · Deposizioni','Era steso fra le rocce basse.','Vedeva il pugno basso contro il cielo.','Quanto vedeva da terra?'],
 ['Fionn by the rocks','Witness · Statements','He was lying among the low rocks.','He saw a fist low against the sky.','What could he see from the ground?'],['fionn','runa']);
 evidence('v7ai7',['Aila sul sentiero','Voce · Deposizioni','Era sul sentiero dietro di me.','La mia schiena le nascondeva il polso.','Il riflesso basta a collocare il coltello?'],
 ['Aila on the path','Witness · Statements','She was on the path behind me.','My back hid the wrist from her.','Can a glint place the knife?'],['aila','runa']);
 evidence('v6Laugh',['La risata di Sigurd','Fatto · Baia','Eravamo in tre con Magnus.','Sigurd ha riso quando si vedeva la baia.','Ridere di sollievo è diverso da sfidare il vento.'],
 ['Sigurd’s laugh','Fact · Bay','There were three of us with Magnus.','Sigurd laughed once we saw the bay.','Relief is different from defiance.'],['aila','sigurd','magnus']);
 evidence('v7Hall',['La strofa di Yrsa','Canto · Sala','La sala ripete il verso di Yrsa.','La risata arriva nella nebbia.','Di chi è il ricordo che mi rimarrà?'],
 ['Yrsa’s verse','Song · Hall','The hall echoes Yrsa’s verse.','The laugh comes in the fog.','Whose memory will stay with me?'],['yrsa','sigurd','fionn','haldor']);
 evidence('p7sguardo',['La moneta','Ricordo · Sala','Sigurd cercava il padre con lo sguardo.','Haldor lo premiò a otto anni.','Quanto conta vincere davanti a lui?'],
 ['The coin','Memory · Hall','Sigurd looked at his father.','Haldor rewarded him at eight.','How much does winning in front of him matter?'],['sigurd']);
 evidence('p9lucius',['Il pezzo spezzato','Lettera · Archivio','Il nome di Lucius è leggibile qui.','Muirenn raccomanda di non rispondere per lettera.','Chi poteva intercettare il foglio?'],
 ['The broken piece','Letter · Archive','The name Lucius is legible here.','Muirenn advises against a written reply.','Who might intercept it?'],['aila']);
 evidence('i_nicchia',['La lana','Fatto · Nicchia','Filo azzurro cucito male, nella nicchia norrena.','Mi ricorda il mantello di Astrid.','Dove ha avuto origine?'],
 ['The wool','Fact · Niche','Blue thread, badly sewn, in the Norse niche.','It reminds me of Astrid’s cloak.','Where did it come from?'],['yrsa','aila']);
 evidence('i_qui',['La mano bassa','Eco · Tumulo','Mano in basso. Calore a sinistra. «…man…»','Sigurd ha dovuto ricordarmi di contare anche me.','Non ho visto fiamme.'],
 ['The low hand','Echo · Mound','Hand low. Heat on my left. “…man…”','Sigurd had to remind me to count myself.','I saw no flames.'],['sigurd','yrsa','aila','fionn']);
 evidence('i_taglio',['La lastra','Fatto · Tumulo','Portando la luce in basso il bordo è pulito.','L’ombra mostrava il modo di guardare.','Qualcuno può averla spostata da poco.'],
 ['The slab','Fact · Mound','Low light reveals a clean edge.','The shadow showed the angle to use.','Someone may have moved it recently.'],['aila','sigurd','fionn','yrsa']);
 evidence('i_morto',['Arvid','Fatto · Insenatura','Sigurd mi ha salvato. Un uomo è morto.','Nessuno vedeva la scena dallo stesso punto.','Chi gli aveva detto il mio nome?'],
 ['Arvid','Fact · Inlet','Sigurd saved me. A man died.','We each had a different view.','Who had told him my name?'],['sigurd','fionn','yrsa','aila']);
 evidence('i_confronto',['Il mantello','Testimonianza · Runa','Il bordo della stoffa è simile.','Runa ricorda il mantello di Astrid.','La somiglianza non identifica chi lo portava.'],
 ['The cloak','Witness · Runa','The border is similar.','Runa remembers Astrid’s cloak.','Similarity cannot identify the wearer.'],['runa']);
 evidence('mandato',['La rete del mercante','Registro · Consiglio','La Casa aveva contratti con il mercante.','Il mercante pagava il capitano. Arvid lavorava per lui.','Chi ha dato l’incarico?'],
 ['The merchant’s ties','Ledger · Council','The House had contracts with the merchant.','He paid the captain. Arvid worked for the captain.','Who gave the order?'],['runa','aila']);
 evidence('costo',['Il compenso','Testimonianza · Consiglio','Arvid lascia due bambini.','Haldor ha disposto un doppio compenso tramite Eirik.','È una decisione successiva alla morte.'],
 ['Compensation','Witness · Council','Arvid left two children.','Haldor ordered double compensation through Eirik.','A decision taken after the death.'],['haldor','leif','runa']);
 evidence('p16Debito',['Il silenzio di Halli','Testimonianza · Infermeria','La passerella era bagnata.','Il padre di Halli ha un debito con lo jarl.','Perché avrebbe paura di accusare Sigurd?'],
 ['Halli’s silence','Witness · Sickroom','The walkway was wet.','Halli’s father owes the jarl a ship.','Why might he fear accusing Sigurd?'],['halli','sigurd']);
 evidence('regola',['Il patto dei cinque','Accordo · Muro','Prima dichiaro cosa mi aspetto.','Se rischiamo, nessuno va da solo.','Racconto subito ciò che ho percepito. Le ipotesi vengono dopo.'],
 ['Our oath','Agreement · Sea wall','First I say what I expect.','If there is danger, no one goes alone.','I tell what I sensed at once. Guesses come later.'],['sigurd','yrsa','aila','fionn']);
 evidence('spessore',['Il conto del muratore','Documento · Camera','Una corda con i nodi conferma lo scarto.','Settant’anni fa tre uomini chiusero un passaggio.','Dobbiamo trovare il tratto cavo.'],
 ['The mason’s bill','Document · Chamber','A knotted rope confirms the gap.','Three men closed a passage seventy years ago.','We must look for the hollow section.'],['aila','sigurd','yrsa','fionn']);
 evidence('p18Pallore',['Il volto di Runa','Fatto · Uscita','Runa è impallidita sentendo il nome Lucius.','Tutti e cinque l’abbiamo vista.','Haldor non era presente.'],
 ['Runa’s face','Fact · Exit','Runa went pale at the name Lucius.','All five of us saw her.','Haldor was not present.'],['aila','fionn','sigurd','yrsa','runa']);
 var add=caseRecord,all=caseRecords,baseTalk=caseListeners,basePage=journal,baseControls=caseControls,
     prevClick=caseClick,prevPanel=casePanel,baseCite=caseCite;
 caseRecords=function(){
   var rows=all();return heroId()==='fionn'?rows.filter(function(r){return r.key!=='i_leif'&&r.heard.includes('fionn');}):rows;
 };
 caseRecord=function(k){
   add(k);
   var data=caseFiles[k],r=data&&caseEntry(k);
   if(r&&data.present&&!restoringChoice)data.present.forEach(function(a){caseWitness(r,a);});
 };
 caseListeners=function(){
   var r=U.panel==='inquiry'&&caseRecords()[U.caseIndex];
   return r&&r.key==='i_leif'?[]:baseTalk();
 };
 caseCite=function(r,id){if(r.key!=='i_leif')baseCite(r,id);};
 journal=function(){
   if(heroId()!=='fionn')return basePage();
   var notes=S.notes;
   try{
    S.notes=caseRecords().map(function(r){var e=caseFiles[r.key];return caseValue(e.title)+' · '+caseValue(e.columns[0]);});
    basePage();
   }finally{S.notes=notes;}
 };
 var notesCount=bookCount;
 bookCount=function(){return heroId()==='fionn'?1+Math.ceil(bio.length/5)+Math.max(1,Math.ceil(caseRecords().length/5)):notesCount();};
 caseControls=function(){
   baseControls();
   if(U.page===0&&caseRecords().length)ribbon('pair6:open',caseL('Confronta','Compare'),1158,700,269,74);
 };
 var pairs={
  'segno6/tempo':['Le tacche misurano il tempo trascorso con Runa. Quanto è durato il lampo? Solo Aila mi ha visto fermarmi.','The notches time my talk with Runa. How long did the flash last? Only Aila saw me stop.'],
  'segno6/sogliaBuia8':['Schermare la lucerna fa sparire la luce sotto la porta. Il lampo veniva di lato, dalla destra dello stipite.','Shielding the lamp stops the light below the door. The flash came from the side, at the right jamb.'],
  'misura6/segno6':['Aila ha segnato il punto in cui cadeva la luce. Lo stipite resta al suo posto anche se la torcia si sposta.','Aila marked where the light fell. The jamb stays in place even when the torch moves.'],
  'cuoio/esame':['La M era nella cavità. La fibbia era nel cofano di Runa. La somiglianza fra i segni non ci dice chi li abbia fatti.','The M was in the recess. The buckle came from Runa’s chest. Similar marks cannot tell us who made them.'],
  'esame/tempo':['Runa mi ha fatto il nome di Lucius prima di mostrarmi la fibbia. Da quel nome non posso risalire al proprietario.','Runa named Lucius before she showed me the buckle. The name alone cannot identify its owner.'],
  'p6costa/v6Sight8':['Al ritorno cambia il profilo della cima. La fenditura resta. Guardo il tetto per capire quando virare.','On the way back the peak changes shape. The cleft remains. I watch the roof to judge when to turn.'],
  'p6rotta/v6Sight8':['Il riferimento è lo stesso, la corrente si è invertita. Ripetere la virata dell’andata ci porterebbe al largo.','Same landmark, opposite current. Repeating our turn on the way out would take us out to sea.'],
  'v7Panche8/v7Stalle8':['Fra le panche la risata è già una sfida alla morte. Fionn vorrebbe sentire Sigurd. Nessuno dei due era con noi al timone.','On the benches, the laugh already defies death. Fionn would ask Sigurd. Neither listener was at the helm with us.'],
  'v6Laugh/v7Panche8':['Prima la baia, poi la risata. Alle panche hanno invertito l’ordine.','First the bay, then the laugh. On the benches they have it backwards.'],
  'p8asse/ribattini8':['Leif ha chiuso la tavola con due ribattini sopra una curva già incisa. Il segno precede quella riparazione.','Leif riveted a plank over a curve already cut into the wood. The mark predates that repair.'],
  'p8asse/p8segno':['L’asse copriva la curva. Sappiamo quale viene prima. Per risalire al costruttore una curva sola non basta.','The plank covered the curve. We know which came first. One curve cannot identify the builder.'],
  'i_ascolto/i_vento8':['Quanti viaggi ha fatto Olaf? Prima di aggiungerne uno nostro dobbiamo sapere con quale mare torneremo.','How many trips did Olaf make? Before we add our own, we need to know what sea we’ll come home in.'],
  'i_fibra/i_solco':['Il solco sale dai gradoni alla soglia. La fibra è in cima, accanto all’impronta rettangolare.','The groove climbs from the steps to the threshold. The fibre is at the top, beside the rectangular impression.'],
  'i_fibra/i_nicchia':['Il filo azzurro viene dalla nicchia nel muro norreno. La fibra viene dalla soglia del tumulo. Non posso confonderli.','The blue thread came from the niche in the Norse wall. The fibre came from the threshold of the mound. I must keep them apart.'],
  'i_corrente/i_nodo8':['Finché la cima tiene, la poppa gira intorno al sasso. Per prendere il canale qualcuno deve tenerla quando libero la prua.','While the line holds, the stern swings round the rock. Someone must hold the stern when I free the bow for the channel.'],
  'i_corrente/i_distanza':['Il canale passa vicino alla barca. Dalle rocce all’acqua ci sono otto passi scoperti.','The channel passes close to the boat. The eight paces from the rocks to the water are exposed.'],
  'v7fn7/v7ys7':['Dalle rocce Fionn vede il pugno. Dalla prua Yrsa vede la lama. Stanno descrivendo due parti diverse dello stesso gesto.','From the rocks Fionn sees the fist. From the bow Yrsa sees the blade. They describe different parts of the same movement.'],
  'v7ai7/v7ys7':['Yrsa vede il ferro oltre la spalla. Dal sentiero Aila ne vede solo il lampo, dietro di me.','Yrsa sees the blade above my shoulder. From the path behind me Aila sees only the flash.'],
  'v7ai7/v7fn7':['Aila non poteva vedere il polso che Fionn osservava dal basso. Non può dirci a che altezza fosse.','Aila could not see the wrist Fionn watched from below. She cannot tell us how high it was.'],
  'registro6/stuoia6':['Le stesse due razioni figurano nel conto e sotto il banco. Non vanno sommate due volte.','The same two rations are listed and under the seat. Count them only once.'],
  'p6rotta/v7Hall':['La strofa sposta la risata. Prima è tornata visibile la baia. Poi Sigurd ha riso.','The song moves the laugh. First the bay came into view, and then Sigurd laughed.'],
  'v6Laugh/v7Hall':['Yrsa ne fa una sfida al vento. Sigurd ha riso quando la paura era già passata.','Yrsa makes it sound like defiance. Sigurd laughed when the fear had passed.'],
  'i_confronto/i_nicchia':['Il bordo è compatibile. Rimane da spiegare come la lana sia finita nel muro norreno.','The edging matches. How the wool reached the Norse wall remains open.'],
  'i_qui/i_taglio':['La postura dell’Eco suggerisce dove mettere il lume. Il bordo pulito si vede anche adesso.','The Echo’s posture showed where to hold the lamp. The clean edge is visible now.'],
  'costo/mandato':['Eirik paga dopo la morte di Arvid. I contratti da soli non dimostrano un ordine di Haldor.','Eirik pays after Arvid’s death. Contracts alone cannot establish an order from Haldor.'],
  'i_morto/mandato':['Il capitano poteva incaricare Arvid. Chi gli ha dato il nome di Einar?','The captain could have hired Arvid. Who gave him Einar’s name?'],
  'misura6/spessore':['Tre passi, due metodi di misura. Il conto antico spiega perché il vuoto è rimasto.','Three paces, two methods. An old bill explains why the space remained.'],
  'p9lucius/tempo':['Conoscevo il nome prima di trovarlo scritto. Potrei completarlo anche se mancasse.','I knew the name before seeing it written. I might supply it even if missing.'],
  'i_qui/regola':['Calore è una sensazione. Incendio è un’ipotesi da verificare.','Heat is a sensation. A fire is an inference to test.'],
  'p18Pallore/regola':['Scrivere soltanto la reazione di chi era presente. Nessuno ha visto lo jarl.','Record only the reaction of someone present. Nobody saw the jarl.']
 };
 function pins(){
   var a=f('pair6_'+heroId());return Array.isArray(a)?a.filter(function(k){return typeof k==='string'&&caseEntry(k);}).slice(0,2):[];
 }
 function compare(){
  paper();var rows=caseRecords(),a=pins(),offset=U.compare6||0;
  txt(caseL('Due pagine a confronto','Two pages side by side'),729,160,40,ink,'book');
  rows.slice(offset,offset+4).forEach(function(r,i){
   var k=r.key; ribbon('pair6:'+k,caseValue(caseFiles[k].title),330+i*278,249,262,68,a.includes(k));
  });
  if(offset>0)ribbon('pair6:prev','‹',225,353,82,73);
  if(offset+4<rows.length)ribbon('pair6:next','›',1268,353,82,73);
  [0,1].forEach(function(i){
    var r=caseEntry(a[i]),x=512+i*472;
    box(x-222,315,444,299,14,'#f8f2d594','#87643c',2);
    if(!r)return txt(caseL('Scegli una scheda','Pick a card'),x,467,29,ink,'italic','center',402);
    var e=caseFiles[r.key];
    txt(caseValue(e.title),x,355,32,'#75401f','book','center',406);
    txt(caseValue(e.source),x,398,23,ink,'italic','center',410);
    caseLines(e.columns[0],x,459,29,25,398,'#1b6359');caseLines(e.columns[1],x,554,29,24,398,'#793621');
  });
  if(a.length===2)caseLines(pairs[a.slice().sort().join('/')]||['Due osservazioni. Qualcuno era presente in entrambi i momenti?','Two observations. Was anyone present at both moments?'],750,684,65,28,1025);
  else caseLines(['Tocca due schede. Puoi cambiare pagina senza perdere la prima.','Tap two cards. The first stays when you move to another page.'],750,684,69,26,980);
  ribbon('pair6:swap',caseL('Inverti','Swap'),337,814,267,71);
  ribbon('pair6:clear',caseL('Separa','Unlink'),637,814,267,71);
  if(f('regola'))ribbon('pair6:oath',caseL('Il patto','The oath'),917,814,236,71,true);
  if(canRecall8())ribbon('pair6:five',caseL('I cinque','The five'),1184,814,235,71,true);
 }
 // Einar's recollections. No extra tokens to collect and no pledge is
 // named before its owner gives it. Fionn cannot read this private page.
 function canRecall8(){
   return heroId()==='einar'&&(S.id==='notte17'||S.id==='patto'||f('regola'));
 }
 function five8(){
   paper();txt(caseL('Quello che ci affidiamo','What we entrust to each other'),750,161,42,ink,'book');
   var rows=[
    ['fionn',f('p17Dado')?
      f('v10Respect')?['Mi ha lasciato controllare il dado. Gli avevo lasciato la sua lettera.','He let me inspect the die. I let him keep his letter.']:
      ['Il dado è sulla coperta. Fino all’ultimo il pollice gli copriva una faccia.','The die lies on the blanket. Until the last moment his thumb hid one face.']:
      f('v10Respect')?['Ho riconosciuto il sigillo. Gli ho lasciato scegliere cosa raccontarmi.','I knew the seal. I let him choose what to tell me.']:
      ['Ho chiesto di leggere la sua lettera. Fionn l’ha richiusa di scatto.','I asked to read his letter. Fionn snapped it shut.']],
    ['yrsa',f('p17Spilla')?
      f('p17Silenzio')?['Ha posato la spilla di sua madre. Siamo rimasti in silenzio.','She laid down her mother’s brooch. We stayed silent.']:
      ['La spilla che portava alla festa era di sua madre.','The brooch she wore at the feast was her mother’s.']:
      ['Sigurd ha riso quando ha visto la baia. La sala intera lo ha sentito sfidare il vento.','Sigurd laughed when he saw the bay. The whole hall heard him defy the wind.']],
    ['aila',f('p17Carbone')?
      f('v9Gap')?['Con il carbone ha lasciato fra due righe lo stesso spazio bianco della copia.','With the charcoal she left a blank between the lines, as on the copy.']:
      ['Ha cancellato «incendio». Col carbone lo ha riscritto a margine, con un punto interrogativo.','She rubbed out “fire”. In charcoal she wrote it in the margin with a question mark.']:
      ['Dalla prua si vedeva il ferro. Dal sentiero Aila ha visto un riflesso. La mia schiena le copriva il polso.','The blade was visible from the bow. From the path Aila saw a glint. My back hid the wrist.']],
    ['sigurd',f('p17Moneta')?['Ha aperto il pugno. Una moneta che suo padre gli diede a otto anni.','He opened his fist. A coin his father gave him when he was eight.']:
      ['Alla cala mi ha salvato la vita. Suo padre gli ha detto che aveva fatto il suo dovere. Poi Sigurd è andato alle stalle.','At the cove he saved my life. His father said he had done his duty. Then Sigurd went to the stables.']],
    ['einar',f('pegno')?['Ho posato per ultimo il sasso piatto della baia. Il frammento non è soltanto mio.','I laid down the flat bay stone last. The fragment is not mine alone.']:
      ['Ho riconosciuto il filo azzurro e ho pensato a mia madre. Eravamo in cinque a correre il rischio.','I knew the blue thread and thought of my mother. All five of us took the risk.']]
   ];
   rows.forEach(function(row,i){
     var y=255+i*105;
     box(221,y-48,1058,96,12,'#f8f2d594','#87643c',2);
     txt(names[row[0]],329,y,31,'#75401f','book','center',180);
     caseLines(row[1],845,y,57,24,807);
   });
   ribbon('pair6:open',caseL('Confronta','Compare'),750,809,389,78,true);

 }
 function oathPage(){
   paper();txt(caseL('Il patto dei cinque','The oath of the five'),750,169,46,ink,'book');
   var pending=caseL('…','…');
   var before=f('p18Nome')?'Lucius':f('p18Madre')?'Astrid':f('p18Paura')?caseL('Temo di completare il nome.','I fear I might complete the name.'):pending;
   var heard=f('p18Quinto')?caseL('Due parole spezzate. Una figura seduta.','Two broken words. A seated figure.'):pending;
   var check=f('p18Lacuna')?caseL('Una lacuna. Runa aveva già detto il nome.','A gap. Runa had already spoken the name.'):f('p18Lucius')?caseL('Forse Lucius. Un’ipotesi.','Possibly Lucius. A guess.'):pending;
   [[caseL('Prima del contatto','Before contact'),before],[caseL('Al ritorno','On returning'),heard],[caseL('Verifica','Check'),check]].forEach(function(row,i){
    var y=301+150*i;txt(row[0],274,y,29,'#84472b','book','left',890);txt(row[1],277,y+54,32,ink,'normal','left',957);
   });
   ribbon('pair6:open',caseL('Confronta','Compare'),750,807,389,78,true);
 }
 casePanel=function(){
   if(U.caseView==='pair6')return compare();
   if(U.caseView==='oath6')return oathPage();
   if(U.caseView==='five8'&&canRecall8())return five8();
   prevPanel();
   var r=U.caseView==='read'&&caseRecords()[U.caseIndex];
   if(r&&!caseFiles[r.key].board)ribbon('pair6:pin',caseL('Confronta','Compare'),750,815,340,78);
 };
 caseClick=function(id){
   if(!id||!id.startsWith('pair6:'))return prevClick(id);
   var key=id.slice(6),a=pins();
   if(key==='open'){caseOpen();U.caseView='pair6';U.compare6=Math.floor((caseRecords().length-1)/4)*4;}
   else if(key==='pin'&&U.caseView==='read'&&caseRecords()[U.caseIndex]){
     var k=caseRecords()[U.caseIndex].key;
     var linked=caseRecords().findIndex(function(r){return pairs[[k,r.key].sort().join('/')];});
     S.flags['pair6_'+heroId()]=[k];save();
     U.caseView='pair6';U.compare6=Math.floor((linked<0?U.caseIndex:linked)/4)*4;
   }
   else if(key==='five'&&canRecall8())U.caseView='five8';
   else if(key==='oath'&&f('regola'))U.caseView='oath6';
   else if(key==='prev'||key==='next')U.compare6=clamp(U.compare6+(key==='next'?4:-4),0,Math.floor((caseRecords().length-1)/4)*4);
   else {
    if(key==='swap')a.reverse();
    else if(key==='clear')a=[];
    else if(caseEntry(key))a=a.includes(key)?a.filter(function(k){return k!==key;}):a.slice(-1).concat(key);
    S.flags['pair6_'+heroId()]=a;save();
   }
   return true;
 };
})();
