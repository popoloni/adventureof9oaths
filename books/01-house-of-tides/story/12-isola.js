// 11 • Una rotta, un prezzo e un involto di riserva.
scene('partenza',11,'porto',363,
  'yrsa>Ho dormito sulle reti. Indovinate chi mi ha svegliata?|fionn>Il pescatore a cui servivano?|yrsa>Tre marinai. Parlavano di Astrid. Olaf di Papa l’ha portata sull’isola a ovest.|Quante volte?|yrsa>Loro dicono due. Olaf ne ammette una.|Una basta. Andiamo.|sigurd>Mio padre vedrà il figlio dello jarl che porta via degli ostaggi senza permesso.|Tu almeno hai ancora tuo padre davanti a te.|n>Sigurd si fece freddo. Aspettarono una notte prima di decidere.|sigurd>Se uno di noi vuole tornare, torniamo tutti.|Fionn, ci serve una barca.',
  [
    ['i_patto','Tratta per la barca','Parla con Fionn. Il pescatore ha più bisogno di braccia che di canzoni.'],
    ['falso','Prepara il falso tesoro','Prendi lana dal cesto e un sasso dal molo. Tocca prima uno e poi l’altro nella sacca.'],
    ['i_leif','Passa davanti alla rimessa','Leif è accanto ai portoni. Digli come pensate di tornare tutti e cinque.'],
    ['','Salpa per l’isola','Tocca la piccola barca nella rimessa. È quella del pescatore.']
  ],function(){
    var daSolo=f('i_patto')&&f('falso');
    if(!daSolo)n('fionn',545,764,function(){
      if(f('i_patto'))return say('fionn>Quattro giorni a pulire reti. A testa. Spero ti piaccia il pesce.');
      ask('Come paghiamo il pescatore?',[
        ['Digli che ci manda Runa.',answer('fionn>Ho detto che Runa voleva farcela provare.|sigurd>Restituiscila. Non partiamo usando il nome di Runa per mentire.')],
        ['Tre giorni di lavoro e una canzone.',answer('yrsa>Una delle mie?|fionn>Appena ha saputo chi cantava, ha chiesto cinque giorni.')],
        ['Quattro giorni alle reti. Tutti e cinque.',earn('i_patto','fionn>Vuole sapere se anche il figlio dello jarl gli pulirà le reti.|sigurd>Se torniamo.|n>Il pescatore smise di ridere. Alla fine accettò quattro giorni.|fionn>Il sasso nella lana ci serve per una prova. Quanto si vede il tuo tesoro sotto la tunica bagnata?')]
      ]);
    });
    h('pezza','Cesto delle reti',1409,590,160,169,function(){
      if(f('i_lana'))return say('Ci restano solo gli ami. Lo so perché ne ho preso uno nel pollice.');
      mark('i_lana');give('pezza');
      say('aila>Ho preso anche una seconda striscia di lana. La prima potrebbe bagnarsi.|fionn>Se restiamo là un anno, siamo pronti.|aila>Se restiamo là un anno, siamo morti.');
    });
    h('pietra','Sassi del molo',175,685,245,134,function(){
      if(f('i_sasso'))return say('Un altro sasso e dovremo chiedere una barca più grande.');
      mark('i_sasso');give('pietra');
      say('Questo pesa quanto il frammento. Il ciottolo della baia me lo tengo.');
    });
    if(!daSolo)n('sigurd',761,774,function(){
      ask('Prima di partire',[
        ['Scusa per quello che ho detto su tuo padre.',answer('Che almeno tuo padre è ancora qui.|sigurd>Era vero.|Non significa che dovevo usarlo.')],
        ['Perché vieni davvero?',answer('sigurd>Voglio sapere cosa mio padre non sta dicendo.|Non per me, allora.|sigurd>Anche.')]
      ]);
    });
    if(daSolo&&!f('i_leif'))n('leif',961,768,function(){
      ask('Prima dell’alba Leif ti ferma. Sei solo.',[
        ['Non sto facendo niente.',answer('leif>Cinque ragazzi. Tre giorni a mentire molto male. Ora proviamo con la verità.')],
        ['Se uno vuole tornare, torniamo tutti.',earn('i_leif','leif>Se il cielo cambia prima di mezzogiorno, tornate. Se trovate uomini, non fate gli eroi.|leif>Se trovi qualcosa che sembra di Astrid, ricordati che sembrare non è essere.|Quindi ci lasci andare?|leif>Sto fallendo nel fermarvi senza svegliare mezza Casa.|leif>Einar. Portami indietro Sigurd.|Non è più importante degli altri.|leif>No. È più mio.',null,'Leif mi ha chiesto di riportargli Sigurd. Non l’ho detto agli altri.')]
      ]);
    });
    h('barca','Barca del pescatore',1178,523,189,180,function(){
      if(!f('i_patto'))return say('Il pescatore sta ancora trattando con Fionn.');
      if(!f('falso'))return say('fionn>Prima la prova. Avvolgi il sasso del porto nel secondo panno.');
      if(!f('i_leif'))return say('leif>Einar. Vieni qui un momento.');
      say('n>Avevano rinviato due volte per il vento e la marea. Adesso la prua si staccava dal molo.|n>Einar non disse a nessuno dell’incontro con Leif.','isola');
    });
  },['fardello','sasso']);

// 12 • I tre edifici conservano tracce di tempi diversi.
scene('isola',12,'isola',681,
  'n>Sulla spiaggia orientale l’acqua s’insinuava fra i ciottoli.|aila>Vedete quella fascia scura sull’acqua? Se il vento gira, ci resta poco tempo.|Là in alto. Quelle pietre…|sigurd>Prima la barca.',
  [
    ['i_secco','Metti al sicuro la barca','La marea sale. Tocca la barca e cerca il punto più alto.'],
    ['i_croce','Confronta il segno alla cappella','Sotto la croce, la linea in basso finisce prima di quella nella copia di Einar.'],
    ['i_nicchia','Ispeziona il muro norreno','Nel muro basso accanto alla barca cerca una pietra quadrata.'],
    ['i_bordo','Affida un compito ad Aila','Scegli il filo azzurro nella sacca e tocca Aila. Come si può verificare di chi è?'],
    ['','Entra nel tumulo','Ora puoi chinarti ed entrare nell’apertura sotto l’erba, a destra.']
  ],function(){
    h('scafo','Barca sulla ghiaia',190,585,236,163,function(){
      if(f('i_secco'))return say('aila>Ho segnato la marea con tre sassi. Al ritorno vedremo quanto è salita.');
      ask('L’acqua sale fra i ciottoli.',[
        ['Stringi il nodo.',answer('La barca non va da nessuna parte.|sigurd>Il mare sì.')],
        ['Tirala più su, nella conca erbosa.',earn('i_secco','sigurd>Due pietre sotto lo scafo. Così.|aila>Metto tre sassi dove arriva l’acqua.|n>Aila tracciò sulla cera il muro norreno, la cappella e il tumulo, più antico di entrambi.|yrsa>Qui! Tre linee e un cerchio spezzato sotto la croce.')]
      ]);
    });
    h('croce','Croce della cappella',842,547,192,209,function(){
      if(!f('i_secco'))return say('sigurd>La cima, Einar! Non posso tirarla da solo.');
      if(f('i_croce'))return say('yrsa>Se Aila incontrasse Thor col martello, direbbe che potrebbe essere un fabbro alto.|aila>Se non l’ho mai visto prima, sì.');
      ask('La linea in basso è più corta.',[
        ['Scrivi «Lo stesso Marchio».',answer('aila>Allora finiscilo sulla roccia.|Non posso inventare il pezzo che manca.|aila>E sulla tavoletta puoi?')],
        ['Copia soltanto ciò che si vede.',earn('i_croce','Segno parziale sotto la croce. Possibile somiglianza.|yrsa>Possibile? Chi sei e cosa hai fatto a Einar?|aila>Sto facendo del mio meglio.',null,'Alla cappella, una croce copre parte di un segno più antico.')]
      ]);
    });
    n('yrsa',f('i_secco')?405:386,754,function(){
      if(!f('i_secco'))return say('yrsa>Puoi sempre nuotare fino a casa. Io preferirei tenere la barca.');
      if(!f('i_nicchia'))return say('yrsa>Tra quelle pietre sottili ce n’è una quadrata. Sembra un tappo.');
      say('Qui qualcuno stendeva la lana, riparava le reti. Qualcuno viveva qui.|Se pensiamo che tutto servisse al mistero, trasformiamo ogni ciotola in una prova.|aila>Stai davvero migliorando.|fionn>Fermatelo.');
    });
    h('nicchia','Lastra del muro basso',523,606,160,146,function(){
      if(!f('i_secco'))return say('Prima devo dare una mano a Sigurd sulla spiaggia.');
      if(f('i_nicchia'))return say('La lana era umida ai bordi. La lastra l’ha protetta abbastanza da non farla disfare.');
      mark('i_nicchia','Il filo azzurro era fuori dal tumulo, in una nicchia norrena.');
      give('filo');
      say('yrsa>Qui sotto c’è della lana!|aila>Yrsa, non…|yrsa>Scusa.|n>Lana scura. Sul bordo un filo azzurro, cucito male. Einar rivide il mantello di Astrid appeso alla porta.|Mia madre odiava rifare quello che per lei andava già bene. È suo.|aila>Riconosci un bordo. E hai già deciso cosa vuoi vedere.');
    });
    n('aila',1055,783,function(k){
      if(f('i_bordo'))return say('aila>Ho avvolto la lana in un panno pulito. Ora è al sicuro.');
      if(!f('i_nicchia'))return say('aila>Il tumulo era già antico quando Roma governava la Britannia. Prima guardiamo fuori.');
      if(!k)return say('aila>Fammi vedere il filo azzurro. Lascia che sia io a tenere la stoffa.');
      ask('Come riconoscere il mantello?',[
        ['Toccherò la lana. Voglio rivederla.',answer('aila>E se vedessi soltanto una mano?|Direi che è la sua.|aila>Lo so.')],
        ['Confrontala con qualcosa di Astrid.',earn('i_bordo','Non la tocco.|aila>Sicuro?|No. Ma Runa avrà qualcosa di suo.|aila>Forse.|Ti riesce così facile dirlo.|aila>Mi costa meno che a te.',null,'Confrontare la lana con un indumento di Astrid al ritorno.')]
      ]);
    },'filo');
    h('tumulo','Ingresso del tumulo',1256,610,231,155,function(){
      if(!f('i_secco'))return say('sigurd>Vuoi tornare a nuoto? Prima la barca.');
      if(!f('i_croce'))return say('aila>Manca ancora la copia del segno sotto la croce.');
      if(!f('i_bordo'))return say('aila>Prima il muro norreno. Se trovi qualcosa lì, portamelo.');
      say('n>Una corda aveva lasciato un solco chiaro nel muschio. Sotto, un’impronta rettangolare.|Una cassa? Quando?|sigurd>Non un anno fa. Qui sarebbe ricresciuto.|n>Aila raccolse una fibra rimasta sulla pietra. L’avrebbe confrontata con la lana.','sotto');
    });
  });

// L’Eco dà un punto di vista. Gli indizi materiali si trovano con la lampada.
scene('sotto',12,'sotto',705,
  'n>Appena oltre la soglia tacquero gli uccelli. Come entrare sott’acqua.|fionn>Se qualcuno propone di vivere qui, mi oppongo.|yrsa>Potresti diventare eremita.|fionn>Mi piace troppo parlare.|yrsa>Ce n’eravamo accorti.',
  [
    ['i_eco','Segui le incisioni','Guarda la grande croce tra i graffi, sulla parete a destra della nave.'],
    ['i_qui','Rispondi a Sigurd','Tocca Sigurd. Ricordati di contare anche te stesso.'],
    ['i_lume','Ricostruisci la posizione','Tocca la lucerna. Nell’Eco eri in basso, con il viso inclinato.'],
    ['i_gancio','Illumina la giuntura','Scegli la lucerna nella sacca e tocca la lastra che sporge a sinistra.'],
    ['i_affido','Affida il frammento ad Aila','Seleziona il frammento avvolto e tocca Aila. Il falso resta a te.'],
    ['','Trova il momento per uscire','Tocca il cunicolo a destra. Aspetta finché l’uomo distoglie lo sguardo.']
  ],function(){
    h('nave','Nave incisa',707,350,194,163,'Una nave. Chissà se la disegnava per ricordare la sua o per ammazzare l’attesa.');
    h('marchi','Croce e Marchi',1055,338,204,217,function(){
      if(f('i_eco'))return say('Non ho neppure toccato la pietra.');
      mark('i_eco');
      say('sigurd>Sono nove?|aila>Se consideriamo questi due la stessa forma, sì.|yrsa>Qualcuno fa un Marchio. Un altro ci mette sopra una croce. Poi rifanno il Marchio accanto.|aila>Una sequenza di interventi.|yrsa>Che è una storia con meno talento.|n>La risata di Yrsa tornò dalla parete. Per un istante appartenne a qualcun altro.|eco>Calore sulla guancia sinistra. Fumo in gola. Il viso in basso, di traverso.|eco>Una mano spinge in avanti e in giù. Una voce in latino. …man…|Spegni il fuoco!|sigurd>Einar, guardami. Dove sei?');
    });
    n('sigurd',861,785,function(){
      if(!f('i_eco'))return say('sigurd>Quel segno è più netto. Vuol dire che è più nuovo?|aila>Forse.');
      if(f('i_gancio'))return say('sigurd>Io davanti. Aila, resta con Einar. Nessuno si muova prima del mio segnale.');
      if(f('i_qui'))return say('sigurd>Puoi guardare. Niente mani sulle pietre finché tremano così.');
      ask('Sigurd ti stringe le braccia.',[
        ['Nella Casa Vecchia. Con mia madre.',answer('sigurd>Sei sull’isola. Respira. Guardami ancora.')],
        ['Nel tumulo. Tu, Aila, Yrsa, Fionn…',earn('i_qui','sigurd>Quanti siamo?|Cinque.|sigurd>E chi manca?|Io.|n>Il secondo volto di Sigurd si ricongiunse al primo.|n>Fionn trascrisse tutto. Einar aveva ancora il sapore del fumo in gola.|aila>Hai visto una porta?|Ho pensato che fosse una porta. Ho visto una mano che spingeva.',null,'Nell’Eco sentivo il calore a sinistra e guardavo dal basso.')]
      ]);
    });
    h('lume','Lucerna di Aila',527,568,132,161,function(){
      if(!f('i_qui'))return say(f('i_eco')?'Due fiamme. Due facce di Sigurd. Quale guardo?':'La fiamma si piega verso la parete nera.');
      if(f('i_gancio'))return say('sigurd>La copro col mantello. Da fuori possono vederla.');
      if(has('lume'))return say('Devo far scorrere la luce lungo il bordo della lastra a sinistra.');
      ask('Da dove guardava quella persona?',[
        ['In ginocchio, il viso inclinato.',earn('i_lume','yrsa>Che fai?|Provo a stare dove stava lui.|yrsa>Lui chi?|Chiunque fosse. Da qui la lastra a sinistra sporge di un dito.','lume')],
        ['In piedi, la luce davanti agli occhi.',answer('Solo fumo negli occhi. Devo abbassarmi.')]
      ]);
    });
    h('giunto','Lastra annerita',273,555,347,209,function(k){
      if(f('i_gancio'))return say('La fessura è larga due dita. Abbastanza per un filo d’aria.');
      if(!f('i_qui'))return say(f('i_eco')?'La mano continua a spingere. Sigurd, dove sei?':'Pietra nera di fumo. Dall’altra parte vedo un segno sotto la croce.');
      if(!k)return say('Mi serve la luce della lucerna, di taglio.');
      drop('lume');
      mark('i_gancio','Sotto la lastra ci sono un gancio, cuoio e aria che passa. Vicino leggo MA, forse MAN.');
      say('Qui sotto il bordo è pulito.|n>Aila infilò la punta piatta del coltello nella giuntura. Cadde una striscia di terra secca.|È stata mossa. Un gancio di ferro e dietro, del cuoio.|sigurd>Guardate il mio filo. Si muove. C’è spazio dietro.|M, A… e forse una N. Maneb?|aila>Può essere.|n>Fuori, una chiglia raschiò i ciottoli.|voce>La barca è qui. Allora sono ancora sull’isola.|aila>Se sanno che apparteneva ad Astrid, cercheranno te per primo.');
    },'lume');
    n('aila',1200,763,function(k){
      if(!f('i_gancio'))return say(f('i_eco')?'aila>Ricorda la posizione del viso. Dov’era il calore?':'aila>Guarda la croce. Ci sono tratti più antichi sotto.');
      if(f('i_affido'))return say('aila>È al sicuro. Controlla il passaggio.');
      if(!k)return say('aila>Dammi il frammento avvolto. Lo nascondo nella cucitura del mantello.');
      drop(k);mark('i_affido','Aila tiene il frammento nella cucitura del mantello. Io ho l’involto di prova.');
      say('n>Per mesi, tenere il frammento e obbedire a sua madre erano stati lo stesso gesto.|Non perderlo.|aila>Questa era la parte facile.|voce>La donna veniva qui da sola.|voce>Cerca la cavità. Ha detto sotto la croce.|n>Un uomo si affacciò nel passaggio. Riconobbe Sigurd.|voce>Prendete il pezzo e usciamo.|voce>Ci sono ragazzi. Non era previsto.');
    },'fardello');
    h('varco','Cunicolo',1372,493,164,218,function(){
      if(!f('i_gancio'))return say('Il vento qui sembra il respiro di qualcuno.');
      if(!f('i_affido'))return say('Prima devo mettere al sicuro il frammento. Aila mi tende la mano.');
      ask('Un uomo sbarra il passaggio.',[
        ['Chiedigli di Astrid.',answer('Potrebbe averla vista.|sigurd>E se esci vedrà te. Aspetta il mio segnale.')],
        ['Aspetta il segnale di Sigurd.',answer('n>Un grido da fuori. Appena l’uomo si voltò, Fionn gli gettò terra negli occhi.|sigurd>Adesso!|n>Yrsa spinse col remo. Sigurd colpì con l’elsa. Sulla spiaggia, i tre sassi di Aila erano già sott’acqua.|voce>Vogliamo quello che Astrid ha lasciato!|La conoscevi?|voce>Il ragazzo non capisce cosa porta!|sigurd>Einar! In acqua!','tempesta')]
      ]);
    });
  });

// 13 • L’insenatura sulla via del ritorno. Il diversivo apre un varco.
scene('tempesta',13,'tempesta',763,
  'n>Nella pioggia Einar perse il conto del tempo. Vide un’insenatura. Aila virò.|sigurd>A terra. Se restiamo qui ci raggiungono in acqua.|n>Dalla seconda barca scesero in tre. L’uomo con la cicatrice, quello con la lancia e quello col coltello.|n>Il quarto restò a bordo. Sigurd sguainò la spada.|cicatrice>Dammi ciò che Astrid ti ha lasciato.|Dov’è?|cicatrice>Non lo so. L’ho vista mesi fa.',
  [
    ['i_domanda','Interroga l’uomo con la cicatrice','Tocca l’uomo davanti alla barca scura, a destra.'],
    ['i_lancio','Allontana gli inseguitori','Seleziona il falso involto e tocca le rocce sopra la nostra barca, a sinistra.'],
    ['i_cima','Libera la prua','La cima passa attorno al sasso tra la barca rossa e il mare. Tocca il nodo.'],
    ['i_lascia','Riporta Sigurd con te','Sigurd non si muove. Parlagli e aiutalo a lasciare la spada.'],
    ['i_onda','Leggi il canale','Tocca la schiuma tra le rocce. Lascia che l’onda di ritorno faccia girare lo scafo.'],
    ['','Riparti con tutti e cinque','Tocca la barca rossa a sinistra, ora che la prua si sta sollevando.']
  ],function(){
    h('inseguitori',f('i_lancio')?'Barca degli inseguitori':'L’uomo con la cicatrice',f('i_domanda')?1372:1313,528,248,337,function(){
      if(f('i_lancio'))return say('L’uomo con la cicatrice grida un nome. Non riesco a sentirlo.');
      if(f('i_domanda'))return say('Il terzo tiene un coltello. Non mi guarda in faccia. Guarda la mia cintura.');
      ask('L’uomo con la cicatrice esita.',[
        ['Dove l’hai vista?',earn('i_domanda','n>L’uomo con la lancia lo interruppe. «Non rispondere.»|cicatrice>Non qui.|Sempre questa risposta.|cicatrice>Non capisci cosa possiedi. Il pezzo non è un tesoro. Non è nemmeno soltanto romano.',null,'L’uomo con la cicatrice dice di aver visto Astrid mesi fa.')],
        ['Che cos’è il pezzo?',earn('i_domanda','cicatrice>Il pezzo non è un tesoro.|Non ho detto che lo fosse.|cicatrice>Non è nemmeno soltanto romano.|n>«Basta.» L’uomo col coltello fece un passo avanti.|cicatrice>Il ragazzo ha diritto…',null,'L’uomo con la cicatrice sostiene che il frammento non sia soltanto romano.')],
        ['Fai intervenire Sigurd.',earn('i_domanda','cicatrice>Il pezzo non è un tesoro. Non è nemmeno soltanto romano.|sigurd>Chi vi manda?|n>Nessuno rispose.|sigurd>Non Haldor.|cicatrice>Non usare il nome di tuo padre come uno scudo, Sigurd.|sigurd>Non l’ho fatto. Ho guardato la tua faccia.',null,'Gli uomini hanno riconosciuto Sigurd. Non hanno detto chi li manda.')]
      ]);
    });
    if(!f('i_lancio')){var man=building[building.length-1];man.actor='cicatrice';man.foot=719;man.ht=353;}
    h('rocce','Rocce a sinistra',235,322,391,178,function(k){
      if(f('i_lancio'))return say('Un sasso, dentro un panno fradicio. È ancora lì.');
      if(!f('i_domanda'))return say('Prima voglio sentire l’uomo della seconda barca. Ha detto il nome di mia madre.');
      if(!k)return say('Se lanciassi qualcosa laggiù, dovrebbero voltarsi.');
      drop(k);mark('i_lancio','Ho lanciato il falso involto. Sigurd ha ucciso l’uomo che mi teneva per la tunica.');
      say('Questo cercate?|n>Einar lanciò l’involto. Due uomini lo seguirono con gli occhi. Il primo guardò Einar.|cicatrice>È falso.|n>Yrsa colpì la lancia col remo. Fionn spinse l’uomo di lato. Einar scivolò sulla ghiaia.|n>Il terzo uomo lo prese per la tunica. Il coltello era vicino al fianco di Einar.|n>Sigurd spinse la spada avanti. Un piccolo respiro di sorpresa. L’uomo cadde.|yrsa>Lascia!|n>Sigurd non si mosse. Einar tese una mano verso la fibbia del morto.|aila>No.|Potrei sapere…|aila>Vuoi una risposta così tanto che qualunque cosa vedrai diventerà quella risposta.|n>Einar ritrasse la mano. Dietro di lui la risacca trascinava via i ciottoli.');
    },'esca');
    n('aila',966,776,function(){
      if(!f('i_lancio'))return say('aila>Se attaccano, vai verso le rocce.|n>Alla cintura Einar sentì il peso dell’involto di prova. Il falso tesoro di Fionn.');
      if(f('i_cima'))return say('aila>Io e Fionn solleviamo la poppa. Yrsa, usa il remo come leva!');
      say('Non avrei dovuto.|n>Per un istante Einar aveva pensato al morto soltanto come a un modo per avere una risposta.');
    });
    h('cima','Cima di prua',631,546,174,139,function(){
      if(!f('i_lancio'))return say('Se corro verso la cima, quello col coltello mi arriva addosso.');
      if(f('i_cima'))return say('La cima è libera. Il vento ci spinge di traverso sul banco.');
      mark('i_cima');
      say('n>Einar liberò la cima dal sasso.|La barca! Adesso!|aila>Yrsa, remi. Fionn, con me.|yrsa>E Sigurd?');
    });
    n('sigurd',462,766,function(){
      if(!f('i_lancio'))return say('sigurd>Non avvicinatevi.|cicatrice>Non siamo qui per te.|sigurd>Allora siete fortunati. Io invece sono qui.');
      if(!f('i_cima'))return say('Non mi sente. Devo liberare la prua prima che il vento ci incagli.');
      if(f('i_lascia'))return say('Ti tengo io. Guarda l’acqua insieme a me.');
      ask('Ha ancora la mano sull’elsa.',[
        ['Portiamo la spada a tuo padre.',answer('sigurd>Mio padre…|n>Le dita di Sigurd si strinsero ancora di più.')],
        ['Prendilo per la spalla.',earn('i_lascia','Lascia.|sigurd>Mio padre…|Sigurd. Lascia.|n>Le dita si aprirono. Per il primo passo Einar lo trascinò. Il secondo Sigurd lo fece da solo.',null,'Sigurd ha lasciato la spada nell’insenatura.')]
      ]);
    });
    h('canale','Canale scuro',850,458,284,190,function(){
      if(!f('i_lascia'))return say('La schiuma corre verso riva e si ritira. La barca ci passa appena.');
      if(f('i_onda'))return say('Ora! Tutti sulla barca!');
      ask('La schiuma torna verso di noi.',[
        ['Spingi dritto contro l’onda.',answer('yrsa>La chiglia raschia il fondo!|aila>Lascia che l’acqua ci sollevi.')],
        ['Poppa alla roccia. Lascia girare.',earn('i_onda','Aspettate… Ora!|n>La prua si sollevò. La risacca prese la chiglia e girò la barca verso il largo.')]
      ]);
    });
    h('barca','La nostra barca',212,525,317,135,function(){
      if(!f('i_lancio'))return say('Serve un varco fra gli uomini e la barca.');
      if(!f('i_cima'))return say('La cima tiene ancora la prua contro il sasso.');
      if(!f('i_lascia'))return say('Leif mi ha chiesto di riportarglielo.');
      if(!f('i_onda'))return say('Dobbiamo farla girare. Guarda la schiuma in mezzo al canale.');
      say('n>Sigurd salì per ultimo. Einar gli passò un remo. Soltanto allora si accorse di piangere.|aila>Il frammento è asciutto. Lo rivuoi?|Tienilo tu. Ma voglio che lo sappiamo tutti.|n>Corressero la rotta a nord. Due luci si mossero sotto la costa.|sigurd>Non so se il sangue è mio.|Sigurd. Guardami.|Sono qui.|sigurd>Lo vedo.|torsten>Sigurd!|n>Torsten li contò senza muovere le labbra. Solo al quinto si concesse di arrabbiarsi.|torsten>La spada?|sigurd>È rimasta a terra.|torsten>Tornate.','lutto');
    });
  });

