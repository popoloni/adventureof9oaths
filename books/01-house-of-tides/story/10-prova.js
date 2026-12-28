// La prova delle maree. I due riferimenti restano consultabili anche dopo il varo.
scene('prova',6,'marea',624,'torsten>Ogni quarto d’ora, una tacca sul palo.|sigurd>Si alza. Lo vediamo. Perché dobbiamo segnarlo?|torsten>Rispondi, Einar.',[
 ['p6palo','Leggi le tacche sul palo','Tocca il palo a sinistra. Fra due tacche passa sempre lo stesso tempo.'],
 ['p6peso','Procurati la zavorra','Fruga tra le alghe ai piedi del palo. Ti serve un sasso grande come un pugno.'],
 ['p6varo','Bilancia la barca','Seleziona il ciottolo nella borsa e tocca lo scafo a destra.'],
 ['p6acqua','Leggi la corrente','Guarda la scia dietro la boa con lo straccio rosso.'],
 ['p6costa','Trova la baia a nord','Cerca una coppia di faraglioni sull’altra riva.'],
 ['','Indica la rotta ad Aila','Tocca il remo. La baia è a nord, ma l’acqua ci ha spinti a est. Correggi verso ovest.']],function(){
 if(!f('p6varo'))n('torsten',480,744,function(){say(f('p6palo')?'torsten>Un sasso sul fondo, dal lato opposto a Sigurd. Sempre che Sigurd stia fermo.':'torsten>Guarda la distanza tra le tacche. Che cosa dice dell’acqua?');});
 else n('aila',480,744,'aila>Io tengo il timone. Tu guarda la riva. Finché c’è.');
 n('sigurd',948,757,function(){say(f('p6varo')?'Non guardarmi.|sigurd>Non ti sto guardando.|Stai sorridendo.|sigurd>Non devo guardarti per sapere che stai vomitando.':'sigurd>Se comandi una barca e scegli la rotta sbagliata?|torsten>Correggi.|sigurd>E se qualcuno si fa male?|torsten>Lo curi.|sigurd>E se muore?|torsten>Lo seppellisci.|sigurd>Tutto qui?|torsten>No. Poi vivi abbastanza da capire se la tua decisione era sbagliata o soltanto costosa.');});
 h('palo','Palo delle maree',290,456,132,410,function(){
  if(f('p6palo'))return say('Se avessi un palo così per il passato, sarebbe tutto più facile.');
  ask('Che cosa misuriamo?',[
   ['Quanto manca alla nebbia.',answer('torsten>Se il legno te lo dice, sei un uomo ricco. Riprova.')],
   ['Quanto in fretta sale l’acqua.',earn('p6palo','torsten>La memoria è buona per sopravvivere. Le misure sono buone per discutere con la memoria.|torsten>Ora la zavorra. Cercate fra le alghe dei sassi grandi come un pugno.')]]);});
 h('alghe','Alghe sotto il pontile',124,601,205,158,function(){
  if(f('p6peso'))return say('Mi è rimasta una manciata di alghe nella manica.');
  if(!f('p6palo'))return say('Ci sono dei ciottoli presi nelle radici.');
  give('sasso');mark('p6peso');say('Questo va bene. Pesa quasi quanto il mio stomaco.');});
 h('boa','Boa con lo straccio rosso',819,345,168,139,earn('p6acqua','sigurd>La corrente è più forte al largo.|La boa è ferma. La schiuma le corre accanto verso est.'));
 h('faraglioni','Faraglioni gemelli',1059,211,200,163,earn('p6costa','Due scogli quasi uguali, una spiaggia color rame, la cima spezzata di un faraglione. La baia è a nord, dietro la scogliera bassa.'));
 h('scogli','Schiuma sugli scogli',708,513,270,131,'Qui le onde fanno un rumore secco. Lo riconoscerei a occhi chiusi.');
 h('scafo','Scafo',1245,599,354,141,function(k){
  if(f('p6varo'))return say('aila>Prendi il remo e dimmi da che parte andare.');
  if(!k)return say('Pende dal lato di Sigurd. Devo mettere un peso dall’altra parte.');
  drop(k);mark('p6varo');say('torsten>Raggiungete la piccola baia a nord, segnate la pietra bianca, tornate. Se perdete la rotta, tornate indietro.|Se non sappiamo dove siamo?|torsten>Allora avete già fallito.|n>Salparono con il marinaio Magnus. Aila teneva il timone. Al secondo capo la nebbia divorò la costa.|aila>La corrente ci spinge troppo a est.');},'sasso');
 h('remo','Remo',1340,482,187,125,function(){
  if(!f('p6varo'))return say('sigurd>Prima la zavorra. Io so nuotare. Tu?');
  if(!f('p6costa')||!f('p6acqua'))return say('aila>Prima di scegliere, ripensa alla boa e ai due faraglioni.');
  ask('La nebbia si chiude. Dove viri?',[
   ['Nord.',answer('Le onde fanno quel rumore secco. Scogli!|aila>Abbiamo scarrocciato. Correggi!')],
   ['Nord-est.',answer('aila>Ancora più a est? Ci pensa già la corrente.')],
   ['Nord-ovest.',function(){give('sasso');mark('p6rotta','La corrente ci spingeva a est. Aila ha virato a nord-ovest. Sigurd ha riso solo quando ha visto la baia.');say('sigurd>Se ci schiantiamo, ti odio.|Anche se non ci schiantiamo.|sigurd>Vero.|n>La baia emerse dal bianco. Solo allora Sigurd rise. Aila toccò la pietra bianca.|sigurd>Avevi ragione.|aila>Non aveva ragione. Aveva una buona ricostruzione.|n>Prima di ripartire, Einar raccolse una pietra piatta nella baia. Se la mise in tasca.|n>Per tornare dovettero leggere l’acqua da capo. Arrivarono ultimi.|torsten>Bene.|Tutto qui?|torsten>Vuoi una canzone?|yrsa>Posso farla io.|torsten>Era una domanda retorica.|yrsa>Troppo tardi.','canto');}]]);});
},['fardello']);

// La canzone passa di bocca in bocca. È Sigurd a decidere quale verso tenere.
scene('canto',7,'sala',572,'n>Una settimana dopo, alla festa della Casa, la nebbia era diventata una tempesta.|yrsa>E Sigurd sfidò il vento con una risata!|È una bugia.|yrsa>È una storia.',[
 ['p7verso','Contesta un verso a Yrsa','Parla con Yrsa. Quando ha riso Sigurd?'],
 ['p7sguardo','Segui lo sguardo di Sigurd','Tocca il seggio dello jarl, a destra del focolare.'],
 ['p7parere','Chiedi a Sigurd cosa vuole','Parla con Sigurd del verso che lo riguarda.'],
 ['p7seta','Ascolta il racconto di Svan','Parla con Svan accanto al fuoco. Scegli un dettaglio della sua mappa.'],
 ['','Torna da Yrsa','Ascolta l’ultimo verso. Yrsa ci ha messo la seta di Svan. E quanti ragazzi?']],function(){
 n('yrsa',324,744,function(){
  if(!f('p7verso'))return ask('Quale verso vuoi correggere?',[
   ['Non ho fatto nessun discorso.',answer('yrsa>«Il mare può nasconderci la terra, ma non può togliercela dalla memoria.»|Io ho detto «credo che la baia sia da quella parte».|fionn>Vedi?')],
   ['Sigurd ha riso dopo. Per il sollievo.',earn('p7verso','yrsa>Dettaglio.|Non è un dettaglio per lui. Guarda dove si volta ogni volta che lo canti.')] ]);
  if(!f('p7parere'))return say('yrsa>Vuoi che cambi la canzone?|Non lo so.|yrsa>Chiediamo a lui?');
  if(!f('p7seta'))return say('Svan ha portato una striscia di seta. Voglio sapere fin dove si è spinto.');
  ask('«La prima volta in cui cinque ragazzi guardarono oltre il mare…»',[
   ['Eravamo in tre.',answer('yrsa>Adesso siamo in cinque.|n>Einar guardò gli altri. Per una volta non la corresse.','riparazione')],
   ['Ascolta senza correggerla.',answer('n>Aggiungendo la seta, Yrsa aveva aggiunto Svan. Ora c’erano anche lei e Fionn. La storia li avrebbe tenuti insieme.','riparazione')] ]);});
 h('seggio','Seggio dello jarl',1184,430,168,288,earn('p7sguardo','n>Einar ripensò alla gara di lotta. Perso il terzo incontro, Sigurd aveva riso con gli altri. Poi aveva guardato Haldor.'));
 n('sigurd',1350,758,function(){
  if(!f('p7verso')||!f('p7sguardo'))return say('Non hai sfidato il vento.|sigurd>Avrei potuto.');
  if(f('p7parere'))return say('Tu guardavi se Haldor rideva.|sigurd>Svan me l’ha fatto notare. Odio che abbia ragione.|Aila ha ragione quasi sempre. È terribile.');
  mark('p7parere','Sigurd vuole tenere il verso perché piace a suo padre.');
  say('Yrsa può cambiare quel verso.|sigurd>Lascialo così.|Perché?|sigurd>A mio padre piace.|n>Per la prima volta da quando aveva cominciato a cantare, Yrsa sembrò triste.');});
 n('svan',971,736,function(){
  ask('Svan spiega una mappa sulle ginocchia.',[
   ['Dove finisce la costa?',earn('p7seta','svan>Qui finisce quello che sapeva chi l’ha disegnata.|E la seta? Sei arrivato dove l’hanno fatta?|svan>No. I mercanti mentono sul prezzo più spesso che sulla direzione.')],
   ['Miklagarðr. Ci sei stato?',earn('p7seta','svan>Costantinopoli. Mura che sembrano una costa. Chiese dove la luce rimbalza sull’oro.|Se andassi a Costantinopoli, saprebbero leggere il mio frammento?|aila>Forse.|svan>Non attraverserei mezzo mondo per un forse.|Io sì.|n>Per Einar, la città divenne una direzione possibile.')] ]);});
 h('pane','Pane della festa',555,496,184,130,'Una crosta abbastanza dura da lanciare a Yrsa.');
 h('fuoco','Braci',770,565,163,125,'Ogni volta che qualcuno getta un ceppo, la tempesta di Yrsa peggiora.');
});

// La barca da riparare è quella piccola nella rimessa.
scene('riparazione',8,'porto',750,'leif>La prossima estate la porto in Islanda.|sigurd>Lo dici da quattro anni.|leif>Questa volta sul serio.|sigurd>Ogni volta sul serio.|leif>Sigurd, via il cavicchio. Einar, raschia la pece sulla prua.',[
 ['p8pece','Raschia la pece','Tocca la barca piccola dentro la rimessa, sulla destra.'],
 ['p8perno','Fai sfilare il cavicchio','Parla a Sigurd. Tu terrai ferma la tavola mentre lui sfila il perno.'],
 ['p8asse','Trova il legno marcio','Usa il ciottolo sulla prua nella rimessa. Il legno sano risponde con un colpo secco.'],
 ['p8segno','Esamina il segno sotto l’asse','Tocca di nuovo la prua. Quante volte compare la linea curva?'],
 ['','Ricorda le parole di Leif','Scegli il frammento avvolto e tocca Leif per ricordare il colloquio alla cappella.']],function(){
 n('leif',915,733,function(k){
  if(k&&f('p8segno')){
   mark('p8leif','Astrid chiese a Leif se avesse visto i Marchi in un monastero.');
   return say('n>Sotto la lana, il frammento gli premeva contro il petto. Ricordò la cappella, quella mattina. Aveva mostrato a Leif una copia dei Marchi.|Conosci questi segni?|leif>No.|Mia madre?|leif>Astrid mi mostrò una volta qualcosa di simile.|leif>Mi chiese se l’avevo visto in un monastero. Le dissi di no.|Poi?|leif>Si arrabbiò.|leif>Astrid aveva la curiosa abitudine di considerare personalmente offensiva l’ignoranza altrui.|Sembra proprio lei.|leif>Se cerchi qualcuno che possieda tutte le risposte, finirai per fidarti della persona sbagliata.|n>Era il primo adulto importante capace di dire «non lo so» senza diventare più piccolo.','carte');
  }
  if(f('p8segno'))return say('Stamattina, alla cappella, ho mostrato a Leif un disegno dei Marchi. Tengo ancora il frammento avvolto qui sul petto.');
  if(f('p8asse'))return say('leif>Non tutto ciò che non vedi è un segreto. A volte devi solo sapere dove battere.|Hai preparato questa frase?|leif>No.|Peccato. Era quasi buona.');
  say('leif>Batti sulle assi con qualcosa di duro. Il legno buono risponde secco. Quello marcio inghiotte il colpo.');},'fardello');
 n('sigurd',590,749,function(){
  if(!f('p8pece'))return say('sigurd>C’è pece perfino sul cavicchio. Raschia prima che mi si incollino le mani.');
  if(f('p8perno'))return say('sigurd>Non spingere troppo. Se affonda qui, mio zio tenterà di portarla in Islanda a piedi.');
  mark('p8perno');say('Io la tengo. Ora!|sigurd>Fatto. E adesso quale asse buttiamo? A me sembrano sane tutte e due.|leif>Chiudete gli occhi e bussate.');});
 h('prua',f('p8asse')?'Linea curva':'Prua nella rimessa',1176,540,184,145,function(k){
  if(!f('p8pece')){mark('p8pece');return say('n>La pece saltò via in scaglie lucide. Sotto, un cavicchio spuntava fra due assi.|Sigurd, mi serve una mano.');}
  if(!f('p8perno'))return say('Le due assi sono ancora unite. Sigurd deve sfilare il cavicchio.');
  if(!f('p8asse')){
   if(!k)return say('Con le nocche sento solo male. Ho qualcosa di duro nella borsa?');
   return ask('Il ciottolo batte due volte. Quale asse togli?',[
    ['La prima. Un colpo secco.',answer('leif>È la migliore che ho. Il marcio si mangia il rumore. Riprova col sasso.')],
    ['La seconda. Un tonfo sordo.',earn('p8asse','n>Il legno si sbriciolò fra le dita. Sotto la tavola affiorò un’incisione.|yrsa>Un simbolo.|aila>Un segno del carpentiere.|fionn>Una profezia.|sigurd>Una linea.|Non la tocco.')] ]);}
  if(f('p8segno'))return say('Una linea sola. E i Marchi che ho mostrato a Leif?');
  ask('Che cosa significa la curva?',[
   ['Non lo so. Servono altri segni uguali.',earn('p8segno','aila>Chi sei?|fionn>Lo abbiamo perso.|n>Leif sorrise. Einar ripensò a quello che gli aveva detto dei Marchi del frammento.')],
   ['È il marchio di chi costruì la barca.',answer('leif>Ho cambiato quell’asse due volte. Come fai a sapere chi ha lasciato il segno?')] ]);},'sasso');
 h('nave','Nave da carico',271,507,456,224,'Io per l’Islanda prenderei questa.|leif>Lo dici perché galleggia.');
 h('debito','Barca di Eirik',709,435,196,161,function(){
  ask('Eirik deve tre marchi al marinaio.',[
   ['Lasciagli la barca. Ha sei figli.',answer('leif>È quello che ho deciso stamattina.|aila>E i due figli del marinaio? Avete spostato il costo.|leif>Hai ragione. Eirik pagherà una parte in lavoro. Domani controllerò la seconda barca del marinaio.')],
   ['Può pagare col suo lavoro?',answer('leif>Credo di sì. Devo riparlarne con il marinaio.|sigurd>Cambi decisione davanti a tutti?|leif>Costa meno che restare stupidi per difendere il prestigio.')]
  ]);});
 h('reti','Reti da pesca',1411,491,136,224,'I nodi di Leif sono stretti. Le sue promesse di partire un po’ meno.');
});

// Archivio. La prima lettera è fra quelle che Muirenn ha affidato ad Aila. L’ultima no.
scene('carte',9,'archivio',422,'n>Aila coprì un disegno col palmo. Einar aveva già visto il bordo spezzato del disco.|Quello è mio.|aila>È una copia.|E le linee che mancano al mio frammento?|aila>Da una lettera di mia madre.',[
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
  mark('p9luce');say('La prima lettera sembra una H. Le altre sono sparite.|aila>Forse. Il bordo è rovinato.|Tu rendi tutto più difficile.|aila>È il mio dono.');});
 h('candela','Candela segnata',1298,412,132,142,'aila>Una fiamma troppo vicina secca il bordo. Usa la finestra.');
 h('leggio','Pergamena sul leggio',752,427,224,140,function(){
  if(f('p9copia'))return say('L’ultima riga resta bianca.');
  if(!f('p9luce'))return say('Prima devo leggere il bordo alla luce del giorno.');
  ask('La frase parla della Casa. Cosa copi?',[
   ['Haldor.',answer('aila>Questo rende Haldor plausibile, non leggibile.|n>Einar strofinò via il carbone col pollice.')],
   ['Lascio uno spazio bianco.',earn('p9copia','n>Aila gli spostò la lampada un po’ più vicino. Le loro dita si incontrarono sul foglio.|Se trovi qualcosa su Astrid e pensi che non sia il momento di dirmelo… dimmi almeno che hai trovato qualcosa.|aila>E tu? Se senti un Eco e vuoi tanto una risposta da non essere sicuro di quello che hai percepito?|Te lo dico.|aila>Anche se ti fa sembrare stupido?|Soprattutto allora.|n>Raccolse le carte. Ne lasciò una sola sul tavolo, accanto alla candela.|aila>Questa non fa parte delle carte che mia madre mi ha detto di usare.')] ]);});
 h('sigillo','Lettera per Astrid',1381,539,177,128,function(){
  if(!f('p9copia'))return say('C’è il nome di mia madre sul retro. Aila tiene un dito sul sigillo.');
  ask('Il sigillo è rotto da anni. Sul retro, «Astrid».',[
   ['Allunga la mano.',function(){mark('p9mano');say('Perché non me lo impedisci?|aila>Perché non è mia la scelta di chi vuoi diventare.|n>La mano si fermò a un palmo dalla carta.');}],
   ['Chiedi prima a Muirenn.',function(){
    mark('p9patto','Aila chiederà il permesso di leggere l’ultima lettera. Se Muirenn dice di no, allora no.');
    say('aila>Lo farò. E se dice no?|Allora no.|aila>Bene.|Non abituarti.|aila>Troppo tardi.','ostaggio');}] ]);});
 h('porta','Porta della sala',195,429,177,403,'Non voglio uscire da qui con un’altra domanda. Sarà una giornata lunga.');
});

// Fra l’arrivo di Donnchad e il fuoco passano alcuni giorni.
scene('ostaggio',10,'sala',596,'n>Donnchad portò dall’Irlanda una lettera per Fionn col sigillo di Niall. Il sorriso gli restò sul volto. Gli occhi no.|yrsa>Da chi è?|fionn>Mia madre.|n>Mentiva. Einar lo sapeva senza un Eco. Runa ricevette un secondo plico.|n>A cena Haldor parlò col messaggero. Fionn non guardava. Quindi Einar guardò per lui.',[
 ['p10haldor','Osserva Haldor','Tocca Haldor accanto al seggio, senza interrompere la cena.'],
 ['p10runa','Segui la lettera di Haldor','Guarda chi cerca Runa con gli occhi dopo aver letto.'],
 ['p10fuori','Avverti Fionn','Parla a Fionn prima che finisca di cenare.'],
 ['p10patto','Segui Fionn in silenzio','Tocca la porta a sinistra. Ascoltalo senza chiedergli subito la lettera.'],
 ['p10segreto','Ascolta la richiesta di Fionn','Raggiungi Fionn vicino alla porta. Scopri cosa vuole sapere Niall.'],
 ['','Guarda cosa finisce nel fuoco','Tocca il fuoco per scoprire che cosa farà Fionn quella notte in dormitorio.']],function(){
 if(!f('p10fuori')){
  n('haldor',1205,743,earn('p10haldor','n>Haldor ricevette una lettera. La lesse. La passò a Runa.'));
  n('runa',963,737,function(){
   if(!f('p10haldor'))return say('Sta aspettando che Haldor finisca di leggere.');
   mark('p10runa');say('n>Runa lesse. Alzò gli occhi verso Fionn. Lui continuò a mangiare.');});
 }
 if(!f('p10fuori')||f('p10patto'))n('fionn',355,743,function(){
  if(!f('p10runa'))return say('aila>Tuo padre ha mandato altro?|fionn>Una benedizione.|aila>Non sei religioso.|fionn>Mio padre è pieno di sorprese.');
  if(!f('p10fuori')){mark('p10fuori');return say('Runa ti ha guardato.|fionn>Runa guarda tutti.|Non così.|n>Fionn uscì prima che finisse la cena. Lasciò il pane sul tavolo.');}
  if(f('p10segreto'))return say('fionn>Mio padre dà ordini anche quando chiede il sale.');
  ask('«Dimmi che cosa teme il ragazzo.»',[
   ['Il ragazzo è Sigurd. Tu glielo dici?',earn('p10segreto','fionn>A volte.|Quindi lo stai spiando.|fionn>Sono un ostaggio mandato qui proprio perché le nostre famiglie non si fidano abbastanza l’una dell’altra. Che cosa credevi che significasse?|Che tu eri una garanzia.|fionn>Sono anche occhi.|Lui è tuo amico. Questo non cambia niente?|fionn>Cambia tutto. È il motivo per cui brucio metà di ciò che scrivo.|fionn>Se smetto di essere utile a mio padre, quanto vale il patto che mi tiene vivo?|n>Nei giorni seguenti Fionn osservò Sigurd. Avevano diviso un mantello sotto la pioggia. Come si scrive una cosa così a Niall?',null,'Niall vuole sapere cosa teme Sigurd. Fionn mi ha chiesto di domandargli prima perché.')],
   ['Hai scritto anche di me?',answer('fionn>Figlio di Astrid. Poco importante. Curioso. Mal di mare.|Poco importante?|fionn>Adesso non so cosa scrivere.')] ]);});
 h('pane','Pane intatto',554,485,157,127,'Di solito ruba anche il mio.');
 h('porta','Porta verso il porto',128,456,181,383,function(){
  if(!f('p10fuori'))return say('Il messo ha già preso la via del porto. Fionn è ancora qui.');
  if(f('p10patto'))return say('È un ostaggio. Se Niall infrange il patto, Fionn potrebbe non tornare a casa.');
  ask('Dietro la rimessa Fionn si asciuga il viso.',[
   ['Che cosa ti ordina Niall?',answer('fionn>Mio padre mi ama profondamente.|Quindi non è quello.|fionn>Mi ricorda perché sono qui.')],
   ['Siediti accanto a lui.',function(){mark('p10patto');say('fionn>Non piangevo. Era il vento.|Dentro il magazzino.|fionn>Vento molto capace.|fionn>Se mio padre rompe l’accordo con Haldor, io non torno a casa.|Ti ucciderebbero?|fionn>Forse. Forse no. Dipende da quanto vale la minaccia.|Perché scherzi sempre?|fionn>Perché se tutti ridono, per un momento nessuno decide cosa fare di te.|fionn>Se un giorno scopri una cosa su di me che non ti piace, chiedimi prima perché.|n>Fionn gli mostrò parte della lettera. Coprì l’ultima riga con la mano. Einar l’aveva già vista.');}] ]);});
 h('braci','Fuoco della sala',773,558,205,158,function(){
  if(!f('p10segreto'))return say('Il fuoco si sta abbassando.');
  say('n>Quella notte, in dormitorio, Fionn cancellò dal rapporto il nome di Sigurd.|n>Fionn strappò il vecchio rapporto in quattro pezzi. Li bruciò uno per volta.|n>Scrisse di nuovo. «Non so ancora che cosa teme il ragazzo.»|A tua madre?|fionn>Sì.|n>Entrambi sapevano che era falso. Fionn bruciò la bozza.|Non la spedisci?|fionn>Ho cambiato idea.|Su cosa?|fionn>Sulla punteggiatura.|n>Einar non rise. Più la battuta era brillante, più Fionn aveva paura.','partenza');});
});

