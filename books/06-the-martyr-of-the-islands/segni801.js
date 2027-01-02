;(function(M){
 var D=M.desk,L=caseL;
 function fragment(x,y,d){
   draw('save');draw('move',x,y);draw('scale',d/840,d/840);
   poly([-421,-208,420,-208,420,148,342,172,278,149,191,202,99,174,3,200,-73,155,-151,193,-293,179,-420,209],'#e8cda3','#845b3b',3);
   M.glyph(3,-290,-31,176,D.ink,13);
   txt(L('Data della copia','Date of the copy'),-151,-113,36,D.ink,'book','left',430);
   line([-148,-47,205,-47],'#816348',5);
   for(var j=-147;j<202;j+=29)line([j,-29,j+14,-29],D.rust,4);
   txt('?',280,-52,92,D.rust,'book');
   line([-151,38,306,38],'#96734c',5);line([-151,103,103,103],'#96734c',5);
   draw('restore');
 }
 var previous=storyDraw6;
 storyDraw6=function(){
   var d=U.talk;
   if(!d||d.step74!=='c19s4'||d.index!==0)return previous();
   previous();box(0,0,1500,750,0,'#071926dc');fragment(750,381,1025);return true;
 };
 M.define('c19s4','date','La domanda di Yue|Yue’s question',function(s){
   D.title('La data è incompatibile con l’attribuzione. Che cosa scrivi ad Astrid?|The date conflicts with the attribution. What do you write to Astrid?');
   fragment(752,448,848);
   if(s.done)D.text('Una domanda verso ovest. Due copie per due rotte diverse.|A question sent west. Two copies, two different routes.');
   else{
     D.text(s.retry?'Una data impossibile non spiega il viaggio. Che cosa puoi verificare?|An impossible date cannot tell us how the shape travelled. What can you verify?':
       'Un solo segno sul margine. Nessuna firma.|One sign in the margin. No signature.',true);
     D.button('caution','La forma è simile. Verifica la data.|The shape is similar. Check the date.',412,868,648);
     D.button('origin','È qui che nacquero i Marchi.|The Marks began here.',1087,868,597);
   }
 },function(s,k){if(k==='origin')s.retry=true;if(k==='caution')s.done=true;});
})(marks801);
