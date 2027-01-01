// 14 · Il quinto a scendere dalla barca. La confidenza non passa al diario.
scene('rientro14',14,'pontile',674,
 'torsten>Uno. Due. Tre. Quattro…|fionn>Eccomi. Avevo un piede nella cima.|torsten>Cinque.|runa>Ho portato le coperte.|lifolf>Io l’acqua calda. Le mani, forza.',[
 ['p14Taglio','Di chi è il sangue?','Parla con Aila vicino a Sigurd.'],
 ['p14Padre','Il sorriso di Sigurd','Guarda come risponde Sigurd a suo padre.'],
 ['','Ritrova Sigurd','Sali per il sentiero oltre il pontile. Puoi andare subito alle stalle.']],function(){
 n('torsten',135,754,'torsten>Ho contato le teste per tutto il tempo, dalla collina. A ogni onda ne mancava una.');
 n('runa',314,749,'runa>Ne prendi una per te e una per il tuo amico. No, Einar. Le risposte possono aspettare.');
 n('lifolf',488,752,'lifolf>Chi ti ha detto che devi restare lì in piedi?');
 n('aila',1019,773,function(){
  if(f('p14Taglio'))return say('aila>Avete visto come tiene la mano? Come se avesse ancora la spada.');
  mark('p14Taglio');
  say('aila>Apri il pugno. Piano.|n>Il taglio nel palmo era piccolo. Il resto del sangue era di un altro.|n>Haldor arrivò per ultimo.');
 });
 if(!f('p14Padre')||U.talk&&U.talk.p14Arm)n('sigurd',1184,782,function(){
  if(!f('p14Taglio'))return say('sigurd>Aiutala a sciogliere il nodo, per favore.');
  mark('p14Padre');
  say('n>Haldor posò la mano sulla spalla di suo figlio.|haldor>Hai protetto gli altri. Hai fatto ciò che dovevi.|n>Sigurd sorrise. Lo stesso sorriso che offriva a tavola agli ospiti del padre.|sigurd>Permesso.');U.talk.p14Arm={at:U.perform||0};
 });
 if(f('p14Taglio'))n('haldor',1351,758,function(){
  say(f('p14Padre')?'haldor>Che cosa avrebbe dovuto fare, Einar?':'haldor>Fammi passare, Torsten. Voglio vedere mio figlio.');
 });
 h('salita','Sentiero della Casa',773,340,349,228,function(){
  if(!f('p14Padre'))return say('Prima voglio vedere come sta Sigurd.');
  ask('Dove cerco Sigurd?',[
   ['Alle stalle.',answer('n>Dietro le stalle qualcuno si piegò in due.','lutto')],
   ['Chiedo nel cortile.',answer('n>Einar sentì la voce di Yrsa.','cortile14')],
   ['Al muro sul mare.',answer('Il vento, almeno lì, ci lascerà parlare.','muro14')] ]);
 });
},['sasso','filo']);
scene('cortile14',14,'cortile',530,'voce>Yrsa! Cantaci del figlio dello jarl!|n>La sala intera aspettava.',[
 ['','Chi ha visto Sigurd?','Chiedi a Yrsa o imbocca il sentiero a sinistra.']],function(){
 n('yrsa',938,756,function(){
  mark('p14Tace');
  say('yrsa>Ho in testa una strofa bellissima. Fa rima con spada.|E allora?|yrsa>Lascio che si raffreddi.|n>Nella sala ripresero a parlare.|yrsa>È passato con un secchio. Verso le stalle.');
 });
 h('stalle','Stalle',206,459,287,374,answer('n>Seguì una traccia d’acqua.','lutto'));
 h('muro','Muro sul mare',1264,426,350,291,answer('n>Il mare si sentiva fin dal cortile.','muro14'));
});
scene('muro14',14,'muro',478,'n>Una coperta umida. La sua. E nessuno al muro.',[
 ['','Una traccia sul muro','Segui la traccia a sinistra, verso le stalle.']],function(){
 h('coperta','Coperta',746,543,462,165,'Sabbia e paglia. Ha cercato un po’ di acqua pulita.');
 h('ritorno','Cortile',1250,547,385,264,function(){enter('cortile14');});
 h('stalle','Stalle',221,556,360,342,function(){enter('lutto');});
});
scene('lutto',14,'stalle',351,
 'n>Sigurd si asciugò la bocca sul dorso della mano. Guardava il muro.',[
 ['vicino','Resta vicino a Sigurd','Tocca il muretto accanto a Sigurd. Dagli il tempo di parlare.'],
 ['grazie','Ascolta Sigurd','Parla con Sigurd.'],
 ['i_zio','Fai posto a Leif','Tocca Leif vicino alla porta delle stalle. Ha portato una coperta anche per voi.'],
 ['segreto','Torna alla Casa','Tocca il cancello a sinistra.']],function(){
 n('sigurd',811,761,function(){
  if(!f('vicino'))return say('sigurd>Vai via.|No.|n>Einar aspettò accanto al muro.');
  if(f('grazie'))return say('Non lo dirò.|sigurd>Lo so.');
  function confidenza(attesa){
   mark('grazie');
   if(attesa)mark('silenzio');
   var inizio=attesa?'n>Einar aspettò. Sigurd guardava le mani.|sigurd>Continuo a rivedere il momento prima.':'Mi hai salvato.';
   say(inizio+'|sigurd>Non dirlo.|Cosa?|sigurd>Grazie.|sigurd>Non voglio che diventi qualcosa che ho fatto per te.|sigurd>Ho fatto ciò che era davanti.|E davanti c’ero io.|sigurd>Sì.|Allora grazie.|sigurd>Idiota.|Lo so.|sigurd>Non dirlo a nessuno.|Che hai vomitato?|sigurd>Che mi è dispiaciuto.');
  }
  ask('Sigurd non ti guarda.',[
   ['Mi hai salvato.',function(){confidenza(false);}],
   ['Rimani in silenzio.',function(){confidenza(true);}]]);
 });
 h('muro','Muretto',608,579,221,157,function(){
   if(f('vicino'))return say('Posso aspettare.');
   mark('vicino');
   say('sigurd>Sto bene.|Questa frase dovrebbe essere vietata nella Casa.|sigurd>Runa la metterebbe fra le regole.|n>Si sedettero contro il muro.|Era la prima volta che uccidevi qualcuno?|sigurd>Sì. Pensavo che sarebbe stato più difficile.|sigurd>È entrata.');
 });
 h('acqua','Secchio',447,637,127,121,'n>Acqua fredda. Poi tiepida. Poi sabbia e tela ruvida. Sigurd si era lavato le mani tre volte.|n>Il sangue non c’era più. Ne sentiva ancora l’odore.');
 if(f('grazie')&&!confiding74()){
   n('leif',f('i_zio')?950:1217,733,function(){
     if(f('i_zio'))return say('sigurd>Tu eri bravo?|leif>Ero molto bravo.|leif>Non so se qualcuno sia adatto a uccidere.');
     mark('i_zio');
     say('n>Leif si sedette dall’altro lato e stese una coperta sopra entrambi.|sigurd>La prima volta che hai ucciso qualcuno?|leif>Avevo sedici anni.|sigurd>Ti è dispiaciuto?|leif>Sì.|sigurd>Mio padre ha detto che ho fatto ciò che dovevo.|leif>Necessario non significa buono.|leif>Penso che tu abbia salvato il tuo amico.|leif>E penso che un uomo sia morto e che tu possa essere dispiaciuto per entrambe le cose nello stesso momento.');
   });
   h('voci','Voci dalla sala',356,354,219,125,'n>Una coppa sul tavolo. Una pausa, poi le grida. Nella sala stavano già raccontando il colpo.|sigurd>Adesso è già diverso.|Possiamo correggerli.|sigurd>Tutti? Ogni volta?');
 }
 h('porta','Cancello',194,483,224,340,function(){
   if(!f('grazie'))return say('Non lo lascio solo.');
   if(!f('i_zio'))return say('Runa ha mandato Leif. Aspetto che si sieda con noi.');
   mark('segreto');
   say('n>Sigurd era già qualche passo avanti quando Leif trattenne Einar.|leif>Non fare di questo un debito.|leif>Sigurd ti ha salvato. Non significa che tu gli debba sempre ragione.|n>Quello che Sigurd gli aveva detto dietro le stalle apparteneva a Sigurd.|n>Al mattino i cinque si ritrovarono in cucina. Aila posò sul tavolo la lana col filo azzurro.|aila>Questa va a Runa.','cucina15');
 });
});
// 15 · Il filo e il coltello hanno testimoni diversi.
scene('cucina15',15,'focolare',640,function(){
 return (f('p14Tace')?'yrsa>La strofa è fredda. Per fortuna.':'yrsa>Non racconto ieri. Se lo faccio oggi, verrà fuori quello che tutti vogliono.|sigurd>Cioè?|yrsa>Il figlio dello jarl salva il ragazzo. Ed è vero. Ma non è tutto.')+'|n>Runa stese sulla panca un mantello del medesimo colore.';
},[
 ['','Chi portava il mantello?','Mostra il filo a Runa. Scegli quale confronto proporre.']],function(){
 n('lifolf',237,755,'n>Quando Sigurd si bloccò col coltello in mano, Lifolf gli diede una cesta di cipolle da portare via.|E se non passa?|lifolf>Allora domani gli faccio portare altra roba.|Questa non è una soluzione.|lifolf>No. È tempo.');
 n('aila',475,754,function(){
  say(f('i_misura')?'aila>La nicchia è qui. Nella parete norrena, lontano dalla camera.':'aila>In una nicchia norrena. Fuori dal tumulo.');
 });
 n('yrsa',1104,749,'yrsa>Ho trovato un filo. Non chiedermi di giurare chi lo portava.');
 n('runa',1332,756,function(k){
  if(!k)return say('Ho ancora il filo azzurro nella sacca. Runa ha visto il mantello di mia madre.');
  function cloth(certain){
   if(certain)mark('p15Astrid');
   mark('i_confronto','Astrid aveva un mantello con quel bordo. Runa mi ha restituito la lana.');
   say((certain?'Quindi è suo.|runa>Ho detto che possedeva un mantello simile.':'Avete ancora il suo mantello?|runa>No. Questo era di una delle tessitrici. Stesso bordo.')+'|runa>In sala. Ho bisogno che raccontiate separatamente quello che avete visto.','pace');
  }
  ask('Un filo azzurro nello stesso punto',[
   ['Questo è il mantello di Astrid.',function(){cloth(true);}],
   ['Possiamo confrontare le cuciture?',function(){cloth(false);}] ]);
 },'filo');
});
scene('pace',15,'sala',763,'haldor>La disobbedienza non diventa buona soltanto perché qualcuno sopravvive.|haldor>E il coraggio non diventa meno coraggio perché nasce da un errore.|n>Il morto aveva un nome. Arvid.',[
 ['i_confronto','Mostra il filo azzurro a Runa','Nella borsa scegli il filo trovato fuori dal tumulo e tocca Runa.'],
 ['mandato','Ricostruisci l’incarico di Arvid','Parla con Runa. Quanto è lunga la catena fra Arvid e la Casa?'],
 ['p15Pista','Chi ha dato l’ordine?','Esamina il tavolo. Distingui la paga di Arvid dai contratti del mercante oppure segui la pista del tuo nome.'],
 ['costo','Ascolta il consiglio','Tocca Leif. Si sta discutendo di chi è rimasto a casa ad aspettare Arvid.'],
 ['pace','Fin dove arriva Haldor?','Chiedi allo jarl cosa sapesse l’intermediario, senza attribuirgli un ordine di uccidere.'],
 ['','Raggiungi Sigurd','Tocca Sigurd accanto alla porta. Vuole sapere se suo padre ha mandato gli uomini.']],function(){
 n('svan',437,762,function(){
  say(f('costo')?'svan>Generoso.|haldor>Costoso.|svan>La differenza?|haldor>La generosità riguarda come mi sento. Il costo riguarda cosa insegna agli altri.':'n>Svan sollevò un sopracciglio.');
 });
 n('runa',242,781,function(k){
  if(!f('i_confronto')){
   if(!k)return say('Ho ancora il filo azzurro nella sacca. Runa ha visto il mantello di mia madre.');
   mark('i_confronto','Astrid aveva un mantello con quel bordo. Runa mi ha restituito la lana.');
   return say('runa>Astrid aveva un mantello con questo bordo.|Quindi è suo.|runa>Ho detto che possedeva un mantello simile.');
  }
  if(!f('mandato')){
   mark('mandato','Arvid lavorava a volte per un capitano, pagato da un mercante con contratti con la Casa.');
   return say('runa>Il frammento.|Perso. Nella tempesta.|runa>Tua madre era più brava.|n>Questa volta Einar raccontò anche il prezzo dell’Eco. Il fumo. Il vento scambiato per fuoco.|runa>Non stare più da solo nei luoghi che possono provocarlo.|n>Fra le cose di Arvid c’era una pergamena fradicia. Aila lesse quel che restava.|aila>«Croce… parte bassa… prima della marea.» E un nome a metà.|Sul tumulo hanno detto «sotto la croce». Chi gli ha dato l’ordine?|runa>Guarda questi nomi. Arvid lavorava a volte per un capitano. Il capitano riceveva denaro da un mercante.|E il mercante aveva contratti con la Casa.');
  }
  if(f('p15Nome'))return say('Perché Arvid sapeva di me? E chi gliel’ha detto?|runa>Non lo so.');
  say('runa>Vedi i tre nomi cancellati? Sapevano che Astrid aveva lasciato più di un deposito.|Dove sono?|runa>Uno morto. Uno in Norvegia. Uno scomparso.|Come Astrid.|runa>Sì.');
 },'filo');
 n('aila',929,764,function(){
  if(f('pace'))return say('aila>I bambini hanno diritto di sapere chi era loro padre.|runa>Sì. Ma dire tutto alla famiglia potrebbe attirare vendette.|aila>Dite alla sorella almeno che Arvid non è morto come un ladro.|runa>Ne parlerò con Haldor.');
  say('aila>Vedevo Einar di spalle. Alla sua destra c’era Sigurd. La lama ha preso luce una volta soltanto.');
 });
 h('verbali','Confronta le deposizioni',602,482,170,135,function(){
  if(!f('mandato'))return say('runa>Lasciami prima trascrivere i nomi.');
  if(f('p15Pista'))return say('runa>Guarda questi nomi. Arvid lavorava a volte per un capitano. Il capitano riceveva denaro da un mercante.|E il mercante aveva contratti con la Casa.');
  ask('Runa · Yrsa ha visto la lama in alto, Fionn in basso. Dove si trovava ciascuno?',[
    ['Vai in archivio a cercare la pianta della cala.',answer('runa>Portiamo i verbali. Aila, mi mostri la cala sulla pianta?','deposizioni15')],
    ['Resta al consiglio.',answer('runa>Lascia qui i verbali. Li riprenderemo insieme.')]
  ]);
 });
 if(f('mandato')){
   n('leif',1110,779,function(){
     if(f('costo'))return say('leif>Continui a creare cerchi di persone che devono sapere cose diverse.|haldor>È come si governa.|leif>È come governi tu.');
     mark('costo','Haldor ha ordinato doppia compensazione tramite Eirik. Arvid lascia due bambini.');
     say('n>Einar portò acqua e tavolette al consiglio. Uscì. La porta rimase aperta.|haldor>La famiglia?|runa>Una sorella nelle isole settentrionali. Due bambini. Nessuna moglie riconosciuta.|leif>Riceveranno compensazione?|svan>Se paghi, ammetti un rapporto.|haldor>Si paga attraverso chi lo ha ingaggiato.|leif>Quindi la famiglia riceve denaro senza sapere perché il padre è morto.|haldor>Doppia compensazione.|runa>La compensazione passa attraverso Eirik.');
   });
 }
 // Haldor remains in place throughout both halves of the audience.
 n('haldor',1316,790,function(){
  if(f('pace'))return say('haldor>La compensazione non riporterà a casa il padre dei due bambini.');
  if(!f('p15Pista'))return say('haldor>Cosa dicono i documenti? Scegli con cura la domanda.');
  if(!f('costo'))return say('Leif ha chiesto della famiglia di Arvid. Voglio sentire cosa decidono.');
  ask(f('p15Nome')?'Chi sapeva di Einar?':'Chi decideva per Arvid?',[
   ['Il doppio compenso prova che volevi la mia morte.',answer('haldor>Ho disposto il compenso oggi. Quando è morto Arvid?')],
   [f('p15Nome')?'A chi avevi dato il mio nome?':'Che incarico avevi dato al mercante?',function(){
    mark('pace','Haldor usava la rete per recuperare i depositi di Astrid. Chi ha fatto il mio nome?');
    say((f('p15Nome')?'haldor>A nessuno. Avrebbe dovuto cercare un oggetto.':'haldor>Ho ordinato a un intermediario di controllare alcuni luoghi.')+'|Volevi poter dire che non erano tuoi.|haldor>Volevo evitare che una disputa privata diventasse un atto dello jarl.|runa>Arvid sapeva dell’oggetto. Sapeva del ragazzo. Non doveva.|haldor>Troverò chi ha parlato.|haldor>Vieni con me, Einar. Al porto.','udienza15');
   }] ]);
 });
 if(f('pace'))n('sigurd',110,831,sigurd15);
});
scene('deposizioni15',15,'archivio',526,function(){
 return f('p15Vista')?'runa>Segui i pagamenti, se vuoi. Oppure chiedi perché ti conoscevano.':'n>Yrsa ricordava il coltello alto. Fionn basso. Aila vide un riflesso. Sigurd un movimento.|Io ricordo il viso dell’uomo. Quasi niente della mano.|runa>Questo non significa che non possiamo sapere nulla. Significa che sapere richiede lavoro.';
},[
 ['p15Vista','Dove si trovava Aila?','Interroga Aila. Sul disegno della baia segna ciò che poteva vedere dietro Einar.'],
 ['','Quale pista regge?','Scegli il conto a sinistra o la pergamena bagnata a destra.']],function(){
 n('runa',142,817,function(){
   say(f('p15Vista')?'runa>Segui i pagamenti, se vuoi. Oppure chiedi perché ti conoscevano.':
       'runa>Che cosa hai visto?|yrsa>Sembrava minaccioso.|runa>Non è ciò che ho chiesto.|yrsa>Aveva una lancia.|runa>Bene.');
 });
 n('fionn',334,790,'fionn>Ero sotto le rocce, col mento a terra. Vedevo il pugno basso, contro il cielo.');
 n('sigurd',945,784,'sigurd>Ho visto un movimento. Non posso dirti a che altezza fosse la lama.');
 n('aila',1144,824,'aila>Einar mi dava le spalle. Gli vedevo la nuca e una spalla di Arvid.');
 n('yrsa',1346,851,'yrsa>Il riflesso che ha visto lei conferma quello che ho visto io. Vero?');
 h('disegno','Disegno dell’insenatura',738,435,238,173,function(){
  if(f('p15Vista'))return say('yrsa>Scrivi «credo». Lascialo dove sta.');
  ask('Che cosa vide Aila?',[
   ['La punta alta, come Yrsa.',answer('aila>Mi coprivi la vista, Einar. Da lì potevo vedere la punta anche se lui teneva il polso basso.')],
   ['Un riflesso di lato. Il corpo mi copriva la mano.',earn('p15Vista','yrsa>Scrivi «credo». Lascialo dove sta.',null,'Aila ha visto un riflesso. La mano era coperta. Yrsa e Fionn discordano sull’altezza della lama.')],
   ['Il coltello basso, come Fionn.',answer('aila>Sei più alto di me. Per vedere la mano avrei dovuto spostarmi.')] ]);
 });
 function pista(name){
  if(!f('p15Vista'))return say('aila>Prima che ciascuno legga quello che dicono gli altri, finiamo lo schizzo.');
  if(name)mark('p15Nome');
  mark('p15Pista');say(name?'runa>Il tuo nome manca sulla pergamena. Eppure qualcuno lo ha detto. Chiedi allo jarl.':'runa>Ora abbiamo tre rapporti distinti. Possiamo chiedere cosa riguardava il primo.','consiglio15');
 }
 if(!f('p15Vista'))return;
 h('conto','Conti',506,226,424,102,function(){
  if(!f('p15Vista'))return pista(false);
  ask('Che cosa lega la Casa ad Arvid?',[
   ['Un ordine firmato da Haldor.',answer('La pergamena non dice questo. Non c’è neppure il sigillo di Haldor.')],
   ['Casa, capitano, mercante, Arvid.',answer('runa>Il capitano riceve denaro dal mercante. Prova a seguire la direzione opposta.')],
   ['Casa, mercante, capitano, Arvid.',function(){pista(false);}] ]);
 });
 h('nome','Pergamena bagnata',994,226,424,102,function(){
  if(!f('p15Vista'))return pista(true);
  ask('Quale informazione manca?',[
   ['Chi conosceva il mio nome?',function(){pista(true);}],
   ['Chi fabbricò la fibbia per Arvid?',answer('sigurd>Conosco quella lavorazione. Kirkwall. Ma il fabbro non poteva sapere chi l’avrebbe portata.') ] ]);
 });
});
// Reuse the meeting without replaying the entrance, even on a resumed game.
scene('consiglio15',15,'sala',763,'runa>Leif ha chiesto di parlare.',scenes.pace.tasks,scenes.pace.setup);
scene('udienza15',15,'pontile',572,'n>Due uomini lasciarono le casse e raggiunsero l’altra nave. Era bastato un cenno di Haldor.',[
 ['','Haldor ed Einar, da soli','Avvicinati allo jarl sul molo.']],function(){
 n('haldor',1021,761,function(){
  var frase=f('malecasa')?'haldor>Quando ti chiesi come stavi mi dicesti «male». Oggi tocca a me essere sincero.|':'';
  say(frase+'Sai se mia madre è viva?|haldor>No. Ma non ho prove che sia morta.|Eri suo nemico?|haldor>A volte.|n>Al ritorno Sigurd lo aspettava alla porta.','sigurd15');
 });
});
scene('sigurd15',15,'cortile',427,'sigurd>Mio padre li ha mandati.',[
 ['','Il figlio dello jarl','Parla con Sigurd alla porta del cortile.']],function(){
 n('sigurd',1011,764,sigurd15);
});
function sigurd15(){
 say('Non direttamente.|n>Sigurd entrò dal padre da solo. Raccontò a Einar il colloquio soltanto giorni dopo.|sigurd>L’ho ucciso. Un tuo uomo. Lo pagavi?|haldor>Attraverso altri.|haldor>Ho scelto una rete che potessi negare. Ho perso il controllo su chi sapesse cosa. È stato un errore.|sigurd>Un uomo è morto. Einar poteva morire. E tu dici errore.|haldor>Che parola vuoi?|sigurd>Che ti dispiace.|haldor>Mi dispiace.|sigurd>Non basta.|haldor>No.|sigurd>Non voglio il tuo posto.|haldor>Lo so anche questo.|n>Giorni dopo, nel cortile, Sigurd finì di raccontare. Einar rimase accanto a lui, senza fare domande.','prima16');
}
// 16 · La scorciatoia. Il sorriso del padre precede l’incidente.
scene('prima16',16,'passerella',571,'n>La mattina della gara Haldor aiutò a portare le casse.|torsten>Il giro largo. La passerella è chiusa finché non cambiamo l’asse.|sigurd>Quanto ci metterei a fare il giro largo?',[
 ['','Che cosa vuole dimostrare Sigurd?','Osserva chi lo guarda. Tocca Sigurd per seguirlo.']],function(){
 n('halli',189,761,'halli>Se fa in tempo lui ci riesco anch’io.');
 n('torsten',387,759,'torsten>Chi passa di lì perde la gara.');
 n('sigurd',761,780,function(){
  say('n>Sigurd attraversò la passerella proibita e alzò la bandiera rossa.|n>Haldor sorrise. Halli cercò lo stesso sguardo e mise il piede sul legno bagnato.|n>La tavola cedette sotto il passo più corto.','corsa');
  U.talk.crossingAt74=U.perform||0;
 });
 n('haldor',1126,773,function(){
  mark('p16Sguardo');say('n>Haldor posò la cassa. Guardava suo figlio.');
 });
 h('bandiera','Bandiera rossa',1282,271,260,280,'sigurd>Da qui alla bandiera ci sono solo cinque passi.');
});
scene('corsa',16,'passerella',502,'n>Un’asse si mosse. Halli cadde fra reti e botti vuote. Torsten arrivò per primo.|torsten>Chi è passato per primo?|halli>Io.',[
 ['orme','Controlla le assi','Tocca le impronte a sinistra della tavola rotta.'],
 ['rinuncia','Decidi quanto dire','Tocca l’asse rotta al centro della passerella. Pensa a chi si è preso la colpa.'],
 ['testimone','Rispondi a Torsten','Parla con Torsten. Puoi provare che qualcuno ha preceduto Halli.'],
 ['ripara','Parla a quattr’occhi con Sigurd','Tocca Sigurd per chiedergli perché ha lasciato che Halli si prendesse la colpa.']],function(){
 n('haldor',131,758,'haldor>Fate largo a Torsten.');
 n('torsten',334,788,function(){
   if(!f('rinuncia')){
    if(f('n16Perche'))return say('n>Torsten strinse la mascella. Poi alzò gli occhi verso la passerella.');
    mark('n16Perche');return say('torsten>Perché?|halli>Pensavo di poterlo fare.|torsten>Avevo detto…|halli>Lo so.');
   }
   if(f('testimone'))return say('haldor>Un divieto che può essere ignorato non è una barriera.');
   ask('Che cosa dici a Torsten?',[
    ['La passerella era già stata attraversata.',function(){mark('testimone','Ho visto Sigurd passare per primo. Ho scelto di tacere il suo nome.');say('torsten>Da chi?|Non ho visto.|n>Era una menzogna. Una menzogna scelta.|Ma le assi erano bagnate sul lato interno prima che Halli salisse. Qualcuno era passato.|haldor>La gara finisce.|torsten>Halli…|haldor>Viene curato. E la passerella viene chiusa fisicamente.');}],
    ['La passerella va chiusa. Sigurd l’ha attraversata.',function(){mark('p16Pubblico');mark('testimone','Ho detto a Torsten e Haldor che Sigurd era passato prima di Halli.');say('sigurd>Perché davanti a tutti?|Ti ho visto. Ha visto anche tuo padre.|haldor>Sì. E non l’ho fermato.');}],
   ['Chiedilo a Halli.',answer('n>Halli aveva già risposto. Con Haldor a pochi passi, non guardava nemmeno Sigurd. La parola toccava a Einar.')]]);});
 n('sigurd',1343,772,function(){
   if(!f('testimone'))return say('n>Sigurd lo guardò. Non supplicava. Peggio. Aspettava.');
   enter('infermeria16');});
 n('halli',792,797,function(){
   if(f('testimone'))return say('n>Halli aveva il polso immobilizzato fra due stecche. Einar sarebbe andato a trovarlo dopo aver parlato con Sigurd.');
   say('torsten>Perché?|halli>Pensavo di poterlo fare.|torsten>Avevo detto…|halli>Lo so.');});
 h('orme','Impronte',564,433,267,125,function(){
   ask('Quali impronte vengono prima?',[
    ['Quelle piccole sono sotto il tacco.',answer('Il bordo della scarpa piccola interrompe la traccia del tacco. Guarda dove si sovrappongono.')],
    ['La più grande arriva fin sotto la piccola.',earn('orme','Le assi erano già bagnate sul lato interno quando è salito Halli. Qualcuno era passato prima.')] ]);
 });
 h('vuoto','Asse rotta',820,459,181,160,function(){
   if(!f('orme'))return say('Prima guardo le assi accanto a questa.');
   if(f('rinuncia'))return say('So già abbastanza per parlare con Torsten.');
   ask('Halli ha mentito. E adesso?',[
    ['Prova un Eco.',answer('Voglio davvero farmi male per scoprire qualcosa che ho visto coi miei occhi?')],
    ['Taci per proteggere Sigurd.',answer('Se taccio, la colpa resta a Halli. C’è qualcosa che posso dire senza fare il nome di Sigurd.')],
    ['Parla delle assi bagnate.',earn('rinuncia','Posso dire che qualcuno è passato prima di Halli. Torsten vorrà sapere chi.')]]);});
 h('bandiera','Bandiera rossa',1278,229,262,273,'Ho visto Sigurd accorgersi del sorriso di suo padre. Per lui è bastato quello.');
});
scene('infermeria16',16,'focolare',922,function(){
 return (f('p16Pubblico')?'sigurd>Avrei dovuto dirlo io.':'sigurd>Non volevo che Halli prendesse la colpa.|Ma l’hai lasciato.|sigurd>Sì.|Perché?|sigurd>Perché mio padre era lì.')+'|n>La mano di Halli riposava fra due stecche.';
},[
 ['p16Debito','Perché mentire per Sigurd?','Chiedilo a Halli, seduto sul letto.'],
 ['','Il turno di Sigurd','Parla con Sigurd. Lascialo avvicinare a Halli.']],function(){
 n('halli',521,691,function(){
  mark('p16Debito');
  say('halli>Mio padre deve una nave allo jarl.|halli>Se il figlio dello jarl fa una cosa stupida e io dico che l’ha fatta, mio padre diventa l’uomo il cui figlio accusa Sigurd davanti a tutti.');
 });
 n('sigurd',f('p16Scuse')?727:1220,f('p16Scuse')?691:774,function(){
  if(!f('p16Debito'))return say('sigurd>Perché non ha detto la verità?');
  if(f('p16Scuse'))return enter('parapetto16');
  mark('p16Scuse');
  say('n>Sigurd chiuse nel pugno una moneta d’argento e si sedette accanto a Halli.|sigurd>Avrei dovuto fermarti. Mi dispiace.|halli>Con una mano sola ci metto una vita a mangiare.|sigurd>Io non ho fretta.');
 });
 h('uscita','Passerella',189,412,273,335,function(){
  if(!f('p16Scuse'))return say('Aspetto che abbiano finito.');
  enter('parapetto16');
 });
});
scene('parapetto16',16,'passerella',557,'n>Tre giorni dopo Halli teneva i chiodi nella mano buona. Sigurd reggeva l’asse.|halli>Se la posi dov’era qualcuno proverà di nuovo.',[
 ['p16Asse','Una barriera vera','Tocca il varco. Scegli come posare l’asse.'],
 ['','Chiudere la passerella','Parla con Halli per fissare l’asse.']],function(){
 n('sigurd',1079,760,function(){
  say(f('p16Sguardo')?'sigurd>Mi ha visto. E mi ha sorriso.|Lo so. Guardavo lui anch’io.':'sigurd>Questa volta vorrei fare bene anche se mio padre non guarda.');
 });
 h('varco','Varco',808,465,279,171,function(){
  if(f('p16Asse'))return say('La tengo ferma io.');
  ask('Dove mettiamo l’asse?',[
   ['Al posto di quella rotta.',answer('halli>Così è ancora una scorciatoia.')],
   ['Di traverso, tra i due montanti.',earn('p16Asse','sigurd>Tieni ferma la tua estremità. Halli ha i chiodi.')],
   ['La lascio a terra di fianco alla scala.',answer('halli>Da qui si può ancora salire.')] ]);
 });
 n('halli',303,778,function(){
  if(!f('p16Asse'))return say('halli>Non posso tenere l’asse e i chiodi insieme.');
  mark('ripara','Halli ha passato i chiodi, io tenevo l’asse. Sigurd ha chiuso la passerella.');
  say('n>Halli gli passò l’ultimo chiodo.|halli>Adesso per passare devi fare il giro largo.|sigurd>A meno che uno abbia il martello.|halli>Quello me lo tengo io.','notte17');
 });
});
// 17 · La scelta di Aila ha messo in pericolo Sigurd. Anche lei deve rispondere.
scene('notte17',17,'ala',684,'sigurd>Einar. Svegliati.|n>Sul davanzale c’era un pacchetto di lana. Il suo involto.|fionn>Se avete intenzione di sussurrare più forte, tanto vale accendere il lume.',[
 ['p17Resa','Come ha fatto a tornare?','Interroga Sigurd o esamina il cofano.'],
 ['','Dove possiamo parlare?','Raggiungi gli altri al muro sul mare dalla porta a sinistra.']],function(){
 function ritrova(cassa){
  // The parcel lies on the sill until Sigurd explains how it came back.
  mark('p17Resa');give('fardello');
  say((cassa?'È il tuo cofano, Sigurd.':'Chi ha trovato il frammento?')+'|sigurd>Runa l’ha trovato nel mio cofano e mi ha detto di restituirtelo.|aila>L’ho messo io. Tu eri il primo posto dove avrebbero cercato.|E tu il secondo.|sigurd>Grazie.|yrsa>Ho una coperta. Venite.');
 }
 n('sigurd',953,771,function(){ritrova(false);});
 n('fionn',474,819,'fionn>Ho il pane. Non chiedete.');
 h('cofano','Cofano di Sigurd',1260,734,308,194,function(){ritrova(true);});
 if(!f('p17Resa')){
  h('davanzale','Frammento avvolto',1127,361,118,102,function(){ritrova(false);});
  building[building.length-1].stance72=[798,836];
 }
 h('porta','Muro sul mare',179,415,242,400,function(){
  if(!f('p17Resa'))return say('Prima voglio sapere chi l’ha trovato.');
  enter('patto');
 });
},['sasso']);
scene('patto',17,'muro',508,'n>Fionn aveva portato pane. Yrsa una coperta. Aila una lampada schermata.|sigurd>Aila, se lo trovava mio padre, chi avrebbe risposto?|aila>Tu. E non te l’ho chiesto.|sigurd>Già.|aila>Allora cominciamo da questo.',[
 ['regola','Quando vale la pena rischiare?','Parla con uno dei quattro. Il modo in cui cominci cambia la discussione.'],
 ['p17Dado','Che cosa merita una promessa?','Guarda il dado che Fionn tiene in mano. Parlagli.'],
 ['p17Spilla','Una storia da conservare','Avvicinati a Yrsa.'],
 ['p17Carbone','Una parola da correggere','Osserva il carbone di Aila.'],
 ['p17Moneta','La mano chiusa di Sigurd','Lascia che Sigurd apra il pugno.'],
 ['pegno','Scegli qualcosa che sia tuo','Usa il ciottolo della baia sulla coperta, in mezzo al muro.']],function(){
 function regole(primo){
  function accordo(focus){
   mark('regola','Dico che cosa mi aspetto. Se rischio, mai da solo. Racconto subito ciò che ho percepito. Le interpretazioni vengono dopo.');
   mark(focus);
   var cautela='aila>Prima dici cosa speri di trovare. Se il rischio è alto, o gli Echi si fanno più forti, si va insieme. Chi rischia può dire di no.|sigurd>Anche se sei tu a decidere dove mettere la cosa?|aila>Soprattutto.';
   var canto=(f('v7Public')?'yrsa>Hai dovuto correggermi davanti a tutti. Quando ha riso Sigurd?':f('v7Private')?'yrsa>Prima di correggermi lo hai chiesto a Sigurd. Quando ha riso?':'yrsa>Ti ricordi quando ha riso Sigurd, in mare?')+'|Dopo la nebbia. Ma adesso lo sento ridere dentro la nebbia.|yrsa>Allora al ritorno parla tu per primo. Io terrò la bocca chiusa.';
   var fuoco='fionn>Qui hai scritto «calore a sinistra». Dopo che abbiamo parlato tutti è diventato «incendio».|aila>Mettiamo le due cose su righe diverse. Per il fuoco ci serve una traccia.';
   var ordine=focus==='p17Fuoco'?[fuoco,cautela,canto]:focus==='p17Canto'?[canto,fuoco,cautela]:[cautela,canto,fuoco];
   say(ordine.join('|')+'|fionn>Va bene. Adesso giuriamo.|sigurd>Tu?|fionn>Perché lo dici come se fossero due parole che non vanno insieme?');
  }
  ask(primo==='fionn'?'Che cosa scriviamo?':'La prossima volta…',[
   ['Se riconosco qualcosa di mia madre, provo subito.',function(){accordo('p17Madre');}],
   ['Prima ditemi cosa avete visto voi.',function(){accordo('p17Canto');}],
   ['Ho sentito calore. Scriviamo incendio.',function(){accordo('p17Fuoco');}] ]);
 }
 n('fionn',136,769,function(){
  if(!f('regola'))return regole('fionn');
  if(f('p17Dado'))return say('fionn>Vero che posso riprenderlo, dopo?');
  mark('p17Dado');
  say((f('v10Respect')?'n>Fionn porse il dado a Einar per lasciarglielo controllare.':'n>Fionn coprì la faccia superiore col pollice.')+'|n>Fionn mise al centro della coperta un piccolo dado d’osso.|fionn>Questo sono io.|aila>Perché?|fionn>Perché dipendo dalla fortuna.|sigurd>Tu imbrogli.|fionn>Appunto.');
 });
 n('yrsa',1120,782,function(){
  if(!f('regola'))return regole('yrsa');
  if(!f('p17Dado'))return say('yrsa>Il giuramento l’ha proposto Fionn.');
  if(f('p17Spilla'))return say('yrsa>Sulla barca di Magnus eravate tre. Nella mia canzone siamo sempre stati cinque.');
  ask('Yrsa sfiora la spilla.',[
   ['«Quella che portavi alla festa?»',function(){mark('p17Spilla');say('yrsa>Sì.|n>Yrsa posò una piccola spilla.|yrsa>Questa era di mia madre.|n>Il tono fece smettere tutti di scherzare.');}],
   ['Aspetta in silenzio.',function(){mark('p17Spilla');mark('p17Silenzio');say('n>Yrsa posò una piccola spilla.|yrsa>Questa era di mia madre.|n>Si sentì il mare fra i sassi.');}] ]);
 });
 n('aila',318,832,function(){
  if(!f('regola'))return regole('aila');
  if(!f('p17Spilla'))return say('aila>Yrsa ha qualcosa in mano.');
  if(f('p17Carbone'))return say('Perché il carbone?|aila>Serve a scrivere. E si cancella.|yrsa>Molto Aila.');
  mark('p17Carbone');
  say((f('v9Gap')?'n>Aila tracciò due righe. Lasciò spazio fra le due.':'n>Aila cancellò «incendio» e lo riscrisse sul margine, con un punto interrogativo.')+'|Perché il carbone?|aila>Serve a scrivere. E si cancella.|yrsa>Molto Aila.');
 });
 n('sigurd',1352,821,function(){
  if(!f('regola'))return regole('sigurd');
  if(!f('p17Carbone'))return say('sigurd>Aila deve ancora finire di scrivere.');
  if(f('p17Moneta'))return say('sigurd>Il tuo turno.');
  ask('La moneta d’argento',[
   ['«Era nel tuo pugno accanto al letto di Halli.»',function(){mark('p17Moneta');say('sigurd>Mio padre me l’ha data quando avevo otto anni.|Per cosa?|sigurd>Avevo vinto una gara.|n>Sigurd sorrise senza allegria.|sigurd>Naturalmente.');}],
   ['Lascialo aprire la mano.',function(){mark('p17Moneta');say('sigurd>Un premio di mio padre. Avevo otto anni.|n>La moneta rotolò fino al dado.');}] ]);
 });
 h('coperta','Coperta',748,542,397,143,function(k){
  if(!f('regola'))return say('Prima dobbiamo metterci d’accordo sulle regole.');
  if(!f('p17Moneta'))return say('Ognuno ha qualcosa da offrire. Posso aspettare il mio turno.');
  if(!k)return say('Il dado di Fionn. La spilla di Yrsa. Il carbone di Aila. La moneta di Sigurd. Manca il mio pegno.');
  mark('pegno');drop(k);enter('cinque');
 },'sasso');
 h('involto','Involto',862,353,201,97,'Quello non è mio abbastanza.','fardello');
 h('pane','Pane',393,422,132,88,'Fionn ha portato il pane. Lifolf non vorrebbe sapere da dove.');
},['sasso','fardello']);
scene('cinque',17,'giuramento',700,'n>Einar posò la pietra piatta raccolta durante la prova nella nebbia.|sigurd>Quella cos’è?|La baia.|sigurd>È una pietra.|Lo so.|fionn>Manca il frammento.|Quello non è mio abbastanza.',[
 ['insieme','Ascolta il giuramento','Tocca i cinque pegni sulla coperta.']],function(){
 h('nomegruppo','Yrsa',446,288,216,238,answer('yrsa>I Cinque della Marea.|fionn>Sembra il nome di persone che vendono pesce.|Non ci serve un nome.|yrsa>Mio padre dice che le persone passano. Le storie restano.|Allora niente nome.|yrsa>Perché?|Perché se la storia è buona, qualcuno ce ne darà uno.'));
 h('pegni','I cinque pegni',758,829,530,215,function(){
  mark('insieme');
  say('fionn>Se uno vuole tornare…|Torniamo tutti.|aila>Se uno rischia, ha voce in capitolo.|yrsa>Prima i fatti. Poi le canzoni.|sigurd>Su questo giuriamo.|n>Le cinque mani si toccarono al centro della coperta.|n>Lifolf venne a riprendersi il pane. Sigurd aveva ancora mezza fetta in mano.|sigurd>Sono il figlio dello jarl.|lifolf>Sei uno che mangia il pane di domani.|yrsa>Ecco il nostro giuramento. Nessuno di noi è abbastanza importante da rubare il pane di domani.','fratelli17');
 });
});
scene('fratelli17',17,'muro',505,'n>Rimasero soli.|sigurd>Chi terrà il frammento?|Io. Non ti ho chiesto di uccidere quell’uomo per me.|n>Sigurd si alzò.',[
 ['p17Scuse','Che cosa gli devo davvero?','Raggiungi Sigurd. Una promessa da sola non gli basta.'],
 ['p17Custode','A chi spetta decidere?','Porgi a Sigurd il frammento avvolto.'],
 ['','Una promessa fra due','Scendi verso la spiaggia a sinistra.']],function(){
 n('sigurd',f('p17Passi')?1240:1013,768,function(k){
  if(!f('p17Scuse')){
   ask('Sta per andarsene.',[
    ['«Facciamo un altro giuramento.»',answer('sigurd>Perché? Ti costa tanto dirmi una cosa senza chiamare testimoni?')],
    ['«Aspetta. Mi dispiace.»',function(){scuse17(false);}],
    ['Lascialo fare due passi. Poi chiamalo.',function(){scuse17(true);}] ]);
   return;
  }
  if(!k)return say('Posso offrirgli l’involto. Deve sapere che mi fido.');
  mark('p17Custode');
  say('n>Sigurd spinse l’involto verso Einar, tenendo ferma la mano sulla coperta.|sigurd>Quando rischio di lasciarci la pelle, chiedilo anche a me.|Il frammento resta con me. Ma se succede qualcosa, decidiamo insieme.|sigurd>Questo era quello che volevo.');
 },'fardello');
 h('spiaggia','Spiaggia a nord',179,502,298,402,function(){
  if(!f('p17Custode'))return say('Voglio scendere con lui.');
  mark('p17Promessa');
  say('Se sto diventando un idiota, me lo dici.|sigurd>Lo faccio già.|Intendo davvero.|n>Il sorriso di Sigurd si attenuò. Si promisero di dirselo. Tutti e due.|Fratello.|sigurd>Mai.|n>Ma non lo negò davvero.','fuori');
 });
});
function scuse17(passi){
 if(passi)mark('p17Passi');
 mark('p17Scuse');
 say((passi?'Sigurd. Mi dispiace.|':'')+(f('scuse6')?'n>Si toccò il sopracciglio. Al lavatoio le parti erano state invertite.|':'')+'sigurd>Mi aspettavo un «ma».|Ce l’avevo. Me lo sono ingoiato.|sigurd>Ti ha fatto male?|Da morire.');
}
