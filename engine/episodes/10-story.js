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
 mark(step.flag,storyMemo801(step));
 say(caseLine(step),final?(dest?dest.id:'fin'):'',step.flag);
}
function combine(a,b){
 U.selected='';panel('');S.newItems=[];
 var next=episode().steps.find(function(s){return s.pair&&available(s)&&s.pair.includes(a)&&s.pair.includes(b);});
 if(next&&a!==b&&has(a)&&has(b)&&next.pair.indexOf(a)>=0&&next.pair.indexOf(b)>=0)finishAction(next);
 else say('Non stanno bene insieme.');
 save();
}
// A saved, open question must retain its exact choices and their order.
// The next attempt uses today's full list, including any new alternatives.
var pendingPair801=false;
(function(restore){
 restoreChoice=function(c){
   var previous=pendingPair801;
   pendingPair801=!!(c&&c.source&&c.source.kind==='action'&&Array.isArray(c.options)&&c.options.length===2);
   try{return restore(c);}finally{pendingPair801=previous;}
 };
})(restoreChoice);
function performStep(step,item,fromTrial){
 if(!fromTrial&&(!step.need||item)&&typeof trialStart6==='function'&&trialStart6(step,item))return;
 if(step.kind==='?'||step.kind==='*'){var line=caseLine(step);mark(step.flag,step.memo);say(line,'',step.flag);return;}
 if(step.need&&!item){say('n>'+actionPrompt(step));return;}
 if(step.kind==='='){
   var options=restoringChoice&&pendingPair801&&step.wrongByOption?step.options.slice(0,2):step.options;
   var replies=options.map(function(t,i){
     return [t,function(){if(i===step.right)finishAction(step);else{learned('retry');say(step.wrongByOption&&step.wrongByOption[i]||step.wrong);}}];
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

// Each row is keyed by the stable story flag. Pairs are IT | EN.
// guides: hint, optional goal. cards: source, observed, reported, question.
// dialogue: speaker, line, optional insertion index (=N replaces line N).
function storyMemo801(step){
 var trial=S.trials6&&S.trials6[step.flag];
 return trial&&trial.alt&&step.altMemo||step.memo;
}
function editText801(data){
 var steps={},old={},fresh={},list=[];
 storyData.forEach(function(c){
   c.steps.forEach(function(a,i){
     var row=scenes[c.id].tasks[i];
     // Optional trials can already have replaced the original step copy.
     row[1]=a.goal;row[2]=a.hint;
     steps[a.flag]={a:a,row:row};
     list.push(a);
     // Identify old save strings before editing the dialogue. Never store
     // a passage as a note or mutate the save just because it was opened.
     if(a.kind==='='||i===c.steps.length-1)old[a.after.split('|').pop().split('>').pop()]=true;
   });
 });
 function rows(section,accept){
   if(!data[section])return;
   data[section].trim().split('\n').forEach(function(line){
     var p=line.trim().split('|'),key=p.shift(),s=steps[key];
     if(!s||p.some(function(v){return !v;}))throw Error(section+' '+key);
     accept(s.a,p,s.row);
   });
 }
 rows('replies',function(a,p){
    if(a.kind!=='='||p.length!==5||a.options.length!==2)throw Error('Reply '+a.flag);
    var slot=a.options.length;
    a.options.push(casePhrase(p[0],p[1]));
    a.wrongByOption={};
    a.wrongByOption[slot]=p[2]+'>'+casePhrase(p[3],p[4]);
 });
 rows('memos',function(a,p){a.memo=casePhrase(p[0],p[1]);});
 rows('altMemos',function(a,p){a.altMemo=casePhrase(p[0],p[1]);});
 rows('guides',function(a,p,row){
    a.hint=row[2]=casePhrase(p[0],p[1]);
    if(p.length===4)a.goal=row[1]=casePhrase(p[2],p[3]);
 });
 rows('cards',function(a,p){
    if(p.length!==8||caseOwn(caseFiles,a.flag))throw Error('Evidence '+a.flag);
    caseFiles[a.flag]={title:[a.label,translations.en[a.label]],source:p.slice(0,2),
      columns:[p.slice(2,4),p.slice(4,6),p.slice(6)]};
 });
 rows('dialogue',function(a,p){
    var lines=a.after.split('|'),replace=p[3]&&p[3][0]==='=';
    var at=p[3]===undefined?lines.length:Number(p[3].replace('=',''));
    lines.splice(at,replace?1:0,p[0]+'>'+casePhrase(p[1],p[2]));
    a.after=lines.join('|');
 });
 list.forEach(function(a){
   if(a.memo)fresh[a.memo]=true;
   if(a.altMemo)fresh[a.altMemo]=true;
   if(a.tallies)a.tallies.forEach(function(t){fresh[t]=true;});
 });
 // Old chapter snapshots may contain only one sentence per chapter.
 // Rebuild their visible clues from completed flags, preserving special
 // notes (choices, the running tally on the quay) in their own right.
 function reading(fn){
   var saved=S.notes;
   if(!saved.some(function(t){return caseOwn(old,t)&&!caseOwn(fresh,t);}))return fn();
   var carried=saved.filter(function(t){return !caseOwn(old,t)&&!caseOwn(fresh,t);});
   var notes=list.filter(function(a){return a.memo&&f(a.flag);}).map(function(a){
     return a.tallies&&a.tallies.find(function(t){return saved.includes(t);})||storyMemo801(a);
   });
   try{S.notes=notes.concat(carried);return fn();}finally{S.notes=saved;}
 }
 var draw=journal,count=bookCount;
 journal=function(){return reading(draw);};
 bookCount=function(){return reading(count);};
}
