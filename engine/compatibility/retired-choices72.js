// These three Beta 2 prompts no longer have an equivalent answer. Return to
// the same interaction, without applying a choice or opening a new trial.
(function(){
  var legacy={
    3:[15,3,'einar','Dove mando le due guardie?',
       'Dal passaggio basso.','Con te alla scala. Se cede il tetto, torna.'],
    6:[10,3,'c10s3','Da che parte cerchi il mare?','A sud.','A ovest.'],
    7:[12,1,'c12s1','Come fai superare la corrente a tutti?',
       'Sbarca due casse prima degli ultimi quattro.','Imbarcali e correggi la rotta più tardi.']
  }[book.volume];
  function retired(q,r,c){
    var chapter=storyData[legacy[0]],step=chapter.steps[legacy[1]],source=c.source;
    return q.id===chapter.id&&q.room===chapter.room&&r.scene===q.id&&
      q.won===false&&q.talk===null&&r.selected===''&&!r.walk&&!r.reach&&
      q.flags&&!q.flags[step.flag]&&step.requires.every(function(k){return q.flags[k];})&&
      c.title===legacy[3]&&JSON.stringify(c.options)===JSON.stringify([[legacy[4],'0'],[legacy[5],'1']])&&
      Array.isArray(c.anchor)&&c.anchor.length===2&&c.anchor.every(Number.isFinite)&&
      source&&source.kind==='action'&&source.id===legacy[2]&&source.item===''&&source.before&&
      ['flags','bag','newItems'].every(function(k){
        return JSON.stringify(source.before[k])===JSON.stringify(q[k]);
      });
  }
  var upgrade=upgradeSave;
  upgradeSave=function(q){
    var r=q&&q.resume;
    if(q&&q.rev===1&&r&&r.choice&&retired(q,r,r.choice))delete q.resume;
    return upgrade(q);
  };
})();
