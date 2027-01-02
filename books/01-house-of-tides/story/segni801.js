// The chalk touches the surviving stone. Each stroke can be followed with
// a finger or entered as two taps on its ends, in either direction.
;(function(M){
 var D=M.desk,L=caseL,ink='#2e190e';
 function cut(n,x,y,d,v){
   M.glyph(n,x+1,y+1.6,d,'#ffdea699',d*.087,v);
   M.glyph(n,x,y,d,ink,d*.074,v);
 }
 function chart(x,y){
   draw('save');draw('move',x,y);draw('turn',-.047);
   poly([-97,-53,93,-48,107,49,-110,48],'#e8c987','#976137',2.2);
   line([-78,-41,-42,-23,-43,-2,-29,41],'#546e76',4);
   line([-9,-42,10,-23,14,2,-7,42],'#496879',3);
   line([76,-37,55,-24,55,18,74,40],'#576e72',3);
   line([-95,14,-67,4,-43,12,-7,1,39,2,70,-3,93,0],'#844321',4.5);
   [1,2,3].forEach(function(n,i){M.glyph(n,-59+48*i,-18,30,ink,2.4);});
   draw('restore');
 }
 var oldIcon=icon;
 icon=function(id,x,y,w){
   if(id==='rapporto'&&x===751&&y===431&&S.id==='conti18')return chart(x,y);
   oldIcon(id,x,y,w);
 };
 var pic=scenePic;
 scenePic=function(name){
   pic(name);
   if(name==='leva'||name==='crollo'){
     // In both shots borrow the matching unmarked voussoir across the
     // arch. Keep the outer joints, the fallen stones and the faces.
     var fall=name==='crollo';
     draw('save');
     draw('cut',fall?[1004,164,1068,119,1117,168,1142,267,1041,283,1022,220]:
       [1010,179,1072,129,1137,195,1165,289,1052,305,1024,239]);
     draw('move',fall?1691:1663,fall?-171:-186);draw('scale',-1.37,1.36);
     draw('img',name,0,0,1500,1000);
     draw('restore');
     draw('save');draw('move',fall?1073:1083,fall?207:220);draw('turn',-.42);
     cut(2,0,-43,46);cut(1,0,0,45);cut(3,0,43,46);
     draw('restore');
   }
   if(name==='stanza'){
     // The first two carvings are painted into the arch. Recut these
     // stones from the neighbouring course before adding the third.
     draw('save');draw('move',950,293);draw('turn',-.42);
     draw('cut',[-36,-52,32,-53,35,57,-31,55]);
     draw('img','stanza',-39,-59,80,121,982,462,51,53);
     cut(2,0,-34,36);cut(1,0,1,35);cut(3,0,35,36);draw('restore');
   }
   if(name==='cappella'){
     cut(1,1078,693,49,'short');cut(2,1120,693,48);
   }
   if(name==='sotto'){
     draw('save');draw('cut',[125,218,218,213,218,409,119,413]);
     draw('img','sotto',114,210,111,208,240,221,69,199);draw('restore');
     [4,5,6].forEach(function(n,i){cut(n,145+48*i,296,49);});
     cut(1,192,370,50);cut(2,247,370,54);
     [3,8,9].forEach(function(n,i){cut(n,285+45*i,417,44);});
     M.glyph(7,1065,492,70,'#e1bd8566',4);
   }
 };
 // Only the uncovered end of the curve can be seen in the boatyard.
 M.plank=function(){M.glyph(8,1177,534,72,'#e6b781',4,'plank');};
 function openBoard(){
   draw('save');draw('clip',394,435,700,110,7);
   draw('img','archivio',394,435,700,110,742,398,99,47);
   cut(8,680,556,306,'plank');
   line([731,431,731,547],'#241711ae',9);
   draw('img','archivio',733,435,369,110,739,415,108,31);
   draw('restore');
 }
 var sea=seaAfter6;
 seaAfter6=function(){
   sea();
   if(!S.walk6&&S.id==='v8scafo'&&f('p8asse'))openBoard();
 };
 var choices=options;
 options=function(){
   if(S.id==='camera'&&U.choices.title==='Cosa vedi sotto le lettere?'){
     var c=U.choices;
     // Einar can stand by the second cut. Move the camera up to the
     // inscription, with the entire row above the two responses.
     scenePic('camera');inscription();
     box(154,603,1192,296,17,shade,gold,2);
     txt(c.title,750,650,32,gold,'book','center',1100);
     c.options.forEach(function(a,i){ribbon('pick:'+a[1],tr(a[0]),750,730+102*i,1080,82,false);});
     return;
   }
   choices();
   if(S.id==='riparazione'&&U.choices.title==='Che cosa significa la curva?'){
     // Preserve the actual point of the bow and magnify only that plank.
     box(912,409,471,253,14,shade,gold,2);
     draw('save');draw('move',923,424);draw('scale',.62,1);draw('move',-380,-378);openBoard();draw('restore');
     txt(L('Sotto l’asse','Under the plank'),1148,618,29,cream,'book');
   }
 };
 var trace=[
   [[352,477],[399,306]],[[466,585],[548,306]],[[611,585],[693,306]],
   [[1143,395],[1025,282]]
 ];
 function pointKey(i,k){return 'trace'+i+k;}
 function copyLine(i,color,width){
   var a=trace[i];
   if(i===3)M.glyph(2,995,437,462,color,width);
   else line(a[0].concat(a[1]),color,width);
 }
 M.define(null,'cross','La pietra sotto la croce|The stone beneath the cross',function(s){
   D.title('Segui i solchi tra i due estremi. Lascia aperte le lacune.|Trace each groove from end to end. Leave the gaps open.');
   draw('img','sotto',174,224,1152,442,607,439,294,134);
   for(var i=0;i<4;i++){
     var ok=D.chosen(s.bits,i);
     copyLine(i,'#160d08',16);copyLine(i,ok?'#ffde9e':'#c6975f',ok?11:6);
     trace[i].forEach(function(p,k){
       var label=pointKey(i,k);
       if(ok)return;
       oval(p[0],p[1],21,21,s.at===label?gold:'#122a3bf4','#ffdc99',3);
       oval(p[0],p[1],6,6,s.at===label?ink:gold);
       D.hit(label,p[0],p[1],101,101);
     });
   }
   if(!s.done)D.text(s.miss?'La linea finisce dove si rompe la pietra. Segui un solco solo.|The line ends where the stone breaks. Follow a single groove.':
     s.at?'Ora tocca l’altro estremo dello stesso solco.|Now touch the other end of that groove.':
     'Trascina il dito o tocca i due estremi di ciascun tratto.|Drag your finger or tap the two ends of each stroke.');
   else D.text('Tre linee, una più corta. Un cerchio spezzato.|Three lines, one shorter than the others. A broken circle.');
   if(!s.done)txt(D.count(s.bits)+' / 4',750,862,34,gold);
 },function(s,k){
   if(!/^trace[0-3][01]$/.test(k))return;
   var i=Number(k[5]);
   if(D.chosen(s.bits,i))return;
   s.miss=false;
   if(!s.at){s.at=k;return;}
   if(s.at[5]===k[5]&&s.at!==k){D.flip(s,i);s.done=s.bits===15;}
   else if(s.at!==k)s.miss=true;
   s.at='';
 });
 var send=event;
 event=function(kind,id,x,y,ms){
   var h=hand,drag=kind==='up'&&h&&h.primary===id&&!h.multi&&!h.done&&h.moved&&
     h.panel===U.panel&&/^m801:trace[0-3][01]$/.test(h.start);
   send(kind,id,x,y,ms);
   if(!drag||hand||U.panel!==h.panel)return;
   var last=at(x,y);
   if(!/^m801:trace[0-3][01]$/.test(last)||last===h.start)return;
   click(h.start,h.x0,h.y0);click(last,x,y);
 };
 var finds=[[4,242,353],[5,399,340],[6,555,347],[1,749,366],[2,899,352],
   [7,1183,542],[3,355,553],[8,556,575],[9,788,547]];
 M.define(null,'tomb','Il tumulo|The mound',function(s){
   var complete=s.bits===511;
   D.title(complete?'Un’incisione o due? Guarda il rombo ripassato.|One carving or two? Look where the diamond was recut.':
      'Trova i segni sulle pietre. Segna anche i solchi meno profondi.|Find the marks on the stones, including the shallowest grooves.');
   draw('img','sotto',127,242,506,185,550,428,230,110);
   draw('img','sotto',647,253,331,184,727,447,126,161);
   draw('img','sotto',147,447,831,197,570,453,348,149);
   draw('img','sotto',993,236,369,411,941,207,285,387);
   finds.forEach(function(p,i){
     var n=p[0],x=p[1],y=p[2];
     if(n===9)M.glyph(9,x+13,y+3,118,'#bb835a',5);
     M.glyph(n,x,y,119,n===7?'#d8b27f7b':'#1a0d08',8.5);
     M.glyph(n,x+1.4,y+2,119,n===7?'#b57e5077':'#f3c07d',5);
     if(D.chosen(s.bits,i))oval(x,y,66,66,null,gold,3);
     else D.hit('find'+i,x,y,143,147);
   });
   if(!complete)D.text('Sigurd   ·   Sono nove?|Sigurd   ·   Are there nine?');
   if(!complete)txt(String(D.count(s.bits)),750,858,41,gold);
   else if(!s.done){
     D.text(s.retry?'Aila   ·   Segui gli angoli. Quanti vertici diversi trovi?|Aila   ·   Follow the corners. How many different points are there?':
       'Aila   ·   Le due incisioni seguono lo stesso contorno?|Aila   ·   Do the two cuts follow the same outline?');
     D.button('two','Due forme|Two shapes',436,867,465);
     D.button('same','Una forma ripassata|One shape, recut',1032,867,564);
   }else D.text('Tre, due, uno quasi cancellato e altri tre. Nove.|Three, two, one almost gone, and three more. Nine.');
 },function(s,k){
   if(/^find[0-8]$/.test(k))s.bits=(s.bits||0)|(1<<Number(k[4]));
   if(s.bits===511){if(k==='same')s.done=true;if(k==='two')s.retry=true;}
 });
 M.finish=function(id,s){
   if(id==='cross'){
     earn('i_croce','Segno parziale sotto la croce. Possibile somiglianza.|yrsa>Possibile? Chi sei e cosa hai fatto a Einar?|aila>Sto facendo del mio meglio.',null,'Alla cappella, una croce copre parte di un segno più antico.')();
   }
   if(id==='tomb'){
     mark('i_eco');
     say('sigurd>Sono nove?|aila>Se consideriamo questi due la stessa forma, sì.|yrsa>Qualcuno fa un Marchio. Un altro ci mette sopra una croce. Poi rifanno il Marchio accanto.|aila>Una sequenza di interventi.|yrsa>Che è una storia con meno talento.|n>La risata di Yrsa tornò dalla parete. Per un istante appartenne a qualcun altro.','i_eco');
   }
 };
})(marks801);
