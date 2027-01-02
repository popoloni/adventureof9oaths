// Special pocket shared across viewpoints. The three acquisitions/uses are
// keyed to existing story flags so old and chapter-select saves retain them.
;(function(A,M){
 var v=book.volume,t=A.t;
 var objects={
  2:['Calco della fibbia~Buckle impression',
   ['c02s1','cappella801','Premi la cera sui nove segni della fibbia.~Press the wax onto the nine signs of the buckle.','Nove sul bronzo. Il settimo è capovolto.~Nine on bronze. The seventh is upside down.'],
   ['c12s1','appunti744','Accosta il calco alla terza copia, quella del Vallo.~Lay the wax beside the third copy, the Wall’s.','Il calco è accanto alla copia del Vallo.~The impression lies next to the Wall copy.'],
   ['c16s0','tavolo744','Posa il calco accanto alla fibbia di Lucius.~Lay the impression beside Lucius’s buckle.','Lucius riavvolge la fibbia. Il bronzo da solo non dà un nome al messo.~Lucius wraps the buckle again. Bronze alone cannot name the messenger.']],
  3:['Copia della Casa~House copy',
   ['c11s2','archivio','Sfila la copia del Nono dal libro di Runa.~Take the copy of the Ninth out of Runa’s book.','Finché il Custode giudichi…~Until the Custodian judges…'],
   ['c16s3','fili744','Affianca la copia della Casa alle altre tre.~Lay the House copy beside the other three.','Quattro testi sul tavolo di Aila.~Four texts on Aila’s table.'],
   ['c17s0','thing744','Metti la versione precedente sul leggio, col nuovo testo.~Place the earlier version with the new text on the lectern.','Le due lezioni viaggiano insieme.~Both readings travel together.']],
  4:['Carta di Yue~Yue’s map',
   ['c00s3','adunanza_3_744','Copia i quattro segni, uno alla volta, fino al margine bruciato.~Copy each of the four signs up to the burnt edge.','Quattro segni e il bianco.~Four marks and blank paper.'],
   ['c08s4','studio_2_744','Accosta la carta di Yue al disegno di Einar.~Lay Yue’s half beside Einar’s drawing.','Le due scale sono diverse.~The two scales differ.'],
   ['c15s3','prove_0_744','Posa la carta di Yue sulla mappa delle strade.~Lay Yue’s half on the map of roads.','Riporto solo i quattro segni che ho visto.~I transfer only the four signs I saw.']],
  5:['Quarantacinque giorni~Forty-five days',
   ['c12s4','seggio744','Incidi i giorni sulla cera, una fila di quindici per volta.~Cut the days into the wax, one row of fifteen at a time.','Quarantacinque giorni per verificare i nomi.~Forty-five days to check the names.'],
   ['c15s1','cortile','Conta i giorni trascorsi, fino alla settima tacca della seconda fila.~Count up to the seventh notch of the second row.','Ventidue giorni trascorsi. Ne restano ventitré.~Twenty-two days gone. Twenty-three left.'],
   ['c18s3','cantiere744','Metti la tavoletta accanto all’accordo firmato.~Lay the tablet beside the signed agreement.','La scadenza resta accanto alle firme.~The deadline stays beside the signatures.']],
  6:['La cera intatta~Unmarked wax',
   ['c05s5','imposta744','Riprendi da Sigurd la cera intatta.~Take back the unmarked wax from Sigurd.','Lo stilo non ha toccato la cera.~The stylus never touched the wax.'],
   ['c08s2','verbale744','Riponi la cera con le due deposizioni.~File the wax with the two statements.','Due voci. Nessun ordine inciso.~Two voices. No order cut in wax.'],
   ['c12s3','assemblea744','Runa · Non scriverò su questa cera. Passami il foglio.~Runa · I won’t write on this wax. Pass me the sheet.','La cera è rimasta una prova.~The wax remains evidence.']],
  7:['Mantello di Lucius~Lucius’s mantle',
   ['c04s4','borsa744','Trova i tre rammendi sulla lana.~Find the three darns in the wool.','Stoffa scura. Tre rammendi.~Dark cloth. Three darns.'],
   ['c13s5','fumo744','Porta il mantello fuori dal fuoco.~Carry the mantle out of the fire.','Un foro di brace. Il mantello è salvo.~One ember hole. The mantle is safe.'],
   ['c14s5','mantello744','Ripiega il mantello insieme alla nota sulle riparazioni.~Fold the mantle with the repair note.','I rammendi sono documentati. Nessun successore presunto.~The darns are recorded. No successor is assumed.']]
 };
 var r=objects[v];
 A.hasObject=function(){return !!r&&f(r[1][0]);};
 if(!r)return;
 A.object={name:r[0],notes:function(){return r.slice(1).filter(function(a){return f(a[0]);}).map(function(a){return a[3];});}};
 r.slice(1).forEach(function(a,i){
   var pages=A.works[a[0]]||(A.works[a[0]]=[]);
   pages.unshift({use:i,pic:a[1],prompt:a[2],result:a[3]});
 });
 var map=[[.23,.52],[.41,.4],[.58,.65],[.74,.4]],darns=[[.30,.32],[.745,.405],[.574,.575]];
 function image(id,x,y,w){draw('img',id,x-w/2,y-w/2,w,w);}
 function sheet(x,y,w){image(v===3?'ricordo801':'foglio801',x,y,w);}
 function signs(x,y,w,withTurn){
   for(var j=1;j<=9;j++)M.glyph(j,x+(j-5)*w*.071,y,w*.071,'#ffe7aa',null,j===7&&withTurn?'turned':j===3?'added':'');
 }
 function place(a,x,y,w){return [x+w*(a[0]-.5),y+w*(a[1]-.5)];}
 function ticks(x,y,w,n,passed){
   for(var j=0;j<n;j++){
     var xx=x+w*((j%15)-7)*.043,yy=y+w*(Math.floor(j/15)-1)*.118;
     line([xx+w*.006,yy-w*.036,xx-w*.006,yy+w*.036],j<passed?'#ffcd81':'#461507',w*.009);
   }
 }
 function item(x,y,w,n,passed){
   image(v===2?'calco801':'ricordo801',x,y,w);
   if(v===2&&n)signs(x,y,w,true);
   if(v===3){
     M.glyph(9,x,y-w*.15,w*.133,'#703f20',w*.007);
     txt('IX',x,y,w*.082,'#502f21','book');
     if(w>240)txt(t('Finché il Custode giudichi…~Until the Custodian judges…'),x,y+w*.13,w*.05,'#502f21','italic','center',w*.72);
   }
   if(v===4)map.slice(0,n).forEach(function(a,i){
     var b=place(a,x,y,w);M.glyph([1,4,5,6][i],b[0],b[1],w*.124,'#30160f',w*.009);
   });
   if(v===5)ticks(x,y,w,n,passed||0);
   if(v===7&&f('c13s5')){
     oval(x+w*.02,y-w*.033,w*.026,w*.031,'#170d09','#6d492f',w*.008);
   }
 }
 A.object.paint=function(x,y,w){item(x,y,w,45,f('c15s1')?22:0);};
 var layouts={
   c04s4:[darns,930],c00s3:[map,954],
   c12s4:[[[.5,.382],[.5,.5],[.5,.618]],929],
   c15s1:[[[.5,.382],[.327,.5]],929]
 };
 function target(id,x,y,w,h){zone('o801:'+id,x-w/2,y-h/2,w,h);}
 function detail(w,s,layout){
   var key=w.step,n=s.count||0,size=layout[1],x=750,y=v===4?553:516;
   item(x,y,size,v===4?0:key==='c12s4'?15*n:45,key==='c15s1'?[0,15,22][n]:0);
   layout[0].forEach(function(a,i){
     var b=place(a,x,y,size),hit=!!(s.bits&(1<<i));
     if(v===4)M.glyph([1,4,5,6][i],b[0],b[1],112,hit?'#381809':'#8c5c37',hit?9:5);
     if(v===7&&hit)oval(b[0],b[1],67,47,null,gold,4);
     if(v===5&&!hit){
       var wide=key==='c15s1'&&i===1?258:592;
       box(b[0]-wide/2,b[1]-43,wide,86,8,'#ffe1ae0a','#e3b98599',2);
     }
     if(!hit)target('mark'+i,b[0],b[1],v===5?wide:151,v===5?92:133);
   });
   if(v===5)txt(String(key==='c15s1'?[0,15,22][n]:n*15),750,781,46,cream,'book');
 }
 function destination(w,p){
   if(v===2){
     if(p.use===1){
       ['Orcadi~Orkney','Caithness','Vallo~Wall','?'].forEach(function(a,i){
         var x=755+241*(i%2),y=332+309*Math.floor(i/2);
         x+=100*(i%2);
         sheet(x,y,265);txt(t(a),x,y-26,32,ink,'book');
         txt(A.roman[i],x,y+32,34,ink,'book');
         target(i===2?'to':'other'+i,x,y,241,200);
       });
       return;
     }
     image('ricordo801',980,477,795);signs(980,489,795,true);
   }else if(v===6&&p.use===2){
     actBody('runa',1213,830,534,-1,0,false,true,actorSeed('runa'),1);
     target('to',1213,547,385,588);return;
   }else if(v===4&&p.use===2){
     target('to',1205,489,573,510);return;
   }else if(v===3&&p.use===1||v===6&&p.use===1){
     // The actual three sheets or the two original depositions stay visible.
   }else if(v===6&&p.use===0){
     actBody('sigurd',1060,835,546,-1,0,false,false,actorSeed('sigurd'),1);
   }else if(v===7&&p.use===1){
     box(811,417,480,111,12,shade,gold,2);
     txt(t('Fuori · La strada~Out · The road'),1051,472,36,cream,'book');
     target('to',1051,472,480,111);return;
   }else{
     var cx=v===3?1190:989;
     sheet(cx,472,565);
     var words={3:'Nuovo testo~Revised text',4:p.use===1?'Einar':'Strade~Roads',5:'Sigurd   ·   Aila',6:'Runa',7:'Tre rammendi~Three darns'};
     txt(t(words[v]),cx,440,44,ink,'italic','center',406);
     if(v===4){
       [1,4,5,6].forEach(function(a,i){M.glyph(a,867+80*i,523,71,ink);});
     }else if(v===7)txt(t('Lana scura · Lucius~Dark wool · Lucius'),989,526,30,ink,'book');
     else if(v===5)line([842,492,1131,492],'#754c25',2);
   }
   target('to',1055,478,836,485);
 }
 A.drawUse=function(p,s){
   var w=S.leaf801,layout=layouts[w.step],n=s.count||0;
   scenePic(p.pic);
   if(w.step==='c13s5'&&s.done)scenePic('gelate744');
   box(0,0,1500,1000,0,'#06132251');
   box(0,0,1500,146,0,shade);
   var prompt=s.done?p.result:p.prompt;
   wrap(t(prompt),70).forEach(function(l,i){txt(l,750,54+i*46,35,cream,'book','center',1410);});
   if(layout)detail(w,s,layout);
   else{
     var collect=p.use===0&&(v===3||v===6),refuse=v===6&&p.use===2;
     if(!s.done||v!==7||p.use!==1){
       if(!collect||v===6&&!s.done)destination(w,p);
     }
     var x=collect?(v===6?518:750):275,y=490,size=collect?626:449;
     if(v===3&&collect)icon('libro',784,507,802);
     if(s.done){
       if(v===7&&p.use===2)item(954,508,448,1);
       else if(refuse){item(248,510,398,1);sheet(1010,616,308);}
       else if(v===4&&p.use===2)item(1065,542,416,4);
       else if(v===7&&p.use===1)item(745,529,534,1);
       else if(v===3&&p.use===1)item(725,730,309,1);
       else item(collect?750:385,516,447,45,v===5?22:0);
     }else{
       var dragging=hand&&hand.start==='o801:take'&&hand.moved&&!hand.multi;
       if(refuse){
         item(252,y,403,45);
         sheet(dragging?hand.x:740,dragging?hand.y:y,492);
         target('take',740,y,449,391);
       }else{
         item(dragging?hand.x:x,dragging?hand.y:y,size,v===2&&!p.use?0:45,v===5?22:0);
         target('take',x,y,size*.9,size*.64);
       }
       if(s.held&&!dragging)box((refuse?740:x)-size*.48,490-size*.35,size*.96,size*.7,15,null,gold,4);
     }
   }
   if(s.done){
     targets=[];ribbon('o801:go',t('Continua~Continue'),750,915,475,88,true);
   }
   else{
     var guide=layout?(n+' / '+layout[0].length):p.use===0&&(v===3||v===6)?'Tocca per riporre nella borsa.~Tap to put it in the bag.':s.held?'Tocca il punto dove posarlo.~Tap where it belongs.':'Tocca l’oggetto e poi la destinazione, oppure trascinalo.~Tap the object and then its destination, or drag it.';
     if(s.error)guide=w.step==='c12s1'?'Orcadi, Caithness, Vallo. La terza copia.~Orkney, Caithness, Wall. The third copy.':v===5?'Parti dalla prima fila.~Start at the top row.':guide;
     box(0,852,1500,148,0,shade);txt(t(guide),750,921,32,gold,'book','center',1390);
   }
 };
 A.tapUse=function(p,s,id){
   if(s.done)return id==='o801:go';
   var layout=layouts[S.leaf801.step],n=s.count||0;
   if(layout){
     if(!/^o801:mark[0-3]$/.test(id))return false;
     var i=Number(id.slice(-1));
     if(!layout[0][i]||s.bits&(1<<i))return false;
     if(v===5&&i!==n){s.error=true;return false;}
     s.error=false;s.bits=(s.bits||0)|(1<<i);s.count=n+1;
     s.done=s.count===layout[0].length;
   }else if(id==='o801:take'){
     s.held=true;s.done=p.use===0&&(v===3||v===6);
   }else if(s.held){
     s.done=id==='o801:to';s.error=!s.done;
   }
   return false;
 };
})(scribe801,marks801);
