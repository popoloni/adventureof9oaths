// 14 • Alle stalle. La confidenza non diventa una voce del taccuino.
scene('lutto',14,'stalle',351,
 'n>Al pontile Aila aveva scoperto la mano di Sigurd. Un taglio piccolo. Il resto del sangue era di un altro.|haldor>Hai protetto gli altri. Hai fatto ciò che dovevi.|n>Sigurd aveva sorriso. Un sorriso educato. Sbagliato.|n>Einar lo cercò al muro sul mare, alla rimessa, al pontile. Lo sentì vomitare dietro le stalle.',[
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
 if(f('grazie')){
   n('leif',1217,733,function(){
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
   say('n>Sigurd era già qualche passo avanti quando Leif trattenne Einar.|leif>Non fare di questo un debito.|leif>Sigurd ti ha salvato. Non significa che tu gli debba sempre ragione.|n>Quello che Sigurd gli aveva detto dietro le stalle apparteneva a Sigurd.|n>Al mattino i cinque si ritrovarono in cucina. Aila posò sul tavolo la lana col filo azzurro.|aila>Questa va a Runa.','pace');
 });
},['sasso','filo']);
// 15 • In sala si incrociano i resoconti separati e la riunione del consiglio.
scene('pace',15,'sala',739,
 'yrsa>Non racconto ieri. Se lo faccio oggi, verrà fuori quello che tutti vogliono.|sigurd>Cioè?|yrsa>Il figlio dello jarl salva il ragazzo. Ed è vero. Ma non è tutto.|n>Quando Runa entrò, Einar prese la stoffa.',[
 ['i_confronto','Mostra il filo azzurro a Runa','Nella borsa scegli il filo trovato fuori dal tumulo e tocca Runa.'],
 ['mandato','Ricostruisci l’incarico di Arvid','Parla con Runa. Quanto è lunga la catena fra Arvid e la Casa?'],
 ['costo','Ascolta il consiglio','Tocca Leif. Si sta discutendo di chi è rimasto a casa ad aspettare Arvid.'],
 ['pace','Affronta Haldor','Parla allo jarl. Distingui quello che sai da quello che temi.'],
 ['','Raggiungi Sigurd','Tocca Sigurd accanto alla porta. Vuole sapere se suo padre ha mandato gli uomini.']],function(){
 n('runa',388,739,function(k){
   if(!f('i_confronto')){
     if(!k)return say('Ho ancora il filo azzurro nella sacca. Runa ha visto il mantello di mia madre.');
     mark('i_confronto','Astrid aveva un mantello con quel bordo. Runa mi ha restituito la lana.');
     return say('runa>Dove esattamente?|aila>In una nicchia norrena. Fuori dal tumulo.|runa>Astrid aveva un mantello con questo bordo.|Quindi è suo.|runa>Ho detto che possedeva un mantello simile.|n>Runa restituì il tessuto. Mezz’ora dopo Haldor parlò alla Casa.|haldor>La disobbedienza non diventa buona soltanto perché qualcuno sopravvive.|haldor>E il coraggio non diventa meno coraggio perché nasce da un errore.|n>Sigurd tornò a sorridere come al pontile. Il morto aveva un nome. Arvid.');
   }
   if(!f('mandato')){
     mark('mandato','Arvid lavorava a volte per un capitano, pagato da un mercante con contratti con la Casa.');
     return say('n>Runa li interrogò uno alla volta. Einar per ultimo.|runa>Il frammento.|Perso. Nella tempesta.|runa>Tua madre era più brava.|n>Questa volta Einar raccontò anche il prezzo dell’Eco. Il fumo. Il vento scambiato per fuoco.|runa>Non stare più da solo nei luoghi che possono provocarlo.|n>Fra le cose di Arvid c’era una pergamena fradicia. Aila lesse quel che restava.|aila>«Croce… parte bassa… prima della marea.» E un nome a metà.|Sul tumulo hanno detto «sotto la croce». Chi gli ha dato l’ordine?|runa>Guarda questi nomi. Arvid lavorava a volte per un capitano. Il capitano riceveva denaro da un mercante.|E il mercante aveva contratti con la Casa.');
   }
   if(!f('pace'))return say('runa>Vedi i tre nomi cancellati? Sapevano che Astrid aveva lasciato più di un deposito.|Dove sono?|runa>Uno morto. Uno in Norvegia. Uno scomparso.|Come Astrid.|runa>Sì.');
   say('Perché Arvid sapeva di me? E chi gliel’ha detto?|runa>Non lo so.');
 },'filo');
 if(!f('mandato')){
   if(f('i_confronto'))n('lifolf',152,757,function(){
     say('n>Quando Sigurd si bloccò col coltello in mano, Lifolf gli diede una cesta di cipolle da portare via.|E se non passa?|lifolf>Allora domani gli faccio portare altra roba.|Questa non è una soluzione.|lifolf>No. È tempo.');
   });
   h('pane','Pane caldo',584,474,220,150,'n>La sera prima, in cucina, Lifolf aveva lasciato che Sigurd mangiasse senza chiedergli niente.');
 }
 if(f('mandato')&&!f('pace')){
   h('verbali','Tavolo delle testimonianze',624,476,198,143,'n>Yrsa ricordava il coltello alto. Fionn basso. Aila vide un riflesso. Sigurd un movimento.|Io ricordo il viso dell’uomo. Quasi niente della mano.|runa>Questo non significa che non possiamo sapere nulla. Significa che sapere richiede lavoro.');
   n('leif',f('costo')?991:963,731,function(){
     if(f('costo'))return say('leif>Continui a creare cerchi di persone che devono sapere cose diverse.|haldor>È come si governa.|leif>È come governi tu.');
     mark('costo','Haldor ha ordinato doppia compensazione tramite Eirik. Arvid lascia due bambini.');
     say('n>Einar portò acqua e tavolette al consiglio. Uscì. La porta rimase aperta.|haldor>La famiglia?|runa>Una sorella nelle isole settentrionali. Due bambini. Nessuna moglie riconosciuta.|leif>Riceveranno compensazione?|svan>Se paghi, ammetti un rapporto.|haldor>Si paga attraverso chi lo ha ingaggiato.|leif>Quindi la famiglia riceve denaro senza sapere perché il padre è morto.|haldor>Doppia compensazione.|runa>La compensazione passa attraverso Eirik.');
   });
   n('haldor',1219,769,function(){
     if(!f('costo'))return say('Leif ha chiesto della famiglia di Arvid. Voglio sentire cosa decidono.');
     ask('Che cosa voleva Haldor?',[
       ['Che Arvid mi uccidesse.',answer('La pergamena non dice questo. Non c’è neppure il sigillo di Haldor.')],
       ['Recuperare ciò che Astrid aveva nascosto.',earn('pace','haldor>Ho ordinato a un intermediario di controllare alcuni luoghi.|Volevi poter dire che non erano tuoi.|haldor>Volevo evitare che una disputa privata diventasse un atto del jarl.|runa>Arvid sapeva dell’oggetto. Sapeva del ragazzo. Non doveva.|haldor>Troverò chi ha parlato.|n>Più tardi, da solo con Einar sul molo, Haldor ammise la sua parte di colpa.|Sai se mia madre è viva?|haldor>No. Ma non ho prove che sia morta.|Eri suo nemico?|haldor>A volte.|n>Al ritorno Sigurd lo aspettava alla porta.',null,'Haldor usava la rete per recuperare i depositi di Astrid. Chi ha fatto il mio nome?')]
     ]);
   });
 }
 if(f('pace')){
   n('aila',806,758,'aila>I bambini hanno diritto di sapere chi era loro padre.|runa>Sì. Ma dire tutto alla famiglia potrebbe attirare vendette.|aila>Dite alla sorella almeno che Arvid non è morto come un ladro.|runa>Ne parlerò con Haldor.');
   n('sigurd',160,758,function(){
     say('sigurd>Mio padre li ha mandati.|Non direttamente.|n>Sigurd entrò dal padre da solo. Raccontò a Einar il colloquio soltanto giorni dopo.|sigurd>L’ho ucciso. Un tuo uomo. Lo pagavi?|haldor>Attraverso altri.|haldor>Ho scelto una rete che potessi negare. Ho perso il controllo su chi sapesse cosa. È stato un errore.|sigurd>Un uomo è morto. Einar poteva morire. E tu dici errore.|haldor>Che parola vuoi?|sigurd>Che ti dispiace.|haldor>Mi dispiace.|sigurd>Non basta.|haldor>No.|sigurd>Non voglio il tuo posto.|haldor>Lo so anche questo.','corsa');
   });
 }
});
scene('corsa',16,'passerella',538,'n>Alla gara d’autunno Einar vide Sigurd attraversare la passerella proibita.|n>Sigurd alzò la bandiera rossa. Suo padre sorrise appena. Fu allora che Halli, undici anni, tentò la stessa strada.|n>Un’asse si mosse. Halli cadde fra reti e botti vuote. Torsten arrivò per primo.|torsten>Chi è passato per primo?|halli>Io.',[
 ['orme','Controlla le assi','Tocca le impronte a sinistra della tavola rotta.'],
 ['rinuncia','Decidi quanto dire','Tocca l’asse rotta al centro della passerella. Pensa a chi si è preso la colpa.'],
 ['testimone','Rispondi a Torsten','Parla con Torsten. Puoi provare che qualcuno ha preceduto Halli.'],
 ['ripara','Parla a quattr’occhi con Sigurd','Tocca Sigurd per chiedergli perché ha lasciato che Halli si prendesse la colpa.']],function(){
 n('torsten',294,766,function(){
   if(!f('rinuncia'))return say('torsten>Chi è passato per primo?');
   if(f('testimone'))return say('haldor>Un divieto che può essere ignorato non è una barriera.');
   ask('Che cosa dici a Torsten?',[
    ['La passerella era già stata attraversata.',function(){mark('testimone','Ho visto Sigurd passare per primo. Ho scelto di tacere il suo nome.');say('torsten>Da chi?|Non ho visto.|n>Era una menzogna. Una menzogna scelta.|Ma le assi erano bagnate sul lato interno prima che Halli salisse. Qualcuno era passato.|haldor>La gara finisce.|torsten>Halli…|haldor>Viene curato. E la passerella viene chiusa fisicamente.');}],
    ['Chiedilo a Halli.',answer('n>Halli aveva già risposto. Con Haldor a pochi passi, non guardava nemmeno Sigurd. La parola toccava a Einar.')]]);});
 n('sigurd',1343,726,function(){
   if(!f('testimone'))return say('n>Sigurd lo guardò. Non supplicava. Peggio. Aspettava.');
   say('n>Dietro la rimessa, la bandiera rossa era piegata accanto a Sigurd.|sigurd>Non volevo che Halli prendesse la colpa.|Ma l’hai lasciato.|sigurd>Sì.|Perché?|sigurd>Perché mio padre era lì.|n>Più tardi, in infermeria, Halli spiegò a Einar che suo padre doveva una nave a Haldor.|halli>Se il figlio dello jarl fa una cosa stupida e io dico che l’ha fatta, mio padre diventa l’uomo il cui figlio accusa Sigurd davanti a tutti.|n>Sigurd andò a chiedergli scusa. Quella sera, a cena, si sedette accanto a lui.|n>Tre giorni dopo, Einar e Sigurd ripararono il parapetto e sostituirono due assi. Halli passava i chiodi con la mano buona.','patto');});
 n('halli',1078,785,function(){
   if(f('testimone'))return say('n>Halli aveva il polso immobilizzato fra due stecche. Einar sarebbe andato a trovarlo dopo aver parlato con Sigurd.');
   say('torsten>Perché?|halli>Pensavo di poterlo fare.|torsten>Avevo detto…|halli>Lo so.');});
 h('orme','Impronte',564,433,267,125,earn('orme','Le assi erano già bagnate sul lato interno quando è salito Halli. Qualcuno era passato prima.'));
 h('vuoto','Asse rotta',820,459,181,160,function(){
   if(!f('orme'))return say('Prima guardo le assi accanto a questa.');
   if(f('rinuncia'))return say('So già abbastanza per parlare con Torsten.');
   ask('Halli ha mentito. E adesso?',[
    ['Taci per proteggere Sigurd.',answer('Se taccio, la colpa resta a Halli. C’è qualcosa che posso dire senza fare il nome di Sigurd.')],
    ['Parla delle assi bagnate.',earn('rinuncia','Posso dire che qualcuno è passato prima di Halli. Torsten vorrà sapere chi.')]]);});
 h('bandiera','Bandiera rossa',1278,229,262,273,'Ho visto Sigurd accorgersi del sorriso di suo padre. Per lui è bastato quello.');
});
scene('patto',17,'muro',748,'n>Tre notti dopo la gara, Sigurd svegliò Einar e gli restituì il frammento.|sigurd>Runa l’ha trovato nel mio cofano e mi ha detto di restituirtelo.|Nella tua cassa?|sigurd>Aila lo aveva messo lì dopo l’isola. Tu eri il primo posto dove avrebbero cercato.|E tu il secondo.|sigurd>Grazie.|n>Cinque minuti dopo erano sul muro, tutti e cinque. Fionn aveva portato pane. Yrsa una coperta. Aila una lampada schermata.',[
 ['regola','Concorda le regole con Aila','Parla con Aila prima di posare il tuo pegno.'],
 ['pegno','Scegli qualcosa che sia tuo','Usa il ciottolo della baia sulla coperta, in mezzo al muro.']],function(){
 n('aila',465,757,function(){
  if(f('regola'))return say('Perché il carbone?|aila>Serve a scrivere. E si cancella.|yrsa>Molto Aila.');
  ask('Prima del prossimo Eco…',[
   ['Dirò che cosa mi aspetto di sentire.',earn('regola','aila>E se il rischio è alto o gli Echi diventano più forti, non procedi da solo.|aila>Seconda. Se hai un Eco, racconti subito cosa hai percepito prima che noi discutiamo.|yrsa>Così non lo trasformiamo.|aila>Terza. Separiamo percezione e interpretazione. Un Eco è una pista, non una prova.|Va bene.|sigurd>Hai detto va bene senza combattere.|Sto peggiorando.|sigurd>Migliorando.',null,'Dico che cosa mi aspetto. Se rischio, mai da solo. Racconto subito ciò che ho percepito. Le interpretazioni vengono dopo.')],
   ['Deciderò dopo che cosa raccontarvi.',answer('aila>Prima che tu tocchi l’oggetto dobbiamo sapere che cosa ti aspetti. Altrimenti come capiremo se hai visto ciò che volevi vedere?')]]);});
 n('fionn',222,784,'n>Fionn mise al centro della coperta un piccolo dado d’osso.|fionn>Questo sono io.|aila>Perché?|fionn>Perché dipendo dalla fortuna.|sigurd>Tu imbrogli.|fionn>Appunto.');
 n('yrsa',1075,758,'n>Yrsa posò una piccola spilla.|yrsa>Questa era di mia madre.|n>Il tono fece smettere tutti di scherzare.');
 n('sigurd',1308,799,'n>Sigurd mise una moneta d’argento.|sigurd>Mio padre me l’ha data quando avevo otto anni.|Per cosa?|sigurd>Avevo vinto una gara.|n>Sigurd sorrise senza allegria.|sigurd>Naturalmente.');
 h('coperta','Coperta',758,529,413,149,function(k){
   if(!f('regola'))return say('Prima dobbiamo metterci d’accordo sulle regole.');
   if(!k)return say('Il dado di Fionn. La spilla di Yrsa. Il carbone di Aila. La moneta di Sigurd. Manca il mio pegno.');
   mark('pegno');drop(k);enter('cinque');},'sasso');
 h('pane','Pane',353,450,141,108,'Fionn ha portato il pane. Lifolf non vorrebbe sapere da dove.');
},['sasso','fardello']);
scene('cinque',17,'giuramento',700,'n>Einar posò la pietra piatta raccolta durante la prova nella nebbia.|sigurd>Quella cos’è?|La baia.|sigurd>È una pietra.|Lo so.|fionn>Manca il frammento.|Quello non è mio abbastanza.',[
 ['insieme','Ascolta il giuramento','Tocca i cinque pegni sulla coperta.']],function(){
 h('nomegruppo','Yrsa',446,288,216,238,answer('yrsa>I Cinque della Marea.|fionn>Sembra il nome di persone che vendono pesce.|Non ci serve un nome.|yrsa>Mio padre dice che le persone passano. Le storie restano.|Allora niente nome.|yrsa>Perché?|Perché se la storia è buona, qualcuno ce ne darà uno.'));
 h('pegni','I cinque pegni',758,829,530,215,answer('n>Lifolf venne a riprendersi il pane. Sigurd aveva ancora mezza fetta in mano.|sigurd>Sono il figlio dello jarl.|lifolf>Sei uno che mangia il pane di domani.|yrsa>Ecco il nostro giuramento. Nessuno di noi è abbastanza importante da rubare il pane di domani.|n>Più tardi, soli sul muro, i due ragazzi litigarono su chi dovesse custodire il frammento.|Il frammento resta con me. Ma se succede qualcosa, decidiamo insieme.|sigurd>Questo era quello che volevo.|Se sto diventando un idiota, me lo dici.|sigurd>Lo faccio già.|Intendo davvero.|n>Il sorriso di Sigurd si attenuò. Si promisero di dirselo. Tutti e due.|Fratello.|sigurd>Mai.|n>Ma non lo negò davvero.','fuori'));
});
