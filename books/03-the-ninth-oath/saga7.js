// III · Test the marks against physical evidence, then return to the House.
// Echoes cannot assign a name, a date or a translation to the evidence.
;(function(){
  function t(a,b){return [a,b];}
  var L=caseL,T7=casePhrase,aqua='#abe0d7',copper='#d6a467',navy='#0d2836',amber='#ffb486';
  function person(id,x,y,h,dir,reach){actBody(id,x,y,h,dir,0,false,false,actorSeed(id),!!reach);}
  function vista(room){
    draw('save');draw('clip',56,251,860,412,16);
    draw('move',-10,81);draw('scale',.66,.66);drawRoom(room);
  }
  function button(b,id,s,line,active){b(id,s,1183,312+141*line,473,active);}
  function add(flag,title,label,page){trialDefine6(flag,{title:title,label:label,pages:[page]});}
  function state(k){return S.trials6&&S.trials6[k];}
  function label(x,y,w,s,c){
    box(x-w/2,y-22,w,44,10,navy,c||copper,2);
    txt(s,x,y,26,c||gold,'bold','center',w-24);
  }

  var stone={
    question:t('Il ritmo cambia dopo una pausa. Basta per contare gli incisori?','The rhythm changes after a pause. Is that enough to count the carvers?'),
    sites:1,focusCount:2,
    draw:function(p,b){
      vista('cortile');person('otryg',364,838,469,1,true);draw('restore');
      box(399,273,494,366,14,'#635a50','#bdaf8d',5);
      box(423,291,446,334,8,p.seen?'#627176':'#888478');
      for(var i=0;i<9;i++){
        var x=448+i*49,deep=i<4,y=deep?469:390;
        line([x,336,x+8,y],p.seen?(deep?'#071e28':'#34434a'):'#4e4b46',deep?20:9);
        line([x-9,336,x-1,y],p.seen?aqua:'#c4b598',3);
        if(p.seen)oval(x+7,y,deep?13:7,deep?20:9,'#285468');
        if(p.focus===1&&i===5)line([x,336,x+8,430],aqua,6);
      }
      line([635,317,635,500],gold,3);
      label(541,553,199,L('Prima','Before'));label(752,553,199,L('Dopo','After'));
      button(b,'water',t('Bagna la lastra','Wet the slab'),0,!!p.seen);
      button(b,'two',t('Due incisori','Two carvers'),1,p.focus===0);
      button(b,'recut',t('Prova il ripasso','Try recutting'),2,p.focus===1);
    },
    tap:function(p,id){
      if(id==='water'){p.seen=1;p.focus=-1;}
      if(id==='two'||id==='recut'){
        if(!p.seen)return t('Otryg aspetta che versi l’acqua sulla pietra.','Otryg is waiting for me to pour the water.');
        p.focus=id==='two'?0:1;
      }
    },
    caption:function(p){
      if(p.focus===0)return t('Otryg • E se prendessi un ferro più sottile e ripassassi il mio segno?','Otryg • What if I picked up a finer chisel and recut my own mark?');
      if(p.focus===1)return t('La punta entra nel vecchio solco. Può cambiare la pressione della stessa mano.','The point fits into the old groove. The same hand can apply different pressure.');
      if(p.seen)return t('Prima della pausa i solchi trattengono più acqua. Dopo, la punta è sottile.','Before the pause the grooves hold more water. Afterwards the point is finer.');
      return t('Prima del silenzio ho sentito colpi lenti e pesanti. Poi, colpi rapidi.','Before the silence the blows felt heavy and slow. Then they came quickly.');
    },
    ready:function(p){return !!p.seen&&p.focus===1;},
    confirm:t('Riferisci ad Aila','Tell Aila'),
    hints:[t('Osserva la profondità.','Look at depth.'),t('Un utensile diverso prova una mano diversa?','Does a different tool prove a different hand?'),t('Bagna la pietra e prova il ripasso.','Wet the slab and try recutting.')]
  };
  add('c02s4',t('L’acqua nei solchi','Water in the grooves'),t('Einar · Otryg','Einar · Otryg'),stone);

  var ash={
    question:t('Dove finisce la traccia? Metti al sicuro la pergamena senza aprire la piega.','Where does the trace end? Protect the parchment without opening the fold.'),
    focusCount:3,
    draw:function(p,b){
      box(64,253,854,407,15,'#2f2825',copper,3);
      for(var j=0;j<5;j++){
        line([87,327+j*71,888,318+j*71],'#716155',3);
        line([175+j%2*104,255+j*71,180+j%2*104,325+j*71],'#716155',4);
      }
      line([112,560,282,449,384,507,495,416],'#c66137',10);
      box(553,309,288,273,8,'#130d0b','#7b6e5f',14);
      if(p.focus>=0){
        line([495,416,552,380,637,377],gold,9);
        box(597,384,201,155,8,'#6e411e',copper,5);
        box(610,404,174,107,4,'#e7d09f');
        for(j=0;j<4;j++)line([635,424+j*20,712,424+j*20],'#7a5137',3);
        line([735,404,748,458,737,509],'#805539',3);
        if(p.focus===2)icon('panno',697,460,203);
      }
      label(285,303,361,L('Yrsa · 45 respiri','Yrsa · 45 breaths'));
      button(b,'trace',t('Segui la fessura','Follow the crack'),0,p.focus>=0);
      button(b,'unfold',t('Apri la piega','Open the fold'),1,p.focus===1);
      button(b,'cover',t('Avvolgi le tavolette','Wrap the boards'),2,p.focus===2);
    },
    tap:function(p,id){
      if(id==='trace')p.focus=0;
      if(id==='unfold'||id==='cover'){
        if(p.focus<0)return t('Non vedo ancora dove sono le tavolette.','I cannot see the boards yet.');
        p.focus=id==='unfold'?1:2;
      }
    },
    caption:function(p){
      if(p.focus===1)return t('Aila mi ferma. La piega si sta sbriciolando. Il panno è asciutto.','Aila stops me. The fold is crumbling. The cloth is dry.');
      if(p.focus===2)return t('La pagina resta fra le assi. Scrivo «novem?» con un punto interrogativo.','The page stays between the boards. I write “novem?” with a question mark.');
      return t('Yrsa ha contato i respiri. La parola l’ho sentita io. Potrei averla completata.','Yrsa counted the breaths. I heard the word. I may have filled it in.');
    },
    ready:function(p){return p.focus===2;},
    hints:[t('Guarda dove si spezza la linea.','Look where the line breaks.'),t('Le assi fanno da sostegno.','The boards lend support.'),t('Segui la fessura e avvolgi le tavolette.','Follow the crack and wrap the boards.')]
  };
  add('c10s5',t('Il bordo della cenere','The edge of the ash'),t('Einar · La nicchia','Einar · The recess'),ash);
  // Same sightline, table edge and hands for two very different gestures.
  function table(p,b,bread){
    var near=p.focus===0,leaving=!bread&&p.focus===1;
    vista(leaving?'cortile':'sala');
    if(!leaving)person('yrsa',440,812,454,1,bread);
    person('fionn',near?916:1177,814,456,-1,near);
    if(!leaving){
      box(510,591,476,199,8,'#482b21','#2c160e',6);
      for(var i=0;i<5;i++)line([524,620+i*37,975,620+i*37],'#77462b',5);
      box(476,554,542,62,7,'#975932','#422512',7);
      line([494,569,999,569],'#cf9253',6);
      if(bread){
        var x=near?863:726;
        oval(x,541,94,33,'#72431c');
        oval(x,521,89,44,'#cf8e3d','#835020',4);
        for(i=0;i<3;i++)line([x-45+i*40,496,x-61+i*40,535],'#f4c989',8);
      }else{
        poly([549,456,683,456,662,532,637,541,637,558,592,558,592,541,567,530],'#b77737','#5b381d',6);
        oval(616,456,67,13,'#4e2b22','#ffc78b',6);
        line([567,497,667,497],gold,6);
      }
    }
    draw('restore');
    button(b,bread?'share':'cup',bread?t('Accetta il pane','Take the bread'):t('Avvicinati alla coppa','Move to the cup'),0,near);
    button(b,bread?'stay':'alone',bread?t('Resta al tavolo','Stay at the table'):t('Esci da solo','Go out alone'),1,p.focus===1);
    label(1183,601,467,bread?L('Dopo l’incendio','After the fire'):L('Dopo la confessione','After the confession'));
  }
  var cup={
    question:t('Da quattro anni Yrsa mi passa la coppa. Oggi la tiene ferma.','For four years Yrsa has passed me the cup. Today she holds it still.'),
    focusCount:2,draw:function(p,b){table(p,b,false);},
    tap:function(p,id){if(id==='cup'||id==='alone')p.focus=id==='cup'?0:1;},
    caption:function(p){
      if(p.focus===0)return t('Mi avvicino. Yrsa non allunga la mano. È ora di lasciarle spazio.','I move closer. Yrsa does not reach out. Time to give her room.');
      if(p.focus===1)return t('Attraverso il cortile da solo. Mi fermo sulla soglia per parlarle.','I cross the yard alone. I pause on the threshold to speak to her.');
      return t('Fionn • Ho ancora il suo nastro nella borsa. Come posso chiederle di ascoltarmi?','Fionn • Her ribbon is still in my bag. How do I ask her to listen?');
    },
    ready:function(p){return p.focus>=0;},
    hints:[t('Osserva la coppa.','Look at the cup.'),t('Yrsa aspetta.','Yrsa waits.'),t('Avvicinati oppure attraversa il cortile.','Approach her or cross the yard.')],
    confirm:t('Parla a Yrsa','Speak to Yrsa')
  };
  add('c07s5',t('La mano ferma','The still hand'),t('Fionn · La sala','Fionn · Hall'),cup);

  function roomPlan(p){
    var marked=p.focus>=0,free=p.focus===2;
    box(391,263,594,388,13,'#18292d','#926341',6);
    for(var i=0;i<8;i++)line([401+i*81,283,401+i*81,636],'#33484b',3);
    for(i=0;i<2;i++){
      var x=437+i*343,selected=p.seen&(1<<i);
      box(x,283,143,69,4,selected?'#93c4d2':'#394f52',gold,4);
      line([x+71,283,x+71,351],'#604d32',6);
      line([x,317,x+143,317],'#604d32',6);
      txt(i?L('Est','East'):L('Ovest','West'),x+71,378,23,cream,'bold','center',137);
      if(selected)line([x+71,312,x+71,328],'#b67e40',4);
    }
    var cord=free?aqua:p.focus===1?'#ef9965':gold;
    if(p.seen){
      line([p.seen&1?508:852,315,686,315,686,614],cord,4);
      if(p.seen&2)line([686,315,852,315],cord,4);
      for(i=0;i<12;i++)oval(686,338+i*24,5,5,cord);
    }
    if(marked){
      for(i=0;i<3;i++){
        var xx=i===2?(free?811:637):460,yy=i===2?418:412+i*105;
        box(xx,yy,120,87,6,i===2?'#84562f':'#47433a','#fae6c6',3);
        box(xx+8,yy+9,27,69,4,'#ecdbb9');
        if(i===2)txt(L('Io','Me'),xx+78,yy+44,27,cream,'book');
      }
      if(!free)line([686,419,686,504],'#f27f49',9);
    }
    label(686,614,251,free?L('Via libera','Clear way'):L('Passaggio','Passage'),cord);
  }
  var plan={
    question:t('Misura le due finestre. Halli vuole una via libera tra letti e porta.','Measure both windows. Halli wants an open path from beds to door.'),
    sites:2,focusCount:3,
    draw:function(p,b){
      draw('save');draw('clip',57,255,930,402,12);draw('move',-73,73);draw('scale',.66,.66);
      drawRoom('cortile');person('otryg',340,846,435,1,true);person('halli',586,843,333,1,true);draw('restore');
      roomPlan(p);
      if(p.focus<0){
        b('west',t('Finestra ovest','West window'),1223,311,427,!!(p.seen&1));
        b('east',t('Finestra est','East window'),1223,450,427,!!(p.seen&2));
        b('mark',t('Gesso di Halli','Halli’s chalk'),1223,594,427,p.seen===3);
      }else{
        b('old',t('Tieni il mio letto','Keep my old bed'),1223,330,427,p.focus===1);
        b('move',t('Sposta il segno','Move the mark'),1223,467,427,p.focus===2);
        b('measure',t('Rimisura','Measure again'),1223,604,427,false);
      }
    },
    tap:function(p,id){
      if(p.focus<0){
        if(id==='west'||id==='east')p.seen|=id==='west'?1:2;
        if(id==='mark'){
          if(p.seen!==3)return t('Otryg tiene un capo. Devo tendere la corda fra entrambe le finestre.','Otryg holds one end. I need to stretch the line between both windows.');
          p.focus=0;
        }
      }else if(id==='old'||id==='move')p.focus=id==='old'?1:2;
      else if(id==='measure'){p.focus=-1;p.seen=0;}
    },
    caption:function(p){
      if(p.focus===0)return t('Halli ha segnato il mio vecchio posto. La corda passa proprio sotto il letto.','Halli marked my old place. The cord runs underneath the bed.');
      if(p.focus===1)return t('La via è bloccata. Dovremmo scavalcare il letto per raggiungere la porta.','The way is blocked. We would have to climb over the bed to get out.');
      if(p.focus===2)return t('Halli cancella il vecchio segno. Ora si arriva alla porta anche al buio.','Halli erases the old mark. We can reach the door even in the dark.');
      if(p.seen===3)return t('La corda è tesa. Passo a Halli il carbone.','The line is taut. I pass Halli the charcoal.');
      return t('Otryg • Due finestre, più ragazzi. Dove passano quando si alzano?','Otryg • Two windows, more children. Where do they walk when they get up?');
    },
    ready:function(p){return p.focus>0;},
    check:function(p){if(p.focus===1)return t('Halli • Prova a raggiungere la porta con le braccia occupate. Sposta solo il segno del letto.','Halli • Try to reach the door with your arms full. Move just the bed mark.');},
    hints:[t('Ogni finestra ha un piolo.','There is a peg at each window.'),t('La corda segna il passaggio.','The line marks the passage.'),t('Misura a est e a ovest, segna i letti e sposta il tuo.','Measure east and west, mark the beds, then move yours.')],
    confirm:t('Prova a passare','Test the path')
  };
  add('c18s1',t('Il mio vecchio posto','My old place'),t('Einar · Dormitorio','Einar · Dormitory'),plan);
  var bread={
    question:t('Yrsa posa il pane davanti a Fionn. Il posto di fronte a lei è libero.','Yrsa sets bread in front of Fionn. The seat opposite her is free.'),
    focusCount:2,draw:function(p,b){table(p,b,true);},
    tap:function(p,id){if(id==='share'||id==='stay')p.focus=id==='share'?0:1;},
    caption:function(p){
      if(p.focus===0)return t('Fionn • Prendo il pane. Non posso far dire a quel gesto più di quanto lei voglia.','Fionn • I take the bread. I cannot make that gesture say more than she intends.');
      if(p.focus===1)return t('Mi siedo. Il pane resta tra noi. La mano di Yrsa non si muove.','I sit down. The bread stays between us. Yrsa’s hand is still.');
      var d=state('c07s5');
      if(d&&d.focus===1)return t('L’ultima volta ho attraversato da solo il cortile. Posso restare.','Last time I crossed the yard alone. I can stay.');
      return t('La stessa tavola. Lì teneva la coppa.','The same table. That’s where she held the cup.');
    },
    ready:function(p){return p.focus>=0;},
    hints:[t('Guarda il posto libero.','Look at the free seat.'),t('L’offerta riguarda il pane.','The offer is bread.'),t('Scegli se prenderlo o aspettare con lei.','Choose whether to take it or wait with her.')],
    confirm:t('Ascolta Yrsa','Listen to Yrsa')
  };
  add('c18s4',t('Il pane sulla tavola','Bread on the table'),t('Fionn · La sala','Fionn · Hall'),bread);
  var area=expeditions6.areas.find(function(a){return a.id==='casa';}),paint=area.paint,returned=area.returned,desc=area.description7;
  function changed(i,c){return c===18&&i===1&&f('c18s1');}
  var chalk='I segni di Halli restano ai lati della corda. In mezzo, la via per la porta.~Halli’s chalk marks flank the cord. In the middle, a passage to the door.';
  area.returned=function(i,c,d){return changed(i,c)?chalk:returned(i,c,d);};
  area.description7=function(i,c,d){return changed(i,c)?chalk:desc&&desc(i,c,d);};
  area.paint=function(i,c,d){
    paint(i,c,d);if(!changed(i,c))return;
    line([367,714,807,645,1044,635,1128,605],aqua,5);
    line([448,661,414,598,572,580,615,632,448,661],cream,4);
    line([737,610,702,551,841,533,893,595,737,610],cream,4);
  };
  var notes=fieldNotes6;
  fieldNotes6=function(){
    var rows=notes();
    if(f('c18s1')&&state('c18s1'))rows.unshift({title:L('Il letto spostato','The moved bed'),body:caseValue(chalk.split('~'))});
    if(f('c18s4')&&state('c18s4'))rows.unshift({title:L('Il pane','Bread'),body:state('c18s4').focus===0?
      L('Fionn ha preso il pane. Yrsa non gli ha passato la coppa.','Fionn took the bread. Yrsa did not pass him the cup.'):
      L('Fionn è rimasto al tavolo. La coppa è ancora di Yrsa.','Fionn stayed at the table. The cup is still Yrsa’s.')});
    return rows;
  };
  var validate=trialCursorValid6;
  trialCursorValid6=function(p,page){
    if(!validate(p,page))return false;
    if(page===stone&&p.focus>=0&&!p.seen)return false;
    if(page===plan&&p.focus>=0&&p.seen!==3)return false;
    if([stone,ash,cup,plan,bread].includes(page)&&p.done)return page.ready(p)&&(page!==plan||p.focus===2);
    return true;
  };
})();
