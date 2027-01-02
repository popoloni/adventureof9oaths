// II · Caithness (ch. 6). Same quest and save keys. The silver follows
// Aila, the debt belongs to the steward and the splint belongs to Muirenn.
;(function(){
  var L=caseL,t=casePhrase,c=storyData[6],s=c.steps,chapter=scenes.c06;
  var coin=s[1].take,door=c.extras[0],opening=c.intro;
  function paid(){return f('c06s2');}
  function line(a,n,who,it,en){
    var lines=a.after.split('|');
    lines[n]=who+'>'+t(it,en);
    a.after=lines.join('|');
  }
  var introduction=opening.split('|');
  introduction[0]='aila>'+t('Caithness. A tre miglia da casa di mia madre, Muirenn, riconosco un amministratore di Domnall davanti alla fattoria.','Caithness. Three miles from my mother Muirenn’s house, I recognise one of Domnall’s stewards outside a farm.');
  introduction[1]='n>'+t('La madre chiede il carro per il figlio, caduto due giorni fa. Il braccio è gonfio fino al gomito. L’uomo esige due giornate di lavoro arretrate.','The mother asks for the cart for her son. He fell two days ago and his arm is swollen to the elbow. The man demands two days of labour in arrears.');
  chapter.intro=c.intro=introduction.join('|');
  line(s[0],1,'aila','La famiglia vi deve due giornate. Quanto lavoro perderete se il ragazzo perde la mano? Ho ancora un po’ d’argento alla cintura.','They owe you two days. How much work will you lose if the boy loses his hand? I still have some silver at my belt.');
  line(s[1],0,'aila','Ecco il prezzo di due giornate. Offrirò l’argento all’amministratore.','Enough for two days. I’ll offer the silver to the steward.');
  line(s[2],3,'n','Verso casa di Muirenn la ruota tira a sinistra. A ogni buca trattengo la stecca di fortuna accanto al bambino.','On the way to Muirenn’s house, the wheel pulls to the left. I steady the boy’s makeshift splint at every rut.');
  line(s[2],6,'n','Entriamo. Mia madre ha già sistemato il bambino. «Aila, vai a prendermi la stecca sul tavolo nella stanza accanto.»','We go in. My mother has settled the boy on a bed. “Aila, fetch me the splint from the table in the next room.”');
  line(s[3],0,'aila','Riporto la stecca e la tengo ferma mentre mia madre fascia il braccio del bambino. Soltanto adesso Muirenn mi abbraccia.','I bring back the splint and hold it steady as my mother bandages the boy’s arm. Only then does Muirenn hug me.');
  line(s[3],1,'n','Muirenn apre la cassa. Einar chiede di vedere la lettera di Astrid. Mia madre me la porge. La stendo sul tavolo della stanza accanto.','Muirenn opens the chest. Einar asks to see Astrid’s letter. My mother hands it to me. I spread it on the table in the next room.');
  line(door,0,'aila','Due tacche sullo stipite, due giornate arretrate. Alla fattoria mancano braccia.','Two notches in the doorpost, two days in arrears. The farm is short of hands.');
  line(door,1,'einar','Forse gli uomini sono nei campi.','Maybe the men are in the fields.');
  door.label=t('Fattoria e muretto','Farm and wall');
  s[2].label=t('Amministratore di Domnall','Domnall’s steward');
  s[3].label=t('Stecca di legno','Wooden splint');
  function goal(i,what,where){
    var a=s[i];a.goal=what;a.hint=where;chapter.tasks[i]=[a.flag,what,where];
  }
  goal(0,t('Chiedi a Sigurd di intervenire','Ask Sigurd to speak up'),
    t('L’amministratore guarda Sigurd. Tocca il ragazzo biondo in blu.','The steward is looking at Sigurd. Tap the blond boy in blue.'));
  goal(1,t('Prendi l’argento alla cintura','Take the silver at your belt'),
    t('Tocca la borsetta alla cintura di Aila. L’argento andrà nell’inventario.','Tap the purse at Aila’s belt to put the silver in the bag.'));
  goal(2,t('Paga l’amministratore','Pay the steward'),
    t('Scegli l’argento nella borsa e tocca l’amministratore che trattiene il carro.','Select the silver in the bag and tap the steward holding up the cart.'));
  goal(3,t('Aiuta Muirenn con la stecca','Help Muirenn with the splint'),
    t('Tocca la stecca di legno sul tavolo, accanto al bambino.','Tap the wooden splint on the table, beside the boy.'));
  goal(4,t('Leggi la lettera di Astrid','Read Astrid’s letter'),
    t('Il foglio che ti ha dato Muirenn è sul tavolo. Toccalo per leggerlo con Einar.','The sheet Muirenn gave you lies on the table. Tap it to read it with Einar.'));
  goal(5,t('Rispondi a Einar','Answer Einar'),
    t('Einar vuole sapere se già conoscevi la lettera. Parlagli.','Einar wants to know if you had seen the letter before. Talk to him.'));
  var obj=objective,hintText=advice,prompt=actionPrompt,wrong=responseFor;
  objective=function(){
    if(S.id!=='c06'||S.assist==='classic')return obj();
    if(S.assist==='story')return tr(task()[1]);
    return [L('Perché guarda Sigurd?','Why look at Sigurd?'),
      L('Che cosa porto alla cintura?','What’s at my belt?'),
      L('Due giornate per liberare il carro','Two days to release the cart'),
      L('Mia madre ha bisogno di aiuto','My mother needs help'),
      L('Che cosa ha scritto Astrid?','What did Astrid write?'),
      L('Che cosa devo a Einar?','What do I owe Einar?')][s.indexOf(currentStep())];
  };
  advice=function(k){
    if(S.id==='c06'&&k===1&&!onGround(coin)){
      var first=[L('Segui lo sguardo dell’uomo.','Follow the man’s gaze.'),
        L('Il denaro è già addosso ad Aila.','Aila already carries the silver.'),
        L('Chi ha il potere di sbloccare il carro?','Who can release the cart?'),
        L('Guarda accanto alle bende.','Look by the bandages.'),
        L('Cerca il foglio sul tavolo.','Look for the sheet on the table.'),
        L('Non conta soltanto la destinazione di Astrid.','There is more to this than Astrid’s destination.')];
      return first[s.indexOf(currentStep())];
    }
    return hintText(k);
  };
  var offer=t('L’uomo aspetta il pagamento. Devo scegliere l’argento nella borsa e offrirglielo.','He is waiting for payment. I should open my bag and offer him the silver.');
  var refusal=t('È l’amministratore a trattenere il carro. Devo pagare lui.','The steward is holding up the cart. I must pay him.');
  actionPrompt=function(a){return a===s[2]?offer:prompt(a);};
  responseFor=function(q,k){return S.id==='c06'&&k===coin?refusal:wrong(q,k);};

  // All coordinates refer to the displayed 1500 × 1000 artwork.
  var farm=[302,218,191,155,359,824],steward=[720,411,288,681,430,877],
      cart=[1114,541,356,412,489,866],splint=[1210,586,249,254,558,902],
      letter=[1307,516,238,140,932,875];
  function belt(){
    var ht=actorHeight('aila',S.y);
    return [S.x+S.facing*.095*ht,S.y-.416*ht,120,121,S.x,S.y];
  }
  function point(a){
    return a===s[1]?belt():a===s[2]?steward:a===s[3]?splint:a===s[4]?letter:a===door?(f('c06s0')?[169,417,241,402,438,868]:farm):null;
  }
  var originalPoint=objectPoint;
  objectPoint=function(a){var p=point(a);return p?p.slice(0,2):originalPoint(a);};
  var floor=episodeFloor,settle=settleFeet,record=mark,height=actorHeight;
  actorHeight=function(id,y,room){
    if(!S||S.id!=='c06')return height(id,y,room);
    var view=room||S.room;
    if(view==='strada')return (id==='sigurd'?607:575)+(y-735)*.72;
    if(view==='muro744')return 472;
    if(view==='fattoria744')return 641;
    if(view==='carro744'||view==='muirenn744'||view==='lettera744')return 656;
    return height(id,y,room);
  };
  episodeFloor=function(id){
    if(id!=='strada'||!S||S.id!=='c06')return floor(id);
    // Aila stays beside the steward so her purse never covers his book.
    // Extend the lane to recover a coin set down in the previous edition.
    var edge=f('c06s1')?690:493;
    (S.loose||[]).forEach(function(p){if(p.x>edge)edge=Math.min(p.x,1261);});
    return {slots:episodeFloors.strada.slots,areas:[paid()?navRect(183,817,f('c06s3')?975:578,940):navRect(124,800,edge,940)]};
  };
  settleFeet=function(spawn){
    settle(spawn);
    if(S.id==='c06'&&spawn){S.x=411;S.y=926;S.facing=1;}
  };
  mark=function(flag,memo){
    record(flag,memo);
    if(S.id==='c06'&&(flag==='c06s2'||flag==='c06s3')){
      S.x=flag==='c06s2'?530:690;S.y=916;S.facing=1;settleFeet(false);
    }
  };
  function spot(a){
    var p=point(a),live=a===door||available(a);
    h(a.id,a.label,p[0],p[1],p[2],p[3],interactable(a.label,a,live),live?a.need:'');
    var q=building[building.length-1];
    if(live)q.entry=a;
    q.stance72=p.slice(4);
  }
  var boy=t('Madre e bambino','Mother and child');
  var cartLine=t('Il carro è qui. Solo l’amministratore può lasciarci partire.','The cart is here. Only the steward can let us leave.');
  var wheel=t('Ruota del carro','Cart wheel');
  var axle=t('Il mozzo regge. Se l’amministratore accetta il pagamento, con questo carro possiamo raggiungere mia madre.',
    'The hub is sound. If the steward accepts payment we can reach my mother in this cart.');
  chapter.setup=function(){
    if(!paid()){
      var first=available(s[0]);
      if(first||restoringChoice){
        n('sigurd',124,820,interactable(names.sigurd,s[0],first));
        var sig=building[building.length-1];
        sig.dialogue=s[0];sig.stance72=[415,895];
      }
      if(!f('c06s1'))spot(s[1]);
      spot(s[2]);spot(door);
      h('family744',boy,cart[0],cart[1],cart[2],cart[3],function(){say('aila>'+cartLine);});
      building[building.length-1].stance72=cart.slice(4);
      h('wheel745',wheel,1398,594,195,388,function(){say('aila>'+axle);});
      building[building.length-1].stance72=cart.slice(4);
    }else{
      if(!f('c06s3'))spot(s[3]);
      else if(!f('c06s4'))spot(s[4]);
      n('einar',205,834,interactable(names.einar,s[5],available(s[5])));
      var witness=building[building.length-1];
      witness.dialogue=s[5];witness.stance72=[527,917];
    }
  };

  // A 7.4.3 checkpoint can be paused on the old overlapping Sigurd/silver
  // picker. Reconnect its options to the new objects only while restoring.
  var look=inspect;
  inspect=function(x,y){
    if(restoringChoice&&S.id==='c06'&&S.resume&&S.resume.choice){
      var old=S.resume.choice.options;
      if(old&&old.length===3&&old[0][0]==='Sigurd'&&old[1][0]===s[1].label&&old[2][0]==='Lascia stare'){
        var sig=resumeSpot('sigurd'),purse=resumeSpot('c06s1');
        if(sig&&purse){
          ask('Che cosa scegli?',[[sig.title,function(){go(sig);}],
            [purse.title,function(){go(purse);}],['Lascia stare',null]]);
          return;
        }
      }
    }
    return look(x,y);
  };

  // The boy is treated in the infirmary. Muirenn hands Aila the
  // letter there, then they read it in the room with the chest.
  function infirmary(treated){
    if(treated)scenePic('lettera744');
    else draw('img','muirenn744',0,0,1500,1000,0,100,732,488);
  }
  var paintRoom=drawRoom,drawStage=scenery;
  drawRoom=function(id,ch,flags){
    if(id!=='strada'||(ch===undefined?page().ch:ch)!==6)return paintRoom(id,ch,flags);
    var state=ch===undefined?S.flags:(flags||{});
    if(state.c06s2)infirmary(!!state.c06s3);else scenePic('carro744');
  };
  scenery=function(){
    if(S.id!=='c06')return drawStage();
    drawRoom(S.room);
    if(!paid())atmosphere(false);
    var spots=places(),cast=spots.filter(function(q){return q.actor;});
    if(U.walk)oval(U.walk.x,U.walk.y,21,10,null,'#ffecbbb3',3);
    cast.push({foot:S.y});orientCast(cast);maskFurniture(cast);
    if(!paid())atmosphere(true);
    if(U.walk||U.reach||U.talk||U.choices)return;
    if(!f('c06s1')){
      var purse=belt();
      icon('sacca',purse[0],purse[1],86);
      if(f('c06s0'))icon(coin,purse[0]+12,purse[1]-19,49);
    }
    // If Aila stepped into the foreground, the label keeps the steward's
    // head and the payment target identifiable above her shoulder.
    if(offering()&&S.x>499)badge(719,159,L('Amministratore','Steward'),256);
    var step=currentStep(),q=spots.find(function(o){return o.id===step.id;});
    if(!q||S.assist==='classic')return;
    var phase=S.still6?500:(U.perform||0)%3800;
    if(phase<1180)star(q.mx+(step===s[1]?33:0),q.my-(step===s[1]?37:0),14*Math.sin(Math.PI*phase/1180),cream);
  };

  function figure(id,x,y,h,dir){actBody(id,x,y,h,dir,0,false,voice()===id,actorSeed(id),false);}
  function view(offset,paint){
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);draw('move',0,-offset);
    paint();draw('restore');box(0,750,1500,3,0,gold);return true;
  }
  function farmView(withSigurd,withSilver){
    return view(21,function(){
      scenePic('carro744');
      if(withSigurd)figure('sigurd',119,847,680,1);
      figure('aila',398,843,657,1);
      if(withSilver)icon(coin,464,411,51);
    });
  }
  function approach(){
    return view(163,function(){
      scenePic('casolare_v745');
      figure('aila',476,875,432,1);
      figure('einar',927,846,401,-1);
    });
  }
  function together(night,letterOnTable){
    return view(194,function(){
      if(night)scenePic('ospiti_v745');
      else infirmary(letterOnTable);
      if(night)box(0,0,1500,1000,0,'#0516307a');
      figure('einar',night?985:350,852,622,night?-1:1);
      figure('aila',night?458:762,913,681,night?1:-1);
    });
  }
  var prior=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;
    if(!d||S.id!=='c06')return prior();
    var n=d.index,key=d.step74;
    if(!key&&(d.lines[0].join('>')===c.intro.split('|')[0]||d.lines[0].join('>')===opening.split('|')[0]))key='c06';
    if(!key&&d.lines[0][1]===axle)return view(0,function(){
      draw('img','carro744',0,0,1500,750,361,197,538,269);
    });
    if(key==='c06')return farmView(n===3,false);
    if(key==='c06x0')return view(n?192:105,function(){scenePic(n?'muro744':'fattoria744');});
    if(key==='c06s0')return farmView(true,false);
    if(key==='c06s1')return farmView(false,true);
    if(key==='c06s2'){
      if(n===0||n===2)return farmView(n===2,n===0);
      if(n===1)return view(106,function(){scenePic('monete_v745');});
      if(n===3)return view(114,function(){scenePic('trasporto_v745');});
      // This is the treatment room. Its adjacent empty room holds the
      // supplies. Do not expose a second splint on this table.
      if(n===6)return view(140,function(){scenePic('malato_v745');});
      return approach();
    }
    if(key==='c06s3'&&!n)return view(0,function(){
      draw('img','stecca_v745',0,0,1500,750,0,22,900,450);
    });
    if(key==='c06s4'){
      if(n===0)return view(0,function(){draw('img','lettera744',0,0,1500,750,530,215,370,185);});
      if(n!==4)return together(false,true);
    }
    if(key==='c06s5'){
      if(n===2)return view(0,function(){draw('img','lettera744',0,0,1500,750,420,201,450,225);});
      if(n<4)return together(false,true);
      if(n===4)return view(0,function(){draw('img','codice_v745',0,0,1500,750,0,19,900,450);});
      if(n>=5&&n<=7)return view(0,function(){
        // Hold both people and the intact seal in the same chapel.
        draw('img','sigillo_v745',0,0,1500,750,0,35,900,450);
      });
      if(n===8||n===9)return together(true,false);
      if(n===10)return view(104,function(){scenePic('costiera_v745');});
    }
    return prior();
  };

  // In Explore a single decision can be approached from both directions.
  // The door, book, wall and splint are details of these paintings, not
  // free-standing inventory objects. Inspecting them records observations.
  var area=expeditions6.areas.find(function(a){return a.id==='caithness';});
  var views=expeditions6.views;
  views.fattoria744=[463,709,854,963,344];
  views.carro744=[272,412,846,811,787];
  views.muro744=[381,1109,851,755,671];
  views.muirenn744=[206,523,849,splint[0],splint[1]];
  views.lettera744=[206,925,849,letter[0],letter[1]];
  function site(i,room,x,y){
    var a=area.sites[i];
    a[1]=room;a[2]='caithness744-'+i;a[4]=x;a[5]=y;
  }
  site(0,'fattoria744',963,344);
  site(1,'carro744',811,787);
  site(2,'carro744',775,450);
  site(3,'muro744',755,671);
  site(4,'carro744',1340,659);
  site(5,'muirenn744',splint[0],splint[1]);
  area.sites[0][3]='Due tacche sullo stipite. La madre mi dice che segnano le due giornate dovute a Domnall.~Two notches in the doorpost. The mother says they mark the two days owed to Domnall.';
  area.sites[2][3]='Sul registro sono segnate due giornate di lavoro. Nessuna clausola trattiene il bambino.~The ledger records two days of labour. No clause binds the boy.';
  area.sites[4][3]='Controllo il mozzo. La ruota regge. È il debito che tiene fermo il carro.~I check the hub. The wheel is sound. It’s the debt that keeps the cart here.';
  area.sites[5][3]='La stecca di legno è pronta sul tavolo, accanto alle bende.~The wooden splint is ready on the table beside the bandages.';
  var medical=area.sites[5],reading=[medical[0],'lettera744','caithness744-6',medical[3],letter[0],letter[1]];
  Object.defineProperty(area.sites,5,{enumerable:true,get:function(){
    return S&&f('c06s3')?reading:medical;
  }});
  area.wants={};
  Object.defineProperty(area.wants,'aila',{get:function(){
    if(!paid())return 'Devo portare il bambino da mia madre, tre miglia più avanti.~I must get the boy to my mother, three miles up the road.';
    if(!f('c06s3'))return 'Mia madre ha bisogno di me per curare il bambino.~My mother needs my help to treat the boy.';
    return 'Einar deve poter scegliere sapendo quello che so io.~Einar deserves to make his choice knowing what I know.';
  }});
  var describe=area.description7;
  area.description7=function(i,ch,d){
    if(i===5&&!paid())return 'Ricordo il tavolo di mia madre. Prepara sempre una stecca di legno accanto alle bende. Prima devo liberare il carro.~I remember my mother’s table. She keeps a wooden splint next to the bandages. I must get the cart released first.';
    if(i===4&&paid())return 'Il mozzo ha retto fino alla casa di Muirenn. Il bambino è al sicuro.~The hub held all the way to Muirenn’s house. The boy is safe.';
    return describe(i,ch,d);
  };
  area.reconstruction=function(){
    var p=S.explore6&&S.explore6.paths.caithness;
    if(!p||S.id!=='c06')return;
    if(p.at===2)return paid()?'Il registro di Domnall · Ricordo~Domnall’s ledger · Memory':'Il registro di Domnall~Domnall’s ledger';
    if(p.at===4)return paid()?'Il carro · Ricordo~Cart · Memory':'La ruota sinistra~The left wheel';
  };
  area.paint=function(i){
    if(i===2)draw('img','carro744',0,0,1500,1000,165,0,552,368);
    if(i===4)draw('img','carro744',0,0,1500,1000,261,87,639,426);
    if(i===5)infirmary(f('c06s3'));
    if((paid()&&i!==5&&i!==2&&i!==4)||(!paid()&&i===5))
      badge(776,797,L('Ricordo di Aila','Aila’s memory'),474);
  };
  var detail=[
    ['fattoria744',502,121,145],
    ['carro744',436,459,139],
    ['carro744',342,95,199],
    ['muro744',314,277,236],
    ['carro744',706,261,193],
    ['muirenn744',471,280,222],
    ['lettera744',711,236,148]
  ];
  var drawIcon=icon;
  icon=function(k,x,y,w){
    if(k===coin){
      draw('save');draw('clip',x-w/2,y-w*.328,w,w*.656,w*.328);
      draw('img','romano74',x-w/2,y-w*.328,w,w*.656,325,697,46,30);
      draw('restore');return;
    }
    if(typeof k==='string'&&k.indexOf('caithness744-')===0){
      var a=detail[Number(k.slice(-1))];
      draw('save');draw('clip',x-w/2,y-w/2,w,w,w/2);
      draw('img',a[0],x-w/2,y-w/2,w,w,a[1],a[2],a[3],a[3]);
      draw('restore');return;
    }
    return drawIcon(k,x,y,w);
  };

  function offering(){return !paid()&&U.selected===coin&&available(s[2])&&has(coin);}
  var explore=exploreDraw6,tap=exploreTap6;
  exploreDraw6=function(){
    if(!explore())return false;
    if(S.id!=='c06')return true;
    var u=U.explore6,d=S.explore6.paths.caithness;
    if(d.map||u.question)return true;
    var start=targets.length;
    if(!u.say){
      if(d.at===0)zone('x6find',534,226,488,550);
      if(d.at===1){
        zone('x6to:0',32,222,347,314);
        if(!offering())zone('x6to:2',581,222,284,505);
        zone('x6to:4',1286,295,204,449);
      }
      if(d.at===2)zone('x6find',430,222,530,501);
      if(d.at===3)zone('x6find',531,525,443,286);
      if(d.at===4)zone('x6find',1203,338,290,370);
      if(d.at===5){
        var focus=f('c06s3')?letter:splint;
        zone('x6find',focus[0]-focus[2]/2,focus[1]-focus[3]/2,focus[2],focus[3]);
      }
    }
    // Painted areas sit above the walking plane but below every UI button.
    var ground=targets.findIndex(function(q){return q.id==='x6ground';});
    targets.splice(start).forEach(function(q){targets.splice(ground+1,0,q);});
    if((d.at===1||d.at===2)&&offering()){
      var y=d.at===2?610:u.say?502:315;
      badge(735,y,L('Offri l’argento','Offer the silver'),370);
      zone('x6pay744',564,y-42,342,83);
      if(d.at===1)zone('x6pay744',570,u.say?354:222,288,u.say?334:466);
    }
    return true;
  };
  exploreTap6=function(id,x,y){
    if(S.id==='c06'&&U.panel==='explore6'&&id==='x6pay744'&&offering()){
      tap('x6exit',x,y);
      U.selected=coin;go(resumeSpot('c06s2'));return true;
    }
    return tap(id,x,y);
  };
})();
