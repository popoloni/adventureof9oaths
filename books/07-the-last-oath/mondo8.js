// Kirkwall retains the same geography in the crisis. Knowledge, access and
// the observers change. Only the passenger trial owns the changing count.
;(function(){
  function area(id){return expeditions6.areas.find(function(a){return a.id===id;});}
  var extra=world8.extra;
  expeditions6.views.camere744=[174,1322,876,826,465];
  var port=area('porto'),dock=area('evacuazione'),mill=area('mulino');
  var priorEpisode=episode;
  episode=function(){
    var c=priorEpisode();
    return c.id==='c10'&&!f('c10s0')?Object.assign({},c,{npc:[]}):c;
  };
  var lanes={
    0:'03 34 36',1:'01 03 14 34 45 47',2:'03 34 36',3:'03 14 34 36 45 47 67 78 58',
    4:'03 34',5:'34 36 47 67',6:'01 12 14 25 45',7:'01 03 12 14 34 36',
    8:'01 03 12 14 34',9:'01 03 12 14 25 34 45 47',10:'01 03 12 14 34'
  };
  var quayExits={'01':[244,478],'03':[1213,529],'10':[905,409],'12':[214,526],'14':[597,441],
    '21':[370,510],'30':[123,399],'34':[1352,460],'36':[721,437],
    '41':[1158,376],'43':[1327,548],'45':[495,398],'47':[212,558],
    '54':[312,629],'58':[1276,533],'63':[353,510],'67':[1265,561],
    '74':[178,574],'76':[1317,592],'78':[950,457],'87':[1037,522]};
  // The door has a paper painted into it. Continue the boards directly
  // above it until the posting, and again once the clipping is taken.
  var pic=scenePic;
  scenePic=function(key){
    pic(key);
    if(key==='mercato744'&&!(S.id==='c09'&&!f('c09s0')))
      draw('img',key,40,296,106,180,24,110,64,65);
  };
  function rename(a,i,fn){
    var site=a.sites[i].slice();
    Object.defineProperty(site,0,{get:fn});
    a.sites[i]=site;
  }
  rename(port,3,function(){
    return ({c02:'Sala~Hall',c04:'Stanza~Room',c05:'Bottega~Workshop',c07:'Sigillaio~Seal maker',c08:'Consiglio~Council'})[S&&S.id]||'Archivio~Archive';
  });
  // Visiting the quay is not checking the tide. Facts credited to Einar
  // can be brought forward, even across a change of narrator.
  port.fromChapter7=9;

  function timing(){
    return 'Il cambio di cavallo può dare mezza giornata di vantaggio. La marea trattiene il traghetto. Il percorso non identifica il mittente.~Changing horses can save half a day. The tide delays the ferry. The route cannot identify the sender.';
  }
  world8.define('porto',{
    anchors:{0:3,1:[0,0,0,0,0,4],2:3,3:[4,4,4,4,4,3],4:3,5:3,6:2,7:3,8:3,
      9:[1,4,4,1,1,1],10:[1,3,3,3,3,3]},
    kinds:['room','room','room','room','room','room','room','detail','room'],
    edges:function(c){return lanes[c];},exits:quayExits,
    enabled:function(c){return !(c===4&&f('c04s0')||c===6&&f('c06s0')||c===9&&f('c09s3')||c===10&&f('c10s3'));},
    homeSpots:{1:[542,434],4:function(){return S.id==='c09'?[580,227]:[456,402];}},
    canInspect:function(i){return !(S.id==='c06'&&i===2);},
    inspect:function(i){
      var c=page().ch,k=extra();
      if(i===1){
        if(c<9)return 'Chi sale dal molo e chi scende da Finstown passano davanti alla stessa porta.~People coming from the quay and from Finstown pass the same door.';
        if(c===9&&!f('c09s0'))return 'Un ritaglio è fissato al legno della porta. Dietro il banco il mare è ancora vuoto.~A clipping is pinned to the door. Behind the stall the sea is still empty.';
        if(c===10)return f('c10s0')?'Ho la variante. Devo portarla al banco di Aila, in archivio.~I have the variant. I must take it to Aila’s desk in the archive.':
          'Sul banco del mercato gira una variante più lunga. Voglio controllare una parola.~A longer variant is circulating at the market stall. I want to check one word.';
        return k.road&&k.tide?timing():'Il ritaglio era qui prima dell’attracco. Controllo le due vie.~The clipping was here before the ferry docked. I will check both routes.';
      }
      if(i===3&&c===10&&f('c10s1'))return '«Consolidato» compare sulla copia di lavoro di Aila. Per sapere chi poteva leggerla mi serve il registro dei turni.~“Consolidated” is on Aila’s working copy. The duty roster will tell me who could read it.';
      if(i===3&&c===5)return 'La goccia ricade sulla stessa asse. Il piolo è più in basso.~The drop falls on the same board. The peg is lower down.';
      if(i===3&&c===4)return 'Dal corridoio si sente ogni parola. Serve una porta chiusa.~Every word carries down the passage. We need the door shut.';
      if(i===3&&c===8)return 'Dal consiglio si vedono le persone in attesa. I loro nomi figurano su liste diverse.~Those waiting are visible from the council. Their names appear on different lists.';
      if(i===4&&c===9)return 'Rousay è a mezza giornata di traghetto con questa marea. Lo scafo non ha ancora attraccato.~On this tide Rousay is half a day away by ferry. The boat has not yet docked.';
      if(i===2)return 'I cavalli sono già sellati al cambio di Finstown. Un messo può guadagnare mezza giornata.~Fresh horses are saddled at Finstown. A messenger can save half a day.';
      return null;
    },
    after:function(i){
      if(heroId()==='einar'&&(i===2||i===4))extra()[i===2?'road':'tide']=1;
    },
    join:timing
  });


  function aboard(){
    var n=dock.passengerCount();
    return n+' / 64 a bordo. Sul pontile ne aspettano '+(64-n)+'.~'+n+' / 64 aboard. '+(64-n)+' still waiting on the jetty.';
  }
  // Isolate the previously shared arrays: a list and a rope replace
  // ordinary work at the pier. The soldiers are never a new destination.
  var oldRoom=dock.room;
  dock.room=function(i,c,d){
    if(i===4&&c===11){
      expeditions6.views.grano744=[329,1332,891,1265,296];
      return 'grano744';
    }
    if(i===7&&c===11){
      expeditions6.views.kirkwall744=[259,1332,889,333,510];
      return 'kirkwall744';
    }
    return oldRoom.apply(this,arguments);
  };
  world8.define('evacuazione',{
    anchors:{11:[4,3,3,3,6,7],12:[7,7,7,8,8,8]},
    kinds:['room','room','room','room','room','detail','room','room','room'],
    exits:quayExits,
    enabled:function(c){return c===11||!f('c12s3');},
    noShortcut:function(){return S.id==='c11'&&f('c11s3');},
    blocked:function(from,to){
      if(to===8&&S.id==='c11')return 'La fila va al pontile. Nel vicolo i carri non passano.~The line goes to the jetty. Carts cannot pass through the alley.';
      if(to===7&&S.id==='c11'&&f('c11s3')&&!f('c11s4'))return 'Con la corda ancora in mano perderei la fila. Va legata alle porte dei depositi.~I would lose the line holding the rope. It needs to be tied to the store doors.';
      if(S.id==='c12'&&to===8&&!f('c12s2'))return 'Svan resta alla terza barca finché la fila è al pontile.~Svan stays with the third boat while people wait at the jetty.';
    },
    canInspect:function(i){return !(i===7&&S.id==='c12'&&!f('c12s0'));},
    spots:{6:[735,552],7:[684,353]},
    inspect:function(i){
      var c=page().ch;
      if(i===3&&f('c11s2'))return 'Diciassette bambini da Wyre. Sulla tavoletta ci sono età, provenienza e nomi di chi manca. Nessuna colonna per il vessillo.~Seventeen children from Wyre. The tablet lists ages, origins and names of the missing. No column for banners.';
      if(i===6)return c===12||f('c11s4')?
        'La corda è tesa fra i due edifici. Basta seguirla con una mano fino al pontile.~The rope is taut between buildings. Follow it with one hand to the jetty.':
        'Le due porte dei depositi si guardano. Dalla seconda si vede il pontile.~The two store doors face one another. The jetty is visible from the second.';
      if(i===7)return c===12||f('c11s5')?aboard():'La terza barca è pronta. Runa ha l’elenco, la fila arriva dai depositi.~The third boat is ready. Runa has the list. The line comes from the stores.';
      if(i===4&&c===12)return 'La catena è bloccata. La cima del passaggio resta ai depositi.~The chain is blocked. The guide rope still runs through the stores.';
      if(i===0&&f('c11s1'))return 'La punta rossa porta ai feriti, le due code bianche alle famiglie.~The red point leads to the wounded, the two white tails to the families.';
      return null;
    },
    paint:function(i,d,a,home){
      if(i===3&&f('c11s1'))strip74(1,317,264,214);
    },
    join:function(){return 'Seguo la corda dai depositi. I colori distinguono le stanze, la stessa fila porta tutti al pontile.~I follow the rope from the stores. Colours distinguish rooms. One line takes everybody to the jetty.';}
  });

  // One route through the smoke. The trial also closes this area on the
  // collapse frame, even when the player leaves before confirming it.
  world8.define('vallo',{
    anchors:{13:[1,1,0,4,5,5]},kinds:['room','room','room','detail','room','room'],
    exits:{'01':[703,430],'03':[1180,437],'10':[1335,525],'12':[467,452],
      '21':[562,442],'25':[1295,603],'30':[247,441],'34':[787,524],
      '43':[227,496],'45':[1250,483],'54':[261,512]},
    noShortcut:function(){return true;},
    blocked:function(from,to){
      if(to===5&&!f('c13s3'))return 'La porta non cede verso di me. Devo trovare i cardini e spingere dalla parte giusta.~The door won’t pull open. I need to find the hinges and push the right way.';
      if((to===4&&from===1||to===1&&from===4)&&f('c13s0'))return 'La trave chiude il passaggio. Dal cortile posso seguire la parete sinistra.~The beam blocks the way. I can follow the left wall from the yard.';
      if(to===0&&f('c13s0')&&!f('c13s1'))return 'Non posso cercare i copisti con le mani occupate. Lascio la cassa IV.~I cannot reach the scribes with my hands full. I must put down chest IV.';
    },
    onArrive:function(i){if(f('c13s1')&&(i===3||i===4))world8.observe(i);},
    inspect:function(i){
      if(i===1&&f('c13s1'))return 'La cassa IV è a terra alla porta sud. Ho le mani libere.~Chest IV is on the ground by the south door. My hands are free.';
      if(i===2&&f('c13s0'))return 'Il fumo ha invaso la sala. La scorciatoia verso la stanza bassa è sparita.~Smoke fills the hall. The shortcut to the lower room is gone.';
      if(i===3)return 'Sotto il palmo sinistro la pietra continua. Seguo il muro fino all’angolo.~Stone continues under my left palm. I follow the wall as far as the corner.';
      if(i===4)return 'Aria fredda alla caviglia. La porta è a destra, i cardini dall’altra parte. Devo spingere verso l’interno.~Cold air at my ankle. The door is on the right, the hinges on the far side. I need to push inward.';
      return null;
    },
    paint:function(i){
      if(f('c13s2')&&(i===3||i===4))badge(740,211,i===3?
        caseL('Sotto la mano sinistra, pietra.','Stone under the left hand.'):
        caseL('Aria fredda dalla fessura a destra.','Cold air through the gap on the right.'),804);
    }
  });

  function losses(){
    return 'Nove casse al mulino, undici perdute. Il numero sul legno identifica la cassa. Per la riga vuota serviranno testimoni.~Nine crates at the mill, eleven lost. A mark identifies a crate. The empty line will need witnesses.';
  }
  world8.define('mulino',{
    anchors:{14:[5,1,1,4,5,5]},kinds:['room','room','room','detail','detail','room'],
    exits:{'01':[892,482],'10':[207,406],'12':[1282,550],'14':[1050,429],
      '21':[687,474],'25':[1049,469],'34':[1289,474],'41':[273,483],'45':[1154,463],
      '52':[965,499],'54':[1264,509]},
    enabled:function(){return !(f('c14s4')||f('c14s1')&&!f('c14s2'));},
    noShortcut:function(){return !f('c14s3');},
    inspect:function(i){
      var k=extra();
      if(i===1)return 'Acqua alla ruota e strada chiusa dietro la casa. Nessuno può tornare al Vallo.~Water turns the wheel. The road behind the house is blocked. No one can go back to the Wall.';
      if(i===2&&k.list||i===4&&k.crates)return losses();
      if(i===3)return 'Un colpo sordo a ogni giro. La tacca torna sotto la tramoggia e il pavimento trema.~A dull thud with every turn. The notch passes under the hopper and the floor trembles.';
      if(i===5&&k.list&&k.crates)return f('c14s3')?
        'Nove casse, undici perdute. Aelfric resta nell’elenco. Dopo XVII la riga è ancora vuota.~Nine crates, eleven lost. Aelfric stays on the list. After XVII the line is still blank.':losses();
      return null;
    },
    onArrive:function(i){if(i===3)soundCue('hollow');},
    after:function(i){if(i===2)extra().crates=9;if(i===4)extra().list=11;},
    join:losses
  });

  var open=trialStart6;
  trialStart6=function(s,item){
    var old=S.trials6&&S.trials6[s.flag];
    // Walk to the actual stores instead of walking a second copy of this
    // graph. Legacy mid-puzzle saves retain their exact step and controls.
    if(s.flag==='c11s4'&&!old)return false;
    var active=open(s,item);
    if(active&&s.flag==='c09s1'){
      var p=S.trials6.c09s1,k=extra();
      p.seen|=(k.road?4:0)|(k.tide?2:0);
      if(p.focus===-1&&p.seen)p.focus=p.seen&2?1:2;
      if(p.seen)save();
    }
    return active;
  };
  // Explicit observations on the sheet count as reading that evidence
  // during the reconstruction. A rider's timing never names a sender.
  var tap=trialTap6;
  trialTap6=function(id,x,y){
    if(U.panel==='trial6'&&U.trial6==='c09s1'&&/^t6:p[012]$/.test(id))
      world8.observe([1,4,2][+id.slice(-1)]);
    return tap(id,x,y);
  };
})();
