// Prologo. La prima lezione di Astrid continua a valere nell’ultima camera.
scene('sveglia',0,'focolare',657,'astrid>Alzati.|È ancora notte.|astrid>Lo so.|Allora non è il momento di alzarsi.|astrid>Per questo ho bisogno di te adesso.',[
 ['lampada','Prepara la partenza','Sul tavolo ci sono quattro cose. Prendi la lampada, a sinistra del coltello.'],
 ['strada','Segui Astrid fuori di casa','Tocca la porta a sinistra.']],function(){
 n('astrid',371,732,function(){ask('Prima di partire…',[
  ['Posso restare a letto?',answer('n>Astrid gli strappò la coperta.')],
  ['Cosa devo prendere?',answer('astrid>La lampada sul tavolo. Non accenderla. Se ci vedono sarà stato inutile alzarsi.')],
  ['Ma piove.',answer('n>Dalla parte di Einar, la coperta era ancora calda.')]]);});
 h('lume','Lampada spenta',1037,473,133,130,function(){if(f('lampada'))return say('Ce l’ho già.');give('lume');mark('lampada');say('Dove andiamo?|astrid>Fuori.|L’avevo capito.|astrid>Allora sei già più sveglio del solito.');});
 h('coltello','Coltello',1124,492,110,104,'Mia madre tocca la corda del coltello quando mente male.');
 h('sacca','Sacchetto di cuoio',1275,466,160,132,'Non mi lascia mai toccare quel sacchetto. Oggi lo tiene più vicino del solito.');
 h('letto','Coperta',532,539,210,165,'Ci starebbe ancora un’ora di sonno. Forse due.');
 h('porta','Porta',133,442,207,425,function(){if(!f('lampada'))return say('astrid>La lampada, Einar. Sul tavolo.');say('n>Fu il fatto che sua madre non avesse sorriso a restargli in mente.|n>Uscirono senza svegliare nessuno.','salita');});
});
scene('salita',0,'pietre',548,'Sei sicura che non possiamo aspettare il sole?|astrid>No.|No, non sei sicura, o no, non possiamo aspettare?|astrid>La seconda.',[
 ['sentiero','Raggiungi la Casa Vecchia','Tocca il varco nero sotto il terrapieno, a destra.']],function(){
 n('astrid',818,753,'Perché passiamo di qui?|astrid>Perché è più corto.|Non è vero.|astrid>Perché non incontreremo nessuno.');
 h('case','Tetti di torba',393,501,348,149,'Stiamo scappando?|astrid>No.|Hai esitato.|astrid>Ho respirato.|È una forma di esitazione.');
 h('cielo','Alba',237,344,280,185,'Odio questo tempo.|astrid>Questo non è tempo. È casa.|È una distinzione stupida.|astrid>Per questo la ricorderai.');
 h('ingresso','Casa Vecchia',1125,577,412,220,answer('Non entro.|astrid>Sei entrato l’anno scorso con Ketil.|Solo davanti.|astrid>E hai raccontato a tutti di essere arrivato fino in fondo.|Yrsa lo ha raccontato. Io non l’ho corretta.|astrid>Un giorno la differenza tra una menzogna e una cosa vera che lasci credere agli altri ti creerà problemi.','tumulo'));
});
scene('tumulo',0,'vecchia',371,'n>Astrid accese la lampada. Pietre enormi, incastrate senza malta. Una parete coperta di graffi.|astrid>Aiutami.',[
 ['lastra','Trova una pietra che si muove','Guarda la fessura in alto a destra. Poi tocca la lastra sotto la fessura.'],
 ['primo','Sposta la lastra con Astrid','Tocca la pietra appena sotto la fessura.'],
 ['avvolto','Proteggiti dal metallo','Apri la borsa. Trascina la lana sul frammento di metallo.'],
 ['via','Torna alla luce','Tocca l’uscita, sulla sinistra.']],function(){
 n('astrid',819,783,function(){say(f('primo')?'astrid>Ricorda dove sei. A chi appartiene la mano non lo sappiamo.':'astrid>Guarda dove finisce la linea di polvere.');});
 h('tagli','Graffi',602,380,212,190,'Sono troppo in alto per essere i segni di una pecora. Anche di una pecora ostinata.');
 h('crepa','Fessura',1121,392,344,146,earn('lastra','Qui la polvere si ferma di colpo.|astrid>Bene. Adesso spingi con me.'));
 h('pietra','Lastra',1110,574,376,193,function(){
   if(f('primo'))return say('Ho ancora il freddo della pietra nelle dita.');
   if(!f('lastra'))return say('Non si muove. Dove finisce il bordo?');
   say('n>Dietro la lastra c’era una cavità. Astrid svuotò il sacchetto sul palmo.|n>Un pezzo di metallo scuro. Da un lato il profilo di un volto. Dall’altro, segni illeggibili.|Una moneta?|astrid>No.|Cos’è?|astrid>Non lo so.|n>Gli mise il frammento in mano.','visione');
 });
 h('uscita','Uscita',165,490,216,382,function(){
   if(!f('primo'))return say('Mia madre non ha fatto tutta questa strada per tornare indietro.');
   if(!f('avvolto'))return say('astrid>Prima avvolgilo nella lana. Tieni il metallo lontano dalla pelle.');
   say('n>Al ritorno Astrid prese la strada più lunga.|Casa è dall’altra parte.|astrid>Voglio vedere se qualcuno ci ha seguiti.|n>Più a sud entrò sola nel capanno di un pescatore. Ne uscì con un involto.|Cos’è?|astrid>Una copia. Di una cosa che qualcuno ha cercato di far sparire.','domani');
 });
},[]);
scene('visione',0,'eco',315,'n>Una mano sporca di sangue. Luce rossa. Una parola incomprensibile. Poi un dolore dietro gli occhi.|astrid>Einar. Guardami. Dove sei?',[
 ['qui','Ritrova il presente','Tocca la visione. Ascolta Astrid e ricorda dove sei.'],
 ['ricorda','Distingui ciò che hai visto','Tocca di nuovo la mano. Non sai a chi appartenesse il sangue.']],function(){
 h('mano','La voce di Astrid',750,504,1470,775,function(){
  if(!f('qui'))return ask('Astrid  ·  Dove sei?',[
   ['Nel fuoco.',answer('astrid>Senti la mia mano. È fredda. Prova di nuovo.')],
   ['Nella Casa Vecchia.',earn('qui','astrid>Con chi?|Con te.|È questo che volevi vedere?|astrid>Volevo sapere se sarebbe successo.|astrid>Che cosa hai visto?')] ]);
  ask('Che cosa sai con certezza?',[
   ['Qualcuno ha ferito un uomo.',answer('astrid>E se quella mano lo stesse aiutando?')],
   ['Una mano sporca di sangue.',function(){mark('primo','Ho visto sangue su una mano. Non so di chi fosse.');give('disco');give('lana');say('astrid>Hai sentito un nome?|No.|astrid>Non inventare per riempire i vuoti.|n>Astrid raccolse il metallo e prese un pezzo di lana.','ritorno');}],
   ['Qualcuno ha cercato di salvarlo.',answer('astrid>Lo speri. È la stessa cosa che averlo visto?')] ]);
 });
});
scene('ritorno',0,'vecchia',983,'',[['avvolto','Avvolgi il frammento nella lana','Apri la borsa. Trascina la lana sul frammento oppure selezionali uno dopo l’altro.'],['via','Esci dal tumulo','Tocca l’apertura illuminata sulla sinistra.']],scenes.tumulo.setup);
scene('domani',0,'focolare',603,'astrid>Nascondi il frammento.|Dove?|astrid>Scegli tu.|E se scegliessi male?|astrid>Allora imparerai.',[
 ['nascosto','Nascondi il frammento','Nella borsa scegli il frammento avvolto, poi tocca la pietra davanti al letto.'],
 ['lezione','Torna da tua madre','Parla con Astrid.'],['lettere','Leggi le lettere con Astrid','Tocca tua madre. Segui i tratti incisi nella tavoletta.']],function(){
 n('astrid',933,739,function(){
  if(!f('nascosto'))return say('astrid>Il nascondiglio devi sceglierlo tu.');
  if(!f('lezione')){mark('lezione');return say('La mano nel tumulo poteva essere di qualcuno che aiutava.|astrid>Sì.|O che feriva.|astrid>Sì.|Quindi non sappiamo niente.|astrid>Sappiamo che c’era una mano sporca di sangue.|Sei insopportabile.|astrid>È ereditario.|n>Quella sera Astrid controllò due volte la sbarra della porta. Poi prese una tavoletta.');}
  ask('Astrid ti mostra una tavoletta. Cosa leggi?',[
    ['R  ·  M  ·  N',answer('n>Astrid gli fece tracciare la N con il dito.|Mi insegnerai il resto domani?|n>Una pausa troppo lunga.|astrid>Sì.','assenza')],
    ['R  ·  M  ·  M',answer('astrid>L’ultima ha una sola diagonale. N. Ancora una volta.')]]);});
 h('pavimento','Pietra del pavimento',539,708,272,153,function(k){
  if(f('nascosto'))return say('Da qui non si vede.');
  if(!k)return say('Sotto ci starebbe un piccolo involto.');
  drop(k);mark('nascosto');say('n>Sotto la pietra piatta, terra dura. Einar nascose l’involto.|Se mi avessi seguito, non sarebbe più segreto.|astrid>Io non sono la persona da cui devi proteggerlo.|Sicura?|astrid>No.');},'fardello');
 h('materasso','Materasso',521,529,236,133,function(){say('Sotto il materasso? Troppo ovvio.');},'fardello');
 h('brace','Brace',830,583,160,103,function(){say('Nel focolare? Troppo pericoloso.');},'fardello');
 h('porta','Sbarra',148,444,225,373,'Perché hai chiuso due volte?|astrid>Perché la prima non mi piaceva.');
});
scene('assenza',0,'focolare',764,'n>Nel buio, il rumore leggero della porta.|Mamma?|n>Einar richiuse gli occhi. La mattina dopo il letto era vuoto. Astrid non tornò a mezzogiorno. Né al tramonto.',[
 ['uomini','Cerca una traccia di Astrid','Guarda fuori dalla finestra.'],
 ['bugia','Rispondi a chi bussa','Tocca la porta, poi ricorda l’ultima istruzione di tua madre.']],function(){
 h('finestra','Finestra',1158,340,256,216,earn('uomini','n>Il giorno successivo arrivarono tre uomini. Portavano i colori di Haldor. Il più anziano aveva una cicatrice sul mento.|messo>Tua madre è qui?|n>Einar scosse la testa.|messo>Quando l’hai vista l’ultima volta?|Ieri.|messo>Dove è andata?|Non lo so.'));
 h('ganci','Ganci vuoti',292,339,137,156,'Ha portato via il mantello.');
 h('letto','Letto',518,536,312,179,'Ho sentito la porta e mi sono rimesso a dormire.');
 h('porta','Porta',135,443,206,390,function(){
  if(!f('uomini'))return say('Ho sentito passi sotto la finestra.');
  ask('Ti ha lasciato qualcosa?',[
    ['No.',function(){mark('bugia','Tre uomini di Haldor cercavano qualcosa. Ho detto di no.');say('No.|n>Fu la prima menzogna importante della sua vita. E per molto tempo credette che fosse stata Astrid a insegnargli a dirla.','stivali');}],
    ['Esita.',answer('n>L’uomo guardò dentro la casa. A Einar tornò in mente la voce di sua madre.|astrid>Se qualcuno ti chiede dove l’hai trovato, menti.')]]);});
});

