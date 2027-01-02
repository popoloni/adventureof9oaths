// II, chapters 7–12. The visible changes use existing story flags and
// speech cursors. The archive and the warning have ordinary saved trials.
;(function(){
  var L=caseL;
  function t(a,b){return [a,b];}
  function person(id,x,y,h,dir,move){
    actBody(id,x,y,h,dir,0,false,false,actorSeed(id),!!move);
  }
  var areas=expeditions6.areas;
  var gorge=areas.find(function(a){return a.id==='gola';});
  var wall=areas.find(function(a){return a.id==='vallo';});
  var points={
    c07s0:[381,494,164,151,563,829],c07s1:[1098,546,260,184,853,820],
    c07s2:[1110,489,235,154,854,825],c07s3:[1139,512,328,236,863,820],
    c07x0:[1310,406,178,180],c10s4:[681,710,184,168,519,865],
    c08s1:[155,696,183,145],c09s0:[211,742,180,145],
    c09s3:[696,734,220,149],c09s5:[692,844,219,141],
    c11s0:[745,425,191,148],c11s1:[696,788,166,135],c11s3:[684,365,179,161],
    c12s1:[701,374,173,120],c12s3:[685,380,164,144]
  };
  var oldPoint=objectPoint,oldPlace=placeObject;
  objectPoint=function(a){return points[a.flag]?points[a.flag].slice(0,2):oldPoint(a);};
  placeObject=function(a,live){
    var u=points[a.flag];
    if(!u)return oldPlace(a,live);
    // Nothing to unscrew until the merchant has left. The bucket belongs
    // to the courtyard, never to the interior wall of the dining room.
    if(!live&&a.flag==='c07s1'){
      // Before the exchange, examine the merchant instead of a piece
      // Fionn hasn't received. No item or information is awarded here.
      h(a.id,L('Mercante','Merchant'),259,609,154,297,function(){
        note(L('Mi tende qualcosa sul palmo della mano.','He’s holding something out in the palm of his hand.'),2500);
      });
      return;
    }
    if(!live&&a.kind!=='*'&&(a.flag.slice(0,3)==='c07'||a.flag==='c10s4'||a.flag==='c11s3'||a.flag==='c12s3'))return;
    h(a.id,a.label,u[0],u[1],u[2],u[3],interactable(a.label,a,live||a.kind==='*'),live?a.need:'');
    var q=building[building.length-1];q.entry=a;
    if(u.length===6)q.stance72=u.slice(4);
  };
  var previousIcon=icon;
  icon=function(k,x,y,w){
    if(k==='itemc07s2'){
      draw('save');draw('move',x,y);draw('turn',-.17);
      draw('img','tools',-w*.68,-w*.16,w*1.36,w*.32,68,106,197,47);draw('restore');return;
    }
    previousIcon(k,x,y,w);
  };
  function inlay(px,py,w,h,key,sx,sy,sw,sh){
    draw('save');draw('clip',px,py,w,h,17);
    draw('img',key,px,py,w,h,sx,sy,sw,sh);draw('restore');
    box(px,py,w,h,17,null,'#d7ad73',2);
  }
  var merchant=['adulti',106,0,329,506];
  function stable(o){
    if(!o.c07s0){
      // The pawn is drawn by scenery() at the merchant's open hand.
      peopleSprite(merchant,283,808,414,-1,0,false,false,0,false,'stand');
    }else if(!o.c07s1){
      inlay(946,274,358,368,'piena74',767,2,483,496);
    }else if(!o.c07s2){
      inlay(933,284,365,301,'piena74',771,11,490,405);
      icon('panno',1111,526,141);
    }else if(!o.c07s3){
      inlay(955,366,363,266,'piena74',95,77,278,194);
    }
  }
  var strip=storyData[10].steps[3];
  strip.keep=[strip.need];
  // Use one view of the yard for both modes. The crop excludes the
  // original pail, then its painted outline slides under the actual drip.
  function yard(o,live){
    draw('img','cortile',0,0,1500,1000,348,299,768,512);
    box(0,0,1500,1000,0,'#0c213831');
    if(!o.c10s3)return;
    var k=o.c10s4?1:live&&U.reach&&U.reach.obj.id==='c10s4'&&!S.still6?
          cueEase(1-(U.reach.at-T)/U.reach.duration,.05,.97):0;
    var x=681+107*k,hit=k>.65,water=hit?655:766;
    var clock=live&&!S.still6?(U.perform||0)*.001:0;
    oval(x,769,66,12,'#100906ae');
    draw('save');draw('move',x-66,635);draw('scale',1.85,1.85);
    draw('cut',[2,10,5,3,13,1,16,10,55,10,59,1,66,1,69,7,68,19,64,68,59,72,12,72,7,68]);
    draw('img','cortile',0,0,72,73,1130,628,72,73);draw('restore');
    if(hit)oval(788,655,49,6,'#7699af');
    for(var i=0;i<6;i++){
      var u=(clock*1.34+i*.167)%1,dy=167+u*u*(water-167);
      line([789,dy-9,788,dy+3],'#deedffd9',3.3);
    }
    for(var j=0;j<2;j++){
      var r=(clock*2.7+j*.5)%1;
      oval(788,water,7+(hit?32:47)*r,1.7+6*r,null,'#deeefeac',2.2);
    }
    line([775,water-9,788,water,803,water-15],'#c4e6f4cf',2);
  }
  var room=drawRoom;
  drawRoom=function(id,ch,flags){
    var live=ch===undefined,c=live?page().ch:ch,o=live?S.flags:(flags||{});
    if(c===10&&id==='stanza'&&o.c10s3&&!(live&&U.talk&&U.talk.step74==='c10s3'&&U.talk.index<6))
      return yard(o,live);
    room(id,ch,flags);
    if(c===7&&id==='stalle')stable(o);
    if(c===8&&id==='bosco'&&!o.c08s1){
      icon('sasso',155,696,197);
      line([142,665,162,708],'#272221',7);line([128,696,178,675],'#272221',7);
      line([144,667,164,710],'#dbcda9',3);line([130,698,180,677],'#dbcda9',3);
    }
    if(c===9&&id==='rovine'){
      if(o.c09s1&&!o.c09s5)draw('img','luoghi742',0,0,1500,1000,768,0,768,510);
      if(!o.c09s0){
        icon('sasso',155,713,133);icon('sasso',255,705,115);
        icon('sasso',211,742,162);
      }
    }
    if(c===11&&id==='archivio'){
      if(!o.c11s0)icon('libro',745,425,126);
      if(o.c11s0&&!o.c11s1){
        line([628,774,652,769,677,787,724,780,775,802],'#9fbec5da',6);
        line([656,768,680,784,720,778],'#f0fcffdd',2);
      }
    }
    if(c===12&&id==='archivio'&&!o.c12s1){
      icon('carta',701,374,116);icon('penna',748,362,105);
    }
  };
  var paint=wall.paint,observe=wall.description7;
  wall.paint=function(i,c,d){
    if(i===4&&c===10)return yard(S.flags,true);
    if(c===9&&i===1){draw('img','luoghi742',0,0,1500,1000,768,0,768,510);return;}
    paint(i,c,d);
  };
  wall.description7=function(i,c,d){
    if(i===4&&c===10&&f('c10s3'))return f('c10s4')?
      'Le gocce cadono nel secchio. Lucius ha riconosciuto il gesto di Astrid.~Drops fall into the bucket. Lucius recognised Astrid’s gesture.':
      'Le gocce cadono a destra del secchio. Torno alla storia per spostarlo.~The drops fall to the right of the bucket. Back to the story to move it.';
    if(i===1&&c===9)return f('c09s5')?
      'Il selciato è a due dita sotto l’erba. La cenere era poco più in là, in un cerchio di sassi.~The paving is two fingers under the grass. The ash was a little further on, in a ring of stones.':
      'L’acqua fa una curva netta nell’erba. Posso seguire il bordo con la lama.~The water turns sharply in the grass. I can feel along the edge with my blade.';
    return observe(i,c,d);
  };
  var stablePaint=gorge.paint;
  gorge.paint=function(i,c,d){
    if(c===7&&i===0&&f('c07s2')&&!f('c07s3'))stable(S.flags);
    stablePaint(i,c,d);
  };
  gorge.description7=function(i,c){
    if(c===7&&i===0&&f('c07s2'))return 'Devo scegliere il messaggio nella borsa, poi toccare le braci in Storia.~I need to select the note in my bag, then tap the embers in Story.';
    if(c===8&&i===5&&f('c08s1'))return 'Sotto la radice c’è spazio per uno solo. Di fianco il vuoto.~Only one person fits under the root. A drop lies beside it.';
  };
  // Dialogue cutaways never change a task, inventory or exploration cursor.
  function tableau(paint){
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);paint();draw('restore');
    box(0,750,1500,3,0,gold);return true;
  }
  function stage(key){
    draw('move',0,-165);drawRoom(key);
  }
  function marks(){
    draw('img','luoghi742',0,0,1500,750,768,92,768,384);
    // Recut shallow grooves into the ochre course revealed under the moss.
    draw('save');draw('move',203,417);draw('turn',-.152);
    for(var i=0;i<9;i++){
      draw('save');draw('move',i*30,3*(i%3));draw('scale',i===2||i===6?-1:1,1);
      var cut=i===7?[-8,-10,5,13,9,-14]:[-8,11,-4,-12,8,2,-2,7];
      line(cut,'#ebc48a8f',4.7);draw('move',-1,-1.7);line(cut,'#442917cf',3.3);
      if(i===7)line([-7,8,9,-6],'#442917cf',3);
      draw('restore');
    }
    draw('restore');
  }
  var story=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;if(!d)return story();
    var key=d.step74,n=d.index;
    if(!key&&episode().intro.split('|')[0]===d.lines[0].join('>'))key=S.id;
    if(key==='c07x0'||key==='c07'&&n===0)return tableau(function(){
      draw('move',0,-154);scenePic('stalle');
      person('ketil',612,818,468,1,true);person('yrsa',901,831,426,-1);
    });
    if(key==='c07s0'&&n===0)return tableau(function(){
      draw('move',0,-154);scenePic('stalle');
      peopleSprite(merchant,598,820,462,-1,0,false,false,0,false,'stand');
      icon('itemc07s0',715,480,69);person('fionn',930,829,419,-1,true);
    });
    if(key==='c08s4'&&n===4)return tableau(function(){
      stage('luogo6a');person('sigurd',1128,844,437,-1);
      person('svan',725,825,458,-1,true);person('yrsa',573,849,420,-1,true);
    });
    if(key==='c08s4'&&n===5)return tableau(function(){
      stage('focolare');person('svan',273,817,441,1);
      person('sigurd',524,838,417,1);person('yrsa',901,850,395,-1);
      person('aila',1098,825,384,-1,true);
    });
    if(key==='c08s4'&&n===6)return tableau(function(){
      draw('img','luoghi742',0,0,1500,750,0,580,768,384);
    });
    if(key==='c09wall'&&n===1||key==='c09s1'&&n===4||key==='c09s3')return tableau(marks);
    if(key==='c09x0')return tableau(function(){
      stage('rovine');person('yrsa',573,829,439,1);
      person('fionn',932,840,439,-1,n===1);
    });
    if(key==='c09s5'&&n<2)return tableau(function(){
      draw('img','luoghi742',0,0,1500,750,1110,298,423,211);
    });
    if(key==='c09s5'&&n>=2)return tableau(function(){
      marks();box(0,0,1500,750,0,n>=4?'#020b19a4':'#14305088');
      person('sigurd',668,706,461,-1,true);person('einar',464,714,434,-1,n===2);
      person('aila',965,711,435,-1);person('svan',1266,694,428,-1);
      if(n<4)icon('fuoco',1153,465,103);
    });
    if(key==='c10s3'&&n<6)return tableau(function(){
      stage('stanza');person('lucius',439,838,504,1,true);person('aila',1170,825,431,-1);
      person('einar',873,844,454,-1,true);icon('carta',742,608,119);
    });
    if(key==='c11s0'&&n>=2&&n<=4)return tableau(function(){
      draw('img','archivio744',0,0,1500,750,0,82,900,450);
      box(0,0,1500,750,0,'#11090361');
      icon('fuoco',179,513,270);
      [538,1054].forEach(function(x,j){
        icon('carta',x,378,566);
        txt(j?L('Tre secoli dopo','Three centuries later'):L('Testo più antico','Earlier text'),x,244,31,'#41200e','book','center',351);
        txt(j?L('«Roma qui può anche','“Rome may be finished'):L('Distribuzioni','Distributions'),x,366,32,'#513321','italic','center',350);
        txt(j?L('essere finita. Noi no.»','here. We’re not.”'):L('Lucius · Tuscia','Lucius · Tuscia'),x,411,32,'#513321','italic','center',340);
      });
    });
    if(key==='c12s4'&&n>=5)return tableau(function(){
      stage('vallo');person('sigurd',572,821,430,1,n===6);person('einar',935,829,410,-1);
    });
    return story();
  };
  var notes=fieldNotes6;
  fieldNotes6=function(){
    var rows=notes();
    function add(flag,title,body){
      if(f(flag))rows.push({title:caseValue(title),body:caseValue(body)});
    }
    add('c09s5',t('Le due pietre','Two stones'),t('Focolare liscio. Nove segni sotto il muschio. Le ombre potrebbero venire da un racconto.','Smooth hearthstone. Nine marks beneath moss. The shadows might come from a story.'));
    add('c11s0',t('Lucius XVII','Lucius XVII'),t('Il numero viene dal registro. La frase su Roma compare nella copia tarda.','The number is from the register. The line about Rome appears in the later copy.'));
    add('c12s2',t('Il Settimo Giuramento','The Seventh Oath'),t('Mancava un secondo testimone. È incerto il legame fra il frammento e l’oggetto di Astrid.','A second witness was missing. The link between Astrid’s object and the fragment is uncertain.'));
    add('c12s4',t('La risposta di Oswin','Oswin’s reply'),t('Astrid era viva a sud quando le persero le tracce. Non sappiamo quando fu ferito Oswin.','Astrid was alive in the south when they lost her trail. We don’t know when Oswin was hurt.'));
    return rows;
  };
  trialDefine6('c11s3',{
    title:t('Quelli che muoiono prima','The ones that die first'),label:t('Yrsa · L’archivio','Yrsa · The archive'),
    pages:[{
      question:t('Il pavimento si allaga. Cosa passi a Sigurd e in quale ordine?','The floor is flooding. What do you pass to Sigurd, and in what order?'),
      focusCount:2,
      draw:function(p,b){
        ['libro','carta','cera'].forEach(function(prop,i){
          var x=291+459*i,done=i>0&&p.focus>=i-1;
          if(done){
            txt(L('Al riparo','Safe')+' · '+i,x,417,34,cream,'book');
          }else{
            icon(prop,x,411,262);
            if(i===2){
              line([x-21,329,x+7,347,x-9,365,x+12,393],'#2d170b',6);
              line([x-18,328,x+10,346,x-6,364,x+15,392],'#f0cf94',2);
            }
          }
          b(['book','parchment','wood'][i],[L('Registro rilegato','Bound register'),L('Pergamene raschiate','Scraped parchment'),L('Tavolette spaccate','Split tablets')][i],x,612,410,done);
        });
      },
      tap:function(p,id){
        if(id==='book')return t('La coperta di cuoio protegge il registro. C’è qualcosa che si rovina al primo spruzzo.','The leather cover protects the register. What will spoil at the first splash?');
        if(id==='wood'&&p.focus<0)return t('Il legno può aspettare un istante. Guarda quanto sono sottili le pergamene.','The wood can wait a moment. Look how thin the parchment is.');
        if(id==='parchment'&&p.focus<0)p.focus=0;
        if(id==='wood'&&p.focus===0)p.focus=1;
      },
      caption:function(p){return p.focus<0?t('La leggenda illustrata del primo Lucius è rilegata. Il fascicolo senza titolo è quasi trasparente.','The illustrated legend of the first Lucius is bound. The untitled file is almost transparent.'):
        p.focus===0?t('Sigurd regge le pergamene. Ora controlla dove può infiltrarsi l’acqua.','Sigurd holds the parchment. Where could water seep in next?'):
        t('La catena arriva alla stanza asciutta. Riprendo le pergamene per affidarle ad Aila.','The line reaches the dry room. I take back the parchment for Aila.');},
      ready:function(p){return p.focus===1;},confirm:t('Portale ad Aila','Take them to Aila'),
      hints:[t('Conta la fragilità.','Fragility matters.'),t('Il cuoio resiste più a lungo.','Leather lasts longer.'),t('Prima le pergamene, poi le tavolette.','First parchment, then tablets.')]
    }]
  });
  trialDefine6('c12s4',{
    title:t('La rete del molo','The harbour net'),label:t('Aila · Il codice di Runa','Aila · Runa’s code'),
    pages:[{
      question:t('Segui l’elenco di Lucius. Che cosa nascondono le parole di Runa?','Use Lucius’s code list. What do Runa’s words conceal?'),
      tokens:[
        ['corda',t('Tre piombi mancanti','Three missing weights'),t('Sul foglio di Lucius i piombi si contano come gli uomini visti sull’isola.','On Lucius’s list the weights are counted like the men seen on the island.'),1],
        ['legno',t('Il legno ha preso acqua','The timber has taken water'),t('Il legno sotto la cappella indica un nascondiglio che credevamo vuoto.','The timber beneath the chapel stands for a hiding place we thought was empty.'),2],
        ['lettera',t('Mandate chi conosce la pece','Send someone who knows the pitch'),t('Runa attende una risposta dal sud. Chi l’ha portata alla Casa?','Runa expects a reply from the south. Who took it to the House?'),0]],
      to:[t('Un corriere verso nord','A courier heading north'),t('Tre persone','Three people'),t('Deposito scoperto','Cache exposed')],
      confirm:t('Leggi l’avviso','Read the warning'),
      hints:[t('Tocca una frase per consultare l’elenco.','Tap a phrase to check the list.'),t('I piombi indicano persone.','Weights stand for people.'),t('Abbina piombi e persone, legno e deposito, richiesta e corriere.','Match weights with people, timber with cache, request with courier.')]
    }]
  });
})();
