// 7.0 · F02. The queue is visible long before anyone counts supporters.
(function(){
  var routes=expeditions6.areas.find(function(a){return a.id==='voci';});
  routes.fromChapter7=13;
  routes.earlyQuest7='Segui chi torna in coda. Dove va dopo il mercato?~Follow the shopper who queues twice. Where do they go after the market?';

  var hearing=storyData[15].steps,publication=hearing[4],visit=hearing[5];
  hearing[3].after='n>'+casePhrase(
    'Sulla bozza Einar segnò tre colonne. I copisti aspettarono che fosse asciutta la correzione.',
    'Einar marked three columns on the draft. The scribes waited for the correction to dry.')+'|'+hearing[3].after;
  // This page appears before the choice of route. By the time the
  // post-trial dialogue runs the player has already followed one copy.
  trialsByStep6.c15s4.pages[0].question=[
    'Nel cortile Einar legge il testo, obiezioni comprese. Quale copia accompagni?',
    'Einar reads the text in the yard, objections and all. Which copy will you follow?'];
  var account=publication.after.split('|'),conversation=visit.after.split('|');
  var ingrid=['n>'+casePhrase(
    'Einar bussò alla porta di Ingrid. Voleva chiederle se gli uomini avessero letto la sua copia.',
    'Einar knocked on Ingrid’s door. He wanted to ask her if the men had read his copy.'),conversation[1]];
  publication.after=[
    'n>'+casePhrase('Una versione più breve aveva preceduto le dodici copie. Nomi e denaro, senza le riserve.',
                    'A shorter version had travelled faster than the twelve copies. Names and money, without the qualifications.'),
    'n>'+casePhrase('Bruciò un magazzino. Due uomini furono picchiati.',
                    'A storehouse burned. Two men were beaten.'),
    account[1],account[2]
  ].concat(ingrid).join('|');
  visit.after=conversation.slice(2).join('|');
  Object.assign(plates6[2],{from:2,to:3});
  Object.assign(plates6[3],{at:['c15s4','c15s5'],from:4,to:5});

  // A Beta 6 checkpoint just after Halli still has the visit to Ingrid ahead.
  var previousLine=caseLine;
  caseLine=function(step){
    if(step.flag==='c15s5'&&f('c15s4')&&!(S.album6||[]).includes(3))return ingrid.join('|')+'|'+step.after;
    return previousLine(step);
  };
  var previousPlate=currentPlate6;
  currentPlate6=function(t){
    if(t&&t.storyKey6==='c15s5'&&t.lines&&t.lines.length===5)return t.index<2?3:-1;
    if(t&&t.storyKey6==='c15s4'&&t.lines&&t.lines.length===3&&t.index>=1)return 2;
    return previousPlate(t);
  };

  var notice=storyData[16].steps;
  notice[3].after+='|n>'+casePhrase(
    'Aila cancellò la quarta riga dalla bozza. Nel cortile lesse le tre rimaste.',
    'Aila crossed the fourth line out of the draft. In the courtyard she read the three that remained.');
  var copy=notice[4];
  copy.label=casePhrase('Copia del Caithness','Caithness copy');
  copy.goal=casePhrase('Confronta la copia con le tre righe di Aila','Compare the copy with Aila’s three lines');
  copy.hint=casePhrase('Cerca la copia del Caithness. È arrivata due giorni dopo la lettura.',
                       'Find the Caithness copy. It arrived two days after the reading.');
  var handoff=casePhrase('Due giorni dopo Fionn trovò una copia arrivata nel Caithness.',
                         'Two days later Fionn found a copy that had reached Caithness.');
  notice[3].after+='|n>'+handoff;
  copy.after='fionn>'+casePhrase('La seconda riga è sparita. È proprio quella che difendeva Einar.',
                                 'The second line is gone. The very one that protected Einar.');

  // Derive the cast from story progress, including when restoring a trial.
  // Never leave an invisible clickable witness or a duplicate playable Fionn.
  var baseEpisode=episode,baseIntention=intention6,baseSetup=scenes.c15.setup;
  function hisTurn(){
    if(S.id!=='c16'||!f('c16s3'))return false;
    var d=U.talk;
    return !d||d.storyKey6!=='c16s3'||d.lines[d.index][1]===handoff;
  }
  episode=function(){
    var c=baseEpisode();
    if(c.id==='c09'&&!f('c09s1'))return Object.assign({},c,{npc:[]});
    if(hisTurn())return Object.assign({},c,{hero:'fionn',npc:[]});
    return c;
  };
  // Let the atlas and the story follow the same change of perspective.
  routes.wants={
    get fionn(){
      return S&&S.id==='c16'?'Che cosa rimane della lettura di Aila?~What is left of Aila’s reading?':expeditions6.people.fionn;
    }
  };
  intention6=function(){
    if(hisTurn())return exploreGoal6();
    if(S.id==='c15'&&f('c15s4'))return caseL('Prima del consiglio voglio ascoltare Ingrid.','Before the council I want to hear Ingrid.');
    return baseIntention();
  };
  // The road is an exit of its own. It opens only after the eleven-day cut.
  var basePoint=objectPoint;
  objectPoint=function(step){
    return step===visit?[172,497]:basePoint(step);
  };
  scenes.c15.setup=function(){
    baseSetup();
    if(!f('c15s4'))building=building.filter(function(q){return q.entry!==visit;});
  };
  // The Caithness copy has not arrived while Aila is drafting the notice.
  var draftSetup=scenes.c16.setup;
  scenes.c16.setup=function(){
    draftSetup();
    building=building.filter(function(q){return hisTurn()?q.entry===copy:q.entry!==copy;});
  };
  scenes.c16.tasks[4]=[copy.flag,copy.goal,copy.hint];
})();
