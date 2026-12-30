// Only embedded by tools/devtools/build.py. No callbacks in shipped games.
function collectAttempt(scene,item,target,n,response){
  devProbe.attempt(scene,item,target,n,response);
}
function devDate(){return devProbe.date();}
var devProbe=(function(){
  'use strict';
  const build='__RELEASE__';
  const version={schema:1,book:book.id,save:saveRevision,content:contentRevision,build};
  const copy=value=>JSON.parse(JSON.stringify(value));
  let active=null,observing=false,events=null,date=null,attempts=[];
  const maxRows=150000;
  // Trace dispatched commands, not only the first rectangle under a touch.
  // This includes delayed actions on arrival and object disambiguation.
  function spy(fn,name,fields){
    return function(...args){
      if(events)events.push([name,...fields(...args)]);
      return fn(...args);
    };
  }
  const originalAt=at;
  at=function(x,y){
    const target=originalAt(x,y);
    if(events&&target)events.push(['target',target]);
    return target;
  };
  click=spy(click,'button',id=>[id]);
  go=spy(go,'approach',q=>[q.id,U.selected]);
  act=spy(act,'act',(q,k)=>[q.id,k||'']);
  inspect=spy(inspect,'scene',(x,y)=>[hits(x,y).map(q=>q.id)]);
  decision=spy(decision,'answer',i=>[String(i),U.choices?.options[Number(i)]?.[0]||'']);
  function attempt(scene,item,target,n,response){
    if(!observing)return;
    const state={room:S.room,goal:task()[0],bag:S.bag.slice(),flags:Object.keys(S.flags).filter(f)};
    const row={scene,item,target,state,response:tr(n>1?'Provo un altro punto o un altro strumento.':response)};
    const key=JSON.stringify(row);
    const previous=attempts.find(a=>a.key===key);
    if(previous)previous.count++;
    else if(attempts.length<1000)attempts.push({key,row,count:1});
  }
  function exportAttempts(){return copy(attempts.map(a=>({...a.row,count:a.count})));}
  function geometry(){
    const mesh=navigationMesh(),from=navClosest(mesh.areas,S);
    function reachable(v){
      const path=walkRoute(mesh.areas,from,v);
      return navLength(path[path.length-1],v)<.01;
    }
    const disconnected=mesh.areas.filter(r=>!reachable({x:r.x+r.w/2,y:r.y+r.h/2}));
    const objects=places().map(q=>{
      // Ask the actual approach selector for its destination. Intercept
      // depart before it can create a walk or change the autosave.
      let point=null;
      // The testimony overlay handles a tap immediately, without a walk.
      if(!q.overlay72&&!book.closeups.includes(S.room)&&!directAction()){
        const original=depart;
        try{
          depart=(x,y)=>{point=navClosest(mesh.areas,{x:clamp(x,108,1401),y:clamp(y,floorY(),940)});};
          go(q);
        }finally{depart=original;}
      }
      return {id:q.id,label:tr(q.title),x:q.x,y:q.y,w:q.w,h:q.h,mx:q.mx,my:q.my,
        approach:point,reachable:!point||reachable(point),needs:q.need||'',visible:visibleTouch(q,q.mx,q.my)};
    });
    const w=U.walk,route=w?[{x:S.x,y:S.y},...(w.via||[]),{x:w.x,y:w.y}]:[];
    return {areas:mesh.areas,blocked:mesh.blocked,masks:mesh.masks,disconnected,objects,route};
  }
  function inspectState(){
    const steps=book.series?episode().steps.map(a=>({
      key:a.flag,label:tr(a.label),...stepStatus(a)
    })):page().tasks.map(a=>({key:a[0],label:tr(a[1]),done:!!f(a[0]),current:task()===a}));
    const inquiry=S.inquiry||{};
    return copy({version,scene:S.id,room:S.room,clock:T,stage:U.stage||0,perform:U.perform||0,
      mode:U.mode,panel:U.panel,hero:{x:S.x,y:S.y},selected:U.selected,bag:S.bag,
      loose:S.loose||[],properties:S.properties||{},flags:S.flags,steps,
      evidence:inquiry.records||[],topics:inquiry.topics||{},boards:inquiry.boards||{},
      site:inquiry.site||null,puzzles:S.puzzles||{},mesh:geometry(),attempts:exportAttempts()});
  }
  function start(){
    if(active)throw Error('Recording already active');
    if(hand||protectedSave)throw Error('Release all touches and open a valid game first');
    // Build a normal checkpoint on a clone. Never write into the player's
    // automatic or manual slots when the developer clicks Record.
    const live=S,original=persist,failed=autoFailed;
    let raw;
    try{
      S=copy(live);persist=()=>true;raw=save();
    }finally{S=live;persist=original;autoFailed=failed;}
    const ui=copy(U);
    delete ui.talk;delete ui.choices;
    for(const k of ['walk','reach'])if(ui[k])delete ui[k].obj;
    active={version:copy(version),initial:{raw,ui,time:T,slots:[1,2,3].map(readSlot)},rows:[]};
  }
  function restore(initial){
    if(!initial||!Number.isFinite(initial.time)||!boot(initial.raw))throw Error('Invalid initial state');
    T=initial.time;
    const ui=copy(initial.ui);
    if(ui.mode!=='title')play();
    for(const k of ['walk','reach']){
      if(ui[k]){
        if(!U[k])throw Error('Missing initial '+k);
        ui[k].obj=U[k].obj;
      }
    }
    for(const k of Object.keys(ui))if(!['__proto__','constructor','prototype'].includes(k))U[k]=ui[k];
    paint();
  }
  function stop(){
    if(!active)throw Error('Start recording first');
    const trace=active;active=null;
    return trace;
  }
  // Compact non-security fingerprint of the logical state, including clocks,
  // and of the frame emitted by the game. The trace keeps target IDs in full.
  function checksum(text){
    let h=2166136261;
    for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),16777619);
    return (h>>>0).toString(16);
  }
  function state(){
    return [S.id,S.room,U.mode,U.panel,U.stage||0,U.perform||0,S.x,S.y,
      U.walk?.obj?.id,U.reach?.obj?.id,U.selected,U.choices?.title,U.talk?.index,
      S.lang,S.guida,S.assist,S.mix,S.flags,S.bag,S.loose,S.puzzles,S.inquiry,hand&&[hand.start,hand.held,hand.moved,hand.multi]];
  }
  const ops={frame,event,checkpoint};
  function perform(kind,args,row){
    if(!row&&!active)return ops[kind](...args);
    events=[];date=row?row.date:Date.now();
    try{
      const answer=ops[kind](...args);
      const digest=checksum(JSON.stringify(state())+(kind==='frame'?answer:''));
      const actual={at:T,scene:S.id,events,digest};
      if(row)return actual;
      if(active.rows.length<maxRows)active.rows.push({kind,args,date,...actual});
      else active.full=true;
      return answer;
    }finally{date=null;events=null;}
  }
  function verify(trace){
    if(!trace||!trace.version||!Object.keys(version).every(k=>version[k]===trace.version[k]))
      return {ok:false,index:-1,reason:'Incompatible book, revision or release'};
    if(!Array.isArray(trace.rows)||!trace.rows.length||trace.rows.length>maxRows||trace.full)
      return {ok:false,index:-1,reason:'Empty, truncated or oversized session'};
    let index=-1;
    try{
      restore(trace.initial);
      for(index=0;index<trace.rows.length;index++){
        const row=trace.rows[index],a=row.args;
        const valid=row.kind==='event'?a.length===5&&['down','move','up','cancel'].includes(a[0])&&a.slice(1).every(Number.isFinite):
          row.kind==='frame'?a.length===1&&Number.isFinite(a[0]):row.kind==='checkpoint'&&a.length===0;
        if(!valid||!Array.isArray(a)||!Number.isFinite(row.date))throw Error('Invalid input row');
        const actual=perform(row.kind,a,row);
        for(const field of ['at','scene','events','digest']){
          if(JSON.stringify(actual[field])!==JSON.stringify(row[field]))
            return {ok:false,index,field,expected:row[field],actual:actual[field],at:actual.at,scene:actual.scene};
        }
      }
      return {ok:true,count:index,scene:S.id,time:T};
    }catch(error){return {ok:false,index,reason:error.message};}
  }
  function replay(trace){
    // Replays get a separate JS game and a separate, in-memory slot bank.
    const slots=trace?.initial?.slots;
    if(!Array.isArray(slots)||slots.length!==3)return {ok:false,index:-1,reason:'Missing initial slots'};
    const memory=slots.slice();
    const isolated=makeDevGame(()=>true,(i,s)=>{memory[i-1]=s;return true;},i=>memory[i-1]);
    return isolated.dev.verify(trace);
  }
  return {version,inspect:inspectState,start,stop,replay,verify,attempt,
    collect(value){observing=!!value;},clear(){attempts=[];},
    status(){return {rows:active?.rows.length,full:!!active?.full,attempts:attempts.length};},
    attemptList:exportAttempts,date:()=>date===null?Date.now():date,
    event:(...a)=>perform('event',a),frame:t=>perform('frame',[t]),checkpoint:()=>perform('checkpoint',[])};
})();
