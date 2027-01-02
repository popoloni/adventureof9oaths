// Volume VII. Retain the playable rescue, its exact passenger state and
// the seated ending. Every other change of location follows a story event.
;(function(){
 function view(ch,o){
   switch(ch){
    case 0:return 'corrieri';
    case 1:return o.c01s4?'kirkwall':'coro';
    case 2:return 'pietruzze';
    case 3:return o.c03s4?'turni':o.c03s2?'peso':o.c03s0?'bordo':'merluzzo';
    case 4:return !o.c04s0?'uscio':o.c04s3?'borsa':'sedie';
    case 5:return o.c05s0&&!o.c05s1?'bozzello':'goccia';
    case 6:return o.c06s0&&!o.c06s3?'lettera':'lingua';
    case 7:return 'sigillaio';
    case 8:return o.c08s1&&!o.c08s3?'liste':'consiglio';
    case 9:return o.c09s0&&!o.c09s2?'traghetto':'mercato';
    case 10:return o.c10s0?'turni':'mercato';
    case 11:return o.c11s4?'kirkwall':o.c11s3?'depositi':o.c11s1?'infermeria':o.c11s0?'camere':'grano';
    case 12:return '';
    case 13:return o.c13s4?'gelate':o.c13s2?'varco':o.c13s1?'forte':'fumo';
    case 14:return o.c14s2&&!o.c14s3?'salve':o.c14s4&&!o.c14s5&&voice()!=='lucius'?'mantello':'mugnaio';
    case 15:return o.c15s4?'campo':'pozza';
    case 16:return 'assemblea';
    case 17:return 'tavolo';
    case 18:return o.c18s4?'rimessa':o.c18s3?'cucina':o.c18s2?'cortile':o.c18s0?'difesa':'consiglio';
    case 19:return o.c19s0?'':'otryg';
   }
 }
 var plan={
  view:view,shared:['cortile','porto'],
  details:['bordo','borsa','bozzello','lettera','liste','traghetto','difesa','cucina','mantello'],
  scales:{coro:.91,pietruzze:1.04,goccia:1.06,lingua:.92,sedie:1.12,uscio:1.12,turni:1.05,pozza:.9,mercato:.9,assemblea:.95},
  talkAt:{c07_einar:750,c07_astrid:742,c17_aila:575,c10_edric:1184,c10_aila:377,c10_fionn:879},
  approach:{c00s0:555,c00x0:859,c07s0:785,c07s1:1068,c17s0:906,c17x0:877},
  cast:{
   corrieri:[1172],otryg:[438,968],merluzzo:[443,185,701,889],coro:[560,820],kirkwall:[506,1335,780],pietruzze:[734,968,1276,281],
   peso:[431,167,676,925],turni:[428,1037,1381,217],uscio:[689,975,1201,475],
   sedie:[568,227,1022,794],goccia:[476,723],lingua:[623,951],sigillaio:[953,177,414,1344],
   consiglio:[474,180,1120,1350],mercato:[351,1100,847],grano:[794,513,1037],
   camere:[577,284,1036],infermeria:[713,391,1003],depositi:[699,1008,325],
   fumo:[576,826,1233,394],forte:[561,864,1235,254],salve:[558,271,957,1263],gelate:[529,255,876,1238],get varco(){return f('c13s3')?[596,1311,860,205]:[576,772,1233,394];},mugnaio:[742,430,980,203],
   pozza:[667,941],campo:[533,978],assemblea:[775,982,567,1345],
   tavolo:[849,158,409,1095],cortile:[506,0,0,1025],rimessa:[655,0,966,0]
  },
  points:{
   c00s0:[260,616,433,165],c00s1:[712,613,408,176],c00s2:[243,497,254,175],c00s3:[495,596,240,172],c00s5:[742,621,397,151],c00x0:[1019,574,244,142],
   c01s5:[225,488,438,414],c01s0:[555,667,201,253],c01s1:[1113,670,406,262],c01s3:[1250,735,436,219],c01s4:[1412,737,137,313],
   c02s0:[601,488,219,207],c02s1:[1163,433,319,126],c02s3:[1139,438,335,140],
   c03s0:[1307,523,380,531],c03s1:[1266,345,346,322],c03s2:[721,605,870,505],c03s5:[1247,479,339,199],
   c04s0:[227,476,425,665],c04s4:[655,672,445,313],c04s5:[988,829,563,314],c04x0:[1257,481,421,299],
   c05s0:[708,254,264,346],c05s1:[826,421,261,231],c05s3:[953,713,223,174],c05s5:[1288,693,291,141],c05x0:[149,560,270,462],
   c06s0:[465,534,480,215],c06s1:[1012,582,334,281],c06s2:[762,465,349,315],c06s3:[793,581,875,554],c06x0:[1310,479,364,376],
   c07s0:[571,422,210,136],c07s1:[842,424,223,144],c07s3:[1316,324,329,197],
   c08s2:[636,571,955,462],c08s3:[1351,636,285,279],
   c09s0:[104,394,161,205],c09s1:[791,579,918,537],c09s2:[1099,642,441,396],c09s5:[552,632,319,155],c09x0:[1212,405,294,329],
   c10s0:[539,626,222,193],c10s1:[897,486,226,194],c10s3:[1268,483,303,221],c10x0:[196,720,256,230],
   c11s0:[1265,296,440,341],c11s1:[826,465,455,542],c11s2:[1373,290,196,397],c11s3:[1231,247,154,289],c11s4:[704,452,823,414],
   c12s0:[728,351,511,148],c12s1:[733,388,513,110],c13s0:[246,753,454,236],c13s1:[1016,595,355,274],c13s3:[1351,457,277,431],c13x0:[789,852,353,184],
   c14s0:[1262,515,281,163],c14s3:[888,352,237,283],c14s5:[741,530,962,552],c14x0:[359,478,286,187],
   c15s0:[237,850,434,222],c15s2:[966,603,165,240],c15s3:[1181,370,431,237],c15s4:[243,293,408,219],c15x0:[287,462,511,273],
   c16s0:[367,402,158,110],c16s1:[349,491,378,205],c16s2:[1179,439,353,254],c16x0:[435,873,447,159],
   c17s0:[720,546,833,168],c17s1:[1274,566,178,132],c17x0:[902,422,996,135],
   c18s1:[1058,642,244,283],c18s2:[1366,668,252,239],c18s4:[790,504,680,626],c18x0:[749,538,428,185],
   c19x0:[1146,543,251,197],c19s0:[731,536,456,211]
  },
  adjust:function(group){
    if(S.id!=='c15')return;
    group.forEach(function(q){
      if(q.id!=='mast-man'&&q.id!=='c15s3')return;
      q.mx=q.id==='mast-man'?1216:1172;q.my=368;
      q.x=q.mx-q.w/2;q.y=q.my-q.h/2;q.px=939;
    });
  },
  visible:function(k,v){
    if(k==='c04x0')return v==='borsa';
    if(k==='c05x0')return v==='goccia';
    if(k==='c06x0')return v==='lingua';
    if(k==='c09x0')return v==='mercato';
    if(k==='c10x0')return v==='turni';
    if(k==='c13x0')return v==='fumo';
    if(k==='c17x0')return v==='tavolo';
    if(k==='c18x0')return v==='consiglio';
    return true;
  },
  paint:function(v,o,c){
    if(v==='kirkwall'&&o.c01s5){
      ['yue','shen','edric','einar'].forEach(function(who,j){
        actBody(who,524+j*201,800+30*(j%2),342,-1,0,false,false,actorSeed(who),false);
      });
    }
    if(v==='pozza'){
      draw('save');draw('move',560,26);draw('scale',.8,.8);arrivingBoat();draw('restore');
    }
    if(v==='corrieri'&&o.c00s1){
      if(!o.c00s2)icon('itemc00s2',243,495,164);
      if(!o.c00s3)icon('itemc00s3',487,580,164);
    }
    if(v==='pietruzze'&&!o.c02s0)icon('sacca',590,476,126);
    if(v==='goccia'&&!S.still6){
      var t=((U.perform||0)%1860)/1860;
      line([705,234+205*t*t,705,244+205*t*t],'#cde9ffb5',4);
    }
    if(v==='mercato'&&(c===9&&o.c09s2||c===10&&!o.c10s0))icon('carta',539,626,186);
    if(v==='depositi'&&o.c11s4)guide74(229,556,976);
    if(v==='fumo')scenes7.caption('IV',1012,603,101);
    if(v==='salve')icon('carta',888,352,147);
    if(v==='consiglio'&&c===18)icon('mappa',763,554,205);
    if(v==='cortile')for(var i=0;i<2;i++)actBody('ragazzo',683+137*i,746+46*(i%2),211+(i%2)*12,1,0,false,false,24+i,false);
    if(v==='tavolo'&&o.c17s2)icon('itemc17s2',760,563,221);
    
  },
  hints:{
   c00s0:['Tocca la custodia di cuoio accanto ai rotoli.','Touch the leather case by the scrolls.'],
   c00s1:['Apri il registro al centro del tavolo.','Consult the open register in the middle of the desk.'],
   c00s2:['La lettera di Astrid è chiusa con la cera rossa.','Astrid’s letter has a red seal.'],
   c00s3:['La copia di Yue porta il segno del drago.','Yue’s copy bears the dragon mark.'],
   c00s5:['Seleziona la cronologia e annotala sul registro aperto.','Select the chronology and enter it in the open ledger.'],
   c01s0:['Tocca il guanto sulla mano di Sigurd.','Touch the glove on Sigurd’s hand.'],
   c01s1:['La promessa riguarda il cantiere. Esamina la trincea a destra.','The promise concerns the works. Examine the trench on the right.'],
   c01s3:['Segui la corda tesa fino al paletto in primo piano.','Follow the taut line to the stake in front.'],
   c01s4:['Prendi come riferimento il paletto più vicino a destra.','Start from the nearest stake on the right.'],
   c02s0:['L’involto piccolo è nella cassa del Mar Nero.','The small packet is inside the Black Sea chest.'],
   c02s1:['I tre sassi sono allineati sotto la finestra.','The three stones lie in a row under the window.'],
   c02s3:['Tocca i sassi sul davanzale per confrontarli.','Touch the stones on the sill to compare them.'],
   c03s0:['Fai liberare la lastra sotto le ceste a destra.','Clear the slab under the baskets on the right.'],
   c03s1:['Raccogli l’acqua sulla destra della lastra.','Collect water on the right of the slab.'],
   c03s2:['Scegli l’acqua e bagna l’incisione sul bordo.','Select the water and wet the mark along the edge.'],
   c03s5:['Il registro del Vallo è quello a destra, chiuso.','The Wall register is the closed one on the right.'],
   c04s4:['La borsa di cuoio è fra il bastone e la ciotola.','The leather bag is between the walking stick and the bowl.'],
   c04s5:['Segui i punti lungo l’orlo del tessuto.','Follow the stitches along the edge of the cloth.'],
   c05s0:['Guarda in alto, sopra la botte che raccoglie le gocce.','Look up, above the dripping barrel.'],
   c05s1:['Controlla il piolo che sporge dal montante bagnato.','Inspect the peg sticking out of the wet upright.'],
   c05s3:['Prendi la cordicella dalla cassetta accanto alla botte.','Take the cord from the box beside the barrel.'],
   c05s5:['Tocca lo straccio sotto il battente a destra.','Touch the rag beneath the door on the right.'],
   c06s0:['Fermati sullo sperone che si allunga nel mare.','Stop on the rock that juts out to sea.'],
   c06s1:['Sfila la lettera piegata dalla custodia.','Pull the folded letter from its case.'],
   c06s2:['Usa la lettera sulle righe raschiate accanto alla piega.','Use the letter on the scraped lines beside the fold.'],
   c07s0:['Cerca il sigillo rosso sul banco.','Find the red seal on the workbench.'],
   c07s1:['L’atto datato è chiuso con la cera gialla.','The dated document is sealed with yellow wax.'],
   c07s3:['Confronta le impronte con gli strumenti a destra.','Compare the impressions with the tools on the right.'],
   c08s2:['Confronta le tre liste al centro del tavolo.','Compare the three lists in the middle.'],
   c08s3:['Il foglio a destra è ancora bianco.','The sheet on the right is still blank.'],
   c09s0:['Stacca il ritaglio dalla porta a sinistra.','Take the note from the door on the left.'],
   c09s1:['Metti il ritaglio sulla carta delle rotte.','Place the scrap on the chart of routes.'],
   c09s5:['Scrivi sul foglio aperto accanto alla porta.','Write on the unfolded sheet beside the door.'],
   c10s0:['Prendi la variante sul banco e portala ad Aila in archivio.','Take the variant from the stall to Aila in the archive.'],
   c10s1:['Prendi la copia accanto alla penna.','Take the copy beside the quill.'],
   c10s3:['Confronta la parola con il registro a destra.','Check the word against the register on the right.'],
   c11s0:['Le due strisce sono appese nel porto, a destra.','The two strips hang on the right at the harbour.'],
   c11s1:['Seleziona le strisce e segna il corridoio che porta ai letti.','Select the strips and mark the passage to the beds.'],
   c11s2:['I segni a destra sulla parete indicano gli arrivi.','The marks on the wall on the right show arrivals.'],
   c11s3:['Prendi la cima arrotolata accanto alla tavoletta.','Take the rope coiled beside the board.'],
   c11s4:['Usa la corda fra le due porte dei depositi.','Run the line between the two store doors.'],
   c13s0:['La coperta a terra sulla sinistra ha preso fuoco.','The blanket on the left has caught fire.'],
   c13s1:['Posa la cassa segnata IV, accanto all’arco.','Set down chest IV beside the arch.'],
   c13s3:['Cerca la fessura sotto la trave inclinata.','Look for the opening beneath the tilted beam.'],
   c14s0:['Il registro è sul tavolo accanto alla macina.','The book is on the table by the millstone.'],
   c14s3:['Leggi la lista accanto alla finestra, sopra le casse salve.','Read the list beside the window above the saved crates.'],
   c14s5:['Ripiega il mantello col foro di brace sulla panca.','Fold the cloak with the burn hole on the bench.'],
   c15s0:['Passa accanto alla pozza in basso a sinistra.','Pass the pool at the lower left.'],
   c15s2:['Tocca la spalla di Sigurd.','Touch Sigurd’s shoulder.'],
   c15s3:['Guarda a bordo, ai due lati dell’albero.','Look aboard, on both sides of the mast.'],
   c16s0:['Prendi il cerchio d’argento sul tavolo a sinistra.','Take the silver circlet on the left table.'],
   c16s1:['Seleziona la corona e posala davanti all’assemblea.','Select the circlet and lay it before the assembly.'],
   c16s2:['Apri il grande forziere a destra, sopra il palco.','Open the large chest at the right of the platform.'],
   c17s0:['Le assi larghe sono appoggiate sui cavalletti.','The broad boards rest on the trestles.'],
   c17s1:['Prendi il rocchetto a destra.','Take the spool on the right.'],
   c18s1:['Solleva il bordo della mappa accanto alle lettere.','Lift the map edge beside the letters.'],
   c18s2:['Le date sono sulle lettere a destra.','The dates are on the letters at right.'],
   c19s0:['Siediti sulle pietre accanto al pane.','Sit on the stones beside the bread.']
  },
  bridges:{
   c01s4:['Prima che riprendessero gli scavi, dal molo chiamarono Sigurd. Era arrivata la nave di Yue.','Before digging resumed, a call came from the quay for Sigurd. Yue’s ship had arrived.','kirkwall'],
   c03s4:['Lasciammo la pietra dov’era. Per confrontare i segni tornammo nella sala dei registri.','We left the stone where it lay. To compare the marks we went back to the record room.','turni'],
   c06s0:['Sul muretto Astrid appoggiò la custodia. Fra le carte spuntava un foglio piegato in quattro.','Astrid rested the case on the wall. A sheet folded in quarters showed between the papers.','lettera'],
   c11s0:['Aila doveva risalire dal porto alla Casa. Nelle vecchie camere i primi letti erano già occupati.','Aila had to climb from the harbour to the House. The first beds in the old rooms were already taken.','camere'],
   c11s3:['Aila si mise la corda in spalla. Doveva fissarla ai depositi. Anche al buio le famiglie dovevano poter trovare il pontile.','Aila shouldered the rope. She had to fasten it at the stores. The families had to be able to find the jetty even in the dark.','depositi'],
   c15s3:['Oltre la riva c’era ancora il campo dove ci allenavamo da ragazzi. Sigurd si avviò per primo.','Beyond the shore lay the field where we trained as boys. Sigurd set out first.','campo'],
   c18s2:['Dal cortile arrivò un ritornello. Riconobbi la voce di Yrsa fra quelle dei bambini.','A refrain drifted up from the yard. I recognised Yrsa’s voice among the children.','cortile'],
   c18s4:['Lasciai Lifolf ai fornelli. Sotto la Casa, nella rimessa, Sigurd era accanto alla barca di Leif.','I left Lifolf to his pots. In the shed below the House, Sigurd stood beside Leif’s boat.','rimessa']
  },
  caption:function(v){
   if(v==='telo')txt(caseL('Nessun segreto sopra il Thing','No secret above the Thing'),846,661,55,'#522b19','book','center',814);
  },
  still:function(k,i,d){
   if(k==='c01s0')return 'guanto';
   if(k==='c15s4')return 'campo';
   // These two dialogues have grown. The picture goes with the words, not
   // with the position of the line.
   if(k==='c11s4'&&/^Alla catena/.test(d.lines[i][1]))return 'catena';
   if(k==='c13s5'&&i>=2)return 'gelate';
   
   if(k==='c17s2'&&i===0)return 'legami';
   if(k==='c07s3')return 'torsten';
   if(k==='c10s5'&&i)return /srotolarono|Nessun segreto/.test(d.lines[i][1])?'telo':'ritiro';
   if(k==='c14s4'&&i===1)return 'acqua';
   if(k==='c13s0')return 'casse';
   if(k==='c12s3')return 'vicolo';
   if(k==='c11s5'&&i===0)return 'incolonnati';
  },
  items:['c00s2','c00s3','c00s4','c02s1','c03s1','c05s3','c06s1','c07s2','c09s0','c10s1','c11s0','c11s3','c16s0','c17s0','c17s1','c17s2'],
  regions:Array.from({length:16},function(_,i){return [256*(i%4),256*Math.floor(i/4),256,256];}),
  walk:{
    porto:[['coro',1132,661],['mercato',108,398],['passi',765,409],['turni',816,485],['merluzzo',508,379],['catena',735,548],['salve',949,630],['banchina72',726,486],['vicolo',803,531]],
    evacuazione:[null,['mercato',108,398],['passi',765,409],['infermeria',1357,297],null,['catena',734,553],['depositi',709,549],null,['vicolo',815,516]],
    vallo:[['forte',126,545],['fumo',1291,454],['casse',274,671],['varco',738,481],['varco',516,687],['varco',1220,477]],
    mulino:[['gelate',942,498],['mugnaio',746,491],['salve',521,540],['macina',771,553],['salve',836,383],['mugnaio',1266,501]]
  },
  walkPaint:function(a,i,c){
    if(a==='evacuazione'&&i===6&&(f('c11s4')||c>=12))guide74(229,556,976);
    if(a==='mulino'&&i===4)icon('carta',888,352,147);
    if(a==='vallo'&&i===1&&f('c13s1'))scenes7.caption('IV',1012,601,110);
  }
 };
 staging744(plan);
})();

