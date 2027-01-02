;(function(M){
 var D=M.desk,L=caseL;
 // The walkable stone, its cutaway and the two small rubbings on the
 // lectern use the same source coordinates. Clip to the actual camera.
 function limestone(){
   draw('save');draw('cut',[34,146,69,126,207,129,270,152,267,335,241,372,45,362,31,331]);
   draw('img','svolte_0_744',28,122,247,259,336,447,253,45);
   box(21,117,252,268,5,'#ffdea487');
   draw('restore');
   [[1,97,195],[3,199,196,'added'],[2,146,299]].forEach(function(a){
     M.glyph(a[0],a[1]+1,a[2]+2,119,'#ffe7c0',9,a[3]);
     M.glyph(a[0],a[1],a[2],119,'#684123',7.4,a[3]);
   });
 }
 function paperPair(){
   [[244,254,-.14],[670,241,.13]].forEach(function(a,i){
     draw('save');draw('move',a[0],a[1]);draw('turn',a[2]);
     draw('cut',[-156,-148,-82,-154,121,-151,150,-137,159,105,143,147,-145,157,-158,116]);
     draw('img','carte_2_744',-163,-162,327,326,123,404,217,58);
     [[1,-68,-59],[3,62,-60,'added'],[2,0,66]].forEach(function(q){
       M.glyph(q[0],q[1],q[2],137,i?'#8f331c':'#483425',8.4,q[3]);
     });draw('restore');
   });
 }
 var base=draw,painting=false;
 draw=function(cmd,name,x,y,w,h,sx,sy,sw,sh){
   base.apply(null,arguments);
   if(painting||cmd!=='img'||name!=='carte_2_744'&&name!=='svolte_0_744')return;
   painting=true;
   try{
     var ax=w/(sw||900),ay=h/(sh||600);
     draw('save');draw('clip',x,y,w,h,0);draw('move',x-ax*(sx||0),y-ay*(sy||0));draw('scale',ax,ay);
     if(name==='svolte_0_744')limestone();else paperPair();draw('restore');
   }finally{painting=false;}
 };
 M.define('c06s1','sheet','Il foglio di Lin Wei|Lin Wei’s sheet',function(s){
   var matched=((s.bits||0)&7)===7;
   D.title(matched?'Gira due figure del foglio. Lascia in sospeso le altre.|Turn two figures on the sheet. Leave the others undecided.':
     'Scegli una forma in alto e la sua somigliante in basso. Cercane tre.|Pair a shape above with a likeness below. Find three pairs.');
   D.paper(103,225,1294,172);D.paper(103,415,1294,211);
   txt(L('Rilievi di Einar','Einar’s rubbings'),139,259,25,D.ink,'book','left',470);
   txt(L('Foglio di Lin Wei','Lin Wei’s sheet'),139,451,25,D.ink,'book','left',470);
   M.lin.forEach(function(n,i){
     var x=214+i*134,seen=D.chosen(s.bits,i),v=['','added','','east','turned'][i];
     D.piece('source'+(i+1),i+1,x,328,107,'',s.source===i+1);
     if(seen&&i>=3)v='';
     else if(i===4&&s.quarter)v='east';
     D.piece('match'+i,n,x,537,112,v,seen,i<3&&seen?D.rust:seen?'#1e5754':D.ink);
   });
   if(s.done)D.text('Einar   ·   Somiglianza non equivale a identità. Identità non equivale a origine comune.|Einar   ·   Resemblance is not identity. Identity is not common origin.');
   else if(s.bits===31){
     D.text('Tre somiglianze. Due figure ruotate. Un rombo per caso? Le altre non le conosco.|Three likenesses. Two turned figures. A diamond by chance? I do not know the others.');
     D.button('open','Lascio la domanda aperta|Leave the question open',750,869,608,true);
   }else if(matched){
     D.text(s.retry?'Gira l’angolo e la forca, un quarto di giro per volta.|Turn the angle and the fork one quarter turn at a time.':
       'Tocca una figura in basso per ruotarla. Cerca la punta e i due rami.|Tap a figure below to turn it. Look for the point and the two branches.');
   }else D.text(s.retry?'Confronta le tre linee, la spina e i due stipiti. L’uncino è un tratto in più.|Compare the three lines, the thorn and the jambs. The hook is an extra stroke.':
     'Yue   ·   Mio padre ha copiato perfino il tratto che credevi consumato.|Yue   ·   Father even copied the stroke you thought had worn away.',!s.retry);
 },function(s,k){
   if(k==='open'&&s.bits===31){s.done=true;return;}
   if(/^source[1-9]$/.test(k)){s.source=Number(k[6]);s.retry=false;return;}
   if(!/^match[0-8]$/.test(k))return;
   var i=Number(k[5]);
   if(D.chosen(s.bits,i))return;
   s.retry=false;
   if(((s.bits||0)&7)!==7){
     if(i<3&&M.lin[i]===s.source)D.flip(s,i);else s.retry=true;
     s.source=0;
   }else if(i===3)D.flip(s,i);
   else if(i===4){if(s.quarter)D.flip(s,i);else s.quarter=true;}
   else s.retry=true;
 });
 // An itinerary. The empty circle belongs to the source key, not the Marks.
 var nodes=[[302,489,1],[589,571,4],[859,457,5],[1114,546,6]];
 M.define('c15s3','roads','La carta delle strade|The map of roads',function(s){
   D.title('Scegli un segno della carta strappata. Posalo sulla copia sbiadita.|Pick a sign from the torn map. Place it on the faded copy.');
   D.paper(112,223,1276,447);
   txt(L('Carta di Yue','Yue’s map'),148,306,30,D.ink,'book','left',218);
   line([155,495,302,489,421,521,589,571,731,530,859,457,985,481,1114,546,1204,541,1322,498],D.rust,6);
   line([160,387,302,489,401,622,515,626,589,571,714,434,859,457,893,576,921,640],'#425753',4.4);
   line([1135,393,1114,546,1105,638],'#425753',4.4);
   nodes.forEach(function(a,i){
     var x=a[0],y=a[1],n=a[2],on=D.chosen(s.bits,i);
     if(!on)D.piece('source'+n,n,460+151*((i+2)%4),306,112,'',s.source===n);
     D.piece('road'+i,n,x,y,112,'',on,on?D.ink:'#aa9274');
   });
   oval(1322,498,17,17,'#eedab5',D.ink,5);
   txt(L('Porto','Port'),1322,442,25,D.ink,'book','center',116);
   oval(1100,310,15,15,null,D.ink,4);
   txt(L('La fonte tace','Source silent'),1132,311,24,D.ink,'normal','left',226);
   D.text(s.done?'Einar   ·   Si incontrano dove si incrociano le strade. Qualcuno li portava con sé.|Einar   ·   We find them where roads cross. Someone was carrying them.':
     s.retry?'Il cerchio vuoto indica un silenzio. Ricalca solo la forma che vedi a un incrocio.|A hollow circle records silence. Trace only a shape you see at a crossing.':
     'Il porto ha dieci resoconti e nessun Marchio. Il suo cerchio rimane vuoto.|The port has ten reports and no Mark. Its circle stays hollow.',!s.done&&!s.retry);
 },function(s,k){
   if(/^source[1456]$/.test(k)){s.source=Number(k[6]);s.retry=false;return;}
   if(!/^road[0-3]$/.test(k))return;
   var i=Number(k[4]);
   if(!D.chosen(s.bits,i)&&s.source===nodes[i][2]){
     D.flip(s,i);s.source=0;s.done=s.bits===15;s.retry=false;
   }else s.retry=true;
 });
})(marks801);
