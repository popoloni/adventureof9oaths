// II-A · The gorge. New panels share the ordinary trial cursor, autosave,
// slots and chapter snapshots. No cue, animation or timer advances the story.
;(function(){
  function t(it,en){return [it,en];}
  var l=caseL,blue='#b9e8e4',night='#061b27ec',copper='#f3be75';
  var gorge=expeditions6.areas.find(function(a){return a.id==='gola';});
  function earlier(site){
    // The player may remember the route. Einar knows only what Fionn told him.
    return typeof world8!=='undefined'&&!!(world8.extra().toldII&(1<<site));
  }
  function tag(x,y,w,s,c){
    box(x-w/2,y-23,w,46,9,night,c||gold,1.5);
    txt(s,x,y,25,c||cream,'bold','center',w-23);
  }
  function person(id,x,y,h,dir,reach){
    actBody(id,x,y,h,dir,0,false,false,actorSeed(id),!!reach);
  }
  function landscape(room,x,y,w,h,foot,scale,reverse){
    draw('save');draw('clip',x,y,w,h,14);
    draw('move',x+w/2-750*scale,y+h-30-foot*scale);
    draw('scale',scale,scale);
    if(reverse){draw('save');draw('move',1500,0);draw('scale',-1,1);}
    drawRoom(room);
    if(reverse)draw('restore');
  }
  // Preserve the three old observation bits, but let each memory stand
  // on its own illustration. In the Echo the water is on the other side.
  var previousTrial=trialDraw6;
  var fragments={
    c08s1:[0,'varco744',[
      ['croce744',448,44,432,398],
      ['varco744',178,73,481,444],
      ['varco744',560,270,337,311]
    ]],
    c09s0:[1,'cenere744',[
      ['braci745',108,0,650,600],['ciotola745',120,0,650,600],['racconti745',121,0,650,600]
    ]],
    c15s1:[1,'reliquie745',[
      ['lama745',95,0,770,600],['eco745',42,0,770,600],['attese745',65,0,770,600]
    ]]
  };
  trialDraw6=function(){
    var detail=fragments[U.trial6];
    if(U.panel!=='trial6'||!detail)return previousTrial();
    var p=S.trials6[U.trial6],funeral=harp();
    if(!funeral&&p.index!==detail[0])return previousTrial();
    var pages=trialsByStep6[U.trial6].pages,memory=pages[p.index],closeups=detail[2];
    scenePic(funeral?memory.room:detail[1]);box(0,0,1500,1000,0,'#051324c9');
    box(0,0,1500,150,0,night);
    emblem(85,77,90);
    var title=funeral?trialText6(memory.label).toUpperCase():
      U.trial6==='c09s0'?l('ECO · IL VALLO','ECHO · THE WALL'):
      l('ECO','ECHO')+'   /   '+(p.index+1)+' · '+pages.length;
    txt(title,166,42,24,gold,'bold','left',930);
    txt(trialText6(memory.title),166,99,48,cream,'book','left',1010);
    ribbon('t6:pause',l('Pausa','Pause'),1330,78,242,83);
    txt(trialText6(memory.question),750,199,32,cream,'bold','center',1360);
    if(funeral)memory.draw(p,function(id,label,x,y,w){ribbon('t6:'+id,label,x,y,w,83);});
    else memory.points.forEach(function(q,i){
      var cut=closeups[i],seen=!!(p.seen&(1<<i)),hot=p.focus===i;
      var x=48+478*i;
      draw('save');draw('clip',x,246,448,414,16);
      // Keep the red flank and the smaller fire above the caption.
      draw('img',cut[0],x,246,448,U.trial6==='c15s1'?349:414,cut[1],cut[2],cut[3],cut[4]);
      if(!seen)box(x,246,448,414,0,'#09253b49');
      box(x,595,448,65,0,hot?gold:night);
      txt(trialText6(q[3]),x+224,627,30,hot?ink:cream,'bold','center',390);
      draw('restore');
      box(x,246,448,414,16,null,seen?gold:blue,hot?5:2);
      if(seen)star(x+412,285,18,gold);
      zone('t6:p'+i,x,246,448,414);
    });
    box(0,688,1500,312,0,night);line([65,689,1435,689],gold,2);
    var words=U.trialMsg6?trialText6(U.trialMsg6):funeral?trialText6(memory.caption(p)):
      p.focus<0?l('Tocca le tre immagini per ascoltare i ricordi.','Touch the three pictures to hear the memories.'):trialText6(memory.points[p.focus][4]);
    var lines=wrap(words,78);
    lines.forEach(function(s,i){txt(s,750,760+36*(i-(lines.length-1)/2),31,U.trialMsg6?gold:cream,'normal','center',1350);});
    ribbon('t6:back',l('Torna','Back'),174,902,254,83);
    ribbon('t6:hint',l('Indizio','Hint')+'  '+p.help+'/3',475,902,294,83);
    ribbon('t6:reset',l('Riprova','Reset'),827,902,294,83);
    if(funeral?memory.ready(p):p.seen===7)ribbon('t6:ok',trialText6(memory.confirm),1251,902,389,83,true);
    else if(funeral)txt(l('In corso','In progress'),1251,902,33,blue,'book');
    else txt(memory.points.filter(function(q,i){return p.seen&(1<<i);}).length+' / 3',1251,902,35,blue,'book');
    return true;
  };
  function bearing(x,turn,label){
    // A turn is a change of orientation. Keep the stream, the bank and
    // the cross together inside the turning frame, without stretching it.
    draw('save');draw('move',x,414);draw('clip',-226,-164,452,328,14);
    draw('turn',turn*Math.PI/2);
    draw('img','croce744',-233,-233,466,466,252,31,568,568);
    draw('restore');
    box(x-226,250,452,328,14,null,turn?gold:blue,2);
    tag(x,283,408,label);
  }
  function river(x,y,dir,arrow){
    // Two permanent bearings and a short drift of leaves after a turn.
    // The positions of all characters are independent of this clock.
    draw('save');draw('move',x,y);
    draw('save');draw('clip',-93,-126,186,252,19);
    draw('img','luogo6b',-93,-126,186,252,455,139,189,256);
    draw('restore');box(-93,-126,186,252,19,'#102637a8','#94cdbf',2);
    var drift=S.still6||S.reduceMotion||S.reducedMotion||U.reduceMotion||
      (typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)||!U.drift7?0:
      Math.max(0,Math.min(1,(T-U.drift7)/760));
    [-73,-17,40].forEach(function(y,j){
      var x=-30-(j%2)*26;
      y+=dir*35*drift;
      poly([x-10,y-4*dir,x-6,y-16*dir,x+9,y-9*dir,x+6,y+5*dir,x,y+19*dir],
           '#eab760','#7f5327',2);
      line([x-2,y-6*dir,x,y+17*dir],'#97623a',2);
    });
    function pointer(x,d,c){
      line([x,-57*d,x,64*d],c,5);
      line([x-12,44*d,x,64*d,x+12,44*d],c,5);
    }
    pointer(0,dir,blue);
    draw('save');draw('move',51,0);draw('turn',arrow*Math.PI/2);
    pointer(0,1,copper);draw('restore');draw('restore');
  }

  // At the cross, an alternative to rotating the sketch is to walk up
  // from the bend and face the other bank. Both resolve the same alignment.
  var chart=trialsByStep6.c08s1.pages[1];
  chart.sites=2;
  chart.title=t('Da che parte veniva?','Which way was he coming from?');
  chart.question=t('Orienta l’Eco seguendo la corrente, oppure torna alla pietra dall’ansa.',
                   'Align the Echo with the current, or return to the stone from the bend.');
  chart.draw=function(p,button){
    var onFoot=!!(p.seen&1),rock=!!(p.seen&2);
    if(!onFoot){
      bearing(403,0,l('Il sentiero','The trail'));
      bearing(1095,2+Math.max(0,p.focus),l('L’Eco','The Echo'));
      button('turn',l('Ruota l’Eco','Turn the Echo'),1095,636,385,true);
      button('walk',l('Vai all’ansa','Walk to the bend'),403,636,385);
      river(750,420,1,2+Math.max(0,p.focus));
    }else{
      var other=p.focus===2;
      landscape(rock?'croce744':'luogo6b',58,249,934,332,816,.64,!rock||other);
      person('einar',rock?(other?854:646):861,816,360,other?-1:1,rock);
      draw('restore');
      tag(270,286,381,rock?l('Pietra incisa','Carved stone'):l('Ansa','Bend'));
      river(1220,409,other?-1:1,2);
      tag(1220,559,400,other?l('Acqua a destra','Water on the right'):l('Acqua a sinistra','Water on the left'));
      button('chart',l('Confronta','Compare'),303,636,326);
      if(rock)button('reverse',l('Gira intorno','Walk around'),750,636,361);
      button(rock?'walk':'stone',rock?l('Ansa','Bend'):l('Risali alla pietra','Up to the stone'),1197,636,429);
    }
  };
  chart.tap=function(p,id){
    if(id==='walk'){p.seen=1;p.focus=-1;}
    else if(id==='chart'){p.seen=0;p.focus=-1;}
    else if(id==='stone'&&p.seen===1){p.seen=3;p.focus=0;}
    else if(id==='reverse'&&p.seen===3)p.focus=p.focus===2?0:2;
    else if(id==='turn'&&!p.seen)p.focus=(Math.max(0,p.focus)+1)%4;
    U.drift7=T||1;
  };
  chart.caption=function(p){
    if(p.focus===2)return t('Einar • Ora combaciano. Chi ha lasciato il segno veniva dalla parte opposta.','Einar • They match. Whoever left the mark was coming the other way.');
    if(p.seen===1)return t('L’acqua mi scorre a sinistra. Dall’ansa posso risalire fino alla croce.','Water flows to my left. From the bend I can walk up to the cross.');
    if(p.seen===3)return t('Einar • Nell’Eco avevo l’acqua a destra. Posso guardare la pietra da un altro lato.','Einar • In the Echo, water was on my right. I can look at the stone from the other side.');
    return earlier(3)?t('La croce è quella del sentiero laterale. L’oro indica l’Eco, l’azzurro il corso dell’acqua.',
                       'It’s the cross on the side path. Gold shows the Echo, blue the flowing water.'):
                      t('La freccia d’oro segue l’Eco. Le foglie seguono la corrente, in azzurro.',
                       'Gold follows the Echo. The leaves follow the current, in pale blue.');
  };
  chart.check=function(p){
    if(p.focus!==2){
      U.drift7=T||1;
      return p.focus===0?t('Sigurd si ferma. Le foglie vanno contro la freccia d’oro. Guarda la croce dall’altro lato.',
                           'Sigurd stops. The leaves drift against the gold arrow. Look from the other side.'):
        t('Sigurd si ferma. La mia freccia taglia il torrente. Segui le foglie.',
          'Sigurd stops. My arrow cuts across the stream. Follow the leaves.');
    }
  };
  chart.hints[2]=t('Ruota due volte l’Eco o risali dall’ansa e gira intorno alla pietra.',
                    'Turn the Echo twice or walk up from the bend and around the stone.');

  // A fork under fire. The bridge remains a useful dead end. Retreat, hints
  // and a reload preserve the observation, even if the player skips the lines.
  function waysFrom(i){
    // Use the same footpaths and closures as Explore. The party leaves
    // the fork after the cross is aligned, even without the optional quiz.
    var d=S.explore6&&S.explore6.paths.fuga||{solved:false};
    return gorge.edges.split(' ').filter(function(e){
      return e.includes(String(i))&&!gorge.lock(e,8,d);
    }).map(function(e){return Number(e.replace(String(i),''));});
  }
  function at(p){return p.focus<0?1:p.focus+1;}
  function towards(i){return caseValue(gorge.sites[i][0].split('~'));}
  function bridgeSeen(){
    var p=S.trials6&&S.trials6.c08s2;
    var d=S.explore6&&S.explore6.paths.fuga;
    return !!(p&&p.seen&1)||!!(d&&d.seen.includes(2));
  }
  function route(p,button){
    var i=at(p),y=[0,808,828,820,830,825][i];
    landscape(gorge.sites[i][1],43,246,926,426,y,.67);
    if(i===2){
      box(0,0,1500,1000,0,'#400c1033');
      [613,759,907].forEach(function(x,j){
        var y=523-j*35;
        line([x+197,y-145,x,y],'#271c12',10);
        line([x+194,y-145,x,y],'#f4c07c',4);
        poly([x+180,y-134,x+197,y-161,x+215,y-150,x+192,y-129],'#a52e20');
        poly([x-12,y+9,x+5,y-16,x+19,y-2],'#ccd3c8');
      });
    }
    person('einar',[0,747,397,587,713,511][i],y,375,1,i===3);
    draw('restore');
    tag(291,288,448,towards(i));
    if(i===1||i===4)tag(233,610,334,i===1?l('← Acqua a sinistra','← Water on the left'):l('A monte →','Upstream →'),blue);
    if(i===2)tag(717,322,418,l('Ponte sotto tiro','Bridge under fire'),'#ffd0ab');
    txt(l('DA QUI','FROM HERE'),1225,287,26,gold);
    waysFrom(i).forEach(function(k,j){
      button('go'+k,towards(k),1225,362+117*j,424,false);
    });
    if(i===1)button('stable',l('Stalla','Stable'),770,617,290);
  }
  trialDefine6('c08s2',{
    title:t('Trenta passi a monte','Thirty paces upstream'),label:t('Einar · La gola','Einar · The gorge'),
    pages:[{
      question:t('Cerca un varco al riparo dai dardi. Puoi tornare sui tuoi passi.','Find a passage out of range. You can retrace your steps.'),
      sites:3,focusCount:5,draw:route,
      tap:function(p,id){
        var i=at(p),k=Number(id.slice(2));
        if(id==='stable'&&i===1)return t('Un dardo si pianta sul tronco. La stalla è tagliata fuori.','A bolt strikes the tree. We are cut off from the stable.');
        if(id!=='go'+k||!waysFrom(i).includes(k))return;
        if(k===2)p.seen|=1;
        if(k===3)p.seen|=2;
        if(k===4)p.seen|=4;
        p.focus=k-1;
      },
      caption:function(p){
        return [
          null,
          p.seen&1?t('Sigurd • Non c’è riparo sul ponte. Dov’è il sentiero che hai visto?','Sigurd • There’s no cover on the bridge. Where was that path you saw?'):
          t('Sigurd • Il ferito non reggerà a lungo. Il ponte è la via più breve.','Sigurd • The wounded man won’t last long. The bridge is the shortest way.'),
          t('Un dardo mi sfiora. Il successivo si conficca nelle assi. Torno al bivio, al riparo.','A bolt brushes past me. The next one sticks in the planks. Back to cover at the fork.'),
          t('La croce indica il tratto in cui il sentiero gira. Dall’ansa vedrò la radice.','The cross marks the turn in the path. I’ll see the root from the bend.'),
          p.seen&2||earlier(3)?t('La pietra sparisce dietro di noi. Ora riconosco la radice fra i massi.','The stone disappears behind us. Now I recognise the root among the rocks.'):
          t('Dal sentiero alto vedo due rocce. Fra le due passa una grossa radice.','From the high path I can see two rocks. A thick root runs between them.'),
          t('Einar • Tenetevi alla radice. C’è spazio per uno solo.','Einar • Hold on to the root. There’s only room for one.')
        ][at(p)];
      },
      ready:function(p){return at(p)===5&&!!(p.seen&4);},
      confirm:t('Chiama gli altri','Call the others'),
      hints:[t('Al ponte manca il riparo.','The bridge offers no cover.'),
             t('Risali dove cambia la corrente.','Walk upstream to where the current turns.'),
             t('Dal bivio vai all’ansa, poi alla radice.','Go from the fork to the bend, then on to the root.')]
    }]
  });

  function wounded(x,y,h){
    // A bowed traveller with a linen sling and blood on the dressing.
    peopleSprite(['adulti',1121,515,246,504],x,y,h,-1,0,false,false,0,false,'bow');
    draw('save');draw('move',x,y);draw('scale',h/300,h/300);
    line([-28,-229,29,-138,-53,-126,-43,-170],'#533c2a',17);
    line([-28,-229,29,-138,-53,-126,-43,-170],'#dccaa7',12);
    poly([-56,-155,-33,-135,27,-146,16,-117,-49,-108],'#dfd5ba','#907d66',3);
    oval(-38,-128,12,8,'#863829');
    draw('restore');
  }
  function lineUp(p,button){
    var a=p.focus,blocked=a===2;
    var man=a<1?516:a===4?924:686;
    var sig=blocked?883:a<1?725:a===1?1011:1179;
    var einar=a<0?976:1363;
    landscape('luogo6a',37,248,1426,324,828,.96);
    // Mark the narrow tread with a worn rope and exposed rock edges.
    line([546,842,636,849,784,855,917,850,1022,841],'#2d241d',13);
    line([546,839,636,846,784,852,917,847,1022,838],'#b48b55',6);
    [549,1019].forEach(function(x){
      line([x,847,x+3,776],'#37251c',17);
      line([x-3,843,x,777],'#9f7753',6);
      line([x-9,793,x+11,796,x-10,800,x+10,803],'#dacfa9',4);
    });
    person('ketil',116,806,241,-1,true);
    person('yrsa',a<1?246:a===4?644:363,825,226,a===4?-1:1);
    person('fionn',man-111,810,222,1,true);
    person('aila',a<1?846:a===4?1048:1069,805,218,-1,true);
    wounded(man,828,229);
    person('sigurd',sig,821,240,blocked||a===1?-1:1,blocked);
    person('einar',einar,827,237,-1,a===3||a===4);
    if(blocked){
      line([762,670,801,709],'#351715',17);
      line([801,670,762,709],'#351715',17);
      line([762,670,801,709],'#ffbc8f',8);
      line([801,670,762,709],'#ffbc8f',8);
    }
    draw('restore');
    tag(43+man*.96,276,204,l('Ferito','Wounded'),blue);
    tag(43+sig*.96,276,166,'Sigurd',blocked?'#ffbf90':gold);
    tag(43+einar*.96,276,151,'Einar');
    if(a<1){
      button('guide',l('Avanza col ferito','Guide him in'),310,630,435);
      button('out',l('Vai all’uscita','Take the exit'),1182,630,435,a===0);
    }else if(a!==4){
      if(a!==3)button('return',l('Lascialo tornare','Let him go back'),272,630,411,blocked);
      button('cross',l('Fai passare','Let the line pass'),750,630,397);
      button('hold',l('Trattieni Sigurd','Hold Sigurd'),1228,630,411,a===3);
    }else tag(750,632,760,l('Il ferito è al sicuro. Tocca a Yrsa.','The wounded man is safe. Yrsa is next.'),blue);
  }
  trialDefine6('c08s3',{
    title:t('Uno alla volta','One at a time'),label:t('Einar · Sotto la radice','Einar · Under the root'),
    pages:[{
      question:t('Il ferito deve passare. Chi gli chiuderebbe la strada?','The wounded man must get through. Who could block his way?'),
      sites:1,focusCount:5,draw:lineUp,
      tap:function(p,id){
        var a=p.focus;
        if(id==='out'&&a===-1)p.focus=0;
        if(id==='guide'&&a===-1)return t('Se lo faccio avanzare ora, nessuno gli darà la mano all’uscita.','If he moves now there’ll be no one to help him out.');
        if(id==='guide'&&a===0)p.focus=1;
        if(id==='return'&&(a===1||a===2)){p.focus=2;p.seen=1;}
        if(id==='hold'&&(a===1||a===2))p.focus=3;
        if(id==='cross'&&a===1)return t('Sigurd si volta. Il ferito si aggrappa alla radice e aspetta.','Sigurd turns. The wounded man clings to the root and waits.');
        if(id==='cross'&&a===3)p.focus=4;
      },
      caption:function(p){
        return [
          t('Sigurd • Aila è scesa per prima. Fionn sorregge il ferito. Einar, dove ti metti?','Sigurd • Aila went down first. Fionn’s supporting the wounded man. Einar, where will you stand?'),
          t('Einar • Sono fuori. Portatelo verso di me, piano.','Einar • I’m clear. Bring him towards me. Slowly.'),
          t('Sigurd • Ketil è ancora laggiù. Lasciami tornare!','Sigurd • Ketil’s still down there. Let me go back!'),
          t('Il ferito e Sigurd sono faccia a faccia. Non possono affiancarsi. Dietro di loro anche Yrsa si ferma.','Sigurd faces the wounded man. No room to pass. Behind them Yrsa stops too.'),
          t('Tengo Sigurd per il mantello. Davanti al ferito il sentiero è libero.','I catch Sigurd by his cloak. The path ahead of the wounded man is clear.'),
          t('Einar • Un altro passo. Ti tengo. Yrsa, vieni!','Einar • One more step. I’ve got you. Yrsa, come!')
        ][p.focus+1];
      },
      ready:function(p){return p.focus===4;},
      confirm:t('Chiama Yrsa','Call Yrsa'),
      hints:[t('Guarda chi si trova fra le due corde.','Look at who is between the posts.'),
             t('Tendi una mano da fuori. Una persona in senso contrario blocca tutti.','Reach in from outside. One person going back blocks everyone.'),
             t('Vai all’uscita, guida il ferito, trattieni Sigurd e fai passare la fila.','Take the exit, guide him in, hold Sigurd and let the line pass.')]
    }]
  });

  // Preserve the original album index. The blade and the raised palm now
  // occupy separate speech cursors. Loading either cursor restores its shot.
  function translated(a,b){translations.en[a]=b;return a;}
  var blow=translated('Una lama lo raggiunge.','A blade strikes him.');
  var order=translated('Ketil alza la mano. Un ordine. Andate.','Ketil raises his hand. An order. Go.');
  storyData[8].steps[4].after='ketil>Ascoltalo!|n>'+blow+'|n>'+order+'|sigurd>Muovetevi.|n>'+
    translated('Yrsa cerca di tornare indietro. Svan la trattiene per la cintura. Le mani di Sigurd tremano.','Yrsa tries to turn back. Svan holds her by the belt. Sigurd’s hands shake.')+'|n>'+
    translated('Prima dell’alba Svan e Sigurd rientrano nella casa dove ci siamo rifugiati. Ketil è morto.','Before dawn Svan and Sigurd return to the house where we took shelter. Ketil is dead.')+'|n>'+
    translated('Fionn, da solo, gira la pedina. Tre incisioni come sul fodero. Chi ha fatto quel segno?','Alone, Fionn turns the piece over. Three cuts like those on the scabbard. Who made that mark?');
  plates6[2].from=2;
  // The cut, raised hand and retreat are now three successive paintings.
  function account(){
    return bridgeSeen()?l('Einar • Ho visto i dardi sul ponte. Da quella parte non potevamo tornare.',
                          'Einar • I saw the bolts hit the bridge. We couldn’t go back that way.'):
                        l('Einar • Se Sigurd fosse tornato, il ferito sarebbe rimasto sotto la radice.',
                          'Einar • If Sigurd had gone back the wounded man would have been trapped under the root.');
  }
  function burial(p,button){
    draw('save');draw('clip',47,251,814,415,19);
    draw('img',p.focus===1?'ricordo745':'tomba745',47,251,814,415,0,p.focus===1?116:64,900,459);
    draw('restore');
    tag(365,292,565,l('La tomba di Ketil','Ketil’s grave'));
    // Index the same carved lyre before the hand, at silence, and wrapped.
    var frame=p.choice===0?1:p.choice===1?2:0;
    draw('save');draw('clip',899,252,557,313,20);
    draw('img','corde72',899,252,557,313,62,frame*512+4,896,504);
    draw('restore');box(899,252,557,313,20,null,copper,2);
    if(p.focus===1)tag(1178,622,466,l('Il coltello alla cintura','The knife at my belt'),blue);
    else if(p.choice===1)button('knife',l('Fissa il coltello','Fasten the knife'),1178,622,492);
    else if(p.choice===0)tag(1178,622,466,l('Le corde tacciono','The strings are still'),blue);
    else{
      button('strings',l('Ferma le corde','Still the strings'),1019,623,285);
      button('wrap',l('Riponi l’arpa','Stow the harp'),1322,623,278);
    }
  }
  // Keep the 7.4.5 captions available when resuming an old Wall dialogue.
  translated('Prima di toccarla ripenso a ieri. Alla tomba di Ketil.','Before touching it I think of yesterday. Of Ketil’s grave.');
  var farewell=translated('L’ultima pietra è sulla tomba di Ketil. Gli uomini abbassano il capo. Yrsa tocca la terra. L’arpa è accanto a lei.',
    'The last stone is in place on Ketil’s grave. The men bow their heads. Yrsa touches the earth. Her harp lies beside her.');
  storyData[9].intro=scenes.c09.intro='n>'+farewell;
  var wall='n>'+translated('Il giorno dopo la sepoltura raggiungiamo il Vallo. Oggi Yrsa porta alla cintura il coltello di suo padre.',
    'We reach the Wall the day after the burial. Today Yrsa wears her father’s knife at her belt.')+'|n>'+
    translated('Sotto il muschio Yrsa scopre nove incisioni. Aila le copia. Poco più in là c’è un’altra pietra, liscia, nel focolare.',
      'Under the moss Yrsa finds nine carvings. Aila copies them. A little further on there’s another stone, smooth, in the hearth.');
  var hearth=trialsByStep6.c09s0;
  hearth.choices=3;
  hearth.pages.unshift({
    room:'tomba745',title:t('Nessun canto','No song'),label:t('Yrsa · Il funerale','Yrsa · The funeral'),
    question:t('Tutti aspettano che tu canti. Che cosa fai, Yrsa?','They are waiting for you to sing. What do you do, Yrsa?'),
    draw:burial,focusCount:2,
    tap:function(p,id){
      if(id==='strings'&&p.choice===-1){p.choice=0;p.focus=0;}
      if(id==='wrap'&&p.choice===-1)p.choice=1;
      if(id==='knife'&&p.choice===1)p.focus=1;
    },
    reset:function(p){p.choice=-1;},
    caption:function(p){
      if(p.choice<0)return t('Yrsa • Papà, se comincio a cantare, gli altri si uniranno a me. Io vorrei sentire ancora la tua voce.',
                              'Yrsa • Father, if I start singing, the others will join in. I wish I could hear your voice again.');
      if(p.choice===0)return t('Yrsa • Fermo le corde. «Lasciava metà della birra a chi aveva remato più di lui.» Aila mi prende la mano.',
                              'Yrsa • I still the strings. “He left half his beer for whoever rowed harder than him.” Aila takes my hand.');
      if(p.focus<0)return t('Yrsa • Avvolgo l’arpa nella tela. Il coltello di papà mi scivola dalla cintura. A destra mi dà proprio fastidio.',
                           'Yrsa • I wrap the harp in cloth. Father’s knife slips from my belt. It does get in the way on the right.');
      return t('Yrsa • A sinistra, come dicevi. «Russava. E litigava sulle cinture.» Aila mi prende la mano.','Yrsa • On the left, as you said. “He snored. And he argued about belts.” Aila takes my hand.');
    },
    ready:function(p){return p.focus>=0;},
    confirm:t('Al Vallo','To the Wall'),
    hints:[t('Yrsa vuole il silenzio.','Yrsa wants silence.'),
           t('Può appoggiare una mano sulle corde.','She can rest a hand on the strings.'),
           t('Oppure riponi l’arpa e fissa il coltello alla cintura.','Or put the harp away and fasten the knife to her belt.')]
  });
  // The funeral and the hearth are separate encounters. Keep both cursor
  // indices for compatibility with slots, chapter rewinds and partial Echoes.
  function atGrave(){
    return S.id==='c09'&&U.talk&&U.talk.lines[0][1]===farewell;
  }
  function harp(){
    return U.trial6==='c09s0'&&S.trials6.c09s0.index===0;
  }
  var leaveLine=advance,begin=trialStart6,respond=trialTap6,resume=trialResume6;
  advance=function(skip){
    if(!atGrave())return leaveLine(skip);
    // Both a tap and a two-finger skip finish the line, never Yrsa’s choice.
    learned(skip?'skip':'dialogo');
    U.talk=null;
    begin(storyData[9].steps[0],'');
  };
  function prepareEcho(p,choice){
    Object.assign(p,trialFresh6(),{index:1,choice:choice,open:false});
  }
  trialTap6=function(id,x,y){
    if(U.panel!=='trial6'||!harp())return respond(id,x,y);
    var p=S.trials6.c09s0;
    if(id==='t6:back'){
      // Re-read the line without appending duplicate entries to the log.
      p.open=false;U.trial6='';U.trialMsg6=null;panel('');
      U.talk={lines:lines(scenes.c09.intro),index:0,next:''};save();
    }else if(id==='t6:ok'&&hearth.pages[0].ready(p)){
      prepareEcho(p,p.choice);
      U.trial6='';U.trialMsg6=null;panel('');
      say(wall,'','c09wall');
    }else return respond(id,x,y);
    return true;
  };
  trialResume6=function(){
    // A previous edition let the player close the harp while at the Wall.
    // Resume an unfinished gesture without interrupting a move or a map.
    var p=S.trials6&&S.trials6.c09s0;
    if(S.id==='c09'&&p&&p.index===0&&p.choice>=0&&!p.open&&!U.panel&&!U.talk&&
       !U.walk&&!U.reach&&!(S.explore6&&S.explore6.active))p.open=true;
    resume();
  };
  trialStart6=function(step,item){
    if(step.flag==='c09s0'&&!restoringChoice&&!f(step.flag)&&!item){
      // Already at the Wall in an older save, possibly walking to the
      // stone. Never trigger the harp there or fabricate a choice for Yrsa.
      var all=S.trials6||(S.trials6={}),p=all.c09s0||(all.c09s0=trialFresh6());
      if(p.index===0&&!p.done&&!harp())prepareEcho(p,p.focus>=0?p.choice:2);
    }
    return begin(step,item);
  };
  var farewellGoal=translated('Accompagna Yrsa nell’addio a Ketil','Stand by Yrsa as she says goodbye to Ketil');
  var echoGoal=translated('Ascolta l’Eco del focolare','Listen to the Echo of the hearth');
  var aim=task,caption=objective,actor=heroId;
  task=function(){
    if(atGrave()||harp())return ['c09s0',farewellGoal,trialText6(hearth.pages[0].hints[0])];
    if(U.trial6==='c09s0')return ['c09s0',echoGoal,trialText6(hearth.pages[1].hints[0])];
    return aim();
  };
  objective=function(){
    return atGrave()||U.trial6==='c09s0'?tr(task()[1]):caption();
  };
  heroId=function(){return atGrave()||harp()?'yrsa':actor();};
  var notes=fieldNotes6;
  fieldNotes6=function(){
    var rows=notes(),d=S.trials6&&S.trials6.c09s0;
    if(d&&d.index>0&&d.choice!==2){
      rows.unshift({title:l('Einar · La gola','Einar · The gorge'),body:account()});
      rows.unshift({
        title:d.choice?l('Yrsa · Il coltello','Yrsa · The knife'):l('Yrsa · Le corde ferme','Yrsa · The silent strings'),
        body:d.choice?l('Ho riposto l’arpa e fissato il coltello di papà a sinistra, come diceva lui.',
                        'I put the harp away and fastened Father’s knife on my left, just as he told me.'):
                      l('Ho fermato le corde. Ho raccontato di quando papà divideva la birra con chi remava più di lui.',
                        'I stilled the strings. I told them how Father shared his beer with whoever rowed harder than him.')
      });
    }
    return rows;
  };

  // In Beta 6 the hearth Echo was page zero. Carry over every inspected
  // point and mark the absent funeral as unknown, including rewind copies.
  var previous=upgradeSave;
  upgradeSave=function(q){
    q=previous(q);
    // Keep an old three-line introduction at the Wall on the same line
    // and painting. Its last line pictured the grave as a memory.
    if(q&&q.id==='c09'&&q.talk&&Array.isArray(q.talk.lines)&&q.talk.lines.length===3&&
       q.talk.lines[0].join('>')===wall.split('|')[0])q.talk.step74='c09wall';
    if(!q||q.pilot7!==undefined)return q;
    function move(s){
      var p=s&&s.trials6&&s.trials6.c09s0;
      if(!p||p.index!==0||p.choice!==-1)return false;
      p.index=1;p.choice=2;return true;
    }
    move(q);
    Object.keys(q.memory||{}).forEach(function(ch){
      var s=JSON.parse(q.memory[ch]);
      if(move(s))q.memory[ch]=JSON.stringify(s);
    });
    return q;
  };
})();
