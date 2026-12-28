scene('fuori',18,'cortile',711,'n>Trovarono il secondo muro perché Einar smise di guardare i simboli.|n>Al terzo disegno della stanza nascosta notò che un lato era più corto degli altri.|Qui manca spazio.|fionn>Forse la Casa si restringe di notte.',[
 ['nodi','Chiedi consiglio a Otryg','Parla con il muratore, a sinistra.'],
 ['esterno','Misura il muro esterno','Usa la corda a nodi sul muro in cima alla scala.'],
 ['dentro','Controlla dall’interno','Entra dalla porta sotto le scale.']],function(){
 n('otryg',364,749,function(){
   if(f('nodi'))return say('Se trovi una stanza chiusa dentro un muro più nuovo?|otryg>Prima guardi cosa regge sopra.|E poi?|otryg>Decidi se la curiosità vale un tetto sulla testa.|Runa ti ha insegnato anche questa?|otryg>No. I tetti.');
   give('corda');mark('nodi');say('n>Otryg credeva che volessero calcolare quanta pietra servisse per una riparazione. Mostrò a Einar i giunti.|otryg>La pietra non mente. Noi sì.|Anche senza volerlo.|otryg>Finalmente impari qualcosa.|n>Einar e Aila presero una corda annodata a intervalli regolari.');});
 n('aila',882,767,'aila>Usa la stessa corda, da fuori e da dentro. Segna il nodo dove finisce la parete.');
 h('ovest','Muro occidentale',1189,372,414,226,function(k){
   if(!k)return say('Per i passi lunghi di Sigurd questa casa è più piccola. Serve una misura uguale per tutti.');
   if(!f('esterno')){drop(k);give('misura');mark('esterno');}
   say('Annodo un filo al segno. Ora vediamo dove cade, dentro.');},'corda');
 h('porta','Porta sotto le scale',1268,579,235,164,function(){
   if(!f('esterno'))return say('Prima prendo la misura da fuori.');
   enter('giunto');});
},['fardello']);
scene('giunto',18,'stanza',555,'n>Aila distese la corda lungo la parete occidentale. Sigurd misurò la distanza a passi.',[
 ['spessore','Confronta le misure','Usa la misura esterna sull’arco murato.'],
 ['ascolto','Trova il vuoto dietro la parete','Chiedi a Yrsa di ascoltare la parete.'],
 ['pietra','Apri il passaggio','Tocca la pietra scura, in basso a destra dell’arco.']],function(){
 n('yrsa',1199,783,function(){
   if(!f('spessore'))return say('yrsa>Prima confrontate le misure.');
   if(f('ascolto'))return say('yrsa>A destra. In basso.');
   mark('ascolto');say('n>Aspettarono che sopra di loro la Casa si svegliasse. Sigurd batté piano sulla pietra. Yrsa lo fermò al bordo destro.|yrsa>Qui.|n>Un dito più in là. Tono diverso. Vuoto.|Come l’hai sentito?|yrsa>Ritmo.|aila>Finalmente una forma di prova che le piace.');});
 n('sigurd',303,786,'sigurd>Non tocchiamo niente.|Non ho detto…|sigurd>Lo stavi pensando.|Sei diventato Aila.|sigurd>È contagioso.');
 h('arco','Arco murato',693,404,385,338,function(k){
   if(f('spessore'))return say('Qui dietro c’è spazio per una stanza.');
   if(!k)return say('Voglio vedere dove cade il filo che ho annodato alla corda.');
   ask('La corda avanza di più nodi. Perché?',[
     ['Il muro nasconde uno spazio.',function(){drop(k);mark('spessore','La parete occidentale è più spessa del previsto. Aila ha trovato un conto di settant’anni fa per chiudere un passaggio.');say('aila>Ha ragione.|Ripetilo.|aila>No.|n>Aspettarono due giorni. Fra i vecchi conti Aila trovò una nota di settant’anni prima.|aila>Chiusura del passaggio basso. Pietra e calce per tre uomini, due giorni.|È questo.|aila>Potrebbe.|Potrebbe essere questo.');}],
     ['Ho contato male.',answer('n>Aila controllò una quarta volta. Il filo cadeva nello stesso punto.')]]);},'misura');
 h('base','Pietra scura',894,641,215,146,function(){
   if(!f('ascolto'))return say('Ci sono troppe pietre. Dobbiamo capire quale suona a vuoto.');
   say('n>La prima pietra non si mosse. La seconda neppure.|fionn>La storia potrebbe finire qui. Cinque giovani muoiono di vecchiaia davanti a un muro.|n>Alla terza sentirono un filo d’aria fredda. Lavorarono per quasi un’ora.|sigurd>Io per primo.|Perché?|sigurd>Perché sono il più grande.|Di un anno.|sigurd>E il più largo. Se passo io, passate tutti.|fionn>Finalmente un uso politico delle spalle.','camera');});
});
scene('camera',18,'camera',630,'n>Einar entrò per ultimo. Nella piccola camera non arrivava un solo rumore della Casa.|n>Di fronte a loro, lettere incise in profondità. Fatte per durare.|aila>Latino.|Cosa dice?|aila>Aspetta. Se vuoi che inventi posso farlo subito.',[
 ['fiammella','Prendi la lucerna','Tocca la lucerna all’estrema destra.'],
 ['latino','Illumina le lettere','Seleziona la lucerna nella borsa e trascina il dito lungo tutta la pietra. Puoi anche toccarla in tre punti.'],
 ['nove','Conta i segni','Osserva i tagli sotto la seconda riga.'],
 ['patto','Rispetta il patto dei cinque','Parla con Aila prima di usare il frammento.'],
 ['eco','Confronta il metallo con le lettere','Seleziona il frammento avvolto e tocca le lettere per confrontarle.']],function(){
 n('aila',264,836,function(){
   if(!f('nove'))return say('aila>Le parole non sono l’unica cosa che possiamo leggere.');
   if(f('patto'))return say('aila>Se arriva un Eco, non provare a restarci dentro.');
   mark('patto');say('sigurd>Se comincia un Eco?|Lo dico.|sigurd>Subito.|Sì.|aila>E non provi a restarci dentro.|Promesso.');});
 n('sigurd',1158,918,function(){
   if(!f('latino'))return say('sigurd>Come sul muro. Nessuno da solo.');
   say('aila>Questa riga è più profonda.|yrsa>NOS MANEBIMUS?|aila>Sì.|sigurd>Quindi è più importante.|aila>Quindi è più profonda.');});
 h('lume','Lucerna',1362,490,196,245,function(){
   if(f('fiammella'))return say(f('latino')?'Aila ha già copiato le lettere.':'La lucerna è nella mia borsa.');
   give('lume');mark('fiammella');say('aila>Tienila di taglio. Passala sulla pietra da un bordo all’altro.');});
 if(!f('latino')){
  [514,805,1096].forEach(function(x,j){h('luce'+j,'Superficie della pietra',x,349,290,243,function(k){
   if(!k)return say('La luce di fronte cancella quasi tutti i segni.');
   light(x,352);if((U.light&7)===7){mark('latino');drop('lume');say('n>Aila copiò le lettere prima di tradurre.|aila>ROMA NON REDIBIT.|sigurd>Che significa?|aila>Roma non tornerà.|n>Einar pensò ad Astrid. Aspettare qualcuno che non torna.|n>Aila abbassò la lampada. Una seconda riga, più corta. Più profonda.|aila>NOS MANEBIMUS.|n>Einar tirò fuori il frammento. Sul metallo si leggeva MANEB.|aila>Noi resteremo.|n>Roma non tornerà era una perdita. Noi resteremo era una decisione.');}
   else{U.selected='lume';note('Continua lungo la parete.');}
  },'lume');});
 }else{
   h('lettere','Iscrizione',810,346,871,224,function(k){
    if(!k)return say('Roma non tornerà. Noi resteremo.|fionn>È una cosa terribile da incidere.|yrsa>Perché?|fionn>Perché significa che prima pensavano che sarebbe tornata.');
    if(!f('patto'))return say('Avevo promesso di parlarne con Aila prima.');
    say('n>Einar si spostò per far posto ad Aila. Appoggiò il palmo alla pietra, lontano dalle lettere. Teneva il frammento in mano.|eco>Pietra. Freddo. Un respiro stanco. Due parole. La prima perduta. La seconda… Lucius. O lucem.|n>Cercò di ascoltare meglio. Il dolore gli esplose dietro gli occhi. Sigurd lo prese prima che battesse la testa.|sigurd>Einar.|n>Aila gli prese il viso.|aila>Non inseguire.|Ho sentito…|aila>Dove sei?|Sotto la Casa.|aila>Con chi?|Voi.|aila>Quanti?|Cinque.','nome');
   },'fardello');
   h('tagli','Marchi',815,517,831,108,function(){
    ask('Cosa vedi sotto le lettere?',[
     ['Le firme di nove uomini.',answer('aila>Il nono è stato rifatto almeno due volte. Come fai a sapere che sono firme?')],
     ['Nove segni di profondità diversa.',earn('nove','aila>Non sono della stessa mano.|Ma sono nello stesso posto.|yrsa>Quindi qualcuno tornava.|aila>O persone diverse continuavano.',null,'ROMA NON REDIBIT. NOS MANEBIMUS. Nove segni, mani ignote.')]]);});
 }
});
function light(x,y){
 if(S.id!=='camera'||f('latino')||x<369||x>1241||y<213||y>476)return;
 U.light|=1<<clamp(Math.floor((x-369)/291),0,2);
}
scene('nome',18,'camera',484,'aila>Nome.|Aila.|aila>Gli altri.|Sigurd. Yrsa. Fionn.|aila>E?|Einar.|n>Il presente tornò. Sigurd lo tenne seduto.|Ho sentito un nome.|yrsa>Quale?',[
 ['voce','Riferisci quello che hai sentito','Tocca Aila. Quanto sei sicuro della parola che hai sentito?']],function(){
 n('aila',749,938,function(){ask('Che cosa deve scrivere Aila?',[
    ['Lucius. Sono certo.',answer('n>Runa aveva già pronunciato quel nome mesi prima. Lui lo conosceva. Lo aspettava. Questo contaminava tutto.')],
    ['Forse Lucius.',function(){mark('voce','Forse Lucius. Forse una parola che gli somiglia.');say('yrsa>Forse?|Potrebbe essere stata un’altra parola.|aila>Allora scriviamo “forse Lucius”.|n>Runa li aspettava all’uscita. Einar le porse la copia dell’iscrizione. Lei non la prese.|Lucius.|n>Runa diventò pallida. Questa volta tutti lo videro.|runa>Chi ti ha detto quel nome?|L’ho sentito.|aila>Forse.|n>Einar strappò a Runa la promessa di dirgli almeno ciò che non sapeva. Entro un’ora erano nella stanza dei conti.|runa>Astrid usava il nome Lucius. Non so se parlasse di una persona, di un titolo o di qualcuno morto da secoli.|runa>Cercava luoghi legati allo stesso insieme di Marchi. Non solo nelle Orcadi.|n>Il mistero non era cominciato con Astrid. Anche lei era entrata in una storia già vecchia.','scrivano');}]
   ]);});
 n('yrsa',1294,882,'yrsa>Chi erano quelli che decisero di restare?|aila>Non lo sappiamo.');
 h('segni','Marchi',817,421,866,280,'La prima frase era una perdita. La seconda una decisione.');
});
scene('scrivano',19,'archivio',398,'n>Quella notte Fionn aspettò che tutti dormissero. Nel sonno Einar pronunciò il nome di sua madre.|n>Prima che partisse dall’Irlanda, Niall gli aveva spiegato il suo compito.|niall>Osserva. Ascolta. Scrivi.|E se faccio amicizia?|niall>Meglio. Gli amici raccontano di più.|n>Fionn scrisse di Sigurd.|Sigurd farà quasi qualunque cosa per dimostrare di essere degno della posizione che dice di non volere.|n>Cancellò la frase.|Sigurd è più difficile da leggere di quanto pensassimo.',[
 ['cancella','Rileggi il rapporto per tuo padre','Tocca la pergamena al centro del tavolo. Correggi ciò che non hai visto.'],
 ['madre','Apri la lettera di Brigid','Tocca la lettera con il sigillo a destra.'],
 ['parti','Scendi al porto','Esci dalla porta a sinistra.']],function(){
 h('pergamena','Rapporto per Niall',750,439,372,182,function(){
  if(f('cancella'))return say('Non ho scritto che Yrsa ha pianto. Né della tavoletta di Aila, quella fatta da suo fratello. Queste cose non appartengono a Niall.');
  ask('«Haldor teme il nome Lucius.»',[
    ['Lascialo. A Niall sarà utile.',answer('Utile, certo. Ma ho visto la faccia di Runa. Non quella di Haldor.')],
    ['Cancella. Scrivi che Runa ha reagito al nome.',function(){give('rapporto');mark('cancella');say('È stato percepito un nome che potrebbe essere Lucius.|Runa reagisce al nome Lucius e sembra conoscerlo.|n>Più preciso. Meno potente. Fionn si sentì stranamente meglio.');}] ]);});
 h('lettera','Lettera di Brigid',1331,522,240,143,function(){
  if(f('madre'))return say('A mia madre ho scritto la cosa più pericolosa.');
  if(!f('cancella'))return say('Sono due giorni che la tengo chiusa. Prima finisco il rapporto per mio padre.');
  mark('madre');give('lettera');say('brigid>Mangi abbastanza?|brigid>La finestra della stanza di tua sorella perde ancora. Tuo zio sostiene di poterla riparare e questo significa che probabilmente dovremo ricostruire l’intera parete.|brigid>Non devi diventare utile a tutti per meritare di tornare a casa.|n>Fionn cominciò la risposta. Le raccontò di Einar, che vomitava su ogni nave e continuava comunque a salirci.|Credo di avere amici.|n>Rimase a guardare la frase. Poi aggiunse…|Non dirlo a padre.|n>Accostò un angolo del rapporto alla candela. La fiamma prese. Niente rapporto. Niente tradimento.|n>Ma se suo padre avesse deciso che apparteneva ormai alle Orcadi, chi avrebbe protetto un ostaggio?|n>Fionn spense la fiamma. Il bordo del rapporto rimase nero. Una cicatrice.');});
 h('porta','Verso il porto',191,437,247,503,function(){
  if(!f('madre')||!f('cancella'))return say('Devo ancora finire con le lettere.');
  say('n>Sulla via del porto incontrò Aila.|Se una persona ti dice una cosa vera perché vuole farti fare qualcosa di sbagliato, la verità resta vera?|aila>Sì.|Speravo che l’intenzione cambiasse la materia.|aila>Non cambia il fatto.|Cosa cambia?|aila>La responsabilità di chi parla. E quella di chi ascolta.','occidente');});
},[]);
scene('occidente',19,'ovest',753,'n>Due fogli. Due rotte. Due versioni di lui.|Un uomo sulla prima nave conosce il segnale di Niall. L’altra trasporta lana e vino.',[
 ['padre','Affida il rapporto all’uomo di Niall','Seleziona il rapporto annerito e tocca la nave rossa, con l’anello a prua.'],
 ['brigid','Affida la lettera al secondo mercante','Seleziona la lettera per Brigid e tocca la nave ocra, con le balle di lana.'],
 ['addio','Resta sul molo un ultimo istante','Tocca la cima della nave rossa, a sinistra.']],function(){
 h('rossa','Nave con l’anello',330,355,572,456,function(k){
   if(f('padre'))return say('Il rapporto è già nella sua sacca.');
   if(!k)return say('Riconosco il mercante. Lo pagano perché non ricordi.');
   drop(k);mark('padre');say('A Niall.|voce>Da parte di chi?|Di suo figlio.');
 },'rapporto');
 h('ocra','Nave della lana',1189,365,539,450,function(k){
   if(f('brigid'))return say('Quella parola non aveva bisogno di codice.');
   if(!k)return say('Lana. Vino. Tre passeggeri che discutono già sul prezzo del viaggio.');
   if(!f('padre'))return say('Prima la nave che salpa per prima. Quella di Niall.');
   drop(k);mark('brigid');say('A Brigid, moglie di Niall.|voce>Tua madre?|Sì.|n>Quella parola non aveva bisogno di codice.');
 },'lettera');
 h('cima','Ultima cima',585,651,185,131,function(){
   if(!f('brigid'))return say(f('padre')?'Ho ancora un foglio nella tunica.':'Ho ancora due fogli nella tunica.');
   ask('C’è ancora tempo per chiamarlo.',[
    ['Fai un passo verso la nave.',function(){mark('passo');say('Potrei dirgli che mi sono sbagliato. Basterebbe una parola.|n>Il resto non dipendeva da lui. La partenza sì.');}],
    ['Lascia che la nave parta.',answer('n>Il rapporto partì per primo. La lettera per Brigid sparì in una sacca cerata sulla seconda nave.|n>Fionn desiderò che suo padre considerasse il rapporto inutile. Per uno cresciuto a rendersi utile, era quasi una preghiera.|n>Quando la barca lasciò la baia, la Casa cominciava a svegliarsi alle sue spalle.|n>Si voltò verso la Casa. E sorrise. Era ciò che faceva quando aveva paura.','fin')]]);});
});
