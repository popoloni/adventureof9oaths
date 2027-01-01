scene('stivali',1,'nave',704,'n>Tre mesi dopo la scomparsa di Astrid. Einar aveva ancora il frammento sotto la tunica.|n>C’erano tre modi di vomitare su una nave. Il terzo prevedeva gli stivali del figlio dello jarl.|sigurd>Impressionante.|Vai via.|sigurd>Non posso. Sono i miei stivali.',[
 ['panno','Trova qualcosa per gli stivali','Sul baule, in fondo a destra, c’è uno straccio.'],
 ['scuse','Offri lo straccio a Sigurd','Apri la borsa, seleziona lo straccio e tocca Sigurd, il ragazzo biondo.'],
 ['costa','Cerca la Casa delle Maree','Guarda le case sulla costa, sopra il ponte.']],function(){
 n('sigurd',906,754,function(k){
   if(f('scuse'))return say('sigurd>Non ricompare se la fissi.|Non sto fissando.|Tu non guardi mai indietro?|sigurd>Di solito c’è più roba davanti.');
   if(!k&&has('straccio'))return note(hint());
   if(!k)return say('Uno straccio. Ce ne sarà uno sul baule.');
   ask('Sigurd guarda gli stivali.',[
    ['Mi dispiace.',function(){drop('straccio');earn('scuse','n>La nave si inclinò. Il mondo con lei. Einar si sporse di nuovo.|sigurd>Oh, no. Stavolta scegli qualcun altro.')();}],
    ['Puoi lavarli.',function(){drop('straccio');mark('battuta');mark('scuse');say('sigurd>È rassicurante sapere che la tua educazione comprende anche i consigli pratici.|n>Alla fine Sigurd si lavò gli stivali da solo.');}] ]);
 },'straccio');
 n('yrsa',483,736,'Non ridere.|yrsa>Non sto ridendo di te.|Di cosa, allora?|yrsa>Sei riuscito a colpire Sigurd senza nemmeno alzarti.|Yrsa.|yrsa>Vedo che il mal di mare non ti ha mangiato la memoria.');
 n('fionn',230,764,'fionn>Io sono Fionn.|Non te l’ho chiesto.|fionn>Lo so. Mi sembrava che avessi bisogno di una buona notizia.|E tu saresti una buona notizia?|fionn>Rispetto a quello che hai appena fatto agli stivali di Sigurd, sicuramente.');
 n('aila',1136,765,'n>Aila alzò gli occhi dalla tavoletta. Aveva sorpreso Einar a guardare Sigurd alle cime.|aila>Che c’è?|Niente.|aila>Hai la faccia da niente che ti irrita.|Ci conosciamo da un’ora.|aila>È una faccia semplice.');
 pickup('panno','straccio',103,'baule','Straccio',1351,549,221,158,function(){
  mark('panno');give('straccio');say('Sa di pesce. Sarà comunque un miglioramento.');});
 h('costa','Costa',1097,281,510,222,function(){
   if(!f('scuse'))return say('La costa può aspettare. Gli stivali di Sigurd no.');
   say('n>Tre ore dopo apparve la Casa delle Maree. Pietra e legno sopra la baia, nessuna torre.|Pensavo fosse più grande.|yrsa>Aspetta di dover pulire il cortile.|n>La mattina dopo, sulla soglia della cucina, Runa guardò proprio dove Einar nascondeva il frammento.|runa>Einar. Domani, dopo il remo, vieni da me.|Perché?|runa>Perché voglio sapere qualcosa di tua madre.','vela');
 });
},['fardello']);
scene('vela',2,'porto',786,'torsten>In piedi!|n>Tre uscite a remi. Tre volte intorno allo stesso scoglio.|Perché?|torsten>Perché hai ancora fiato per chiedermelo. Adesso trovate il danno alla vela.',[
 ['schiocco','Esamina la vela','Tocca la vela. Aspetta che il vento tenda il tessuto.'],
 ['cucitura','Indica il danno a Torsten','Parla con Torsten. Cerca il punto in cui hai sentito lo schiocco.'],
 ['sfida','Affronta il figlio dello jarl','Tocca Sigurd per iniziare l’addestramento.']],function(){
 n('torsten',1052,732,function(){
  if(!f('schiocco'))return say('torsten>Meno occhi su di me, più attenzione alla vela.');
  if(f('tesa6'))return say('torsten>Prima ammaina la vela. Non lasciarla così con questo vento.');
  if(f('cucitura'))return say('torsten>Armi. In coppia. Sigurd, con lui.');
  ask('Dov’è il danno?',[
    ['Sulla cucitura più scura.',answer('torsten>Vecchia riparazione.')],
    ['Vicino al rinforzo.',earn('cucitura','torsten>Un filo aperto. Come l’hai visto?|La cucitura si apre quando la tela è tesa.|torsten>Bene. Adesso armi.')],
    ['Nella zona chiara.',answer('n>Torsten scosse la testa. Aila passò le dita vicino al bordo.|aila>Questa corda è consumata.|torsten>Meglio.')]]);});
 n('sigurd',1314,779,function(){
  if(!f('cucitura'))return say('sigurd>Vedi il pezzo più chiaro? Io direi quello.');
  say('n>Nel cortile, tre colpi ed Einar era a terra.|Di nuovo.|n>Al secondo assalto la spada di legno di Sigurd scivolò. Il sangue colava sopra l’occhio di Einar.|aila>Premi.|Perché tutti qui mi dicono cosa fare?|aila>Perché continui a sanguinare su cose che altri devono pulire.|sigurd>Non volevo. Ho sbagliato il colpo.|Così almeno quando diventerai un vecchio grasso potrò dire che questa me l’ha fatta il grande Sigurd Haldorsson.|n>Risero entrambi. Torsten no.|torsten>Bene. Adesso entrambi dieci giri del cortile.','candela');});
 h('vela','Vela',337,335,272,312,earn('schiocco','Una cucitura scura. Una macchia chiara. Poi si alza il vento…|Uno schiocco. Breve. Proprio dove il rinforzo tira il tessuto.'));
 h('cima','Cima della vela',155,364,91,277,'Con l’umidità le cime diventano rigide. Torsten vuole che le controlliamo filo per filo.');
 h('scala','Gradini',746,491,177,294,'Da lassù si deve vedere chiunque entri nella baia.');
});
scene('candela',3,'archivio',924,'n>La mattina dopo Runa chiuse la porta. Sul foglio, a carbone, il profilo di un disco spezzato.|runa>Adesso parliamo di tua madre.|Non l’ho mai visto.|runa>Non ho detto che l’hai visto.',[
 ['tempo','Misura il tempo che passa','Osserva la candela segnata, a destra.'],
 ['disegno','Studia il foglio di Runa','Guarda al centro del tavolo.'],
 ['runa','Scegli cosa dire a Runa','Parla con Runa dopo aver osservato il disegno e la candela.']],function(){
 n('runa',443,777,function(){
   if(!f('tempo')||!f('disegno'))return say('runa>Tua madre aveva una pessima abitudine. Credeva che rispondere a una domanda con un’altra domanda la rendesse più intelligente.|Funzionava?|runa>Spesso.|Allora non era una pessima abitudine.');
   ask('«Puoi andare.» Runa piega il disegno.',[
    ['E questo?',function(){mark('cauto');say('runa>Non sono affari tuoi.|Se riguarda mia madre lo è.|runa>Una cosa non diventa tua soltanto perché ti ferisce.|Allora ho diritto di sapere.|runa>Ricordati questa frase. Un giorno potresti scoprire che è molto più pericolosa di quanto sembri.','chiave');}],
    ['Tutto qui?',answer('runa>Per oggi.|n>Il disegno sparì nella piega del foglio. Einar ne ricordava ogni linea.','chiave')] ]);});
 h('tacche','Candela segnata',1302,398,156,158,earn('tempo','runa>Ha parlato di Haldor?|No.|n>Questa era una menzogna. Dalle tacche sulla candela Einar sapeva di mentire a Runa da undici minuti.|runa>Di un uomo chiamato Lucius?|No.|n>Quella era vera.',null,'Runa ha chiesto se Astrid mi avesse parlato di Haldor. E di un uomo chiamato Lucius.'));
 pickup('disegno','schizzo',118,'foglio','Disegno',746,442,383,171,earn('disegno','Un disco spezzato. Non è identico al mio. È abbastanza simile.|Posso ridisegnarlo a memoria.','schizzo','Il disegno di Runa somiglia al frammento di Astrid. Non è identico.'));
 h('ripiani','Caselle',746,209,452,199,'Se qui si conserva anche solo metà di quello che Runa sa, manca spazio.');
});
scene('chiave',3,'cortile',609,'n>A cena Einar aveva intravisto lo stesso profilo sulla tavoletta di Aila. Dopo cena, i cinque si ritrovarono in cortile.|aila>Quello che hai tu è romano.|Io non ho niente.|aila>Se continui così, il giorno in cui dovrai davvero mentire sarai spacciato.',[
 ['fiducia','Mostra il disegno ad Aila','Usa il disegno di Runa sulla ragazza con la tavoletta.'],
 ['furto','Scopri cosa nasconde Fionn','Parla con Fionn.'],
 ['apri','Entra nella stanza sotto le scale','Usa la chiave sulla porta a destra del cortile.']],function(){
 n('aila',383,754,function(k){
   if(f('fiducia'))return say('aila>Ho detto che potrebbe essere manebimus.');
   if(!k)return say('Ho visto un disegno come il tuo. Posso mostrartelo.');
   drop(k);give('cera');mark('fiducia','Aila legge «MANEB». Forse manebimus, «resteremo». Sua madre conosceva Astrid.');say('n>Einar confrontò i disegni. Poi tirò fuori il frammento avvolto nella lana.|Se qualcuno lo tocca senza chiedere, gli rompo un dito.|yrsa>Adesso sì che voglio toccarlo.|aila>Sembra parte di un sigillo. O di una placca. Queste lettere sono latine. Gli altri segni no.|aila>…maneb… Potrebbe essere una parte di manebimus.|E sarebbe?|aila>Resteremo.|Mia madre me l’ha dato.|aila>Astrid?|Come sai il suo nome?|aila>Mia madre la conosceva. Mi disse che se avessi incontrato il figlio di Astrid non dovevo chiedergli nulla di sua madre.');},'schizzo');
 n('fionn',899,754,function(){
   if(!f('fiducia'))return say('fionn>Mi sento improvvisamente escluso da qualcosa di molto più interessante della mia vita.');
   if(f('furto'))return say('fionn>La porta. Non quella grande. Quella proibita.');
   mark('furto');give('chiave');say('fionn>Perché Runa possiede già un disegno dello stesso oggetto?|Come fai a saperlo?|fionn>Ho osservato dall’esterno con entusiasmo. C’era anche una mappa della Casa.|n>Quella notte Fionn scrisse poche righe, guardò il letto di Sigurd e bruciò il foglio in una ciotola.|n>La mattina seguente Einar sentì dei passi nel corridoio più antico. Nessuno. Posò la mano accanto a una porta sbarrata.|n>Freddo. Una torcia. Qualcuno correva. Paura.|Stanotte entriamo.|aila>Ci serve Fionn.|n>Prima di cena Fionn rubò la chiave.|fionn>Non l’ho rubata. L’ho convinta a cambiare custode.');});
 h('scala','Scala',1129,411,262,149,'Le assi scricchiolano. Qualcuno ci sentirebbe prima di vederci.');
 h('porta','Porta sotto le scale',1264,578,216,173,function(k){
   if(!k)return say('Chiusa. Una serratura nuova su una porta molto vecchia.');
   drop(k);say('sigurd>Se dentro troviamo qualcosa, non lo tocchi subito. Stamattina sei diventato bianco come una vela.|Non so come funziona.|sigurd>Appunto.|n>Fionn infilò la chiave. La serratura scattò.','arco');},'chiave');
 h('sala','Sala grande',745,483,206,270,'Dopo cena, del focolare resta solo la brace.');
});
scene('arco',4,'stanza',539,'n>Nessun tesoro. Nessun cadavere. Nessun vecchio romano seduto ad aspettarli.|yrsa>È deludente.|fionn>Se vuoi posso inventarti un teschio.',[
 ['luce','Scherma la lampada','Tocca la lucerna sul tavolo a destra.'],
 ['paura','Esplora l’arco murato','Tocca le pietre dell’arco.'],
 ['cuoio','Cerca tracce di una chiusura','Cerca il chiodo scuro a destra dell’arco. Esamina anche le pietre vicine.'],
 ['copia','Copia il segno sulla pietra','Usa la tavoletta sul segno in alto, a destra dell’arco.'],
 ['confronto','Confronta i due segni','Usa il frammento avvolto sul segno inciso.']],function(){
 n('aila',302,782,function(){say(f('paura')?'aila>Prima troviamo quello che può dirci la stanza senza gli Echi.':'aila>La luce passa sotto la porta. Schermala.');});
 n('yrsa',1367,783,'yrsa>Tre linee. Un cerchio spezzato. E quella cosa che sembra una spina?');
 h('lampada','Lucerna',1141,464,187,172,earn('luce','n>Aila aveva schermato la lampada con un pezzo di cuoio. Yrsa coprì lo spiraglio con la coperta.|aila>Guardate. Le pietre in basso sono più grandi. La Casa è stata costruita sopra qualcosa.|sigurd>Quello non porta da nessuna parte.|aila>Adesso.'));
 h('muro','Arco murato',681,409,328,394,function(){
  if(!f('luce'))return say('Troppa luce sotto la porta. Ci vedranno.');
  if(f('paura'))return say('Non ho bisogno di toccarlo un’altra volta.');
  mark('paura');say('n>Passi. Freddo. Il rumore di un respiro veloce. Uscire. Uscire prima che la luce finisca.|n>Einar urtò Aila. Sigurd gli prese entrambi i polsi.|sigurd>Guardami.|aila>Dove sei?|Casa delle Maree.|aila>Con chi?|Voi.|fionn>Deludente, ma corretto.|Quella paura non era mia. O almeno non è cominciata mia.|aila>Quindi l’Eco può lasciarti una sensazione dopo che è finito.|Non chiamarlo così. Sembra già che sappiamo cos’è.|n>Ma il nome rimase. Eco.');});
 h('chiodo','Chiodo annerito',910,497,136,137,earn('cuoio','n>Aila raccolse un chiodo nero con la manica. Fionn indicò un brandello di cuoio incastrato fra due pietre.|n>Fionn si appoggiò al muro. Una pietra si mosse. Sul fondo della cavità, una lettera.|aila>Una M.|Romana?|aila>È una lettera. Può essere un’iniziale. Può essere stata incisa ieri.|n>Einar pensò a MANEB. Si impose di non decidere.'));
 h('segno','Incisione',949,275,208,186,function(k){
   if(!f('paura')||!f('cuoio'))return say('Prima l’arco e il chiodo. Devo capire come sono disposte le pietre.');
   if(!f('copia')){
    if(!k)return say('Aila può copiarlo sulla tavoletta di cera.');
    mark('copia');drop(k);give('calco');return say('n>Yrsa trovò il segno. Aila lo copiò. Tre linee, un cerchio interrotto e qualcosa di simile a una spina.|Potrebbero essere copie. Fatte male.|aila>Oppure il tuo frammento è la copia fatta male.|sigurd>O entrambi copiano qualcos’altro.');}
   if(!k)return say('C’è un segno simile sul mio frammento.');
   mark('confronto','Due segni simili, una M nella cavità. Tra stanza e corridoio mancano tre passi, forse quattro.');
   say('n>I segni si somigliavano, ma non erano identici.|yrsa>Quindi tua madre è stata qui.|aila>Significa soltanto che lo stesso simbolo è qui.|yrsa>E sull’oggetto di Astrid.|aila>Quindi abbiamo due fatti.|n>Misurarono la stanza, poi il corridoio. Sigurd ricontò i passi.|Manca spazio. Tre passi. Forse quattro.|n>La porta si aprì. Runa vide la chiave e il simbolo. Prese il polso di Einar.|runa>Il cuore è ancora veloce. Astrid aveva la stessa faccia dopo certe… esperienze.|Lei aveva Echi.|runa>Non ho detto questo. Domattina parleremo separatamente.','domanda');
 },f('copia')?'fardello':'cera');
});
scene('domanda',5,'archivio',953,'n>Einar entrò per ultimo.|runa>Dimmi che cosa hai visto quando hai toccato il muro.|Passi. Paura.|runa>Di chi?|Non lo so.|n>Runa posò sul tavolo il chiodo, il cuoio e il segno copiato da Aila.|runa>Bene. Preferisco un ragazzo che sa dire «non lo so» a uno che riempie i buchi con quello che desidera.|Conoscevi gli Echi. E li conosceva anche mia madre, prima di portarmi al tumulo.|runa>Einar. Tua madre era mia amica.|Era?|runa>È una forma grammaticale, non una notizia.|n>Runa aprì un piccolo cofano e dispose tre oggetti in fila.',[
 ['esame','Esamina i tre oggetti','Tocca il centro del tavolo e osserva cosa hanno in comune i tre oggetti.'],
 ['risposta','Rispondi a Runa','Parla con Runa. Quanto puoi dedurre dai tuoi ricordi?']],function(){
 n('runa',415,766,function(){
   if(!f('esame'))return say('runa>Guarda i tre oggetti. Poi parliamo.');
   ask('Quale apparteneva a tua madre?',[
    ['La fibbia spezzata.',answer('runa>Sicuro?|No. Potrebbe essere di chiunque.')],
    ['Nessuno. Non li ho mai visti.',answer('runa>Quindi non puoi sapere che non fossero suoi.|È un trucco.|runa>Sì.')],
    ['Non ne riconosco nessuno. Non posso sapere.',function(){mark('risposta','Runa era amica di Astrid. Mia madre chiamava gli Echi «tracce», «resti», «rumore».');say('runa>Astrid confondeva spesso una convinzione forte con una prova.|Non è vero.|runa>Lo vedi?|runa>Nessuno di questi era suo, per quanto ne so. Volevo vedere se avresti trasformato il tuo ricordo in certezza.|runa>Tua madre aveva capacità che non capiva completamente.|Gli Echi.|runa>Lei non li chiamava così. Tracce. Resti. Rumore. Dipendeva dall’anno e da quanto era arrabbiata.|Le succedevano?|runa>Non come a te.|runa>Tua madre era una persona prima di essere tua madre. E io non so se sia viva.|n>Per punizione, Runa mandò Einar a studiare i muri della Casa con Otryg, il muratore.','prova');}]]);});
 h('cofano','Oggetti del cofano',778,439,434,177,earn('esame','Una fibbia spezzata, una moneta forata e un pezzo di ceramica chiara. Non ricordo di averne mai visto uno.'));
 h('candela','Candela',1310,422,146,197,'Dov’è mia madre?|runa>Non lo so.|Non ti credo.|runa>Questo non rende la mia risposta falsa.|Haldor lo sa?|n>Runa esitò.');
});

