// The map beyond the sea · Keep chapter and action keys stable for Beta 6.
;(function(){
 var a=scenes7,t=a.t,L=caseL,blue='#bde7e2',red='#f6aa80';
 var arc=expeditions6.areas.find(function(v){return v.id==='arco';});
 var rear=expeditions6.areas.find(function(v){return v.id==='retro';});
 arc.sites[7][3]='Dosso di ferro, tre rivetti, perno in basso. Qui il deposito ha una seconda porta.~Iron strap, three rivets, a low pin. The store has a second door here.';
 function knowsDoor(){var e=S.explore6&&S.explore6.paths;return !!(e&&[e.arco,e.retro].some(function(d){return d&&d.seen.includes(7);}));}
 function wrist(p){return p.focus+1;}
 a.add('c13s1',t('La cinghia e la tenda','Strap and awning'),{
  question:t('Il polso è libero. Come posso riprendere la custodia senza farmi trattenere?','My wrist is free. How can I get the case without being caught?'),
  focusCount:2,
  draw:function(p,b){
   var down=wrist(p)>0;
   var shot=p.focus===1?'scena6_2':down?'lotta_1_744':'mani_1_744';
   draw('save');draw('clip',52,252,853,407,15);
   if(p.focus===1)draw('img',shot,52,252,853,407);
   else draw('img',shot,52,252,853,407,0,down?126:87,900,429);
   draw('restore');box(52,252,853,407,15,null,gold,2);
   a.list(b,[['case',t('Prendi la custodia','Take the case'),p.focus===1],['rope',t('Corda con due nodi','Two-knot rope'),down],['strap',t('Tira la cinghia','Pull the strap')]]);
  },
  tap:function(p,id){
   if(id==='strap')return t('La cinghia si chiude di nuovo sul polso. Il telo resta teso.','The strap tightens round my wrist. The canvas stays taut.');
   if(id==='rope'&&p.focus<0)p.focus=0;
   if(id==='case'){if(p.focus<0)return t('La mano dell’uomo è ancora sulla custodia. Devo togliergli la vista.','His hand is still on the case. I must block his view.');p.focus=1;}
  },
  ready:function(p){return p.focus===1;},
  caption:function(p){return [t('Nel mercato una corda regge il telo e una trattiene la custodia.','One rope holds the awning up. The other holds the case.'),t('Il telo ci separa. Ora posso raggiungerla.','The canvas is between us. Now I can reach it.'),t('La custodia è con me. Fionn mi fa cenno dal vicolo.','I have the case. Fionn is waving from the alley.')][wrist(p)];},
  hints:[t('Guarda dove arriva ogni corda.','Follow each rope.'),t('I nodi sostengono il telo.','The knots hold the canvas.'),t('Tira la corda con due nodi e prendi la custodia.','Pull the knotted rope and take the case.')]
 });
 function door(p,b){
   var phase=wrist(p),n=Math.max(0,phase-2);
   if(phase<2){
    if(!phase)a.view('lotta_2_744',[['yue',410,839,389,1]]);
    else{
      draw('save');draw('clip',52,252,853,407,15);
      draw('img','lotta_2_744',52,252,853,407,351,185,549,262);
      draw('restore');box(52,252,853,407,15,null,gold,2);
    }
    var opts=[['cart',t('Scavalca il carro','Climb the cart')],['light',t('Guarda sotto la porta','Look under the door'),!!(p.seen&1)]];
    if(knowsDoor())opts.push(['hinge',t('Riconosci i tre rivetti','Match three rivets'),!!(p.seen&2)]);
    if(phase===1)opts.push(['rear',t('Passa sul retro','Walk to the back')]);
    a.list(b,opts);
   }else{
    door74(n);
    a.list(b,[['pin',t('Colpisci il perno','Strike the pin'),n>0],['panel',t('Batti sul legno','Tap the wood')],['alley',t('Torna al vicolo','Back to the alley')]]);
   }
 }
 a.add('c13s4',t('Un vicolo fuori carta','Off the map'),{
  question:t('Il carro sbarra il passaggio. Dove arriva la porta sul retro?','The cart blocks the alley. Where does the back door lead?'),
  sites:2,focusCount:5,draw:door,
  valid7:function(p){return (p.focus===-1?p.seen===0:!!p.seen)&&(!p.done||p.focus===4);},
  tap:function(p,id){
    if(p.focus===4)return;
    if(id==='cart')return t('Manca una ruota. Se mi aggrappo al fianco il carro si rovescia.','One wheel is gone. If I pull on the side the cart will tip over.');
    if(id==='light'||id==='hinge'&&knowsDoor()){p.seen|=id==='light'?1:2;p.focus=0;}
    else if(id==='rear'&&p.focus===0)p.focus=1;
    else if(id==='panel')return t('Il legno assorbe il colpo. Nessuna vibrazione sul ferro.','The wood deadens the knock. The iron does not vibrate.');
    else if(id==='pin'&&p.focus>=1)p.focus++;
    else if(id==='alley'){if(p.focus>1)return t('Qualcuno risponde. Aspetto al perno.','Someone answered. I’ll stay by the pin.');p.focus=0;}
  },
  caption:function(p){
    if(p.focus<0)return knowsDoor()?t('Ricordo quei tre rivetti. L’uscita del deposito è dietro al carro.','I remember the three rivets. The store exit is behind the cart.'):t('Un filo di luce si muove sulla pietra dietro la ruota.','A sliver of light moves on the stone behind the wheel.');
    if(!p.focus)return p.seen&2?t('Sono i cardini del deposito. Posso passare dietro la ruota.','The store hinges. I can slip behind the wheel.'):t('La luce si interrompe. C’è qualcuno oltre la porta.','The light breaks. There is someone behind the door.');
    return [t('Fionn alza tre dita. Sul ferro ogni colpo arriva dall’altra parte.','Fionn holds up three fingers. The iron carries each knock.'),t('Una vibrazione. Il ferro risponde.','One vibration. The iron rings back.'),t('Due. Sento passi rapidi.','Two. Quick footsteps.'),t('La lama passa. Dall’altra parte Einar e Yrsa sono pronti.','The blade comes through. On the other side Einar and Yrsa are ready.')][p.focus-1];
  },
  ready:function(p){return p.focus===4;},confirm:t('Attraversa','Go through'),
  hints:[t('Non devi spostare il carro.','You need not move the cart.'),t('Cerca la luce a terra.','Look for light on the ground.'),t('Vai sul retro e batti tre volte sul perno.','Go to the back and strike the pin three times.')]
 },function(){a.mark(rear,[3,6,8,7],[6,8,7]);});
 // Physical tracing of the two sources works whichever was discovered first.
 caseWords.echo=casePhrase('Le firme contano più dei supporti. Bisogna confrontarle.',
                       'The signatures matter more than the materials. We must compare them.');
 var receipt={
  question:t('Il foglio e la fibbia sono passati per mani diverse?','Did the sheet and the buckle come through separate hands?'),
  sites:3,focusCount:2,
  draw:function(p,b){
    receipts74(p.seen,true);
    a.list(b,[['seed',t('Gira la ricevuta · seme','Turn receipt · seed'),p.seen&1],['wax',t('Gira la ricevuta · cera','Turn receipt · wax'),p.seen&2],['two',t('Due fonti autonome','Independent sources'),p.focus===0],['one',t('Un tramite comune','One intermediary'),p.focus===1]]);
  },
  tap:function(p,id){
    if(id==='seed')p.seen|=1;
    if(id==='wax')p.seen|=2;
    if(id==='two'||id==='one'){
     if(p.seen!==3)return t('Yue avvicina le due ricevute. Su quale trovi il secondo nome?','Yue pushes the receipts closer. Where is the second name?');
     p.focus=id==='one'?1:0;
    }
  },
  ready:function(p){return p.focus>=0;},
  check:function(p){if(!p.focus)return t('Yue • Due oggetti, sì. Ma chi li ha riuniti?','Yue • Two objects, yes. But who brought them together?');},
  caption:function(p){return p.seen===3?t('I nomi coincidono. L’intenzione di Isaak resta ignota.','The names match. Isaak’s motive remains unknown.'):t('Il seme segue il metallo. La cera segue le parole.','The seed tracks the metal. The wax tracks the words.');},
  hints:[t('Controlla i due passaggi di mano.','Check both handovers.'),t('Confronta le firme, non i materiali.','Compare signatures, not materials.'),t('Segui seme e cera, poi indica un tramite comune.','Follow seed and wax and choose one intermediary.')]
 };
 a.add('c09s4',t('Le ricevute di Yue','Yue’s receipts'),receipt);
 // Two bits per line. A correction never erases a decision in another row.
 function shade(p,i){return (p.seen>>(2*i))&3;}
 a.add('c14s4',t('La copia per Shen','Shen’s copy'),{
  question:t('Cosa posso lasciare a Shen? Tocca una riga per cambiare il segno.','What may I leave with Shen? Tap a line to change its mark.'),
  sites:6,
  draw:function(p,b){
   var names=[L('Strada misurata','Measured road'),L('Tratto lacunoso','Broken segment'),L('Appunti privati','Private notes')];
   a.card(61,251,636,412);a.card(731,251,705,412);
   txt(L('Originale · Yue','Original · Yue'),375,291,32,ink,'book');
   txt(L('Copia · Shen','Copy · Shen'),1080,291,32,ink,'book');
   names.forEach(function(name,i){
    var y=373+i*105,idx=shade(p,i);
    txt(name,104,y,27,ink,'bold','left',307);
    draw('save');draw('clip',427,y-39,227,78,6);
    if(i===2)draw('img','mani_2_744',427,y-39,227,78,194,365,286,98);
    else draw('img','carte_3_744',427,y-39,227,78,99+i*362,148+i*95,353,121);
    draw('restore');
    if(i===1){
      box(582,y-39,72,78,5,shade);txt('?',618,y,37,cream,'book');
    }
    b('r'+i,[L('Decidi','Decide'),L('Copia','Copy'),L('Segnala il dubbio','Mark uncertain'),L('Ometti','Omit')][idx],985,y,387,idx!==0);
    if(idx===1){
      if(i===2)draw('img','mani_2_744',1207,y-32,180,64,194,365,286,98);
      else draw('img','carte_3_744',1207,y-32,180,64,99+i*362,148+i*95,353,121);
    }
    if(idx===2)txt('···  ?',1303,y,38,ink);
    if(idx===3)line([1220,y,1375,y],ink,2);
   });
  },
  tap:function(p,id){if(/^r[012]$/.test(id)){var i=Number(id[1]),k=i*2;p.seen=(p.seen&~(3<<k))|(((shade(p,i)%3)+1)<<k);}},
  ready:function(p){return !!(shade(p,0)&&shade(p,1)&&shade(p,2));},
  check:function(p){
   if(shade(p,0)!==1)return t('Shen • Il tratto fino al guado ha due misure. Perché lo togli?','Shen • There are two measurements to the ford. Why remove it?');
   if(shade(p,1)!==2)return t('Shen posa il dito sullo strappo. La strada continua oltre il foglio conservato.','Shen points at the tear. The road continues beyond the surviving sheet.');
   if(shade(p,2)!==3)return t('Yue • Non ho dato il permesso di leggere le note di mio padre.','Yue • I never gave permission to read my father’s notes.');
  },
  prompt:t('Posso copiare, indicare un dubbio oppure lasciare bianca la riga.','I can copy, mark a doubt or leave a line blank.'),
  hints:[t('Controlla il punto in cui termina la carta.','Check the edge of the paper.'),t('Una lacuna deve restare riconoscibile.','Keep the gap visible.'),t('Copia la strada, segnala il dubbio, ometti le note.','Copy the road, mark the gap, omit the notes.')]
 });
 var step=storyData[14].steps[5],old=step.after;
 step.after=old+'|n>'+casePhrase('Yue riavvolse l’originale. Davanti a Shen rimase la copia, una lacuna e una riga vuota.','Yue rolled up the original. Shen kept the copy with a gap and a blank line.');
 // The two speakers use full-length figures in the existing costume sheets.
 function speakers(focus){
   draw('save');draw('clip',52,252,853,407,15);
   draw('img','prove_2_744',52,252,853,407,0,87,555,265);
   draw('restore');box(52,252,853,407,15,null,gold,2);
   peopleSprite(['roles4',598,1,346,510],675,589,291,-1,0,false,false,0,false,focus===1?'speak':'listen');
 }
 a.add('c17s0',t('La voce e la traduzione','The witness and the translation'),{
   question:t('Chi ricorda la festa? Chi ha scelto le parole che ho udito?','Who recalls the feast? Who chose the words I heard?'),focusCount:2,
   draw:function(p,b){
    speakers(p.focus);
    a.caption('Theodoros',260,619,248,p.focus===0?blue:gold);a.caption('Orm',675,619,217,p.focus===1?blue:gold);
    a.list(b,[['translate',t('Chiedi a Orm','Ask Orm'),p.focus===1],['repeat',t('Fai ripetere','Ask him to repeat'),p.focus>=0]]);
   },
   tap:function(p,id){if(id==='repeat')p.focus=0;if(id==='translate'){if(p.focus<0)return t('Orm • Voglio che tu senta prima la sua voce.','Orm • I want you to hear his voice first.');p.focus=1;}},
   caption:function(p){return [t('Einar • A chi appartiene la data?','Einar • Whose date is it?'),t('Theodoros indica le dita indolenzite. «Cheimṓn…» Poi indica la festa sul calendario.','Theodoros points to his aching fingers. “Cheimṓn…” Then he points at the feast on the calendar.'),t('Orm • Dice che era inverno. «Meno di un anno» è il mio calcolo, non una data scritta.','Orm • He says it was winter. “Less than a year” is my calculation, not a written date.')][wrist(p)];},
   ready:function(p){return p.focus===1;},hints:[t('Chi era presente?','Who was present?'),t('Il copista può ripetere il ricordo.','The scribe can repeat his memory.'),t('Ascolta Theodoros e chiedi a Orm.','Hear Theodoros, then ask Orm.')]
 });
})();
