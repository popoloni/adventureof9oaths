// The same speech cursor drives the picture, the caption, review, and resume.
// Keep the two thread scenes apart: the left wrist is felt only at sea.
;(function(){
  var previous=storyDraw6;
  function panel(x,y){
    box(0,0,1500,1000,0,'#071926');
    draw('img','scelte742',0,0,1500,750,x,y,768,384);
    box(0,750,1500,3,0,gold);return true;
  }
  storyDraw6=function(){
    var d=U.talk;
    if(d){
      var k=d.step74||d.storyKey6,j=d.index;
      // The confrontation still falls three lines from the end on a 7.x resume.
      if(k==='c12s2'&&j===d.lines.length-3)return panel(0,57);
      if(k==='c14s4'&&j>=3&&j<=5)return panel(768,59);
      if(k==='c18s5'&&j>=1&&j<=3)return panel(0,547);
      if(k==='c19s3'&&!j)return panel(768,548);
    }
    return previous();
  };
  // Reopen two pending choices made on versions up to 7.4.1. In the
  // new scene the fire is out of reach until the note has been read.
  // Never perform an action or infer a player's answer on reload.
  var restore=restoreChoice;
  restoreChoice=function(c){
    restore(c);
    if(U.choices||!c.source||!Array.isArray(c.anchor)||c.anchor.length!==2||
       !c.anchor.every(Number.isFinite))return;
    var step=currentStep();
    if(S.id==='c07'&&step.flag==='c07s2'&&c.source.kind==='objects'&&
       c.title==='Che cosa scegli?'&&JSON.stringify(c.options)===
       JSON.stringify([['Messaggio di N.','0'],['Braci','1'],['Lascia stare','2']])){
      var target=resumeSpot('c07s2');
      if(!target)return;
      U.anchor=c.anchor.slice();
      ask(c.title,[[step.label,go.bind(null,target)],['Braci',function(){
        note(caseL('Prima devo leggere il messaggio.','I should read the message first.'),2200);
      }],['Lascia stare',null]]);
      U.choices.source=c.source;
    }
    if(S.id==='c08'&&step.flag==='c08s4'&&available(step)&&f('c08s3')&&
       c.source.kind==='action'&&c.source.id==='sigurd'&&c.title==='Posso tornare per Ketil!'){
      U.anchor=c.anchor.slice();performStep(step,'',true);
      U.choices.source=c.source;
    }
  };
})();
