// II · Keep each cut tied to the saved line. No new story flag or extra
// confirmation is needed to move between the yard, the bier and the stable.
;(function(){
  var wall=storyData[0],race=storyData[1],messenger=storyData[2];
  function lineAt(step,n,it,en){
    var a=step.after.split('|');
    a[n]=a[n].split('>')[0]+'>'+casePhrase(it,en);
    step.after=a.join('|');
  }

  lineAt(wall.steps[1],1,
    'Guarda quel blocco nel muro di sinistra, all’altezza del ginocchio. Porto la lampada laggiù.',
    'Look at that block in the left wall, at knee height. I’ll take the lamp over there.');
  lineAt(wall.steps[5],1,'La trave è troppo corta.','The beam is too short.');
  lineAt(wall.steps[5],5,
    'Con questa ci cade il tetto in testa. Prendiamo la trave più lunga e tagliamola al nodo.',
    'Use this one and the roof will fall on our heads. Let’s cut the longer beam at the knot.');
  lineAt(wall.steps[5],7,
    'La sera prima avevano scritto nomi e turni di guardia. Solo molto tempo dopo qualcuno avrebbe chiamato quel patto un Giuramento.',
    'The previous evening, they had written down names and watches. Only much later would anyone call their pact an Oath.');
  lineAt(wall.steps[5],8,
    'Mentre gli uomini sul tetto sistemano la nuova trave, al cancello comincia il primo turno. Passeranno secoli prima che cinque ragazzi delle Orcadi scoprano cosa accadde qui.',
    'As the men on the roof fit the new beam, the first watch begins at the gate. Centuries will pass before five young people from Orkney discover what happened here.');

  lineAt(race.steps[3],1,
    'A terra Runa ci fa mettere i remi al riparo. Sigurd sposta Koll al sicuro, poi gli lascia tirare la cima insieme a lui.',
    'Ashore, Runa has us put the oars away. Sigurd moves Koll out of harm’s way, then lets him help haul in the line.');
  lineAt(race.steps[4],3,
    'La seconda pietra manca il palo. Se Haldor non vuole dirmi perché mia madre cercava il Vallo, domani chiederò ad Aila di aiutarmi a frugare in archivio.',
    'The second stone misses the post. If Haldor won’t tell me why my mother was looking for the Wall, I’ll ask Aila to search the archives with me tomorrow.');

  lineAt(messenger.steps[0],0,
    'Torno da Runa nella stanza accanto alla cappella. Hanno portato via il morto. Le mostro come sono disposti i chiodi del ferro. Li ho copiati sulla cera.',
    'I go back to Runa in the room beside the chapel. They’ve taken the body away. I show her the pattern of nails in the shoe. I copied it in wax.');
  lineAt(messenger.steps[0],1,
    'Da noi si usano di rado chiodi così. Il ferro consumato dice che ha fatto molta strada, ma da dove? Dimmi cosa hai sentito quando hai preso la fibbia.',
    'We rarely use nails like those here. The worn shoe tells us he came a long way, but from where? Tell me what you sensed when you picked up the buckle.');
  lineAt(messenger.steps[1],1,
    'Del cavallo sappiamo che ha viaggiato a lungo. Ma la fibbia? Quanti l’hanno portata prima del messo?',
    'We know the horse travelled a long way. But the buckle? How many wore it before the messenger?');
  lineAt(messenger.steps[1],2,
    'Lifolf ha steso il mantello ad asciugare. In controluce vedo un punto nuovo sull’orlo. È caduto un ago, guarda sul pavimento.',
    'Lifolf spread the cloak out to dry. Against the light I can see a fresh stitch in the hem. A needle fell out. Look on the floor.');
  lineAt(messenger.steps[4],4,
    'Fanne due copie. Avvolgerò l’originale nel panno asciutto appena hai finito.',
    'Make two copies. I’ll wrap the original in the dry cloth when you finish.');
  lineAt(messenger.steps[5],0,
    'Quella sera porgo a Haldor una copia della striscia trovata nella fodera. Runa è presente, Sigurd no. La mano dello jarl si ferma alla seconda riga.',
    'That evening I give Haldor a copy of the strip we found in the lining. Runa is there, Sigurd isn’t. The jarl’s hand stops at the second line.');

  function plate(id,top){
    box(0,0,1500,1000,0,'#071926');
    draw('img',id+'_i745',0,0,1500,750,0,top,900,450);
    box(0,750,1500,3,0,gold);
    return true;
  }
  var original=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;
    if(!d)return original();
    var k=d.step74||d.storyKey6,j=d.index;
    switch(k){
      case 'c00s0': if(j===3)return plate('varco',50);break;
      case 'c00s5':
        if(j>=1&&j<=3)return plate('nodo',74);
        if(j===8)return plate('cortina',70);
        break;
      case 'c01s3':
        if(j===1)return plate('ormeggio',0);
        if(j>1&&j<8)return plate(j<6?'conti':'sguardo',27);
        break;
      case 'c01s4':
        if(j===2){
          plate('sguardo',27);
          box(22,20,439,60,8,shade,gold,1);
          txt(caseL('Nella stanza dei conti','In the accounts room'),241,50,29,gold,'book','center',418);
          return true;
        }
        break;
      case 'c02':
        // Earlier editions have a shorter introduction. Leave their
        // spoken lines, chapter album and cursor to the original handler.
        if(d.lines.length===8&&j===6)return plate('consegna',26);
        break;
      case 'c02s0': return plate('cera',44);
      case 'c02s3': return plate('orlo',79);
      case 'c02s4': return j<5?plate('lettura',28):plate('copie',77);
      case 'c02s5': return plate('copia',27);
    }
    return original();
  };
})();

// A player may interrupt the trial on the way to the horse. At that
// point use the stable gate on the LEFT, including when returning from
// the title. The same action ID resumes the existing trial and its clues.
;(function(){
  var visit=storyData[2].steps[0],job=scenes.c02.tasks[0];
  function stable(){
    return !!(S&&S.id==='c02'&&!f('c02s0')&&S.trials6&&S.trials6.c02s0&&S.trials6.c02s0.index===2);
  }
  function whenAway(target,k,away){
    var here=target[k];
    Object.defineProperty(target,k,{enumerable:true,configurable:true,get:function(){
      return stable()?away:here;
    }});
  }
  var goal=casePhrase('Torna al cavallo del messo','Return to the messenger’s horse'),
      hint=casePhrase('Tocca il varco di sinistra nel cortile. Dalle stalle potrai riprendere l’esame dei ferri.',
                      'Tap the left gateway in the yard. At the stables you can resume examining the horseshoes.'),
      stables=casePhrase('Alle stalle','To the stables');
  whenAway(visit,'label',stables);
  whenAway(visit,'goal',goal);whenAway(job,1,goal);
  whenAway(visit,'hint',hint);whenAway(job,2,hint);

  var place=placeObject;
  placeObject=function(a,live){
    if(a!==visit||!stable())return place(a,live);
    h(a.id,a.label,166,534,180,323,interactable(a.label,a,live),'');
    var q=building[building.length-1];
    q.entry=a;q.stance72=[173,823];
  };
  var propsBefore=icon,room=drawRoom;
  icon=function(k,x,y,w){
    if(k!=='corda'||!S||S.id!=='c02'||x!==574||y!==770||w!==106)return propsBefore(k,x,y,w);
    draw('img','strappo_i745',x-63,y-42,126,84);
  };
  drawRoom=function(id,ch,flags){
    if(id!=='stanza'||ch!==undefined||!stable())return room(id,ch,flags);
    scenePic('cortile');icon('corda',574,770,106);
    if(S.assist!=='classic'&&!U.talk&&!U.panel)badge(161,407,stables,269);
  };

  var house=expeditions6.areas.find(function(a){return a.id==='casa';});
  var old=house.description7;
  house.description7=house.returned=function(i,c,d){
    if(c===1&&i===3)return 'Nel legno del banco è rimasta la sagoma dei remi bagnati. Sigurd è ai piedi della passerella.~The damp oars left a trace on the wooden bench. Sigurd is at the foot of the walkway.';
    if(c===2&&i===4&&stable())return 'Ho copiato i nove segni della fibbia. Per vedere i ferri devo passare dal cortile e raggiungere le stalle.~I copied all nine marks on the buckle. To see the horseshoes I must cross the yard and reach the stables.';
    if(c===2&&i===2&&stable())return 'La redine destra è piena di morsi. La sinistra è intatta. Tocca «Esamina i ferri» per porgere il guanto.~The right rein is covered in bite marks. The left one is unmarked. Tap “Check the shoes” to offer the glove.';
    return old(i,c,d);
  };
})();
