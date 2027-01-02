// The last oath · The player sees only what the current witness can know.
;(function(){
 var a=scenes7,t=a.t,L=caseL,v=caseValue,teal='#abebdb',red='#ffb887';
 var dock=expeditions6.areas.find(function(s){return s.id==='evacuazione';});
 var early=earlyResponse;
 earlyResponse=function(step,label){
   if(S.id==='c10'&&label===names.edric&&!f('c10s3'))return L('«Sei di turno?»   Edric indica il registro sul banco.','“On duty today?”   Edric points at the duty register.');
   return early(step,label);
 };
 // Only repair a pending hand-off. A completed investigation or an older
 // completed rescue must never be played twice when its slot is loaded.
 var upgrade=upgradeSave;
 upgradeSave=function(q){
   q=upgrade(q);
   if(!q||!q.flags)return q;
   if(q.id==='c10'&&q.resume&&!q.flags.c10s3){
    var m=q.resume.walk||q.resume.reach;
    if(m&&m.id==='edric'&&m.item===storyData[10].steps[3].need)m.id='c10s3';
   }
   if(q.id==='c13'&&q.flags.c13s3&&!q.flags.c13s4){
    var old='La trave raschiò il suolo. Edric si caricò il vecchio. Einar prese la ragazza. Pietra, angolo, corrente d’aria. Fuori.';
    var pending=storyData[13].steps[3].after.split('>')[1];
    function restoreLine(line){if(Array.isArray(line)&&line[1]===old)line[1]=pending;}
    if(q.talk&&Array.isArray(q.talk.lines))q.talk.lines.forEach(restoreLine);
    if(Array.isArray(q.log))q.log.forEach(restoreLine);
    if(Array.isArray(q.notes))q.notes=q.notes.map(function(n){return n===old?pending:n;});
   }
   return q;
 };
 // The combined text belongs on the lectern. Handing it straight to the
 // suspect used to give away his name before the investigation began.
 var objectAt=objectPoint,background=directedBackground;
 objectPoint=function(step){
   if(step.flag==='c12s4'&&f('c12s3'))return [1076,472];
   return step.flag==='c10s3'?[747,423]:objectAt(step);
 };
 directedBackground=function(){
   background();
   if(S.id==='c10'&&!f('c10s3'))icon('libro',747,423,110);
 };
 var access={
  question:t('Il foglio era a Kirkwall a mezzogiorno. A chi chiedo conto della spedizione?',
             'The sheet was in Kirkwall at noon. Who could have sent it?'),
  // 0..3 inspect, 4..7 nominate. Older saves can have four checks and
  // a focus in 0..3. Resume from that evidence without guessing a name.
  sites:4,focusCount:8,
  draw:function(p,b){
   var names=['Tomas','Aila','Einar','Edric'];
   var places=[L('A Birsay','In Birsay'),L('Con Sigurd','With Sigurd'),L('Al mercato con Fionn','At market with Fionn'),L('Turno delle copie','Copying duty')];
   a.card(62,261,829,390);
   names.forEach(function(n,i){
    var y=318+90*i;
    line([106,y+37,860,y+37],'#98764d',1);
    txt(n,126,y,30,ink,'book','left',200);
    if(p.seen&(1<<i))txt(places[i],338,y,27,ink,'normal','left',368);
    txt(p.seen&(1<<i)?L('riscontro','checked'):'?',779,y,24,'#7c301c','bold','center',153);
    b('loc'+i,p.seen===15?L('Indica ','Choose ')+n:n,1184,y,454,p.focus===(p.seen===15?4+i:i));
   });
  },
  tap:function(p,id){
   if(!/^loc[0-3]$/.test(id))return;
   var i=Number(id[3]);
   if(p.seen===15){p.focus=4+i;return;}
   p.seen|=1<<i;
   // Inspecting the fourth row is not a decision, regardless of its order.
   p.focus=p.seen===15?-1:i;
  },
  caption:function(p){
   if(p.seen===15&&p.focus<4)return t('Ora conosco i quattro spostamenti. Chi era al banco a mezzogiorno?','All four accounts are in. Who was at the desk at noon?');
   return [
    t('Controllo sul registro dove si trovava ciascuno dei quattro.','I check the duty register for the whereabouts of all four.'),
    t('La sua firma è sul registro di Birsay, lontano dal banco.','His signature is in the Birsay register, far from the desk.'),
    t('Sigurd conferma che Aila era con lui. Il verbo è suo, ma è partita una copia.','Sigurd confirms Aila was with him. The verb is hers, but a copy travelled.'),
    t('Ricordo il mercato. Fionn può confermarlo.','I remember the market. Fionn can confirm it.'),
    t('Edric aveva una chiave e un turno al banco. Posso chiedere che cosa ha mandato.','Edric had a key and a turn at the desk. I can ask what he sent.')][p.focus%4+1];},
  ready:function(p){return p.seen===15&&p.focus>=4;},
  check:function(p){if(p.focus!==7)return t('Quel testimone era lontano dal banco. Chi vi lavorava?','That witness was away from the desk. Who was working there?');},
  valid7:function(p){
   if(p.done)return p.seen===15&&(p.focus===3||p.focus===7);
   if(p.seen===15)return true;
   return p.focus<0?p.seen===0:p.focus<4&&!!(p.seen&(1<<p.focus));
  },
  hints:[t('Tocca ogni nome per leggerne il turno.','Tap each name to check the shift.'),t('Un turno non è una confessione.','A work shift is not a confession.'),t('Dopo i quattro riscontri seleziona Edric.','After four checks select Edric.')],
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
   a.view('camere744',[['aila',770,813,443,1]]);
   for(var i=0;i<2;i++){
    var x=260+i*437;
    a.caption(i?L('Famiglie','Families'):L('Feriti','Wounded'),x,315,285);
    if(p.seen&(1<<i))strip74(i,x,352,222);
   }
   // The strips themselves select the cloth. The openings in the picture
   // take the second tap, so no alternate map is needed.
   for(i=0;i<2;i++){
     var sx=1056+i*259;
     box(sx-115,259,230,392,16,p.focus===i?'#295558ef':'#081e2fef',p.focus===i?gold:teal,2);
     strip74(i,sx,280,261);
     txt(i?L('Due code','Two tails'):L('Una punta','One point'),sx,594,31,cream,'bold','center',210);
     zone(i?'t6:tail':'t6:tip',sx-115,259,230,392);
     zone(i?'t6:kin':'t6:care',120+i*437,280,280,339);
   }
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
    if(i===3)strip74(1,218,360,182);
    if(p.seen&(1<<i))guide74(97,579,785);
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
 function loading(){return f('c12s1')?{focus:3}:S.trials6&&S.trials6.c12s1||{focus:-1};}
 function aboard(){return total(loading());}
 function ashore(p){return Math.min(2,p.focus+1);}
 function onPier(p,i){return p.focus>0||p.focus===0&&i===(p.seen===2?1:0);}
 var passengers=[['roles2',512,512],['roles4',1024,0],null,['roles4',1024,512]];
 function passenger(j,on,x,feet,size){
   if(j===2)return guest801('passenger',x,feet,size,on?1:-1,on);
   var fig=passengers[j];
   if(!on)oval(x,feet-1,size*.18,4,'#200f0aa3');
   draw('save');draw('move',x,feet);draw('scale',on?1:-1,1);
   draw('img',fig[0],-size/2,-size,size,size,fig[1],fig[2],512,512);draw('restore');
 }
 // View from the opposite side of the repaired timber landing. It sits
 // in front of the hull and behind the three actors on the stone quay.
 var background12=directedBackground;
 directedBackground=function(){
   background12();
   if(S.id!=='c12'||f('c12s2'))return;
   var p=loading(),n=total(p),removed=ashore(p),top=274-removed*7+(n-60)*2;
   draw('save');draw('clip',449,238,551,181,0);
   draw('img','carico72',452,top,540,180);
   for(var j=0;j<n-60;j++)
     passenger(j,true,[581,638,791,848][j],top+141,[109,91,116,97][j]);
   for(j=0;j<2;j++)if(!onPier(p,j))a.chest(j?818:611,top+133,j?'II':'I',82);
   // Obscure the feet and the bottoms of the crates with the gunwale.
   draw('save');draw('clip',452,top+126,540,54,0);
   draw('img','carico72',452,top,540,180);draw('restore');draw('restore');
   for(j=n-60;j<4;j++)passenger(j,false,918+j*55,447-(j%2)*7,[113,95,115,106][j]);
   for(j=0;j<2;j++)if(onPier(p,j))a.chest(687+j*97,456,j?'II':'I',92);
 };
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
 function paintLoad(p,panorama){
    // The paint is on one strake of the illustration. The tide is fixed,
    // cargo changes the draught. The register and the four figures agree.
    var n=total(p),removed=ashore(p),tide=550;
    var lift=removed*14-(n-60)*5,mark=tide-lift,top=mark-228;
    draw('save');draw('clip',52,252,853,407,panorama?0:15);
    draw('img','banchina72',52,252,853,407,0,9,1470,705);
    draw('save');draw('clip',52,252,569,tide-252,0);
    draw('img','carico72',-172,top,768,256);
    // Sun catches the ochre already rubbed into the clinker joint.
    line([54,mark-5,119,mark-3,216,mark-2,315,mark-3,398,mark-7,461,mark-12,509,mark-18],'#d6482cc7',4);
    line([112,mark-4,181,mark-4,235,mark-3,296,mark-4],'#fdac7269',1.8);
    draw('restore');
    // Reflected hull broken up by the wavelets. Keep the wave painting
    // visible underneath and do not move the stone pier with the hull.
    draw('save');draw('alpha',.34);
    for(var r=0;r<6;r++){
      var sourceY=Math.min(724,Math.floor((tide-top)*724/256))-12-13*r;
      draw('img','carico72',-172+(r%2?7:-5),tide+r*7,768,6-r*.53,0,sourceY,2172,12);
    }
    draw('restore');
    var rail=top+180;
    for(var j=0;j<4;j++){
      var on=j<n-60,x=on?[101,156,292,350][j]:599+j*49,feet=on?rail:481-(j%2)*7;
      var size=on?[93,78,99,82][j]:[112,92,111,101][j];
      passenger(j,on,x,feet,size);
    }
    // Hide the legs behind the gunwale; the people have actually embarked.
    draw('save');draw('clip',52,top+177,550,tide-top-201,0);
    draw('img','carico72',-172,top,768,256);draw('restore');
    for(j=0;j<2;j++){
      var down=onPier(p,j);
      a.chest(down?768+j*89:113+j*228,down?493:rail-3,j?'II':'I',down?87:91);
    }
    draw('restore');
    if(!panorama){
      a.caption(n+' / 64',163,290,177);
      a.caption((64-n)+L(' a terra',' ashore'),771,290,220);
      box(52,252,853,407,15,null,gold,2);
    }
 }
 dock.paintLoad72=function(){
    // Keep the walkable deck of the foreground ship. Beyond the rail
    // show the exact same jetty, crew and cargo as the close inspection.
    var k=1500/853;
    draw('save');draw('move',-52*k,-252*k);draw('scale',k,k);
    paintLoad(loading(),true);
    draw('restore');
    badge(651,275,aboard()+' / 64',296);
 };
 a.add('c12s1',t('La linea di carico','The load line'),{
  question:t('Tieni il segno rosso dello scafo sopra il pelo dell’acqua.','Keep the red mark on the hull above the water.'),
  sites:2,focusCount:4,valid7:function(p){return !p.done||p.focus===3;},
  reset:function(){dock.tally(S);world8.observe(7);},
  draw:function(p,b){
    paintLoad(p,false);
    var removed=ashore(p);
    var n=total(p),measure=550-removed*14+(n-60)*5;
    zone('t6:line',53,measure-29,473,69);
    for(var i=0;i<2;i++)if(!onPier(p,i))
      zone(i&&removed===0?'t6:second':'t6:unload',57+i*228,measure-137,113,106);
    if(n<64)zone('t6:pair',567+(n-60)*49,346,204-(n-60)*49,144);
    box(935,252,512,407,15,'#081e2fef',gold,2);
    txt(L('Terza barca','Third boat'),1191,310,38,gold,'book','center',478);
    txt(removed+L(' / 2 casse a terra',' / 2 crates ashore'),1191,389,33,cream,'bold','center',464);
    txt(n+L(' / 64 a bordo',' / 64 aboard'),1191,448,33,cream,'bold','center',464);
    txt(n===64?L('Tutti imbarcati','All aboard'):L('Tocca casse e passeggeri','Tap crates and passengers'),1191,547,29,teal,'bold','center',461);
    txt(L('Tocca il segno rosso per leggerlo','Tap the red mark to check it'),1191,599,26,cream,'normal','center',457);
  },
  tap:function(p,id){
    if(id==='line')return p.focus<0?t('La vernice sfiora l’acqua. Non c’è margine.','The paint touches the water. No margin left.'):
      p.focus===0?t('Il segno è risalito. Una cassa è ancora sulla barca.','The mark has risen. One crate is still aboard.'):
      t('L’acqua resta sotto il segno.','The water stays below the mark.');
    if((id==='unload'||id==='second')&&p.focus<1){
      p.seen=p.focus<0?(id==='second'?2:1):3;
      p.focus++;
    }
    if(id==='pair'){
     if(p.focus<1)return t('La corrente inclina lo scafo. Devo liberare posto anche per la seconda coppia.','The current rolls the boat. I need space for the second pair too.');
     if(p.focus<3)p.focus++;
     dock.tally(S);world8.observe(7);
    }
  },
  ready:function(p){return p.focus===3;},
  caption:function(p){return [t('Sessanta a bordo. L’acqua è alla linea.','Sixty aboard. The water is at the line.'),t('Una cassa è a terra. L’altra pesa altrettanto.','One crate ashore. The other weighs as much.'),t('La linea è risalita. Restano quattro persone.','The line has risen. Four people are waiting.'),t('Sessantadue. Due sono ancora sul pontile.','Sixty-two. Two people still on the jetty.'),t('Sessantaquattro. Il segno resta sopra l’acqua.','Sixty-four. The mark stays above the water.')][p.focus+1];},
  hints:[t('Guarda la linea rispetto all’acqua.','Compare the mark with the water.'),t('Due casse fanno spazio per quattro.','Two crates make space for four.'),t('Sbarca due casse, poi imbarca le due coppie.','Unload both crates, then board the two pairs.')]
 });
 // A player can stand still for as long as needed at any of these moments.
 function action(flag,room,title,question,states,paint,choices,tip,order){
  var count=states.length-1;
  a.add(flag,title,{
   room:room,question:question,focusCount:count,valid7:function(p){return !p.done||p.focus===count-1;},
   draw:function(p,b){
    var i=p.focus+1;
    paint(i);
    a.list(b,order.map(function(j){return [choices[j][0],choices[j][1],j<i];}));
   },
   tap:function(p,id){var j=choices.findIndex(function(c){return c[0]===id;});if(j===p.focus+1)p.focus++;else if(j>=0&&j>p.focus)return choices[j][2];},
   ready:function(p){return p.focus===count-1;},
   caption:function(p){return states[p.focus+1];},
   hints:[states[0],states[1],tip]
  });
 }
 // Runa directs the bucket line on the quay. The messenger sends us to
 // Sigurd, who has been cut off in the alley. Keep the two casts separate.
 storyData[12].backdrop=function(flags){return flags.c12s2?'luogo6b':'passerella';};
 var quay=scenes.c12.setup,arrangeAlley=directPlaces;
 scenes.c12.setup=function(){
   quay();
   if(!f('c12s2')){
     building=building.filter(function(q){return q.actor!=='sigurd';});
     return;
   }
   building=building.filter(function(q){return q.actor!=='runa';});
   var rescue=S.trials6&&S.trials6.c12s5,safe=rescue&&rescue.focus>=0;
   n('ragazzo',safe?1365:840,safe?877:843,function(){
     note(safe?L('È al riparo con Einar.','He is safe with Einar.'):L('Il ragazzo piange senza far rumore.','The boy is weeping silently.'),2200);
   });
 };
 directPlaces=function(group){
   arrangeAlley(group);
   if(S.id!=='c12'||!f('c12s2'))return;
   group.forEach(function(q){
     if(q.id==='c12s4')q.px=639;
     if(q.actor!=='sigurd')return;
     q.mx=343;q.foot=809;q.px=612;q.py=843;
     blockActor(q);q.direction=-1;q.gesture='reach';
   });
 };
 // If the player backs out of the action after the hand-off or after the
 // roof falls, the atlas must not permit a return through the blocked path.
 function closeRoute(area,flag,stage){
   var wasOpen=area.on;
   area.on=function(c){
     var p=S.trials6&&S.trials6[flag];
     return wasOpen(c)&&!(p&&p.focus>=stage);
   };
 }
 closeRoute(dock,'c12s5',0);
 closeRoute(expeditions6.areas.find(function(s){return s.id==='vallo';}),'c13s4',1);
 // The broken palisade already contains the lodged shield. Once it is free,
 // cut to the original painting of Svan and Sigurd. Runa has not arrived yet.
 action('c12s5','luogo6b',t('Tre passi','Three steps'),t('Svan · Tra il ragazzo e Sigurd','Svan · Between the boy and Sigurd'),
  [t('Einar ha entrambe le mani libere. Metti il ragazzo al sicuro.','Einar has both hands free. Get the boy to safety.'),
   t('Einar tiene il ragazzo al riparo. Il bordo dello scudo è preso nel legno.','Einar shelters the boy behind him. The rim of the shield is caught in the timber.'),
   t('Lo scudo si libera. Una punta arriva bassa da destra. Sigurd non la vede.','The shield comes free. A spear comes in low from the right. Sigurd cannot see it.'),
   t('Svan si mette fra la punta e Sigurd. Dietro di lui, Einar porta via il ragazzo.','Svan steps between the spear and Sigurd. Behind him, Einar leads the boy away.')],
  function(i){
    if(i<2){
     a.view('luogo6b',[['sigurd',437,805,487,-1,true],['svan',i?687:716,854,463,i?-1:1,!!i],
        ['einar',i?1135:1195,866,467,-1,!i],['ragazzo',i?1320:940,873,318,i?1:-1,!!i]]);
    }else{
     draw('save');draw('clip',52,252,853,407,15);
     draw('move',957,0);draw('scale',-1,1);
     if(i===2)draw('img','scena6_0',52,252,853,407,385,146,639,305);
     else draw('img','scena6_0',52,242,853,427);
     draw('restore');box(52,252,853,407,15,null,gold,2);
    }
  },
  [['child',t('Affida il ragazzo a Einar','Give the boy to Einar')],['shield',t('Ruota lo scudo','Turn the shield'),t('Il bordo urterebbe il ragazzo.','The rim would hit the boy.')],['stay',t('Copri Sigurd','Shield Sigurd'),t('Sigurd è ancora bloccato.','Sigurd is still trapped.')]],
  t('Prima il ragazzo, poi lo scudo. Infine copri Sigurd.','First the boy, then the shield. Then protect Sigurd.'),[1,0,2]);
 // Keep the last painting through the funeral coda. Showing the normal
 // playing area on that line would put Svan back on his feet on the quay.
 plates6[1].to=8;
 function scribes(i){
   var man=i?['roles1',651,5,238,502]:['actroles1',645,8,227,500];
   var girl=i?['roles4',1136,526,292,498]:['actroles4',1136,525,235,496];
   peopleSprite(man,i?872:522,i?809:692,i?438:354,i?1:-1,0,false,false,0,false,'bow');
   peopleSprite(girl,i?1322:705,i?850:717,i?405:337,1,0,false,false,0,false,'listen');
 }
 function exitBarrier(i){
   // A scorched plank from the palisade falls into the stone arch.
   draw('save');draw('move',601,i===2?588:293);draw('turn',i===2 ? .33:-.07);
   draw('turn',Math.PI/2);
   box(-29,-279,68,580,3,'#20120dc7');
   draw('img','luogo6b',-35,-281,65,568,173,88,26,204);
   draw('restore');
   if(i===2){
    [[367,686,121],[508,666,87],[562,712,116],[743,672,156],[636,720,75],[722,699,62],[804,713,104]].forEach(function(q){icon('sasso',q[0],q[1],q[2]);});
   }
 }
 action('c13s4','luogo6c',t('Nessuno rientra','No going back'),t('Due copisti, una cassa. Il tetto sta cedendo.','Two scribes, one chest. The roof is giving way.'),
  [t('Edric sostiene il vecchio. Einar ha preso per mano la ragazza. La cassa quattro è ancora a terra.','Edric supports the old man. Einar has taken the girl’s hand. Chest four is still on the ground.'),
   t('Entrambi i copisti sono fuori. Il tetto geme. Lucius si volta verso la cassa.','Both scribes are out. The roof groans. Lucius turns towards the chest.'),
   t('Shen sbarra il passaggio con il bastone. Alle sue spalle la trave precipita sulla soglia.','Shen blocks the way with his staff. Behind him the beam crashes across the threshold.')],
  function(i){
   a.view('luogo6c',[]);
   draw('save');draw('clip',52,252,853,407,15);
   draw('move',52,127);draw('scale',.569,.569);
   exitBarrier(i);
   if(i<2){
    scribes(i);
    actBody('edric',i?702:355,i?833:775,i?448:416,1,0,false,false,0,i===0);
    actBody('einar',i?1076:931,i?863:794,i?462:420,i?1:-1,0,false,false,0,true);
   }else{
    actBody('shen',822,851,441,1,0,false,false,0,true);
    actBody('lucius',1129,838,436,-1,0,false,false,0,true);
    draw('save');draw('move',976,699);draw('turn',-.23);draw('scale',1,.43);draw('turn',.51);
    icon('bastone',0,0,390);draw('restore');
   }
   draw('restore');
   a.chest(155,627,'IV');
  },
  [['out',t('Accompagna i copisti fuori','Lead the scribes out')],['bar',t('Blocca il rientro','Block the way back'),t('Due persone sono ancora sulla soglia.','Two people are still at the threshold.')]],
  t('Lascia la cassa, accompagna fuori i copisti e chiudi il passaggio.','Leave the chest, lead the scribes out and block the way.'),[1,0]);
 // After the last words the mill must not offer a second conversation with
 // Lucius. Keep his place unchanged until that line has actually been spoken.
 storyData[14].backdrop='luogo6d';
 expeditions6.areas.find(function(s){return s.id==='mulino';}).sites[1][1]='luogo6d';
 var mill=scenes.c14,arrange=mill.setup;
 mill.setup=function(){
   arrange();
   if(f('c14s4')&&voice()!=='lucius')building=building.filter(function(q){return q.actor!=='lucius'&&q.id!=='c14x0';});
 };
 action('c14s5','mugnaio744',t('Il mantello di Lucius','Lucius’s cloak'),t('Al mulino · Che cosa conservare di Lucius?','At the mill · What shall we keep of Lucius?'),
  [t('La riga dopo XVII è vuota. Resta il mantello, con il foro di brace e la nota sulle riparazioni.','The line after XVII is blank. The cloak remains, with its burnt hole and a note on repairs.'),
   t('Einar ripiega il mantello e infila la nota fra le pieghe della lana.','Einar folds the cloak and slips the note between the folds of wool.')],
  function(i){
   draw('save');draw('clip',52,252,853,407,15);
   oath74(i?7:6,52,252,853,407);
   draw('restore');box(52,252,853,407,15,null,gold,2);
  },[['fold',t('Ripiega il mantello','Fold the cloak')]],t('Riponi il mantello.','Put the cloak away.'),[0]);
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
    draw('save');draw('clip',52,252,853,407,15);
    draw('img','banchina72',52,252,853,407,0,89,855,408);
    for(var i=0;i<2;i++){
      var x=273+397*i,y=p.focus===i?823:568;
      a.caption(i?'B  ·  York':'A  ·  Bergen',x,297,315);
      if(p.focus===i){
        a.caption(L('Nave perduta','Ship lost'),x,488,281,'#ffb58c');
        continue;
      }
      draw('save');draw('clip',x-195,310,390,299,0);
      draw('img','rientro72',x-194,y-208,388,259);
      if(!i)a.chest(x-69,y-2,'I',97);
      if(i===(p.seen&1))a.chest(x+67,y-2,'II',97);
      if(!i||p.seen&2)icon('chiave',x,y+15,63);
      draw('restore');
    }
    draw('restore');box(52,252,853,407,15,null,gold,2);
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
