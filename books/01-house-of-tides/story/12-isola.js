// 11 • Una rotta, un prezzo e un involto di riserva.
scene('partenza',11,'porto',562,
  'yrsa>Ho dormito sulle reti. Indovinate chi mi ha svegliata?|fionn>Il pescatore a cui servivano?|yrsa>Tre marinai. Parlavano di Astrid. Olaf di Papa l’ha portata sull’isola a ovest.|Quante volte?|yrsa>Loro dicono due. Olaf ne ammette una.|Una basta. Andiamo.|sigurd>Mio padre vedrà il figlio dello jarl che porta via degli ostaggi senza permesso.|Tu almeno hai ancora tuo padre davanti a te.|n>Sigurd si fece freddo. Aspettarono una notte prima di decidere.|sigurd>Se uno di noi vuole tornare, torniamo tutti.|Fionn, ci serve una barca.',
  [
    ['i_patto','Tratta per la barca','Parla con Fionn. Il pescatore ha più bisogno di braccia che di canzoni.'],
    ['falso','Prepara il falso tesoro','Cerca la lana dietro la rimessa e un sasso sul molo. Uniscili nella sacca.'],
    ['i_leif','Parla in privato con Leif','Dietro la rimessa, di’ a Leif come pensate di tornare tutti e cinque.'],
    ['','Salpa per l’isola','Torna alle reti. Tocca la barca rossa ormeggiata a sinistra.']
  ],function(){
    n('fionn',757,751,function(){
      if(f('i_patto')){
        if(f('i_fionn8'))return say('Hai promesso anche le mie braccia.|fionn>Le mie per prime. Se ti lasciavo trattare, gli davi la barca.');
        mark('i_fionn8');return say('fionn>Quattro giorni a pulire reti. A testa. Spero ti piaccia il pesce.');
      }
      ask('Come paghiamo il pescatore?',[
        ['Digli che ci manda Runa.',answer('fionn>Ho detto che Runa voleva farcela provare.|sigurd>Restituiscila. Non partiamo usando il nome di Runa per mentire.')],
        ['Tre giorni di lavoro e una canzone.',answer('yrsa>Una delle mie?|fionn>Appena ha saputo chi cantava, ha chiesto cinque giorni.')],
        ['Quattro giorni alle reti. Tutti e cinque.',function(){mark('i_patto');say('fionn>Vuole sapere se anche il figlio dello jarl gli pulirà le reti.|sigurd>Se torniamo.|n>Il pescatore smise di ridere. Alla fine accettò quattro giorni.|fionn>Il sasso nella lana ci serve per una prova. Quanto si vede il tuo tesoro sotto la tunica bagnata?','','trattaIsola');}]
      ]);
    });
    pickup('i_sasso','pietra',65,'pietra','Sassi del molo',207,749,200,112,function(){
      mark('i_sasso');give('pietra');
      say('Questo pesa quanto il frammento. Il ciottolo della baia me lo tengo.');
    });
    n('sigurd',947,774,function(){
      ask('Prima di partire',[
        ['Scusa per quello che ho detto su tuo padre.',answer('Che almeno tuo padre è ancora qui.|sigurd>Era vero.|Non significa che dovevo usarlo.')],
        ['Perché vieni davvero?',answer('sigurd>Voglio sapere cosa mio padre non sta dicendo.|Non per me, allora.|sigurd>Anche.')]
      ]);
    });
    n('yrsa',1324,761,'yrsa>Io voglio andare.|aila>Perché?|yrsa>Perché ho portato io la storia.|aila>Non è una ragione migliore di quella di Einar.|yrsa>Non ho detto che lo è.');
    n('aila',1137,739,function(){
      if(f('i_dotazione8'))return say('aila>La via del ritorno voglio disegnarla io. Anche se la troviamo al buio.');
      if(f('i_lana'))mark('i_dotazione8');
      say(f('i_lana')?'aila>Ho preso anche una seconda striscia di lana. La prima potrebbe bagnarsi.|fionn>Se restiamo là un anno, siamo pronti.|aila>Se restiamo là un anno, siamo morti.':'aila>Il cesto della lana è sul retro, dove si rammendano le reti.');
    });
    islandLinks6([['i_rimessa','Dietro la rimessa'],['i_costa','Costa']]);
    h('barca','Barca del pescatore',270,564,458,161,function(){
      if(!f('i_patto'))return say('Il pescatore sta ancora trattando con Fionn.');
      if(!f('falso'))return say('fionn>Prima la prova. Avvolgi il sasso del porto nel secondo panno.');
      if(!f('i_leif'))return say('Prima devo parlare con Leif. Mi aspetta dietro la rimessa.');
      say('n>Avevano rinviato due volte per il vento e la marea. Adesso la prua si staccava dal molo.|n>Einar non disse a nessuno dell’incontro con Leif.','i_imbarco');
    });
    building[building.length-1].stance72=[581,822];
  },['fardello','sasso']);

// L’Eco dà un punto di vista. Gli indizi materiali si trovano con la lampada.
scene('sotto',12,'sotto',620,
  function(){if(f('i_interno'))return '';mark('i_interno');return 'n>Appena oltre la soglia tacquero gli uccelli. Come entrare sott’acqua.|fionn>Se qualcuno propone di vivere qui, mi oppongo.|yrsa>Potresti diventare eremita.|fionn>Mi piace troppo parlare.|yrsa>Ce n’eravamo accorti.';},
  [
    ['i_nicchia','Che cosa nasconde il muro?','Esci dal cunicolo e osserva la lastra quadrata del muro norreno.'],
    ['i_croce','Quale segno è più antico?','Dalla soglia torna alla cappella e guarda la croce.'],
    ['i_bordo','Da dove viene la lana?','Torna alla cappella. Mostra il filo ad Aila.'],
    ['i_origine','Che edificio ho segnato?','Segna sulla pianta il muro norreno o guarda la costa dalla cappella.'],
    ['i_eco','Segui le incisioni','Guarda la grande croce tra i graffi, sulla parete a destra della nave.'],
    ['i_qui','Rispondi a Sigurd','Tocca Sigurd. Ricordati di contare anche te stesso.'],
    ['i_lume','Qualcuno ha mosso queste pietre?','Accovacciati vicino alla lucerna. Nell’Eco guardavi dal basso.'],
    ['i_taglio','Qualcuno ha mosso queste pietre?','Usa la lucerna sulla lastra da sinistra, a livello del pavimento.'],
    ['i_gancio','C’è spazio dietro la pietra?','Appoggia il filo azzurro al bordo inferiore della lastra e osserva il movimento.'],
    ['i_affido','Affida il frammento ad Aila','Seleziona il frammento avvolto e tocca Aila. Il falso resta a te.'],
    ['','Trova il momento per uscire','Tocca il cunicolo a destra. Aspetta finché l’uomo distoglie lo sguardo.']
  ],function(){
    if(!f('i_eco'))islandPaths6();
    else if(!f('i_origine'))islandMap6(); // A Beta 5 save already inside the tomb.
    n('fionn',416,725,function(){
      say(f('i_gancio')?'n>Fionn aprì la bocca. «Non dirlo», sussurrarono in tre.':
        f('i_eco')?'fionn>Se continui a fare così, morirò io.|Non stare dietro di me.|fionn>È una stanza piccola.|Trova una soluzione.':
        'fionn>È confortante che anche le rocce abbiano discussioni familiari.');
    });
    n('yrsa',1019,728,function(){
      say(f('i_eco')?'yrsa>Stavo soltanto ridendo. Hai sentito anche tu la seconda voce?':'yrsa>Avvicinati alla parete. Senti come torna indietro ogni parola?');
    });
    h('nave','Nave incisa',707,350,194,163,'Una nave. Chissà se la disegnava per ricordare la sua o per ammazzare l’attesa.');
    h('marchi','Croce e Marchi',1055,338,204,217,function(){
      if(f('i_eco'))return say('Non ho neppure toccato la pietra.');
      if(!f('i_nicchia'))return say('aila>Qui ci sono solo pietre. Chiudiamo il giro al muro norreno?');
      if(!f('i_croce'))return say('aila>Vorrei confrontare questi segni con la croce della cappella.');
      if(!f('i_bordo'))return say('aila>Prima mostrami il filo azzurro alla cappella. Qui c’è troppa polvere.');
      if(!f('i_origine'))return say('aila>Segna il punto in cui Yrsa ha trovato la lana. Apri la mia pianta.');
      ask('Più dentro. Potremmo dover partire in fretta.',[
        ['Voglio riguardare la costa.',answer('fionn>Ci vediamo alla soglia.','i_soglia')],
        ['Spingiamoci più dentro.',function(){
          mark('i_eco');
          say('sigurd>Sono nove?|aila>Se consideriamo questi due la stessa forma, sì.|yrsa>Qualcuno fa un Marchio. Un altro ci mette sopra una croce. Poi rifanno il Marchio accanto.|aila>Una sequenza di interventi.|yrsa>Che è una storia con meno talento.|n>La risata di Yrsa tornò dalla parete. Per un istante appartenne a qualcun altro.','i_eco');
        }]
      ]);
    });
    n('sigurd',843,769,function(){
      if(!f('i_eco'))return say('sigurd>Quel segno è più netto. Vuol dire che è più nuovo?|aila>Forse.');
      if(f('i_gancio'))return say('sigurd>Io davanti. Aila, resta con Einar. Nessuno si muova prima del mio segnale.');
      if(f('i_qui'))return say('sigurd>Puoi guardare. Niente mani sulle pietre finché tremano così.');
      ask('Sigurd ti stringe le braccia.',[
        ['Nella Casa Vecchia. Con mia madre.',answer('sigurd>Sei sull’isola. Respira. Guardami ancora.')],
        ['Nel tumulo. Tu, Aila, Yrsa, Fionn…',earn('i_qui','sigurd>Quanti siamo?|Cinque.|sigurd>E chi manca?|Io.|n>Il secondo volto di Sigurd si ricongiunse al primo.|n>Fionn trascrisse tutto. Einar aveva ancora il sapore del fumo in gola.|aila>Hai visto una porta?|Ho pensato che fosse una porta. Ho visto una mano che spingeva.',null,'Nell’Eco sentivo il calore a sinistra e guardavo dal basso.')]
      ]);
    });
    pickup('i_lume','lume',86,'lume','Lucerna di Aila',527,578,132,161,function(){
      if(!f('i_qui'))return say(f('i_eco')?'Due fiamme. Due facce di Sigurd. Quale guardo?':'La fiamma si piega verso la parete nera.');
      ask('Da dove guardava quella persona?',[
        ['In ginocchio, il viso inclinato.',earn('i_lume','yrsa>Che fai?|Provo a stare dove stava lui.|yrsa>Lui chi?|Chiunque fosse. Da qui la lastra a sinistra sporge di un dito.','lume')],
        ['In piedi, la luce davanti agli occhi.',answer('Solo fumo negli occhi. Devo abbassarmi.')]
      ]);
    });
    h('giunto','Lastra annerita',206,555,291,209,function(k){
      if(f('i_gancio'))return say('La fessura è larga due dita. Abbastanza per un filo d’aria.');
      if(!f('i_qui'))return say(f('i_eco')?'La mano continua a spingere. Sigurd, dove sei?':'Pietra nera di fumo. Dall’altra parte vedo un segno sotto la croce.');
      if(!f('i_taglio')){
        if(!k)return say('Mi serve la luce della lucerna, di taglio.');
        return ask('Dove sistemo la lucerna?',[
          ['Sopra la lastra.',function(){
            mark('i_alto');
            say('Il nero è uniforme. La mano di Aila lascia un’ombra nitida vicino al pavimento.');
          }],
          ['A terra, di lato.',function(){
            mark('i_taglio');drop('lume');
            say('Qui sotto il bordo è pulito.|aila>Ho liberato una fessura. Come capiamo se passa aria?');
          }],
          ['Davanti alla fessura.',answer('La fiamma mi abbaglia. La crepa sparisce.')]
        ]);
      }
      if(!k)return say('Se avessi qualcosa di leggero da avvicinare alla fessura…');
      mark('i_gancio','Sotto la lastra ci sono un gancio, cuoio e aria che passa. Vicino leggo MA, forse MAN.');
      say('n>Aila infilò la punta piatta del coltello nella giuntura. Cadde una striscia di terra secca.|È stata mossa. Un gancio di ferro e dietro, del cuoio.|sigurd>Guardate il filo azzurro. Si muove. C’è spazio dietro.|M, A… e forse una N. Maneb?|aila>Può essere.|n>Fuori, una chiglia raschiò i ciottoli.|voce>La barca è qui. Allora sono ancora sull’isola.|aila>Se sanno che apparteneva ad Astrid, cercheranno te per primo.');
    },f('i_taglio')?'filo':'lume');
    n('aila',1200,763,function(k){
      if(!f('i_gancio'))return say(f('i_eco')?'aila>Ricorda la posizione del viso. Dov’era il calore?':'aila>Guarda la croce. Ci sono tratti più antichi sotto.');
      if(f('i_affido'))return say('aila>È al sicuro. Controlla il passaggio.');
      if(!k)return say('aila>Dammi il frammento avvolto. Lo nascondo nella cucitura del mantello.');
      drop(k);mark('i_affido','Aila tiene il frammento nella cucitura del mantello. Io ho l’involto di prova.');
      say('n>Per mesi, tenere il frammento e obbedire a sua madre erano stati lo stesso gesto.|Non perderlo.|aila>Questa era la parte facile.|voce>La donna veniva qui da sola.|voce>Cerca la cavità. Ha detto sotto la croce.|n>Un uomo si affacciò nel passaggio. Riconobbe Sigurd.|voce>Prendete il pezzo e usciamo.|voce>Ci sono ragazzi. Non era previsto.');
    },'fardello');
    h('varco','Cunicolo',1372,493,164,218,function(){
      if(!f('i_eco'))return enter('i_soglia');
      if(!f('i_gancio'))return say('Il vento qui sembra il respiro di qualcuno.');
      if(!f('i_affido'))return say('Prima devo mettere al sicuro il frammento. Aila mi tende la mano.');
      ask('Un uomo sbarra il passaggio.',[
        ['Chiedigli di Astrid.',answer('Potrebbe averla vista.|sigurd>E se esci vedrà te. Aspetta il mio segnale.')],
        ['Aspetta il segnale di Sigurd.',function(){
          mark('i_fuga');
          say((f('i_vedetta')?'fionn>La vela che hai visto dai gradoni. Hanno ormeggiato a est.|':'')+'n>Un grido da fuori. Appena l’uomo si voltò, Fionn gli gettò terra negli occhi.|sigurd>Adesso!|n>Yrsa spinse col remo. Sigurd colpì con l’elsa.|fionn>La marea ha chiuso la strada bassa. Gradoni o cappella, poi al riparo!','i_soglia');
        }]
      ]);
    });
  });

// 13 • L’insenatura sulla via del ritorno. Il diversivo apre un varco.
scene('tempesta',13,'tempesta',763,
  function(){return f('i_lancio')?'':'n>Dalla seconda barca scesero in tre. L’uomo con la cicatrice, quello con la lancia e quello col coltello.|n>Il quarto restò a bordo. Sigurd sguainò la spada.|cicatrice>Dammi ciò che Astrid ti ha lasciato.|Dov’è?|cicatrice>Non lo so. L’ho vista mesi fa.';},
  [
    ['i_domanda','Interroga l’uomo con la cicatrice','Tocca l’uomo davanti alla barca scura, a destra.'],
    ['i_lancio','Come aprirci un varco?','Con il falso involto mira alle rocce sopra la nostra barca. Il canale è troppo vicino.'],
    ['i_cima','Libera la prua','La cima passa attorno al sasso tra la barca rossa e il mare. Tocca il nodo.'],
    ['i_lascia','Siamo tutti a bordo?','Torna alla barca. C’è ancora un posto vuoto. Cerca Sigurd e toccagli la spalla.'],
    ['i_onda','Leggi il canale','Tocca la schiuma tra le rocce. Lascia che l’onda di ritorno faccia girare lo scafo.'],
    ['','Riparti con tutti e cinque','Tocca il fianco rosso della barca, sotto i remi.']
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
    if(!f('i_lancio')||sceneCue()==='lancioIsola'){var man=building[building.length-1];man.actor='cicatrice';man.foot=719;man.ht=353;}
    if(!f('i_lancio')){
      h('scoglio','Affioramento a destra',1120,334,243,167,function(k){
        say(k?'È alle loro spalle. Non si sposterebbero di un passo.':'L’uomo con la lancia potrebbe raggiungerlo da qui.');
      },'esca');
      h('spruzzi','Canale scuro',816,341,219,129,function(k){
        say(k?'Se cade qui bloccano la nostra via di fuga.':'Uno spazio stretto. È la sola via di fuga.');
      },'esca');
    }
    h('rocce','Rocce a sinistra',235,322,391,178,function(k){
      if(f('i_lancio'))return say('Un sasso, dentro un panno fradicio. È ancora lì.');
      if(!f('i_domanda'))return say('Prima voglio sentire l’uomo della seconda barca. Ha detto il nome di mia madre.');
      if(!k)return say('Se lanciassi qualcosa laggiù, dovrebbero voltarsi.');
      drop(k);mark('i_lancio','Ho lanciato il falso involto sulle rocce a sinistra.');
      say('Questo cercate?|n>Einar lanciò l’involto. Due uomini lo seguirono con gli occhi. Il primo guardò Einar.|cicatrice>È falso.|n>Yrsa colpì la lancia col remo. Fionn spinse l’uomo di lato. Einar scivolò sulla ghiaia.|n>Il terzo uomo lo prese per la tunica. Un lampo di metallo.','i_lama','lancioIsola');
    },'esca');
    n('aila',1050,776,function(){
      if(!f('i_lancio'))return say('aila>Se attaccano, vai verso le rocce.|n>Alla cintura Einar sentì il peso dell’involto di prova. Il falso tesoro di Fionn.');
      if(f('i_lascia'))return say('aila>Guarda la schiuma. Torna indietro fra le rocce.');
      if(f('i_cima'))return say('aila>Io e Fionn solleviamo la poppa. Yrsa, usa il remo come leva!');
      // The thought comes once. After that Aila says what has to be done.
      if(f('i_fibbia')&&!f('i_scusa')){
        mark('i_scusa');
        return say('Non avrei dovuto.|n>Per un istante Einar aveva pensato al morto soltanto come a un modo per avere una risposta.');
      }
      say('aila>La barca ha la prua legata!');
    });
    if(!f('i_cima'))h('cima','Cima di prua',631,546,174,139,function(){
      if(!f('i_lancio'))return say('Se corro verso la cima, quello col coltello mi arriva addosso.');
      mark('i_cima');
      say('n>Einar liberò la cima dal sasso.|La barca! Adesso!|aila>Yrsa, remi. Fionn, con me.|yrsa>E Sigurd?');
    });
    n('sigurd',f('i_lancio')&&!f('i_lascia')&&sceneCue()!=='lancioIsola'?1191:427,766,function(){
      if(!f('i_lancio'))return say('sigurd>Non avvicinatevi.|cicatrice>Non siamo qui per te.|sigurd>Allora siete fortunati. Io invece sono qui.');
      if(!f('i_cima'))return say('Non mi sente. Devo liberare la prua prima che il vento ci incagli.');
      if(f('i_lascia'))return say('Ti tengo io. Guarda l’acqua insieme a me.');
      if(!f('i_vuoto'))return say('Le dita sono bianche attorno all’elsa. Alla barca mi chiamano.');
      ask('Ha ancora la mano sull’elsa.',[
        ['Portiamo la spada a tuo padre.',answer('sigurd>Mio padre…|n>Le dita di Sigurd si strinsero ancora di più.')],
        ['Prendilo per la spalla.',function(){
          packForExit();
          mark('i_lascia','Sigurd ha lasciato la spada nell’insenatura.');mark('i_spalla');
          say('Lascia.|sigurd>Mio padre…|Sigurd. Lascia.|n>Le dita si aprirono. Per il primo passo Einar lo trascinò. Il secondo Sigurd lo fece da solo.','','spallaIsola');
        }]
      ]);
    });
    h('canale','Canale scuro',850,458,284,190,function(){
      if(f('i_lascia')&&!f('i_spalla'))mark('i_spalla');
      if(!f('i_lascia'))return say('La schiuma corre verso riva e si ritira. La barca ci passa appena.');
      if(f('i_onda'))return say('Ora! Tutti ai remi!');
      ask('La schiuma torna verso di noi.',[
        ['Spingi dritto contro l’onda.',answer('yrsa>La chiglia raschia il fondo!|aila>Lascia che l’acqua ci sollevi.')],
        ['Poppa alla roccia. Lascia girare.',earn('i_onda','Aspettate… Ora!|n>La prua si sollevò. La risacca prese la chiglia e girò la barca verso il largo.')]
      ]);
      // Anchor the question in the wash beside the oars, below the faces.
      U.choices.anchor=[1190,747];
    });
    h('barca','La nostra barca',212,525,317,135,function(){
      if(!f('i_lancio'))return say('Serve un varco fra gli uomini e la barca.');
      if(!f('i_cima'))return say('La cima tiene ancora la prua contro il sasso.');
      if(!f('i_lascia')){
        mark('i_vuoto');
        return say('n>Quattro alla barca. Il posto di Sigurd era vuoto.|Leif mi ha chiesto di riportarglielo.');
      }
      if(!f('i_onda'))return say('Dobbiamo farla girare. Guarda la schiuma in mezzo al canale.');
      say('n>Sigurd era salito per ultimo. Nel passargli il remo, Einar si era accorto di piangere.|aila>Il frammento è asciutto. Lo rivuoi?|Tienilo tu. Ma voglio che lo sappiamo tutti.|n>Corressero la rotta a nord. Due luci si mossero sotto la costa.|sigurd>Non so se il sangue è mio.|Sigurd. Guardami.|Sono qui.|sigurd>Lo vedo.','rientro14');
    });
    if(f('i_lancio')&&sceneCue()!=='lancioIsola')beachCast752();
  });

