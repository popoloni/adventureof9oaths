// 7.0 · F03. Giving Hrafn the cloth also changes the first inspection.
(function(){
  var island=expeditions6.areas.find(function(a){return a.id==='egilsay';});
  island.icon7=function(i){if(i===1&&f('c03s2'))return 'acqua';};
  var distances={
    4:'Dalla soglia alla sala lunga conto 79 passi. Chi era qui non vedeva la stanza.~I count 79 paces from the threshold to the hall. The room was out of sight from here.',
    6:'Dalla soglia alla chiesa conto 132 passi. A ogni svolta perdo di vista la porta.~I count 132 paces from the threshold to the church. Each turn hides the door.',
    7:'Dalla soglia alla cucina conto 47 passi. Da qui distinguo i passi, ma perdo parole intere.~I count 47 paces from the threshold to the kitchen. I hear footsteps but miss whole words.'
  };
  var revisited=island.returned;
  island.returned=function(i,c){return c===8&&distances[i]||revisited(i,c);};
  island.description7=function(i,c){
    if(c===8&&distances[i])return distances[i];
    if(i===1&&f('c03s2'))return island.returned(i,c);
  };

  var scene=storyData[6].steps[4],sequence=scene.after.split('|');
  sequence.splice(1,1,
    'n>'+casePhrase('Einar spalancò la porta. Corse verso Leif.','Einar flung the door open. He ran towards Leif.'),
    'n>'+casePhrase('Il colpo cadde. Leif vide Einar inginocchiarsi, poi guardò Lifolf.',
                    'The blow fell. Leif saw Einar kneel, then looked at Lifolf.'));
  scene.after=sequence.join('|');
  // Keep the doorway empty until Einar arrives. After Leif's last words,
  // cut back to the survivors. The scene uses the dialogue cursor, so a
  // restored line never replays the blow or brings Leif back to his feet.
  function afterBlow(){
    var d=U.talk;
    return d&&d.storyKey6==='c06s4'&&d.index===d.lines.length-1;
  }
  var originalHero=heroId,setup=scenes.c06.setup;
  heroId=function(){return S.id==='c06'&&afterBlow()?'einar':originalHero();};
  scenes.c06.setup=function(){
    if(!afterBlow())return setup();
    var slots=episodeFloors.stanza.slots.filter(function(pos){return Math.abs(pos[0]-S.x)>=205;});
    ['sigurd','lifolf','aila'].forEach(function(actor,i){
      if(slots[i])n(actor,slots[i][0],slots[i][1],function(){});
    });
  };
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
