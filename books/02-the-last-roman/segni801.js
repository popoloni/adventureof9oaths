;(function(M){
 var L=caseL,D=M.desk;
 // A rubbing on wax, beside the actual clasp. Never place it over the body.
 M.buckle=function(){
   draw('save');draw('move',625,310);draw('scale',.86,.86);
   box(-254,-183,508,367,28,'#23170eed',gold,3);
   draw('save');draw('clip',-243,-171,486,344,22);
   draw('img','vallo741d',-243,-171,486,344,270,268,187,47);
   box(-243,-171,486,344,22,'#f3c375aa');draw('restore');
   [[-96,-20],[-1,62],[94,142]].forEach(function(a){line([a[0]-26,0,a[1]-26,0],D.rust,5);});
   var pos=[[-178,-56],[-70,-113],[65,-113],[173,-57],[179,49],[103,116],[0,116],[-100,116],[-181,48]];
   pos.forEach(function(a,i){
     var v=i===2?'added':i===6?'turned':'';
     M.glyph(i+1,a[0]+1,a[1]+2,83,'#ffe9b8',6,v);
     M.glyph(i+1,a[0],a[1],83,'#302014',6,v);
   });
   draw('restore');
 };
 var origins=['Orcadi|Orkney','Caithness|Caithness','Vallo|Wall','Senza luogo|No location'];
 M.define('c12s1','copies','Le quattro copie|The four copies',function(s){
   D.title(s.found?'Ruota il segno e confrontalo con gli altri.|Turn the sign and compare it with the others.':
      'Tocca il segno che differisce dalle altre tre copie.|Touch the sign that differs from the other three copies.');
   origins.forEach(function(p,i){
     var y=276+i*111;
     D.paper(118,y-51,1264,102);
     txt(D.local(p),156,y,30,D.ink,'book','left',230);
     for(var j=1;j<=9;j++){
       var x=437+(j-1)*110,odd=i===2&&j===7;
       if(odd&&s.found)oval(x,y,43,43,'#ffd895',D.rust,3);
       M.glyph(j,x,y,83,D.ink,5.1,odd&&!s.done?'turned':'');
       D.hit('copy'+i+j,x,y,109,102);
     }
   });
   if(s.done)D.text('Una pietra capovolta non fa un nuovo segno. Anche sulla fibbia la forca era rovesciata.|Turning a stone does not make a new sign. The fork was upside down on the buckle too.');
   else if(s.found){
      D.text('La forca. Quale estremità punta verso l’alto?|The fork. Which end points upwards?');
      D.button('turn','Mezzo giro|Half a turn',750,869,430);
   }else D.text(s.retry?'Aila   ·   Confronta la direzione dei due rami in ogni copia.|Aila   ·   Compare the direction of the two branches on each copy.':
     'Einar   ·   Quattro mani. Una ha guardato la pietra da un altro lato.|Einar   ·   Four hands. One looked at the stone from the other side.',!s.retry);
 },function(s,k){
   if(s.found){if(k==='turn'||k==='copy27')s.done=true;return;}
   if(k==='copy27')s.found=true;
   else if(/^copy[0-3][1-9]$/.test(k))s.retry=true;
 });
})(marks801);
