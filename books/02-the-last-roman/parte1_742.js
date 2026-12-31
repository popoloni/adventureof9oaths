// II · Chapters 1–6. Everything in these tableaux derives from an existing
// speech cursor or action. Looking at a letter never changes its owner.
;(function(){
  var L=caseL,harbour=expeditions6.areas.find(function(a){return a.id==='casa';});
  var coast={
    id:'canale',name:'Il secondo canale~The second channel',
    on:function(c){return c===5&&f('c05s2')&&!f('c05s3');},
    start:0,edges:'01 12 03 14 34',
    wants:{einar:'Vento da ovest, marea più bassa. Devo trovare un’uscita.~West wind, lower tide. I need a way out.'},
    sites:[
      ['Le prue~The bows','ovest','corda','Le barche piccole puntano verso il banco scuro, lontano dall’imboccatura.~The small boats point towards the dark shoal, away from the mouth.',410,448],
      ['Molo~Quay','porto','legno','Se la marea scende, affiorano le rocce davanti all’ingresso consueto.~At low tide rocks break the surface at the main entrance.',525,629],
      ['Le alghe~Seaweed','passerella','sasso','Dalla parte del banco la fascia di alghe è più bassa sulle pietre.~On the shoal side the strip of weed lies lower on the stones.',1312,457],
      ['Il vecchio~The old man','porto','corda','Parla di suo genero, poi indica il largo. Dietro il banco il fondale regge anche con la bassa marea.~He talks about his son-in-law, then points out to sea. Beyond the shoal it stays deep even at low tide.',258,526],
      ['Da Svan~To Svan','nave','mappa','Da qui si distinguono il banco scuro e la bocca del porto.~From here I can make out the shoal and the harbour mouth.',1021,338]
    ],
    proof:[0,2],here:4,quest:'Confronta prue e alghe e torna da Svan.~Compare bows and seaweed, then return to Svan.',
    ask:'Vento da ovest e marea più bassa. Dove passo?~West wind and a lower tide. Which way out?',
    answers:['Dall’imboccatura di ieri.~Through yesterday’s entrance.','Dietro il banco scuro.~Behind the dark shoal.'],right:false,
    retry:'Con l’acqua più bassa la prima bocca scopre le rocce. Dove puntano le prue?~At lower tide the first opening exposes the rocks. Which way do the bows point?',
    result:'Le prue indicano un canale dietro il banco. Le alghe confermano la profondità.~The bows point to a channel behind the shoal. The weed confirms the depth.',
    actions:['c05s3']
  };
  expeditions6.areas.push(coast);

  // The helmswoman is present both in the close-up and on the playable
  // deck. She is not a fifth source of mandatory tasks or a new save flag.
  var raceSetup=scenes.c01.setup,raceSlots=castPoints;
  var atHelm=casePhrase('Tengo i tre gradi a sud. A te il momento della virata, Einar.','I’m holding three degrees south. You call the turn, Einar.');
  castPoints=function(count){
    if(S.id==='c01'&&count===3&&!f('c01s3'))return [[248,838],[1004,793],[1267,849]];
    return raceSlots(count);
  };
  scenes.c01.setup=function(){
    raceSetup();
    if(!f('c01s3'))n('aila',782,766,function(){say('aila>'+atHelm);});
  };
  // The three pebbles remain on the same table in both modes. Svan
  // arrives after the joke about the roof, not while the map is laid out.
  var shedSetup=scenes.c03.setup;
  scenes.c03.setup=function(){
    shedSetup();
    if(!f('c03s2'))building=building.filter(function(q){return q.actor!=='svan';});
  };
  var describe=harbour.description7;
  harbour.description7=function(i,c,d){
    if(i===3&&c===1)return 'Otryg me lo fa misurare di nuovo. Quando hanno gridato «Corriere!» Fionn si è fermato. Io ho segnato la trave due dita troppo a sinistra.~Otryg makes me measure again. When they shouted “Courier!” Fionn froze. I marked the beam two fingers too far left.';
    if(i===0&&c===4)return 'Le casse aspettano sul molo. La nave di Svan ha posto per noi?~The chests are waiting on the quay. Has Svan room for us?';
    return describe(i,c,d);
  };
  function fold(x,y,count,w){
    for(var i=0;i<count;i++){
      var r=w/2;
      draw('img','oggetti',x-r+(i%2?4:-3),y-r-i*w*.23,w,w,372,16,347,347);
    }
  }
  function chest(flags){
    scenePic('focolare');
    // The sea chest and folded wool sit on the table below the window.
    draw('img','nave',1042,414,196,116,1260,529,276,164);
    if(flags.c04s0)fold(1318,485,flags.c04s2?2:4,94);
  }
  var pt=objectPoint;
  objectPoint=function(a){
    if(a.flag==='c04s0')return [1132,470];
    if(a.flag==='c04s2')return [1318,445];
    if(a.flag==='c04s3')return [171,502];
    if(a.flag==='c04x0')return [463,580];
    return pt(a);
  };
  var paintRoom=drawRoom;
  drawRoom=function(id,ch,flags){
    var c=ch===undefined?page().ch:ch,o=ch===undefined?S.flags:(flags||{});
    if(c===1&&id==='nave'&&o.c01s3)return scenePic('pontile72');
    if(c===4&&id==='stanza')return chest(o);
    if(c===5&&id==='nave'&&o.c05s2&&!o.c05s3)return scenePic('porto');
    paintRoom(id,ch,flags);
  };

  // All original chapter flags and transition targets survive. In
  // particular "skip", a manual save, or a debug entry can never create
  // another copy or hand over the unopened letter a second time.
  function base(){
    box(0,0,1500,1000,0,'#071926');
    box(0,750,1500,3,0,gold);
  }
  function plate(asset,x,y,w){
    base();draw('img',asset,0,0,1500,750,x,y,w,w/2);return true;
  }
  function person(id,x,y,h,dir){
    if(id==='haldor'||id==='leif'){
      var part=id==='haldor'?['adulti',621,0,276,509]:['adulti',106,0,329,508];
      peopleSprite(part,x,y,h,id==='leif'?-dir:dir,0,false,false,0,false,'stand');
    }else actBody(id,x,y,h,dir,0,false,voice()===id,actorSeed(id),false);
  }
  function company(room,group,object){
    base();
    draw('save');draw('clip',0,0,1500,750,0);draw('move',0,-182);
    scenePic(room);
    group.forEach(function(a){person.apply(null,a);});
    if(object)icon.apply(null,object);
    draw('restore');return true;
  }
  function desk(n){
    plate('luoghi742',0,120,768);
    draw('img','fidchell74',782,544,96,60,1045,111,477,298);
    draw('img','fidchell74',568,n<1?541:498,91,77,550,80,427,361);
    if(n>=2)icon('legno',716,n<5?574:547,87);
    return true;
  }
  function letters(count){
    plate('stanza',1050,387,480);
    for(var i=0;i<count;i++)icon('carta',541+i*236,451,204);
    icon('penna',1223,403,188);
    return true;
  }
  function cove(){
    return company('pontile72',[['sigurd',916,823,399,-1],['einar',503,857,400,1]]);
  }
  function quay(n){
    if(n===4)return company('porto',[['runa',487,793,378,1],['leif',965,823,410,-1]]);
    if(n===5)return company('porto',[['aila',614,799,361,1],['einar',945,831,384,-1]],['carta',760,646,110]);
    if(n===6||n===7)return company('porto',[['svan',367,773,374,1],['ketil',722,799,400,-1],['yrsa',1073,839,389,-1]],n===7?['moneta',541,586,53]:null);
    if(n===8)return company('porto',[['runa',544,792,393,1],['einar',919,821,377,-1]],['lettera',727,632,125]);
    if(n===9)return company('nave',[['yrsa',246,782,340,1],['aila',501,787,347,1],['fionn',787,805,363,-1],['sigurd',1054,819,392,-1],['einar',1315,861,401,-1]]);
    return company('nave',[['ketil',507,807,421,1],['sigurd',915,840,410,-1]],['corda',712,659,105]);
  }
  var prior=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;
    if(!d||page().ch<1||page().ch>6)return prior();
    var n=d.index,key=d.step74||d.storyKey6;
    if(!key&&d.lines[0].join('>')===episode().intro.split('|')[0])key=S.id;
    switch(key){
      case 'c01':case 'c01s0':case 'c01s1':case 'c01s2':case 'c01x0':
        return plate('mare742',768,548,768);
      case 'c01s3':
        if(n===8)return cove();
        if(n===1)return company('porto',[['sigurd',504,781,364,1],['runa',1076,810,403,-1]],['corda',677,764,182]);
        if(n>1)return company('sala',[['runa',228,805,401,1],['einar',556,843,412,1],['sigurd',845,854,438,1],['haldor',1230,863,472,-1]]);
        break;
      case 'c01s4':if(n!==2)return cove();break;
      case 'c02':
        if(n===2)return company('cortile',[['runa',508,821,403,1],['haldor',975,835,441,-1]],['lettera',744,624,126]);
        if(n===3)return company('stanza',[['einar',692,827,394,1],['aila',1021,815,390,-1]],['cera',1236,525,144]);
        if(n===4)return false;
        break;
      case 'c02s4':if(n>=4)return letters(n===4?1:3);break;
      case 'c02s5':
        return company('sala',[['runa',286,792,388,1],['einar',649,832,397,1],['haldor',1080,854,467,-1]],['carta',870,619,127]);
      case 'c03':
        if(n===3)return plate('luoghi742',0,120,768);
        return company('sala',[['runa',228,805,401,1],['einar',556,843,412,1],['sigurd',845,854,438,1],['haldor',1230,863,472,-1]]);
      case 'c03s3':return desk(n);
      case 'c03s4':
        return company('porto',[['svan',357,801,426,1],['einar',802,824,391,-1],['sigurd',1144,853,416,-1]]);
      case 'c04s0':if(n>0&&n<3)return plate('mare742',0,516,768);break;
      case 'c04x0':return plate('mare742',0,516,768);
      case 'c04s3':
        if(n<4){
          var group=[['einar',344,798,374,1],['sigurd',703,830,411,1]];
          if(n<3)group.push(['haldor',1126,840,451,-1]);
          return company('sala',group);
        }
        return quay(n);
      case 'c05x0':
        return company('nave',[['svan',425,794,389,1],['yrsa',809,834,387,-1],['einar',1130,855,394,-1]],['panno',632,630,116]);
      case 'c05s2':if(!n)return company('nave',[['svan',532,813,421,1],['einar',961,857,390,-1]]);break;
      case 'c05s3':
        if(n===0)return plate('ovest',0,50,1536);
        if(n<4)return plate('mare742',768,60,768);
        if(n===4)return plate('mare742',1038,38,478);
        return plate('ovest',0,40,1536);
      case 'c06s2':
        if(n>=4)return company('focolare',[['aila',641,861,420,-1],['einar',969,832,401,-1]]);
        break;
      case 'c06s4':
        if(n===0||n===5)return plate('famiglia74',4,465,619);
        if(n===4)return plate('famiglia74',304,436,310);
        break;
      case 'c06s5':
        if(n===2||n===3)return plate('famiglia74',4,495,619);
        if(n===4||n===5){
          base();draw('img','focolare',0,0,1500,750,442,383,1014,507);
          icon(n===4?'libro':'lettera',765,355,481);return true;
        }
        if(n===6)return plate('famiglia74',304,436,310);
        if(n===8||n===9)return company('focolare',[['aila',595,817,398,1],['einar',920,836,415,-1]]);
        if(n===10)return plate('world0',772,56,760);
        break;
    }
    return prior();
  };
  var previousNotes=fieldNotes6;
  fieldNotes6=function(){
    var rows=previousNotes();
    if(S.id==='c02'&&f('c02s4'))rows.unshift({
      title:L('Tre copie','Three copies'),
      body:L('L’originale è avvolto nel panno. Aila ha copiato la striscia tre volte. Una copia è per Haldor.','The original is wrapped in cloth. Aila copied the strip three times. One copy is for Haldor.')
    });
    if(S.id==='c03'&&f('c03s3'))rows.unshift({
      title:L('La scheggia','The wood chip'),
      body:L('Una marea persa costa un giorno. Se un cavallo si azzoppa ne perdiamo due.','Missing a tide costs us a day. If a horse goes lame we lose two.')
    });
    if(S.id==='c06'&&f('c06s4'))rows.unshift({
      title:L('Di chi è la lettera?','Whose letter is it?'),
      body:L('Astrid chiede di dire «ovest». Muirenn sa del sud. La lettera cita il Vallo, ma non dà la posizione dell’ultima stazione.','Astrid asks her to say “west”. Muirenn knows she went south. The letter mentions the Wall but does not locate the last station.')
    });
    return rows;
  };
})();
