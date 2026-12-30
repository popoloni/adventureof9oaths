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
   a.view('luogo6a',[['yue',388,822,458,1,down],['fionn',1080,822,446,-1]]);
   poly([56,259,899,259,864,down?542:324,162,down?587:349],'#983e2adf','#d69e58',3);
   for(var i=1;i<6;i++)line([64+i*133,262,172+i*107,down?570-i*5:337],'#e1b46c',9);
   line([737,270,745,down?574:466,739,down?622:503],'#e9c78e',8);
   trialGlyph6('mappa',p.focus===1?334:567,563,65);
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
   var phase=wrist(p),n=Math.max(0,phase-2),raised=n===3;
   a.view(phase<2?'luogo6b':'luogo6c',raised?[['yue',286,829,394,1],['einar',799,829,448,1,true],['yrsa',1127,829,424,-1,true]]:[['yue',350,829,431,1,phase>=2]]);
   if(phase<2){
    a.timber(490,444,289,90);a.chest(579,443,'II');a.chest(712,443,'IV');
    oval(564,545,68,68,'#301e16ad','#b38050',11);
    for(var j=0;j<4;j++){var r=j*Math.PI/4;line([564-60*Math.cos(r),545-60*Math.sin(r),564+60*Math.cos(r),545+60*Math.sin(r)],'#c9955e',5);}
    line([698,568,867,548],phase?gold:cream,phase?9:4);
    var opts=[['cart',t('Scavalca il carro','Climb the cart')],['light',t('Guarda sotto la porta','Look under the door'),!!(p.seen&1)]];
    if(knowsDoor())opts.push(['hinge',t('Riconosci i tre rivetti','Match three rivets'),!!(p.seen&2)]);
    if(phase===1)opts.push(['rear',t('Passa sul retro','Walk to the back')]);
    a.list(b,opts);
   }else{
    if(!raised){
     for(var i=0;i<5;i++)a.timber(462+i*68,303,67,274);
     [353,509].forEach(function(y){
       box(459,y,191,24,4,'#404a48','#a3ac9c',2);
       for(var k=0;k<3;k++)oval(502+58*k,y+12,6,6,cream);
     });
     box(453,483,22,80,7,'#ad9a79',gold,3);
     for(var z=0;z<n;z++)oval(466,521,26+z*13,33+z*15,null,blue,3);
    }else{
     a.timber(385,326,468,49);
     poly([343,454,465,408,510,418,463,439],'#bfdbda','#263846',3);
     line([504,413,546,404],'#7a452b',16);
     a.caption('Einar   ·   Yrsa',627,285,352);
    }
    for(var h=0;h<3;h++)oval(378+h*65,620,19,19,h<n?gold:'#102331',cream,2);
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
    return [t('Fionn alza tre dita. Sul ferro ogni colpo arriva dall’altra parte.','Fionn holds up three fingers. The iron carries each knock.'),t('Una vibrazione. Il ferro risponde.','One vibration. The iron rings back.'),t('Due. Sento passi rapidi.','Two. Quick footsteps.'),t('La lama di Einar forza la fessura. Yrsa lo aiuta a sollevare la trave.','Einar slips his blade into the gap. Yrsa helps lift the beam.')][p.focus-1];
  },
  ready:function(p){return p.focus===4;},confirm:t('Attraversa','Go through'),
  hints:[t('Non devi spostare il carro.','You need not move the cart.'),t('Cerca la luce a terra.','Look for light on the ground.'),t('Vai sul retro e batti tre volte sul perno.','Go to the back and strike the pin three times.')]
 },function(){a.mark(rear,[3,6,8,7],[6,8,7]);});
 // Physical tracing of the two sources works whichever was discovered first.
 var receipt={
  question:t('Il foglio e la fibbia sono passati per mani diverse?','Did the sheet and the buckle come through separate hands?'),
  sites:3,focusCount:2,
  draw:function(p,b){
    [[1,'anello',L('Metallo','Metal'),L('Ricevuta di Yue','Yue’s receipt')],[2,'cera',L('Racconto','Account'),L('Traduzione di Orm','Orm’s translation')]].forEach(function(v,i){
     var x=260+416*i;a.card(x-174,279,352,358);
     txt(v[2],x,320,31,ink,'bold');trialGlyph6(v[1],x,405,55);
     txt(v[3],x,496,25,ink,'book','center',290);
     txt(p.seen&v[0]?'I S A A K':'?',x,560,39,'#8e3622','book');
    });
    a.list(b,[['seed',t('Segui il seme','Follow the seed'),p.seen&1],['wax',t('Segui la cera','Follow the wax'),p.seen&2],['two',t('Due fonti autonome','Independent sources'),p.focus===0],['one',t('Un tramite comune','One intermediary'),p.focus===1]]);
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
    if(i===2){for(var j=0;j<3;j++)line([446,y-18+j*16,597+j*17,y-15+j*16],'#684126',5);}
    else{
      line([442,y+12,515,y-21,539,y],'#6b3420',5);
      if(!i)line([539,y,595,y-17,650,y+15],'#6b3420',5);else txt('?',614,y,36,ink);
    }
    b('r'+i,[L('Decidi','Decide'),L('Copia','Copy'),L('Segnala il dubbio','Mark uncertain'),L('Ometti','Omit')][idx],985,y,387,idx!==0);
    if(idx===1)line([1210,y+12,1280,y-18,1340,y+9,1392,y-9],ink,5);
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
 function scribe(x,cloak,hair,beard){
   var skin='#d7a076';
   oval(x,608,103,16,'#11191fa0');
   [-1,1].forEach(function(k){box(x+k*29-22,543,44,66,8,'#392c27');});
   poly([x-64,430,x-28,411,x+28,411,x+64,430,x+88,563,x+46,573,x+42,584,x-50,584,x-87,553],cloak,'#38241d',3);
   line([x-60,434,x+34,560,x+41,579],gold,6);
   oval(x,384,49,62,skin,'#43251b',3);
   oval(x,355,52,36,hair);box(x-50,348,99,19,7,hair);
   [-1,1].forEach(function(k){oval(x+k*21,385,5,4,ink);line([x+k*10,376,x+k*32,372],hair,5);});
   line([x,386,x-6,401,x+6,402],'#9c644a',3);
   poly([x-46,398,x,424,x+45,397,x+37,434,x,beard?478:449,x-35,432],hair);
   oval(x+43,459,10,10,gold);
 }
 a.add('c17s0',t('La voce e la traduzione','The witness and the translation'),{
   question:t('Chi ricorda la festa? Chi ha scelto le parole che ho udito?','Who recalls the feast? Who chose the words I heard?'),focusCount:2,
   draw:function(p,b){
    a.view('archivio',[]);scribe(275,'#555d6d','#dad3bd',true);scribe(675,'#6b4037','#39241e',false);
    a.caption('Theodoros',275,619,248,p.focus===0?blue:gold);a.caption('Orm',675,619,217,p.focus===1?blue:gold);
    a.list(b,[['translate',t('Chiedi a Orm','Ask Orm'),p.focus===1],['repeat',t('Fai ripetere','Ask him to repeat'),p.focus>=0]]);
   },
   tap:function(p,id){if(id==='repeat')p.focus=0;if(id==='translate'){if(p.focus<0)return t('Orm • Voglio che tu senta prima la sua voce.','Orm • I want you to hear his voice first.');p.focus=1;}},
   caption:function(p){return [t('Einar • A chi appartiene la data?','Einar • Whose date is it?'),t('Theodoros indica le dita indolenzite. «Cheimṓn…» Poi indica la festa sul calendario.','Theodoros points to his aching fingers. “Cheimṓn…” Then he points at the feast on the calendar.'),t('Orm • Dice che era inverno. «Meno di un anno» è il mio calcolo, non una data scritta.','Orm • He says it was winter. “Less than a year” is my calculation, not a written date.')][wrist(p)];},
   ready:function(p){return p.focus===1;},hints:[t('Chi era presente?','Who was present?'),t('Il copista può ripetere il ricordo.','The scribe can repeat his memory.'),t('Ascolta Theodoros e chiedi a Orm.','Hear Theodoros, then ask Orm.')]
 });
})();
