// II, 7.4.5. The ambush is a new journey through a known landscape.
// Neither visiting a site nor recalling a painting is a story action.
;(function(){
  var atlas=expeditions6,scout=atlas.areas.find(function(a){return a.id==='gola';});
  scout.on=function(c){return c===7;};
  var read=scout.description7;
  scout.description7=function(i){return read(i,7);};
  atlas.views.quercia745=[542,1152,852,328,367];
  var sites=scout.sites.slice();
  sites[0]=['Quercia~Oak','quercia745','legno','I dardi vengono dal ponte.~The bolts come from the bridge.'];
  function evidence(i){
    return [
      'Tre dardi sul lato che guarda il ponte. Dietro il tronco Fionn riesce a fasciare il ferito.~Three bolts on the side facing the bridge. In the lee of the tree Fionn can bind the man’s arm.',
      'Il sentiero si divide. A sinistra si scende al ponte. A monte, oltre la curva, il bosco ci copre.~The path forks. The left branch leads down to the bridge. Upstream beyond the bend the trees give us cover.',
      'I dardi attraversano il ponte per tutta la sua lunghezza. Il ferito sarebbe un bersaglio.~Bolts rake the entire length of the bridge. The wounded man would be a target.',
      'La croce è sulla riva asciutta. Se chi la toccò veniva dall’altra parte, aveva l’acqua alla sua destra.~The cross stands on dry ground. A traveller approaching from the other way had the stream on his right.',
      'Le foglie scendono verso il ponte. Per tenerci al riparo devo andare controcorrente.~Leaves drift towards the bridge. To stay under cover I must head upstream.',
      'Fra la radice e il salto c’è posto per uno. Serve qualcuno dall’altra parte per tirare su il ferito.~There is room for one between the root and the drop. Someone must be on the far side to help the wounded man up.'
    ][i];
  }
  var escape={
    id:'fuga',name:'Einar · Sotto tiro~Einar · Under fire',
    on:function(c){return c===8&&!f('c08s3');},start:scout.start,sites:sites,
    edges:'01 12 13 14 25 34 45',proof:[0,2],here:1,
    quest:'Dove possiamo far passare il ferito al riparo dai dardi?~Where can we take the wounded man out of range?',
    ask:'Dalla quercia vedo il ponte. Quale via ci offre riparo?~I can see the bridge from the oak. Which route gives us cover?',
    answers:['Risalgo il torrente al coperto.~Go upstream under cover.','Taglio per il ponte.~Take the bridge.'],right:true,
    retry:'Guarda da che parte i dardi sono entrati nel tronco.~Look which side of the tree the bolts struck.',
    result:'Risalgo il torrente. Alla curva cerco il passaggio sotto la radice.~I head upstream. At the bend I look for a gap under the root.',
    description7:evidence,returned:evidence,icon7:scout.icon7,
    landmark744:function(i){
      return i?scout.landmark744(i):{id:'quercia745',x:328,y:367,size:378,name:caseL('Dardi','Bolts')};
    },
    lock:function(e,c,d){if(e!=='01')return scout.lock(e,8,d);}
  };
  Object.defineProperty(escape,'actions',{get:function(){
    var d=S&&S.explore6&&S.explore6.paths.fuga;
    var where={c08s1:3,c08s2:1,c08s3:5};
    return Object.keys(where).filter(function(k){return !d||d.at===where[k];});
  }});
  atlas.areas.push(escape);

  // The actor and the object under the finger share the same projection.
  var height=actorHeight,body=bodyFor;
  actorHeight=function(id,y,room){
    var base=height(id,y,room);
    if(!S||!scenes[S.id])return base;
    var factor={c09:1.16,c14:1.47,c15:1.16}[S.id];
    if(room&&room!==S.room&&!['rovine744','cenere744','angolo744','banco744','reliquie745'].includes(room))return base;
    return factor?base*factor:base;
  };
  bodyFor=function(id,pose){
    if(id==='yrsa'&&S&&['c08','c09','c14','c15'].includes(S.id)&&pose!=='step'){
      return {image:S.id==='c08'&&!f('c08s4')?['tesa745',0,0,596,714]:['lutto745',0,0,301,716],sign:1};
    }
    return body(id,pose);
  };
  var pair=scenes.c14.setup;
  scenes.c14.setup=function(){
    pair();
    building.forEach(function(q){if(q.actor==='aila')q.stance72=[968,919];});
  };
  var cast8=scenes.c08.setup;
  scenes.c08.setup=function(){
    cast8();
    if(f('c08s3')&&!restoringChoice)
      building=building.filter(function(q){return q.actor!=='ketil'||S.resume&&[S.resume.walk,S.resume.reach].some(function(e){return e&&e.id===q.id;});});
  };

  function t(a,b){return [a,b];}
  function line(who,it,en){return who+'>'+casePhrase(it,en);}
  function goal(c,i,it,en,hint,tip){
    var step=storyData[c].steps[i];
    step.goal=casePhrase(it,en);step.hint=casePhrase(hint,tip);
    scenes[storyData[c].id].tasks[i]=[step.flag,step.goal,step.hint];
  }
  var ambush=storyData[8].steps;
  ambush[0].after=[
    line('ketil','A monte! Sul ponte siamo sotto tiro.','Upstream! They have the bridge covered.'),
    line('n','Fionn strappa una striscia al mantello e fascia il braccio di uno degli uomini di Svan. Un assalitore gli passa accanto.','Fionn tears a strip from his cloak and binds the arm of one of Svan’s men. An attacker passes close by.'),
    line('n','Tre tagli si incrociano sulla guaina di cuoio. Per un istante Fionn smette di stringere la benda.','Three cuts cross at the mouth of his leather scabbard. For a moment Fionn stops pulling the bandage tight.'),
    line('einar','Una croce sulla pietra. Se la tocco, forse l’Eco mi farà vedere il sentiero con gli occhi di chi è passato prima di noi.','A cross on the stone. If I touch it, the Echo may show me the path through the eyes of someone who came this way before us.')
  ].join('|');
  ambush[4].after=ambush[4].after.split('|').slice(0,6).concat([
    // Einar knows nothing of the note. He only sees a closing hand.
    line('n','Dietro la casa trovo Fionn. Chiude le dita su una pedina d’osso.','I find Fionn behind the house. He closes his fingers over a bone playing piece.'),
    line('einar','Cos’è?','What is it?'),
    line('fionn','Un debito di gioco.','A gambling debt.'),
    line('n','Gli tremano le mani. «Non adesso.» Torno dentro e lo lascio solo.','His hands are shaking. “Not now.” I go back inside and leave him alone.'),
    line('fionn','Tre tagli. Come sulla guaina.','Three cuts. Like the ones on the scabbard.')
  ]).join('|');
  var letters=storyData[14].steps;
  storyData[14].extras[0].label=casePhrase('Cera di Aila','Aila’s wax tablet');
  letters[0].after+='|'+line('aila','Hai ancora le lettere?','Do you still have the letters?')+'|'+
    line('fionn','No. Ricordo a chi le ho mandate. Ricordo anche cosa dicevano.','No. I remember who I sent them to. I remember what they said, too.')+'|'+
    line('aila','Allora dammi quei ciottoli, a sinistra della panca. Uno per ogni rapporto. Vediamo cosa poteva ricavarne tuo padre.','Then give me those pebbles to the left of the bench. One for each report. Let’s see what your father could have learned.');
  goal(14,1,'Prendi un sasso per ogni rapporto','Take one pebble for each report','Raccogli i ciottoli ai piedi del muro, a sinistra della panca.','Gather the pebbles by the wall, left of the bench.');
  letters[1].after=[line('aila','Comincia dalla prima lettera.','Start with the first letter.'),
    line('fionn','La Casa. Le famiglie. Svan e i porti…','The House. The families. Svan and the ports…'),
    line('aila','Mettili in fila sulla panca, in ordine di spedizione.','Line them up on the bench in the order you sent them.')].join('|');
  letters[3].after=[
    line('fionn','Il mercante mi ha dato questa pedina. Dentro c’era la richiesta di Niall, mio padre. Ho bruciato il foglio.','The merchant gave me this piece. Inside was a request from Niall, my father. I burned the note.'),
    line('fionn','Mentre fasciavo il ferito ho visto la guaina di un aggressore. Guarda i tre tagli.','As I bound the man’s arm I saw an attacker’s scabbard. Look at the three cuts.'),
    line('fionn','Sono gli stessi. Cormac usa questo segno.','They match. Cormac uses this mark.')
  ].join('|');
  goal(14,4,'Mostra il segno ad Aila','Show Aila the mark','Scegli la pedina nella borsa e tocca Aila.','Select the playing piece in the bag and touch Aila.');
  var echo=trialsByStep6.c15s1.pages;
  echo[0].title=t('Prima di toccare la lama','Before touching the blade');
  echo[0].question=t('Tocca un dettaglio, poi la sua fonte. Che cosa diceva Yrsa? Che cosa aggiunge il testo?','Tap a detail and then its source. What did Yrsa say? What did the text add?');
  echo[0].to=[t('Testo più tardo','Later text'),t('Racconto di Yrsa','Yrsa’s account')];
  echo[0].tokens[1][1]=t('Il punto della ferita','Where he was wounded');
  echo[0].tokens[1][2]=t('Yrsa ha detto che fu ferito. Soltanto il testo più tardo precisa «al fianco».','Yrsa said he was wounded. Only the later text specifies “in the side”.');
  echo[1].question=t('Sfiora i tre ricordi. In quale fuoco senti piangere? Chi alza la lama dopo?','Touch the three memories. At which fire do you hear crying? Who lifts the blade next?');
  echo[1].points[1][3]=t('La lama si alza','The blade rises');
  echo[1].points[2][3]=t('Il vecchio','The old man');
  goal(15,3,'Verifica i due fuochi sul registro','Check both fires against the records','Sul leggio a destra, ricostruisci l’ordine dei ricordi e confrontali con le due carte.','At the stand on the right, recall the order of the memories and compare them with both records.');
  var docs=trialsByStep6.c15s3.pages[0];
  docs.question=t('Scegli i due fuochi nell’ordine dell’Eco. Poi apri inventario e nota.','Select both fires in the order of the Echo. Then open the inventory and the note.');
  var dig=trialsByStep6.c09s5.pages[0],captions=dig.caption;
  dig.question=t('Segui il rivolo fino alla curva, poi usa il coltello per scoprire che cosa lo devia.','Follow the streamlet to the bend, then use the knife to uncover what diverts it.');
  dig.hints=[t('Il rivolo piega a gomito in basso, al centro.','The streamlet bends near the bottom centre.'),
    t('Tocca la curva nell’erba o scegli «Segui la svolta».','Touch the bend in the grass or choose “Trace the bend”.'),
    t('Quando compare il coltello, tocca la punta per scavare.','When the knife appears, tap its tip to dig.')];
  dig.caption=function(p){
    return p.focus===1?t('La punta incontra qualcosa di duro. Tocca la lama per sollevare la zolla.','The point meets something hard. Tap the blade to lift the turf.'):
      p.focus<0?t('L’acqua corre lungo il muro sepolto. Dove cambia direzione?','Water runs along the buried wall. Where does it change direction?'):captions(p);
  };
  // Touching the pictured bend and the labelled control dispatch the same
  // trial event. Do not change any saved cursor or automatically confirm.
  var digTap=dig.tap;
  dig.tap=function(p,id){return digTap(p,id==='bend'?'align':id==='tip'?'dig':id);};
  dig.draw=function(p,b){
    var found=p.focus===2,aim=p.focus===1;
    draw('save');draw('clip',56,251,860,412,16);
    draw('img',found?'scavo745':'angolo744',56,251,860,412,0,found?80:118,900,431);
    if(!found){
      if(aim){
        draw('save');draw('move',488,549);draw('turn',.74);
        draw('img','ferro745',-20,-240,40,248);draw('restore');
        zone('t6:tip',425,330,298,291);
      }else zone('t6:bend',362,442,207,185);
    }
    draw('restore');
    b('align',t('Segui la svolta','Trace the bend'),1183,312,473,aim||found);
    b('straight',t('Prosegui diritto','Continue straight'),1183,453,473,p.focus===0);
    b('dig',t('Solleva la zolla','Lift the turf'),1183,594,473,found);
  };
  // Once-only framing during the ambush. A stationary character never
  // bobs. Pausing motion leaves the entire action in the illustration.
  var activeTalk,beat,since;
  function show(key,top,approach){
    var clock=U.perform||0;
    if(activeTalk!==U.talk||beat!==U.talk.index){activeTalk=U.talk;beat=U.talk.index;since=clock;}
    var progress=approach&&!S.still6?1-Math.pow(1-clamp((clock-since)/860,0,1),3):0;
    var zoom=1+.075*progress;
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);
    draw('img',key,0,0,1500,750,progress*41,(top===undefined?74:top)+progress*32,900/zoom,450/zoom);
    draw('restore');box(0,750,1500,3,0,gold);return true;
  }
  function compare(){
    box(0,0,1500,1000,0,'#071926');
    draw('img','guaina745',0,0,748,750,359,73,481,482);
    draw('img','pedone_v745',752,0,748,750,190,40,538,539);
    box(748,0,4,750,0,gold);box(0,750,1500,3,0,gold);return true;
  }
  var previous=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;
    if(!d)return previous();
    var k=d.step74||d.storyKey6,j=d.index;
    if(!k&&episode().intro.split('|')[0]===d.lines[0].join('>'))k=S.id;
    switch(k){
      case 'c08':return j?show('sorpresa745',35,true):show('cintura745',76);
      case 'c08x0':return show('ordine745',123);
      case 'c08s0':
        if(j===1)return show('benda745',47,true);
        if(j===2)return show('guaina745',49);
        if(j===3)return show('croce744',9);
        break;
      case 'c08s3':return j===1?show('cintura745',53):j===2?show('ordine745',61):show('varco745',63);
      case 'c08s4':
        if(j===0)return show('lotta745',18,true);
        if(j===1)return show('addio745',26,true);
        if(j===3||j===4)return show('dolore745',35,j===3);
        if(j===5)return show('luttoCasa745',36);
        if(j===6)return compare();
        break;
      case 'c09':
        return show('tomba745',98);
      case 'c09wall':
        if(j===0)return show('soglia745',112);
        if(j===2)return show('tomba745',98); // unfinished 7.4.5 flashback
        break;
      case 'c09x0':return show('veglia745',120);
      case 'c09s5':if(!j)return show('scavo745',88);break;
      case 'c14':case 'c14x0':return show('lettere745',43);
      case 'c14s0':return j===5?show('memoria745',100):show('lettere745',44);
      case 'c14s1':return show('memoria745',98);
      case 'c14s2':return show('lettura745',114);
      case 'c14s3':return j===0?show('base_v745',98):j===1?show('guaina745',64):compare();
      case 'c14s4':if(j>=3&&j<=5)return show('rametti745',131);if(j<2)return show('serata745',71);break;
      case 'c15s3':case 'c15s4':return show('inventario745',80);
      case 'c15s5':if(j)return show('voce745',103);break;
    }
    return previous();
  };
})();
