// The last oath · The player sees only what the current witness can know.
;(function(){
 var a=scenes7,t=a.t,L=caseL,v=caseValue,teal='#abebdb',red='#ffb887';
 var dock=expeditions6.areas.find(function(s){return s.id==='evacuazione';});
 var s10=storyData[10].steps,early=earlyResponse;
 earlyResponse=function(step,label){
   if(S.id==='c10'&&label===names.edric&&!f('c10s3'))return L('«Sei di turno?»   Edric indica il registro sul banco.','“On duty today?”   Edric points at the duty register.');
   return early(step,label);
 };
 s10[2].after='fionn>'+casePhrase('Ecco il verbo. Ma quanti hanno visto quel foglio?','There’s the verb. How many people saw that page?');
 var access={
  question:t('Il foglio era a Kirkwall a mezzogiorno. A chi chiedo conto della spedizione?',
             'The sheet was in Kirkwall at noon. Who could have sent it?'),
  sites:4,focusCount:4,
  draw:function(p,b){
   var names=['Tomas','Aila','Einar','Edric'];
   var places=[L('A Birsay','In Birsay'),L('Con Sigurd','With Sigurd'),L('Al mercato con Fionn','At market with Fionn'),L('Turno delle copie','Copying duty')];
   a.card(62,261,829,390);
   names.forEach(function(n,i){
    var y=318+90*i;
    line([106,y+37,860,y+37],'#98764d',1);
    txt(n,126,y,30,ink,'book','left',200);
    txt(places[i],338,y,27,ink,'normal','left',368);
    txt(p.seen&(1<<i)?L('riscontro','checked'):'?',779,y,24,'#7c301c','bold','center',153);
    b('loc'+i,n,1184,y,454,p.focus===i);
   });
  },
  tap:function(p,id){if(/^loc[0-3]$/.test(id)){p.focus=Number(id[3]);p.seen|=1<<p.focus;}},
  caption:function(p){return [
    t('Posso chiedere a tutti dove fossero. Riscontro le quattro posizioni, poi indico chi sentire.','I can ask each person where they were. Check four accounts, then choose who to question.'),
    t('La sua firma è sul registro di Birsay, lontano dal banco.','His signature is in the Birsay register, far from the desk.'),
    t('Sigurd conferma che Aila era con lui. Il verbo è suo, ma è partita una copia.','Sigurd confirms Aila was with him. The verb is hers, but a copy travelled.'),
    t('Ricordo il mercato. Fionn può confermarlo.','I remember the market. Fionn can confirm it.'),
    t('Edric aveva una chiave e un turno al banco. Posso chiedere che cosa ha mandato.','Edric had a key and a turn at the desk. I can ask what he sent.')][p.focus+1];},
  ready:function(p){return p.seen===15;},
  check:function(p){if(p.focus!==3)return t('Quel testimone era lontano dal banco. Chi vi lavorava?','That witness was away from the desk. Who was working there?');},
  valid7:function(p){return (p.focus===-1?p.seen===0:!!(p.seen&(1<<p.focus)))&&(!p.done||p.focus===3&&p.seen===15);},
  hints:[t('Leggi i luoghi nella seconda colonna.','Read the places in the second column.'),t('Un turno non è una confessione.','A work shift is not a confession.'),t('Dopo i quattro riscontri seleziona Edric.','After four checks select Edric.')],
  confirm:t('Interroga','Question')
 };
 trialsByStep6.c10s3.pages[0].confirm=t('Verifica gli accessi','Check access');
 trialsByStep6.c10s3.pages.push(access);
 a.add('c10s5',t('Le nove parole','Nine words'),{
  question:t('Che cosa può essere contestato a Edric?','What can we hold Edric accountable for?'),focusCount:2,
  draw:function(p,b){
   a.view('archivio',[['edric',583,818,443,1],['aila',892,833,419,-1]]);
   a.caption('112    →    86    →    64    →    37    →    9',470,306,712);
   a.list(b,[['nine',t('Ha scritto il ritaglio','Wrote the clipping'),p.focus===0],['send',t('Ha spedito la sintesi','Sent the summary'),p.focus===1]]);
  },
  tap:function(p,id){if(id==='nine')p.focus=0;if(id==='send')p.focus=1;},
  ready:function(p){return p.focus>=0;},
  check:function(p){if(!p.focus)return t('La sintesi arrivata a Hexham aveva centododici parole. Altri l’hanno accorciata.','The Hexham summary had 112 words. Others shortened it.');},
  prompt:t('Rileggo la lettera al fratello e il testo sulla porta.','I reread the letter to his brother and the note on the door.'),
  hints:[t('Segui il primo invio.','Trace the first delivery.'),t('Le nove parole sono arrivate per ultime.','The nine words came last.'),t('Contesta la spedizione della sintesi.','Question him about sending the summary.')]
 });
 a.add('c11s1',t('Le strisce di Aila','Aila’s strips'),{
  question:t('La lana rossa ha una punta, la bianca due code. Segna il corridoio.','Red wool has one point, white wool two tails. Mark the corridor.'),
  sites:2,focusCount:2,
  draw:function(p,b){
   a.view('focolare',[['aila',770,813,443,1]]);
   for(var i=0;i<2;i++){
    var x=260+i*437;
    a.caption(i?L('Famiglie','Families'):L('Feriti','Wounded'),x,315,285);
    if(p.seen&(1<<i))poly([x-33,354,x+33,354,x+33,516,x,i?482:556,x-33,516],i?'#fbf2cc':'#b3312e','#482621',4);
   }
   a.list(b,[['tip',t('Rossa · una punta','Red · one point'),p.focus===0],['tail',t('Bianca · due code','White · two tails'),p.focus===1],['care',t('Infermeria','Infirmary'),p.seen&1],['kin',t('Camere','Rooms'),p.seen&2]]);
  },
  tap:function(p,id){
    if(id==='tip'||id==='tail')p.focus=id==='tip'?0:1;
    if(id==='care'||id==='kin'){
     var i=id==='care'?0:1;
     if(p.focus!==i)return t('Un bambino cerca due code per ritrovare sua madre. Una sola punta porta ai feriti.','A child looks for two tails to find his mother. One point leads to the wounded.');
     p.seen|=1<<i;p.focus=-1;
    }
  },
  ready:function(p){return p.seen===3;},
  caption:function(p){return p.seen===3?t('È finita la stoffa. Ai depositi dovrò usare altro.','No cloth left. I need something else for the stores.'):t('Prima la striscia, poi il luogo. I feriti seguono la punta rossa.','Choose a strip, then a place. Wounded people follow the red point.');},
  hints:[t('Conta le estremità.','Count the ends.'),t('Due code per le famiglie.','Two tails for families.'),t('Rossa in infermeria, bianca alle camere.','Red to the infirmary, white to the rooms.')]
 });
 var route={
  question:t('La stoffa è finita. Porta la corda dalle camere al pontile passando per i depositi.',
   'No cloth left. Run the rope from the rooms to the jetty through the stores.'),
  sites:9,inspect:true,
  draw:function(p,b){
    var i=p.focus<0?3:p.focus;
    a.view(dock.sites[i][1],[['aila',750,825,412,i===7?-1:1]]);
    a.caption(dock.sites[i][0].split('~'),462,302,471);
    line([75,625,321,589,495,620,823,557],'#2d1913',15);
    line([75,625,321,589,495,620,823,557],'#ddae6b',9);
    var opts=[];
    dock.edges.split(' ').forEach(function(e){
     if(!e.includes(String(i)))return;
     var j=Number(e.replace(String(i),''));
     opts.push(['go'+j,dock.sites[j][0].split('~'),p.seen&(1<<j)]);
    });
    a.list(b,opts);
  },
  tap:function(p,id){
    var i=p.focus===-1?3:p.focus,j=Number(id.slice(2)),e=[i,j].sort().join('');
    if(!/^go[0-8]$/.test(id)||!dock.edges.split(' ').includes(e))return;
    var locked=dock.lock(e,12,{seen:[]});
    if(locked)return locked.split('~');
    p.focus=j;p.seen|=8|(1<<j);
  },
  ready:function(p){return p.focus===7&&!!(p.seen&64);},
  caption:function(p){
    return p.focus===7&&!(p.seen&64)?t('La fila parte dai depositi. Devo legare la corda anche lì.','The queue starts at the stores. The rope has to reach them, too.'):t('La Catena è chiusa. Il molo e i depositi hanno ancora un passaggio.','The chain is closed. There is still a way through the quay and the stores.');
  },
  hints:[t('La Catena non è accessibile.','The chain is blocked.'),t('Dal molo si raggiunge il pontile.','The quay leads to the jetty.'),t('Dalle camere passa ai depositi, poi al pontile.','From the rooms go to the stores, then the jetty.')]
 };
 a.add('c11s4',t('La via dei civili','The civilians’ route'),route,function(p){
  var visited=[];for(var j=0;j<9;j++)if(p.seen&(1<<j))visited.push(j);
  a.mark(dock,visited.filter(function(i){return i!==7;}).concat(7),[3,6,7]);
 });
 function total(p){return 60+2*Math.max(0,p.focus-1);}
 function aboard(){return f('c12s1')?64:S.trials6&&S.trials6.c12s1?total(S.trials6.c12s1):60;}
 var oldText=dock.description7;
 dock.passengerCount=aboard;
 dock.description7=function(i,c){
   if(i===7&&aboard()===62)return 'Due persone sono salite. Due attendono sul pontile.~Two people have boarded. Two are on the jetty.';
   if(i===7&&aboard()===64)return 'Sessantaquattro persone a bordo.~Sixty-four people aboard.';
   return oldText(i,c);
 };
 var oldReturn=dock.returned;
 dock.returned=function(i,c,d){
   if(i===7&&aboard()>60)return dock.description7(i,c);
   return oldReturn(i,c,d);
 };
 var notes=fieldNotes6;
 fieldNotes6=function(){
   var rows=notes();
   if(f('c11s5')&&page().ch===12)rows.unshift({title:L('Registro di bordo','Passenger register'),body:aboard()+' / 64   ·   '+(64-aboard())+L(' sul pontile',' on the jetty')});
   return rows;
 };
 var load=storyData[12].steps[1];
 load.question=casePhrase('Che cosa annoti nel registro di carico?','What do you enter in the loading log?');
 load.options[load.right]=casePhrase('Due casse a terra. Tutti a bordo.','Two crates ashore. Everyone aboard.');
 load.options[1-load.right]=casePhrase('Tutti a bordo con il carico iniziale.','All aboard with the original cargo.');
 a.add('c12s1',t('La linea di carico','The load line'),{
  question:t('Quattro persone a terra. Non superare la linea rossa.','Four people ashore. Keep the red line above water.'),
  focusCount:4,valid7:function(p){return !p.done||p.focus===3;},
  reset:function(){dock.tally(S);},
  draw:function(p,b){
    var n=total(p),removed=Math.min(2,p.focus+1),y=566-removed*28+(n-60)*12;
    a.view('porto',[]);
    box(52,564,852,95,0,'#1d535fff');
    poly([92,y-96,565,y-96,503,y+40,158,y+40],'#633319','#361e0f',4);
    for(var r=1;r<5;r++)line([112+r*9,y-94+22*r,554-r*10,y-94+22*r],'#b87745',3);
    line([134,y,510,y],'#ff5d43',10);
    box(54,568,534,89,0,'#154b5cd9');line([55,568,583,568],'#d2f3df',4);
    // The landing stage has two levels. Cargo rests below the people.
    a.timber(584,429,302,135);
    var figures=[['roles2',512,512],['roles4',1024,0],['roles2',1024,0],['roles4',1024,512]];
    for(var j=0;j<2;j++)a.chest(j<removed?673+j*130:215+j*189,j<removed?500:y-95,j?'II':'I');
    for(j=0;j<4;j++){
      var on=j<n-60,x=on?202+j*80:618+j*76,feet=on?y-95:429,fig=figures[j];
      var size=[109,85,110,92][j];
      draw('save');draw('move',x,feet);draw('scale',on?1:-1,1);
      draw('img',fig[0],-size/2,-size,size,size,fig[1],fig[2],512,512);draw('restore');
    }
    a.caption(n+' / 64',203,294,228);a.caption((64-n)+L(' a terra',' ashore'),740,294,264);
    a.list(b,[['pair',t('Imbarca due persone','Board two people')],['unload',t('Sbarca una cassa','Unload one crate'),removed===2]]);
  },
  tap:function(p,id){
    if(id==='unload'&&p.focus<1)p.focus++;
    if(id==='pair'){
     if(p.focus<1)return t('La corrente inclina lo scafo. Devo liberare posto anche per la seconda coppia.','The current rolls the boat. I need space for the second pair too.');
     if(p.focus<3)p.focus++;
     dock.tally(S);
    }
  },
  ready:function(p){return p.focus===3;},
  caption:function(p){return [t('Sessanta a bordo. L’acqua è alla linea.','Sixty aboard. The water is at the line.'),t('La prima cassa è a terra. La seconda pesa altrettanto.','One crate ashore. The other weighs as much.'),t('La linea è risalita. Restano quattro persone.','The line has risen. Four people are waiting.'),t('Sessantadue. Due sono ancora sul pontile.','Sixty-two. Two people still on the jetty.'),t('Sessantaquattro. Il segno resta sopra l’acqua.','Sixty-four. The mark stays above the water.')][p.focus+1];},
  hints:[t('Guarda la linea rispetto all’acqua.','Compare the mark with the water.'),t('Due casse fanno spazio per quattro.','Two crates make space for four.'),t('Sbarca due casse, poi imbarca le due coppie.','Unload both crates, then board the two pairs.')]
 });
 // A player can stand still for as long as needed at any of these moments.
 function action(flag,title,question,states,paint,choices,tip){
  var count=states.length-1;
  a.add(flag,title,{
   question:question,focusCount:count,valid7:function(p){return !p.done||p.focus===count-1;},
   draw:function(p,b){var i=p.focus+1;paint(i);a.list(b,choices.map(function(c,j){return [c[0],c[1],j<i];}).sort(function(x,y){return x[0]<y[0]?-1:1;}));},
   tap:function(p,id){var j=choices.findIndex(function(c){return c[0]===id;});if(j===p.focus+1)p.focus++;else if(j>=0&&j>p.focus)return choices[j][2];},
   ready:function(p){return p.focus===count-1;},
   caption:function(p){return states[p.focus+1];},
   hints:[states[0],states[1],tip]
  });
 }
 action('c12s5',t('Tre passi','Three steps'),t('Svan • Il ragazzo è davanti a me. Lo scudo blocca il varco.','Svan • The boy is in front of me. The shield blocks the gap.'),
  [t('Einar ha entrambe le mani libere. Metti il ragazzo al sicuro.','Einar has both hands free. Get the boy to safety.'),
   t('Einar lo tiene dietro di sé. Il bordo dello scudo è preso nel legno.','Einar holds him behind him. The rim of the shield is caught in the timber.'),
   t('Sigurd passa. Runa corre verso Svan.','Sigurd slips through. Runa runs to Svan.'),
   t('Runa posa l’ago. «Sono qui.»','Runa puts the needle down. “I am here.”')],
  function(i){
    a.view('luogo6b',i<3?[['einar',388,820,407,1,true],['ragazzo',i?188:600,831,268,1],['svan',802,827,442,1,i>0],['sigurd',i===2?1242:1129,838,456,-1]]:[['runa',526,829,450,1,true],['svan',875,828,431,-1]]);
    if(i<3){
     var x=i===2?791:620;
     a.timber(698,514,188,47);
     oval(x,475,78,79,'#71392b','#492d1b',6);
     for(var band=-2;band<=2;band++){
       var h=Math.sqrt(73*73-band*band*676);
       line([x+band*26,475-h,x+band*26,475+h],'#451e19',3);
     }
     oval(x,475,74,75,null,'#d7ad69',5);
     for(var k=0;k<12;k++)oval(x+67*Math.cos(k*Math.PI/6),475+67*Math.sin(k*Math.PI/6),3,3,'#e5c688');
     oval(x,475,26,26,'#293639','#b28f58',5);oval(x-3,472,18,18,'#758487');oval(x-9,465,6,6,'#bfd0ce');
    }else line([619,558,705,615],cream,4);
  },
  [['child',t('Affidalo a Einar','Give him to Einar')],['shield',t('Ruota lo scudo','Turn the shield'),t('Il bordo urterebbe il ragazzo.','The rim would hit the boy.')],['stay',t('Resta con Svan','Stay with Svan'),t('Sigurd è ancora bloccato.','Sigurd is still trapped.')]],
  t('Prima il ragazzo, poi lo scudo. Infine resta.','First the boy, then the shield. Then stay.'));
 // Svan is alive until the shield has come free. His last conversation
 // belongs to the original dialogue, including all the pauses.
 action('c13s4',t('Nessuno rientra','No going back'),t('Prima le persone o la quarta cassa? Guarda la trave.','The people or the fourth chest? Watch the beam.'),
  [t('La cassa quattro è a terra. La ragazza cerca ancora il compagno.','Chest four is down. The girl is looking for the other scribe.'),
   t('I due copisti sono fuori. Il tetto si piega.','Both scribes are out. The roof bends.'),
   t('La trave è caduta. Shen sbarra la via con il bastone.','The beam has fallen. Shen blocks the way with his staff.')],
  function(i){
   a.view('rovine',i?[['shen',470,839,392,1,true],['lucius',874,827,398,-1]]:[['edric',420,844,433,1,true],['einar',861,823,418,-1]]);
   a.chest(757,607,'IV');
   if(i<2)for(var j=0;j<2;j++){var x=(i?148:579)+j*83;oval(x,440,17,18,'#d59b72');poly([x,451,x-26,559,x+30,559],j?'#887555':'#3e5f65',ink,3);}
   a.timber(126,i===2?555:293,702,47);
   if(i===2){line([276,422,503,547],'#cfac70',13);for(j=0;j<9;j++)oval(533+j*38,549-(j%3)*15,32,24,'#696060','#282322',3);}
  },
  [['out',t('Chiama i copisti','Call the scribes')],['bar',t('Blocca il rientro','Block the way back'),t('Due persone sono ancora sulla soglia.','Two people are still at the threshold.')]],
  t('Lascia la cassa, chiama i copisti e chiudi il passaggio.','Leave the chest, call the scribes and block the way.'));
 action('c14s5',t('Il mantello di Lucius','Lucius’s cloak'),t('Che cosa accompagna Lucius al Vallo?','What goes with Lucius to the Wall?'),
  [t('La riga dopo XVII è vuota. Posso coprire il mantello con il registro o riporlo a parte.','The line after XVII is blank. I can cover the cloak with the register or put it aside.'),
   t('Il mantello è ripiegato. La pietra sulla tomba è una pietra del luogo.','The cloak is folded. The stone on the grave is local stone.')],
  function(i){
   a.view('campo',[['einar',505,809,409,1,true]]);
   if(!i){poly([439,335,624,340,811,581,416,602],'#6c2d2b','#ebb772',5);oval(541,361,22,22,gold);}
   else{a.chest(637,558,'L');box(551,410,171,87,12,'#70362c',gold,3);line([558,448,709,448],gold,5);}
  },[['fold',t('Ripiega il mantello','Fold the cloak')]],t('Riponi il mantello.','Put the cloak away.'));
 // All ten links can be inspected. Only two have conflicting stamps. A wrong
 // repair leaves every other assignment and the current focus intact.
 function model(p,i){
   if(i===7)return p.seen&1?3:p.seen&4?6:0;
   if(i===9)return p.seen&2?6:p.seen&8?3:0;
   return [0,1,1,3,2,2,6,0,4,0][i];
 }
 function pad(i){return ('0'+i).slice(-2);}
 a.add('c17s3',t('I dieci fili di Edric','Edric’s ten threads'),{
   question:t('Due copie sembrano indipendenti. Cerca un errore ripetuto e controlla la sua posizione.',
    'Two copies look independent. Find a repeated error and check its position.'),
   sites:4,focusCount:10,
   valid7:function(p){return (p.seen&5)!==5&&(p.seen&10)!==10&&(!p.done||p.seen===3);},
   draw:function(p,b){
     a.timber(59,266,1382,29);a.timber(59,518,1382,27);
     for(var i=0;i<10;i++){
       var x=198+276*(i%5),y=i<5?348:473,src=model(p,i);
       if(src){var mx=198+276*((src-1)%5),my=src<=5?348:473;line([mx,my,x,y],teal,4);}
       var focus=i===p.focus;
       box(x-117,y-45,234,90,8,focus?'#ffdc97':'#e3ceac',focus?'#ef8e38':'#5f4329',4);
       txt(pad(i+1)+'   ←   '+(src?pad(src):L('origine','source')),x,y-15,24,ink,'bold','center',216);
       txt(i===2||i===7?L('salto · riga 4','gap · line 4'):i===5||i===9?L('VI · margine','VI · margin'):L('testo integro','intact text'),x,y+18,21,'#623523','book','center',220);
       zone('t6:tag'+i,x-118,y-48,236,96);
     }
     b('from3',t('Ricollega a 03','Link to 03'),324,611,478,p.seen&1);
     b('from6',t('Ricollega a 06','Link to 06'),1176,611,478,p.seen&2);
     txt(String((p.seen&1)+((p.seen&2)>>1))+' / 2',750,612,32,gold,'book');
   },
   tap:function(p,id){
    if(/^tag[0-9]$/.test(id)){p.focus=Number(id[3]);return;}
    if(id!=='from3'&&id!=='from6')return;
    if(p.focus===7)p.seen=(p.seen&10)|(id==='from3'?1:4);
    else if(p.focus===9)p.seen=(p.seen&5)|(id==='from6'?2:8);
    else return t('Scegli una scheda con un’origine non verificata. I fili documentati restano al loro posto.','Select a card with an unverified origin. Documented threads stay in place.');
   },
   caption:function(p){
    if(p.focus===7||p.focus===2)return t('Un’intera riga saltata dopo la quarta tacca. Il foglio 03 era sul banco prima di 08.','A line skipped after the fourth notch. Sheet 03 was on the desk before 08.');
    if(p.focus===9||p.focus===5)return t('La correzione VI compare sul margine destro di 06 e 10. Solo 06 ha l’inchiostro raschiato.','The correction VI is on the right of 06 and 10. Only 06 shows scraped ink.');
    return t('Scegli una scheda. La freccia indica il modello da cui discende.','Pick a card. The arrow points back to its model.');
   },
   ready:function(p){return !!(p.seen&5)&&!!(p.seen&10);},
   check:function(p){if(p.seen!==3)return p.seen&4?t('La copia 08 salta una riga. Il modello 06 non la salta.','Copy 08 skips a line. Model 06 does not.'):t('Nel foglio 03 non c’è un numero a margine. Ricontrolla 10.','Sheet 03 has no marginal number. Recheck 10.');},
   hints:[t('Guarda le tre schede segnate come origine.','Look at the three cards marked source.'),t('Il salto e la raschiatura sono in due posti diversi.','The gap and the erasure are in different places.'),t('Collega 08 a 03 e 10 a 06.','Link 08 to 03 and 10 to 06.')]
 });
 a.add('c17s4',t('L’accesso di domani','Access tomorrow'),{
   question:t('Per quanto tempo? Chi può controllare una decisione?','For how long? Who can check the decision?'),
   tokens:[
    ['chiave',t('Uso delle chiavi','Use of keys'),t('Un secondo nome sul registro per due mesi.','A second name in the register for two months.'),1,t('Due mesi riguardano chi assiste Edric.','Two months concern the witness for Edric.')],
    ['carta',t('Esclusione per rischio','Withheld for safety'),t('Aila chiede quando si riesamina il pericolo.','Aila asks when the danger will be reassessed.'),0,t('Un divieto senza riesame rischia di durare per sempre.','An unreviewed ban could last forever.')]
   ],to:[t('Fissa un riesame','Set a review date'),t('Doppia firma · due mesi','Two signatures · two months'),t('Divieto definitivo','Permanent ban')],
   hints:[t('Pensa alle persone esposte.','Think of people at risk.'),t('Le chiavi si usano in due.','Two people use the keys.'),t('Fissa una data per il divieto. Due nomi per le chiavi.','Review the ban. Two names for the keys.')]
 });
 a.add('c17s5',t('Se una nave affonda','If one ship sinks'),{
   question:t('Distribuisci le due casse e le chiavi. Simula la perdita di una nave.','Distribute both chests and the keys. Simulate losing a ship.'),
   sites:2,focusCount:2,
   draw:function(p,b){
    a.view('porto',[]);
    for(var i=0;i<2;i++){
      var x=273+397*i,y=p.focus===i?612:455;
      a.caption(i?'B  ·  York':'A  ·  Bergen',x,309,327);
      poly([x-177,y,x+178,y,x+116,y+80,x-116,y+80],'#763c1b','#eec689',5);
      if(!i)a.chest(x-70,y,'I');
      if(i===(p.seen&1))a.chest(x+65,y,'II');
      if(!i||p.seen&2)trialGlyph6('chiave',x,y+36,36);
    }
    box(53,559,850,98,1,'#153e51ec');line([57,561,900,561],teal,4);
    a.list(b,[['cargo',t('Sposta cassa II','Move chest II'),p.seen&1],['keys',t('Dividi le chiavi','Split the keys'),p.seen&2],['loseA',t('Perdi A','Lose A'),p.focus===0],['loseB',t('Perdi B','Lose B'),p.focus===1]]);
   },
   tap:function(p,id){
    if(id==='cargo'||id==='keys'){p.focus=-1;p.seen^=id==='cargo'?1:2;return;}
    if(id==='loseA'||id==='loseB')p.focus=id==='loseA'?0:1;
   },
   caption:function(p){
    if(p.focus<0)return t('All’inizio carichiamo tutto a Bergen. Sposta una cassa e prova la perdita.','Everything starts on the Bergen ship. Move one chest and try a loss.');
    if(!(p.seen&1))return p.focus?t('B è vuota. E se affondasse A?','B is empty. What if A sank?'):t('Naufragano tutte e due le copie. Sposta la seconda cassa.','Both copies sank. Move the second chest.');
    return p.seen&2?t('Resta una copia leggibile anche con una nave in meno.','A readable copy survives even with one ship lost.'):t('Se perdiamo A, chi apre la cassa a York?','If A is lost, who can open the chest at York?');
   },
   ready:function(p){return p.focus!==-1;},
   check:function(p){if(p.seen!==3)return t('Ogni nave deve poter consegnare una copia accessibile.','Each ship needs a copy that can be opened.');},
   hints:[t('Prova la perdita di A.','Try losing A.'),t('Distribuisci anche le chiavi.','Divide the keys too.'),t('Sposta la cassa II, separa le chiavi e prova di nuovo.','Move chest II, split the keys and try again.')]
 });
 var end=storyData[19].steps[4];
 end.after=end.after.split('|').map(function(line){
   if(line.indexOf('Il ragazzo aspettava.')<0)return line;
   return 'n>'+casePhrase('Il ragazzo aspettava. Einar spostò la spalla, gli fece posto e gli passò il pane.','The boy waited. Einar shifted his shoulder, made room and passed him the bread.');
 }).join('|');
})();
