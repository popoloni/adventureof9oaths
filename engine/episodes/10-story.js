// Each volume provides a complete, isolated cast and story. The sequence of
// testimony is intentional: background objects can be explored at any time,
// while revelations require the evidence in the player's possession.
function episode(){return storyData[page().ch];}
function available(a){
 if(!a||f(a.flag)||a.requires.some(function(key){return !f(key);}))return false;
 // Informational clues stay optional. Skipping them is distinct from seeing them.
 return !episode().steps.some(function(done){return f(done.flag)&&done.bypass.includes(a.flag);});
}
function currentStep(){var a=episode().steps;return a.find(available)||a[a.length-1];}
function stepStatus(a){
 return {available:available(a),done:!!f(a.flag),missing:a.requires.filter(function(key){return !f(key);}),
   missingItems:(a.pair||(a.need?[a.need]:[])).filter(function(key){return !has(key);})};
}
function heroId(){return episode().hero;}
function actorHeight(id,y,room){
 var size=['edwin','halli','yuebambina','ragazzo','bambina'].includes(id)?258:
   ['einar','sigurd','fionn','yrsa','aila','yue'].includes(id)?[0,300,310,333,339,348,350,352][book.volume]:352;
 return inPerspective(size+(id==='sigurd'?16:0),y,room);
}
function floorY(){
 // The cathedral's stonework and cart occupy the upper part of its forecourt.
 if(S.room==='cattedrale')return 666;
 if(book.volume===4&&S.id==='c02'&&f('c02s1'))return 650;
 return 735;
}
function sprite(id){return id;}
function portraitSheet(id){return cast[id][0];}
function facesRight(id){return orientation[id]||1;}
function biography(entry){return entry[1];}
function directAction(){return false;}
function onAnswer(index){}
function onDrag(hand,x,y){}
function keepBagOpen(){return currentStep().kind==='&'&&!!U.selected;}
function unusable(k){return 'Qui non mi serve. Provo a guardare più da vicino.';}
function finishAction(step){
 var a=episode().steps,final=step===a[a.length-1],dest=storyData[page().ch+1];
 if(step.need&&!step.keep.includes(step.need))drop(step.need);
 if(step.pair)step.pair.forEach(function(k){if(!step.keep.includes(k))drop(k);});
 if(step.take)give(step.take);
 if(step.need||step.take||step.pair){
   var state=S.properties||(S.properties={});
   if(step.take)state[step.take]=step.pair?'reshaped':'carried';
   if(step.need)state[step.need]=step.keep.includes(step.need)?'reusable':step.actor?'delivered':'used';
   (step.pair||[]).forEach(function(k){state[k]=step.keep.includes(k)?'reusable':'transformed';});
 }
 var thought=step.after.split('|').pop().split('>').pop();
 var memo=step.kind==='='||final?thought:null;
 mark(step.flag,memo);
 say(caseLine(step),final?(dest?dest.id:'fin'):'',step.flag);
}
function combine(a,b){
 U.selected='';panel('');S.newItems=[];
 var next=episode().steps.find(function(s){return s.pair&&available(s)&&s.pair.includes(a)&&s.pair.includes(b);});
 if(next&&a!==b&&has(a)&&has(b)&&next.pair.indexOf(a)>=0&&next.pair.indexOf(b)>=0)finishAction(next);
 else say('Non stanno bene insieme.');
 save();
}
function performStep(step,item,fromTrial){
 if(!fromTrial&&(!step.need||item)&&typeof trialStart6==='function'&&trialStart6(step,item))return;
 if(step.kind==='?'||step.kind==='*'){var line=caseLine(step);mark(step.flag);say(line,'',step.flag);return;}
 if(step.need&&!item){say('n>'+actionPrompt(step));return;}
 if(step.kind==='='){
   var replies=step.options.map(function(t,i){
     return [t,function(){if(i===step.right)finishAction(step);else{learned('retry');say(step.wrong);}}];
   });
   ask(step.question,replies);
 }else finishAction(step);
}
function interactable(label,step,active){
 return function(key){
  if(active){performStep(step,key);return;}
  if(step&&(step.kind==='?'||step.kind==='*')){performStep(step,key);return;}
  // Looking early never consumes evidence and never exposes a later line.
  note(earlyResponse(step,label),2550);
 };
}
function placeObject(a,active){
 var pos=objectPoint(a);
 var extra=a.kind==='*';
 h(a.id,a.label,pos[0],pos[1],144,128,interactable(a.label,a,active||extra),active?a.need:'');
 building[building.length-1].entry=a;
}
function populate(){
 var c=episode(),current=currentStep(),actors=c.npc;
 var map=castPoints(actors.length);
 actors.forEach(function(id,i){
    var live=c.steps.find(function(a){return a.actor===id&&available(a);}),active=!!live;
    var a=active?live:c.extras.find(function(e){return e.actor===id;});
    n(id,map[i][0],map[i][1],interactable(names[id],a,active),active?a.need:'');
    building[building.length-1].dialogue=a;
 });
 c.steps.concat(c.extras).forEach(function(a){
   if(a.pos===undefined||a.kind!=='*'&&f(a.flag))return;
   placeObject(a,a.kind!=='*'&&available(a));
 });
}
storyData.forEach(function(c,index){
 var tasks=c.steps.map(function(a){return [a.flag,a.goal,a.hint];});
 scene(c.id,index,c.room,c.npc.length===3?529:c.npc.length===2?685:c.npc.length===1?459:718,c.intro,tasks,populate,[]);
});
