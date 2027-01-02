// Volume VI. Footsteps belong to Einar’s survey, words to their speakers.
// Reaching a location alone never adds a measurement or supplies a witness.
;(function(){
  function route(id){return expeditions6.areas.find(function(a){return a.id===id;});}
  var island=route('egilsay'),room=route('custodia'),church=route('birsay'),yard=route('cantiere');
  // Three sets, three labels. The name and thumbnail change together.
  var hall=island.sites[4].slice(),render=island.room;
  function hallSet(ch){
    return ch===5?['Sala dell’imposta~Shutter room','imposta744',329,450]:
      ch===8?['Deposizioni~Hearing room','deposizioni744',822,456]:
      ['Sala delle razioni~Ration hall','quote744',1049,637];
  }
  Object.defineProperty(hall,0,{get:function(){return hallSet(S&&+S.id.slice(1))[0];}});
  island.sites[4]=hall;
  island.room=function(i,c,d){
    if(i!==4)return render(i,c,d);
    var frame=hallSet(c);
    hall[4]=frame[2];hall[5]=frame[3];
    expeditions6.views[frame[1]]=[174,1322,883,hall[4],hall[5]];
    return frame[1];
  };
  var extra=world8.extra;
  var measures={6:1,7:2,4:4}; // bit positions in the original survey
  island.on=function(c){return [1,2,3,5,7,8].includes(c);};
  island.returned=function(i,c){if(c===8&&measures[i])return island.description7(i,c);};
  island.fromChapter7=7;
  world8.define('egilsay',{
    anchors:{1:[0,0,0,0,6],2:4,3:[1,1,1,1,4,4],5:4,7:[7,7,7,7,0],8:4},
    start:function(c,step){
      if(step.flag==='c02s0'||step.flag==='c03s0')return 0;
      return null;
    },
    kinds:['room','room','detail','room','room','room','room','room','room'],
    source:{7:'report',8:'report'},
    exits:{'01':[1190,488],'03':[270,535],'10':[245,538],'14':[1070,447],'34':[1040,458],
      '36':[355,432],'41':[258,522],'43':[1094,408],'47':[1316,484],'58':[1098,431],
      '63':[259,453],'74':[297,411],'78':[1189,465],'87':[284,461]},
    // When the boy falls, there is no walk (or notebook puzzle) between
    // Lifolf dropping the basket and the last word of the prayer.
    edges:function(c,d,a){return c===3&&!f('c03s0')?'01':a.edges;},
    enabled:function(c){return !(c===3&&f('c03s0')&&!f('c03s2')||c===7&&f('c07s0')&&!f('c07s2'));},
    canInspect:function(i){return !(S.id==='c03'&&!f('c03s2'));},
    homeSpots:{4:function(){return S.id==='c05'?[381,375]:[950,550];},7:[750,493]},
    inspect:function(i){
      var c=page().ch,k=extra();
      if(c===8&&measures[i]){
        var text=island.description7(i,c);
        if(((k.survey||0)|measures[i])===7){
          var a=text.split('~');
          return a[0]+' I passi non datano una voce.~'+a[1]+' Paces cannot date a voice.';
        }
        return text;
      }
      if(i===1&&(f('c03s1')||c>3))return 'La cesta di Lifolf è scoperta. Il telo del pane è servito per Hrafn.~Lifolf’s basket is uncovered. The bread cloth went to Hrafn.';
      if(i===4&&c===5)return f('c05s2')?
        'Attraverso l’imposta Aila ha visto un’altra barca. Harek ha sentito l’ordine. La cera è ancora liscia.~Aila saw another boat through the shutter. Harek heard the order. The wax is still smooth.':
        'La pioggia batte contro l’imposta a sinistra. Dallo spiraglio si vede un tratto di costa.~Rain beats on the left shutter. A strip of coast is visible through the gap.';
      if(i===4&&c<3)return 'Dall’approdo si sale alla sala sia per il piazzale sia lungo il sentiero della fonte.~Two paths climb from the landing to the hall, across the square or past the spring.';
      if(i===7&&c===7)return f('c07s1')?
        'Dallo scaffale sento i passi oltre la soglia. Le parole si perdono mentre Lifolf riprende fiato.~By the shelf I hear steps beyond the threshold. Words fade as Lifolf catches his breath.':
        'Svan distingue passi e voci sul retro, ma nessuna frase intera.~Svan can hear footsteps and voices at the back, but no complete sentence.';
      if(i===8&&c===8)return 'Nella ricostruzione il retro collega cucina e casa. Le assi portano il suono. La voce potrebbe venire da entrambi i lati.~In the reconstruction the lane links kitchen and house. Sound carries through the boards. A voice could come from either side.';
      if(i===5&&c===8)return 'La soglia è lo zero dei percorsi di Einar. Riparto da qui per ogni misura.~Einar measured each route from this threshold. Each count starts at zero.';
      return null;
    },
    after:function(i){if(S.id==='c08'&&measures[i])extra().survey=(extra().survey||0)|measures[i];},
    join:function(){return 'Le parole arrivano interrotte. Per capire chi ha sentito «vivo» devo confrontare le deposizioni.~Words carry in fragments. I need the statements to establish who heard “alive”.';}
  });

  // One set, at two times. Avoid cutting back to a newly broken stool at dawn.
  var dusk=[[937,318],[702,526],[315,415],[1337,523],[1112,695],[504,342]];
  var dawn=[[937,318],[702,526],[334,426],[1337,523],[1112,695],[504,342]];
  room.room=function(i,c){
    var key=c===4?'stanza744':'alba744',p=(c===4?dusk:dawn)[i];
    room.sites[i][4]=p[0];room.sites[i][5]=p[1];
    expeditions6.views[key]=[168,1252,879,p[0],p[1]];
    return key;
  };
  room.paint=function(i,c){
    if(c!==4)return;
    if(!f('c04s0'))icon('itemc04s0',1337,523,134);
    if(!f('c04s1'))icon('itemc04s1',1112,695,108);
  };
  function overheard(i){if((i===2||i===5)&&S.id==='c04')extra().outside=1;}
  world8.define('custodia',{
    anchors:{4:[3,4,4,4,1],6:function(c,s){return s.flag==='c06s2'&&!extra().outside?2:1;}},
    kinds:['detail','room','detail','detail','detail','detail'],
    edges:'01 12 13 14 15 03 25 34 45',
    exits:{'10':[937,318],'12':[271,418],'13':[1330,517],'14':[1103,699],'15':[491,334],
      '34':[1126,708],'43':[1331,505],'45':[495,334],'25':[487,326],'52':[289,421]},
    enabled:function(c){return c===4||!f('c06s2');},
    onArrive:function(i){if((i===2||i===5)&&S.id==='c04')world8.observe(i);},
    after:overheard,
    inspect:function(i){
      var morning=S.id==='c06';
      if(i===3&&(morning||f('c04s0')))return morning?'Alla luce dell’alba il tavolo è sgombro.~The table is clear in the dawn light.':
        'Il coltello ha lasciato un’impronta sulla polvere del tavolo.~The knife left its shape in the dust on the table.';
      if(i===4){
        if(morning||f('c04s3'))return 'La traversa regge. Il piolo è ben saldo nel giunto.~The crossbar holds. The peg is tight in the joint.';
        if(f('c04s1'))return 'Il giunto è vuoto. Il piolo deve entrare a filo.~The joint is empty. The peg has to sit flush.';
      }
      if(i===2||i===5)return i===2?
        'Le assi cedono sotto il peso di chi aspetta fuori. Possiamo sentirci a porta chiusa.~The boards give under those waiting outside. We can hear each other through the closed door.':
        'Le voci degli uomini passano tra le assi. Anche dalla stanza posso gridare senza aprire.~The men’s voices carry through the boards. I can call out from the room without opening the door.';
      if(i===1&&extra().outside)return 'Qui sento gli uomini come li sentivo alla parete. Un grido basta.~I hear the men here just as I did by the wall. A shout is enough.';
      return null;
    }
  });

  church.edges+=' 04 02';
  church.fromChapter7=9;
  world8.define('birsay',{
    anchors:{9:[1,1,1,1,3,1],10:[4,4,4,4,5],11:4},
    start:function(c,step){return step.flag==='c11s0'?1:null;},
    kinds:['room','room','detail','room','room','room'],
    exits:{'01':[606,458],'02':[1083,362],'03':[1284,495],'04':[311,530],'10':[1297,526],
      '12':[1351,362],'20':[1298,509],'21':[370,484],'30':[280,490],'40':[306,450],'45':[1168,512]},
    enabled:function(c){return !(c===9&&f('c09s1')&&!f('c09s3')||c===10&&f('c10s1')&&!f('c10s3')||c===11&&f('c11s4'));},
    blocked:function(from,to){
      if(S.id==='c09'){
        if(!f('c09s3')&&![1,2].includes(to))return 'La funzione continua. Aspetto che finisca prima di uscire.~The service is still going on. I will wait until it ends before leaving.';
        if(f('c09s3')&&!f('c09s4')&&to===3&&from!==0)return 'La finestra è alta. Dal recinto posso raggiungere il lato esterno.~The window is too high. I can reach the outside from the yard.';
      }
      if(S.id==='c11'&&to===4&&from!==0)return 'Le offerte arrivano fino alla tomba. Dal recinto resta un varco.~Offerings fill the path to the grave. There is still a way through the churchyard.';
    },
    inspect:function(i){
      if(S.id==='c09'){
        if(i===1&&f('c09s4'))return 'La navata tace. Restano l’arpa e i due segni sulla tavola. Posso cambiare la strofa.~The nave has fallen silent. The harp and the two marks on the plank remain. I can change the verse.';
        if(i===2&&f('c09s3'))return 'Un respiro dall’altro lato del davanzale. Posso aggirare il muro passando dal recinto.~Someone is breathing on the other side of the sill. I can go round the wall through the churchyard.';
        if(i===2)return 'I vetri vibrano al respiro di chi è qui accanto.~The glass trembles at the breath of the people beside me.';
        if(i===3)return f('c09s4')?'Lifolf ha ripetuto le ultime due parole. Le posso restituire al canto.~Lifolf repeated the last two words. I can put them back into the song.':
          'Il cuoco aspetta con le spalle al muro. Da qui ha sentito tutto.~The cook waits with his back against the wall. He heard everything from here.';
      }
      if(S.id==='c10'&&i===4)return f('c10s2')?'Conto ancora un respiro. La porta è a sud, il mare a ovest. Sono tornato.~One more breath. The door faces south, the sea lies west. I am back.':
        'Einar tiene la porta a sud e il mare a ovest. La pietra è davanti a lui.~Einar keeps the door south and the sea west. The stone lies before him.';
      if(S.id==='c11'&&(i===1||i===5))return 'Le offerte si accalcano sul sentiero. Per passare senza calpestarle devo tornare al recinto.~Offerings crowd the path. I must go round by the yard to avoid treading on them.';
      return null;
    },
    join:function(){return 'La tavola e il davanzale sono vicini. Da fuori si sente persino il fiato di chi canta.~The plank is close to the sill. Outside one can hear even the singer’s breath.';}
  });

  function costs(){
    return 'Il deposito conta pietra e calce. Alle chiatte si paga il viaggio. Le razioni stanno nel registro del pane. Una voce per ogni spesa.~The store lists stone and lime. The barges charge for transport. Rations are in the bread ledger. Count each cost once.';
  }
  world8.define('cantiere',{
    anchors:{12:[3,3,0,0,0],13:1,15:0,16:2,17:5,18:5},
    start:function(c,step){return step.flag==='c18s0'?4:null;},
    kinds:['room','room','room','room','detail','room'],
    exits:{'01':[1267,496],'03':[197,493],'12':[1125,476],'14':[734,437],
      '21':[327,510],'25':[1242,435],'34':[493,404],'41':[271,461],'45':[1215,542],
      '52':[222,530],'54':[1220,469]},
    enabled:function(c){return !(c===13&&f('c13s1')||c===17&&f('c17s1')&&!f('c17s4')||c===18&&f('c18s1'));},
    inspect:function(i){
      var c=page().ch,k=extra();
      if(c===13&&(i===1&&k.barges||i===3&&k.stone))return costs();
      if(c===15&&i===0)return f('c15s3')?
        'Vestar può andare a Wyre senza vessillo. Nessun permesso di radunare armati.~Vestar may go to Wyre without a banner. No authority to gather armed men.':
        'Autorizzare un tragitto e autorizzare una scorta armata sono due decisioni diverse.~Approving a journey and authorising an armed escort are two different decisions.';
      if(c===16&&i===2)return 'Lungo il fasciame di Leif si sente il bordo di un’asse che non combacia.~Along the hull of Leif’s boat one plank edge sits proud.';
      if(c===17&&i===4)return 'La cima ha preso acqua. Tra le fibre gonfie il nodo si stringe. Anche un cuneo di legno può gonfiarsi nella fessura.~The rope is wet. Its swollen fibres tighten the knot. A wooden wedge could swell inside a crack too.';
      if(c===18&&i===4)return 'La processione occupa la via dei carri. Dalla rimessa si passa dietro i pellegrini.~The procession fills the cart track. Through the shed I can pass behind the pilgrims.';
      if(c===18&&i===2)return 'Dal portone vedo il piazzale. La pietra è oltre il corteo.~I can see the forecourt through the gate. The stone is beyond the procession.';
      return null;
    },
    after:function(i){
      if(S.id==='c13'&&(i===1||i===3))extra()[i===1?'stone':'barges']=1;
      if(S.id==='c17'&&i===4)extra().wetRope=1;
    },
    join:costs
  });

  // Keep the 7.x puzzle cursor for a player who saved inside the search.
  // On new runs reaching Lifolf in person replaces that second trip.
  var open=trialStart6;
  trialStart6=function(s,item){
    var active=S.trials6&&S.trials6[s.flag];
    if(s.flag==='c09s4'&&!active)return false;
    var opened=open(s,item);
    if(opened&&s.flag==='c08s3'){
      var p=S.trials6.c08s3,seen=extra().survey||0;
      if(!p.index&&seen){
        p.seen|=seen;
        if(p.focus===-1)p.focus=seen&1?0:seen&2?1:2;
        save();
      }
    }
    return opened;
  };
  var survey=trialsByStep6.c08s3.pages[0],tap=survey.tap;
  survey.tap=function(p,id){
    var result=tap(p,id);
    if(/^walk[0-2]$/.test(id))world8.observe([6,7,4][p.focus]);
    return result;
  };

  // The boy offers the bucket, then the player points to the wedges already
  // in situ. The second gesture survives reload, without a new inventory ID.
  var actStep=performStep,goal=objective;
  performStep=function(s,item,fromTrial){
    if(s.flag==='c17s4'&&!restoringChoice&&!extra().bucket){
      extra().bucket=1;
      note(extra().wetRope?
        caseL('Come la cima dell’argano. Indica al ragazzo i cunei nella fenditura.','Like the winch rope. Point out the wedges in the crack to the boy.'):
        caseL('Il ragazzo solleva il secchio. Indica dove versare l’acqua.','The boy lifts the bucket. Show him where to pour.'),3700);
      save();return;
    }
    return actStep(s,item,fromTrial);
  };
  objective=function(){
    if(S.id==='c17'&&f('c17s3')&&!f('c17s4')&&extra().bucket)
      return caseL('Indica i cunei nella fenditura','Point to the wedges in the crack');
    return goal();
  };
})();
