// The Beta 2 identifiers are now literal script keys. Migration is deliberately
// an identity map for the old actions, including in chapter snapshots.
var saveRevision=2, contentRevision=5, loadIssue='', protectedSave=false, protectedReason='';
function upgradeSave(q){
  if(!q||q.rev!==1)return q;
  if(q.volumeId&&q.volumeId!==book.id)return null;
  q.rev=saveRevision;q.content=contentRevision;q.volumeId=book.id;
  q.assist='adventure';q.mix=[65,45,75,90];
  if(!validStory(q))return null;
  var r=q.resume,keys={};
  if(book.series){
    storyData.forEach(function(c){
      c.steps.concat(c.extras).forEach(function(a){keys[a.flag]=true;});
    });
    function known(o){return Object.keys(o.flags).every(function(k){return keys[k]===true;});}
    if(!known(q)||!Object.keys(q.memory).every(function(ch){return known(JSON.parse(q.memory[ch]));}))return null;
  }
  if(r){
    if(r.scene!==q.id||r.selected&&!q.bag.includes(r.selected))return null;
    // Probe on an isolated copy. Never replace a live slot during validation.
    var original=S,prior=U,clock=T,grip=hand,points=building;
    try{
      S=JSON.parse(JSON.stringify(q));U=session();U.mode='play';T=0;hand=null;
      restoreSession();
      if(r.choice&&!U.choices||r.walk&&!U.walk||r.reach&&!U.reach)return null;
    }finally{S=original;U=prior;T=clock;hand=grip;building=points;}
  }
  return q;
}
function decodeSave(raw){
  try{
    var q=JSON.parse(raw),old=q&&q.rev===1;
    q=upgradeSave(q);
    if(validStory(q))return q;
    loadIssue=old?'Riferimento Beta 2 sconosciuto. Copia conservata.':'Versione o dati non validi. Copia conservata.';
  }catch(e){loadIssue='Partita illeggibile. Copia conservata.';}
  return null;
}
function chapterCopy(){
  return JSON.stringify({id:S.id,flags:S.flags,notes:S.notes,bag:S.bag,
    puzzles:S.puzzles,inquiry:S.inquiry,properties:S.properties,attempts:S.attempts,
    routes8:S.routes8,explore6:S.explore6,trials6:S.trials6,album6:S.album6});
}
function restoreChapterData(snap){
  ['puzzles','inquiry','properties','attempts','routes8','explore6','trials6','album6'].forEach(function(k){
    if(snap[k]===undefined)delete S[k];else S[k]=snap[k];
  });
}
function slotPicture(room,x,y,chapter,flags){
  draw('save');draw('clip',x,y,144,96,10);draw('move',x,y);draw('scale',.096,.096);
  if(book.series)drawRoom(room,chapter,flags);else scenePic(room);
  draw('restore');box(x,y,144,96,10,null,'#764621',2);
}
