;(function(M){
 var D=M.desk,L=caseL;
 M.define('c02s0','slab','L’utensile|The tool',function(s){
   D.title('Quale taglio ha un bordo più chiaro e più sottile?|Which cut has a lighter, thinner edge?');
   // Use an uncut part of the slab. The tool lies below the nine cuts.
   draw('img','incisioni744',108,253,1284,272,479,393,310,64);
   draw('img','incisioni744',108,524,1284,135,0,462,900,138);
   M.row(750,390,134,'#180f09','slab');
   for(var n=1;n<=9;n++){
     var x=750+(n-5)*134;
     if(s.choice===n)oval(x,390,64,76,null,n===9?gold:'#f0ab88',4);
     D.hit('cut'+n,x,390,134,210);
   }
   D.text(s.done?'Uno strumento diverso. Una mano diversa? O la stessa mano che ripassa un segno?|A different tool. Another hand? Or the same hand deepening an old cut?':
     s.choice?'Aila   ·   Guarda la patina sul bordo. Dove riflette ancora la luce?|Aila   ·   Look at the patina along the edge. Where does it still catch the light?':
     'Aila   ·   Prima guardiamo la lastra. Poi, se vuoi, l’Eco.|Aila   ·   First we look at the slab. Then, if you wish, the Echo.',!s.choice);
 },function(s,k){if(/^cut[1-9]$/.test(k)){s.choice=Number(k[3]);s.done=s.choice===9;}});
 M.define('c10s1','lintel','La Camera dei Nove|The Chamber of the Nine',function(s){
   D.title(!s.turned?'Ruota il rilievo in modo che coincida con l’architrave.|Turn the rubbing to match the lintel.':
     'Nella copia più piccola, quale forma si è allargata?|Which shape has spread out in the smaller copy?');
   var labels=['In basso|Low down','Architrave|Lintel','Alla croce|By the cross'];
   labels.forEach(function(t,i){
     var y=277+i*122;
     txt(D.local(t),96,y,29,cream,'book','left',230);
     if(i===1){
       draw('img','incisioni744',352,y-55,1024,110,479,393,310,64);
       M.row(864,y,109,'#ffe0a2','lintel');
     }else{
       D.paper(352,y-55,1024,110);
       if(i===0)M.row(864,y,109,'#88765c','faint');
       else{
          line([402,y-33,402,y+35],D.ink,6);line([379,y-13,426,y-13],D.ink,6);
          M.row(864,y,89,D.ink,'small');
          if(s.turned)for(var j=1;j<=9;j++){
            var x=864+(j-5)*89;
            if(s.n===j)oval(x,y,43,44,'#ecad4e44',D.rust,3);
            D.hit('width'+j,x,y,89,102);
          }
       }
     }
   });
   txt(L('Rilievo','Rubbing'),97,633,29,cream,'book','left',234);
   D.paper(352,584,1024,96);
   M.row(864,632,91,D.ink,s.turned?'lintel':'');
   if(!s.turned){
     D.text('Yrsa   ·   Tieni il foglio davanti alla pietra. Guarda la forca.|Yrsa   ·   Hold the sheet against the stone. Look at the fork.',true);
     D.button('turn','Gira il foglio|Turn the sheet',750,869,468);
   }else D.text(s.done?'Una porta troppo larga. La deformazione conserva la traccia del viaggio.|A door too wide. The distortion preserves the trace of the journey.':
     s.n?'Accanto alla croce, confronta i due stipiti della porta.|By the cross, compare the two jambs of the door.':
     'Il rilievo coincide. Adesso guarda la fila piccola accanto alla croce.|The rubbing matches. Now look at the small row by the cross.');
 },function(s,k){
   if(k==='turn')s.turned=true;
   if(s.turned&&/^width[1-9]$/.test(k)){s.n=Number(k[5]);s.done=s.n===4;}
 });
})(marks801);
