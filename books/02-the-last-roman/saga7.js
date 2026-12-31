// II · The order, the two fires and the confidence at the tower.
// Every new action lives in a normal chapter. The story still owns every item.
;(function(){
  function t(a,b){return [a,b];}
  var L=caseL,T7=casePhrase,aqua='#abe0d7',bronze='#daac6c',deep='#0e2835',rust='#984427';
  function person(id,x,y,h,dir,reach){actBody(id,x,y,h,dir,0,false,false,actorSeed(id),!!reach);}
  function vista(room){
    draw('save');draw('clip',56,251,860,412,16);
    draw('move',-10,81);draw('scale',.66,.66);drawRoom(room);
  }
  function card(x,y,w,title,note,chosen){
    box(x,y,w,106,13,chosen?'#183d42':deep,chosen?aqua:bronze,3);
    txt(title,x+w/2,y+31,30,chosen?aqua:gold,'book','center',w-26);
    txt(note,x+w/2,y+74,25,cream,'normal','center',w-26);
  }
  function button(b,id,s,line,active){b(id,s,1183,312+141*line,473,active);}
  function spec(flag,title,label,page){
    trialDefine6(flag,{title:title,label:label,pages:[page]});
  }
  function state(k){return S.trials6&&S.trials6[k];}
  var keeper=trialsByStep6.c02s0;
  keeper.choices=3;
  keeper.pages[0].confirm=t('Verifica alle stalle','Check the stables');
  // The recollections may be revisited in either order. The envelope
  // still passes from Runa to Haldor, before the next morning's accident.
  var court={
    title:t('Il cortile del messo','The messenger’s yard'),label:t('Einar · Il primo gesto','Einar · A first move'),
    question:t('Rivedo il cortile. Devo seguire Haldor e aiutare Runa. Da chi comincio?','I see the yard again. I must follow Haldor and help Runa. Who comes first?'),
    sites:2,inspect:true,
    draw:function(p,b){
      box(61,251,860,414,15,deep,bronze,2);
      if(p.focus===1){
        vista('cortile');person('runa',543,806,438,1,true);person('einar',981,807,392,-1,true);
        icon('panno',765,585,198);draw('restore');
      }else if(p.focus===0){
        vista('cortile');person('runa',475,806,433,1,true);
        peopleSprite(['adulti',621,0,276,509],953,817,461,-1,0,false,false,0,false,'stand');
        icon('lettera',711,600,128);draw('restore');
      }else draw('img','scena6_0',69,258,838,399);
      button(b,'letter',t('Segui Haldor','Follow Haldor'),0,!!(p.seen&1));
      button(b,'cloak',t('Aiuta Runa','Help Runa'),1,!!(p.seen&2));
      card(952,549,462,L('Prima traccia','First lead'),p.focus<0?'…':(p.seen===3?1-p.focus:p.focus)?
        L('Orlo rifatto','Restitched hem'):L('Busta chiusa','Sealed letter'),p.seen===3);
    },
    tap:function(p,id){
      if(id!=='letter'&&id!=='cloak')return;
      var i=id==='letter'?0:1;
      if(p.seen===3)return;
      p.focus=i;p.seen|=1<<i;
    },
    caption:function(p){
      if(p.focus===0)return p.seen===3?
        t('Runa ha dato la busta a Haldor. Al mattino libero il tavolo. La fibbia scivola dal panno!',
          'Runa gave Haldor the envelope. In the morning I clear the table. The buckle slips off the cloth!'):
        t('Runa esita. La lettera è per lei. Poi dà la busta a Haldor. Che cosa ho visto con Runa?',
          'Runa hesitates. The letter is for her. Then she hands the envelope to Haldor. What did I see with Runa?');
      if(p.focus===1)return p.seen===3?
        t('Un filo chiaro sotto l’orlo. Al mattino libero il tavolo per il sacerdote. La fibbia scivola dal panno!',
          'A pale thread under the hem. In the morning I clear the table for the priest. The buckle slips off the cloth!'):
        t('Solleviamo il mantello. Sotto l’orlo corre un filo chiaro. Ripenso alla busta di Runa.',
          'We lift the cloak. A pale thread runs under the hem. I think back to Runa’s envelope.');
      return t('Scelgo quale dei due raggiungere per primo. Poi raggiungo l’altro.','I can reach them both, in either order.');
    },
    ready:function(p){return p.seen===3;},
    check:function(p){p.choice=1-p.focus;},
    hints:[t('Osserva chi si muove.','Watch who moves.'),t('Il panno può aspettare.','The cloth can wait.'),t('Segui Haldor e aiuta Runa, nell’ordine che preferisci.','Follow Haldor and help Runa in either order.')],
    confirm:t('Afferra la fibbia','Catch the buckle')
  };
  keeper.pages.unshift(court);
  var horse={
    title:t('Dalla parte del cavallo','The horse’s side'),label:t('Einar · Le stalle','Einar · Stables'),
    question:t('Che cosa posso verificare qui, senza conoscere il nome del cavaliere?','What can I check here without knowing the rider’s name?'),
    sites:1,focusCount:2,
    draw:function(p,b){
      vista('stalle');person('sigurd',415,810,417,1,true);person('einar',p.focus===0?625:1177,844,375,-1,p.focus===0);draw('restore');
      // Revisit the horse seen in the yard. The stones in the background
      // belong to the recollection, separate from the stable foreground.
      draw('save');draw('clip',380,278,250,231,15);
      draw('img','mare742',380,278,250,231,28,4,195,180);draw('restore');
      box(380,278,250,231,15,null,p.focus===1?'#e98e73':bronze,3);
      if(p.seen){
        box(344,517,321,100,10,deep,bronze,2);
        txt(L('Segni dei denti','Bite marks'),504,547,25,cream,'bold','center',300);
        txt(L('Redine destra','Right rein'),504,585,26,gold,'book','center',300);
      }
      button(b,'rein',t('Prova la redine','Test the rein'),0,!!p.seen);
      button(b,'left',t('Guanto a sinistra','Glove on the left'),1,p.focus===0);
      button(b,'right',t('Guanto a destra','Glove on the right'),2,p.focus===1);
    },
    tap:function(p,id){
      if(id==='rein'){p.seen=1;p.focus=-1;}
      if(id==='left'||id==='right'){
        if(!p.seen)return t('Il cavallo punta le orecchie. Prima controllo il cuoio.','The horse pricks its ears. I check the leather first.');
        p.focus=id==='left'?0:1;
      }
    },
    caption:function(p){
      if(p.focus===1)return t('I denti si chiudono sul guanto. Ritraggo la mano.','Its teeth close on the glove. I draw back.');
      if(p.focus===0)return t('Mi annusa, come ieri con Sigurd. So come accostarmi al cavallo. Non so di chi fosse la fibbia.','It sniffs me, just as it sniffed Sigurd yesterday. I know how to approach the horse. I still don’t know whose buckle it was.');
      if(p.seen)return t('La redine destra è piena di morsi. La sinistra scorre libera.','The right rein is covered in bite marks. The left slips freely.');
      if(p.choice===1)return t('Runa • Hai visto il filo chiaro. Ora guarda le due strisce di cuoio.','Runa • You noticed the pale stitch. Now look at both leather straps.');
      return t('Sigurd • La busta è nelle mani di mio padre. Almeno il cavallo è ancora qui.','Sigurd • Father has the letter. At least the horse is still here.');
    },
    ready:function(p){return !!p.seen&&p.focus===0;},
    hints:[t('Il cavallo si difende.','The horse defends itself.'),t('Confronta le redini.','Compare the reins.'),t('Prova il cuoio, poi offri il guanto da sinistra.','Test the leather, then offer the glove from the left.')],
    confirm:t('Torna da Runa','Back to Runa')
  };
  keeper.pages.push(horse);

  var dig={
    room:'rovine',question:t('Come trovo l’angolo del muro sotto l’erba?','How do I find the corner of the wall under the grass?'),
    focusCount:3,
    draw:function(p,b){
      var aligned=p.focus>=1;
      draw('save');draw('clip',56,251,860,412,16);
      if(p.focus===2)draw('img','luoghi742',56,251,860,412,1192,347,337,161);
      else if(aligned)draw('img','luoghi742',56,251,860,412,943,237,581,278);
      else draw('img','luoghi742',56,251,860,412,768,115,768,368);
      draw('restore');
      button(b,'align',t('Segui la svolta','Trace the bend'),0,aligned);
      button(b,'straight',t('Prosegui diritto','Continue straight'),1,p.focus===0);
      button(b,'dig',t('Scava sul segno','Dig at the mark'),2,p.focus===2);
    },
    tap:function(p,id){
      if(id==='align')p.focus=1;
      if(id==='straight')p.focus=0;
      if(id==='dig'){
        if(p.focus<1)return t('Solo terra bagnata. Dove cambia direzione la pioggia?','Only wet soil. Where does the rainwater turn?');
        p.focus=2;
      }
    },
    caption:function(p){return p.focus===2?t('Accanto al selciato, sotto un altro blocco, trovo cenere e uno stoppino bruciato. Qualcuno è stato qui di recente.',
      'Beside the paving, under another block, I find ash and a burnt wick. Someone was here recently.'):
      p.focus===0?t('La terra cede. Aila mi indica il punto dove l’acqua cambia direzione.','The ground gives way. Aila points to where the water turns.'):
      p.focus===1?t('Alla curva la lama tocca qualcosa di duro.','At the bend my knife touches something hard.'):
      t('Seguo i riflessi sull’erba. Dove piega l’acqua sotto la pioggia?','I follow the glints in the grass. Where does the rainwater turn?');},
    hints:[t('Osserva i rivoli.','Watch the streams.'),t('Il muro piega ad angolo retto.','The wall makes a right angle.'),t('Segui la svolta e scava.','Trace the bend and dig.')],
    ready:function(p){return p.focus===2;}
  };
  spec('c09s5',t('Due dita sotto l’erba','Two fingers below the grass'),t('Einar · Il Vallo','Einar · Wall'),dig);

  var wax={
    question:t('L’impronta è spezzata. Quale data posso scrivere sulla copia?','The seal is damaged. What date can I enter on the copy?'),
    focusCount:3,sites:1,
    draw:function(p,b){
      box(64,258,853,394,19,'#63351d',bronze,5);
      box(87,281,807,346,9,p.seen?'#d49757':'#9f562d','#401f16',8);
      txt(L('TRATTENERE ASTRID','DETAIN ASTRID'),490,325,35,'#361d12','book','center',745);
      line([120,362,856,362],'#61331f',3);
      if(p.seen){
        txt(L('SEQUESTRARE I DOCUMENTI ESTRANEI','SEIZE UNRELATED DOCUMENTS'),490,403,30,'#361d12','book','center',748);
        txt(L('NESSUN DANNO · SEGRETO FINO A VERIFICA','NO HARM · SECRET PENDING REVIEW'),490,461,29,'#361d12','book','center',747);
        line([120,492,856,492],'#61331f',3);
        txt(L('Ricevuto','Received')+'     '+(p.focus===1?L('sei giorni prima','six days before'):'_________'),488,553,33,ink,'book');
      }else for(var j=0;j<4;j++)line([125,408+j*48,851,392+j*48],'#884528',12);
      button(b,'tilt',t('Inclina la cera','Tilt the wax'),0,!!p.seen);
      button(b,'six',t('Sei giorni prima','Six days earlier'),1,p.focus===1);
      button(b,'blank',t('Lascia in bianco','Leave blank'),2,p.focus===2);
    },
    tap:function(p,id){
      if(id==='tilt'){p.seen=1;p.focus=0;}
      if(id==='six'||id==='blank'){
        if(!p.seen)return t('Nel riflesso si perde una riga.','Glare hides a line.');
        p.focus=id==='six'?1:2;
      }
    },
    caption:function(p){
      return p.focus===1?t('Aila • Sei giorni dopo la stesura Runa seppe della fuga. Quando fu ricevuto l’ordine?',
        'Aila • Six days after it was written, Runa heard of the escape. When was the order received?'):
        t('Sigurd • Vorrei leggere soltanto «nessun danno». Anche le altre parole sono di mio padre.',
          'Sigurd • I wish I could read only “no harm”. The other words are Father’s too.');
    },
    hints:[t('Cambia la luce.','Change the light.'),t('Distingui emissione e consegna.','Separate writing and delivery.'),t('Inclina la cera e lascia vuota la data di ricezione.','Tilt the wax and leave the receipt date blank.')],
    ready:function(p){return !!p.seen&&p.focus===2;}
  };
  spec('c13s1',t('L’altra metà dell’ordine','The rest of the order'),t('Sigurd · Archivio','Sigurd · Archive'),wax);

  // Keep the fire order independent of the order in which the records were found.
  var sources={
    question:t('In quale fuoco hai sentito il pianto? Tocca i due fuochi in ordine e apri le carte.','Which fire held the crying? Touch the fires in sequence and open both records.'),
    sites:4,focusCount:4,
    draw:function(p,b){
      var hot=p.seen&1,cold=p.seen&2;
      [0,1].forEach(function(i){
        var x=233+i*335,chosen=i?cold:hot;
        box(x-149,254,298,295,15,deep,chosen?aqua:bronze,3);
        icon('fuoco',x,392,i?106:185);
        if(chosen){
          var first=p.focus===0||p.focus===2;
          txt((first!==!!i)?'I':'II',x,292,35,gold,'book');
        }
        txt(i?L('Un vecchio','An old man'):L('Il pianto','Crying'),x,510,30,cream,'book');
        b(i?'embers':'high',i?t('Braci','Embers'):t('Fiamme alte','High flames'),x,611,314,!!chosen);
      });
      var a=p.seen&4,d=p.seen&8;
      card(762,255,663,L('Inventario','Inventory'),a?L('Casa di Edric, secoli dopo Lucius I','House of Edric, centuries after Lucius I'):'…',a);
      card(762,406,663,L('Nota commemorativa','Memorial record'),d?L('Lama perduta. Scelto per ricordarla.','Blade lost. Chosen in its memory.'):'…',d);
      b('inventory',t('Apri inventario','Open inventory'),929,611,320,!!a);
      b('note',t('Apri nota','Open record'),1270,611,304,!!d);
    },
    tap:function(p,id){
      if(id==='inventory')p.seen|=4;
      if(id==='note')p.seen|=8;
      if(id==='high'||id==='embers'){
        var i=id==='high'?0:1;
        if((p.seen&3)===3){p.seen&=12;p.focus=-1;}
        if(p.focus===-1)p.focus=i;
        p.seen|=1<<i;
        if((p.seen&3)===3)p.focus+=2;
      }
    },
    caption:function(p){
      if((p.seen&12)===12)return t('Le carte spiegano la scelta di questa lama. Chi stringeva quella scomparsa?','The records explain why this blade was chosen. Who held the missing one?');
      return t('Posso leggere le carte in qualsiasi ordine. Se inverto i fuochi, tocco di nuovo il primo.','I can read the documents in either order. To swap the fires I touch the first one again.');
    },
    ready:function(p){return p.seen===15;},
    check:function(p){if(p.focus!==2)return t('Alle braci il pianto è già finito. Correggi i fuochi. Le carte restano aperte.','By the embers the crying has stopped. Reorder the fires. The documents stay open.');},
    hints:[t('Quando cambia la mano?','When does the hand change?'),t('Il vecchio solleva la lama dopo il pianto.','The old man lifts the blade after the crying.'),t('Fiamme alte, poi braci. Apri entrambe le carte.','High flames, then embers. Open both records.')]
  };
  spec('c15s3',t('Due mani, due fuochi','Two hands, two fires'),t('Einar · Aila','Einar · Aila'),sources);
  // Keep the entire knife scene in XV. The next morning belongs to the opening of XVI.

  var clasp={
    room:'archivio',question:t('Lucius mi mostra la fibbia. Sento ancora dolore dietro l’occhio.','Lucius shows me the buckle. The pain behind my eye is still there.'),
    focusCount:2,
    draw:function(p,b){
      vista('archivio');person('lucius',530,843,437,1,p.focus<0);person('einar',p.focus===0?1083:984,845,403,-1,false);
      if(p.focus<0)draw('img','oggetti',714,591,113,99,737,751,338,296);
      if(p.focus===1)icon('panno',749,681,148);
      draw('restore');
      button(b,'decline',t('Oggi no','Not today'),0,p.focus===0);
      button(b,'wrap',t('Falla avvolgere','Ask him to wrap it'),1,p.focus===1);
    },
    tap:function(p,id){if(id==='decline'||id==='wrap')p.focus=id==='decline'?0:1;},
    caption:function(p){
      if(p.focus===0)return t('Einar • Oggi no. Lucius richiude la mano. Il dolore si allenta.','Einar • Not today. Lucius closes his hand. The pain eases.');
      if(p.focus===1)return t('Il metallo resta nel panno di Lucius. Lo guarderò un altro giorno.','The metal stays in Lucius’s cloth. I will look another day.');
      return t('La scelta è mia. Posso rimandare.','The choice is mine. I can wait.');
    },
    ready:function(p){return p.focus>=0;},
    hints:[t('Ascolta il dolore.','Listen to the pain.'),t('Lucius aspetta una risposta.','Lucius is waiting for an answer.'),t('Rifiuta o chiedi a Lucius di avvolgerla.','Decline or ask Lucius to wrap it.')],
    confirm:t('Segui Sigurd','Follow Sigurd')
  };
  spec('c16s0',t('Il mattino dopo','The next morning'),t('Einar · Prima della salita','Einar · Before the ascent'),clasp);
  var tower={
    question:t('Lucius si ferma sul gradino alto. Come posso arrivare alla torre con lui?','Lucius stops at the high step. How can we reach the tower together?'),
    focusCount:3,
    draw:function(p,b){
      vista('luogo6d');
      person('sigurd',p.focus===2?859:1107,812,409,-1,p.focus===2);
      person('lucius',p.focus<1?398:592,812,442,1,p.focus===2);
      if(p.focus===2)icon('chiave',722,606,106);
      draw('restore');
      button(b,'hurry',t('Sali di corsa','Run ahead'),0,p.focus===0);
      button(b,'slow',t('Rallenta','Slow down'),1,p.focus===1);
      button(b,'near',t('Avvicinati','Step closer'),2,p.focus===2);
    },
    tap:function(p,id){
      if(id==='hurry')p.focus=0;
      if(id==='slow')p.focus=1;
      if(id==='near'){
        if(p.focus<1)return t('È troppo in basso. Si appoggia alla pietra.','He is too far below. He leans on the stone.');
        p.focus=2;
      }
    },
    caption:function(p){
      if(p.focus===2)return t('Una chiave nel palmo. Voglio sentire che cosa mi chiede.','A key in his palm. I want to hear what he asks.');
      if(p.focus===1)return t('Gli offro il braccio sul tratto sconnesso. Lo lascia appena il terreno torna piano.','I offer him my arm on the uneven stretch. He lets go as soon as the ground levels out.');
      return t('Lucius trascina una gamba. Il suo passo è molto più corto del mio.','Lucius drags one leg. His stride is much shorter than mine.');
    },
    hints:[t('Guarda Lucius.','Watch Lucius.'),t('Lascialo riposare.','Give him time to rest.'),t('Rallenta e poi avvicinati.','Slow down, then step closer.')],
    ready:function(p){return p.focus===2;}
  };
  spec('c16s2',t('Il gradino alto','The high step'),t('Sigurd · Torre','Sigurd · Tower'),tower);
  var well={
    question:t('Quando torno al pozzo? Einar aspetta. Posso restare ancora con Lucius.','When do I return to the well? Einar waits. I can stay with Lucius a little longer.'),
    focusCount:3,sites:1,
    draw:function(p,b){
      var home=p.focus===2;
      vista(home?'stalle':'luogo6d');
      person(home?'einar':'lucius',home?679:517,815,390,1);
      person('sigurd',p.focus<0?805:1083,819,410,-1);
      // The wooden bucket is in the painting beside Einar. Leave it visible.
      draw('restore');
      button(b,'backstep',t('Ripensa al rifiuto','Consider the refusal'),0,p.focus===0);
      button(b,'wait',t('Resta un poco','Stay a while'),1,p.focus===1);
      button(b,'well',t('Scendi al pozzo','Go to the well'),2,home);
    },
    tap:function(p,id){
      if(id==='backstep'){p.focus=0;p.seen=0;}
      if(id==='wait'&&p.focus!==2){p.focus=1;p.seen=1;}
      if(id==='well')p.focus=2;
    },
    caption:function(p){
      if(p.focus===2&&p.seen)return t('Sono rimasto un po’ con Lucius. Einar mi ha tenuto un posto accanto al pozzo.','I lingered with Lucius. Einar kept me a place at the well.');
      if(p.focus===2)return t('Einar aspetta accanto al secchio del pozzo. Si fa da parte e mi lascia posto.','Einar is waiting beside the well bucket. He moves aside to make room.');
      if(p.focus===1)return t('Lucius • Non ti chiederò di rispondere una seconda volta.','Lucius • I will not ask you to answer twice.');
      if(p.focus===0)return t('Ho detto di no. Eppure quella via d’uscita mi tenta ancora.','I said no. Yet that way out still tempts me.');
      return t('Ho fatto due passi indietro. Lucius ha già riposto la chiave. Posso scendere.','I’ve taken two steps back. Lucius has put the key away. I can go down now.');
    },
    hints:[t('La chiave resta a Lucius.','The key stays with Lucius.'),t('Decidi se restare ancora.','Decide whether to linger.'),t('Scendi al pozzo, poi conferma.','Go down to the well, then confirm.')],
    ready:function(p){return p.focus===2;}
  };
  spec('c16s4',t('Una risposta privata','A private answer'),t('Sigurd · Il pozzo','Sigurd · Well'),well);
  // Only Sigurd can reopen the plate. The public journal records silence.
  var privateLines=storyData[16].steps.slice(2,5).flatMap(function(step){
    return step.after.split('|').map(function(s){return s.split('>').pop();});
  });
  var quiet=T7('Sigurd non raccontò a Einar cosa si erano detti.','Sigurd did not tell Einar what they had said.');
  var field=fieldDraw6,tap=fieldTap6,read=journal,history=logs,notes=fieldNotes6;
  function canRead(){return heroId()==='sigurd';}
  fieldDraw6=function(){
    if(canRead()||!(S.album6||[]).includes(4))return field();
    var all=S.album6;
    try{S.album6=all.filter(function(i){return i!==4;});if(U.fieldSlide6===4)U.fieldSlide6=-1;field();}
    finally{S.album6=all;}
  };
  fieldTap6=function(id){if(id!=='view6:4'||canRead())tap(id);};
  journal=function(){
    if(canRead())return read();
    var all=S.notes;
    try{S.notes=all.map(function(s){return privateLines.includes(s)?quiet:s;});read();}
    finally{S.notes=all;}
  };
  logs=function(){
    if(canRead())return history();
    var all=S.log;
    try{S.log=all.map(function(a){return privateLines.includes(a[1])?['n',quiet]:a;});history();}
    finally{S.log=all;}
  };
  fieldNotes6=function(){
    var rows=notes();
    if(f('c16s4')&&heroId()==='einar')rows.unshift({title:L('Il pozzo','The well'),body:caseValue([quiet,translations.en[quiet]])});
    if(f('c16s2')&&canRead())rows.unshift({title:L('La chiave','The key'),body:L('Lucius mi ha offerto il suo nome. La risposta spetta a me.','Lucius offered me his name. The answer is mine.')});
    if(f('c02s0')&&S.id==='c02'&&state('c02s0')&&state('c02s0').choice<2)
      rows.unshift({title:L('Il primo gesto','First move'),body:state('c02s0').choice===0?
        L('Ho ricostruito prima la consegna. Runa ha esitato prima di dare a Haldor la busta indirizzata a lei.','I traced the handover first. Runa hesitated before giving Haldor the envelope addressed to her.'):
        L('Ho osservato prima il mantello con Runa. La busta che ha dato a Haldor è un’altra pista.','I examined the cloak with Runa first. The envelope she gave Haldor is another lead.')});
    return rows;
  };

  var validate=trialCursorValid6;
  trialCursorValid6=function(p,page){
    if(!validate(p,page))return false;
    if(page===sources){
      var fires=p.seen&3;
      if(fires!==[0,1,2,3,3][p.focus+1])return false;
    }
    if(page===horse&&p.focus>=0&&!p.seen)return false;
    if(page===well&&p.seen&&p.focus<1)return false;
    if(page===wax&&!!p.seen!==(p.focus>=0))return false;
    if([court,horse,dig,wax,sources,clasp,tower,well].includes(page)&&p.done)return page.ready(p)&&(page!==sources||p.focus===2);
    return true;
  };
  // Older saves tracked only the buckle Echo. Do not invent a first witness.
  var priorUpgrade=upgradeSave;
  upgradeSave=function(q){
    q=priorUpgrade(q);
    if(!q||q.saga7!==undefined)return q;
    function convert(s){
      var p=s&&s.trials6&&s.trials6.c02s0;
      if(!p||p.index!==0||p.choice!==-1)return false;
      p.index=1;p.choice=2;return true;
    }
    convert(q);
    Object.keys(q.memory||{}).forEach(function(ch){
      var m=JSON.parse(q.memory[ch]);if(convert(m))q.memory[ch]=JSON.stringify(m);
    });
    return q;
  };
})();
