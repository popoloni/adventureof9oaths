// II, chapter 2. The only flashback is the buckle Echo. Letters and the
// envelope never transfer on a paint, reload, repeat inspection or map visit.
;(function(){
  var L=caseL,t=function(it,en){return [it,en];};
  var prior=storyDraw6;
  function person(id,x,y,h,dir){
    actBody(id,x,y,h,dir,0,false,voice()===id,actorSeed(id),false);
  }
  function plate(asset,top,cast){
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);draw('move',0,-top);
    scenePic(asset);
    if(cast)cast();
    draw('restore');box(0,750,1500,3,0,gold);return true;
  }
  storyDraw6=function(){
    var d=U.talk;
    if(!d||S.id!=='c02'||d.storyKey6!=='c02'||d.step74)return prior();
    var n=d.index;
    // A save made during the previous introduction retains its own lines.
    if(d.lines.length!==8){
      if(n<2){showPlate6(0);return true;}
      return prior();
    }
    if(n<2)return plate('archivio',175,function(){
      person('einar',443,819,425,1);person('aila',1021,852,423,-1);icon('cera',763,453,142);
    });
    if(n===2)return plate('arrivo743',0);
    if(n===3)return plate('caduta743',119);
    if(n<6){showPlate6(0);return true;}
    if(n===6)return plate('cortile',180,function(){
      person('runa',508,821,403,1);
      peopleSprite(['adulti',621,0,276,509],975,835,441,-1,0,false,false,0,false,'stand');
      icon('lettera',744,624,126);
    });
    return plate('cortile',159,function(){
      person('einar',682,826,394,1);person('aila',1050,825,381,-1);
    });
  };

  // Keep the 7.4.2 save indices and the underlying input names, including
  // the old choice=2 sentinel. Page 0 now takes place at the actual bier.
  var bookTrial=trialsByStep6.c02s0,echo=bookTrial.pages[0];
  var room={
    title:t('Accanto alla cappella','Beside the chapel'),
    sites:2,inspect:true,
    tap:function(p,id){
      if(id!=='letter'&&id!=='cloak')return;
      var i=id==='letter'?0:1;
      if(p.seen!==3){p.focus=i;p.seen|=1<<i;}
      if(p.seen===3)return;
      return i===0?
        t('Il lenzuolo copre il morto. Aila mi indica i suoi oggetti sul tavolo, a destra della lampada.','A sheet covers the body. Aila points to his belongings on the table, to the right of the lamp.'):
        t('Aila mi ferma il polso. Copio sulla cera i nove segni senza toccare la fibbia. Il settimo è capovolto. Ora guardo il messo.','Aila catches my wrist. I copy all nine marks in wax without touching the buckle. The seventh is upside down. Now I examine the messenger.');
    },
    ready:function(p){return p.seen===3;},
    check:function(p){p.choice=1-p.focus;},
    hints:[t('Osserva chi è arrivato prima di cercare il suo nome.','Look at the traveller before trying to name him.'),
           t('Gli oggetti sono sul tavolo a destra.','His belongings are on the table on the right.'),
           t('Guarda il messo e la fibbia. Libererai il tavolo al mattino.','Examine the body and buckle. You’ll clear the table in the morning.')]
  };
  var horse={
    title:t('I ferri del cavallo','The horseshoes'),sites:1,focusCount:2,
    tap:function(p,id){
      if(id==='rein'){p.seen=1;p.focus=-1;}
      if(id==='left'||id==='right'){
        if(!p.seen)return t('Mi mostra i denti. Prima controllo il cuoio che gli pende dal morso.','It bares its teeth. I should check the leather hanging from the bit first.');
        p.focus=id==='left'?0:1;
      }
    },
    ready:function(p){return p.focus===0&&!!p.seen;},
    hints:[t('Voglio guardare i ferri. Per farlo devo arrivare vicino agli zoccoli.','I need to get close to its hooves to see the shoes.'),
           t('Tocca le redini. Da quale lato il cavallo morde?','Touch the reins. Which side does the horse bite on?'),
           t('Dopo le redini, porgi il guanto alla sinistra del cavallo, sulla tua destra.','Check the reins, then offer the glove on the horse’s left, on your right.')]
  };
  bookTrial.choices=3;
  bookTrial.pages=[room,echo,horse];
  // The actual investigation has covered the yard, the dead man's room and
  // the stable. Keep its map cursor and clue in sync even for a player who
  // entered through the courtyard before visiting the map.
  bookTrial.finish=function(){
    var maps=S.explore6||(S.explore6={active:'',paths:{}});
    var d=maps.paths.casa||(maps.paths.casa={visited:[],seen:[]});
    d.when='c02';d.at=4;d.x=490;d.map=false;
    if(!d.authors)d.authors={};
    [1,4,2].forEach(function(i){if(!d.visited.includes(i))d.visited.push(i);});
    [1,2].forEach(function(i){
      if(!d.seen.includes(i)){d.seen.push(i);d.authors[i]='einar';}
    });
    d.solved=true;
    S.x=690;S.y=826;S.facing=-1;
    settleFeet(false);
  };

  // Both the painted door in the yard and its map destination lead to
  // the same story action. Looking from the map alone never consumes it.
  var atlasDraw=exploreDraw6,atlasTap=exploreTap6;
  function phase(){
    var p=S.trials6&&S.trials6.c02s0;
    return p?p.index:0;
  }
  function doorway(){
    if(S.id!=='c02'||f('c02s0')||U.panel!=='explore6'||!U.explore6||U.explore6.question)return 0;
    var d=S.explore6.paths.casa;
    return !d.map&&(d.at===1||d.at===(phase()===2?2:4))?d.at:0;
  }
  exploreDraw6=function(){
    var painted=atlasDraw(),at=painted&&doorway();
    if(at===1){
      if(phase()===2)ribbon('x6messo',L('Alle stalle','To the stables'),203,393,325,86,true);
      else ribbon('x6messo',L('Dal messo','Messenger'),1265,570,278,86,true);
    }
    if(at===4)ribbon('x6messo',phase()?L('Eco della fibbia','Buckle Echo'):L('Esamina il messo','Examine the body'),611,589,341,86,true);
    if(at===2)ribbon('x6messo',L('Esamina i ferri','Check the shoes'),676,512,330,86,true);
    return painted;
  };
  exploreTap6=function(id,x,y){
    var at=doorway();
    if(id!=='x6messo'||!at)return atlasTap(id,x,y);
    atlasTap('x6exit',x,y);
    // If already at the bier or the horse, resume on that spot. Do not
    // walk back to a different door just to reopen the same observation.
    if(at===2||at===4)return trialStart6(storyData[2].steps[0],'');
    var door=places().find(function(q){return q.id==='c02s0';});
    if(door)go(door);
    return true;
  };
  var cursor=trialCursorValid6;
  trialCursorValid6=function(p,page){
    if(!cursor(p,page))return false;
    if(page===horse)return (p.focus<0||!!p.seen)&&(!p.done||horse.ready(p));
    if(page===room)return !p.done;
    return true;
  };

  function hot(id,label,x,y,w,h,seen,dy){
    var width=Math.max(164,Math.min(w+55,35+label.length*16));
    box(x-width/2,dy-27,width,54,10,seen?gold:shade,seen?cream:gold,2);
    txt(label,x,dy,27,seen?ink:cream,'bold','center',width-18);
    zone('t6:'+id,x-w/2,y-h/2,w,h);
  }
  function bar(title){
    box(26,22,Math.min(990,title.length*18+62),81,12,shade,gold,2);
    txt(title,56,62,32,cream,'book','left',930);
    ribbon('t6:pause',L('Pausa','Pause'),1360,65,215,82,false);
  }
  function footer(p,title,msg,confirm){
    bar(title);
    box(0,780,1500,220,0,'#061b27f7');
    line([38,781,1462,781],gold,2);
    var words=wrap(U.trialMsg6?trialText6(U.trialMsg6):msg,86);
    words.forEach(function(s,i){txt(s,750,836+(i-(words.length-1)/2)*33,29,U.trialMsg6?gold:cream,'normal','center',1420);});
    ribbon('t6:back',L('Cortile','Yard'),166,933,268,83,false);
    ribbon('t6:hint',L('Indizio','Hint')+'  '+p.help+'/3',472,933,290,83,false);
    ribbon('t6:reset',L('Riprova','Reset'),781,933,275,83,false);
    if(confirm)ribbon('t6:ok',confirm,1210,933,511,83,true);
  }
  function bier(p){
    scenePic('morto743');
    person('aila',276,761,428,1);
    // At the foot of the bier Einar can turn from the body to the
    // table without standing on either of them or hiding the clasp.
    actBody('einar',943,771,459,p.focus===1?1:-1,0,false,false,actorSeed('einar'),p.focus===1);
    hot('letter',L('Il messo','The messenger'),589,478,616,306,p.seen&1,597);
    hot('cloak',L('Fibbia','Buckle'),1193,512,238,233,p.seen&2,597);
    if(p.seen&2)marks801.buckle();
    zone('t6:back',35,153,213,527);
    var msg=!p.seen?L('Aila si ferma accanto alla porta. Guardiamo il morto e i suoi oggetti senza toccarli.','Aila stops by the door. We examine the body and his belongings without touching them.'):
      p.seen===1?L('Il lenzuolo copre il morto. A destra della lampada vedo un riflesso sul panno.','The body lies under a sheet. Something glints on the cloth to the right of the lamp.'):
      p.seen===2?L('Copio le nove incisioni sulla cera senza toccare il bronzo. Ora osservo il morto.','I copy nine cuts into wax without touching the bronze. I need to examine the body.'):
      L('Il settimo dei nove segni è capovolto. Finisco di copiarli e lascio la stanza. Il mattino seguente Runa mi chiede di liberare il tavolo.','The seventh of the nine marks is upside down. I finish copying them and leave the room. Next morning Runa asks me to clear the table.');
    footer(p,L('La sera  ·  Stanza del messo','Evening  ·  Messenger’s room'),msg,room.ready(p)&&L('Al mattino · Libera il tavolo','Next morning · Clear table'));
  }
  function vision(p){
    // Three fragments, all taken from the chapter's paintings. The Echo
    // cannot identify the original owner or tell Einar where he arrived.
    if(p.seen===7)return yard(p);
    scenePic('morto743');box(0,0,1500,1000,0,'#071e33c9');
    var cuts=[[34,6],[634,6],[34,606]];
    echo.points.forEach(function(q,i){
      var src=cuts[i],x=270+480*i,y=409,done=!!(p.seen&(1<<i));
      box(x-216,y-237,432,474,12,'#071926',p.focus===i?gold:'#a9c5ca',p.focus===i?6:2);
      draw('save');draw('clip',x-210,y-231,420,462,9);
      draw('img','indizi743',x-210,y-231,420,462,src[0],src[1],532,588);
      box(x-210,y-231,420,462,0,done?'#102b4420':'#15345961');draw('restore');
      hot('p'+i,caseValue(q[3]),x,y+32,430,569,done,699);
    });
    var msg=p.focus<0?L('La fibbia scivola dal panno. La afferro. Il bronzo si fa gelido e la stanza scompare. Che cosa sento?','The buckle slips off the cloth. I catch it. The bronze turns icy and the room fades away. What can I sense?'):caseValue(echo.points[p.focus][4]);
    footer(p,L('Mattino  ·  Eco della fibbia','Morning  ·  Buckle Echo'),msg,false);
  }
  function detail(key,x,y,w,h,src){
    box(x-3,y-3,w+6,h+6,11,shade,gold,2);
    draw('save');draw('clip',x,y,w,h,9);
    draw('img',key+'_i745',x,y,w,h,src[0],src[1],src[2],src[3]);
    draw('restore');
  }
  function yard(p){
    // Retain every Echo fragment, including the last one selected. The
    // boy can review them in any order before stepping into the stable.
    box(0,0,1500,1000,0,ink);
    detail('guanto',32,127,933,622,[0,0,900,600]);
    echo.points.forEach(function(q,i){
      var y=228+206*i,src=[[34,6],[634,6],[34,606]][i];
      box(994,y-87,473,175,10,shade,p.focus===i?gold:'#a9c5ca',p.focus===i?4:2);
      draw('img','indizi743',1006,y-78,152,156,src[0],src[1],532,548);
      txt(caseValue(q[3]),1307,y,30,p.focus===i?gold:cream,'bold','center',276);
      zone('t6:p'+i,994,y-87,473,175);
    });
    zone('t6:ok',826,217,137,385);
    var msg=caseValue(echo.points[p.focus][4])+' '+L('L’Eco svanisce. In cortile Sigurd mi presta il guanto. Che cosa diranno i ferri del cavallo?',
      'The Echo fades. In the yard Sigurd lends me his glove. What will the horseshoes tell me?');
    footer(p,L('Dopo l’Eco  ·  Cortile','After the Echo  ·  Yard'),msg,L('Vai alle stalle','Go to the stables'));
  }
  function stables(p){
    var ready=horse.ready(p),close=p.seen&&p.focus<0;
    if(ready){
      box(0,0,1500,1000,0,ink);
      draw('save');draw('clip',0,0,362,780,0);scenePic('stalla743');draw('restore');
      // Show what approaching from the left actually allowed Einar to
      // see: the horse accepted the glove, and he can now lift its hoof.
      detail('muso',390,155,533,536,[142,0,596,600]);
      detail('zoccolo',939,155,532,536,[150,0,596,600]);
    }else{
      scenePic('stalla743');
      if(close){
        detail('redini',26,162,528,352,[0,0,900,600]);
        zone('t6:rein',26,162,528,352);
      }else{
        actBody('einar',p.focus===1?737:310,768,482,1,0,false,false,actorSeed('einar'),p.focus===1);
      }
      hot('rein',L('Redini','Reins'),986,493,235,423,!!p.seen,676);
      hot('right',L('La sua destra','Its right'),701,445,287,533,p.focus===1,218);
      hot('left',L('La sua sinistra','Its left'),1285,434,322,556,false,218);
    }
    var msg=ready?
      L('Annusa il guanto. Sollevo lo zoccolo anteriore sinistro. Il bordo esterno del ferro è consumato. Copio sulla cera la posizione dei chiodi.',
        'It sniffs my glove. I lift its left forehoof. The outside edge of the shoe has worn thin. I copy the pattern of nails in wax.'):
      p.focus===1?L('Scatta verso il guanto. Ritraggo la mano. È da questa parte che morde. Devo passare dall’altro lato.',
        'It snaps at my glove. I pull back. This is the side it bites on. I need to try the other side.'):
      p.seen?L('La redine destra è piena di morsi. La sinistra è intatta. Da che lato gli porgo il guanto? Il cavallo è di fronte a me.',
        'The right rein is covered in bite marks. The left one is unmarked. Which side should I offer the glove from? The horse is facing me.'):
      L('Se il messo è venuto da lontano, i ferri saranno consumati. Prima di avvicinarmi guardo le redini. Il cavallo ha quasi reciso una delle due.',
        'If the messenger came a long way, the shoes will be worn. Before I go any closer I check the reins. The horse has almost bitten through one.');
    zone('t6:'+(ready?'ok':'back'),55,close?531:169,326,close?207:569);
    if(ready){
      box(78,425,280,60,10,shade,gold,2);
      txt(L('Da Runa','To Runa'),218,455,29,cream,'book');
    }
    footer(p,L('Stalle  ·  I ferri del cavallo','Stables  ·  The horseshoes'),msg,ready&&L('Torna da Runa','Go back to Runa'));
  }
  var panels=trialDraw6;
  trialDraw6=function(){
    if(U.panel!=='trial6'||U.trial6!=='c02s0')return panels();
    var p=S.trials6.c02s0;
    [bier,vision,stables][p.index](p);
    return true;
  };

  var notes=fieldNotes6;
  fieldNotes6=function(){
    var rows=notes();
    if(S.id==='c02'&&f('c02s0'))rows.unshift({
      title:L('Il ferro anteriore sinistro','Left front horseshoe'),
      body:L('Il bordo esterno è consumato. Un viaggio lungo. I chiodi sono rari da noi, ma non dicono da dove sia partito.','The outer edge is worn down. A long journey. Those nails are rare here, but they cannot tell us where the horse set out.')
    });
    return rows;
  };
})();
