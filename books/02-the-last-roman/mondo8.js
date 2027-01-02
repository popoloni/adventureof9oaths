// II · Beta 8. The same paths are walked with different witnesses.
// Flags still belong to their original scenes. Nothing in a travel record
// can stand in for reading the note, giving aid, paying or sending Edwin.
;(function(){
  var P=casePhrase,L=caseL,W=world8;
  function area(id){return expeditions6.areas.find(function(a){return a.id===id;});}
  function taskAt(ch,i,goal,hint){
    var a=storyData[ch].steps[i];a.goal=goal;a.hint=hint;
    scenes[storyData[ch].id].tasks[i]=[a.flag,goal,hint];
  }
  var stable=storyData[7].steps,escape=storyData[8].steps;
  var piece=stable[0].take,slip=stable[2].take;
  var back=restoreSession;
  restoreSession=function(){
    // 7.5 kept a second, usable token while the piece lay open on the bench.
    if(S.id==='c07'&&f('c07s1')&&!f('c07s2'))drop(piece);
    back();
  };
  var finish=finishAction;
  finishAction=function(a){
    if(a===stable[2]){
      give(piece);
      (S.properties||(S.properties={}))[piece]='reusable';
    }
    return finish(a);
  };

  // Bit k means "Fionn actually told Einar about site k". The prior save
  // format contains only visits. A missing conversation means no report.
  function seenMask(){
    var d=W.data('gola');
    return d?d.seen.reduce(function(mask,k){return k>0&&k<=5?mask|1<<k:mask;},0):0;
  }
  function told(k){return !!(W.extra().toldII&1<<k);}
  var landmarks=[null,
    P('Al bivio il torrente scorre sulla sinistra.','At the fork the stream runs on the left.'),
    P('Il ponte è scoperto. Dalla riva opposta si vede chiunque ci passi.','The bridge is exposed. Anyone crossing it can be seen from the far bank.'),
    P('Sul sentiero laterale, a destra, c’è una croce incisa in un masso.','On the side path there’s a cross cut into a stone on the right.'),
    P('All’ansa l’acqua gira intorno a un masso coperto di muschio.','At the bend the water runs round a mossy boulder.'),
    P('Più a monte una radice scavalca il sentiero. Ho visto un varco fra due rocce.','Further upstream a root arches over the trail. I saw a gap between two rocks.')
  ];
  var silence=P('Quando Einar mi chiede della passeggiata, gli dico che avevo bisogno d’aria.','When Einar asks about my walk, I tell him I needed some air.');
  var sharing=P('Che cosa dirò a Einar del sentiero?','What shall I tell Einar about the trail?'),
      tellAll=P('Quello che ho visto','What I saw'),onlyBridge=P('Solo del ponte','Just the bridge'),
      onlyFork=P('Solo del bivio','Just the fork'),onlyStone=P('Solo della croce','Just the cross'),
      onlyBend=P('Solo dell’ansa','Just the bend'),sayNothing=P('Tengo tutto per me','Keep it to myself');
  var knownStone=P('Fionn mi ha parlato di una croce sul sentiero laterale. Cerchiamo riparo fra gli alberi, vicino a quel masso.','Fionn told me of a cross on the side path. Let’s take cover in the trees by that stone.'),
      atStone=P('Eccola, la croce descritta da Fionn.','There it is, the cross Fionn described.'),
      knownBridge=P('Fionn mi aveva avvertito che il ponte era scoperto. I dardi nella quercia vengono proprio da lì.','Fionn warned me the bridge was exposed. That’s where the bolts in the oak came from.'),
      newTrail=P('Seguiamo la riva, al riparo degli alberi. Sul sentiero laterale vedo una pietra con un segno chiaro.','Let’s keep to the bank under the trees. I see a stone with a pale mark on the side path.');
  // These lines may still be playing in a save made before this revision.
  P('Al tramonto porto la pedina nella stalla della locanda. La poso sul banco accanto alla tazza. Se svito la base qui, non finirà nella paglia.',
    'At dusk I take the piece into the stable behind the inn. I set it on the bench by the cup. If I unscrew the base here, it won’t fall into the straw.');
  P('All’alba ripartiamo. La strada a sudovest è sorvegliata. Seguendo il consiglio dell’oste prendiamo il sentiero lungo il torrente.',
    'At dawn we leave. The southwest road is watched. On the innkeeper’s advice we take the path along the stream.');
  P('Ieri ne ho vista una a un sentiero laterale.','I saw one by a side trail yesterday.');
  var bearing=P('Le foglie scendono al ponte. Da che parte porto il ferito?','The leaves drift towards the bridge. Which way do I take the wounded man?'),
      upstream=P('Risalgo fra gli alberi','Upstream under the trees'),
      downstream=P('Seguo le foglie','Follow the leaves'),
      retreat=P('Un dardo si pianta nel legno del ponte. Torniamo al riparo del masso. Le foglie vanno a valle.','A bolt strikes the planks of the bridge. We take cover behind the boulder again. The leaves go downstream.');
  taskAt(8,2,P('Leggi la corrente all’ansa','Read the current at the bend'),escape[2].hint);
  var perform=performStep;
  performStep=function(a,item,fromTrial){
    if(a===stable[3]&&item===slip&&available(a)){
      var observed=seenMask();
      if(observed){
        // Recreate choices against a copy on load, write to the live save
        // only after the player has answered. No reference to S escapes.
        function tell(mask){
          return function(){W.extra().toldII=mask;perform(a,item,fromTrial);};
        }
        var first=[2,1,3,4,5].find(function(i){return observed&1<<i;});
        var replies=[[tellAll,tell(observed)]];
        if(observed!==1<<first)replies.push([[null,onlyFork,onlyBridge,onlyStone,onlyBend][first],tell(1<<first)]);
        replies.push([sayNothing,tell(0)]);
        return ask(sharing,replies);
      }
    }
    if(a===escape[2]&&!fromTrial&&available(a)&&!(S.trials6&&S.trials6.c08s2)){
      // The route is now the actual walk. Resume an old travel trial if it
      // already exists, otherwise judge direction right here at the water.
      return ask(bearing,[[upstream,function(){
        W.observe(4);perform(a,item,true);
      }],[downstream,function(){learned('retry');say('einar>'+retreat);}]]);
    }
    if((a===escape[0]||a===escape[1]||a===escape[3])&&!fromTrial)W.observe([0,3,4,5][escape.indexOf(a)]);
    return perform(a,item,fromTrial);
  };
  var linesFor=caseLine;
  caseLine=function(a){
    var words=linesFor(a);
    if(a===stable[3]&&seenMask()){
      var parts=words.split('|'),dawn=parts.pop();
      if(W.extra().toldII){
        landmarks.forEach(function(text,k){if(text&&told(k))parts.push('fionn>'+text);});
      }else parts.push('fionn>'+silence);
      return parts.concat(dawn).join('|');
    }
    if(a===escape[0]){
      var speech=words.split('|').slice(0,3);
      if(told(2))speech.push('einar>'+knownBridge);
      return speech.concat('einar>'+(told(3)?knownStone:newTrail)).join('|');
    }
    if(a===escape[1]&&told(3))return ['einar>'+atStone].concat(words.split('|').slice(1)).join('|');
    return words;
  };
  var notebook=fieldNotes6;
  fieldNotes6=function(){
    var entries=notebook();
    if(S.id==='c08'&&heroId()==='einar'&&W.extra().toldII){
      landmarks.forEach(function(text,k){
        if(text&&told(k))entries.push({title:L('Fionn, alla locanda','Fionn, at the inn')+' · '+tr(area('gola').sites[k][0].split('~')[S.lang==='en'?1:0]),body:tr(text)});
      });
    }
    return entries;
  };
  var path=area('gola'),gorgeLock=path.lock;
  path.lock=function(edge,ch,d){
    if(ch===7&&edge==='45')return '';
    return gorgeLock(edge,ch,d);
  };
  var trailExits={
    '01':[893,331],'10':[306,893],'12':[377,347],'21':[369,802],
    '13':[1273,364],'31':[357,867],'14':[795,559],'41':[828,894],
    '25':[1280,222],'52':[1324,835],'34':[655,363],'43':[258,758],
    '45':[1297,371],'54':[420,706]
  };
  function turnings(o){return Object.assign({},trailExits,o);}
  var trailKinds=['room','room','detail','room','room','room'];
  var trailSpots={1:[703,391],2:[815,406],3:[1147,355],4:[1118,587],5:[951,474]};
  W.define('gola',{
    anchors:{7:0},kinds:trailKinds,
    enabled:function(){return !!f('c07s0');},
    exits:turnings({'01':[841,256],'03':[1010,553],'30':[84,747]}),
    spots:Object.assign({0:[1252,475]},trailSpots),
    homeSpots:{0:[1240,381]},
    inspect:function(i){
      if(i===0&&f('c07s2'))return 'Le braci sono accese. Posso bruciare il foglietto e tenere la pedina.~The embers are hot. I can burn the slip and keep the piece.';
      if(i===3)return 'Venendo dal bivio, il torrente mi resta a sinistra. La croce è sulla destra, incisa in un masso.~Coming from the fork I have the water on my left. The cross is on my right, carved in a boulder.';
      return i?landmarks[i]+'~'+translations.en[landmarks[i]]:path.description7(0,7);
    }
  });
  var flight=area('fuga');
  W.define('fuga',{
    anchors:{8:[0,3,4,5]},kinds:trailKinds,
    exits:turnings({'01':[1024,382]}),
    spots:Object.assign({0:[317,372]},trailSpots),
    homeSpots:{0:[317,372],3:[976,208],4:[808,546],5:[1277,398]},
    blocked:function(from,to){
      if(from===0&&!f('c08s0'))return 'Ketil sta dando un ordine. Fionn è ancora chino sul ferito.~Ketil is giving an order. Fionn is still bending over the wounded man.';
      if(to===5&&from===4&&!f('c08s2'))return 'Prima di muovere il ferito, devo capire dove scorre l’acqua.~Before moving the wounded man I need to check which way the water runs.';
    },
    inspect:function(i){
      if(i===1&&told(1))return 'Riconosco il bivio descritto da Fionn. Dietro gli alberi c’è riparo.~I recognise the fork Fionn described. The trees offer cover.';
      if(i===2&&told(2))return knownBridge+'~'+translations.en[knownBridge];
      if(i===3&&!f('c08s1'))return told(3)?atStone+'~'+translations.en[atStone]:
        'Sul masso c’è una croce. Dalla mia parte il torrente è a sinistra.~A cross on the stone. From where I stand, the stream is on the left.';
      if(i===4)return 'Le foglie trascinate dalla corrente scompaiono sotto il ponte.~Leaves in the current disappear under the bridge.';
      return flight.description7(i,8);
    }
  });

  // The two visits to the yard have different witnesses. Until the rider
  // has arrived, none of the doors can show his body or the buckle.
  var house=area('casa');
  W.define('casa',{
    anchors:{1:0,2:[1,4,4,4,4,4],3:3,4:4},kinds:['room','room','room','room','room','room'],
    exits:{'01':[255,366],'03':[675,586],'10':[726,483],'12':[188,545],'14':[1284,415],
      '21':[296,552],'25':[1442,509],'30':[888,390],'34':[245,701],
      '41':[163,491],'43':[77,750],'45':[273,688],'52':[271,595],'54':[923,422]},
    spots:{0:[454,482],1:[212,374],2:[1010,457],3:[1361,557],4:[1218,474],5:[919,480]},
    homeSpots:{0:[602,462],1:[212,374],3:[1151,756],4:[1124,415]},
    inspect:function(i){
      if(i===2&&page().ch===2)return 'I denti hanno inciso la redine destra. Sul cuoio a sinistra non c’è un graffio.~Teeth have cut into the right rein. Not a scratch on the leather to the left.';
      if(i===4){
        if(page().ch===2){
          if(!f('c02s0'))return 'Runa è accanto al messo. La fibbia è rimasta sul tavolo.~Runa stands by the messenger. His buckle is on the table.';
          if(f('c02s3'))return 'Il filo è tagliato. La fodera nascondeva un foglio.~The thread is cut. There was a sheet hidden in the lining.';
          return 'Sul bordo del mantello c’è un punto più recente. Il filo è ancora teso.~There is a newer stitch at the edge of the cloak. The thread is still tight.';
        }
        if(page().ch===4&&!f('c04s2'))return 'Tengo le tuniche nella cassa sotto la finestra. Non posso portarle tutte.~I keep my tunics in the chest under the window. I can’t take them all.';
      }
      return house.description7(i,page().ch);
    },
    onArrive:function(i){
      if(i!==4||S.id!=='c02'||f('c02s0'))return;
      trialStart6(storyData[2].steps[0],'');
    }
  });
  // Entering from the chapel and approaching via the servant's door
  // both finish beside Runa. The physical investigation is sufficient.
  var messenger=trialsByStep6.c02s0,investigate=messenger.finish;
  messenger.finish=function(){
    W.observe(1);W.observe(2);investigate();
  };

  var quay=area('canale'),sail=storyData[5].steps[3];
  var routeChosen=P('Mostro a Svan le alghe sotto la linea di marea. «Dietro il banco scuro.» Annuisce. Molliamo gli ormeggi e mi rimette al timone.',
                    'I point out the weed below the tide mark to Svan. “Behind the dark shoal.” He nods. We cast off and he puts me back at the helm.'),
      routeGiven=P('Lascio la scelta a Svan. Ci porta dietro il banco scuro e, una volta in mare aperto, mi rimette al timone.',
                   'I leave the choice to Svan. He takes us behind the dark shoal and puts me back at the helm once we reach open water.');
  W.define('canale',{
    anchors:{5:0},kinds:['detail','detail','detail','voice','voice'],source:{3:'voice',4:'voice'},
    unified:true,homeSpots:{0:[222,301],1:[660,241],2:[528,326],3:[518,596],4:[845,595]},
    inspect:function(i,d){
      return i===4&&d.solved?quay.result:quay.sites[i][3];
    }
  });

  // At Caithness the farmer's tally and the steward's account corroborate
  // one another. Only payment releases the child. No second fare is due.
  var cart=storyData[6].steps;
  var tally=P('Due tacche sullo stipite, due giornate sul registro. Sigurd, non possono tenere qui il bambino per questo.',
              'Two notches on the doorpost, two days in the ledger. Sigurd, they can’t keep the boy here for that.');
  var custody=caseLine;
  caseLine=function(a){
    var words=custody(a);
    if(a===sail){
      var channel=W.data('canale'),parts=words.split('|');
      parts[0]=(channel&&channel.solved?'einar>'+routeChosen:'einar>'+routeGiven);
      return parts.join('|');
    }
    if(a===cart[0]){
      var d=W.data('caithness');
      if(d&&d.seen.includes(0)&&d.seen.includes(2))return 'aila>'+tally+'|'+words;
    }
    return words;
  };
  W.define('caithness',{
    anchors:{6:[1,1,1,5,5,5]},kinds:['room','room','detail','room','detail','room'],
    source:{2:'voice',3:'hypothesis'},
    exits:{'01':[707,572],'03':[1081,714],'10':[183,391],'12':[773,296],'14':[1401,550],
      '21':[402,805],'25':[1320,737],'30':[234,543],'34':[1248,531],'41':[273,733],
      '43':[1146,317],'45':[812,807],'52':[391,658],'54':[201,783]},
    spots:{0:[964,339],1:[771,785],2:[832,453],3:[740,629],4:[1345,651],5:[1210,586]},
    homeSpots:{1:[853,834],5:[996,474]},
    blocked:function(from,to){
      if(to===5&&!f('c06s2'))return 'Muirenn è a tre miglia da qui. L’amministratore trattiene il carro finché non ha il suo argento.~Muirenn lives three miles down the road. The steward is holding the cart until he gets his silver.';
      if(from===5&&f('c06s2'))return 'Il bambino è con Muirenn. La fattoria è ormai a tre miglia da qui.~The boy is with Muirenn. The farm is three miles behind us.';
    },
    inspect:function(i,d,a){
      if(i===2)return 'L’amministratore indica due giornate sul registro. Il nome del bambino non compare.~The steward points to two days in his ledger. The boy’s name is nowhere on the page.';
      if(i===5&&f('c06s3'))return 'La stecca è fissata. Muirenn mi ha dato la lettera di Astrid.~The splint is secure. Muirenn has given me Astrid’s letter.';
      return a.sites[i][3];
    }
  });
  var markStory=mark;
  mark=function(flag,memo){
    var result=markStory.apply(null,arguments);
    if(flag==='c06s2'){
      // The ride, Aila's response to the steward and meeting her mother
      // belong to the same authored cut. Resume at the end of that ride.
      var d=W.data('caithness');
      if(d&&d.when==='c06'){
        d.at=5;if(!d.visited.includes(5))d.visited.push(5);
      }
    }
    return result;
  };

  // At the Wall the courtyard, the ruins and the archive form one walk.
  // Visiting the grate never sets the drain flag: that is Edwin's action.
  var fort=area('vallo'),yardName=Object.getOwnPropertyDescriptor(fort.sites[4],0).get;
  Object.defineProperty(fort.sites[4],0,{configurable:true,enumerable:true,get:function(){
    return S&&S.id==='c14'?'Panca dietro casa~Bench behind the house':yardName();
  }});
  var rise=storyData[16].steps[0],last=rise.after.split('|');
  last[1]='n>'+P('Al tramonto Lucius mi fa cenno dalla scala del Vallo. Sale adagio, una mano sul muro. Lo seguo.',
                  'At sunset Lucius beckons to me from the steps of the Wall. He climbs slowly, one hand against the stones. I follow him.');
  rise.after=last.join('|');
  var arrive=mark;
  mark=function(flag){
    var result=arrive.apply(null,arguments);
    // Mara has already taken the boys to the well in the preceding
    // illustration. Likewise the dawn scene starts at the top of the Wall.
    if(flag==='c13s2'||flag==='c18s3'){
      var d=W.data('vallo');
      if(d&&d.when===S.id){
        d.at=flag==='c13s2'?6:8;
        if(!d.visited.includes(d.at))d.visited.push(d.at);
      }
    }
    return result;
  };
  W.define('vallo',{
    anchors:{9:[3,0,1,1,1,1],10:4,11:7,12:7,13:[7,7,7,6,6,7],14:4,15:7,
      16:[7,8,8,8,8],17:[4,4,4,4,7,7],18:[7,7,7,7,8,4]},
    kinds:['room','detail','room','room','room','room','room','room','room'],
    source:{1:'hypothesis'},
    enabled:function(ch){return ch!==14&&(ch!==9||heroId()!=='yrsa');},
    exits:{'01':[1149,604],'03':[629,410],
      '10':[178,340],'12':[1282,665],'14':[909,261],
      '21':[312,498],'25':[1162,746],
      '30':[166,583],'34':[189,777],'36':[1353,729],
      '41':[153,497],'43':[650,524],'45':[855,503],'46':[1025,607],'47':[1151,444],
      '52':[234,692],'54':[1348,709],'58':[1254,302],
      '63':[168,650],'64':[454,431],'67':[1397,534],
      '74':[752,414],'76':[1310,353],'78':[206,336],
      '85':[1009,260],'87':[512,522]},
    spots:{0:[864,584],1:[668,682],2:[836,632],3:[742,584],
      4:[273,529],5:[788,489],6:[1175,657],7:[169,508],8:[537,612]},
    homeSpots:{
      3:[1018,583],
      4:function(){return S.id==='c14'?[951,545]:S.id==='c17'?[1127,400]:S.id==='c10'&&f('c10s3')?[1029,341]:[881,344];},
      6:[862,590],
      7:function(){return ({c11:[537,779],c12:[931,464],c13:[998,475],c15:[943,512],c16:[1148,459],c17:[1211,446],c18:[630,551]})[S.id];}
    },
    blocked:function(from,to){
      if(S.id==='c13'&&f('c13s2')&&!f('c13s4')&&from===6)
        return 'Lucius ci ha buttati fuori. Prima ci puliamo le ferite.~Lucius threw us out. We have to clean our wounds first.';
      if(S.id==='c16'&&to===8&&!f('c16s0'))
        return 'Lucius mi aspetta in archivio. Non saliamo prima del tramonto.~Lucius is waiting for me in the archive. We don’t climb until dusk.';
      if(S.id==='c16'&&from===8&&f('c16s0')&&!f('c16s4'))
        return f('c16s3')?'La scala a sinistra scende al pozzo. Einar mi aspetta.~The steps on the left lead down to the well. Einar is waiting.':
          'Lucius ha chiesto di parlare con me in privato.~Lucius asked to speak to me alone.';
    },
    inspect:function(i,d,a){
      var c=page().ch;
      if(c===10&&i===4&&f('c10s3')&&!f('c10s4'))
        return 'Le gocce cadono fuori dal secchio. Basterebbe spostarlo di un palmo.~The drops miss the bucket. A hand’s breadth would do it.';
      if(c===11&&i===5&&!f('c11s5'))
        return 'Rami incastrati nelle sbarre. L’acqua monta sul lato dell’archivio. A Mara serve un uomo con una leva.~Branches caught in the bars. Water is rising on the archive side. Mara needs someone with a lever.';
      if(c===12&&i===7&&f('c12s1'))
        return 'Il foglio attesta che Astrid era viva a sud del Vallo. Non dice che cosa le sia accaduto dopo.~The sheet places Astrid alive south of the Wall. It says nothing about what happened to her next.';
      if(c===13&&i===7&&f('c13s0'))
        return 'Una sola impronta, tonda. È il sigillo di Haldor. Mancano la data e il nome di chi doveva ricevere l’ordine.~A single round impression. Haldor’s seal. There is no date or name for the recipient of the order.';
      if(c===13&&i===6&&f('c13s2'))
        return f('c13s3')?'Accanto al secchio resta il segno umido del panno.~A damp mark beside the bucket shows where the cloth lay.':
          'Mara ha lasciato un solo panno, a destra del secchio. Einar continua a sanguinare.~Mara left one cloth, to the right of the bucket. Einar is still bleeding.';
      if(c===14&&i===4)
        return f('c14s4')?'Aila ha visto i tre tagli. Una guaina può passare di mano. Non sappiamo chi abbia dato l’ordine.~Aila has seen the three cuts. A scabbard can change hands. We don’t know who gave the order.':
          'Sulla panca dietro casa c’è posto per le pietre. Qui siamo soli, io e Aila.~There’s room for the stones on the bench behind the house. Aila and I are alone here.';
      if(c===15&&i===7&&f('c15s4'))
        return 'Il registro parla di una copia. L’Eco non dimostra che Decimus abbia toccato questo coltello.~The register calls it a copy. The Echo cannot prove Decimus touched this knife.';
      if(c===16&&i===8)
        return 'Il gradino alto costringe Lucius a riprendere fiato. Aspetto al suo fianco.~The high step leaves Lucius short of breath. I wait beside him.';
      if(c===17&&i===4&&f('c17s3'))
        return 'Aldred parla di York. La spilla somiglia a quella di Astrid. Una somiglianza non basta.~Aldred speaks of York. The brooch resembles Astrid’s. A resemblance is not enough.';
      if(c===18&&i===7&&f('c18s3'))
        return 'La terza copia viaggia con le provviste, avvolta in uno straccio comune.~The third copy travels with the supplies, wrapped in an ordinary rag.';
      return a.description7(i,c,d);
    }
  });
})();
