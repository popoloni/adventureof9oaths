// Mark a migrated save only after the volume adapters and validation have run.
// Do not change the established content revision, volume ID or storage key.
(function(){
 if(book.volume===4)return;
 var fresh=defaults,decode=decodeSave;
 defaults=function(){var q=fresh();q.pilot7=1;return q;};
 decodeSave=function(raw){var q=decode(raw);if(q)q.pilot7=1;return q;};
 if(book.beta!==7||[2,3].indexOf(book.volume)===-1)return;
 var title=cover,dispatch=click,gorge=book.volume===2;
 function available(){return U.mode==='title'&&!U.panel&&!S.started&&!protectedSave;}
 cover=function(){
  title();
  if(available())ribbon('pilot7',gorge?caseL('Prova la gola · 7','Try the gorge · 7'):caseL('Prova la Casa · 14','Try the House · 14'),1240,682,424,82);
 };
 click=function(id,x,y){
  if(id!=='pilot7')return dispatch(id,x,y);
  if(!available())return;
  U=session();U.mode='play';enter(gorge?'c07':'c14');
 };
})();
