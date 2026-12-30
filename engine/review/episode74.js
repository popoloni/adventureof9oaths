// Tag the *displayed* action in review notes, even if its effects have
// already advanced the objective. Read only the state visible to this player.
(function(diary){
 var context=diary.context;
 diary.context=function(pin,display){
   var c=context(pin,display),d=U.talk,t=U.trial6;
   var line=d&&d.lines[d.index],step=t||(d&&(d.step74||d.storyKey6))||'';
   var key=book.revision+' / '+('0'+book.volume).slice(-2)+' / '+S.id;
   if(step&&step!==S.id)key+=' / '+step;
   if(line)key+=' / '+(d.index+1);
   c.body+='\n'+caseL('Riferimento','Reference')+'   '+key;
   c.body+='\n'+caseL('Guida','Guide')+' '+(S.guida?'ON':'OFF')+
     '   ·   '+caseL('Movimento ridotto','Reduced motion')+' '+(S.still6?'ON':'OFF');
   return c;
 };
})(reviewDiary73);
