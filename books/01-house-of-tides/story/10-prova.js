// La prova delle maree. I due riferimenti restano consultabili anche dopo il varo.
scene('prova',6,'marea',715,'torsten>Ogni quarto d’ora, una tacca sul palo.|sigurd>Si alza. Lo vediamo. Perché dobbiamo segnarlo?|torsten>Rispondi, Einar.',[
 ['p6palo','Leggi le tacche sul palo','Tocca il palo a sinistra. Fra due tacche passa sempre lo stesso tempo.'],
 ['p6peso','Procurati la zavorra','Fruga tra le alghe ai piedi del palo. Ti serve un sasso grande come un pugno.'],
 ['p6varo','Fai stare in piano lo scafo','Metti la zavorra nello scafo dal lato opposto a Sigurd, poi salpa.'],
 ['','Raggiungi la baia della prova','Usa il remo per salpare. Prima puoi osservare la boa e i faraglioni.']],function(){
 n('aila',406,808,'aila>Al varo terrò il remo. Tu guarda da che parte pende lo scafo.');
 n('torsten',562,744,function(){say(f('p6palo')?'torsten>Un sasso sul fondo, dal lato opposto a Sigurd. Sempre che Sigurd stia fermo.':'torsten>Guarda la distanza tra le tacche. Che cosa dice dell’acqua?');});
 n('sigurd',948,757,'sigurd>Se comandi una barca e scegli la rotta sbagliata?|torsten>Correggi.|sigurd>E se qualcuno si fa male?|torsten>Lo curi.|sigurd>E se muore?|torsten>Lo seppellisci.|sigurd>Tutto qui?|torsten>No. Poi vivi abbastanza da capire se la tua decisione era sbagliata o soltanto costosa.');
 h('palo','Palo delle maree',290,456,132,410,function(){
  if(f('p6palo'))return say('Se avessi un palo così per il passato, sarebbe tutto più facile.');
  ask('Che cosa misuriamo?',[
   ['Quanto manca alla nebbia.',answer('torsten>Se il legno te lo dice, sei un uomo ricco. Riprova.')],
   ['Quanto in fretta sale l’acqua.',earn('p6palo','torsten>La memoria è buona per sopravvivere. Le misure sono buone per discutere con la memoria.|torsten>Ora la zavorra. Cercate fra le alghe dei sassi grandi come un pugno.')]]);});
 pickup('p6peso','zavorra',63,'alghe','Alghe sotto il pontile',124,601,205,158,function(){
  if(!f('p6palo'))return say('Ci sono dei ciottoli presi nelle radici.');
  give('zavorra');mark('p6peso');say('Questo va bene. Pesa quasi quanto il mio stomaco.');});
 h('boa','Boa con lo straccio rosso',819,345,168,139,earn('p6acqua','sigurd>La corrente è più forte al largo.|La boa è ferma. La schiuma le corre accanto verso est.'));
 h('faraglioni','Faraglioni gemelli',1059,211,200,163,earn('p6costa','Due scogli quasi uguali, una spiaggia color rame, la cima spezzata di un faraglione. La baia è a nord, dietro la scogliera bassa.'));
 h('scogli','Schiuma sugli scogli',707,513,171,122,'Qui le onde fanno un rumore secco. Lo riconoscerei a occhi chiusi.');
 // Previous editions called the ballast sasso, now reserved for the pledge.
 var ballast=has('sasso')||onGround('sasso')?'sasso':'zavorra';
 h('scafo','Scafo',1245,626,354,135,function(k){
  if(f('p6varo'))return say('torsten>La barca è in piano. Prendete il largo.');
  if(!k)return say('Pende dal lato di Sigurd. Devo mettere un peso dall’altra parte.');
  ask('Sigurd siede a dritta. La zavorra?',[
   ['A dritta, sotto il banco.',function(){
    mark('v6Lean');say('aila>L’acqua ha coperto un’altra doga dalla parte di Sigurd. Spostala!');}],
   ['A sinistra, a fondo scafo.',function(){
    drop(k);mark('p6varo');
    say('torsten>Quattro barche. Segnate la pietra bianca nella baia a nord e tornate. Magnus salirà con voi.|sigurd>E se arriviamo ultimi?|torsten>Sarete arrivati.');
   }]
  ]);
 },ballast);
 var castOff=function(){
  if(!f('p6varo'))return say('sigurd>Prima la zavorra. Io so nuotare. Tu?');
  say('sigurd>Ultima occasione per scendere.|Non guardarmi.|sigurd>Non devo guardarti per sapere che stai vomitando.','v6capo');
 };
 // A saved Beta 5 drift board still invokes the old oar on completion.
 h(S.puzzles&&S.puzzles.drift?'remo':'salpa','Remo',1340,458,187,115,castOff);
},['fardello']);

// La canzone passa di bocca in bocca. È Sigurd a decidere quale verso tenere.
scene('canto',7,'sala',700,function(){return f('v7Hall')?'':(mark('v7Hall'),'yrsa>E Sigurd sfidò il vento con una risata!|È una bugia.|yrsa>È una storia.');},[
 ['p7verso','Chi possiede quel verso?','Chiedi a Sigurd cosa pensa o correggi in pubblico il momento della risata.'],
 ['p7sguardo','Segui lo sguardo di Sigurd','Guarda Haldor vicino al seggio.'],
 ['p7parere','Che cosa desidera Sigurd?','Torna da Sigurd dopo aver osservato Haldor.'],
 ['p7seta','Ascolta il racconto di Svan','Parla con Svan accanto al fuoco. Scegli un dettaglio della sua mappa.'],
 ['','Torna da Yrsa','Ascolta l’ultimo verso. Yrsa ci ha messo la seta di Svan. E quanti ragazzi?']],function(){
 seaPaths6([['panche','Fra le panche','v7panche'],['stalle','Fuori dalle stalle','v7stalle']]);
 n('fionn',147,723,'fionn>Per ora non mi ha fatto salire in barca. Le restano altre due strofe.');
 n('yrsa',324,744,function(){
  if(!f('p7verso'))return ask('Quale verso vuoi correggere?',[
   ['Non ho fatto nessun discorso.',answer('yrsa>«Il mare può nasconderci la terra, ma non può togliercela dalla memoria.»|Io ho detto «credo che la baia sia da quella parte».|fionn>Vedi?')],
   ['Sigurd ha riso dopo. Per il sollievo.',function(){
    mark('p7verso');mark('v7Public','Ho corretto la canzone davanti a tutta la sala. Sigurd ha smesso di sorridere.');
    say('n>La panca dietro a Einar scoppiò a ridere. Sigurd no.|yrsa>Dettaglio.|Non è un dettaglio per lui. Guarda dove si volta ogni volta che lo canti.');
   }] ]);
  if(!f('p7parere'))return say('yrsa>Vuoi che cambi la canzone?|Non lo so.|yrsa>Chiediamo a lui?');
  if(!f('p7seta'))return say('Svan ha portato una striscia di seta. Voglio sapere fin dove si è spinto.');
  ask('«La prima volta in cui cinque ragazzi guardarono oltre il mare…»',[
   ['Eravamo in tre.',answer((f('v7Public')?'yrsa>Lasciami almeno questa bugia.|':'yrsa>Quella risata gliela lascio. Questo verso lo cambiamo insieme.|')+'yrsa>Adesso siamo in cinque.|n>Einar guardò gli altri. Per una volta non la corresse.','v8via')],
   ['Ascolta senza correggerla.',answer((f('v7Public')?'n>Yrsa si voltò verso Einar. Stavolta lui annuì.|':'n>Sigurd accennò un sorriso. Il verso della risata era rimasto intatto.|')+'n>Aggiungendo la seta, Yrsa aveva aggiunto Svan. Ora c’erano anche lei e Fionn. La storia li avrebbe tenuti insieme.','v8via')] ]);});
 n('haldor',1112,730,function(){enter('v7sguardo');});
 n('sigurd',1335,757,function(){
  if(!f('p7verso')){
   mark('p7verso');mark('v7Private','Ho chiesto a Sigurd prima di parlare della risata con Yrsa.');
   say('Le dico che hai riso solo quando siamo arrivati?|sigurd>Grazie per avermelo chiesto. Guarda la faccia di mio padre. Poi ne riparliamo.');return;
  }
  if(!f('p7sguardo'))return say('sigurd>Aspetta. Voglio sentire se mio padre canta con loro.');
  if(f('p7parere'))return say('Tu guardavi se Haldor rideva.|sigurd>Svan me l’ha fatto notare. Odio che abbia ragione.|Aila ha ragione quasi sempre. È terribile.');
  mark('p7parere','Sigurd vuole tenere il verso perché piace a suo padre.');
  var reply=f('v7Public')?'sigurd>La prossima volta, prima di far ridere tutti, potresti chiedermelo.|':'sigurd>Yrsa ci sta guardando. Fallo tu il cenno.|';
  say(reply+'Yrsa può cambiare quel verso.|sigurd>Lascialo così.|Perché?|sigurd>A mio padre piace.|n>Per la prima volta da quando aveva cominciato a cantare, Yrsa sembrò triste.');});
 n('svan',907,736,function(){
  ask('Svan spiega una mappa sulle ginocchia.',[
   ['Dove finisce la costa?',earn('p7seta','svan>Qui finisce quello che sapeva chi l’ha disegnata.|E la seta? Sei arrivato dove l’hanno fatta?|svan>No. I mercanti mentono sul prezzo più spesso che sulla direzione.')],
   ['Miklagarðr. Ci sei stato?',earn('p7seta','svan>Costantinopoli. Mura che sembrano una costa. Chiese dove la luce rimbalza sull’oro.|Se andassi a Costantinopoli, saprebbero leggere il mio frammento?|aila>Forse.|svan>Non attraverserei mezzo mondo per un forse.|Io sì.|n>Per Einar, la città divenne una direzione possibile.')] ]);});
 n('aila',506,742,'aila>Rileggi il mio schizzo. Qui c’è la spiaggia. E qui, dopo, ho disegnato quei denti.|Credevo fossero gli scogli.|aila>Sono quelli di Sigurd. Rideva come un matto.');
 h('fuoco','Braci',713,469,135,125,'Ogni volta che qualcuno getta un ceppo, la tempesta di Yrsa peggiora.');
});

// La barca da riparare è quella piccola nella rimessa.
scene('riparazione',8,'porto',750,function(){
  if(f('v8Yard'))return '';
  mark('v8Yard');
  return 'leif>La prossima estate la porto in Islanda.|sigurd>Lo dici da quattro anni.|leif>Questa volta sul serio.|sigurd>Ogni volta sul serio.|leif>Sigurd, via il cavicchio. Einar, raschia la pece sulla prua.';
 },[
 ['p8pece','Raschia la pece','Tocca la barca piccola dentro la rimessa, sulla destra.'],
 ['p8perno','Fai sfilare il cavicchio','Parla a Sigurd. Tu terrai ferma la tavola mentre lui sfila il perno.'],
 ['p8asse','Quale tratto va sostituito?','Apri lo scafo dalla prua. Batti col ciottolo e solleva la tavola dal suono breve e sordo.'],
 ['p8segno','Esamina il segno sotto l’asse','Tocca di nuovo la prua. Quante volte compare la linea curva?'],
 ['','Ricorda le parole di Leif','Scegli il frammento avvolto e tocca Leif per ricordare il colloquio alla cappella.']],function(){
 seaPaths6([['cappella','Torna alla cappella','v8cappella']]);
 n('leif',963,733,function(k){
  if(k&&f('p8segno')){
   if(f('p8leif'))return say('Leif, e se quel segno fosse più vecchio della barca?|leif>Allora stai facendo la domanda giusta.|n>Nell’archivio c’era una persona che detestava lasciare una domanda a metà.','carte');
   mark('p8leif','Astrid chiese a Leif se avesse visto i Marchi in un monastero.');
   return say('n>Sotto la lana, il frammento gli premeva contro il petto. Ricordò la cappella, quella mattina. Aveva mostrato a Leif una copia dei Marchi.|Conosci questi segni?|leif>No.|Mia madre?|leif>Astrid mi mostrò una volta qualcosa di simile.|leif>Mi chiese se l’avevo visto in un monastero. Le dissi di no.|Poi?|leif>Si arrabbiò.|leif>Astrid aveva la curiosa abitudine di considerare personalmente offensiva l’ignoranza altrui.|Sembra proprio lei.|leif>Se cerchi qualcuno che possieda tutte le risposte, finirai per fidarti della persona sbagliata.|n>Era il primo adulto importante capace di dire «non lo so» senza diventare più piccolo.','carte');
  }
  if(f('p8segno'))return say('Stamattina, alla cappella, ho mostrato a Leif un disegno dei Marchi. Tengo ancora il frammento avvolto qui sul petto.');
  if(f('p8asse'))return say('leif>Non tutto ciò che non vedi è un segreto. A volte devi solo sapere dove battere.|Hai preparato questa frase?|leif>No.|Peccato. Era quasi buona.');
  say('leif>Batti sulle assi con qualcosa di duro. Il legno buono risponde secco. Quello marcio inghiotte il colpo.');},'fardello');
 n('aila',156,733,function(){
  // The mark comes to light only with the rotten plank.
  say(f('p8asse')?'aila>Se il segno è più vecchio dell’asse, bisognerebbe trovare la barca a cui apparteneva prima.':'aila>Metà di queste assi è più giovane della barca.');
 });
 n('yrsa',330,739,'yrsa>Leif dice che non si canta mentre si ascolta il legno. Ha provato a dirmelo cantando.');
 n('fionn',1373,772,'fionn>Se volete una seconda opinione, vi dirò quello che ha detto Aila. Di solito funziona.');
 n('sigurd',511,749,function(){
  if(!f('p8pece'))return say('sigurd>C’è pece perfino sul cavicchio. Raschia prima che mi si incollino le mani.');
  if(f('p8perno'))return say('sigurd>Non spingere troppo. Se affonda qui, mio zio tenterà di portarla in Islanda a piedi.');
  mark('p8perno');say('Io la tengo. Ora!|sigurd>Fatto. E adesso quale asse buttiamo? A me sembrano sane tutte e tre.|leif>Chiudete gli occhi e bussate.');});
 h('prua',f('p8asse')?'Linea curva':'Prua nella rimessa',1176,540,184,145,function(k){
  if(!f('p8pece')){mark('p8pece');return say('n>La pece saltò via in scaglie lucide. Sotto, un cavicchio spuntava fra due assi.|Sigurd, mi serve una mano.');}
  if(!f('p8perno'))return say('Le due assi sono ancora unite. Sigurd deve sfilare il cavicchio.');
  if(!f('p8asse'))return enter('v8scafo');
  if(f('p8segno'))return say('Una linea sola. E i Marchi che ho mostrato a Leif?');
  ask('Che cosa significa la curva?',[
   ['Non lo so. Servono altri segni uguali.',earn('p8segno','aila>Chi sei?|fionn>Lo abbiamo perso.|n>Leif sorrise. Einar ripensò a quello che gli aveva detto dei Marchi del frammento.')],
   ['È il marchio di chi costruì la barca.',answer('leif>Ho cambiato quell’asse due volte. Come fai a sapere chi ha lasciato il segno?')] ]);},'sasso');
 h('nave','Nave da carico',252,314,334,142,'Io per l’Islanda prenderei questa.|leif>Lo dici perché galleggia.');
 h('debito','Barca di Eirik',709,435,196,161,function(){
  ask('Eirik deve tre marchi al marinaio.',[
   ['Lasciagli la barca. Ha sei figli.',answer('leif>È quello che ho deciso stamattina.|aila>E i due figli del marinaio? Avete spostato il costo.|leif>Hai ragione. Eirik pagherà una parte in lavoro. Domani controllerò la seconda barca del marinaio.')],
   ['Può pagare col suo lavoro?',answer('leif>Credo di sì. Devo riparlarne con il marinaio.|sigurd>Cambi decisione davanti a tutti?|leif>Costa meno che restare stupidi per difendere il prestigio.')]
  ]);});
 h('reti','Reti da pesca',1393,314,133,117,'I nodi di Leif sono stretti. Le sue promesse di partire un po’ meno.');
});

// Archivio. La prima lettera è fra quelle che Muirenn ha affidato ad Aila. L’ultima no.
scene('carte',9,'archivio',422,function(){return f('p9lucius')?'':'n>Aila coprì un disegno col palmo. Einar aveva già visto il bordo spezzato del disco.|Quello è mio.|aila>È una copia.|E le linee che mancano al mio frammento?|aila>Da una lettera di mia madre.';},[
 ['p9aila','Scopri cosa nasconde Aila','Parla con Aila. Perché sua madre le ha scritto di te?'],
 ['p9lucius','Leggi il margine della lettera','Esamina le lettere di Muirenn nei ripiani sopra il leggio.'],
 ['p9luce','Controlla il bordo alla luce','Porta la lettera alla luce della finestra, in alto a destra.'],
 ['p9copia','Copia la riga danneggiata','Tocca la pergamena sul leggio. Una lettera incerta basta per scrivere un nome?'],
 ['','Decidi per l’ultima lettera','Tocca la lettera col sigillo rosso, sul tavolo a destra.']],function(){
 n('aila',1000,773,function(){
  if(!f('p9aila')){mark('p9aila','Muirenn scrisse che Astrid cercava «la parte rimasta a nord». Chiese ad Aila di osservarmi.');return say('aila>Astrid cercava «la parte rimasta a nord». Non doveva portarla alla Casa.|C’è altro.|aila>Mia madre mi ha chiesto di osservarti. Di non chiedere troppo.|Da quanto lo fai?|aila>Dal primo giorno.|E quindi mi hai mentito.|aila>Non ti ho detto tutto. Muirenn ha scritto anche «non affidare ad Haldor ciò che Astrid ha affidato al ragazzo».|Quindi sapeva del pezzo.|aila>Forse. Puoi odiarmi per quanto vuoi. Non trasformerò un forse in un sì.');}
  ask('Che cosa vuoi sapere?',[
   ['Che cosa vuol dire «manere»?',answer('aila>Restare. In questo registro si parla di un uomo. In quest’altro di una nave.|E sul frammento?|aila>Non lo sappiamo. Una somiglianza può essere un ponte o una trappola.')],
   ['E tuo fratello?',answer('aila>Ciaran aveva una ferita alla gamba. Poi arrivò la febbre. Per la via più breve serviva un permesso. Fermarono mia madre al cancello.|Per una strada?|aila>Per il diritto di decidere chi passava su una strada.|E Ciaran morì.|aila>Sì. Gli uomini con il potere di decidere non pagavano il prezzo del ritardo.')],
   ['Ti ricordi di Astrid?',answer('aila>Avevo otto anni. Aveva i capelli bagnati. Litigò con mia madre. Poi dormirono nella stessa stanza.|Di cosa litigavano?|aila>Mia madre disse «Non puoi continuare a spostare il pericolo da una persona all’altra e chiamarlo verità».|aila>Ricordo una frase di Astrid. «E tu non puoi seppellirlo sotto le conseguenze e chiamarlo prudenza.»')] ]);});
 h('rotoli','Rotoli di Muirenn',758,261,321,190,function(){
  if(!f('p9aila'))return say('aila>Prima lascia che ti spieghi.');
  if(f('p9lucius'))return say('Lucius. E più sotto, una riga mangiata dall’umidità.');
  mark('p9lucius','«Se Lucius chiede ancora del pezzo spezzato, non rispondere per lettera.» Runa conosce il nome.');
  say('aila>Tra le pagine di un testo medico ho trovato una copia. Astrid, Runa, un nome cancellato. La mano non è di mia madre.|aila>«Non consegnare il pezzo finché non sapremo quale dei due testi è più antico.»|Quali due testi?|aila>Non lo so. Ora guarda questa. È una lettera di Muirenn ad Astrid.|n>Muirenn le chiedeva di non tornare nel Caithness finché non avessero smesso di cercarla. Nel margine, un’altra riga.|mu>Se Lucius chiede ancora del pezzo spezzato, non rispondere per lettera.|Runa conosce il nome.|aila>Da quando lo sai?|Dal primo giorno.|aila>Quindi hai trattenuto una notizia perché non sapevi come usarla. Interessante.|n>Sul bordo umido affiorava un altro nome. O così sperava Einar.');});
 h('finestra','Luce della finestra',1119,213,181,243,function(){
  if(!f('p9lucius'))return say('L’unico posto dove riesco a vedere la trama della pergamena.');
  enter('v9luce');});
 h('candela','Candela segnata',1298,412,132,142,'aila>Una fiamma troppo vicina secca il bordo. Usa la finestra.');
 h('leggio','Pergamena sul leggio',752,427,224,140,function(){
  if(f('p9copia'))return say(f('v9Guess')?'Sul margine, «Haldor?». Nel testo soltanto H.':f('v9Gap')?'L’ultima riga resta bianca.':'H e una lacuna. L’unica copia che posso difendere.');
  if(!f('p9luce'))return say('Prima devo leggere il bordo alla luce del giorno.');
  function copyAs(flag,memo){
   return function(){
    mark(flag,memo);mark('p9copia');
    var note=flag==='v9Guess'?'aila>Questo rende Haldor plausibile, non leggibile.|n>Einar spostò il nome a margine e aggiunse un punto di domanda.|':'';
    say(note+'n>Aila gli spostò la lampada un po’ più vicino. Le loro dita si incontrarono sul foglio.|Se trovi qualcosa su Astrid e pensi che non sia il momento di dirmelo… dimmi almeno che hai trovato qualcosa.|aila>E tu? Se senti un Eco e vuoi tanto una risposta da non essere sicuro di quello che hai percepito?|Te lo dico.|aila>Anche se ti fa sembrare stupido?|Soprattutto allora.|n>Raccolse le carte. Ne lasciò una sola sul tavolo, accanto alla candela.|aila>Questa non fa parte delle carte che mia madre mi ha detto di usare.');
   };
  }
  ask('La frase parla della Casa. Cosa copi?',[
   ['Haldor.',copyAs('v9Guess','Ho scritto «Haldor?» a margine. Sul foglio di Muirenn si legge solo H.')],
   ['Lascio uno spazio bianco.',copyAs('v9Gap','Ho lasciato una lacuna sulla copia. L’acqua ha preso il resto del nome.')],
   ['H, seguita da una lacuna.',copyAs('v9H','La H ha la stessa traversa della mano di Muirenn. Il resto è perduto.')]
  ]);});
 h('sigillo','Lettera per Astrid',1381,539,177,128,function(){
  if(!f('p9copia'))return say('C’è il nome di mia madre sul retro. Aila tiene un dito sul sigillo.');
  ask('Il sigillo è rotto da anni. Sul retro, «Astrid».',[
   [f('p9mano')?'Apri la lettera.':'Allunga la mano.',function(){
    if(f('p9mano')){
     mark('v9Opened','Ho aperto la lettera destinata ad Astrid. Aila ha richiuso il cofano.');
     return say('n>Sul primo foglio, solo il saluto. Einar lo ripiegò. Aila aveva già tolto la mano.|aila>Quando scriverò a mia madre le dirò che hai letto l’inizio.|Le dirò io perché.|aila>Lo scriviamo insieme.','ostaggio');
    }
    mark('p9mano');say('Perché non me lo impedisci?|aila>Perché non è mia la scelta di chi vuoi diventare.|n>La mano si fermò a un palmo dalla carta.');}],
   ['Chiedi prima a Muirenn.',function(){
    mark('p9patto','Aila chiederà il permesso di leggere l’ultima lettera. Se Muirenn dice di no, allora no.');
    say('aila>Lo farò. E se dice no?|Allora no.|aila>Bene.|Non abituarti.|aila>Troppo tardi.','ostaggio');}] ]);});
 h('porta','Porta della sala',195,429,177,403,'Non voglio uscire da qui con un’altra domanda. Sarà una giornata lunga.');
});

// Fra l’arrivo di Donnchad e il fuoco passano alcuni giorni.
scene('ostaggio',10,'sala',551,'n>Donnchad portò dall’Irlanda due plichi. Uno lungo, piegato in tre. L’altro chiuso con la cera di Niall.|yrsa>Da chi è, Fionn?|fionn>Mia madre.|n>Mentiva. Einar lo sapeva senza un Eco.',[
 ['p10fuori','Chi ha ricevuto le due lettere?','Segui il plico dello jarl fino a Runa oppure parla subito a Fionn e osserva il suo sigillo.'],
 ['','Il pane è ancora sulla tavola','Attraversa la porta a sinistra per seguire Fionn.']],function(){
 n('yrsa',1390,741,'yrsa>Quando gli scrive sua madre, Fionn legge ad alta voce le parti più divertenti. Stasera niente.');
 n('donnchad',742,735,'donnchad>Il plico più lungo viene da lontano. Per tenerlo asciutto l’ho piegato in tre.|E quello di Niall?|donnchad>Quel sigillo? Non lo romperei neppure per uno jarl.');
 n('haldor',1205,743,function(){
  if(f('p10haldor'))return say('haldor>Runa, l’hai visto anche tu?');
  mark('p10haldor');say('n>Haldor aprì il foglio sul ginocchio e passò il plico a Runa.');
 });
 n('runa',963,737,function(){
  if(!f('p10haldor'))return say('Sta aspettando che Haldor finisca di leggere.');
  mark('p10runa','Runa ha ricevuto il plico lungo da Haldor. Dopo aver letto ha cercato Fionn con gli occhi.');
  say('n>Runa lesse. Alzò gli occhi verso Fionn. Lui continuò a mangiare.');
 });
 if(seaFionn6())n('fionn',355,743,function(){
  ask('Fionn nasconde il foglio sotto il pane.',[
   ['Hai il plico piegato in tre?',answer('fionn>Ti sembra piegato in tre? Guarda il ginocchio dello jarl. O le mani di Runa.')],
   ['Conosco quel sigillo. Tieni pure la lettera.',function(){
    mark('v10Respect');mark('p10fuori');
    say(f('p10runa')?'Runa ti ha guardato.|fionn>Runa guarda tutti.|Non così.|n>Fionn uscì prima che finisse la cena. Lasciò il pane sul tavolo.':'fionn>Da quando ti fidi di me?|Da quando hai smesso di mangiare il mio pane.|n>Fionn uscì dalla sala. Lasciò sul tavolo anche il suo.');
   }],
   ['È la cera di Niall. Fammi leggere.',function(){
    mark('p10fuori');say('n>Fionn richiuse la lettera di scatto.|fionn>Chiedilo anche a Haldor. Poi torna a raccontarmi come ti ha risposto.|n>Lasciò perfino il pane sul tavolo.');
   }]
  ]);
 });
 h('pane','Pane intatto',531,485,153,127,'Di solito ruba anche il mio.');
 h('porta','Porta verso il porto',128,456,181,383,function(){
  if(!f('p10fuori'))return say('Fionn è ancora a tavola. Ha nascosto qualcosa sotto il pane.');
  enter('v10dietro');
 });
});

scene('v10dietro',10,'deposito',405,function(){
 return f('v10Respect')?'fionn>Ti ho aspettato. Non ne posso più di leggere da solo.':'fionn>Se sei qui per la lettera, puoi anche tornare a tavola.';
},[['p10patto','Perché si è nascosto qui?','Siediti accanto a Fionn.'],['p10segreto','Che cosa gli chiede Niall?','Chiedi se sta osservando Sigurd.'],['','Lascia a Fionn il suo tempo','Vai al dormitorio.']],function(){
 n('fionn',941,752,function(){
  if(!f('p10patto'))return sit();
  if(f('p10segreto'))return say('fionn>Mio padre dà ordini anche quando chiede il sale.');
  ask('«Dimmi che cosa teme il ragazzo.»',[
   ['Il ragazzo è Sigurd. Tu glielo dici?',earn('p10segreto','fionn>A volte.|Quindi lo stai spiando.|fionn>Sono un ostaggio mandato qui proprio perché le nostre famiglie non si fidano abbastanza l’una dell’altra. Che cosa credevi che significasse?|Che tu eri una garanzia.|fionn>Sono anche occhi.|Lui è tuo amico. Questo non cambia niente?|fionn>Cambia tutto. È il motivo per cui brucio metà di ciò che scrivo.|fionn>Se smetto di essere utile a mio padre, quanto vale il patto che mi tiene vivo?|n>Nei giorni seguenti Fionn osservò Sigurd. Avevano diviso un mantello sotto la pioggia. Come si scrive una cosa così a Niall?',null,'Niall vuole sapere cosa teme Sigurd. Fionn mi ha chiesto di domandargli prima perché.')],
   ['Hai scritto anche di me?',answer('fionn>Figlio di Astrid. Poco importante. Curioso. Mal di mare.|Poco importante?|fionn>Adesso non so cosa scrivere.')] ]);});
 function sit(){
  ask('Dietro la rimessa Fionn si asciuga il viso.',[
   ['Che cosa ti ordina Niall?',answer('fionn>Mio padre mi ama profondamente.|Quindi non è quello.|fionn>Mi ricorda perché sono qui.')],
   ['Siediti accanto a lui.',function(){mark('p10patto');S.x=704;S.y=775;S.facing=1;say('fionn>Non piangevo. Era il vento.|Dentro il magazzino.|fionn>Vento molto capace.|fionn>Se mio padre rompe l’accordo con Haldor, io non torno a casa.|Ti ucciderebbero?|fionn>Forse. Forse no. Dipende da quanto vale la minaccia.|Perché scherzi sempre?|fionn>Perché se tutti ridono, per un momento nessuno decide cosa fare di te.|fionn>Se un giorno scopri una cosa su di me che non ti piace, chiedimi prima perché.|n>Fionn gli mostrò parte della lettera. Coprì l’ultima riga con la mano. Einar l’aveva già vista.');}] ]);
 }
 h('sedile','Accanto a Fionn',700,682,208,156,function(){if(f('p10patto'))return say('n>Rimasero seduti, senza parlare.');sit();});
 building.forEach(function(q){q.stance72=[704,775];});
 seaPaths6([['ala','Al dormitorio',function(){
  if(!f('p10segreto'))return say('Prima voglio sentire che cosa gli chiede suo padre.');
  enter('v10fuoco');
 }]]);
});

scene('v10fuoco',10,'ala',421,'n>Qualche sera dopo. Sul baule, il sigillo di Niall e una bozza nel tratto nervoso di Fionn.|fionn>Passami il foglio che ho scritto io. Non quello di mio padre.',
 [['','Quale foglio può distruggere?','Tocca la bozza senza sigillo e segui la mano di Fionn.']],function(){
 n('fionn',927,780,function(){
  if(f('v10Burn'))return say('fionn>Guarda la fiamma. Così magari non guardi me.');
  say(f('v10Respect')?'fionn>Se vuoi sapere cosa gli scrivo, chiedimelo. Lo stesso vale per me, credo.':'fionn>Ho tenuto la lettera di Niall. Non ho ancora deciso se fidarmi di te.');
 });
 h('cera','Il sigillo di Niall',1244,664,96,116,'fionn>Quella la tengo. Voglio ricordare le parole precise che ha usato.');
 if(!f('v10Burn'))h('bozza','Grafia nervosa',1350,670,108,119,function(){
  mark('v10Burn','Fionn ha bruciato la sua bozza. La lettera col sigillo di Niall è ancora nel baule.');
  say('n>Fionn cancellò il nome di Sigurd. Strappò la bozza in quattro e avvicinò i pezzi al lume.');
 });
 h('braci','La fiamma del lume',1140,649,109,130,function(){
  if(!f('v10Burn'))return say('Prima la bozza. La fiamma può aspettare.');
  say('n>Uno alla volta i pezzi si arricciarono e divennero cenere.|n>Fionn prese un foglio pulito. «Non so ancora che cosa teme il ragazzo.»|A tua madre?|fionn>Sì.|E la mandi così?|fionn>Forse cambio la punteggiatura.|n>Più la battuta era brillante, più Fionn aveva paura.','partenza');
 });
 // Keep Einar beside Fionn. Standing in front of the chest would hide
 // the action, especially the small pieces burning alongside the lamp.
 building.forEach(function(q){q.stance72=[709,833];});
});
