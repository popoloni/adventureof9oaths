;(function(M){
 var D=M.desk,L=caseL,extra=['ladder','comb'];
 // Yue's copy arrives with the very same thorn as the previous epilogue.
 var previousStory=storyDraw6;
 storyDraw6=function(){
   if(!U.talk||U.talk.step74!=='c00s3')return previousStory();
   scenePic('corrieri744');box(0,0,1500,1000,0,'#071926cf');
   M.yueSheet(750,373,974);
   box(0,750,1500,250,0,'#071926');line([0,750,1500,750],gold,3);return true;
 };
 function sample(i){return i<9?i+1:extra[i-9];}
 // The child has never seen the catalogue. The third is mirrored, the
 // seventh upside down. The little ridge in eighth place is unfamiliar.
 function childDrawing(x,y,size,step,wide){
   for(var i=0;i<9;i++){
     var n=i===7?'wave':i+1,v=i===2?'mirror':i===6?'turned':'';
     var xx=x+step*(i%5),yy=y+size*(i<5?-.56:.55);
     draw('save');draw('move',xx,yy);draw('turn',.035*(i%5-2));
     M.glyph(n,1,-1,size,wide?'#b5987366':'#492d1d99',size*.101,v);
     M.glyph(n,0,0,size,wide?'#ffe9c9de':'#261e1b',size*.066,v);
     draw('restore');
   }
 }
 marks74=function(x,y,w,h){
   var sh=Math.round(764*h/w);
   draw('img','carbone74',x,y,w,h,0,Math.floor((508-sh)/2),764,sh);
   childDrawing(x+w*.096,y+h*.5,Math.min(w*.114,h*.42),w*.133,false);
 };
 // The same layout on the dark stone, in the final shot and its replay.
 var plate=showPlate6;
 showPlate6=function(i){
   plate(i);
   if(i===4)childDrawing(883,655,44,47,true);
 };
 M.define('c02s4','catalogue','Il catalogo|The catalogue',function(s){
   D.title('Scegli nove forme dall’ultimo foglio per il catalogo.|Choose nine forms from the last sheet for the catalogue.');
   [[1,2,3,4,5,6,7],[1,3,5,8,9]].forEach(function(a,i){
      var x=i?839:114,w=i?547:686;
      D.paper(x,226,w,171);
      txt(i?L('Cinque','Five'):L('Sette','Seven'),x+34,263,27,D.ink,'book','left',w-65);
      a.forEach(function(n,j){M.glyph(n,x+w/2+(j-.5*(a.length-1))*86,334,78,D.ink,5);});
   });
   D.paper(114,419,1272,213);
   txt(L('Undici','Eleven'),149,464,27,D.ink,'book','left',421);
   for(var i=0;i<11;i++)D.piece('keep'+i,sample(i),192+111.5*i,550,103,'',D.chosen(s.bits,i));
   var count=D.count(s.bits);
   txt(count+' / 9',1324,468,29,D.rust,'bold','right',220);
   if(s.done)D.text('Yue   ·   Qualcuno sceglie nove e poi copia nove.|Yue   ·   Someone chooses nine and then copies nine.');
   else{
     D.text(count===9?'Puoi ancora cambiare la tua selezione. Tocca una forma per toglierla.|You can still change your selection. Tap a shape to remove it.':
       'Tocca di nuovo una forma per toglierla.|Tap a shape again to remove it.',true);
     if(count===9)D.button('enter','Copio questi nove|Copy these nine',750,867,521,true);
   }
 },function(s,k){
   if(/^keep([0-9]|10)$/.test(k)){
      var i=Number(k.slice(4));
      if(D.chosen(s.bits,i)||D.count(s.bits)<9)D.flip(s,i);
   }
   if(k==='enter'&&D.count(s.bits)===9){
     S.flags.m801Catalogue=s.bits;s.done=true;
   }
 });
 var guests=[
   ['Il mercante|The merchant','13','Mercante   ·   Due. Questo l’ho visto su una cassa a Bergen.|Merchant   ·   Two. I saw this one on a chest in Bergen.'],
   ['La donna|The woman','8','Donna   ·   Ce l’ho sull’amuleto. È antico? L’ho comprato ieri.|Woman   ·   It’s on my amulet. Is it old? I bought it yesterday.'],
   ['Il ragazzo|The boy','2467','Ragazzo   ·   Questi quattro sono sul manico del mio attrezzo. Li ho incisi l’anno scorso.|Boy   ·   These four are on my tool handle. I carved them last year.']
 ];
 var pages=[4,6,9];
 M.define('c03s5','strangers','Il registro e il porto|The register and the harbour',function(s){
   var page=s.page||0;
   if(page<3){
     D.title('Conta le forme su ciascuna pagina del registro del Vallo.|Count the shapes on each page of the Wall register.');
     D.paper(137,243,1226,375);
     txt(L('Registro del Vallo','Wall register')+'   ·   '+['I','II','III'][page],185,311,40,D.ink,'book','left',862);
     var count=pages[page];
     for(var i=0;i<count;i++)M.glyph(i+1,750+(i-(count-1)*.5)*121,462,99,D.ink,6);
     D.text(s.retry?'Conta le incisioni, una per una.|Count the carvings one by one.':
        page===0?'Tre uomini, due donne. Un deposito salvato. Quanti segni nella prima serie?|Three men, two women. One storehouse saved. How many signs in the first sequence?':
        page===1?'Un’altra mano, più avanti nel registro.|Another hand, further on in the register.':
        'Le ultime pagine sono molto più tarde.|The final pages are much later.',!s.retry);
     [4,6,9].forEach(function(n,i){D.button('count'+n,String(n),410+340*i,867,230);});
     return;
   }
   D.title('Mostra i segni a tre persone al porto. Quali riconoscono?|Show three people at the harbour the signs. Which ones do they recognise?');
   D.paper(120,259,1260,205);
   var marked=s.focus===undefined?'':guests[s.focus][1];
   for(var j=1;j<=9;j++){
     var xx=750+(j-5)*133;
     if(marked.indexOf(j)>=0)oval(xx,359,60,60,'#ffdea4',D.rust,4);
     M.glyph(j,xx,359,99,D.ink,6);
   }
   guests.forEach(function(a,i){D.button('guest'+i,a[0],344+i*406,576,356,D.chosen(s.bits,i));});
   D.text(s.focus===undefined?'Prima quattro, poi sei, infine nove. E oggi?|First four, then six, finally nine. What about today?':guests[s.focus][2]);
 },function(s,k){
   var p=s.page||0;
   if(p<3&&/^count[469]$/.test(k)){
     s.retry=Number(k[5])!==pages[p];if(!s.retry)s.page=p+1;
   }else if(p===3&&/^guest[0-2]$/.test(k)){
     s.focus=Number(k[5]);s.bits=(s.bits||0)|(1<<s.focus);s.done=s.bits===7;
   }
 });
})(marks801);
