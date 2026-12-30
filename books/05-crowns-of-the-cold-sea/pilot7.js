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
  copy.after='n>'+casePhrase('Due giorni dopo Fionn trovò una copia arrivata nel Caithness.',
                            'Two days later Fionn found a copy that had reached Caithness.')+'|'+copy.after.split('|')[1];
  scenes.c16.tasks[4]=[copy.flag,copy.goal,copy.hint];
})();
