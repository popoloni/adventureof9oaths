// A sighting belongs to a place and an observation, never to an Oath.
// A future volume carries only what was already known. No cross-game save.
;(function(M){
 var L=caseL,all='123456789';
 var names=['','Tre linee|Three lines','Cerchio spezzato|Broken circle','Spina|Thorn',
  'Porta dall’alto|Door from above','Doppia linea|Double line','Angolo|Angle','Forca|Fork',
  'Curva e punto|Curve and point','Segno chiuso|Closed stroke'];
 var degrees=['Documentato|Documented','Probabile|Probable','Tradizione|Tradition','Ignoto|Unknown'];
 var places801=[
  [1,'copia','123',0,'Casa · arco murato|House · walled arch'],
  [1,'esame','123',1,'Archivio · fibbia e calco|Archive · buckle and cast'],
  [1,'p8asse','8',3,'Cantiere · solo la curva|Boatyard · curve alone','plank'],
  [1,'i_croce','12',1,'Cappella · sotto la croce|Chapel · under the cross','short'],
  [1,'i_eco','12345689',0,'Tumulo · tre pietre|Mound · three stones'],
  [1,'i_eco','7',1,'Tumulo · quasi cancellato|Mound · nearly erased'],
  [1,'latino',all,0,'Camera · sotto il latino|Chamber · below the Latin'],
  [1,'p18Vallo','123',1,'Carta del Vallo|Chart of the Wall'],
  [2,'c00s2',all,0,'Britannia · pietra del 410|Britannia · stone of 410'],
  [2,'c02s0',all,0,'Orcadi · fibbia del messo|Orkney · messenger’s buckle','buckle'],
  [2,'c09s5',all,1,'Vallo · scavo al forte|Wall · fort excavation'],
  [2,'c12s1',all,1,'Vallo · quattro copie|Wall · four copies','fort'],
  [3,'c02s0','12345678',0,'Casa · lastra incisa|House · carved slab'],
  [3,'c02s0','9',1,'Casa · ripasso più tardo|House · possible later cut'],
  [3,'c10s1',all,0,'Camera · architrave|Chamber · lintel','turned'],
  [3,'c10s1','14',1,'Camera · usura e copie|Chamber · wear and copies','chamber'],
  [4,'c00s2','1456',0,'Cina · carta strappata|China · torn map'],
  [4,'c03s2','123',0,'Costantinopoli · arco|Constantinople · arch','added'],
  [4,'c06s1','134',1,'Lin Wei · somiglianze|Lin Wei · resemblances','added'],
  [4,'c06s1','67',3,'Lin Wei · ruotati|Lin Wei · turned','lin'],
  [4,'c15s3','1456',1,'Mappa delle strade|Map of roads'],
  [5,'c03s3','3',3,'Yue · mancano riscontri|Yue · no record','added'],
  [5,'c11s4','123',0,'Elenco dei guadi|List of fords','added'],
  [5,'c11s4',all,2,'Yrsa · racconti di passaggi|Yrsa · tales of crossings'],
  [6,'c19s4','3',3,'Yue · data impossibile|Yue · impossible date'],
  [7,'c00s4','3',0,'La copia di Yue · prima di Lucius|Yue’s copy · before Lucius'],
  [7,'c02s4',all,0,'Yue · tre fogli|Yue · three sheets'],
  [7,'c03s2','5',1,'Banchina · bordo rotto|Quay · chipped edge','chip'],
  [7,'c03s5',all,0,'Vallo · registro|Wall · register'],
  [7,'c03s5','13',2,'Mercante · Bergen|Merchant · Bergen'],
  [7,'c03s5','8',2,'Donna · amuleto|Woman · amulet'],
  [7,'c03s5','2467',2,'Ragazzo · manico|Boy · handle'],
  [7,'c19s3','12345679',0,'Porto · disegno a carbone|Harbour · charcoal drawing','child']
 ];
 var notes=[
  [1,'copia','Possibile somiglianza. Quanto manca alla figura?|Possible resemblance. How much of the figure is missing?'],
  [1,'nove','Persone, luoghi, compiti, famiglie, giuramenti. Cinque idee, nessuna scelta.|People, places, tasks, families, oaths. Five ideas, none chosen.'],
  [2,'c12s1','Una pietra capovolta non fa un nuovo Marchio.|Turning a stone does not make a new Mark.'],
  [3,'c10s1','La quarta figura, troppo larga, tradisce una copia di una copia.|The fourth figure is too wide. A copy of a copy.'],
  [4,'c06s1','Somiglianza non equivale a identità. Identità non equivale a origine comune.|Resemblance is not identity. Identity is not common origin.'],
  [5,'c11s4','Dappertutto passaggi. Di giuramenti, nessuna traccia.|Crossings everywhere. No trace of oaths.'],
  [6,'c19s4','Una domanda viaggia verso ovest. Può essere giusta quella data?|A question travels west. Can the date be right?'],
  [7,'c02s4','Per fare la fila qualcuno ha scelto. L’ho appena fatto anch’io.|Someone chose the row. I just did it too.'],
  [7,'c19s3','Due segni rovesciati. L’ottavo, per noi, è nuovo.|Two signs reversed. The eighth is new to us.']
 ];
 function known(r){
   if(r[0]===7&&r[1]==='c19s3'&&S.trials6&&S.trials6.c19s3&&S.trials6.c19s3.alt)return false;
   return r[0]<book.volume||r[0]===book.volume&&!!f(r[1]);
 }
 function partial(n){return n===8&&book.volume===1&&!f('i_eco')&&!f('latino');}
 function label(n){return partial(n)?L('Curva','Curve'):t(names[n]);}
 function t(s){var a=s.split('|');return L(a[0],a[1]);}
 function variant(r,n){
   switch(r[5]){
    case 'child':return n===3?'mirror':n===7?'turned':'';
    case 'lin':return n===6?'east':'turned';
    case 'chamber':return n===1?'worn':'drawn';
    case 'buckle':return n===3?'added':n===7?'turned':'';
    case 'fort':return n===7?'turned':'';
    default:return r[5];
   }
 }
 function sightings(n){return places801.filter(function(r){return known(r)&&r[2].indexOf(n)>=0;});}
 function open(){
   var old=U.panel;
   U.markBack801={panel:old,back:U.back,page:U.page};
   panel('marks801',old);
   U.markIdx801=1;U.markAppendix801='';
   var recent=places801.filter(known).pop();
   if(recent)U.markIdx801=Number(recent[2][0]);
 }
 function tap(id){
   if(U.panel!=='marks801')return false;
   var b=U.markBack801;
   if(id==='back'||id==='m801:back'){
     if(!b){back();return true;}
     panel(b.panel,b.back);U.page=b.page;return true;
   }
   if(id==='m801:variants'||id==='m801:catalogue'){
     U.markAppendix801=U.markAppendix801===id?'':id;return true;
   }
   if(id==='m801:older')U.page++;
   if(id==='m801:newer')U.page=Math.max(U.page-1,0);
   if(/^m801:cell[1-9]$/.test(id)){U.markAppendix801='';U.markIdx801=Number(id.slice(-1));U.page=0;}
   return true;
 }
 function render(){
   var selected=U.markIdx801||1,rows=sightings(selected).reverse(),seen=rows.length>0;
   var recent=notes.filter(known).pop(),limit=6;
   var pages=Math.max(1,Math.ceil(rows.length/limit)),p=clamp(U.page||0,0,pages-1);
   box(0,0,1500,1000,0,'#071c29f9');
   txt(L('TACCUINO   /   I MARCHI','NOTEBOOK   /   THE MARKS'),76,88,36,gold,'book','left',930);
   ribbon('m801:back',L('Torna','Back'),1282,85,275,78,false);
   txt(L('Scegli una forma','Select a shape'),74,182,32,cream,'book','left',610);
   var full=book.volume!==1||f('i_eco')||f('latino'),slot=0;
   for(var n=1;n<=9;n++){
     var a=sightings(n);if(!full&&!a.length)continue;
     var x=161+199*(slot%3),y=297+181*Math.floor(slot/3),active=n===selected;
     slot++;
     box(x-93,y-83,186,166,13,active?'#ffe5b8':a.length?'#cfbd9d':'#173443',active?gold:'#846647',active?4:1);
     if(a.length){M.glyph(n,x,y-18,92,null,null,partial(n)?'plank':'');txt(label(n),x,y+52,24,ink,'bold','center',174);}
     else txt('·',x,y,46,'#9baca4');
     zone('m801:cell'+n,x-93,y-83,186,166);
   }
   box(700,163,735,615,18,'#0e293a','#a58555',2);
   if((book.volume===3&&f('c10s1'))||book.volume>3){
     ribbon('m801:variants',L('Varianti','Variants'),664,85,275,78,U.markAppendix801==='m801:variants');
   }
   if(book.volume===7&&f('m801Catalogue')){
     ribbon('m801:catalogue',L('Catalogo','Catalogue'),970,85,280,78,U.markAppendix801==='m801:catalogue');
   }
   if(U.markAppendix801==='m801:variants'){
     txt(L('Come cambia una copia','How a copy changes'),746,215,34,gold,'book','left',642);
     var changes=[
       [1,'worn','Un taglio consumato|One cut worn away'],
       [7,'turned','Una pietra capovolta|A stone turned over'],
       [3,'added','Un tratto aggiunto|An extra stroke'],
       [4,'drawn','Una copia di una copia|A copy of a copy'],
       [2,'tidied','Ipotesi · lacuna colmata|Possibility · gap filled in']
     ];
     changes.forEach(function(a,i){
       var y=304+94*i;
       M.glyph(a[0],783,y,72,cream,5);M.glyph(a[0],900,y,72,gold,5,a[1]);
       line([829,y,852,y,845,y-7,852,y,845,y+7],'#9fbac1',2);
       txt(t(a[2]),972,y,27,cream,'normal','left',414);
     });
   }else if(U.markAppendix801==='m801:catalogue'){
     txt(L('Le nove forme che ho scelto','The nine shapes I chose'),746,215,34,gold,'book','left',642);
     var j=0;
     for(var i=0;i<11;i++)if(f('m801Catalogue')&(1<<i)){
       M.glyph(i<9?i+1:i===9?'ladder':'comb',857+j%3*208,349+Math.floor(j/3)*162,134,gold);
       j++;
     }
   }else{
   txt(seen?label(selected):L('Pagina bianca','Blank page'),746,215,34,gold,'book','left',642);
   if(!seen)txt(L('Nessuna osservazione finora.','No observation yet.'),746,299,28,cream,'normal','left',630);
   rows.slice(p*limit,(p+1)*limit).forEach(function(r,i){
     var y=288+i*64;
     line([729,y-33,1405,y-33],'#b3c2c130',1);
     M.glyph(selected,762,y,50,'#ffd7a3',3.3,variant(r,selected));
     txt(['','I','II','III','IV','V','VI','VII'][r[0]]+' · '+t(r[4]),810,y,26,cream,'normal','left',book.volume<3?318:372);
     txt(book.volume<3?L('Possibile somiglianza','Possible resemblance'):t(degrees[r[3]]),1398,y,24,'#a8ddd1','bold','right',book.volume<3?255:195);
   });
   if(p)ribbon('m801:newer',L('Più recenti','Newer'),868,708,252,76,false);
   if(pages>1)txt((p+1)+' / '+pages,1070,708,25,cream);
   if(p+1<pages)ribbon('m801:older',L('Precedenti','Earlier'),1277,708,252,76,false);
   }
   line([70,817,1430,817],'#94734b',2);
   wrap(recent?t(recent[2]):L('Le osservazioni si aggiungono nel corso del viaggio.','Observations are added during the journey.'),80).forEach(function(s,i){
     txt(s,750,866+i*44,31,cream,'italic','center',1330);
   });
   return true;
 }
 M.sightings=sightings;M.open=open;M.draw=render;M.tap=tap;
})(marks801);
