// Each volume provides a complete, isolated cast and story. The sequence of
// testimony is intentional: background objects can be explored at any time,
// while revelations require the evidence in the player's possession.
function episode(){return storyData[page().ch];}
function currentStep(){var a=episode().steps;return a.find(function(s){return !f(s.flag);})||a[a.length-1];}
function heroId(){return episode().hero;}
function actorHeight(id,y){
 var size=['edwin','halli','yuebambina','ragazzo','bambina'].includes(id)?258:
   ['einar','sigurd','fionn','yrsa','aila','yue'].includes(id)?[0,300,310,333,339,348,350,352][book.volume]:352;
 return inPerspective(size+(id==='sigurd'?16:0),y);
}
function floorY(){
 // The cathedral's stonework and cart occupy the upper part of its forecourt.
 return S.room==='cattedrale'?835:735;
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
 if(step.need)drop(step.need);
 if(step.pair){drop(step.pair[0]);drop(step.pair[1]);}
 if(step.take)give(step.take);
 var thought=step.after.split('|').pop().split('>').pop();
 var memo=step.kind==='='||final?thought:null;
 mark(step.flag,memo);
 say(step.after,final?(dest?dest.id:'fin'):'');
}
function combine(a,b){
 U.selected='';panel('');S.newItems=[];
 var next=currentStep();
 if(next.pair&&a!==b&&has(a)&&has(b)&&next.pair.indexOf(a)>=0&&next.pair.indexOf(b)>=0)finishAction(next);
 else say('Non stanno bene insieme.');
 save();
}
function performStep(step,item){
 if(step.kind==='?'||step.kind==='*'){say(step.after);return;}
 if(step.need&&!item){say('n>'+step.hint);return;}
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
  if(step&&step.kind==='?'){say(step.after);return;}
  if(step&&step.kind==='*'){say(step.after);return;}
  // Looking early never consumes evidence and never exposes a later line.
  var goal=task()[1];
  note(tr(label)+'  ·  '+tr('Prima')+' '+tr(goal),2550);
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
    var active=current.actor===id&&!f(current.flag);
    var a=active?current:c.extras.find(function(e){return e.actor===id;});
    n(id,map[i][0],map[i][1],interactable(names[id],a,active),active?current.need:'');
 });
 c.steps.concat(c.extras).forEach(function(a){
   if(a.pos===undefined||f(a.flag))return;
   placeObject(a,a===current);
 });
}
storyData.forEach(function(c,index){
 var tasks=c.steps.map(function(a){return [a.flag,a.goal,a.hint];});
 scene(c.id,index,c.room,c.npc.length===3?529:c.npc.length===2?685:c.npc.length===1?459:718,c.intro,tasks,populate,[]);
});
