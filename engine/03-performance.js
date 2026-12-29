// The book directs intention and camera depth. All cues derive from the
// current scene, permanent story flags and the line, never translated text.
function direction(){
  return directionData[S.id]||{mood:'intent',stage:'near'};
}
function emotion(id){
  var cue=direction(),mood=cue.cast&&cue.cast[id]||cue.mood;
  if(cue.after)Object.keys(cue.after).forEach(function(k){if(f(k))mood=cue.after[k];});
  // Startled questions interrupt an exchange, but never turn bereavement
  // or terror into a smile. The same turn reads identically in both languages.
  var d=U.talk,ln=d&&d.lines[d.index];
  if(ln&&ln[0]===id&&mood!=='grief'&&mood!=='dread'){
    if(/[?]$/.test(ln[1]))return mood==='uneasy'?'dread':'intent';
    if(/[!]$/.test(ln[1])&&mood!=='warm')return 'alert';
  }
  return mood;
}
function faceState(id){
  var a=players[id];
  if(!a||!U.talk||U.panel)return null;
  var m=emotion(id);
  if(m==='warm')return a.warm;
  if(m==='grief'||m==='uneasy'||m==='dread')return a.sad;
  return a.steady;
}
function inPerspective(size,y){
  // A single horizon within a shot for children, adults and the player.
  // Limit extremes on very close foreground steps and steep gangways.
  var slope={open:.00235,crossing:.00216,council:.00195,near:.00178,close:.00152}[direction().stage];
  return size*clamp(1+(y-753)*slope,.73,1.43);
}
function poseFor(id,moving,speaking,reaching){
  if(reaching)return 'reach';
  if(moving)return 'step';
  var mood=emotion(id);
  if(mood==='grief')return 'bow';
  if(mood==='dread')return 'brace';
  if(speaking)return mood==='firm'||mood==='alert'?'insist':'speak';
  if(U.talk||U.choices)return 'listen';
  if(mood==='alert')return 'brace';
  if(mood==='uneasy')return 'ponder';
  return mood==='warm'?'relax':'stand';
}
function voice(){
  var d=U.talk;
  return d&&d.lines[d.index][0];
}
function orientCast(points){
  var d=U.talk;
  if(!d)return;
  var group=points.filter(function(q){return q.actor;});
  var speaker=group.find(function(q){return q.actor===voice();});
  if(!speaker)return;
  group.forEach(function(q){
    if(q!==speaker)q.direction=q.mx>speaker.mx?-1:1;
  });
}
function faceSpeaker(points){
  if(!U.talk)return S.facing;
  var speaker=points.find(function(q){return q.actor&&q.actor===voice();});
  return speaker?(speaker.mx<S.x?-1:1):S.facing;
}
// Select an actual alternative illustration when the actor stops. Do not
// substitute over special story poses (the oath, the bread or Sigurd's shock).
function bodyFor(id,pose){
  var player=players[id],key=sprite(id);
  if(player&&player.still&&key===id&&pose!=='step'&&pose!=='relax'&&pose!=='reach'){
    return {image:player.still,sign:player.sign||1};
  }
  return {image:cast[key],sign:facesRight(id)};
}
function actBody(id,x,y,height,dir,gait,moving,talking,seed,reach){
  var pose=poseFor(id,moving,talking,reach),body=bodyFor(id,pose);
  peopleSprite(body.image,x,y,height,dir*body.sign,gait,moving,talking,seed,reach,pose);
}
