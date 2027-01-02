// II · The winter race. The crew are seated at their oars. The move to
// shore uses the same chapter/flags as 7.4.2, including mid-turn saves.
;(function(){
  var L=caseL, trText=casePhrase;
  function seated(){return S.id==='c01'&&!f('c01s3');}
  var taskText=[
    ['Scoglio e barche a dritta','Rock and boats to starboard'],
    ['Conta fra due creste','Count between crests'],
    ['Dai il segnale a Sigurd','Signal Sigurd'],
    ['Torna alla Casa delle Maree','Row back to the House of Tides'],
    ['Parla con Sigurd','Talk to Sigurd']
  ], tips=[
    ['Guarda a destra, dove la seconda barca si avvicina allo scoglio piatto.','Look to the right, where the second boat approaches the flat rock.'],
    ['Tocca le creste tra la nostra prua e il palo. Guarda quando smette di correre la schiuma.','Tap the crests between our bow and the post. Look for the moment the foam stops moving.'],
    ['Sigurd è a prua, vestito di blu. Aspetta il tuo segnale.','Sigurd is in blue at the bow. He is waiting for your signal.'],
    ['Tocca il tetto della Casa o la rimessa ai piedi della scala, oltre la baia.','Tap the roof of the House or the boathouse below the steps across the bay.'],
    ['Sigurd è ai piedi della passerella. Parlagli di suo padre.','Sigurd is at the foot of the walkway. Ask him about his father.']
  ];
  var chapter=scenes.c01,baseSetup=chapter.setup,goal=objective;
  storyData[1].steps.forEach(function(a,i){
    a.goal=chapter.tasks[i][1]=trText.apply(null,taskText[i]);
    a.hint=chapter.tasks[i][2]=trText.apply(null,tips[i]);
  });
  objective=function(){
    if(S.id!=='c01'||S.assist==='classic')return goal();
    if(S.assist==='story')return tr(task()[1]);
    return [L('Dove spinge la corrente?','Which way is the current pulling?'),
      L('Quando si placa la schiuma?','When does the foam settle?'),
      L('Sigurd aspetta il mio segnale','Sigurd needs my signal'),
      L('Di ritorno alla Casa delle Maree','Back to the House of Tides'),
      L('Perché Haldor ha esitato?','Why did Haldor hesitate?')][episode().steps.indexOf(currentStep())];
  };
  var seats={
    aila:[175,600,208,246],fionn:[360,621,146,224],einar:[535,624,176,207],
    yrsa:[708,610,152,214],sigurd:[876,619,173,220]
  };
  var asides={
    aila:trText('Tengo i tre gradi a sud. A te il momento della virata, Einar.','I’m holding three degrees south. You call the turn, Einar.'),
    fionn:trText('La seconda barca ci viene addosso da destra. Guarda il suo timone!','The second boat is closing on our right. Look at her rudder!'),
    einar:trText('Se guardo le onde invece del fondo della barca, forse tengo giù la colazione.','If I watch the waves instead of the bottom of the boat, I might keep my breakfast down.'),
    sigurd:trText('Occhi sullo scoglio, Einar. Da qui non vedo il lato est.','Watch the rock, Einar. I can’t see its east side from here.')
  };
  function spot(id,label,r,fn,step){
    h(id,label,r[0],r[1],r[2],r[3],fn);
    var q=building[building.length-1];q.overlay72=true;
    if(step)q.entry=step;
  }
  chapter.setup=function(){
    if(!seated())return baseSetup();
    var crew=episode(),steps=crew.steps;
    Object.keys(seats).forEach(function(id){
      var a=id==='yrsa'?crew.extras[0]:id==='sigurd'&&available(steps[2])?steps[2]:null;
      spot(id,names[id],seats[id],a?interactable(names[id],a,true):function(){
        if(id==='sigurd'&&f('c01s2'))note(L('Rientriamo! Punta alla Casa oltre la baia.','Home now! Aim for the House across the bay.'),2600);
        else say(id+'>'+asides[id]);
      });
    });
    function sea(i,rect){
      var a=steps[i];
      if(f(a.flag))return;
      spot(a.id,a.label,rect,available(a)?interactable(a.goal,a,true):function(){
        note(i===3?L('Prima del ritorno dobbiamo doppiare il palo.','We have to round the post before heading home.'):
          L('Prima guarda come vira la barca a destra dello scoglio.','Watch the turn of the boat to the right of the rock first.'),2700);
      },a);
    }
    sea(0,[1240,456,520,260]);
    sea(1,f('c01s0')?[1232,554,536,443]:[1248,689,465,183]);
    sea(3,[810,216,391,225]);
  };
  var look=inspect;
  inspect=function(x,y){
    if(seated()&&!hits(x,y).length){
      note(L('Resto al remo. ','I stay at my oar. ')+tr(task()[1]),1900);return;
    }
    return look(x,y);
  };

  // Each image has its own exposed water. The pier only exposes a slim
  // band above the planks and a little water between the two supports.
  var weatherAt=atmosphere;
  atmosphere=function(front){
    if(S.id!=='c01')return weatherAt(front);
    if(front||S.still6)return;
    var time=(U.perform||0)*.001;
    var bands=seated()?[[0,357,905,102],[1169,620,322,195]]:[[550,397,447,17],[547,504,374,27]];
    bands.forEach(function(b,j){
      draw('save');draw('clip',b[0],b[1],b[2],b[3],0);
      for(var i=0;i<6;i++){
        var p=(time*.38+i*.371+j*.17)%1;
        var x=b[0]+b[2]*((i*.41+.14*p)%1),y=b[1]+b[3]*(.2+.65*p);
        var w=(10+i*3)*Math.sin(Math.PI*p);
        line([x-w,y+1,x-w*.4,y-1,x,y,x+w*.4,y-1,x+w,y+1],'#eefaff60',1.8);
      }
      draw('restore');
    });
  };
  atmosphere.cueFor=weatherAt.cueFor;
  var stage=scenery,room=drawRoom,story=storyDraw6;
  drawRoom=function(id,ch,flags){
    if(id==='nave'&&(ch===undefined?seated():ch===1&&!(flags||{}).c01s3))return scenePic('regata743');
    return room(id,ch,flags);
  };
  scenery=function(){
    if(!seated())return stage();
    scenePic('regata743');atmosphere(false);atmosphere(true);
    if(U.talk||U.choices||U.panel||S.assist==='classic')return;
    var t=S.still6?350:(U.perform||0)%3900;
    var target=places().find(function(q){return q.id===currentStep().id;});
    if(target&&t<1150){
      var x=target.mx,y=target.my;
      if(target.id==='sigurd'){x+=56;y-=69;}
      if(target.id==='c01s1'){x=1278;y=618;}
      star(x,y,15*Math.sin(t*Math.PI/1150),'#ffedb9');
    }
  };
  var stages=['cresta743','riflusso743','cavo743'];
  function captioned(pic,offset){
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);draw('move',0,-offset);
    scenePic(pic);draw('restore');box(0,750,1500,3,0,gold);return true;
  }
  storyDraw6=function(){
    var d=U.talk;
    if(S.id!=='c01'||!d)return story();
    if(d.step74==='c01s3'&&!d.index)return captioned('vittoria743',45);
    if(seated()){
      if(d.step74==='c01s0')return captioned(stages[0],104);
      if(d.step74==='c01s1')return captioned(stages[2],127);
      return captioned('regata743',127);
    }
    return story();
  };

  // Keep the board registration and save schema. The three illustrations
  // share one camera, so the player can read the wake against a fixed post.
  var paintBoard=paintPuzzle,pressBoard=puzzleClick,advise=puzzleAdvice;
  puzzleAdvice=function(level){
    if(U.puzzle!=='race')return advise(level);
    return [L('Confronta la schiuma con lo scoglio.','Compare the foam with the rock.'),
      L('Aspetta che la corrente smetta di trascinare la schiuma.','Wait until the current stops carrying the foam.'),
      L('Prova la virata nel cavo, con lo scoglio scoperto.','Try turning in the trough with the rock exposed.')][clamp(level-1,0,2)];
  };
  paintPuzzle=function(){
    if(U.puzzle!=='race'||!openPuzzle())return paintBoard();
    var data=openPuzzle().data,p=data.phase||0,success=data.turn&&p===2;
    scenePic(stages[p]);
    box(0,0,1500,116,0,'#061927ee');
    ribbon('back',L('Torna','Back'),157,57,257,77);
    txt(L('La regata','The race'),339,55,43,cream,'book','left',266);
    txt([L('Cresta','Crest'),L('Discesa','Falling'),L('Cavo','Trough')][p],750,55,33,gold,'bold','center',440);
    ribbon('pz:pause',L('Pausa','Pause'),1315,57,280,77);
    box(0,710,1500,290,0,'#061927f2');box(0,710,1500,3,0,gold);
    var captions=[
      L('La cresta copre lo scoglio. La seconda barca sta già virando.','The crest hides the rock. The second boat is already turning.'),
      L('L’acqua scende. La schiuma corre ancora verso il palo.','The water falls. Foam still races towards the post.'),
      L('Si scopre la roccia. La schiuma è quasi ferma.','The rock is exposed. The foam is almost still.')
    ];
    var msg=success?L('La prua passerebbe a filo del palo. Devo avvertire Sigurd.','The bow would just clear the post. I must tell Sigurd.'):
      data.turn?L('Finiremmo oltre il palo come loro. Aspetto ancora.','We would overshoot like them. I’ll wait a little longer.'):captions[p];
    txt(msg,750,770,34,cream,'book','center',1370);
    txt(L('Osserva la corrente e prevedi il momento della virata.','Read the current and judge when to turn.'),750,824,26,'#a5d6cd','normal','center',1360);
    ribbon('pz:reset',L('Riprova','Reset'),185,918,290,88);
    ribbon('pz:wait',L('Aspetta','Wait'),536,918,320,88);
    ribbon('pz:turn',L('Prova la virata','Try a turn'),914,918,377,88);
    if(success)ribbon('pz:continue',L('Continua','Continue'),1300,918,315,88,true);
    else txt(L('In corso','In progress'),1302,918,30,gold,'bold','center',286);
  };
  puzzleClick=function(id){
    var p=openPuzzle();
    if(U.puzzle!=='race'||!p)return pressBoard(id);
    var d=p.data;
    if(id==='pz:pause')panel('menu','puzzle');
    else if(id==='pz:reset')p.data={};
    else if(id==='pz:wait'){d.phase=((d.phase||0)+1)%3;delete d.turn;}
    else if(id==='pz:turn')d.turn=1;
    else if(id==='pz:continue'&&d.turn&&d.phase===2){
      var target=resumeSpot(p.spot);
      if(!target||!puzzleBoards.race.canStart(target,p.item))return;
      p.done=true;p.open=false;U.pzFeedback=null;U.puzzle='';panel('');act(target,p.item);return;
    }else return pressBoard(id);
    save();
  };
})();
