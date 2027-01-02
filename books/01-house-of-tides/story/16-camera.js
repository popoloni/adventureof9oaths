scene('fuori',18,'cortile',626,function(){return (f('misura6')?'aila>Il disegno del corridoio. Ti ricordi la distanza che avevamo segnato da fuori?|':'n>Al terzo disegno della stanza nascosta notò che un lato era più corto degli altri.|')+'Qui manca spazio.|fionn>Forse la Casa si restringe di notte.';},[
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
 n('fionn',142,736,'fionn>Ho una ciotola. Qualcuno vuole portare fuori le macerie in tasca?');
 n('aila',1381,770,'aila>Il punto fermo è il bordo dell’arco. Ecco il filo rosso.');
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
   mark('p18Tacca');
   enter('leva18');});
});
scene('leva18',18,'leva',638,'n>La prima pietra non si mosse. La seconda neppure.|fionn>La storia potrebbe finire qui. Cinque giovani muoiono di vecchiaia davanti a un muro.|aila>La pietra scura è libera sotto. Quella di sopra è incastrata nell’arco.',[
 ['p18Leva','Quale pietra è libera?','Tocca il tratto centrale e lavora sul riempimento, sotto l’arco.'],
 ['p18Scheggia','La crepa si allunga','Tocca di nuovo la leva. Smetti di spingere e fai spazio.'],
 ['p18Ciotola','A cosa serve la ciotola?','Tocca le macerie in basso perché Fionn liberi il punto di appoggio.'],
 ['','Che cosa muove la fiamma?','Tocca la leva, poi indietreggia.']],function(){
 h('leva','Leva',748,465,1430,555,function(){
  if(!f('p18Leva'))return ask('Dove mettiamo la punta?',[
   ['Nella giuntura sopra, tra i conci dell’arco.',answer('aila>Qui scarica il peso del piano di sopra. Otryg ci ha fatto vedere i giunti.')],
   ['Sotto la pietra che ha risposto a Yrsa.',function(){
    mark('p18Leva');soundCue('stone');
    say('n>Dopo venti minuti si staccò una prima pietra. La fessura salì verso l’arco.|sigurd>Se premo ancora salta una scheggia.');}] ]);
  if(!f('p18Scheggia'))return ask('Sento un piccolo schiocco.',[
   ['«Ancora un colpo.»',answer('yrsa>Fermi. Il rumore viene da sopra. Il ferro poggia sulle macerie.')],
   ['«Fermo, Sigurd. Togliamo i detriti.»',earn('p18Scheggia','n>La crepa smise di crescere. Sotto il ferro c’erano scaglie di pietra.')] ]);
  if(!f('p18Ciotola'))return say('fionn>Un momento. Passami i frammenti di calce.');
  mark('pietra','Il riempimento è ceduto verso l’interno. L’arco regge e il passaggio resta aperto.');soundCue('hollow');
  say('n>Alla terza sentirono un filo d’aria fredda. Lavorarono per quasi un’ora.|yrsa>La fiamma!|Indietro. Tutti.','crollo18');
 });
 h('detriti','Macerie',728,845,1387,186,function(){
  if(!f('p18Scheggia'))return say('Non ci metto le dita finché Sigurd spinge.');
  if(f('p18Ciotola'))return say('fionn>Riprova. Adesso il ferro poggia sul pavimento.');
  mark('p18Ciotola');soundCue('stone');
  say('n>Fionn riempì la ciotola sei volte. Alla settima vi appoggiò la seconda pietra.|fionn>La prossima la portate voi.');
 });
});
scene('crollo18',18,'crollo',451,'n>Una pietra s’inclinò. Le altre le caddero dietro.|aila>L’arco tiene.',[
 ['p18Luce','La luce oltre il muro','Raccogli il lume in basso.'],
 ['','Entrare, tutti insieme','Tocca il varco sotto l’arco.']],function(){
 h('lume','Lucerna',758,840,1420,200,function(){
  if(f('p18Luce'))return say('La luce arriva fino a una parete piatta.');
  mark('p18Luce');say('n>La polvere girò nella luce. Nessun altro sasso si mosse.');
 });
 h('varco','Varco',747,458,1424,552,function(){
  if(!f('p18Luce'))return say('Buio. Senza il lume potremmo fare un salto nel vuoto.');
  say('sigurd>Io per primo.|Perché?|sigurd>Perché sono il più grande.|Di un anno.|sigurd>E il più largo. Se passo io, passate tutti.|fionn>Finalmente un uso politico delle spalle.','camera');
 });
});
function patto18(){
 mark('patto');say('sigurd>Se comincia un Eco?|Lo dico.|sigurd>Subito.|Sì.|aila>E non provi a restarci dentro.|Promesso.');
}
scene('camera',18,'camera',630,'n>Einar entrò per ultimo. Posò il lume sul bordo destro della pietra. Non arrivava un solo rumore della Casa.|n>Di fronte a loro, lettere incise in profondità. Fatte per durare.|aila>Latino.|Cosa dice?|aila>Aspetta. Se vuoi che inventi posso farlo subito.',[
 ['fiammella','Prendi la lucerna','Tocca la lucerna all’estrema destra.'],
 ['latino','Illumina le lettere','Seleziona la lucerna nella borsa e trascina il dito lungo tutta la pietra. Puoi anche toccarla in tre punti.'],
 ['nove','Conta i segni','Osserva i tagli sotto la seconda riga.'],
 ['patto','Rispetta il patto dei cinque','Parla con Aila prima di usare il frammento.'],
 ['eco','Confronta il metallo con le lettere','Seleziona il frammento avvolto e tocca le lettere per confrontarle.']],function(){
 n('fionn',115,818,'fionn>La porta è ancora aperta, ti aspetto qui.');
 // Keep the lamp on its ledge and all nine marks in plain view.
 n('yrsa',414,872,'yrsa>Qui la voce sembra sparire dentro la pietra.');
 n('aila',264,836,function(){
   if(!f('nove'))return say('aila>Le parole non sono l’unica cosa che possiamo leggere.');
   if(f('patto'))return say('aila>Se arriva un Eco, non provare a restarci dentro.');
   ask('Che cosa ti aspetti di sentire?',[
    ['Il nome che mi aveva detto Runa.',function(){mark('p18Nome','Prima del contatto speravo di sentire il nome Lucius.');patto18();}],
    ['La voce di mia madre.',function(){mark('p18Madre','Prima del contatto speravo di sentire la voce di Astrid.');patto18();}],
    ['Non lo so. Ho paura di inventarlo.',function(){mark('p18Paura','Prima del contatto avevo paura di completare da solo parole spezzate.');patto18();}] ]);});
 n('sigurd',1158,918,function(){
   if(!f('latino'))return say('sigurd>Come sul muro. Nessuno da solo.');
   say('aila>Questa riga è più profonda.|yrsa>NOS MANEBIMUS?|aila>Sì.|sigurd>Quindi è più importante.|aila>Quindi è più profonda.');});
 pickup('fiammella','lume',110,'lume','Lucerna',1362,490,196,245,function(){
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
    say('n>Einar si spostò per far posto ad Aila. Appoggiò il palmo alla pietra, lontano dalle lettere. Teneva il frammento in mano.','eco18');
   },'fardello');
   h('tagli','Marchi',812,517,600,108,function(){
    ask('Cosa vedi sotto le lettere?',[
     ['Le firme di nove uomini.',answer('aila>Il nono è stato rifatto almeno due volte. Come fai a sapere che sono firme?')],
     ['Nove segni di profondità diversa.',earn('nove','aila>Non sono della stessa mano.|Ma sono nello stesso posto.|yrsa>Quindi qualcuno tornava.|aila>O persone diverse continuavano.|fionn>E se invece fossero rimasti perché non avevano dove andare?|einar>Forse il giuramento viene dopo.|yrsa>Cosa?|einar>Prima non puoi andartene. Poi decidi che restare è una scelta.|sigurd>E se non sono persone?|einar>Cosa potrebbero essere?|sigurd>Luoghi. Compiti. Famiglie. Navi.|yrsa>Giuramenti.|einar>Perché giuramenti?|yrsa>Perché nove uomini è noioso.|aila>Questa non è una prova.|yrsa>Non ho detto che lo è.',null,'ROMA NON REDIBIT. NOS MANEBIMUS. Nove segni, mani ignote.')]]);});
 }
});
function light(x,y){
 if(S.id!=='camera'||f('latino')||x<369||x>1241||y<213||y>476)return;
 U.light|=1<<clamp(Math.floor((x-369)/291),0,2);
}
scene('eco18',18,'ecofine',529,'eco>Pietra. Freddo. Un respiro stanco.|eco>…|eco>…luc…',[
 ['','Quante voci nel buio?','Cerca un appiglio in basso a sinistra. Ripetere l’ascolto non completa le parole.']],function(){
 h('eco','Voce interrotta',876,409,1180,483,function(){
  if(!f('p18Dolore'))mark('p18Dolore');
  say('eco>…luc…|aila>Non inseguire.');
 });
 h('mano','Il peso della mano',726,804,1404,290,function(){
  mark('eco','Freddo. Due parole. Della seconda ricordo soltanto «…luc…».');
  say((f('p18Dolore')?'n>Cercò di ascoltare meglio. Il dolore gli esplose dietro gli occhi. Sigurd lo prese prima che battesse la testa.':'sigurd>Lasciati andare. Ti tengo io.')+'|aila>Dove sei?|Sotto la Casa.','nome');
 });
});
scene('nome',18,'camera',501,function(){
 return (f('p17Fuoco')?'n>Fionn girò la tavoletta verso di lui.|':'')+'aila>Nome.|Aila.|aila>Gli altri.|Sigurd. Yrsa. Fionn.|aila>E?';
},[
 ['p18Quinto','Chi manca?','Tocca la mano appoggiata in basso o parla ad Aila.'],
 ['voce','Riferisci quello che hai sentito','Tocca Aila. Quanto sei sicuro della parola che hai sentito?']],function(){
 function quinto(){
  mark('p18Quinto');
  say('Einar. Ci sono anch’io.|sigurd>Quanti?|Cinque.|n>Il presente tornò. Sigurd lo tenne seduto.');
 }
 n('sigurd',662,884,'sigurd>Prenditi il tempo che ti serve.');
 n('fionn',187,844,'fionn>Lascio spazio su tutte e due le righe.');
 n('aila',1158,901,function(){
  if(!f('p18Quinto'))return ask('Il quinto nome',[
   ['Einar.',quinto],['Chiedi a Sigurd.',answer('sigurd>Sull’isola ti ho aiutato. Questa volta tocca a te.')] ]);
  ask('Che cosa deve scrivere Aila?',[
   ['Lucius. Sono certo.',answer(f('p18Nome')?'aila>Guarda la prima riga. È il nome che volevi sentire già prima di toccare la pietra.':'n>Runa aveva già pronunciato quel nome mesi prima. Lui lo conosceva. Lo aspettava. Questo contaminava tutto.')],
   ['Forse Lucius.',function(){scrivi18(true);}],
   ['Due parole. La prima manca. Poi «…luc…».',function(){scrivi18(false);}] ]);
 });
 n('yrsa',1354,880,'yrsa>Chi erano quelli che decisero di restare?|aila>Non lo sappiamo.');
 h('segni','Marchi',817,421,866,280,'La prima frase era una perdita. La seconda una decisione.');
 h('mano','Mano di Einar',519,738,131,136,function(){
  if(f('p18Quinto'))return say('Siamo in cinque.');
  quinto();
 });
 // After the Echo the group speaks within reach. Einar stays seated.
 building.forEach(function(q){q.overlay72=true;});
});
function scrivi18(nome){
 mark('voce');
 if(nome)mark('p18Lucius','Forse Lucius. Forse una parola che gli somiglia.');
 else mark('p18Lacuna','Trascrizione lasciata incompleta. Il nome di Runa è un confronto possibile.');
 say(nome?'yrsa>Forse?|Potrebbe essere stata un’altra parola.|aila>Allora scriviamo «forse Lucius».':'n>Aila lasciò uno spazio. Avvicinò alla parola incompleta un vecchio foglio con il nome scritto da Runa.','uscita18');
}
scene('uscita18',18,'stanza',608,'n>Il passaggio era ancora aperto. Ad aspettarli c’era Runa, sola.',[
 ['','Che cosa sa Runa?','Mostra a Runa la trascrizione. Puoi ammettere ciò che speravi di sentire.']],function(){
 n('fionn',1321,763,'fionn>Sarebbe il momento giusto per diventare invisibile.');
 n('aila',225,768,'aila>La prima riga è ancora lì.');
 n('runa',1084,770,function(){
  if(!f('p18Pallore')){
   mark('p18Pallore');
   return say((f('p18Lacuna')?'Qui manca una parola. Il nome che mi avevi detto tu, Lucius, comincia così.':'Potrebbe essere Lucius.')+'|n>Runa diventò pallida. Questa volta tutti lo videro.|runa>Chi ti ha detto quel nome?');
  }
  ask('Il taccuino è ancora aperto.',[
   ['Lo ha detto la voce. Lo giuro.',answer('aila>Sulla prima riga c’è quello che ti aspettavi. Poi quello che hai sentito. Rileggile.')],
   [f('p18Nome')?'Lo avevi detto tu. Speravo che tornasse.':f('p18Madre')?'Speravo di sentire mia madre.':'Quel nome viene da te. Ho sentito solo una parte.',function(){
    mark('p18Runa');
    say((f('p15Astrid')?'runa>Ricordi la lana? Questa volta mi stai facendo vedere la cucitura.|':'')+'runa>Vieni nella stanza dei conti. Ti mostro dove cercava Astrid.','conti18');
   }] ]);
 });
 h('arco','Passaggio aperto',703,445,371,396,'Le pietre sono cadute all’interno. È ancora possibile passare.');
});
scene('conti18',18,'archivio',453,'runa>Astrid usava il nome Lucius. Non so se parlasse di una persona, di un titolo o di qualcuno morto da secoli.|runa>Cercava luoghi legati allo stesso insieme di Marchi. Non solo nelle Orcadi.',[
 ['','Una pista per Astrid','Confronta i marchi con la carta sul leggio.']],function(){
 n('runa',1054,839,'runa>Non so se sia viva, Einar. Posso darti le carte.');
 h('carta','Carta del Vallo',751,437,342,161,function(){
  mark('p18Vallo','Sulla carta del Vallo tornano i Marchi che Astrid cercava.');
  say('Il Vallo.|runa>La sua ultima domanda riguardava quel tratto di muro.|n>Il mistero non era cominciato con Astrid. Anche lei era entrata in una storia già vecchia.','scrivano');
 });
});
scene('scrivano',19,'archivio',398,'n>Quella notte Fionn aspettò che tutti dormissero. Nel sonno Einar pronunciò il nome di sua madre.|n>Prima che partisse dall’Irlanda, Niall gli aveva spiegato il suo compito.|niall>Osserva. Ascolta. Scrivi.|E se faccio amicizia?|niall>Meglio. Gli amici raccontano di più.|n>Fionn rilesse le tre righe scritte per suo padre.',[
 ['p19Sigurd','Quanto devo dire di Sigurd?','Tocca il rapporto sul leggio. Decidi se esporre Sigurd.'],
 ['p19Metallo','Quale fatto posso attestare?','Rileggi la seconda riga sullo stesso foglio. Distingui quello che hai visto dal possesso attuale.'],
 ['cancella','Rileggi il rapporto per tuo padre','Tocca la pergamena al centro del tavolo. Correggi ciò che non hai visto.'],
 ['madre','Apri la lettera di Brigid','Tocca la lettera con il sigillo a destra.'],
 ['parti','Scendi al porto','Esci dalla porta a sinistra.']],function(){
 pickup('cancella','rapporto',172,'pergamena','Rapporto per Niall',747,425,207,131,function(){
  if(!f('p19Sigurd'))return ask('«Sigurd cerca l’approvazione dello jarl.»',[
   ['Conservo la frase.',function(){mark('p19Sigurd');mark('p19Esposto');say('Sigurd farà quasi qualunque cosa per dimostrare di essere degno della posizione che dice di non volere.','','p19Read');}],
   ['Correggo. Mio padre potrebbe servirsene.',function(){mark('p19Sigurd');say('n>Cancellò la frase.|Sigurd è più difficile da leggere di quanto pensassimo.','','p19Read');}] ]);
  if(!f('p19Metallo'))return ask('«Einar custodisce ancora il frammento.»',[
   ['Lo ha mostrato. Questo l’ho visto.',function(){mark('p19Metallo');say('n>La punta della penna passò sopra «ancora». Il presente era già una supposizione.','','p19Read');}],
   ['Scrivo dove lo tiene adesso.',answer('Ero con lui nella camera. Da allora ho visto soltanto la sua tunica.')],
   ['Ometto il frammento.',function(){mark('p19Metallo');mark('p19Omette');say('n>L’inchiostro coprì una riga intera.','','p19Read');}] ]);
  ask('«Haldor teme il nome Lucius.»',[
    ['Lascialo. A Niall sarà utile.',function(){mark('p19Forza');say('Utile, certo. Ma ho visto la faccia di Runa. Non quella di Haldor.|n>Fionn lasciò la frase. La mano gli tremava.','','p19Fold');}],
    ['Cancella. Scrivi che Runa ha reagito al nome.',function(){say((f('p18Lacuna')?'Il suono è incompleto. Il nome è un confronto.':'È stato percepito un nome che potrebbe essere Lucius.')+'|Runa reagisce al nome Lucius e sembra conoscerlo.|n>Più preciso. Meno potente. Fionn si sentì stranamente meglio.','','p19Fold');}] ]);});
 if(building.length&&building[building.length-1].id==='pergamena')building[building.length-1].stance72=[559,772];
 pickup('madre','lettera',95,'lettera','Lettera di Brigid',1331,522,240,143,function(){
  if(!f('cancella'))return say('Sono due giorni che la tengo chiusa. Prima finisco il rapporto per mio padre.');
  mark('madre');give('lettera');say('brigid>Mangi abbastanza?|brigid>La finestra della stanza di tua sorella perde ancora. Tuo zio sostiene di poterla riparare e questo significa che probabilmente dovremo ricostruire l’intera parete.|brigid>Non devi diventare utile a tutti per meritare di tornare a casa.|n>Fionn cominciò la risposta. Le raccontò di Einar, che vomitava su ogni nave e continuava comunque a salirci.|Credo di avere amici.|n>Rimase a guardare la frase. Poi aggiunse…|Non dirlo a padre.|n>Accostò un angolo del rapporto alla candela. La fiamma prese. Niente rapporto. Niente tradimento.|n>Ma se suo padre avesse deciso che apparteneva ormai alle Orcadi, chi avrebbe protetto un ostaggio?|n>Fionn spense la fiamma. Il bordo del rapporto rimase nero. Una cicatrice.');});
 h('porta','Verso il porto',191,437,247,503,function(){
  if(!f('madre')||!f('cancella'))return say('Devo ancora finire con le lettere.');
  packForExit();
  say('n>Sulla via del porto incontrò Aila.|Se una persona ti dice una cosa vera perché vuole farti fare qualcosa di sbagliato, la verità resta vera?|aila>Sì.|Speravo che l’intenzione cambiasse la materia.|aila>Non cambia il fatto.|Cosa cambia?|aila>La responsabilità di chi parla. E quella di chi ascolta.','occidente');});
},[]);
scene('occidente',19,'ovest',753,'n>Due fogli. Due rotte. Due versioni di lui.|Un uomo sulla prima nave conosce il segnale di Niall. L’altra trasporta lana e vino.',[
 ['padre','Affida il rapporto all’uomo di Niall','Seleziona il rapporto annerito e tocca la nave rossa, con l’anello a prua.'],
 ['brigid','Affida la lettera al secondo mercante','Seleziona la lettera per Brigid e tocca la nave ocra, con le balle di lana.'],
 ['addio','Resta sul molo un ultimo istante','Tocca la cima della nave rossa, a sinistra.']],function(){
 h('rossa','Nave con l’anello',330,399,572,540,function(k){
   if(f('padre'))return say('Il rapporto è già nella sua sacca.');
   if(!k)return say('Riconosco il mercante. Lo pagano perché non ricordi.');
   drop(k);mark('padre');
   say('A Niall.|voce>Da parte di chi?|Di suo figlio.|'+(f('p19Esposto')?'n>Avrebbe voluto ritirare la prima riga. Vide Sigurd alzare la bandiera.':'n>Almeno la prima frase non avrebbe consegnato a Niall una debolezza di Sigurd.')+(f('p19Omette')?'|n>Un’intera riga di inchiostro. Suo padre avrebbe chiesto di quella.':'')+(f('p19Forza')?'|n>Si chiese chi avrebbe pagato per quella parola. «Teme».':''));

 },'rapporto');
 h('ocra','Nave della lana',1189,403,539,546,function(k){
   if(f('brigid'))return say('La lettera è già in una sacca cerata.');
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
