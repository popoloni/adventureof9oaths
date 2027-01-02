// The same person at a different door still counts as a single witness.
// The new observations never write story flags, take items or settle choices.
;(function(){
  var routes=expeditions6.areas;
  function route(id){return routes.find(function(a){return a.id===id;});}
  var extra=world8.extra;
  var voices=route('voci'),fleet=route('flotta');
  function hall(){
    var c=S&&S.id;
    return ({
      c05:['Sala del canto~Feast hall','canto744',1159,389],
      c06:['Sala delle panche~Bench room','aringhe744',680,432],
      c07:['Tribunale~Court of law','tribunale744',752,520],
      c08:['Consiglio~Council','seggio744',749,377],
      c10:['Stanza degli interrogatori~Questioning room','colloquio744',800,525],
      c12:['Consiglio~Council','seggio744',749,377],
      c16:['Consiglio~Council','seggio744',749,377]
    })[c];
  }
  function name(a,i,fn){
    // Leave the original readonly chapter-specific names intact in old saves.
    var site=a.sites[i].slice();
    Object.defineProperty(site,0,{get:fn});
    a.sites[i]=site;
  }
  function room(a,get){
    var old=a.room;
    a.room=function(i){
      var v=get(i);
      if(!v)return old.apply(this,arguments);
      a.sites[i][4]=v[2];a.sites[i][5]=v[3];
      expeditions6.views[v[1]]=[170,1300,857,v[2],v[3]];
      return v[1];
    };
  }
  var quay=voices.sites[0][0];
  name(voices,0,function(){return S&&S.id==='c10'&&!f('c10s1')?'Sentiero sulla scogliera~Cliff path':quay;});
  room(voices,function(i){
    if(i===0&&S.id==='c10'&&!f('c10s1'))return [null,'costa744',697,537];
  });
  name(voices,5,function(){return hall()?hall()[0]:'Archivio~Archive';});
  name(voices,8,function(){return S&&S.id==='c12'?'Cantiere della chiesa~Church works':'Cantiere~Shipyard';});
  room(voices,function(i){
    if(i===5)return hall();
    if(i===8&&S.id==='c12')return [null,'slitta744',549,592];
  });
  // From either side of the house it is possible to reach the rear lane.
  // Never condition passage on acquiring a name, even after the fire.
  voices.fromChapter7=13;
  fleet.fromChapter7=18;
  voices.edges+=' 68';
  var lock=voices.lock;
  voices.lock=function(e,c,d){if(e!=='67')return lock(e,c,d);};
  function flour(){
    return 'Diciassette sacchi disponibili. A Halla restano quattro giorni di farina. Quanto può tardare la nave?~Seventeen sacks ready. Halla has four days of flour left. How late can the ship be?';
  }
  world8.define('voci',{
    start:function(c,step){return step.flag==='c13s0'?4:null;},
    anchors:{1:[0],2:[1],3:[5],5:[5,5,5,4,4],6:[5],7:[5],8:[5],9:[3],10:[0,0,5,5],
      11:[5],12:[8,8,8,5,5,4],13:[7],14:[7],15:[4],16:[5]},
    kinds:['room','room','detail','room','room','room','detail','room','room'],
    exits:{'01':[1081,463],'03':[265,481],'12':[218,438],'34':[322,410],'36':[1230,399],
      '45':[720,361],'47':[1316,399],'54':[244,417],'67':[1014,469],'78':[228,365],'87':[1285,427]},
    enabled:function(c){return !(c===9&&f('c09s1')||c===14||c===16&&f('c16s3'));},
    canInspect:function(i){return !(i===1&&f('c15s4'));},
    inspect:function(i){
      var c=page().ch,k=extra();
      if(i===1||i===2){
        if(c===2&&(i===1?k.halla:k.sacks))return flour();
        if(i===1)return 'Le tacche dritte indicano i sacchi scaricati. Gli otto pezzi capovolti non sono farina da distribuire.~The upright tallies stand for sacks unloaded. The eight overturned pieces cannot feed anyone yet.';
        if(c===2||f('c02s4'))return 'Halla divide quello che resta fra sé e i due figli. Quattro giorni, poi dovrà comprare altra farina.~Halla shares what is left with her two boys. Four days, then she will have to buy more flour.';
        return 'Halla scuote la sacca. La farina rimasta si raccoglie in un angolo.~Halla shakes the sack. What flour remains gathers in one corner.';
      }
      if(i===3)return 'È tornata in fondo alla fila con una borsa diversa. Contando i passaggi l’avrei contata due volte.~She has joined the queue again with a different bag. Counting visits I would have counted her twice.';
      if(i===4&&c===5){
        if(!f('c05s2'))return 'Le voci arrivano dalla porta della sala. Da qui non distinguo ancora le parole.~Voices carry from the hall. I cannot make out the words yet.';
        return f('c05s4')?'La tavoletta conserva il verso intero. Fuori cantano ancora la versione breve.~The tablet holds the whole line. Outside they still sing the short version.':
          '«Leif conosce il volto. E Sigurd il prezzo.» Chi ripete il verso lascia una pausa dopo «prezzo».~“Leif knows the face. And Sigurd the cost.” The voices pause after “cost”.';
      }
      if(i===5&&hall()){
        if(c===5)return f('c05s1')?'Qui Yrsa ha cantato «il prezzo del giorno dopo».~Here Yrsa sang “the cost of the day after”.':'L’arpa aspetta accanto al fuoco.~The harp waits by the hearth.';
        if(c===16)return 'La sedia di Einar è vuota. Nessuna copia è ancora tornata dal Caithness.~Einar’s chair is empty. No copy has yet come back from Caithness.';
        if(c===6)return 'La distanza fra le panche decide chi riesce a parlare con chi.~The gap between benches decides who can speak to whom.';
        if(c===7)return 'Dall’altro lato della sala i testimoni si sentono a vicenda.~Witnesses can hear one another from across the room.';
        if(c===10)return 'Astrid e Runa ricordano la stessa partenza da due lati della porta.~Astrid and Runa remember the same departure from opposite sides of the door.';
        return 'Dal tavolo si sente la gente in cortile. Da fuori, della discussione, arriverà ben poco.~Voices carry in from the yard. Little of this discussion will carry out.';
      }
      if(i===6||i===8){
        if(c===12&&i===8)return 'Una slitta carica di pietre ha lasciato due solchi nel fango.~A sledge loaded with stone left two grooves in the mud.';
        if(c===13&&heroId()==='sigurd')return i===6?
          'Un uomo lascia la fila e bussa sul retro. «Mio figlio ha la febbre. Leif conosce il guaritore.»~A man leaves the queue and knocks at the back. “My son has a fever. Leif knows the healer.”':
          'Dallo scafo Sigurd sente il padre alla porta sul retro. Il figlio ha la febbre. Chiede di un guaritore.~From the hull Sigurd hears the father at the back door. His son has a fever. He asks for a healer.';
        return i===6?'Il vicolo gira dietro il banco. Da qui perdo di vista la fila.~The alley runs behind the stall. I lose sight of the queue here.':
          'Dal cantiere si raggiunge la casa anche senza passare per il cortile.~There is a way from the shipyard to the house that avoids the courtyard.';
      }
      if(i===7&&c===13&&extra().father)return 'Una visita per il guaritore. Basta segnare il motivo. Il nome resta fuori dalla tavoletta.~One visit for the healer. The reason is enough. The name stays off the tablet.';
      return null;
    },
    after:function(i){
      if(S.id==='c02'&&(i===1||i===2))extra()[i===1?'sacks':'halla']=1;
      if(S.id==='c13'&&heroId()==='sigurd'&&(i===6||i===8))extra().father=1;
      if(S.id==='c05'&&i===4&&f('c05s2'))extra().refrain=1;
    },
    join:function(){
      return S.id==='c13'&&extra().father?
        'La stessa porta serve a chi cerca un guaritore. Il conto delle visite non misura i consensi.~The same door serves a man seeking a healer. Visits cannot measure support.':
        'Dal vicolo perdo di vista chi torna in coda. Posso contare passaggi, non persone.~From the alley I lose sight of anyone rejoining the queue. I can count visits, not people.';
    }
  });

  world8.define('birsay',{
    anchors:{4:[1,3,4,4,1,5]},kinds:['detail','room','detail','room','room','room'],
    source:{0:'voice',2:'voice'},
    exits:{'10':[123,515],'12':[1294,481],'14':[839,405],'03':[1107,473],'25':[185,524],
      '34':[791,441],'43':[258,491],'45':[1210,477],'54':[1087,435]},
    inspect:function(i){
      var k=extra();
      if(i===0)return 'Arni Borksson indica la pietra. «Otto passi.»~Arni Borksson points to the stone. “Eight paces.”';
      if(i===2)return 'Thorstein parte dal muro. «Dodici passi.»~Thorstein counts from the wall. “Twelve paces.”';
      if(i===3)return 'Le orme delle due mandrie seguono il canale. Nel fango si accavallano.~The hoofprints of both herds follow the channel. They overlap in the mud.';
      if(i===4&&k.arni&&k.thorstein)return 'Otto passi per Arni, dodici per Thorstein. Dieci sarebbe una media. La sola cosa certa è dove bevono entrambe le mandrie.~Eight paces for Arni, twelve for Thorstein. Ten would be an average. We only know where both herds drink.';
      if(i===5&&!f('c04s4'))return 'Il bordo del varco è consumato. In quelle orme vecchie non si distingue un animale dall’altro.~The breach is worn. There is no telling one animal from another in those old prints.';
      if(i===5)return 'Quattro giorni dopo il patto. Due piste fresche tagliano le orme vecchie e passano di là dal muro.~Four days after the agreement. Two fresh trails cross the old prints and go beyond the wall.';
      return null;
    },
    after:function(i){if(i===0)extra().arni=8;if(i===2)extra().thorstein=12;if(i===4)extra().spring=1;},
    join:function(){return 'Le voci divergono sul confine. Al canale gli zoccoli portano alla stessa acqua.~The witnesses disagree on the boundary. At the channel the hoofprints lead to the same water.';}
  });

  // The desk in the yard changes use after the captain’s request. A seal
  // on Torfi’s copy is never treated as authority to launch the reserve.
  name(fleet,0,function(){return S&&S.id==='c18'?'Banco del cantiere~Yard desk':'Consiglio~Council';});
  room(fleet,function(i){if(i===0&&S.id==='c17')return [null,'seggio744',749,377];});
  world8.define('flotta',{
    anchors:{17:[0],18:[1,1,0,0,0,3]},kinds:['room','room','detail','room','detail','detail'],
    exits:{'01':[244,412],'03':[1268,433],'10':[350,413],'14':[1125,495],'34':[1309,602],'45':[1228,550],'54':[188,554]},
    inspect:function(i){
      if(i===0&&S.id==='c17')return 'Due lettere sullo stesso tavolo. Dalla cera si capisce quale reca un sigillo.~Two letters on one table. The wax tells which one bears a seal.';
      if(i===0&&!f('c18s1'))return 'Il leggio del cantiere è pronto per il controllo delle carte.~The yard lectern is ready for the papers to be checked.';
      if(i===0&&f('c18s3'))return 'Sul margine della sola copia di Torfi è permessa una riserva. L’accordo firmato non la prevede.~Only the margin of Torfi’s copy permits a reserve. The signed agreement makes no such provision.';
      if(i===4&&extra().roll&&extra().aboard&&!f('c18s0'))return 'Ventisei iscritti, ventotto a bordo della seconda nave. Chi sono quei due con i sacchi?~Twenty-six names, twenty-eight aboard the second ship. Who are those two with bags?';
      return null;
    },
    after:function(i){
      if(S.id!=='c18')return;
      if(i===1)extra().roll=26;
      if(i===5)extra().aboard=f('c18s0')?26:28;
      if(i===4&&extra().roll&&extra().aboard===28&&!f('c18s0'))extra().twoLads=1;
    },
    join:function(){
      return f('c18s0')?'Ventisei a bordo, compresi i due alle vele. I ragazzi e i sacchi sono a terra.~Twenty-six aboard including the two on the sails. Both lads and their bags are ashore.':
        'La differenza è di due uomini sulla stessa nave. Controlla i sacchi alla passerella.~The difference is two men on the same ship. Check the bags at the gangway.';
    }
  });

  // The old c19 lookout was at the mast. A saved overlap with Arni
  // can now hit only the sails. Rebind the saved menu to live deck
  // objects, so the chosen walk still ends beside the man at the bow.
  var deckHits=hits;
  hits=function(x,y){
    var found=deckHits(x,y);
    if(!restoringChoice||S.id!=='c19'||!f('c19s0')||f('c19s1'))return found;
    var c=S.resume&&S.resume.choice;
    if(!c||c.source.kind!=='objects'||!Array.isArray(c.options)||c.options.length<3)return found;
    var deck=places().filter(function(q){return ['arni','c19s1','c19x0'].includes(q.id);});
    var list=c.options.slice(0,-1).map(function(pair){
      return deck.find(function(q){return q.title===pair[0];});
    });
    if(!list.every(Boolean)||new Set(list).size!==list.length||
       !list.some(function(q){return q.id==='arni';}))return found;
    return list;
  };

  world8.define('mare',{
    anchors:{19:[3,0,2,5,2,2]},kinds:['room','room','room','room','room','room'],
    exits:{'03':[395,649],'01':[181,531],'10':[288,537],'12':[1101,550],'14':[727,631],
      '21':[168,530],'25':[990,606],'30':[470,518],'34':[958,513],'45':[997,589],'52':[322,511]},
    enabled:function(){return !f('c19s4');},
    inspect:function(i){
      if(i===0)return 'Da prua conto cinque scafi. Il promontorio nasconde l’ultimo tratto di mare.~From the bow I count five hulls. The headland hides the last stretch of sea.';
      if(i===1)return 'Al traverso dell’albero una vela si stacca dal profilo della costa.~Abreast of the mast one sail draws clear of the coast.';
      if(i===2)return 'Da poppa distinguo otto scafi. Gli ultimi tre costeggiano il promontorio.~From the stern I can make out eight hulls. The last three hug the headland.';
      if(i===3&&!f('c19s0'))return 'Il nodo di Lifolf tiene ancora chiusa la sacca.~Lifolf’s knot still holds the bag shut.';
      if(i===5&&f('c19s3'))return 'Ho preso le bandiere. Arni aspetta a poppa.~I have the flags. Arni is waiting at the stern.';
      return null;
    },
    after:function(i){if(i===0)extra().bow=5;if(i===2)extra().stern=8;},
    join:function(){return 'Cinque a prua, otto a poppa. È la stessa flotta vista da due punti del ponte.~Five at the bow, eight at the stern. One fleet seen from two points on deck.';}
  });

  // A return to a previous observation shortens the dialogue without
  // awarding progress or moving the cursor of a directed scene.
  var bow=storyData[19].steps[1],stern=storyData[19].steps[2];
  bow.after='n>'+casePhrase('Cinque scafi sotto i colori della Casa. Da prua le ultime vele si confondevano col promontorio.','Five hulls under the colours of the House. From the bow the last sails blended into the headland.');
  stern.after='n>'+casePhrase('A poppa la sesta vela si staccò dalla costa. Poi la settima. L’ottava cambiò angolo.','At the stern a sixth sail drew clear of the coast. Then the seventh. The eighth changed tack.')+'|'+stern.after;
  var heard={
    boundary:'sigurd>'+casePhrase('Otto per Arni, dodici per Thorstein. Il solco dice che la pietra si è mossa, non da dove.','Eight for Arni, twelve for Thorstein. The groove shows the stone moved, but not from where.'),
    water:'aila>'+casePhrase('Le due piste arrivano alla stessa acqua. Accesso comune, tre testimoni al confine e compensazione per le ferite. Mancano prove sulla pecora.','Both tracks lead to the same water. Shared access, three boundary witnesses and compensation for injuries. No proof about the sheep.'),
    song:'n>'+casePhrase('Alle due voci se ne aggiunse una terza. Yrsa prese il carbone.','A third voice joined the other two. Yrsa took the charcoal.'),
    father:'n>'+casePhrase('Sigurd riconobbe il padre alla porta sul retro. Sulla tavoletta segnò soltanto «guaritore».','Sigurd recognised the father at the back door. On the tablet he wrote only “healer”.'),
    roll:'aila>'+casePhrase('Hai visto giusto alla passerella. Due in più sulla seconda nave, per le vele.','You were right at the gangway. Two extra on the second ship, for the sails.'),
    arni:'arni>'+casePhrase('La costa ci ha nascosto tre scafi a prua. Anche Sigurd ne segnala solo cinque.','The coast hid three hulls from our bow. Sigurd too signals only five.')
  };
  var line=caseLine;
  caseLine=function(s){
    var text=line(s),k=extra();
    function first(spoken){return [spoken].concat(text.split('|').slice(1)).join('|');}
    switch(s.flag){
      case 'c04s0':
        if(k.arni&&k.thorstein)return first(heard.boundary);
        break;
      case 'c04s3':
        if(k.spring)return first(heard.water);
        break;
      case 'c05s3':
        if(k.refrain)return first(heard.song);
        break;
      case 'c13s2':
        if(k.father)return first(heard.father);
        break;
      case 'c18s0':
        k.aboard=26;
        if(k.twoLads)return first(heard.roll);
        break;
      case 'c19s2':
        if(k.bow===5&&k.stern===8)return heard.arni;
    }
    return text;
  };
})();
