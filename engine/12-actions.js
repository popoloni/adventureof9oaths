// Contextual actions are available after holding on a particular target.
// No timer is used to distinguish two taps. A tap never executes a second verb.
function bilingual(it,en){return S.lang==='en'?en:it;}
function astridRoom(){return book.volume===4&&S.id==='c07'&&!f('c07s4');}
function leifRoom(){return book.volume===6&&S.id==='c04'&&!f('c04s3');}
function actionPrompt(a){
  if(astridRoom())return 'La malta è friabile. Con le unghie non riesco a sollevarla.';
  if(leifRoom())return 'Il giunto è troppo largo. Devo far combaciare i pezzi.';
  return 'Qui manca qualcosa. Guardo meglio il punto di contatto.';
}
function earlyResponse(a,label){
  if(astridRoom()&&a&&a.flag==='c07s4')return tr(actionPrompt(a));
  if(leifRoom()&&a&&a.flag==='c04s3')return tr(actionPrompt(a));
  if(S.assist==='story')return tr(label)+'  ·  '+tr('Prima')+' '+tr(task()[1]);
  return tr(label)+'  ·  '+tr('Mi manca ancora un elemento.');
}
function responseFor(q,k){
  var tag=S.id+'/'+k+'/'+q.id,attempts=S.attempts||(S.attempts={});
  attempts[tag]=Math.min(3,(attempts[tag]||0)+1);
  var again=attempts[tag]>1;
  if(leifRoom()&&q.id==='c04s3'&&k==='itemc04s1'){
    soundCue('hollow');
    return again?'La punta è liscia. Se la sagomo, farà presa.':'Entra, ma balla ancora. Devo cambiarne la forma.';
  }
  if(leifRoom()&&k==='itemc04s0'&&q.id==='c04s3')return 'Se allargo ancora il foro peggioro la situazione.';
  if(astridRoom()&&k==='itemc07s3')return 'Qui il ferro graffierebbe soltanto la pietra.';
  var kind=typeof storyIcons!=='undefined'?storyIcons[k]:k;
  if(q.actor&&(kind==='lettera'||kind==='carta'))return 'Meglio verificare il destinatario prima di affidargli il foglio.';
  if(kind==='corda')return 'La corda scivola via. Non c’è un punto di presa.';
  if(kind==='lama')return 'Rischio solo di rovinare il filo.';
  if(typeof collectAttempt==='function')collectAttempt(S.id,k,q.id,attempts[tag],unusable(k));
  return again?'Provo un altro punto o un altro strumento.':unusable(k);
}
function optionsFor(q){
  if(!q||q.loose)return [];
  var a=q.entry,kind=a&&typeof storyIcons!=='undefined'?storyIcons[a.take||a.need]:q.need;
  if(astridRoom()&&q.id==='c07s4')return [
    ['Bussa','Qui è sordo. Un palmo più in là il suono cambia.','hollow'],
    ['Esamina la fessura','La crepa si interrompe all’altezza del ferro nuovo.']];
  if(leifRoom()&&q.id==='c04s3')return [
    ['Prova il giunto','La gamba gira nella sua sede. Sul bordo è rimasta polvere di legno.','stone'],
    ['Chiedi a Lifolf','Lifolf mi mostra la punta consunta. «Togli poco legno alla volta.»']];
  if(leifRoom()&&q.id==='lifolf')return [optionsFor({id:'c04s3'})[1]];
  if(q.actor)return [['Osserva','Seguo il suo sguardo prima di parlare.']];
  if(kind==='lettera'||kind==='carta'||kind==='sigillo')return [
    ['Esamina i bordi','La piega e il sigillo possono raccontare due storie diverse.']];
  if(kind==='corda'||q.id==='boa'||q.id==='palo')return [
    ['Osserva la tensione','Il punto fisso e ciò che si muove non coincidono.']];
  if(kind==='fuoco'||q.id==='lume')return [
    ['Scherma la luce','Con la mano davanti alla fiamma distinguo meglio i rilievi.']];
  return [];
}
function focusActions(x,y){
  U.context=hits(x,y).filter(function(q){return optionsFor(q).length;}).map(function(q){return q.id;});
}
function actionChoices(){
  if(!U.context||!U.context.length||U.walk||U.reach||U.selected)return [];
  var list=[];
  places().forEach(function(q){
    if(!U.context.includes(q.id))return;
    optionsFor(q).forEach(function(pair){
      list.push({target:q.id,title:tr(q.title)+' · '+tr(pair[0]),response:pair[1],sound:pair[2]});
    });
  });
  return list;
}
function actionControl(){
  if(actionChoices().length)ribbon('actions','Altre azioni',1194,182,367,79);
}
function actionPanel(){
  paper();txt('Altre azioni',750,164,50,ink,'book');
  if(astridRoom()&&U.context&&U.context.includes('c07s4')&&actionChoices().length<=3){
    box(394,598,712,220,15,'#d7c8a9','#9b774f',3);
    box(397,634,706,37,5,'#89512f','#593522',2);
    line([415,645,609,651,769,642,1035,652],'#c8915c',3);
    [534,750,966].forEach(function(x,i){
      var y=i===2?695:729;
      oval(x+3,y+6,19,17,'#48392951');
      oval(x,y,17,16,i===2?'#687474':'#835839','#48362a',3);
      line([x-9,y-4,x-2,y-9,x+5,y-7],i===2?'#e1e3d6':'#b98958',4);
    });
    line([917,815,945,773,939,748,964,726,966,711],'#745849',4);
    line([941,750,907,738,902,722],'#a7886a',3);
  }
  actionChoices().slice(0,5).forEach(function(row,i){ribbon('verb:'+i,row.title,750,300+110*i,965,87);});
}
function performVerb(i){
  var row=actionChoices()[i];U.context=null;panel('');
  if(!row)return;
  if(row.sound)soundCue(row.sound);
  mark('observe.'+S.id+'.'+row.target+'.'+i,row.response);
  say('n>'+row.response);
}
function assistTitle(){
  return tr({classic:'Classica',story:'Narrativa',adventure:'Avventura'}[S.assist]);
}
function objective(){
 if(S.assist==='classic')return tr('Taccuino');
 if(astridRoom())return tr('Che cosa è cambiato in questa stanza?');
 if(leifRoom())return tr('Come rendere stabile lo sgabello?');
 if(S.assist==='story')return tr(task()[1]);
 var question={
  '1:prova':['Da che parte porta la marea?','Which way does the tide run?'],
  '1:fuori':['Quanto spazio c’è dietro la parete?','How much space lies behind the wall?'],
  '1:giunto':['Che cosa nasconde la muratura?','What is hidden inside the wall?'],
  '2:c01':['Dove spinge la corrente?','Which way is the current pulling?'],
  '3:c09':['Dove porta il messaggio di Astrid?','Where does Astrid’s message lead?'],
  '3:c16':['Che cosa unisce le copie?','What connects the copies?'],
  '4:c08':['Le carte raccontano lo stesso viaggio?','Do both maps show the same journey?'],
  '4:c09':['Le due fonti sono indipendenti?','Are the two sources independent?'],
  '5:c05':['Che cosa è cambiato nella canzone?','What changed in the song?'],
  '5:c08':['Il grano basterà per tutti?','Is there enough grain for everyone?'],
  '6:c11':['Di chi era davvero la fibbia?','Who really owned the buckle?'],
  '7:c00':['Chi ha portato il messaggio?','Who carried the message?'],
  '7:c07':['Quando è stata impressa la cera?','When was the wax stamped?']
 }[book.volume+':'+S.id];
 if(question)return bilingual(question[0],question[1]);
 return tr(book.series?titles[page().ch][1]:task()[1]);
}
function advice(level){
  if(openPuzzle()&&typeof puzzleAdvice==='function')return puzzleAdvice(level);
  var a=book.series&&currentStep(),keys=a?(a.pair||[a.need]):S.loose.map(function(p){return p.key;});
  if(astridRoom())keys=['itemc07s3'];
  if(leifRoom())keys=f('c04s2')?['itemc04s2']:['itemc04s0','itemc04s1'];
  var k=keys.find(function(key){return key&&onGround(key);});
  if(k){
    var p=onGround(k);
    return tr(labels[k])+' · '+tr(p.x<510?'A terra a sinistra.':p.x>990?'A terra a destra.':'A terra al centro.');
  }
  if(typeof caseStashed==='function'&&S.inquiry&&caseStashed('corda'))
    return tr('Corda a nodi')+' · '+casePlaceName(caseStashed('corda'));
  if(astridRoom())return tr(['Quale parte della parete è stata rifatta?',
    'Confronta l’intonaco e l’altezza dei chiodi vicino alla mensola.',
    'Usa il coltello di Svan sotto il terzo chiodo.'][level-1]);
  if(leifRoom())return tr(['Quale pezzo si muove quando ti siedi?',
    'Il legno consumato non fa più presa. Cerca un bordo da sagomare.',
    f('c04s2')?'Metti il piolo rifatto nel giunto.':'Prendi piolo e coltello, uniscili nella borsa e inserisci il piolo rifatto.'][level-1]);
  if(level===3)return tr(hint());
  if(level===2)return tr(task()[1]);
  if(a){
    if(a.actor)return tr('Qualcuno qui potrebbe saperne di più.');
    if(a.need||a.pair)return tr('Cerca un legame fra la borsa e la scena.');
    if(a.kind==='=')return tr('Confronta le ultime testimonianze.');
    var point=objectPoint(a);
    return tr(point[0]<510?'Osserva il lato sinistro.':point[0]>990?'Osserva il lato destro.':'Osserva il centro della scena.');
  }
  return tr('Rileggi le ultime battute e osserva cosa è cambiato.');
}
function assistPage(){
  var level=U.hintLevel||0;
  var goal=objective();
  if(goal===tr(titles[page().ch][1]))goal=tr(titles[page().ch][0])+'   ·   '+names[heroId()];
  txt(goal,750,267,39,ink,'book','center',1000);
  var done=page().tasks.filter(function(row){return row[0]&&f(row[0]);}).slice(-3);
  done.forEach(function(row,j){checkMark(242,354+50*j);txt(row[1],303,354+50*j,30,'#34604c','book','left',930);});
  if(level)wrap(advice(level),57).slice(0,3).forEach(function(l,j){txt(l,750,534+j*40,32,'#7e3023','normal','center',1060);});
  else txt(tr('Aiuti su richiesta')+'   ·   '+assistTitle(),750,561,31,'#633b24','italic');
  if(level<3)ribbon('hint',S.assist==='story'||level===2?'Soluzione':level===1?'Secondo indizio':'Un indizio',750,698,437,80);
  else ribbon('hideHint','Nascondi',750,698,437,80);
  ribbon('assist',assistTitle()+'  ↻',366,825,299,76);
}
