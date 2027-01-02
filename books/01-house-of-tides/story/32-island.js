// The island is one continuous expedition. Only the decision inside the tomb
// raises the tide. There are no clocks, automatic puzzle solutions or teleports.
var islandPlaces6={
 isola:['Spiaggia est',1090,687], i_conca:['Conca',840,665], i_riparo:['Riparo',585,534],
 i_gradoni:['Gradoni nord',430,298], i_cappella:['Cappella',781,434],
 i_muro:['Muro norreno',1086,474], i_soglia:['Soglia',917,256], sotto:['Camera',1195,234]
};
var islandRoutes6={
 isola:['i_conca'],
 i_conca:['isola','i_riparo','i_muro'],
 i_riparo:['i_conca','i_gradoni','i_cappella'],
 i_gradoni:['i_riparo','i_soglia'],
 i_cappella:['i_riparo','i_muro','i_soglia'],
 i_muro:['i_conca','i_cappella','i_soglia'],
 i_soglia:['i_gradoni','i_cappella','i_muro','sotto'],
 sotto:['i_soglia']
};
var islandTasks6=[
 ['i_secco','Come salveremo la barca?','Sulla spiaggia, tira la barca nella conca sopra le alghe.'],
 ['i_nicchia','Che cosa nasconde il muro?','Dalla conca prendi la via bassa. Al muro osserva la lastra quadrata.'],
 ['i_croce','Quale segno è più antico?','Alla cappella guarda sotto la croce. Copia soltanto i tratti visibili.'],
 ['i_bordo','Da dove viene la lana?','Mostra il filo ad Aila al muro o alla cappella. Prova a confrontarlo con una stoffa di Astrid.'],
 ['i_origine','Che edificio ho segnato?','Sulla pianta tocca il muro. Oppure alla cappella guarda il muro di lato e confronta le direzioni.'],
 ['i_eco','Chi è entrato nel tumulo?','Dalla soglia entra nella camera. Osserva i segni attorno alla croce.'],
 ['i_varco','Una via per tornare','Dal riparo chiedi a Fionn di passare quando la guardia guarda altrove.'],
 ['','Raggiungi la barca','Dal riparo scendi alla conca. Controlla lo scafo e scendi in acqua.']
];
// A named return point lives in flags so both mid-map saves and chapter
// rewinds retain the right route, including the flood and the hidden path.
function islandMap6(){
 var loc=islandPlaces6[S.id], marker=f('i_mappaDa');
 if(loc){
   h('pianta','Pianta di Aila',1309,190,299,85,function(){
     S.flags.i_mappaDa=S.id;
     enter('i_mappa');
   });
 }
 if(S.id!=='i_mappa')return;
 h('torna','Ripiega la pianta',750,825,428,90,function(){
   enter(islandPlaces6[marker]?marker:'isola');
 });
 if(!f('i_nicchia')||f('i_origine'))return;
 ['i_muro','i_cappella','i_soglia'].forEach(function(key){
    var p=islandPlaces6[key];
    h('segna_'+key,p[0],p[1],p[2],185,105,function(){
      if(key==='i_muro'){
        mark('i_misura');
        mark('i_origine','Lana nel muro norreno. Due edifici vicini, di epoche diverse.');
        return say('La nicchia segue la costa. Il passaggio punta verso i gradoni.|aila>Allora stacco la lana dal tumulo. Tengo il filo qui, accanto al muro.');
      }
      mark('i_errore');
      S.flags.i_punto=key;
      say(key==='i_soglia'?'aila>Dalla barca le pietre si confondono. Dalla cappella puoi vederle di profilo.':'yrsa>Ho sollevato una pietra quadrata. Quella della croce è ancora al suo posto.');
    });
 });
}
function islandLinks6(list){
 if(U.selected)return;
 var width=Math.min(315,1288/list.length),left=821-(list.length-1)*width/2;
 list.forEach(function(a,i){
   var id=a[0];
   h('via_'+id,a[1],left+width*i,918,width-12,94,a[2]||function(){enter(id);});
   building[building.length-1].trail=true;
 });
}
function islandPaths6(){
 islandMap6();
 var exits=islandRoutes6[S.id].filter(function(id){
   if(!f('i_fuga'))return true;
   if(id==='sotto'||id==='isola')return false;
   return !(S.id==='i_conca'&&id==='i_muro'||S.id==='i_muro'&&id==='i_conca');
 });
 islandLinks6(exits.map(function(id){
   var label=islandPlaces6[id][0];
   return [id,label,function(){
     if(!f('i_secco'))return say('sigurd>La cima, Einar! Non posso tirarla da solo.');
     if(f('i_fuga')&&id==='i_conca'&&!f('i_varco'))return say('fionn>Fermo! La guardia ci vedrà passare. Aspetta qui con me.');
     if(!f('i_fuga')&&id==='i_conca'&&S.id==='i_riparo'&&f('i_nascosto'))mark('i_sentiero');
     enter(id);
   }];
 }));
}
function islandSite6(id,room,x,intro,setup){
 scene(id,12,room,x,function(){
   var k='i_visto_'+id;
   if(f(k))return '';
   mark(k);return f('i_fuga')?'':intro;
 },islandTasks6,function(){
   islandPaths6();
   setup();
 });
 directionData[id]={mood:'intent',stage:'open',after:{i_fuga:'alert'}};
 weather[id]={room:room,wind:2,sea:1,gulls:1,after:{i_fuga:{tone:'blue',rain:1}}};
}
scene('i_mappa',12,'isola',891,'',islandTasks6,islandMap6);
function islandWool6(x){
 n('aila',x,777,function(k){
   if(f('i_fuga'))return say('aila>I sassi sono spariti. Niente via bassa.');
   if(f('i_bordo'))return say('aila>Ho avvolto la lana in un panno pulito. Ora è al sicuro.');
   if(!f('i_nicchia'))return say(S.id==='i_cappella'?'Stiamo guardando da mezz’ora.|aila>No. Tu stai aspettando di entrare da mezz’ora.':
     'aila>Il tumulo era già antico quando Roma governava la Britannia. Prima guardiamo fuori.');
   if(!k)return say('aila>Fammi vedere il filo azzurro. Lascia che sia io a tenere la stoffa.');
   ask('Come riconoscere il mantello?',[
     ['Toccherò la lana. Voglio rivederla.',function(){
       mark('i_tentazione');
       say('aila>E se vedessi soltanto una mano?|Direi che è la sua.|aila>Lo so.');
     }],
     ['Confrontala con qualcosa di Astrid.',earn('i_bordo','Non la tocco.|aila>Sicuro?|No. Ma Runa avrà qualcosa di suo.|aila>Forse.|Ti riesce così facile dirlo.|aila>Mi costa meno che a te.',null,'Confrontare la lana con un indumento di Astrid al ritorno.')]
   ]);
 },'filo');
}
islandSite6('isola','isola',686,
 'n>Sulla spiaggia orientale l’acqua s’insinuava fra i ciottoli.|aila>Vedete quella fascia scura sull’acqua? Se il vento gira, ci resta poco tempo.|Là in alto. Quelle pietre…|sigurd>Prima la barca.',
 function(){
   n('sigurd',410,774,'sigurd>Le alghe secche, in alto. Fin lì può arrivare l’acqua.');
   n('aila',956,780,'aila>Disegnerò le strade che percorriamo. Aiutami a segnare i ritrovamenti.');
   h('scafo','Barca sulla ghiaia',190,585,236,163,function(){
     if(f('i_secco'))return say('aila>Ho segnato la marea con tre sassi. Al ritorno vedremo quanto è salita.');
     ask('L’acqua sale fra i ciottoli.',[
       ['Stringi il nodo.',answer('La barca non va da nessuna parte.|sigurd>Il mare sì.')],
       ['Tirala più su, nella conca erbosa.',function(){
         mark('i_secco','Tre sassi segnano la marea. La barca è nella conca sopra le alghe.');
         soundCue('rope');
         say('sigurd>Due pietre sotto lo scafo. Così.|aila>Metto tre sassi dove arriva l’acqua.','i_conca');
       }],
       ['Blocca la chiglia con il ciottolo della baia.',answer('sigurd>Vuoi puntellare una barca con un sasso grande come un uovo?')]
     ]);
   });
   h('alghe','Linea delle alghe',1242,578,246,170,'Il sale è asciutto. La cintura di alghe si interrompe all’inizio della conca erbosa.');
 });
islandSite6('i_conca','conca',695,
 'aila>Qui ci sono due vie. Il sentiero sopra l’erba e il passaggio lungo il muro.|fionn>Se prendo quella alta, mi vedi da qui?',
 function(){
   n('sigurd',947,765,function(){
     if(f('i_fuga'))return say('sigurd>Gli altri a poppa. Io tengo la prua finché siete tutti a bordo.');
     say(f('i_nascosto')?'sigurd>Ti ho perso alla curva. Ho rivisto Fionn solo sopra i gradoni.':'sigurd>Da questa riva la cappella sembra attaccata al tumulo.');
   });
   h('sassi','Tre sassi',338,697,210,113,function(){
     say(f('i_fuga')?'Sono spariti. Il mare copre la strada che andava al muro.':'Tre sassi bianchi allineati sulla ghiaia. L’acqua non li ha ancora coperti.');
   });
   h('scafo','Barca del pescatore',340,540,455,182,function(){
     if(!f('i_fuga'))return say('Una pietra per lato. La barca non si muove.');
     say('voce>Vogliamo quello che Astrid ha lasciato!|La conoscevi?|voce>Il ragazzo non capisce cosa porta!|sigurd>Einar! In acqua!','i_mare');
   });
   if(f('i_fuga')){
     n('fionn',1135,738,'fionn>Uno è rimasto a sorvegliare lo scafo. Gli altri scendono.');
     n('yrsa',1300,755,'yrsa>Spingete tutti insieme!');
     n('aila',169,751,'aila>Ho preso i remi. Togli i cunei!');
   }
 });
islandSite6('i_muro','nicchia',628,'yrsa>Tra quelle pietre sottili ce n’è una quadrata. Sembra un tappo.',
 function(){
   islandWool6(1097);
   n('yrsa',440,820,function(){
     if(!f('i_nicchia'))return say('yrsa>Quella quadrata. Se non la sposti tu, lo faccio io.');
     say('Qui qualcuno stendeva la lana, riparava le reti. Qualcuno viveva qui.|Se pensiamo che tutto servisse al mistero, trasformiamo ogni ciotola in una prova.|aila>Stai davvero migliorando.|fionn>Fermatelo.');
   });
   pickup('i_nicchia','filo',59,'nicchia','Lastra del muro basso',632,420,236,190,function(){
     mark('i_nicchia','Il filo azzurro era fuori dal tumulo, in una nicchia norrena.');
     give('filo');
     say('yrsa>Qui sotto c’è della lana!|aila>Yrsa, non…|yrsa>Scusa.|n>Lana scura. Sul bordo un filo azzurro, cucito male. Einar rivide il mantello di Astrid appeso alla porta.|Mia madre odiava rifare quello che per lei andava già bene. È suo.|aila>Riconosci un bordo. E hai già deciso cosa vuoi vedere.|aila>Segna dove l’abbiamo trovato sulla pianta. Oppure guarda il muro dalla cappella.');
   });
   h('buche','Buche nel terreno',856,710,216,119,function(){
     if(f('i_casa'))return say('yrsa>La porta era qui. Siete tutti invitati.');
     ask('Quattro buche a distanza regolare.',[
       ['Riproduci il Marchio.',answer('Se unisco i punti ottengo un rettangolo. Dove sarebbe il cerchio?')],
       ['Immagina i pali e una porta.',earn('i_casa','yrsa>Qui avrei messo il telaio.|aila>Così lontano dalla luce?|yrsa>Il tuo lo metti dove vuoi. Questa casa è mia.',null,'Quattro buche nel terreno. Qui qualcuno viveva e riparava reti.')]
     ]);
   });
 });
islandSite6('i_cappella','cappella',744,'yrsa>Qui! Tre linee e un cerchio spezzato sotto la croce.',
 function(){
   islandWool6(1302);
   n('yrsa',533,802,function(){
     say(f('v8Reuse')?'Anche la cappella sulla salita usava pietre più antiche. Leif mi ha mostrato come riconoscerle.':'yrsa>Se Aila incontrasse Thor col martello, direbbe che potrebbe essere un fabbro alto.|aila>Se non l’ho mai visto prima, sì.');
   });
   h('croce','Croce della cappella',1080,472,208,198,function(){
     if(f('i_croce'))return say('Segno parziale sotto la croce. Possibile somiglianza.');
     // A pre-8.0.1 save may have paused while choosing the old response.
     // Honour the exact words and carry the copy into the same tracing.
     if(restoringChoice)return ask('La linea in basso è più corta.',[
       ['Scrivi «Lo stesso Marchio».',answer('aila>Allora finiscilo sulla roccia.|Non posso inventare il pezzo che manca.|aila>E sulla tavoletta puoi?')],
       ['Copia soltanto ciò che si vede.',function(){start801('cross');}]
     ]);
     start801('cross');
   });
   h('profilo','Vista dalla cappella',287,278,474,216,function(){
     if(!f('i_nicchia'))return say('Il muro basso segue la costa. La bocca del tumulo guarda i gradoni.');
     if(f('i_origine'))return say('La lana viene da fuori. La soglia è più in alto.');
     U.anchor=[730,850];
     ask('Da quale struttura viene la lana?',[
       ['Attribuisci la lana al tumulo.',answer('aila>Guarda lo spazio fra le pietre. Da qui ci passerebbe una barca.')],
       ['Dal muro lungo il mare.',earn('i_origine','Il muro corre lungo il mare. Non fa parte del tumulo.|aila>Giusto. La lana viene da fuori.',null,'Lana nel muro norreno. Due edifici vicini, di epoche diverse.')]
     ]);
   });
   building[building.length-1].overlay72=true;
 });
islandSite6('i_riparo','riparo',733,'fionn>Giù la testa. Dimmi quando ricompare la barca.',
 function(){
   n('fionn',495,758,function(){
     if(!f('i_fuga')){
       if(f('i_nascosto'))return say('fionn>Nel tratto fra i due massi nessuno ci vede dal mare.');
       ask('Da dove scompari alla vista di Sigurd?',[
         ['Sulla cresta contro il cielo.',answer('sigurd>Ti vedo anche se chiudo un occhio!')],
         ['Abbassati fra i due massi.',earn('i_nascosto','n>La prua sparì. Anche la testa di Sigurd.|fionn>Adesso, se io fossi una pecora, questo sarebbe il posto perfetto.',null,'Fra i massi del riparo siamo invisibili dalla conca.')]
       ]);
       return;
     }
     if(f('i_varco'))return say('fionn>Ora! Giù alla conca.');
     ask(f('i_nascosto')?'La guardia si volta verso i gradoni.':'Fra i massi ci vedrà solo se si gira.',[
       ['Corri lungo la cresta.',answer('n>Una testa spuntò sulla spiaggia. Fionn tirò giù Einar prima che l’uomo alzasse gli occhi.')],
       ['Scendi dietro i massi al cenno di Fionn.',function(){
         mark('i_varco');
         if(f('i_nascosto')){
           mark('i_guardia','Il quarto uomo sorvegliava lo scafo. Gli altri erano saliti verso la camera.');
           return say('fionn>Tre in alto. Il quarto sorveglia lo scafo. Adesso!');
         }
         say('n>Fionn li guidò uno per volta. Quando toccò a Einar, il sentiero era già vuoto.');
       }]
     ]);
   });
   h('spiraglio','Spiraglio tra le rocce',936,373,340,249,function(){
     say(f('i_fuga')?'Un uomo guarda in alto a ogni richiamo dei compagni.':'Vedo la barca. Se mi abbasso di un palmo, la perdo di vista.');
   });
 });
islandSite6('i_gradoni','gradoni',744,'n>Gli uccelli salirono insieme. Per un momento il mare si aprì sotto i loro piedi.',
 function(){
   n('fionn',399,757,'fionn>Il riparo è subito sotto di noi. Segui i gradini che scendono.');
   h('solco','Solco chiaro',913,510,349,195,function(){
     mark('i_solco','Un solco nel muschio arriva alla soglia del tumulo.');
     say(f('i_fibra')?'Il solco arriva proprio al punto in cui Aila ha raccolto la fibra.':'Una striscia di muschio strappato. Qualcosa è stato trascinato fino alla soglia.');
   });
   h('vedetta','Linea della costa',737,330,535,238,function(){
     if(f('i_fuga'))return say('Non si vedono più i tre sassi. Anche il sentiero basso è sott’acqua.');
     mark('i_vedetta','Dal nord si vedono le due uscite e una vela scura.');
     say('Tre punti bianchi alla conca. La via bassa è ancora asciutta.|fionn>Più fuori. Quella vela scura è più vicina di prima.');
   });
 });
islandSite6('i_soglia','soglia',724,'n>Fra le zolle si apriva un passaggio. Ne usciva un’aria fredda, che sapeva di terra e di pietra.',
 function(){
   n('aila',355,750,function(){
     if(f('i_fuga'))return say('aila>La via bassa è sommersa. Ai gradoni o alla cappella, poi al riparo.');
     if(!f('i_nicchia'))return say('aila>Il muro corre nella stessa direzione del tumulo? Andiamo a vedere.');
     if(!f('i_croce'))return say('aila>Mi manca il segno alla cappella. Torniamo a guardarlo?');
     say('aila>Possiamo entrare e guardare. Prima di andare in fondo, decidiamo insieme.');
   });
   h('fibra','Traccia nel muschio',1052,680,284,136,function(){
     if(f('i_fibra'))return say('Una cassa? Quando?|sigurd>Non un anno fa. Qui sarebbe ricresciuto.');
     mark('i_fibra','Una fibra al termine del solco. Aila la confronta con la lana.');
     say((f('i_solco')?'È il solco che abbiamo visto dall’alto.|':'')+'n>Una corda aveva lasciato un solco chiaro nel muschio. Sotto, un’impronta rettangolare.|n>Aila raccolse una fibra rimasta sulla pietra. L’avrebbe confrontata con la lana.');
   });
   if(!f('i_fuga'))h('tumulo','Ingresso del tumulo',537,406,221,248,function(){enter('sotto');});
 });

// Returning to the nets must not repeat the chapter's inventory reset.
scene('i_reti',11,'porto',562,'',scenes.partenza.tasks,scenes.partenza.setup);
weather.i_reti=weather.partenza;
scene('i_costa',11,'pietre',685,'',scenes.partenza.tasks,function(){
  islandLinks6([['i_reti','Reti'],['i_rimessa','Dietro la rimessa']]);
  n('yrsa',960,749,function(){
    if(f('i_ascolto'))return say('yrsa>Due viaggi, una traversata. Tutti guardano la barca. Io ascolto il molo.');
    mark('i_ascolto','Yrsa ha sentito parlare di due viaggi di Astrid. Olaf ne ammette uno.');
    say('yrsa>Tu conti i viaggi di tua madre. Io conto quanti possiamo farne noi prima che qualcuno si accorga che manchiamo.');
  });
  h('vento','Cresta delle onde',279,387,342,216,earn('i_vento8','Le creste si spezzano verso est. Al ritorno ci sarà mare di traverso.'));
});
scene('i_rimessa',11,'porto',733,'',scenes.partenza.tasks,function(){
  islandLinks6([['i_reti','Reti'],['i_costa','Costa']]);
  pickup('i_lana','pezza',112,'pezza','Cesto delle reti',1269,474,208,158,function(){
    mark('i_lana');give('pezza');
    say('Una pezza di lana. Ci posso avvolgere un sasso della stessa misura del frammento.');
  });
  n('leif',996,769,function(){
    if(f('i_leif'))return say('leif>Quello che ti ho chiesto resta fra noi.');
    if(!f('i_patto')||!f('falso'))return say('leif>Passa quando gli altri avranno finito coi remi. Da solo.');
    ask('Prima dell’alba Leif ti ferma. Sei solo.',[
      ['Non sto facendo niente.',answer('leif>Cinque ragazzi. Tre giorni a mentire molto male. Ora proviamo con la verità.')],
      ['Se uno vuole tornare, torniamo tutti.',earn('i_leif','leif>Se il cielo cambia prima di mezzogiorno, tornate. Se trovate uomini, non fate gli eroi.|leif>Se trovi qualcosa che sembra di Astrid, ricordati che sembrare non è essere.|Quindi ci lasci andare?|leif>Sto fallendo nel fermarvi senza svegliare mezza Casa.|leif>Einar. Portami indietro Sigurd.|Non è più importante degli altri.|leif>No. È più mio.',null,'Leif mi ha chiesto di riportargli Sigurd. Non l’ho detto agli altri.')]
    ]);
  });
});
weather.i_rimessa=weather.partenza;
weather.i_costa={room:'pietre',wind:-2,sea:2,tone:'night'};
scene('i_imbarco',11,'ponte',744,'sigurd>Cinque a bordo. Einar, guarda a prua.',[
 ['','Cinque remi, cinque voci','Raggiungi la prua per salpare.']
],function(){
  n('yrsa',301,832,'yrsa>La prossima canzone comincia con cinque. Davvero.');
  n('fionn',504,835,'fionn>Ho preso decisioni peggiori con meno motivi.');
  n('aila',963,836,f('i_vento8')?'aila>Le creste si rompevano verso est. Se cambiano verso, giriamo anche noi.':'aila>Al primo cambio del vento, torniamo.');
  n('sigurd',1158,832,'sigurd>Se il tempo cambia, torno anche se tu resti seduto sulle pietre.|Non mi lasceresti.|sigurd>Ti carico sulla barca.');
  h('prua','Prua',743,475,205,209,function(){
    mark('i_cinque');say('n>La costa si abbassò fino a diventare una striscia di terra dietro la schiena di Fionn.','isola');
  });
});
weather.i_imbarco={room:'ponte',sea:2,wind:-1,tone:'blue'};
scene('i_eco',12,'ecoisola',474,
 'eco>Calore sulla guancia sinistra. Fumo in gola. Il viso in basso, di traverso.|eco>Una mano spinge in avanti e in giù. Una voce in latino. …man…',
 [['','Chi mi sta chiamando?','Segui la mano o la voce di Sigurd.']],function(){
   function returnFromEcho(hand){
     if(hand)mark('i_profondo');
     say((hand?'La mano spinge. Non vedo cosa c’è dietro.|':'')+'Spegni il fuoco!|sigurd>Einar, guardami. Dove sei?','sotto');
   }
   h('mano','La mano',750,640,1500,720,function(){returnFromEcho(true);});
   h('voce','La voce',750,140,1500,280,function(){returnFromEcho(false);});
 });
weather.i_eco={room:'ecoisola',echo:1};
directionData.i_eco={mood:'dread',stage:'close'};
scene('i_mare',13,'ponte',703,'n>Nella pioggia Einar perse il conto del tempo. Vide un’insenatura. Aila virò.',[
 ['','Riparo dalla burrasca','Tocca la lingua di roccia a destra della prua.']
],function(){
  n('aila',932,752,'aila>Non possiamo tenerli dietro ancora per molto.');
  n('sigurd',1176,737,'sigurd>Ci stanno tagliando.|aila>Se continuiamo così ci incontrano prima della costa.');
  n('fionn',307,753,function(){
    say(f('i_guardia')?'fionn>Quattro, come alla conca. Quello di vedetta è al timone.':'fionn>Una barca dietro di noi. Non riesco a contarli.');
  });
  n('yrsa',509,762,'yrsa>Se la chiglia tocca, spingo col remo.');
  h('cala','Insenatura',1340,466,312,186,function(){
    say('sigurd>A terra. Se restiamo qui ci raggiungono in acqua.','i_cala');
  });
  // Einar calls the inlet from his place at the oar.
  building[building.length-1].overlay72=true;
});
// The fog plate of chapter 6 under a storm wash. See casaBackdrop74.
weather.i_mare={room:'ponte',rain:3,wind:-3,sea:3,tone:'night'};
directionData.i_mare={stage:'crossing',mood:'alert'};
// One beach and two optional close-ups. The 7.3 scene keys remain valid
// for saved games and for the scene reviewer. Either clue may come first.
function islandDetail74(id,flag,name,prompt,look){
 scene(id,13,'tempesta',788,'',[
   [flag,prompt,'Tocca il dettaglio al centro della vista.'],
   ['','Torna alla cala','Torna alla barca rossa e scruta il largo.']
 ],function(){
   h('guarda',name,750,488,1350,655,look);
   building[building.length-1].overlay72=true;
   islandLinks6([['i_cala','Torna alla cala']]);
   if(!U.selected)building[building.length-1].overlay72=true;
 });
}
scene('i_cala',13,'tempesta',788,'',[
 ['','Da dove possiamo ripartire?','Esamina gli scogli e la corrente, oppure scruta il largo per cercare gli inseguitori.']
],function(){
 function watch(){
   if(f('i_distanza')&&f('i_corrente'))mark('i_parata');
   say((f('i_parata')?'Due passi al canale. Otto agli scogli. Se li attiro laggiù…|':'')+
     'sigurd>Quello scafo scuro. È la stessa barca.|Sta attraccando. Aila, resta alla barca.','tempesta');
 }
 function rock(){enter('i_affiora');}
 function tide(){enter('i_canale');}
 islandLinks6([['i_affiora',f('i_distanza')?'Otto passi':'Affioramento',rock],
               ['i_canale',f('i_corrente')?'Risacca':'Canale',tide]]);
 building.forEach(function(q){if(q.trail)q.overlay72=true;});
 h('guarda','La nostra barca',222,539,325,186,'Il nodo trattiene la prua. Se taglio la cima adesso la barca ci sfuggirà.');
 h('scogli','Rocce a sinistra',249,309,393,173,rock);
 h('corrente','Canale scuro',827,468,309,190,tide);
 n('aila',1062,745,'aila>Quando l’onda si ritira, la poppa gira intorno alla roccia.');
 n('sigurd',518,762,'sigurd>Devo poter vedere il largo. Potrebbero averci seguiti.');
 h('scafo','Scruta il largo',1263,272,323,131,watch);
 building[building.length-1].trail=true;
});
['i_cala','i_affiora','i_canale'].forEach(function(id){
 directionData[id]={stage:'open',mood:'uneasy'};
 weather[id]=weather.tempesta;
});
islandDetail74('i_affiora','i_distanza','Rocce a sinistra','Quanto distano le rocce?',function(){
 if(!f('i_distanza'))mark('i_distanza','Le rocce sopra la nostra barca sono lontane dal canale.');
 say('Otto passi dalle rocce all’acqua. Anche una lancia non arriva fin lì.');
});
islandDetail74('i_canale','i_corrente','Canale scuro','In che direzione va la schiuma?',function(){
 if(!f('i_corrente'))mark('i_corrente','La risacca solleva la prua e spinge la poppa di lato.');
 say('La schiuma torna verso la roccia, poi esce di lato. Se allento la cima la prua si alzerà.');
});
scene('i_lama',13,'duello',740,
 'n>Sigurd spinse la spada avanti. Un piccolo respiro di sorpresa.',
 [['','Un istante','Tocca la scena per continuare.']],function(){
   h('istante','Il respiro',750,500,1500,1000,function(){
     mark('i_morto','Sigurd ha ucciso l’uomo che mi teneva per la tunica.');
     enter('i_silenzio');
   });
 });
directionData.i_lama={stage:'close',mood:'dread'};
scene('i_silenzio',13,'arvid',741,
 'n>L’uomo cadde.|yrsa>Lascia!',
 [['','La mano è ancora stretta','Osserva la fibbia o scegli di tornare verso la barca.']],function(){
   h('fibbia','La fibbia',1145,638,692,585,function(){
     ask('La fibbia brilla sulla ghiaia.',[
       ['Allunga una mano.',function(){
         mark('i_fibbia');
         say('aila>No.|Potrei sapere…|aila>Vuoi una risposta così tanto che qualunque cosa vedrai diventerà quella risposta.|n>Einar ritrasse la mano. Dietro di lui la risacca trascinava via i ciottoli.','tempesta');
       }],
       ['Lasciala dov’è. Cerca la cima.',function(){
         mark('i_rinuncia');
         say('n>La presa dell’uomo si era aperta. Quella di Sigurd era ancora chiusa.','tempesta');
       }]
     ]);
   });
   h('mare','Torna alla barca',382,596,761,713,function(){
     mark('i_rinuncia');
     say('n>La presa dell’uomo si era aperta. Quella di Sigurd era ancora chiusa.','tempesta');
   });
 });
directionData.i_silenzio={stage:'close',mood:'grief'};
actorCues['1/lancioIsola']='lancioIsola';
actorCues['1/spallaIsola']='spallaIsola';

// Aila inks in each discovered connection. The crossed-out stretch and the
// three submerged stones are consequences of the same persistent event.
function islandChart6(){
 var table=islandPlaces6,loc=f('i_mappaDa'),test=f('i_nicchia')&&!f('i_origine');
 box(0,0,1500,1000,0,'#061b2bc2');
 box(106,145,1288,736,20,'#eadcbb','#a05b37',5);
 box(125,161,1250,701,13,null,'#86583985',2);
 txt('Pianta di Aila',205,222,38,'#702714','book','left',308);
 line([230,290,223,362,239,345,230,290,249,331,230,290],ink,3);txt('N',230,269,25,ink);
 poly([282,448,369,331,330,274,471,258,678,263,859,194,996,256,1136,364,1248,346,
   1301,577,1198,730,878,744,679,713,587,661,494,681,410,599,380,491],
   '#c6bc7e70','#806239a1',3);
 var known={};
 function visited(id){return id===loc||f('i_visto_'+id)||id==='sotto'&&f('i_interno');}
 Object.keys(table).forEach(function(k){
   if(!visited(k))return;
   known[k]=true;
   var p=table[k];
   islandRoutes6[k].forEach(function(other){
     if(visited(other)&&other<k)return;
     var q=table[other];known[other]=true;
     var wet=f('i_fuga')&&(k==='i_conca'&&other==='i_muro'||k==='i_muro'&&other==='i_conca');
     line([p[1],p[2],q[1],q[2]],wet?'#397581':visited(other)?'#5b432f':'#866b4d7e',wet?13:4);
     if(wet)line([936,549,993,599,958,569,988,541,940,593],'#712e22',4);
   });
 });
 Object.keys(table).forEach(function(k){
   var p=table[k],x=p[1],y=p[2];
   if(!known[k]&&!(test&&['i_muro','i_soglia','i_cappella'].includes(k)))return;
   var candidate=test&&['i_muro','i_soglia','i_cappella'].includes(k);
   box(x-97,y-29,194,58,14,loc===k?'#143549':candidate?'#fff0c9':'#eadcbb',candidate?'#b26137':'#765033',candidate?4:2);
   txt(p[0],x,y,26,loc===k?cream:visited(k)?ink:'#71593a','book','center',180);
   if(f('i_origine')&&k==='i_muro'||test&&k===f('i_punto'))icon('filo',x+119,y-25,58);
 });
 if(f('i_nascosto'))line([478,559,465,535,506,552,473,548,472,514],'#964220',4);
 txt(f('i_fuga')?'La via bassa è sommersa.':test?'Segna dove hai trovato la lana.':
  f('i_origine')?'La lana era nella nicchia.':'Einar conta i passi. Aila traccia le vie.',178,770,29,ink,'italic','left',1080);
 islandSign6('Ripiega la pianta',750,825,410);
}
function islandSign6(t,x,y,w){
 box(x-w/2,y-35,w,70,14,'#0b2436f5','#d7b477',2);
 txt(t,x,y,31,cream,'book','center',w-32);
}
function islandBefore6(){
 islandGround74();
 // The first close-up stays on the hand and buckle. Only when Einar
 // goes back to Sigurd do we see the two friends in the same frame.
 if(S.id==='i_silenzio')draw('img','arvid',-884,-659,2488,1659);
 if(S.id==='i_conca'){
   if(!f('i_fuga')){
     [[291,706,56],[344,695,47],[390,688,38]].forEach(function(p){
       oval(p[0],p[1]+p[2]*.28,p[2]*.54,p[2]*.13,'#0e08066e');
       icon('sasso',p[0],p[1],p[2]);
     });
   }else{
     poly([0,567,166,592,425,634,542,662,557,688,468,716,297,711,123,748,0,739],'#12455ba0');
     line([0,739,123,748,297,711,468,716,557,688,542,662],'#d3eef083',5);
   }
 }
 if(S.id==='i_muro'){
   [[790,697],[852,672],[942,702],[875,736]].forEach(function(p){
     oval(p[0],p[1],16,8,'#3f2a24bc','#b49a7f',2);
   });
   if(f('i_casa'))line([790,697,852,672,942,702,875,736,790,697],'#fcda9588',3);
 }
 if(S.id==='sotto'){
   if(!f('i_taglio')&&!f('i_gancio')){
     for(var layer=0;layer<7;layer++)oval(225,565,321-24*layer,160-11*layer,'#0e0a092d');
     if(f('i_alto'))poly([199,410,70,576,430,537],'#ffc98d50');
   }else{
     oval(237,633,193,51,'#f3c87825');
     line([97,607,220,597,343,589,455,581],'#fed28cbb',4);
     icon('lume',96,672,94);
     if(f('i_gancio')){
       wool74();
       txt('MA ·',232,528,33,'#f9d496','book');
     }
   }
 }
 if(S.id==='tempesta'&&f('i_lancio')&&!(U.talk&&sceneCue()==='lancioIsola'&&U.talk.index===0)){
   var v=!S.still6&&sceneCue()==='lancioIsola'&&U.talk.index===1?cueEase(cueElapsed(),0,570):1;
   // Land on the turf above the rocks, clear of Fionn at the boat.
   icon('esca',S.x+(220-S.x)*v,548-283*v-144*Math.sin(Math.PI*v),67-29*v);
 }
}
function islandAfter6(){
 if(page().ch<11||page().ch>13)return;
 if(S.id==='i_mappa'){islandChart6();return;}
 islandDetailView74();
 if(islandPlate75()==='arvid')scenePic('arvid');
 if(U.talk||U.choices)return;
 places().forEach(function(q){
   if(q.trail||q.id==='pianta')islandSign6(q.title,q.mx,q.my,q.w-4);
 });
}
actorCues['1/trattaIsola']='trattaIsola';

// The prow splits the visible water into two narrow strips. The spray follows
// the existing scene clock so pause and reduced motion also hold the waves.
(function(drawWeather){
 atmosphere=function(front){
   drawWeather(front);
   if(front||S.room!=='ponte'||(S.id!=='i_imbarco'&&S.id!=='i_mare'))return;
   var cue=weather[S.id],t=(U.perform||0)*.001;
   for(var side=0;side<2;side++)for(var i=0;i<6;i++){
     var angle=(i*2.39+side*1.6)+t*(.9+.3*cue.sea);
     var x=62+side*833+100*i+19*Math.cos(angle);
     // On the fog plate only a narrow band of water shows between the
     // horizon and the gunwale.
     var y=(S.id==='i_mare'?523:435)+((i*31+side*17)%(S.id==='i_mare'?29:94))+6*Math.sin(angle);
     var width=15+cue.sea*4+10*Math.cos(angle);
     line([x-width,y+2,x-4,y-2,x+width,y+Math.sin(angle)*3],'#cff9ff69',2);
   }
 };
 atmosphere.cueFor=drawWeather.cueFor;
})(atmosphere);
