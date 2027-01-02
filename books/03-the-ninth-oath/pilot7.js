// The Ninth Oath • the harbour watch and the evacuation.
// The patrol uses the very same nine locations, passages and locks as Explore.
(function () {
  var house=expeditions6.areas.find(function(a){return a.id==='casa';});
  var chapter=storyData[15],crew=chapter.steps[1],rescue=chapter.steps[3];
  var roomNames=house.sites.map(function(n){return n[0].split('~');});
  var order=trialsByStep6.c15s1,mission=trialsByStep6.c15s3;
  var pair=function(it,en){return [it,en];}, L=caseL, tr7=casePhrase;
  var navy='#092331', teal='#a2e3d1',orange='#f4ac72',steel='#779095';
  var yard=1,gate=2,pantry=4,kitchen=5,stairs=8;
  var guardsBack=pair('Le guardie tornano tossendo. Il fumo scende fino a terra. La porta aperta da Einar non è più praticabile.','The guards turn back coughing. Smoke reaches the floor. The door Einar opened is no longer safe.');
  function replaceTask(i){
    var s=chapter.steps[i];
    scenes.c15.tasks[i]=[s.flag,s.goal,s.hint];
  }
  crew.label=tr7('Disponi le squadre','Deploy the teams');
  crew.goal=tr7('Come posso aiutare il porto e proteggere la Casa?','How can I help the harbour and protect the House?');
  crew.hint=tr7('Rileggi i segnali e controlla i due presìdi prima di confermare.','Read the signals and check both posts before confirming.');
  crew.after='sigurd>'+tr7('I tre esperti al porto. Gli altri ai loro posti.','The three boatmen to the harbour. The others stay at their posts.')+'|n>'+tr7('Sembro mio padre. Ce ne accorgiamo entrambi.','I sound like my father. We both notice.');
  chapter.steps[2].after='aila>'+tr7('L’ultima cassa senza copie è al sicuro. Sei bambini sono nelle cucine con Lifolf. C’è fumo nella via bassa.','The last chest with no copies is safe. Six children are in the kitchens with Lifolf. Smoke fills the low passage.')+
    '|einar>'+tr7('Vengo con due guardie. Dobbiamo sentire da dove arriva l’aria.','I’ll go with two guards. We need to feel where the air comes from.');
  rescue.goal=tr7('Guida Einar e le guardie. Riporta fuori i bambini.','Guide Einar and the guards. Get the children out.');
  rescue.hint=tr7('Parla con Einar. Cerca una via dove i bambini possano respirare.','Talk to Einar. Find a way where the children can breathe.');
  // The old two-option prompt came AFTER the route. Keep its saved action and
  // answer index, but make this a decision about holding the exit open.
  rescue.question=tr7('Lifolf chiude la fila. Dove lascio le due guardie?','Lifolf brings up the rear. Where do I post the two guards?');
  rescue.options=[tr7('Riaperte le cucine, tentate la via bassa.','With the kitchens open, try the low passage.'),
    tr7('Tenete libero il cancello finché non è uscito anche lui.','Keep the gate clear until he’s out too.')];
  rescue.wrong='einar>'+tr7('Sotto la porta non si vede più nulla. Non li lascio soli.','There’s no light under the door now. I won’t leave them alone.');
  chapter.steps[4].label=tr7('La donna sulla soglia','The woman at the door');
  [1,2,3].forEach(replaceTask);

  // Field reports are independent entries, ordered by when Sigurd received them.
  // Never project the six children backwards onto the first count.
  caseFiles.c15s0={
    title:pair('I · Le luci del porto','I · Harbour lights'),source:pair('Sigurd · prima dell’ordine','Sigurd · before the order'),
    columns:[
      pair('Due luci alte e una bassa. Quattro barche hanno lasciato il molo interno.','Two high lights, one low. Four boats have left the inner pier.'),
      pair('Einar chiede dodici uomini. Mancano undici bambini e quattro adulti.','Einar asks for twelve. Eleven children and four adults are missing.'),
      pair('Prima di spostare la gente devo capire dove ha più bisogno di noi.','Before moving anyone, I must weigh where we’re needed most.')
    ]
  };
  caseFiles.c15s2={
    title:pair('II · Dalle cucine','II · From the kitchens'),source:pair('Aila · dopo l’ordine','Aila · after the order'),
    columns:[
      pair('Tre esperti al porto. Diciotto a difesa della Casa.','Three boatmen at the harbour. Eighteen defending the House.'),
      pair('Aila ha notizie di sei bambini con Lifolf nelle cucine. La via bassa è invasa dal fumo.','Aila reports six children with Lifolf in the kitchens. The low passage is full of smoke.'),
      pair('È una notizia successiva. Quei sei potrebbero già figurare fra gli undici.','This is a later report. These six may already be among the eleven.')
    ]
  };

  var lock6=house.lock;
  house.lock=function(edge,ch,d){
    if(ch===15 && edge==='25')
      return 'È crollata la tettoia sulla scorciatoia. Le travi bloccano la via diretta.~The shed has fallen across the shortcut. Its beams block the direct way.';
    return lock6(edge,ch,d);
  };
  house.sites[4][3]='Il lembo di stoffa sullo stipite si tende. L’aria viene dalle cucine.~The cloth on the jamb streams out. Air flows from the kitchens.';
  house.sites[5][3]='Una voce dal piano alto. Dalle cucine una scala stretta sale al cancello nord.~A voice upstairs. Narrow stairs lead from the kitchens to the north gate.';
  house.sites[8][3]='Dal corrimano basso vedo le cucine da un lato, il cancello nord dall’altro.~From the low rail I can see the kitchens on one side and the north gate on the other.';
  house.answers[0]='Dalla scala delle cucine.~Up the kitchen stairs.';
  house.result='La scala collega le cucine e il cancello nord. Il percorso passa sopra la porta bassa.~The stairs link the kitchens and the north gate. This route runs above the low door.';
  // An old exploration lead is still helpful, but it cannot issue an order.
  house.actions=house.actions.filter(function(s){return s!=='c15s3';});

  function mist(x,y,length){
    for(var i=0;i<8;i++)oval(x+i*length/8,y+7*(i%3),length/7,23+(i%3)*7,i%2?'#b8bbae50':'#626d7473');
  }
  var paintHouse6=house.paint;
  house.paint=function(i,c,d){
    paintHouse6(i,c,d);
    if(i===4){
      poly([896,302,937,305,968,393,1007,454,971,447,932,395,916,349],'#d2b88a','#765439',4);
      line([939,322,962,393,990,431],'#fae2ad',5);
    }
    if(i===5||i===8){
      // Three short chalk marks beside the stairs survive the change of light.
      for(var j=0;j<3;j++)line([678+j*16,627-j*22,735+j*16,627-j*22],'#f4e3bf',7);
    }
    if(c===15&&i===5&&f('c15s2')){
      line([119,770,398,474,486,417],'#6c4131',38);
      line([120,753,394,456,486,399],'#cd946b',7);
    }
  };

  function dot(x,y,r,fill,border){oval(x,y,r,r,fill,border||fill,2);}
  function warning(x,y){
    dot(x,y,16,'#963d2a','#ffd6ab');
    line([x-9,y-9,x+9,y+9],cream,4);line([x-9,y+9,x+9,y-9],cream,4);
  }
  function report(x,y,num,title,body,sub){
    box(x,y,677,90,10,'#092635f2','#577c82',2);
    txt(num,x+36,y+43,29,gold,'book','center',50);
    txt(title,x+77,y+25,24,teal,'bold','left',581);
    txt(body,x+77,y+52,24,cream,'normal','left',581);
    if(sub)txt(sub,x+77,y+76,21,cream,'normal','left',581);
  }
  function dispatch(p){
    return (p.seen&1?3:0)+(p.seen&2?9:0)+(p.seen&4?9:0);
  }
  var crewPage=order.pages[0];
  crewPage.question=pair('Einar chiede dodici uomini. Come tengo aperte le due uscite della Casa?','Einar wants twelve people. How can I keep both exits of the House open?');
  crewPage.draw=function(p,button){
    var n=dispatch(p);
    draw('save');draw('clip',56,251,663,404,17);
    draw('img','scena6_2',-27,251,825,412);
    box(56,251,663,404,0,'#07233877');
    draw('restore');
    box(56,251,663,404,17,null,'#d7ad71',2);
    [[220,356],[472,356],[350,450]].forEach(function(pt){trialGlyph6('light',pt[0],pt[1],42);});
    box(56,513,663,142,14,'#071d28ee');
    txt(L('I   ·   Segnale di danni al porto','I   ·   Harbour damage signal'),387,545,29,teal,'bold','center',630);
    txt(L('Dispersi    11 bambini, 4 adulti','Missing    11 children, 4 adults'),387,587,28,cream,'normal','center',620);
    txt(L('Quattro barche sono già fuori.','Four boats are already out.'),387,624,26,cream,'normal','center',615);
    txt(L('Al porto','To harbour')+'   '+n,922,276,32,gold,'bold','center',300);
    txt(L('Alla Casa','At home')+'   '+(21-n),1266,276,32,teal,'bold','center',313);
    var groups=[L('Esperti di barche','Boat crews'),L('Cancello nord','North gate'),L('Dormitorio','Dormitory')];
    groups.forEach(function(text,i){
      var y=365+122*i,active=!!(p.seen&(1<<i)),size=i===0?3:9;
      button('crew'+i,text+'  ·  '+size,995,y,468,active);
      var color=i>0&&active?'#ff9576':active?gold:teal;
      for(var k=0;k<size;k++)dot(1260+(k%5)*33,y-25+Math.floor(k/5)*23,7,active?navy:color,color);
      txt(active?(i?L('scoperto','unguarded'):L('inviati','sent')):L('in posto','on post'),1326,y+26,24,color,'bold','center',162);
    });
  };
  crewPage.caption=function(p){
    if(!p.seen)return pair('Tocca una squadra per mandarla al porto. Tocca di nuovo per richiamarla. L’ordine partirà solo alla conferma.','Tap a team to send it to the harbour. Tap again to bring it back. The order only goes out when confirmed.');
    if(p.seen&6)return pair('Prova di schieramento. Posso richiamare chi è partito e coprire i posti rimasti senza difesa.','Deployment preview. I can still recall the teams and cover unguarded posts.');
    return pair('Alla Casa restano due presìdi. Una volta dato l’ordine, le squadre non potranno tornare subito.','Two posts remain at the House. Once I give the order, the teams cannot return at once.');
  };
  crewPage.check=function(p){
    if(!(p.seen&1))return pair('Le barche rischiano di andare alla deriva. Chi ho mandato che sappia riportarle al molo?','The boats may drift away. Did I send anyone who knows how to bring them back?');
    if(p.seen===7)return pair('Nessuno custodisce più la Casa. Le due uscite sono scoperte.','No one guards the House. Both exits are exposed.');
    if(p.seen&2)return pair('Leif è rimasto da solo al cancello. Se sfondano a nord, come porto fuori i piccoli?','Leif is alone at the gate. If they break through from the north, how will I get the little ones out?');
    if(p.seen&4)return pair('Il dormitorio è senza uomini. I bambini escono ancora dalla dispensa.','No guards remain at the dormitory. Children are still coming out of the pantry.');
  };

  // Both phases use the House in Explore. The marker is the actual room.
  // Visiting the kitchens switches the party, without teleporting the guards.
  function here(p){return p.focus<0?yard:p.focus;}
  function carrying(p){return !!(p.seen&(1<<kitchen));}
  function outside(p){return carrying(p)&&here(p)===gate;}
  function routeData(){return S.explore6&&S.explore6.paths.casa||{};}
  function roads(){return house.edges.split(' ');}
  function link(a,b){return ''+Math.min(a,b)+Math.max(a,b);}
  function center(j){return [843+j%3*237,406+Math.floor(j/3)*110];}
  function map(p){
    var cur=here(p),d=routeData();
    roads().forEach(function(e){
      var a=center(+e[0]),b=center(+e[1]),mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
      var route=a.concat(b),shut=house.lock(e,15,d);
      if(e==='28'){
        route=[a[0],a[1],1453,a[1],1453,b[1],b[0],b[1]];
        mid[0]=1453;
      }
      line(route,shut?orange:teal,6);
      if(shut)warning(mid[0],mid[1]);
    });
    roomNames.forEach(function(name,j){
      var pt=center(j),x=pt[0],y=pt[1],active=cur===j,visited=!!(p.seen&(1<<j));
      var edge=link(cur,j),near=roads().includes(edge)&&!house.lock(edge,15,d);
      var color=active?gold:near?teal:steel;
      box(x-99,y-38,198,76,13,active?gold:near?'#154655':'#0a1f2c',color,active||near?4:2);
      txt(caseValue(name),x,y,27,active?navy:cream,'bold','center',180);
      if(visited&&!active)dot(x-82,y-26,5,gold);
      zone('t6:room'+j,x-99,y-38,198,76);
    });
  }
  // The ten people do not share a generic silhouette. Bounds are the visible
  // boots and hoods in the 1536 x 1024 atlas, not its nominal grid cells.
  var runners72=[[12,10,348,484],[390,10,343,485],[775,10,332,480],[1149,9,359,486],
    [6,530,350,482],[365,529,337,484],[705,513,399,503],[1104,509,429,509]];
  function runner72(index,x,y,h,dir){
    var a=runners72[index],w=h*a[2]/a[3];
    draw('save');draw('move',x,y);draw('scale',dir,1);
    oval(w*.05,0,w*.35,h*.032,'#190d0c66');
    draw('img','soccorso72',-w*.51,-h,w,h,a[0],a[1],a[2],a[3]);
    draw('restore');
  }
  house.escort8=runner72;
  function cutaway(p){
    var i=here(p),d=routeData(),room=house.room(i,15,d)||house.sites[i][1];
    var lane=expeditions6.views[room]||walkingAtlas6.floors[room],feet=lane[2];
    var turned=U.trialMsg6===guardsBack,group=carrying(p),up=group&&i===stairs;
    draw('save');draw('clip',45,357,661,312,15);
    draw('move',45,277);draw('scale',.44,.44);
    walkingAtlas6.paintRoom(room);
    house.paint(i,15,d);
    if(turned){
      panel74('patto74',5,0,0,1500,1000);
      mist(334,702,890);
    }
    if(i===kitchen){
      // Lifolf stays by the fire when the group leaves.
      oval(720,721,54,9,'#17101169');
      draw('img','roles3',635,374,163,348,1170,517,236,502);
    }
    if(!group){
      var x=turned?565:790;
      runner72(6,x-283,feet,367,turned?-1:1);
      runner72(7,x+283,feet-12,374,turned?-1:1);
      actBody('einar',x,feet+8,394,turned?-1:1,0,false,false,actorSeed('einar'),true);
    }else if(up){
      // The treads and risers are part of the painted stair. Only three of
      // the children have started to climb. Keep the others on the landing.
      runner72(7,1035,500,258,-1);
      runner72(5,964,568,157,1);runner72(4,1078,644,177,-1);
      runner72(3,948,731,195,1);
      runner72(6,152,818,376,1);
      actBody('einar',354,836,385,1,0,false,false,actorSeed('einar'),true);
      runner72(0,512,838,223,1);runner72(1,667,825,236,1);runner72(2,819,835,210,1);
    }else{
      runner72(6,157,feet+4,364,1);
      actBody('einar',361,feet+8,395,1,0,false,false,actorSeed('einar'),true);
      runner72(7,1332,feet-10,352,outside(p)?-1:1);
      for(var j=0;j<6;j++){
        runner72(j,493+144*j,feet+22-32*(j%2),[219,206,222,215,223,219][j],1);
      }
    }
    draw('restore');
    box(45,357,661,312,15,null,gold,2);
    box(47,359,657,53,12,'#071d28ee');
    txt(caseValue(roomNames[i]),65,386,28,cream,'bold','left',232);
    var who=turned?L('Rientrano le guardie','Guards turn back'):outside(p)?L('6 bambini in salvo','6 children safe'):
      carrying(p)?L('In uscita  ·  6 bambini','Leaving  ·  6 children'):L('Einar  +  2 guardie','Einar  +  2 guards');
    txt(who,684,386,26,gold,'bold','right',364);
  }
  function move(p,id){
    if(!/^room[0-8]$/.test(id))return;
    var n=+id.slice(-1),cur=here(p),e=link(cur,n);
    if(cur===n)return;
    if(!roads().includes(e))return pair('Un muro ci divide. Le linee fra i luoghi indicano i passaggi.','A wall divides us. Lines between rooms mark the passages.');
    var reason=house.lock(e,15,routeData());
    if(reason){
      if(n===7)return guardsBack;
      return reason.split('~');
    }
    p.seen|=(1<<cur)|(1<<n);p.focus=n;
  }
  function caption(p){
    var i=here(p),d=routeData();
    if(outside(p))return pair('Sei cappucci oltre il cancello. Lifolf è ancora dentro. Devo dare un ultimo ordine alle guardie.','Six hoods beyond the gate. Lifolf is still inside. One last order for the guards.');
    if(i===kitchen)return pair('Lifolf alza la voce. «Tutti e sei con me!» Sento aria fresca dalla scala. Ora portiamoli al cancello nord.','Lifolf calls out. “All six of you with me!” I feel fresh air from the stairs. Now to the north gate.');
    if(carrying(p))return pair('Conto sei cappucci. Devo farli arrivare al cancello nord. Le travi cadute ci obbligano ad aggirare la tettoia.','I count six hoods. I have to get them to the north gate. Fallen beams force us around the shed.');
    if(i===pantry)return pair('Il panno si tende. Da dove viene l’aria sento Lifolf chiamare i bambini, oltre la parete a destra.','The cloth pulls taut. Where the draught comes from I hear Lifolf calling the children, beyond the wall to the right.');
    if(i===stairs||i===gate)return pair('Sotto la scala, dietro le travi, la voce di Lifolf. «Siamo ancora nelle cucine!»','Below the stairs, beyond the beams, Lifolf calls out. “We’re still in the kitchens!”');
    if(i===yard&&d.seen&&d.seen.includes(stairs))return pair('Ricordo i segni sul corrimano. Le cucine hanno due accessi. Tocca una stanza collegata per muovere Einar e le guardie.','I remember the marks on the rail. There are two ways into the kitchens. Tap a connected room to move Einar and the guards.');
    return pair('Tocca un luogo collegato per guidare Einar e le due guardie alle cucine. Le croci rosse segnano i passaggi chiusi.','Tap a connected place to guide Einar and two guards to the kitchens. Red crosses mark blocked passages.');
  }
  mission.title=pair('La Casa nel fumo','The House in smoke');
  var walk=mission.pages[0]={
    sites:house.sites.length,focusCount:house.sites.length,
    question:pair('Raggiungi Lifolf e accompagna i bambini fino al cancello nord.','Reach Lifolf and lead the children to the north gate.'),
    draw:function(p){
      report(45,253,'I',L('Prima dell’ordine  ·  Porto','Before the order  ·  Harbour'),
        L('Due luci alte e una bassa. Quattro barche fuori.','Two high lights, one low. Four boats clear.'),
        L('Dispersi    11 bambini, 4 adulti','Missing    11 children, 4 adults'));
      report(775,253,'II',L('Dopo l’ordine  ·  Aila','After the order  ·  Aila'),
        L('Sei bambini con Lifolf nelle cucine. Fumo in basso.','Six children with Lifolf in the kitchens. Smoke below.'),
        L('Non sappiamo se sono fra gli undici.','We don’t know if they are among the eleven.'));
      cutaway(p);map(p);
    },
    tap:move,ready:outside,caption:caption,
    hints:[
      pair('Segui la voce di Lifolf. Il tratto rosso si ferma davanti a un ostacolo.','Follow Lifolf’s voice. Red paths stop at an obstacle.'),
      pair('Dalla dispensa entra aria. Il corrimano della scala porta verso l’esterno.','Air blows through the pantry. The handrail leads outside.'),
      pair('Dal cortile vai in dispensa, poi in cucina. Sali la scala e raggiungi il cancello nord.','From the yard go to the pantry, then the kitchens. Go up the stairs to the north gate.')
    ],
    confirm:pair('Dai l’ultimo ordine','Give the last order')
  };

  // The tablet is available only after Sigurd has heard Tovi's mother.
  // Change a drawing, never the order or the outcome. The seven minutes
  // belong to the actual garrison and cannot be extrapolated to an empty gate.
  var tablet={
    question:pair('Per mandarne dodici, da quale posto avrei richiamato gli altri nove?',
                  'To send twelve, which post would I have taken the other nine from?'),
    sites:3,inspect:true,
    draw:function(p,button){
      var mode=Math.max(0,p.focus),n=mode?12:3;
      box(65,250,1370,292,20,'#5b3928','#cb9958',4);
      box(79,264,1342,264,13,'#172d33','#261b13',4);
      for(var i=0;i<3;i++){
        var x=303+447*i,how=i===0?n:(i===mode?0:9);
        if(i)line([x-224,285,x-224,510],'#a77b51',3);
        txt([L('Porto','Harbour'),L('Cancello nord','North gate'),L('Dormitorio','Dormitory')][i]+'  ·  '+how,x,313,33,how?cream:orange,'book','center',406);
        for(var j=0;j<how;j++){
          var px=x+((j%6)-2.5)*53,py=379+Math.floor(j/6)*52;
          oval(px,py,17,17,j<3&&!i?gold:teal,'#0e2029',2);
          line([px-7,py+5,px+6,py-6],'#785535',3);
        }
        if(!how)line([x-102,386,x+102,423],'#e49765',7);
        var note=i===0?L('Tre esperti di barche','Three trained boatmen'):
          !how?L('Senza presidio','Unguarded'):i===2?L('Nove di guardia','Nine on duty'):
          mode?L('Tenuta ignota','Holding time unknown'):L('Ha tenuto sette minuti','Held for seven minutes');
        txt(note,x,485,28,how?teal:orange,'normal','center',405);
      }
      button('actual',pair('Ordine dato','Actual order'),286,609,424,mode===0);
      button('gate',pair('Sposta dal cancello','Take gate detail'),750,609,444,mode===1);
      button('dorm',pair('Sposta dal dormitorio','Take dormitory detail'),1214,609,444,mode===2);
    },
    tap:function(p,id){
      var i=['actual','gate','dorm'].indexOf(id);
      if(i<0)return;
      p.focus=i;p.seen|=1<<i;
    },
    ready:function(p){return !!(p.seen&6);},
    caption:function(p){
      if(p.focus===1)return pair('Senza uomini al cancello, per quanto avrebbe retto? La tavoletta non lo dice.',
        'With nobody at the gate, how long would it have held? The tablet cannot tell us.');
      if(p.focus===2)return pair('Chi avrebbe cercato i bambini nel fumo? Non posso sapere se Tovi sarebbe tornato.',
        'Who would have looked for the children in the smoke? I cannot know whether Tovi would have come back.');
      if(p.seen&6)return pair('Questo è l’ordine che ho dato. I sette minuti li abbiamo saputi soltanto all’alba.',
        'This is the order I gave. We only learnt of the seven minutes at dawn.');
      return pair('Einar ha inciso l’ordine nella cera. Prova a spostare una squadra sul suo disegno.',
        'Einar cut the order into the wax. Move one detail on his drawing.');
    },
    hints:[pair('I tre esperti sono già al porto.','The three boatmen are already at the harbour.'),
           pair('Togli una squadra dalla Casa.','Take one detail away from the House.'),
           pair('Confronta il disegno con l’ordine dato, poi riponi la tavoletta.',
                'Compare the drawing with the actual order, then put the tablet away.')],
    confirm:pair('Riponi la tavoletta','Put it away')
  };
  trialDefine6('c15s5',{title:pair('La tavoletta di Einar','Einar’s tablet'),
    label:pair('Sigurd · All’alba','Sigurd · At dawn'),pages:[tablet]});

  // A party cannot be in a room unless its visited set contains a connected
  // walk from the yard. Reject forged cursors before painting or resuming.
  var baseCursor=trialCursorValid6;
  trialCursorValid6=function(p,page){
    if(!baseCursor(p,page))return false;
    if(page===tablet)return !p.done||tablet.ready(p);
    if(page!==walk)return true;
    if(p.focus===-1)return !p.seen&&!p.done;
    if(!(p.seen&(1<<yard))||!(p.seen&(1<<p.focus))||p.done&&!outside(p))return false;
    var mask=1<<yard,old;
    do{
      old=mask;
      roads().forEach(function(e){
        var both=(1<<e[0])|(1<<e[1]);
        if((both&p.seen)===both&&(both&mask)&&!house.lock(e,15,{}))mask|=both;
      });
    }while(old!==mask);
    return mask===p.seen;
  };
  function migrate(q){
    // Rebuild only reports actually heard. Earlier chapter snapshots must
    // never receive a report that was still in the future at the time.
    ['c15s0','c15s2'].forEach(function(flag){
      if(!q.flags||!q.flags[flag])return;
      if(q.inquiry===undefined)q.inquiry={records:[],topics:{},boards:{}};
      var journal=q.inquiry&&q.inquiry.records;
      if(!Array.isArray(journal)||journal.some(function(r){return r&&r.key===flag;}))return;
      journal.push({key:flag,scene:'c15',room:chapter.room,author:chapter.hero,heard:[chapter.hero]});
    });
    var p=q.trials6&&q.trials6.c15s3;
    if(p){
      var k=p.focus+1;
      if(!caseInt(p.focus,-1,3)||p.seen!==[0,1,5,13,29][k]||p.done&&k!==4)p.focus=99;
      else{
        // The old third stop was a fictitious pantry-to-stairs crossing.
        // Resume there at the pantry, without credit for finding the children.
        p.focus=p.done?gate:[-1,yard,pantry,pantry,kitchen][k];
        p.seen=p.done?310:[0,2,18,18,50][k];
      }
    }
    var c=q.resume&&q.resume.choice;
    if(q.id==='c15'&&c&&c.source&&c.source.id===rescue.id&&c.title==='Dove mando le due guardie?'){
      c.title=rescue.question;
      c.options=rescue.options.map(function(t,i){return [t,String(i)];});
    }
  }
  var priorUpgrade=upgradeSave;
  upgradeSave=function(q){
    q=priorUpgrade(q);
    if(q&&q.pilot7===undefined){
      migrate(q);
      Object.keys(q.memory||{}).forEach(function(ch){
        var snapshot=JSON.parse(q.memory[ch]);
        if(snapshot.trials6&&snapshot.trials6.c15s3||snapshot.flags&&snapshot.flags.c15s0){
          migrate(snapshot);q.memory[ch]=JSON.stringify(snapshot);
        }
      });
    }
    return q;
  };
})();
