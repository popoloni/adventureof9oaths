// II · 5. The saved room stays 'nave'. The helm lesson, the landing and
// the second departure are distinguished by existing, rewindable story flags.
;(function(){
  var L=caseL,P=casePhrase,c=storyData[5],steps=c.steps,silk=c.extras[0];
  var route=expeditions6.areas.find(function(a){return a.id==='canale';});
  function ashore(flags){return flags.c05s2&&!flags.c05s3;}
  function here(){return S.id==='c05';}
  function stop(){return here()&&ashore(S.flags);}

  // Painted features in stage coordinates. During the lesson there is one
  // tiller, not separate points for holding it and making the correction.
  var helm=[246,389,472,118],ship=[1182,300,480,576],plank=[1036,666,231,143];
  var chest=[1321,681,214,155],laterChest=[1137,747,217,155];
  var bows=[1007,608],rocks=[1147,352],weed=[852,457];
  var captain=[833,825],friend=[1047,797],steer=[564,855];
  var landing=[845,794],fisher=[518,794],mid=[681,847],board=[1008,874];
  var crew=[411,851],watch=[620,825],junction=[585,356,200,94];
  function location(){return f('c05s3')?laterChest:chest;}
  var mesh=navigationMesh,feet=settleFeet;
  navigationMesh=function(){
    var m=mesh();
    if(here())m.areas=stop()?[navRect(506,771,1065,940)]:
      f('c05s3')?[navRect(355,798,982,940),navRect(355,856,1158,940)]:
      [navRect(537,786,1185,940),navRect(304,865,1400,940)];
    return m;
  };
  settleFeet=function(spawn){
    feet(spawn);
    if(here()&&spawn){S.x=steer[0];S.y=steer[1];S.facing=-1;}
  };
  function taskAt(i,goal,en,hint,help){
    var a=steps[i];a.goal=P(goal,en);a.hint=P(hint,help);
    scenes.c05.tasks[i]=[a.flag,a.goal,a.hint];
  }
  taskAt(0,'Ascolta Svan al timone','Listen to Svan at the helm',
    'Svan è il marinaio col berretto rosso. Toccalo per iniziare la lezione.','Tap the sailor in the red cap beside Einar.');
  taskAt(1,'Allenta la presa sulla barra','Loosen your grip on the tiller',
    'Tocca la barra di legno a sinistra di Einar. Lascia che il timone segua l’onda.','Tap the wooden tiller to Einar’s left. Let the rudder move with the wave.');
  taskAt(2,'Correggi la rotta al timone','Correct your course at the helm',
    'Tocca di nuovo la barra. Quanto basta per accompagnare la nave?','Tap the tiller again. How much does it take to guide the ship?');
  taskAt(3,'Risali sulla nave di Svan','Board Svan’s ship',
    'Esplora il molo per trovare il canale. Per salpare tocca la nave con la vela a strisce bianche e rosse.',
    'Explore the jetty to find the channel. To set sail tap the ship with the red and white striped sail.');
  taskAt(4,'Parla con Sigurd sul ponte','Talk to Sigurd on deck',
    'Sigurd è il ragazzo in blu vicino al bordo della nave. Ha sentito parlare delle cupole.',
    'Sigurd is the young man in blue by the rail. He heard about the domes.');
  var oldGoal=objective;
  objective=function(){
    if(!here()||S.assist!=='adventure')return oldGoal();
    var i=steps.indexOf(currentStep());
    if(i===3&&exploreAdvantage6())return tr(steps[i].goal);
    return [
      L('Che cosa vuole insegnarmi Svan?','What is Svan trying to teach me?'),
      L('Stringo troppo la barra','I’m gripping the tiller too hard'),
      L('Quanto correggo al timone?','How far do I turn the tiller?'),
      L('Esplora o sali sulla nave a strisce','Explore or board the striped ship'),
      L('Sigurd guarda la nave da sud','Sigurd watches the other ship')
    ][i];
  };
  // The trip is continuous even when the optional walk is skipped. Never
  // credit Einar with a deduction the player chose to leave to the captain.
  var turn=steps[2].after.split('|'),trip=steps[3].after.split('|');
  turn[1]='n>'+P('Il secondo giorno sbarchiamo in un porto che conosco solo dalle rotte di Svan. Lui mi indica l’imboccatura.',
    'On the second day we land at a port I know only from Svan’s routes. He points out the entrance.');
  turn[3]='einar>'+P('Posso chiedere al vecchio, guardare le prue e le alghe al molo. Se risalgo subito a bordo, sceglierà Svan.',
    'I can study the bows, the weed and that old man on the quay. If I go straight back to the striped sail, Svan picks our course.');
  steps[2].after=turn.join('|');
  steps[3].after=['n>'+P('Risaliamo a bordo e molliamo gli ormeggi. Usciti dal canale dietro il banco scuro, Svan mi rimette al timone.',
    'We climb aboard and cast off. Once we clear the channel behind the dark shoal, Svan puts me back at the helm.'),
    'n>'+P('Giorni dopo, in mare aperto, una raffica da ovest fa vibrare l’albero. Corro al timone.',
      'Days later in open water, a gust from the west shakes the mast. I run to the helm.')].concat(trip.slice(1)).join('|');
  silk.after='n>'+P('Dalla sua cassa Svan tira fuori una striscia di seta sottile come acqua.',
    'Svan takes a strip of silk, thin as water, from his chest.')+'|sigurd>'+P('Da dove viene la seta?','Where did the silk come from?')+'|'+silk.after;

  // The landing doubles as the investigation hub. Clues seen from the
  // story open the very same map nodes and observations, including on resume.
  var quay='sosta744',bank='alche744',deck='timone744',other='incontro744';
  expeditions6.views[quay]=[506,1028,fisher[1],landing[0],landing[1]-199];
  expeditions6.views.prue744=[220,1008,818,bows[0],bows[1]];
  expeditions6.views[bank]=[646,1245,816,weed[0],weed[1]];
  var anchors=[bows,rocks,weed,[fisher[0],fisher[1]-198],[landing[0],landing[1]-199]];
  route.sites.forEach(function(a,i){
    a[1]=i===0?'prue744':i===1||i===2?bank:quay;
    a[2]='channel744:'+i;
    a[4]=anchors[i][0];a[5]=anchors[i][1];
  });
  route.sites[1][0]='Il passaggio~The passage';
  route.sites[4][3]='Svan aspetta la mia risposta. Ho confrontato le prue con la fascia di alghe?~Svan is waiting for my answer. Have I compared the bows with the band of weed?';
  route.sites[3][3]='Prima mi parla di suo genero. Poi mi indica il varco dietro al banco. Anche con la bassa marea, lì il fondale regge.~First he tells me about his son-in-law. Then he points to the gap behind the shoal. There is enough depth there even at low tide.';
  route.answers[0]='Dalla stessa imboccatura da cui siamo entrati.~Back through the harbour entrance we used.';
  route.result='Ho indicato a Svan il varco dietro il banco scuro. Ora salgo sulla nave a strisce.~I showed Svan the gap behind the dark shoal. Time to board the ship with the striped sail.';
  function oldMan(){
    peopleSprite(['actadulti',629,521,236,501],fisher[0],fisher[1],369,1,0,false,false,0,false,'stand');
  }
  function person(id,x,y,ht,dir){
    actBody(id,x,y,ht,dir,0,false,voice()===id,actorSeed(id),false);
  }
  route.paint=function(i){
    // Step closer to read the weed line on the same submerged reef.
    if(i===2)draw('img',bank,0,0,1500,1000,210,95,690,460);
    if(route.sites[i][1]===quay){
      oldMan();person('svan',landing[0],landing[1],actorHeight('svan',landing[1]),-1);
    }
  };
  // Preserve the painted observation in the thumbnail instead of showing
  // a rope, stick or map at an unrelated point in the picture.
  var stockIcon=icon;
  icon=function(k,x,y,w){
    if(typeof k!=='string'||k.indexOf('channel744:')!==0)return stockIcon(k,x,y,w);
    var i=Number(k.slice(11)),site=route.sites[i];
    if(i===4)return cameo('svan',x,y,w);
    draw('save');draw('clip',x-w/2,y-w/2,w,w,w/2);
    if(i===3){
      box(x-w/2,y-w/2,w,w,0,'#2a4453');
      draw('img','actadulti',x-w/2,y-w/2,w,w,702,518,164,164);
    }else{
      draw('img',site[1],x-w/2,y-w/2,w,w,i===2?528:Math.round(site[4]*.6)-74,i===2?232:Math.round(site[5]*.6)-74,148,148);
    }
    draw('restore');oval(x,y,w/2,w/2,null,gold,2);
  };
  function visit(i){
    if(!exploreOpen6())return;
    var d=S.explore6.paths.canale;
    d.map=false;d.at=i;
    if(!d.visited.includes(i))d.visited.push(i);
    var lane=expeditions6.views[route.sites[i][1]];
    d.x=i>=3?mid[0]:clamp(S.x,lane[0],lane[1]);
    exploreTap6('x6find',route.sites[i][4],route.sites[i][5]);
  }
  var paintTour=exploreDraw6,tapTour=exploreTap6;
  exploreDraw6=function(){
    if(!paintTour())return false;
    if(stop()){
      var d=S.explore6.paths.canale,u=U.explore6;
      if(d&&!d.map&&!u.question&&!u.say&&route.sites[d.at][1]===quay){
        // Leave the map, the button over Svan and Follow up fully tappable.
        zone('sail744',998,217,423,367);
        zone('sail744',925,596,225,112);
      }
    }
    return true;
  };
  exploreTap6=function(id,x,y){
    if(stop()&&id==='sail744'){
      U.selected='';tapTour('x6exit',x,y);go(resumeSpot(steps[3].id));return true;
    }
    if(!stop())return tapTour(id,x,y);
    var d=S.explore6.paths.canale;
    // The map normally brings Einar in from a screen edge. On this pier
    // the left edge belongs to the fisherman. Enter beside him instead.
    if(d.at>=3&&id==='x6ground'&&x<landing[0]+145)x=mid[0];
    var handled=tapTour(id,x,y);
    if(d.at>=3&&d.x<mid[0]-35){d.x=mid[0];save();}
    return handled;
  };

  function spot(id,label,r,fn,feet,a){
    h(id,label,r[0],r[1],r[2],r[3],fn);
    var q=building[building.length-1];q.stance72=feet;
    if(a)q.entry=a;
  }
  function point(a,r,feet){
    spot(a.id,a.label,r,interactable(a.label,a,a===silk||available(a)),feet,a);
  }
  function talk(id,xy,a,fn,feet){
    var live=a&&available(a);
    n(id,xy[0],xy[1],live?interactable(names[id],a,true):fn);
    var q=building[building.length-1];q.stance72=feet;
    if(live)q.dialogue=a;
  }
  var positions=objectPoint;
  objectPoint=function(a){
    var r=a===steps[1]||a===steps[2]?helm:a===steps[3]?ship:a===silk?location():null;
    return r?r.slice(0,2):positions(a);
  };
  var oldName=P('Il vecchio del molo','Old man on the quay');
  var bowName=P('Al molo','To the jetty'),ramp=P('Sali a bordo','Go aboard');
  var advice1=P('Lascia lavorare la barra. Senti come tira?','Let the tiller do its work. Feel that pull?');
  var advice2=P('Hai sentito i marinai? Guarda Sigurd. Non stacca gli occhi da quella nave.','Did you hear the sailors? Look at Sigurd. He can’t take his eyes off that ship.');
  var knots=P('Ketil vuole che rifaccia questo nodo. Tu pensa al timone.','Ketil wants me to tie this knot again. You mind the helm.');
  scenes.c05.setup=function(){
    if(stop()){
      talk('svan',landing,null,function(){visit(4);},mid);
      spot('fisher744',oldName,[fisher[0],fisher[1]-187,159,365],function(){visit(3);},mid);
      spot('bows744',bowName,junction,function(){visit(0);},mid);
      point(steps[3],ship,board);
      spot('plank744',ramp,plank,interactable(ramp,steps[3],true),board);
      return;
    }
    var sailing=f('c05s3');
    talk('svan',sailing?crew:captain,steps[0],function(){say('svan>'+(sailing?advice2:advice1));},sailing?[762,864]:steer);
    talk('sigurd',sailing?watch:friend,steps[4],function(){say('sigurd>'+knots);},sailing?[788,854]:[1197,879]);
    if(!f('c05s0')){
      spot(steps[1].id,steps[1].label,helm,function(){
        note(L('Prima ascolto Svan, il marinaio col berretto rosso.','First I’ll listen to Svan, the sailor in the red cap.'),2800);
      },steer);
    }else if(!f('c05s2'))point(steps[f('c05s1')?2:1],helm,f('c05s1')?mid:steer);
    point(silk,location(),sailing?[922,869]:[1198,874]);
  };

  // A checkpoint on the former dockside silk action must never send the
  // player to another ship. The original conversation still loads on the quay.
  var lookup=resumeSpot;
  resumeSpot=function(id){
    if(stop()&&id==='c05x0'){
      return {id:id,mx:ship[0],my:ship[1],action:function(){
        note(L('La cassa è a bordo. Per salire tocca la vela a strisce.','The chest is on board. Tap the striped sail to board.'),2800);
      }};
    }
    return lookup(id);
  };
  // The eagle and the two gold clasps identify the same open chest
  // on deck, beside the crew, and in the close-up of Svan's silk.
  function cargo(pos){
    var x=pos[0],y=pos[1],z=.251;
    oval(x,y+62,110,16,'#140c0a76');
    draw('save');draw('move',x-418*z,y-311*z);draw('scale',z,z);
    draw('cut',[6,54,23,29,530,7,549,33,580,164,751,236,742,463,823,502,889,555,865,583,814,596,
      699,564,615,566,516,593,461,582,385,588,283,571,128,598,69,506,64,237,33,263,18,151]);
    draw('img','seta_v745',0,0,900,600);draw('restore');
  }
  var drawPlace=drawRoom;
  drawRoom=function(id,ch,flags){
    if(id!=='nave'||(ch===undefined?!here():ch!==5))return drawPlace(id,ch,flags);
    var state=ch===undefined?S.flags:(flags||{});
    if(ashore(state)){
      scenePic(quay);oldMan();
      if(ch===undefined&&!U.talk&&!U.panel)badge(junction[0],junction[1],bowName,187);
    }else if(state.c05s3){
      scenePic(other);cargo(laterChest);
    }else{
      scenePic(deck);cargo(chest);
    }
  };
  // The old 'nave' cue projected foam over the pier. The stop has no sea
  // overlay. Offshore, movement is limited to the exposed strip of water.
  var weather=atmosphere;
  atmosphere=function(front){
    if(!here())return weather(front);
    if(front||S.still6||stop())return;
    var t=(U.perform||0)*.001,sunset=f('c05s3'),left=sunset?1087:608,top=sunset?390:290;
    draw('save');draw('clip',left,top,308,75,0);
    for(var i=0;i<5;i++){
      var p=(i*.39+t*.24)%1,x=left+12+p*284,y=top+8+(i*17)%51,w=12*Math.sin(Math.PI*p);
      line([x-w,y,x,y-1,x+w,y+1],sunset?'#f8bc6f70':'#eefaff49',1.8);
    }
    draw('restore');
  };
  atmosphere.cueFor=weather.cueFor;

  function frame(asset,offset,cast){
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);draw('move',0,-offset);
    scenePic(asset);if(cast)cast();
    draw('restore');box(0,750,1500,3,0,gold);return true;
  }
  function lesson(close){
    box(0,0,1500,1000,0,'#071926');
    if(close==='alone')draw('img','presa_v745',0,0,1500,750,0,52,900,450);
    else if(close==='wrist')draw('img','polso_v745',0,0,1500,750,0,52,900,450);
    else draw('img','mare742',0,0,1500,750,772,84,760,380);
    box(0,750,1500,3,0,gold);return true;
  }
  function atSea(){
    cargo(chest);
    person('svan',captain[0],captain[1],406,-1);
    person('einar',steer[0],steer[1],369,-1);
    person('sigurd',friend[0],friend[1],364,-1);
  }
  function arrival(){
    oldMan();
    person('einar',mid[0],mid[1],364,1);
    person('svan',landing[0],landing[1],397,-1);
  }
  function bolts(){
    var x=f('c05s3')?798:914;
    person('svan',x-382,848,404,1);person('yrsa',x-195,832,356,1);
    person('sigurd',x+202,821,373,-1);person('einar',x+376,842,362,-1);
    cargo([x,725]);
  }
  var story=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;if(!here()||!d)return story();
    var n=d.index;
    switch(d.step74){
      case 'c05s0':return frame(deck,119,atSea);
      case 'c05s1':
        // A tight view of Einar's own hand before Svan steadies his wrist.
        return lesson('alone');
      case 'c05s2':return n?frame(quay,118,arrival):frame(deck,119,atSea);
      case 'c05s3':
        if(n===d.lines.length-1)return frame(other,0);
        if(n===0&&d.lines.length===7)return frame('canale_v745',82);
        if(n===0)return frame(deck,119,atSea);
        if(n===1&&d.lines.length===7)return frame(deck,119,atSea);
        if(voice()==='ketil')return frame(deck,119,function(){
          person('einar',555,834,369,-1);person('svan',774,819,392,1);
          person('sigurd',993,787,364,1);person('ketil',1240,798,394,-1);
        });
        return lesson(n===d.lines.length-2?'alone':n===d.lines.length-3?'wrist':'both');
      case 'c05x0':
        if(stop())return frame(quay,118,arrival);
        return n===0?frame('seta_v745',168):frame(f('c05s3')?other:deck,112,bolts);
    }
    return story();
  };
})();
