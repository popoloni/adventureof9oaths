// Le scene registrano punti interattivi in coordinate della tavola 1500 × 1000.
// Non si serializzano funzioni. L'archivio conserva anche la battuta in corso.
var S,U,T=0,hand=null,commands=[],targets=[],scenes={},building,buildList=[];
var autoFailed=false, restoringChoice=false;
// Only the optional reviewer sets this. The original state is parked in
// memory and no review session can reach the normal persistence adapters.
var reviewSession73=null;
var items={};Object.keys(labels).forEach(function(k){items[k]=[k,labels[k]];});
function defaults(){return {rev:saveRevision,content:contentRevision,volumeId:book.id,assist:'adventure',mix:[65,45,75,90],lang:"it",guida:true,gesti:{},started:false,won:false,x:440,y:810,facing:1,music:true,fast:false,room:scenes[book.opening].room,id:book.opening,flags:{},bag:[],loose:[],newItems:[],log:[],seen:{},memory:{},notes:[],talk:null};}
function session(){return {mode:'title',selected:'',walk:null,reach:null,choices:null,talk:null,previous:-1,panel:'',back:'',reveal:0,page:0,logPage:0,distance:0,entered:-10000,until:0,hint:false,notice:'',anchor:[500,500],shot:'',light:0};}
function boot(str){
  var q=str?decodeSave(str):null,valid=!!q;
  if(str&&!valid&&S)return false;
  duckUntil=0;
  protectedSave=!!(str&&!valid);autoFailed=protectedSave;
  protectedReason=protectedSave?loadIssue:"";
  S=valid?q:defaults();
  T=0;hand=null;U=session();U.talk=S.talk;U.light=S.light||0;
  return valid||!str;
}
function validStory(q){
  if(q&&book.series&&!validExpansion6(q))return false;
  if(q&&q.puzzles!==undefined&&!validPuzzles(q))return false;
  if(!q||q.rev!==saveRevision||q.volumeId!==book.id||q.content!==contentRevision||
     !['adventure','classic','story'].includes(q.assist)||!Array.isArray(q.mix)||q.mix.length!==4||
     !q.mix.every(function(x){return Number.isFinite(x)&&x>=0&&x<=100;})||typeof q.id!=='string'||!Object.prototype.hasOwnProperty.call(scenes,q.id))return false;
  if(q.inquiry&&typeof caseStateValid==='function'&&!caseStateValid(q))return false;
  if(!caseValid(q)||!Number.isFinite(q.x)||!Number.isFinite(q.y))return false;
  if(!['flags','memory','seen'].every(function(k){return q[k]&&typeof q[k]==='object'&&!Array.isArray(q[k]);}))return false;
  if(!['bag','newItems','log','notes'].every(function(k){return Array.isArray(q[k]);}))return false;
  function isItem(id){return typeof id==='string'&&Object.prototype.hasOwnProperty.call(labels,id);}
  function isNote(t){return typeof t==='string';}
  if(!validInventory(q)||!q.bag.every(isItem)||!q.notes.every(isNote))return false;
  if(!Object.keys(q.memory).every(function(ch){
    var snap;
    try{snap=JSON.parse(q.memory[ch]);}catch(e){return false;}
    return snap&&(!book.series||validExpansion6(snap))&&(!snap.inquiry||typeof caseStateValid!=='function'||caseStateValid(snap))&&
      (!snap.puzzles||validPuzzles(snap))&&Object.prototype.hasOwnProperty.call(scenes,snap.id)&&String(scenes[snap.id].ch)===ch&&
      snap.flags&&typeof snap.flags==='object'&&!Array.isArray(snap.flags)&&
      Array.isArray(snap.bag)&&validInventory(snap)&&snap.bag.every(isItem)&&Array.isArray(snap.notes)&&snap.notes.every(isNote);
  }))return false;
  if(!q.log.every(function(l){return Array.isArray(l)&&typeof l[0]==='string'&&typeof l[1]==='string';}))return false;
  var d=q.talk;
  if(d&&(!Array.isArray(d.lines)||!Number.isInteger(d.index)||d.index<0||d.index>=d.lines.length||
    !d.lines.every(function(l){return Array.isArray(l)&&typeof l[0]==='string'&&typeof l[1]==='string';})||
    (d.next&&d.next!=='fin'&&!Object.prototype.hasOwnProperty.call(scenes,d.next))))return false;
  return true;
}
// Un tocco in corso è descritto dal punto della scena, mai dalla sua funzione.
// In copertina si possono cambiare le preferenze senza cancellare la ripresa.
function save(){
  if(restoringChoice)return '';
  var raw='';
  try{
    if(U.mode!=='title'){
      S.talk=U.talk;S.light=U.light;S.stage=U.stage||0;S.perform=U.perform||0;
      var r={scene:S.id,selected:U.selected||'',distance:U.distance},w=U.walk,a=U.reach,c=U.choices;
      if(c&&c.source)r.choice={source:c.source,title:c.title,options:c.options,anchor:c.anchor};
      else if(w)r.walk={x:w.x,y:w.y,id:w.obj?w.obj.id:'',item:w.item};
      else if(a)r.reach={id:a.obj.id,item:a.item,remaining:Math.max(0,a.at-T)};
      if(S.won||(!r.selected&&!r.choice&&!r.walk&&!r.reach))delete S.resume;
      else S.resume=r;
    }
    if(book.beta===8)S.edition8=true;
    raw=JSON.stringify(S);
    autoFailed=reviewSession73?false:protectedSave||persist(raw)===false;
  }catch(e){autoFailed=true;}
  return raw;
}
function resumeSpot(id){
  if(typeof id==='string'&&id.indexOf('place:')===0){
    var parts=id.split(':');
    if(parts.length===4)return placement(parts[1],Number(parts[2]),Number(parts[3]));
    return null;
  }
  var a=places();
  for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];
  return null;
}
function restoreSession(){
  U.talk=S.talk||null;
  if(typeof settleFeet==='function')settleFeet(false);
  U.light=S.light||0;U.stage=Number.isFinite(S.stage)?S.stage:0;
  U.perform=Number.isFinite(S.perform)?S.perform:0;
  var r=S.resume;
  if(!r||r.scene!==S.id||S.won||U.talk)return;
  U.selected=has(r.selected)?r.selected:'';
  U.distance=Number.isFinite(r.distance)?r.distance:0;
  if(r.choice){restoreChoice(r.choice);return;}
  var m=r.walk||r.reach;
  if(!m||(m.item&&!has(m.item)))return;
  var obj=m.id?resumeSpot(m.id):null;
  if(m.id&&!obj)return;
  if(r.walk&&Number.isFinite(m.x)&&Number.isFinite(m.y)){
    U.walk={x:clamp(m.x,108,1401),y:clamp(m.y,floorY(),940),obj:obj,item:m.item||''};planWalk(U.walk);
  }else if(r.reach&&obj&&Number.isFinite(m.remaining)){
    U.reach=beginReach(obj,m.item||'',m.remaining);
  }
}
// Per rigenerare le risposte ricostruiamo la domanda su una copia isolata.
// Si conserva lo stato precedente all'azione, così anche se il punto cambia
// oggetti o variabili prima di ask(), gli effetti si applicano una volta sola.
function restoreChoice(c){
  var src=c.source;
  if(!src||!Array.isArray(c.anchor)||c.anchor.length!==2||!c.anchor.every(Number.isFinite))return;
  var story=S,ui=U,choice=null;
  try{
    restoringChoice=true;
    S=JSON.parse(JSON.stringify(story));U=session();U.mode='play';U.light=ui.light;U.stage=ui.stage;
    U.anchor=c.anchor.slice();U.selected=ui.selected;
    if(src.kind==='objects'){
      inspect(c.anchor[0],c.anchor[1]);
    }else if(src.kind==='action'&&src.before){
      S.flags=JSON.parse(JSON.stringify(src.before.flags));
      S.bag=src.before.bag.slice();S.newItems=src.before.newItems.slice();
      var q=resumeSpot(src.id);
      if(q&&(!src.item||(has(src.item)&&q.need===src.item)))q.action(src.item||'');
    }
    if(U.choices&&S.id===story.id&&U.choices.title===c.title&&
        JSON.stringify(U.choices.options)===JSON.stringify(c.options))choice=U.choices;
  }catch(e){choice=null;}
  finally{S=story;U=ui;restoringChoice=false;}
  if(choice){
    U.anchor=c.anchor.slice();choice.source=src;U.choices=choice;
  }else if(src.kind==='action'&&has(src.item))U.selected=src.item;
}
function goods(){return S.bag.slice();}
function has(k){return S.bag.indexOf(k)!==-1;}
function give(k){clearGround(k);if(!has(k)){S.bag.push(k);S.newItems.push(k);}}
function drop(k){clearGround(k);S.bag=S.bag.filter(function(t){return t!==k;});S.newItems=S.newItems.filter(function(t){return t!==k;});if(U.selected===k)U.selected='';}
function f(k){return S.flags[k]||false;}
function mark(k,mem){S.flags[k]=true;caseRecord(k);if(mem&&S.notes.indexOf(mem)<0)S.notes.push(mem);}
function page(){return scenes[S.id];}
function note(msg,ms){U.notice=msg;U.until=T+(ms||2600);}
function lines(t){return t.split('|').map(function(l){var j=l.indexOf('>');return j<0?[heroId(),l]:[l.slice(0,j),l.slice(j+1)];});}
function logged(l){S.log.push([names[l[0]]||l[0],l[1]]);}
function say(t,next,flag){
  if(!t){if(next)enter(next);return;}
  if(S.room==='eco'||/(^|[|])eco>|\bEco\b/.test(t))soundCue('echo');
  U.talk={lines:lines(t),index:0,next:next||''};cueShot(U.talk,flag);if(book.series)storyboard6(U.talk,flag);logged(U.talk.lines[0]);U.reveal=0;U.until=0;save();
}
function advance(skip){
  learned(skip?"skip":"dialogo");
  var d=U.talk;if(!d)return;
  do{d.index++;if(d.index<d.lines.length){if(book.series)rememberPlate6(d);if(d.cue)d.cue.start=U.perform||0;logged(d.lines[d.index]);}}while(skip&&d.index<d.lines.length);
  if(d.index>=d.lines.length){U.talk=null;if(d.next)enter(d.next);}
  save();
}
function ask(title,pairs){
  U.choices={title:title,options:pairs.map(function(q,j){return [q[0],String(j)];}),actions:pairs.map(function(q){return q[1];}),anchor:U.anchor.slice()};
}
function decision(index){
  if(!U.choices)return;var c=U.choices;U.choices=null;
  onAnswer(index);var fn=c.actions[Number(index)];if(fn)fn();save();
}
function answer(t,next){return function(){say(t,next);};}
function earn(key,t,obj,memo){return function(){mark(key,memo);if(obj)give(obj);say(t);};}
function scene(id,ch,room,x,intro,tasks,setup,gear){
  scenes[id]={id:id,ch:ch,room:room,x:x,intro:intro,tasks:tasks,setup:setup,gear:gear};buildList.push(id);
}
function enter(id){
  caseLeave();
  packForExit();
  if(id==='fin'){S.won=true;U.mode='end';U.entered=T;save();return;}
  var p=scenes[id];if(!p)throw Error('Scena mancante '+id);
  var prev=page().ch;
  U.context=null;U.stage=0;U.perform=0;S.id=id;S.started=true;S.room=p.room;U.distance=0;S.x=p.x;S.y=Math.max(809,floorY(0)+25);S.facing=p.x>790?-1:1;
  if(typeof settleFeet==='function')settleFeet(true);
  U.walk=U.reach=U.choices=U.talk=null;U.reveal=U.until=0;U.entered=T;U.selected='';U.shot='';U.light=0;
  if(p.gear){S.bag=p.gear.slice();S.newItems=[];}
  S.seen[id]=true;
  if(prev!==p.ch||!S.memory[p.ch]){
    S.memory[p.ch]=chapterCopy();
    S.log.push([titles[p.ch][0],titles[p.ch][1]]);
  }
  var intro=typeof p.intro==='function'?p.intro():p.intro;
  if(intro)say(intro);save();
}
function rewind(ch){
  if(ch===0)S.gesti={};
  var snap=JSON.parse(S.memory[ch]);restoreChapterData(snap);S.flags=snap.flags;S.notes=snap.notes;S.bag=snap.bag;S.loose=[];S.newItems=[];S.log=[];S.won=false;
  U=session();U.mode='play';enter(snap.id);
}
function task(){var a=page().tasks;if(book.series)return a.find(function(row){return row[0]===currentStep().flag;});for(var i=0;i<a.length;i++)if(!f(a[i][0]))return a[i];return a[a.length-1];}
function hint(){return task()[2];}
function places(){building=[];if(!casePlaces())page().setup();looseSpots();building.forEach(function(q){if(q.actor)blockActor(q);});directPlaces(building);return building;}
function h(id,title,x,y,w,d,action,need){
  var side=x>760?-1:1;
  building.push({id:id,title:title,mx:x,my:y,x:x-w/2,y:y-d/2,w:w,h:d,px:x+side*123,py:floorY()+51,action:typeof action==='string'?answer(action):action,need:need});
}
function n(id,x,y,action,need){
  var ht=actorHeight(id,y);
  h(id,names[id],x,y-ht*.52,Math.max(125,cast[id][3]/cast[id][4]*ht*.88),ht*.99,action,need);
  var q=building[building.length-1];q.actor=id;q.foot=y;q.ht=ht;q.px=x+(x>710?-1:1)*189;q.py=clamp(y+34,floorY()+28,883);
}
function hits(x,y){return places().filter(function(q){return inside(q,x,y)&&visibleTouch(q,x,y);});}
function depart(x,y,obj,item){
  x=clamp(x,108,1401);y=clamp(y,floorY(),940);U.until=0;U.reveal=0;U.reach=null;U.choices=null;U.walk={x:x,y:y,obj:obj||null,item:item||''};
  planWalk(U.walk);U.lastStepSave=T;save();
}
// Two speakers stand 160 units apart. Where the figures are drawn so large
// that this is less than the width of a body, go by their height instead.
function speakGap(y){var t=actorHeight(heroId(),y);return t*.3>160?t*.4:160;}
function go(obj){
  if(obj.overlay72||book.closeups.indexOf(S.room)>=0||directAction()){if(!puzzleStart(obj,U.selected))act(obj,U.selected);return;}
  // An authored stance keeps the actor beside the object being examined.
  if(obj.stance72){depart(obj.stance72[0],obj.stance72[1],obj,U.selected);return;}
  var x=obj.px,pts=places().filter(function(k){return k.actor;});
  // Evita di sovrapporre i personaggi nei dialoghi.
  var best=1e6,target=x,gap=speakGap(obj.py);
  for(var z=125;z<1410;z+=26){var cost=Math.abs(z-x)*.35+Math.abs(Math.abs(z-obj.mx)-gap)*.5;
    pts.forEach(function(a){cost+=Math.max(0,gap*.925-Math.abs(a.mx-z))*2.4;});
    if(cost<best){best=cost;target=z;}}
  depart(target,obj.py,obj,U.selected);
}
function inspect(x,y){
  U.context=null;
  var a=hits(x,y);
  if(a.length>1&&U.selected){var exact=a.filter(function(o){return o.need===U.selected;});if(exact.length)a=exact;}
  if(a.length>1){
    U.walk=U.reach=null;U.anchor=[x,y];
    ask('Che cosa scegli?',a.map(function(o){return [o.title,function(){go(o);}];}).concat([['Lascia stare',null]]));
    U.choices.source={kind:'objects'};save();
  }
  else if(a.length)go(a[0]);
  else if(U.selected&&canLeave(x,y))leaveItem(U.selected,x,y);
  else if(y>=floorY()-68)depart(x,y);
  else note('Tieni premuto per scoprire i punti interattivi.',1700);
}
function act(q,k){
  U.anchor=[q.mx,q.my];U.selected='';U.until=0;
  if(k&&k!==q.need&&!q.loose)say(responseFor(q,k));
  else if(q.need&&!k&&onGround(q.need)){
    U.reveal=T+2700;
    if(!guided())note(tr(labels[q.need])+' · '+tr('Tocca l’oggetto a terra per riprenderlo.'),2300);
  }else{
    var before={flags:JSON.parse(JSON.stringify(S.flags)),bag:S.bag.slice(),newItems:S.newItems.slice()};
    if(k&&(k==='corda'||typeof storyIcons!=='undefined'&&storyIcons[k]==='corda'))soundCue('rope');
    q.action(k);
    if(U.choices)U.choices.source={kind:'action',id:q.id,item:k||'',before:before};
  }
  save();
}
function tick(t){
  var old=T;T=Math.max(T,t);
  if(U.reach&&(U.panel||U.previous<0||hand&&activeShot()))U.reach.at+=T-old;
  var dt=U.previous<0?0:Math.min(90,T-U.previous);U.previous=T;
  recognize();
  stageTime(dt);
  if(U.panel||U.mode!=='play')return;
  if(U.walk){
    var w=U.walk,leg=w.via&&w.via.length?w.via[0]:w,dx=leg.x-S.x,dy=leg.y-S.y,r=Math.hypot(dx,dy),delta=dt*(S.fast?.72:.405);
    // BEGIN romano745
    // Keep the 90 ms scene clock cap, but count late display callbacks for
    // movement. A fresh game, a restored session and a long stall never jump.
    if(dt>0 && T-old<=600)dt=Math.min(360,T-old);
    // END romano745
    // BEGIN stride
    delta=stride74.advance(w,dt,r,dx);
    // ELSE stride
    // The classic sprite uses constant velocity. Recover only the part
    // omitted by the 90 ms scene clock, without accelerating the scene.
    if(dt>90)delta*=dt/90;
    // END stride
    if(Math.abs(dx)>3)S.facing=dx<0?-1:1;
    if(r>delta){
      // BEGIN atlas
      S.x+=dx*delta/r; if(Math.abs(leg.x-S.x)<.001)S.x=leg.x; S.y=Math.max(floorY(S.x),S.y+dy*delta/r);
      if(stride74.contact(U.distance,delta))soundCue('step');
      // ELSE atlas
      S.x+=dx*delta/r; if(Math.abs(leg.x-S.x)<.001)S.x=leg.x; S.y=Math.max(floorY(S.x),S.y+dy*delta/r);if(Math.floor((U.distance+delta)/153)>Math.floor(U.distance/153))soundCue('step');
      // END atlas
      U.distance+=delta;
      if(T-(U.lastStepSave||0)>=400){U.lastStepSave=T;save();}
    }else{
      U.distance+=r;S.x=leg.x;S.y=leg.y;
      if(leg!==w){w.via.shift();return;}
      U.walk=null;if(!w.obj)learned('walk');
      if(w.obj){
        S.facing=w.obj.mx>=S.x?1:-1;
        U.reach=beginReach(w.obj,w.item);
      }
      save();
    }
  }
  if(U.reach && T>=U.reach.at)finishReach();
}
