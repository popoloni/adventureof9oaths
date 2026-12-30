// 7.0 · F03. Giving Hrafn the cloth also changes the first inspection.
(function(){
  var island=expeditions6.areas.find(function(a){return a.id==='egilsay';});
  island.icon7=function(i){if(i===1&&f('c03s2'))return 'acqua';};
  island.description7=function(i,c){if(i===1&&f('c03s2'))return island.returned(i,c);};

  var scene=storyData[6].steps[4],sequence=scene.after.split('|');
  sequence.splice(1,1,
    'n>'+casePhrase('Einar spalancò la porta. Corse verso Leif.','Einar flung the door open. He ran towards Leif.'),
    'n>'+casePhrase('Il colpo cadde. Leif vide Einar inginocchiarsi, poi guardò Lifolf.',
                    'The blow fell. Leif saw Einar kneel, then looked at Lifolf.'));
  scene.after=sequence.join('|');
  Object.assign(plates6[1],{at:['c06s4'],from:1,to:1});
  Object.assign(plates6[2],{from:2,to:3});

  // In Beta 6 the arrival and the blow occupied one line. Keep the saved
  // dialogue intact and use its original indices until it is dismissed.
  var previousPlate=currentPlate6;
  currentPlate6=function(t){
    if(t&&t.storyKey6==='c06s4'&&t.lines&&t.lines.length===4)return t.index===1||t.index===2?2:-1;
    return previousPlate(t);
  };
})();
