// II · 7. A single piece, from the merchant's table to the fortress.
// Save keys, personal inventory, clue numbers and trial flags remain stable.
;(function(){
  var P=casePhrase,L=caseL,c=storyData[7],s=c.steps,door=c.extras[0];
  var piece='itemc07s0',slip='itemc07s2',oldIntro=c.intro;
  var chapter=scenes.c07;
  function taskAt(i,title,hint){
    var a=s[i];a.hint=hint;a.goal=title;chapter.tasks[i]=[a.flag,title,hint];
  }
  // Egil's story belongs before breakfast. It no longer replays when
  // Fionn is looking out for someone at the stable door that evening.
  var intro=c.intro.split('|');
  intro[0]='fionn>'+P('Dopo giorni di cammino ci fermiamo in una locanda. Prima di colazione Ketil racconta a Yrsa di Egil, che perse due dita per una cima tagliata troppo presto.',
    'After days on the road we stop at an inn. Before breakfast Ketil tells Yrsa about Egil, who lost two fingers to a line cut too soon.');
  intro.splice(1,0,'fionn>'+P('Yrsa ripete quel nome, senza farne una strofa. «Sei la cosa peggiore che abbia fatto», le dice suo padre. Poi la stringe così forte che lei smette di scherzare.',
    'Yrsa repeats his name without turning it into a verse. “You’re the worst thing I’ve ever done,” her father says. Then he hugs her so tight she stops joking.'));
  intro.push('fionn>'+P('Alla quinta tappa, nella locanda, un mercante mi chiede se gioco ancora a fidchell. Spinge una pedina d’osso fuori dalla scacchiera, verso di me.',
    'At our fifth stop a merchant at the inn asks if I still play fidchell. He slides a bone piece off the board towards me.'));
  chapter.intro=c.intro=intro.join('|');
  taskAt(0,P('Prendi la pedina fuori dalla scacchiera','Take the piece beside the board'),
    P('Sul tavolo, a destra della scacchiera, c’è una pedina chiara con un segno inciso. Tocca quella.',
      'Touch the pale piece with the carved mark on the table, just to the right of the board.'));
  s[0].after='fionn>'+P('Tre tratti incrociati. La base gira appena. Metto la pedina nella borsa prima che qualcuno se ne accorga.',
    'Three crossing strokes. The base turns a little. I slip the piece into my bag before anyone notices.')+
    '|fionn>'+P('Al tramonto porto la pedina nella stalla della locanda. La poso sul banco accanto alla tazza. Se svito la base qui, non finirà nella paglia.',
      'At dusk I take the piece into the stable behind the inn. I set it on the bench by the cup. If I unscrew the base here, it won’t fall into the straw.');
  taskAt(1,P('Svita la pedina sul banco','Open the piece on the bench'),
    P('Seleziona la pedina nella borsa e tocca la sua base sul banco a destra, accanto alla tazza.',
      'Select the piece in your bag and touch its base on the right-hand bench, beside the cup.'));
  s[1].label=P('Base della pedina','Base of the piece');
  s[1].after='fionn>'+P('Sotto la base filettata ritrovo i tre tratti. Nella pedina c’è un rotolino legato con un filo rosso.',
    'The same three strokes are cut into the threaded base. A little roll tied with red thread is hidden inside.');
  taskAt(2,P('Leggi il rotolino sul banco','Read the slip on the bench'),
    P('Tocca il rotolino col filo rosso che spunta dalla pedina sul banco a destra.',
      'Tap the slip tied with red thread sticking out of the piece on the right-hand bench.'));
  s[2].after='fionn>'+P('«La strada del figlio di Haldor interessa più di una casa». Riconosco la firma di Niall. Vuole la rotta di Sigurd.',
    '“More than one house takes an interest in Haldor’s son’s road.” I recognise Niall’s signature. He wants Sigurd’s route.')+
    '|fionn>'+P('Riavvito la base e rimetto la pedina nella borsa. Non voglio che qualcuno trovi il messaggio. Le braci sono ancora accese.',
      'I screw the base back on and put the piece in my bag. I don’t want anyone finding the note. The embers are still hot.');
  s[3].after+='|fionn>'+P('All’alba ripartiamo. La strada a sudovest è sorvegliata. Seguendo il consiglio dell’oste prendiamo il sentiero lungo il torrente.',
    'At dawn we leave. The southwest road is watched. On the innkeeper’s advice we take the path along the stream.');
  door.label=P('Uscita sul sentiero','Door to the trail');
  door.after='fionn>'+P('Dal sentiero non si vedono né il banco né le braci. Nessuno mi ha seguito. Posso lavorare qui dentro.',
    'Neither the bench nor the embers can be seen from the trail. No one followed me. I can work here in private.');
  var line=caseLine,checked='fionn>'+P('Ho controllato il sentiero. Nessuno in vista. Posso bruciare il foglietto prima di tornare dagli altri.',
    'I checked the trail. Nobody in sight. I can burn the note before going back to the others.');
  caseLine=function(a){
    return a===door&&f('c07s2')?checked:line(a);
  };
  var notes=fieldNotes6;
  fieldNotes6=function(){
    var pages=notes();
    if(S.id==='c07'&&f('c07s0')&&!f('c07s3')){
      var entry=pages.find(function(a){return a.title===L('La pedina di Fionn','Fionn’s piece');});
      if(entry)entry.body=f('c07s2')?
        L('Niall vuole la rotta di Sigurd. Ricorderò i tre tratti incrociati e brucerò solo il foglietto.',
          'Niall wants Sigurd’s route. I’ll remember the three crossing strokes and burn only the note.'):
        f('c07s1')?L('Tre incisioni anche sulla base. Nella cavità ho trovato un rotolino col filo rosso.',
          'The same three cuts mark the base. Inside I found a slip tied with red thread.'):
        L('Tre incisioni sul fianco. Posso svitare la base sul banco accanto alla tazza.',
          'Three cuts on the side. I can unscrew the base on the bench beside the cup.');
    }
    return pages;
  };
  var height=actorHeight;
  actorHeight=function(who,y,room){
    if(S&&S.id==='c07'&&who==='fionn'&&(!room||room==='stalle'||room==='stalla744'))
      return 472+(y-840)*.38;
    return height(who,y,room);
  };
  var prompt=actionPrompt;
  actionPrompt=function(a){
    if(a===s[1]||a===s[3])return a.hint;
    return prompt(a);
  };

  // The three incisions are in the painting. The silhouette is clipped
  // from that same image for the inventory, the board and later evidence.
  var bone=[451,25,472,28,497,38,512,50,529,75,535,95,537,112,533,134,524,154,511,170,511,175,521,181,522,193,513,205,
    507,212,513,230,530,261,549,300,564,341,574,381,575,408,569,428,574,439,573,452,579,470,577,487,565,501,544,512,
    514,519,479,524,422,524,379,518,353,511,333,500,324,486,324,461,329,452,328,434,334,424,327,398,326,366,336,320,
    350,286,372,251,391,218,394,206,386,195,388,183,400,175,386,153,376,133,371,106,375,82,387,58,402,43,425,31];
  var hollow=[32,169,39,133,59,101,94,77,122,67,156,68,185,76,216,104,235,114,287,113,332,125,364,143,402,179,428,214,
    433,255,449,281,494,300,557,330,566,342,562,393,547,425,517,444,432,408,411,408,436,451,407,459,393,421,375,445,365,442,
    394,388,332,368,303,385,275,382,236,362,202,333,176,302,157,256,127,245,105,240,73,226,52,209];
  function cut(name,points,cx,cy,x,y,z){
    draw('save');draw('move',x-z*cx,y-z*cy);draw('scale',z,z);
    draw('cut',points);draw('img',name,0,0,900,600);draw('restore');
  }
  var roll=[322,272,348,264,387,279,406,284,423,257,452,277,453,295,555,332,566,347,559,400,543,425,516,443,431,413,432,447,418,454,404,445,392,420,373,445,364,442,383,397,340,371,312,353,308,318];
  var nextIcon=icon;
  icon=function(k,x,y,w){
    if(k==='osso745'||k===piece||k==='itemc14s3')return cut('pedone_v745',bone,451,275,x,y,w/500);
    if(k===slip)return cut('base_v745',roll,433,356,x,y,w/259);
    return nextIcon(k,x,y,w);
  };
  var marks={
    c07s0:[826,685,161,188],
    c07s1:[1345,505,317,156,1016,842],
    c07s2:[1358,500,236,145,1016,842],
    c07s3:[1321,696,338,218,1010,900],
    c07x0:[886,417,284,425,736,846]
  };
  var point=objectPoint,place=placeObject;
  objectPoint=function(a){return marks[a.flag]?marks[a.flag].slice(0,2):point(a);};
  placeObject=function(a,live){
    var m=marks[a.flag];
    if(!m||restoringChoice)return place(a,live);
    var save=S.resume;
    var queued=save&&[save.walk,save.reach].some(function(entry){return entry&&entry.id===a.id;});
    if(!live&&!(a===door&&f('c07s0'))&&!queued)return;
    h(a.id,a.label,m[0],m[1],m[2],m[3],interactable(a.label,a,live||a===door),live?a.need:'');
    var q=building[building.length-1];q.entry=a;
    if(m.length===6)q.stance72=m.slice(4);
    else q.overlay72=true;
  };
  // The old magnified pawn overlapped the doorway. Keep a pending
  // disambiguation menu intact on upgrade without reviving that overlap.
  var restore=restoreChoice;
  restoreChoice=function(saved){
    restore(saved);
    if(U.choices||S.id!=='c07'||!saved.source||saved.source.kind!=='objects'||
       saved.title!=='Che cosa scegli?'||!Array.isArray(saved.anchor)||saved.anchor.length!==2||
       !saved.anchor.every(Number.isFinite)||!Array.isArray(saved.options)||saved.options.length!==3)return;
    var active=currentStep();
    if((active!==s[1]&&active!==s[2])||!available(active))return;
    var oldName=active===s[1]?'Base filettata':'Messaggio di N.';
    if(JSON.stringify(saved.options)!==JSON.stringify([[oldName,'0'],['Porta della stalla','1'],['Lascia stare','2']]))return;
    var first=resumeSpot(active.id),exit=resumeSpot(door.id);
    if(first&&exit){
      U.anchor=saved.anchor.slice();
      ask(saved.title,[[oldName,go.bind(null,first)],['Porta della stalla',go.bind(null,exit)],['Lascia stare',null]]);
      U.choices.source=saved.source;
    }
  };
  function table(){
    scenePic('scacchiera_v745');
    oval(821,750,51,10,'#30160690');
    icon('osso745',826,685,131);
  }
  function bench(loose){
    if(loose)return icon(slip,1358,500,91);
    oval(1346,517,88,10,'#3923189c');
    cut('base_v745',hollow,317,293,1326,481,.272);
  }
  function setPiece(){
    oval(1352,511,28,5,'#30160690');
    icon('osso745',1354,467,90);
  }
  var room=drawRoom;
  drawRoom=function(id,ch,flags){
    if((ch===undefined?page().ch:ch)!==7||id!==c.room)return room(id,ch,flags);
    var o=ch===undefined?S.flags:(flags||{});
    if(!o.c07s0)return table();
    scenePic('stalla744');
    if(o.c07s1&&!o.c07s2)bench(ch===undefined&&onGround(piece));
    else if(!o.c07s1&&(ch!==undefined||has(piece)))setPiece();
  };
  function frame(asset,offset,people,detail){
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);draw('move',0,-offset);
    if(asset)scenePic(asset);
    if(detail)detail();
    (people||[]).forEach(function(p){
      actBody(p[0],p[1],p[2],p[3],p[4],0,false,p[0]===voice(),actorSeed(p[0]),false);
    });
    draw('restore');box(0,750,1500,3,0,gold);return true;
  }
  function message(){
    txt(L('La strada del figlio di Haldor','More than one house takes an interest'),760,452,47,'#46260e','book','center',919);
    txt(L('interessa più di una casa.','in Haldor’s son’s road.'),760,523,47,'#46260e','book','center',929);
    txt('Niall',1100,661,52,'#64270e','book','center',238);
  }
  var story=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;
    if(!d||S.id!=='c07')return story();
    var k=d.step74||d.storyKey6,j=d.index;
    var first=d.lines[0].join('>');
    if(!k&&first===chapter.intro.split('|')[0])k='c07';
    if(first===oldIntro.split('|')[0]){
      if(!j)return frame('stalla744',186,[['ketil',720,878,504,1],['yrsa',1000,904,458,-1]]);
      return frame('oste_v745',162,j===1?[['fionn',472,841,377,1]]:
        [['fionn',533,910,423,1],[j===2?'aila':'einar',830,895,419,-1]]);
    }
    if(k==='c07x0'&&d.lines.length>1)return story();
    switch(k){
      case 'c07':
        if(j<2)return frame('stalla744',186,[['ketil',720,878,504,1],['yrsa',1000,904,458,-1]]);
        if(j===2)return frame('oste_v745',135,[['fionn',472,841,377,1]]);
        if(j===3||j===4)return frame('oste_v745',162,[['fionn',533,910,423,1],[j===3?'aila':'einar',830,895,419,-1]]);
        return frame('',53,[],table);
      case 'c07s0':return j===0?frame('pedone_v745',62):frame('stalla744',158,[['fionn',921,878,487,1]],setPiece);
      case 'c07x0':return frame('bosco_v745',124,[['fionn',525,817,441,1]]);
      case 'c07s1':return frame('base_v745',51);
      case 'c07s2':return j===0?frame('messaggio_v745',189,[],message):frame('stalla744',179,[['fionn',980,889,456,1]]);
      case 'c07s3':
        if(!j)return frame('fuoco_v745',155);
        if(j===1)return frame('oste_v745',159,[['fionn',495,896,421,1],['yrsa',802,894,416,-1]]);
        return frame('bivio744',179,[['fionn',806,870,410,-1],['einar',501,908,412,-1],['svan',1041,847,420,-1]]);
    }
    return story();
  };

  // Fionn scouts tomorrow's route. Preserve the observed sites used by
  // the gorge trial. The merchant stays in the inn, never in the stable.
  var route=expeditions6.areas.find(function(a){return a.id==='gola';});
  var desc=route.description7,oldPaint=route.paint;
  route.wants=route.wants||{};
  Object.defineProperty(route.wants,'fionn',{configurable:true,get:function(){
    if(f('c07s2'))return expeditions6.people.fionn;
    if(f('c07s0'))return 'Devo scoprire che cosa nasconde la pedina.~I need to find out what the piece conceals.';
    return 'L’oste ha avvertito Svan. Posso controllare il sentiero lungo il torrente.~The innkeeper warned Svan. I can scout the path by the stream.';
  }});
  route.description7=route.returned=function(i,ch,d){
    if(ch===7&&i===0&&!f('c07s0'))return 'Dalla stalla posso dare un’occhiata alla strada consigliata dall’oste. Il mercante mi aspetta nella locanda, al tavolo da gioco.~From the stable I can scout the innkeeper’s route. The merchant is waiting at the gaming table inside the inn.';
    if(ch===7&&i===0&&f('c07s0')&&!f('c07s1'))return 'Il banco sopra le braci è al riparo. Posso usare la pedina sul banco senza che mi vedano.~The bench above the embers is out of sight. I can use the piece there without anyone seeing.';
    if(ch===7&&i===0&&f('c07s1')&&!f('c07s2'))return 'Sul banco ho lasciato la pedina aperta. Devo ancora srotolare il messaggio.~I left the piece open on the bench. I still need to unroll the slip.';
    return desc(i,ch,d);
  };
  route.paint=function(i,ch,d){
    if(oldPaint)oldPaint(i,ch,d);
    if(i===0&&ch===7){
      if(f('c07s1')&&!f('c07s2'))bench(onGround(piece));
      if(!f('c07s1')&&has(piece))setPiece();
    }
  };
  var follow=Object.getOwnPropertyDescriptor(route,'actions').get;
  Object.defineProperty(route,'actions',{configurable:true,enumerable:true,get:function(){
    if(!S||S.id!=='c07')return follow?follow.call(route):[];
    var d=S.explore6&&S.explore6.paths&&S.explore6.paths.gola;
    return d&&d.at===0?['c07s2']:[];
  }});

  // Entering Explore with an item selected must not turn an action
  // on the bench or on the fire into a walk on the opposite path.
  function stableStep(){
    if(S.id!=='c07'||U.panel!=='explore6'||!U.explore6||U.explore6.question||U.explore6.say)return;
    var d=S.explore6.paths.gola;
    if(!d||d.at!==0||d.map||!f('c07s0'))return;
    var a=currentStep();
    if(available(a)&&(!a.need||U.selected===a.need&&has(a.need)))return a;
  }
  var look=exploreDraw6,tap=exploreTap6;
  exploreDraw6=function(){
    if(!look())return false;
    var a=stableStep();
    if(a){
      var v=marks[a.flag];
      zone('bench745',v[0]-v[2]/2,v[1]-v[3]/2,v[2],v[3]);
    }
    return true;
  };
  exploreTap6=function(id,x,y){
    if(id!=='bench745')return tap(id,x,y);
    var a=stableStep();
    if(a){
      tap('x6exit',x,y);
      U.selected=a.need||'';go(resumeSpot(a.id));
    }
    return true;
  };
})();

// II · 4. Sigurd lays out four folded tunics and takes two. The other
// two stay on the chest. Only the buckled scabbard leaves the wall.
;(function(){
  function clothes(taken){
    var z=.271;
    oval(1295,564,114,10,'#170c0780');
    draw('save');draw('move',1294-450*z,564-580*z);draw('scale',z,z);
    var top=taken?[96,387,205,381,308,378,416,374,770,376,802,373]:
      [92,379,78,353,82,316,99,289,78,268,75,242,100,182,117,154,127,111,
        166,49,188,38,274,31,332,11,387,30,492,34,568,11,618,30,680,33,
        723,50,746,90,777,141,799,198,815,247,814,268,800,285,814,303,
        823,348,808,372];
    draw('cut',top.concat([817,409,811,447,799,465,817,499,813,551,794,577,690,582,
      129,579,98,574,82,532,83,502,98,466,80,448,80,418]));
    draw('img','tuniche_v745',0,0,900,600);draw('restore');
  }
  function packed(){
    // Only the plank and a strip of floor behind the sword change.
    draw('save');draw('scale',5/3,5/3);
    draw('cut',[610,183,689,183,689,324,661,330,661,434,610,434]);
    draw('img','partenza_v745',0,0,900,600);draw('restore');
  }
  function detail(o){
    if(o.c04s2)packed();
    if(o.c04s0)clothes(o.c04s2);
  }
  var room=drawRoom,wardrobe=scenes.c04.setup;
  drawRoom=function(id,ch,flags){
    if((ch===undefined?page().ch:ch)!==4||id!==storyData[4].room)return room(id,ch,flags);
    scenePic('camera744');detail(ch===undefined?S.flags:(flags||{}));
  };
  scenes.c04.setup=function(){
    wardrobe();
    var d=S.resume,old=d&&[d.walk,d.reach].some(function(a){return a&&a.id==='c04x0';});
    if(f('c04s2')&&!restoringChoice&&!old)building=building.filter(function(q){return q.id!=='c04x0';});
    building.forEach(function(q){
      if(q.id==='c04s0'||q.id==='c04s2')q.stance72=[953,881];
    });
  };
  var home=expeditions6.areas.find(function(a){return a.id==='casa';}),earlier=home.paint;
  home.paint=function(i,ch,d){
    if(ch===4&&i===4)return detail(S.flags);
    if(earlier)earlier(i,ch,d);
  };
})();
