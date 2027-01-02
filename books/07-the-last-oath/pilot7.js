// 7.0 · F04. The road is open, but the clipping arrives in chapter nine.
(function(){
  var port=expeditions6.areas.find(function(a){return a.id==='porto';});
  port.fromChapter7=9;
  port.earlyQuest7='Esplora le vie di Kirkwall. Dove si cambiano i cavalli?~Explore Kirkwall. Where can a rider change horses?';
  port.earlyWants7={fionn:'Voglio sapere da dove arrivano le voci del mercato.~I want to know where the market rumours come from.'};
  port.description7=port.returned;

  // The lexical comparison now gates Edric's first answer. The five-copy
  // record still belongs to Fionn and is unavailable until the second trial.
  var chain=trialsByStep6.c10s4,word=chain.pages.shift();
  word.confirm=['Interroga Edric','Question Edric'];
  trialDefine6('c10s3',{title:chain.title,label:['Einar · Il confronto','Einar · Comparing the texts'],pages:[word]});
  chain.title=chain.pages[0].title;

  // F05. The load-line action is the sole source of truth. No saved counter
  // to reconcile on chapter replay. Journal entries track the current total.
  var dock=expeditions6.areas.find(function(a){return a.id==='evacuazione';});
  var boarding=storyData[11].steps[5],load=storyData[12].steps[1];
  var previous='Si imbarcarono in sessantaquattro.';
  var waiting=casePhrase('Sessanta persone a bordo. Quattro aspettano ancora sul pontile.',
                         'Sixty people aboard. Four are still waiting on the jetty.');
  var aboard=casePhrase('Sbarcarono due casse. Salirono gli ultimi quattro. Sessantaquattro a bordo.',
                        'Two crates came off. The last four boarded. Sixty-four aboard.');
  boarding.after=boarding.after.replace(previous,waiting);
  load.after+='|n>'+aboard;
  var half=casePhrase('Sessantadue a bordo. Due persone aspettano ancora sul pontile.',
                      'Sixty-two aboard. Two people are still waiting on the jetty.');
  // Keep the 7.x tally format in saves, separately from the spoken text.
  boarding.memo=waiting;
  boarding.tallies=[waiting,half,aboard];
  dock.tally=tally;
  function tally(state){
    if(!Array.isArray(state.notes)||!state.flags)return;
    var i=state.notes.findIndex(function(line){return line===previous||line===waiting||line===half||line===aboard;});
    var p=state.trials6&&state.trials6.c12s1;
    if(i>=0)state.notes[i]=state.flags.c12s1||(p&&p.focus===3)?aboard:(p&&p.focus===2)?half:waiting;
  }
  var previousMark=mark;
  mark=function(key,memo){
    if(key==='c12s1'&&S.notes.includes(waiting))S.notes[S.notes.indexOf(waiting)]=aboard;
    previousMark(key,memo);
  };
  var previousPaint=dock.paint;
  dock.paint=function(i,c){
    previousPaint(i,i===7&&f('c11s5')?12:c);
  };
  dock.description7=function(i,c){
    if(i===7&&(f('c11s5')||c>=12))return dock.returned(7,12);
  };

  function updateChapter(state){
    tally(state);
    var p=state.trials6&&state.trials6.c10s4;
    if(!p)return;
    // Beta 6 page 1 already holds the copy sequence. Keep every step,
    // including the cursor, hint count, open/closed state and completion.
    if(p.index===1)p.index=0;
    else if(p.index===0&&!p.done&&caseInt(p.help,0,word.hints.length)&&trialCursorValid6(p,word)){
      // These players already heard Edric in Beta 6. Do not replay him
      // or interpret the old word checkboxes as deliveries.
      p.seen=0;p.help=0;
    }
  }
  var previousUpgrade=upgradeSave;
  upgradeSave=function(q){
    q=previousUpgrade(q);
    if(!q||q.pilot7!==undefined)return q;
    updateChapter(q);
    if(q.memory)Object.keys(q.memory).forEach(function(k){
      var chapter=JSON.parse(q.memory[k]);
      updateChapter(chapter);
      q.memory[k]=JSON.stringify(chapter);
    });
    function updateLine(line){if(Array.isArray(line)&&line[1]===previous)line[1]=waiting;}
    if(q.talk&&Array.isArray(q.talk.lines))q.talk.lines.forEach(updateLine);
    if(Array.isArray(q.log))q.log.forEach(updateLine);
    return q;
  };
})();
