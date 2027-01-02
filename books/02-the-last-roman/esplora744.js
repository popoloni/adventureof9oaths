// II · The landmark owns its floor, inspection point and detail view.
// Node numbers and evidence indices are the saved atlas contract.
;(function(){
  var atlas=expeditions6;
  function area(key){return atlas.areas.find(function(a){return a.id===key;});}
  var house=area('casa'),gorge=area('gola'),fort=area('vallo');
  // One uninterrupted strip of ground per painting, then the feature
  // actually seen on the 1500 by 1000 stage, in the same coordinate system.
  var floor={
    sbarco744:[310,675,844,668,485],
    stalla743:[155,398,828,992,465],
    rimessa744:[554,1087,820,1211,637],
    morto743:[197,1038,837,1194,506],
    porta744:[178,471,820,985,481],
    camera744:[218,1037,840,1309,659],
    stalla744:[271,1039,831,1315,681],
    bivio744:[443,1007,829,216,554],
    ponte744:[275,679,837,756,488],
    croce744:[414,749,823,1128,354],
    rovine744:[386,1053,825,867,582],
    angolo744:[183,610,833,670,682],
    canale744:[168,441,838,833,625],
    cenere744:[175,964,829,742,586],
    presidio744:[604,1132,837,997,515],
    corte744:[201,1260,832,260,510],
    grata744:[157,573,836,761,530],
    deflusso744:[121,298,819,760,485],
    pozzo744:[172,451,822,1170,641],
    archivio744:[416,880,820,203,492],
    allagato744:[308,810,823,586,765],
    appunti744:[423,1243,881,873,570],
    sigilli744:[194,1267,867,883,629],
    reliquie745:[985,1329,899,689,541],
    magazzino744:[205,939,864,732,388],
    aldred744:[513,857,805,1178,508],
    banco744:[329,1198,845,761,642],
    varco744:[414,710,836,955,466],
    torre744:[831,1215,829,590,511]
  };
  Object.keys(floor).forEach(function(key){atlas.views[key]=floor[key];});
  function local(s){return s.split('~')[S.lang==='en'?1:0];}
  function property(obj,key,fn){
    Object.defineProperty(obj,key,{configurable:true,enumerable:true,get:fn});
  }
  // The field notebook uses the same descriptions as a second visit.
  // Optional follow-ups must leave from the location of that action.
  function setArea(a,specs,read,actions){
    var old=a.sites;
    a.sites=old.map(function(n,i){
      var spec=specs[i],site=n.slice();
      function value(){return typeof spec==='function'?spec():spec;}
      property(site,1,function(){return value()[0];});
      property(site,4,function(){return value()[2];});
      property(site,5,function(){return value()[3];});
      return site;
    });
    a.description7=read;
    a.returned=read;
    a.icon7=function(){return 'landmark744';};
    a.landmark744=function(i){
      var entry=specs[i],r=typeof entry==='function'?entry():entry,view=atlas.views[r[0]]||walkingAtlas6.floors[r[0]];
      return {id:r[0],name:local(r[1]),x:r[2]||view[3],y:r[3]||view[4],size:r[4]||258};
    };
    var flags=a.actions.filter(function(k){return actions[k]!==undefined;});
    property(a,'actions',function(){
      if(!S||!S.explore6||S.explore6.active!==S.id)return flags;
      var d=S.explore6.paths[a.id];
      return flags.filter(function(k){return d&&d.at===actions[k];});
    });
  }

  // At home: no corpse or message before the rider has arrived. Once
  // Einar has finished his examination the table holds only the cloak.
  var previousHousePaint=house.paint,previousHouseRead=house.description7,firstHome=house.start;
  house.start=function(c){return c===4?4:firstHome(c);};
  setArea(house,[
    function(){return S.id==='c01'?['sbarco744','Barca da gara~Race boat']:['porto','Vela di Svan~Svan’s sail',303,303,449];},
    ['cortile','Varco~Gateway',187,558,321],
    function(){return S.id==='c01'?['stalle','Cima appesa~Hanging line',1104,480,225]:['stalla743','Redini~Reins'];},
    ['rimessa744','Bordo del banco~Bench edge'],
    function(){
      if(S.id==='c02'&&!f('c02s0'))return ['morto743','Fibbia~Buckle',1194,506,185];
      if(S.id==='c02')return ['stanza','Orlo~Hem',1335,500,191];
      if(S.id==='c04')return ['camera744','Cassa~Chest',1309,659,360];
      return ['stanza','Arco murato~Sealed arch',706,414,535];
    },
    ['porta744','Chiavistello~Latch']
  ],function(i,c){
    if(i===0){
      if(c===1)return 'Lo scafo è vuoto. Runa ci ha fatto mettere i remi al riparo. Sigurd mi aspetta ai piedi della passerella.~The hull is empty. Runa had us stow the oars. Sigurd is waiting for me at the foot of the walkway.';
      if(c===4)return 'La nave di Svan è al molo. Riconoscerei quella vela anche nella nebbia.~Svan’s ship is at the quay. I’d know that sail even in fog.';
      return 'La vela a strisce si vede fin dalla scala. È la nave di Svan.~The striped sail is visible even from the steps. It’s Svan’s ship.';
    }
    if(i===1)return c===1?
      'Per passare con un cavallo bisogna attraversare il varco di sinistra. Sigurd aspetta che annusi il guanto.~The way through with a horse is by the left gate. Sigurd lets it sniff his glove first.':
      c===4?'È il passaggio per le stalle. Qui ho lasciato che il cavallo annusasse il guanto.~This is the way to the stables. Here I let the horse sniff my glove.':
      'È il passaggio per le stalle. Qui Sigurd ha lasciato che il cavallo annusasse il guanto.~This is the way to the stables. Here Sigurd let the horse sniff his glove.';
    if(i===2)return c===1?
      'La cima è accanto alla porta. Sigurd mi ha insegnato a guardare i segni dei denti prima di avvicinarmi.~The line hangs by the door. Sigurd taught me to look for bite marks before approaching.':
      'La redine destra è quasi recisa dai denti. La sinistra è intatta.~Teeth have nearly severed the right rein. The left one is unmarked.';
    if(i===3){
      if(c===1)return previousHouseRead(i,c);
      if(c===3&&f('c03s3'))return 'Svan mi ha mostrato che una baia rientra rispetto al bordo. Una marea persa ci costa un giorno.~Svan showed me how a bay cuts into the edge. A missed tide costs us a day.';
      if(c===3&&f('c03s1'))return 'Il bordo ci serve da costa. La strada per il Vallo continua oltre il banco, sul pavimento.~The edge is our shore. The road to the Wall runs off the bench and onto the floor.';
      return 'Un banco lungo e dritto. Se il bordo fosse la costa, dove inizierebbe la strada?~A long straight bench. If the edge were the coast, where would the road begin?';
    }
    if(i===4&&c===4)return f('c04s2')?
      'Le due tuniche in più restano qui. Esco dalla porta a sinistra per raggiungere mio padre.~The two spare tunics stay here. I’ll leave by the door on the left to meet my father.':
      'Nella cassa sotto la finestra tengo i vestiti. Torno alla storia per preparare il bagaglio.~I keep my clothes in the chest under the window. Back to the story to pack for the journey.';
    if(i===4)return c===2?previousHouseRead(i,c):'La luce di taglio rivela i giunti delle pietre che chiudono il vecchio arco.~Light from the side picks out the joints between the stones sealing the old arch.';
    if(i===5)return 'Il garzone apre il chiavistello da questa parte. Di qui può entrare con le bestie.~The stable boy works the latch from this side. He can bring the animals through here.';
  },{c02s1:4,c02s2:4,c03s0:3,c03s3:3});
  property(house.sites[4],0,function(){
    if(S&&S.id==='c02')return 'Stanza del messo~Messenger’s room';
    if(S&&S.id==='c04')return 'Camera di Sigurd~Sigurd’s room';
    return 'Accanto alla cappella~By the chapel';
  });
  house.fromChapter7=2;
  house.earlyQuest7='I remi sono al riparo. Sigurd è ai piedi della passerella.~The oars are stowed. Sigurd is at the foot of the walkway.';
  house.quest='Quale lato del cavallo è più sicuro per passare dalla porta di servizio?~Which side of the horse is safer on the way through the side door?';
  house.result='Il cavallo lascia libera la porta se mi avvicino da sinistra e gli faccio annusare il guanto.~The horse clears the door if I approach from the left and let it sniff the glove.';
  house.paint=function(i,c,d){
    if(i===4&&c===2&&f('c02s0'))previousHousePaint(i,c,d);
  };

  // In the gorge, neither the House walkway nor the stable by the sea
  // exists. The trial also looks up these six keys by node number.
  setArea(gorge,[
    ['stalla744','Braci~Embers'],
    ['bivio744','Il torrente~Stream'],
    ['ponte744','Ponte~Bridge'],
    ['croce744','Croce~Cross'],
    ['luogo6b','Corrente~Current',1118,587,361],
    ['varco744','Passaggio~Passage',955,466,420]
  ],function(i,c){
    if(i===0){
      if(c===7&&f('c07s3'))return 'Non resta un lembo del foglietto. Ho tenuto la pedina.~Not a scrap of the note remains. I kept the piece.';
      if(c===7&&f('c07s2'))return 'Con «Borsa · Storia» posso scegliere il messaggio. Lo brucio qui, fra le braci.~I can select the note in “Bag · Story” and burn it here in the embers.';
      return 'Da dietro la stalla vedo le braci. Chi passa sulla strada non le vede.~I can see the embers behind the stable. A passer-by on the road cannot.';
    }
    if(i===1)return 'L’acqua scorre a sinistra del sentiero. Più avanti la curva nasconde la riva.~The stream runs to the left of the path. The bend ahead hides the bank.';
    if(i===2)return c===8?
      'Da lassù i dardi raggiungono il ponte. Se passiamo allo scoperto col ferito ci colpiranno.~The bolts reach the bridge from above. They’ll hit us if we carry the wounded man across in the open.':
      'Dalla riva opposta si vede il ponte da un capo all’altro. Non c’è riparo.~The far bank has a clear view of the entire bridge. There’s no cover.';
    if(i===3)return 'È incisa nella pietra. Se arrivo alla croce dal lato opposto, da che parte mi resta il torrente?~It’s carved into the stone. If I reach the cross from the other way, which side is the water on?';
    if(i===4)return 'Nel riflesso il bosco cambia sponda. La corrente continua a valle.~In the reflection the forest changes banks. The current still runs downstream.';
    if(i===5&&c===8&&f('c08s1'))return 'Sotto la radice c’è spazio per uno solo. Di fianco il vuoto.~Only one person fits under the root. A drop lies beside it.';
    if(i===5)return 'Una grossa radice passa sopra il sentiero. Di là, le due rocce quasi si toccano.~A massive root arches over the trail. The rocks nearly touch on the other side.';
  },{c07s0:0,c08s1:3,c08s2:4,c08s3:5});
  gorge.start=function(c){return c===7?0:f('c08s2')?5:f('c08s1')?1:f('c08s0')?3:1;};
  gorge.paint=null;

  // At the Wall: ruins, hidden masonry and the open channel are three
  // different observations. The same lock gates both map and foot travel.
  function flooded(){return S.id==='c11'&&f('c11s0')&&!f('c11s5');}
  function draining(){return page().ch>11||f('c11s5');}
  function bucket(){return S.id==='c10'&&f('c10s3');}
  function courtyard(){
    if(bucket())return ['corte744','Secchio~Bucket',f('c10s4')?1010:1100,749,218];
    if(S.id==='c10')return ['presidio744','Porta~Door',997,515,330];
    if(S.id==='c14')return ['banco744','Banco~Bench'];
    if(S.id==='c17')return ['aldred744','I muli~The mules'];
    return ['corte744','Portone~Gate',260,510,400];
  }
  function reading(){
    if(flooded())return ['allagato744','Piena~Flood'];
    switch(S.id){
      case 'c12':return ['appunti744','Tavolette~Tablets'];
      case 'c13':return ['sigilli744','Cera~Wax'];
      case 'c15':return ['reliquie745','Manico d’osso~Bone handle'];
      case 'c18':return ['magazzino744','Leggio~Stand'];
      default:return ['archivio744','Il leggio~Reading stand'];
    }
  }
  setArea(fort,[
    ['rovine744','Rivoli~Rivulets',867,582,419],
    ['angolo744','Curva nell’erba~Bend in the grass',670,682,451],
    ['canale744','Canale di scolo~Drain',833,625,389],
    ['cenere744','Cenere~Ashes',742,586,337],
    courtyard,
    function(){return draining()?['deflusso744','Scarico~Outflow']:['grata744','Grata di legno~Wooden grate'];},
    ['pozzo744','Secchio e corda~Bucket and rope',1170,641,278],
    reading,
    ['torre744','Gradino~Step']
  ],function(i,c){
    if(i===0)return 'Fra l’arco e il sentiero vedo due rivoli paralleli. Girano insieme.~Two parallel streams of rainwater run from the arch to the path. Both turn together.';
    if(i===1)return f('c09s5')?
      'Ho trovato il lastricato due dita sotto l’erba, proprio dove l’acqua gira.~I found paving two fingers below the grass, right where the water turns.':
      'I rivoli piegano ad angolo retto. Che cosa li costringe a girare sotto l’erba?~The rivulets bend at a right angle. What lies under the grass to make them turn?';
    if(i===2)return 'Le pietre del canale scendono verso nord. Se lo scarico si chiude, l’acqua può risalire sotto i pavimenti.~The channel slopes north. Block the drain and water can rise under the floors.';
    if(i===3)return 'Vicino alle braci il nero è lucido. Sul fondo la fuliggine si sfarina.~The stone close to the ashes gleams black. Farther back the soot crumbles.';
    if(i===4){
      if(c===14)return 'Su questa panca posso allineare i sassi e mostrare ad Aila i rapporti mandati a mio padre.~I can line up stones on this bench to show Aila what I reported to my father.';
      if(c===17)return 'Due muli per tutta quella merce. Quali strade ha percorso Aldred per arrivare qui?~Two mules for all those goods. Which roads did Aldred take to get here?';
      if(bucket())return f('c10s4')?
        'Le gocce cadono nel secchio. Lucius ha riconosciuto il gesto di Astrid.~Drops fall into the bucket. Lucius recognised Astrid’s gesture.':
        'Il secchio manca le gocce. Torna alla storia per spostarlo sotto la perdita.~The bucket misses the drops. Return to the story to slide it under the leak.';
      if(c===10)return 'Dalla porta vedo il cortile. Prima di uscire devo mostrare a Lucius la copia della striscia.~I can see the courtyard through the door. Before leaving I must show Lucius our copy of the strip.';
      return 'Al primo ingresso ci hanno fatto girare più volte davanti al portone. La voce dell’acqua è rimasta a est.~They turned us several times at the gate when we first arrived. The sound of water stayed east.';
    }
    if(i===5&&c===11&&f('c11s4')&&!draining())return 'I rami trattengono l’acqua dietro la grata. Torno alla storia per dire a Mara dove mandare Edwin.~Branches hold the water back at the grate. Back to the story to tell Mara where to send Edwin.';
    if(i===5)return draining()?
      'La grata è sollevata. Il canale scarica nel fossato romano.~The grate is raised. Water drains into the Roman ditch.':
      'Foglie e rami si accumulano contro il legno. Per sollevare la grata serve una leva.~Leaves and branches catch against the wood. It would take a lever to lift the grate.';
    if(i===6){
      if(c===13&&f('c13s2')&&!f('c13s3'))return 'Riconosco il secchio. Torno alla storia per raccogliere il panno che Mara ha lasciato alla sua destra.~I recognise the bucket. Back to the story to pick up the cloth Mara left on its right.';
      if(c>16||f('c16s4'))return S.id==='c16'?'Qui ho detto a Einar che c’è una cosa che non gli racconto.~Here I told Einar there is something I won’t tell him.':
        S.id==='c18'?'Qui Sigurd ha deciso di non dirmi tutto.~Here Sigurd decided not to tell me everything.':
        'Sigurd ed Einar hanno parlato qui. Nessuno dei due ne ha fatto parola.~Sigurd and Einar spoke here. Neither has said a word about it.';
      return 'Il secchio è sul bordo. Sul lato asciutto c’è posto per sedersi in due.~The bucket rests on the rim. On the dry side there’s room for two to sit.';
    }
    if(i===7){
      if(c===12)return 'Le tavolette sono accanto alle carte. Posso confrontare la grafia senza spostarle.~The tablets are next to the papers. I can compare the handwriting without moving them.';
      if(c===13)return 'Prima guardavo solo la figura. Nella cera posso cercare anche i danni del sigillo.~I used to look only at the design. The wax can also show damage to the seal.';
      if(c===15)return 'Per dare un nome a un oggetto devo leggere anche il registro sul leggio, a destra.~To put a name to an object I need to read the register on the stand to the right.';
      if(c===18)return 'Dal leggio alla porta ci sono pochi passi. Una copia da sola potrebbe sparire in un attimo.~The door is only a few steps from the stand. A single copy could vanish in an instant.';
      if(flooded())return 'L’acqua sale fra le pietre. Il canale non scarica. Devo trovare la grata a nord.~Water rises between the stones. The channel cannot drain. I need to find the north grate.';
      if(c===17&&f('c17s3'))return 'Le testimonianze vanno confrontate una per volta. Solo la piena ha due testimoni.~Compare the accounts one by one. Only the flood has two witnesses.';
      return draining()?
        'L’acqua si è ritirata. Ora capisco perché Lucius ha fatto mettere in salvo prima le pergamene raschiate.~The water has receded. Now I know why Lucius had the scraped parchments saved first.':
        'Sotto la luce della candela le pagine raschiate sono quasi trasparenti. Basta una goccia per rovinarle.~In candlelight the scraped pages are almost transparent. One drop would ruin them.';
    }
    if(i===8)return 'L’ultimo gradino è più alto degli altri. Lucius si ferma qui, prima di imboccare il cammino di ronda.~The last step is higher than the rest. Lucius stops here before setting foot on the wall walk.';
  },{c09s0:3,c09s2:1,c09s4:1,c11s1:7,c11s3:7,c11s5:5,c15s0:7,c16s2:8});
  property(fort.sites[4],0,function(){
    return S&&S.id==='c10'&&!bucket()?'Presidio~Guardroom':'Cortile~Yard';
  });
  property(fort.sites[7],0,function(){
    if(S&&S.id==='c18')return 'Magazzino~Storeroom';
    if(S&&S.id==='c15')return 'Reliquie~Relics';
    if(S&&S.id==='c13')return 'Sigilli~Seals';
    if(S&&S.id==='c12')return 'Appunti~Notes';
    return 'Archivio~Archive';
  });
  property(fort,'result',function(){
    if(S&&page()&&draining())return 'Il canale segue le mura sepolte. Sollevata la grata nord, la piena si è ritirata.~The channel follows the buried walls. Lifting the north grate let the flood drain away.';
    return 'Segui gli angoli e il dislivello. L’acqua dovrebbe uscire dalla grata nord.~Follow the corners and the slope. The water should escape through the north grate.';
  });
  fort.paint=function(i,c){
    if(i===4&&bucket())secchio744(S.flags);
    if(c===9&&i!==3)rain(65,.77);
  };

  // A notebook entry shows the detail the player just touched. Clipping
  // the actual painting keeps every close-up independent of file size.
  function current(){
    if(!U.explore6||U.panel!=='explore6')return null;
    var a=walkingAtlas6.area();
    if(!a||!a.landmark744)return null;
    var d=S.explore6.paths[a.id];
    return d.map?null:a.landmark744(d.at);
  }
  var basicIcon=icon;
  icon=function(k,x,y,w){
    if(k!=='landmark744')return basicIcon(k,x,y,w);
    var q=current();
    if(!q)return;
    var z=w/q.size,r=q.size/2;
    draw('save');draw('clip',x-w/2,y-w/2,w,w,w*.18);
    draw('move',x-z*clamp(q.x,r,1500-r),y-z*clamp(q.y,r,1000-r));draw('scale',z,z);
    scenePic(q.id);
    if(q.id==='corte744'&&bucket())secchio744(S.flags);
    if(q.id==='stanza'&&S.id==='c02')previousHousePaint(4,2,S.explore6.paths.casa);
    draw('restore');box(x-w/2,y-w/2,w,w,w*.18,null,gold,2);
  };
  // Allow the painted feature itself as well as the inspection label.
  // Hit testing stays local to the current view and never crosses a modal.
  var baseDraw=exploreDraw6;
  exploreDraw6=function(){
    if(!baseDraw())return false;
    var q=current();
    if(q&&!U.explore6.question){
      var area=targets.find(function(p){return p.id==='x6find';});
      if(area){
        var half=clamp(q.size*.39,64,126);
        area.x=q.x-half;area.w=half*2;
        area.y=q.y-Math.min(half,76);
        area.h=Math.min(half,76)+Math.min(half,858-q.y);
      }
    }
    return true;
  };
  var inspectTap=exploreTap6;
  exploreTap6=function(id,x,y){
    var handled=inspectTap(id,x,y);
    if(handled&&id==='x6find'){
      var q=current();
      if(q&&U.explore6.head!==q.name)U.explore6.head+=' · '+q.name;
    }
    return handled;
  };
})();
