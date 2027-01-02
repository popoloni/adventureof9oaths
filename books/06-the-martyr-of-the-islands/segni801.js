;(function(M){
 var D=M.desk,L=caseL;
 var previous=storyDraw6;
 storyDraw6=function(){
   var d=U.talk;
   if(!d||d.step74!=='c19s4'||d.index!==0)return previous();
   drawRoom(S.room);box(0,0,1500,750,0,'#071926dc');M.yueSheet(750,381,1025);
   box(0,750,1500,250,0,'#071926');line([0,750,1500,750],gold,3);return true;
 };
 M.define('c19s4','date','La domanda di Yue|Yue’s question',function(s){
   D.title('La data è incompatibile con l’attribuzione. Che cosa scrivi ad Astrid?|The date conflicts with the attribution. What do you write to Astrid?');
   M.yueSheet(752,448,848);
   if(s.done)D.text('Una domanda verso ovest. Due copie per due rotte diverse.|A question sent west. Two copies, two different routes.');
   else{
     D.text(s.retry?'Una data impossibile non spiega il viaggio. Che cosa puoi verificare?|An impossible date cannot tell us how the shape travelled. What can you verify?':
       'Un solo segno sul margine. Nessuna firma.|One sign in the margin. No signature.',true);
     D.button('caution','La forma è simile. Verifica la data.|The shape is similar. Check the date.',412,868,648);
     D.button('origin','È qui che nacquero i Marchi.|The Marks began here.',1087,868,597);
   }
 },function(s,k){if(k==='origin')s.retry=true;if(k==='caution')s.done=true;});
})(marks801);
