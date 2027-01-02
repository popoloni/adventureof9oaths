function paper(){
  box(0,0,1500,1000,0,'#120d1dbd');
  var p=[128,83,404,95,632,80,659,103,655,80,917,71,1136,91,1377,74,1361,199,
    1378,367,1367,529,1350,547,1370,543,1382,722,1363,931,1135,913,974,928,715,919,498,932,
    481,905,482,932,260,918,112,927,125,772,104,642,124,469,119,340,143,313,117,322];
  draw('save');draw('move',4,13);poly(p,'#100d2090');draw('restore');
  poly(p,'#ebdfbf','#b97546',4);line([157,127,158,879,1333,878,1337,124,160,127],'#c8915c83',2);
  poly([114,925,190,916,135,877],'#d99d66');poly([1373,79,1287,96,1355,135],'#edbc7e');
  for(var i=0;i<20;i++)oval(205+((i*417)%1070),140+((i*293)%696),3+(i*7)%12,2+(i*5)%9,'#9846370b');
  closeButton(1305,150);
}
function help(){
  paper();txt('Come si gioca',750,166,55,'#61262a','italic');
  var rows=U.page===0?[
    ['Tocco a terra','Il personaggio cammina fino al punto che hai indicato.'],
    ['Tocco su un oggetto','Il personaggio si avvicina e interagisce. Se ci sono più oggetti, scegli quale toccare.'],
    ['Trascinamento','Esplora con un dito. Quando compare il nome, solleva il dito sull’oggetto.'],
    ['Un dito fermo','Tieni premuto per vedere i punti attivi. Se appare «Altre azioni», toccalo per scegliere.'],
    ['Scorrimento','Sfoglia queste pagine e il taccuino in orizzontale o in verticale.']
  ]:[
    ['Un tocco','Avanza di una battuta. Per rispondere, tocca una delle frasi proposte.'],
    ['Due dita ferme','Apri la cronologia dei dialoghi. Scorri per leggere le battute precedenti.'],
    ['Due dita verso il basso','Salta le battute in corso. Le scelte restano a te.'],
    ['Borsa','Scegli un oggetto e tocca il bersaglio per usarlo. Trascinalo sul terreno per posarlo e toccalo per riprenderlo.'],
    ['Combinazioni','Nella borsa, trascina un oggetto sopra un altro. Il taccuino tiene traccia degli obiettivi.']
  ];
  if(book.series&&book.beta===8&&U.page===0){
    rows[0]=[caseL('Luoghi e indizi','Places and clues'),
      caseL('Tocca il suolo per camminare, le frecce per uscire, le stelle per osservare e il nome del luogo per la pianta.',
            'Tap the ground to walk, arrows to leave, stars to look closer and the place name for a map.')];
  }
  rows.forEach(function(a,i){
    var y=276+i*107;line([200,y-53,1287,y-53],'#aa653953',2);
    star(218,y,13,'#b05126');txt(a[0],250,y,30,'#802c23','book','left',369);
    var parts=wrap(tr(a[1]),45);
    parts.forEach(function(p,j){txt(p,648,y+(j-(parts.length-1)/2)*33,28,ink,'normal','left',640);});
  });
  pages(U.page,2);
}
function pages(page,n){
  if(page>0)ribbon('prev','Indietro',366,825,299,76,false);
  if(U.panel!=='book'||page!==0)txt((page+1)+'   /   '+n,750,827,32,'#793621','book');
  if(page<n-1)ribbon('nextPage','Avanti',1138,825,292,76,true);
  else ribbon('back','Chiudi',1138,825,292,76,true);
}
function logs(){
  paper();txt('Dialoghi',750,160,56,'#702714','italic');
  var n=Math.max(1,Math.ceil(S.log.length/5));U.logPage=clamp(U.logPage,0,n-1);
  if(!S.log.length)txt('Nessuno ha ancora detto una parola.',750,495,39,ink,'italic');
  var stop=S.log.length-(n-1-U.logPage)*5;
  S.log.slice(Math.max(0,stop-5),stop).forEach(function(l,i){
    var y=269+i*105;line([205,y-49,1287,y-49],'#aa653953',2);
    txt(l[0],213,y,30,l[0]===names[heroId()]?'#14665a':'#962d26','book','left',158);
    var a=wrap(tr(l[1]),60);a.forEach(function(t,j){txt(t,390,y+34*(j-(a.length-1)/2),28,ink,'normal','left',896);});
  });
  pages(U.logPage,n);
}
function itemSlot(i){return {x:49+(i%3)*184,y:208+Math.floor(i/3)*221,w:166,h:193};}
function overStage(x,y){return x>626||y>629||y<109;}
function bag(){
  var dragging=hand&&hand.item&&hand.moved&&!hand.multi;
  if(dragging&&overStage(hand.x,hand.y))return;
  box(0,0,1500,1000,0,'#0e071978');
  box(-80,145,708,713,39,'#130d1c86');
  box(-80,132,695,713,36,'#153449','#a75b2f',7);
  box(-66,151,656,670,26,'#0f202c','#d59451',3);
  for(var j=0;j<28;j++)line([579,181+j*22,579,192+j*22],'#e8b47773',3);
  box(60,79,370,104,24,'#112b38','#c9823c',4);
  txt('La mia borsa',245,131,41,cream,'italic','center',328);closeButton(538,151);
  var list=['diario'].concat(goods());
  list.forEach(function(id,i){
    var r=itemSlot(i),cx=r.x+r.w/2,cy=r.y+72;
    if(id===U.selected||(dragging&&inside(r,hand.x,hand.y)))box(r.x,r.y,r.w,r.h,20,'#f9c76821',gold,3);
    if(i===0)journalIcon(cx,cy,119);else icon(id,cx,cy,141);
    if(S.newItems.indexOf(id)>=0)seal(cx+54,cy-53,'!');
    txt(i?items[id][1]:'Taccuino',cx,r.y+166,26,cream,'bold','center',165);
    zone('item:'+id,r.x,r.y,r.w,r.h);
  });
  line([52,621,536,621],'#e1ac6966',2);
  var l=list.length<2?['Qui tengo il taccuino e','gli oggetti che raccolgo.']:['Tocca per usare o trascina','su un altro per combinarli.','Trascina a terra per posare.'];
  l.forEach(function(t,i){txt(t,299,667+i*42,29,cream,'normal','center',485);});
}
function bookCount(){return 1+Math.ceil(bio.length/5)+Math.max(1,Math.ceil(S.notes.length/5));}
function journal(){
 paper();emblem(197,156,87);var last=bookCount(),i;
 if(!U.page){
   txt(titles[page().ch][1],750,173,51,ink,'book','center',1006);
   assistPage();
   if(book.series)fieldButton6();
 }else if(U.page<=Math.ceil(bio.length/5)){
  txt(tr('I volti della Casa'),750,166,49,ink,'book');
  bio.slice(5*U.page-5,U.page*5).forEach(function(b,j){
   var y=277+104*j;
   cameo(b[0],268,y,90);txt(names[b[0]],349,y,33,'#803324','book','left',158);
   var about=biography(b);var a=wrap(tr(about),49);a.forEach(function(s,k){txt(s,541,y+33*(k-(a.length-1)/2),28,ink,'normal','left',717);});
  });
 }else{
  txt(tr('Quello che sappiamo'),750,166,49,ink,'book');
  var off=(U.page-1-Math.ceil(bio.length/5))*5;
  if(!S.notes.length)txt(tr('Nessuna annotazione, per ora.'),750,452,38,ink,'italic');
  S.notes.slice(off,off+5).forEach(function(m,j){
   var y=268+110*j;star(225,y,12,'#8e422a');var a=wrap(tr(m),62);
   a.forEach(function(l,k){txt(l,273,y+31*(k-(a.length-1)/2),29,ink,'normal','left',965);});
  });
 }
 caseControls();
 pages(U.page,last);
}
function checkMark(x,y){line([x-3,y,x+12,y+15,x+39,y-22],'#247459',6);}
function menu(){
 box(0,0,1500,1000,0,'#000d1cb4');box(356,42,788,916,23,'#0d2435fa',gold,3);
 box(373,59,754,882,13,null,'#ceb5847d',2);closeButton(1064,123);
 txt(tr('In pausa'),750,126,56,cream,'book');
 var a=[['back',tr('Torna al gioco')],['saves','Salvataggi'],['book',tr('Taccuino e indizi')],['log','Dialoghi'],['help',tr('Comandi')],['chapters',tr('Capitoli')],['home',tr('Torna al titolo')]];
 a.forEach(function(row,i){ribbon(row[0],row[1],750,211+i*79,533,68,i===0);});
 ribbon('audio','Audio',937,125,145,66);
 ribbon('speed',S.fast?tr('Passo veloce'):tr('Passo normale'),585,776,315,74);
 ribbon('music',S.music?tr('Musica attiva'):tr('Musica spenta'),916,776,315,74);
 if(page().ch===0){languages(542,875);guideSwitch(902,875);}else languages(750,875);
}
function chapters(){
 paper();emblem(197,156,87);txt(tr('Capitoli'),750,172,54,ink,'book');
 titles.slice(U.page*5,U.page*5+5).forEach(function(row,i){
  var j=U.page*5+i,y=282+i*102,ok=S.memory[j];
  line([211,y-51,1284,y-51],'#85583e6f',2);
  txt(row[0],232,y,30,ok?'#8c3925':'#85775c','book','left',215);
  txt(ok?row[1]:tr('Ancora da scoprire'),475,y,34,ok?ink:'#827760',ok?'book':'italic','left',742);
  if(ok){star(1241,y,15,'#a4522b');zone('ch:'+j,199,y-47,1080,94);}
 });pages(U.page,Math.ceil(titles.length/5));
}
function confirmation(){
 box(0,0,1500,1000,0,'#071423cf');box(230,280,1040,440,20,ocean,gold,3);
 var r=U.panel==='rewind';
 txt(r?titles[U.chapter][1]:tr('Nuova partita?'),750,375,49,cream,'book','center',977);
 var m=r?tr('Sostituirai la partita in corso. I capitoli sbloccati resteranno disponibili.'):tr('Perderai i progressi e i capitoli sbloccati.');
 wrap(m,53).forEach(function(l,i){txt(l,750,471+i*39,32,cream,'normal','center',928);});
 ribbon('back',tr('Annulla'),525,618,354,81);ribbon(r?'rewind':'fresh',tr('Ricomincia'),971,618,390,81,true);
}
function paint(){
 commands=[];targets=[];
 if(book.series&&expansionDraw6())return;
 if(U.mode==='title')cover();
 else if(U.mode==='end')finale();
 else{
  var plate=book.series&&storyDraw6();
  if(!plate){scenery();worldItems();}
  if(U.talk){if(plate)storySpeech6();else speech();}
  else if(U.choices)options();
  else if(activeShot())shotControls();
  else{
   hud();caseHUD();actionControl();if(book.series)expansionHUD6();
   if(U.reveal>T||(hand&&hand.held&&!hand.multi))marks();
   if(T<U.until&&U.notice)badge(750,174,U.notice,1140);
  }
  if(U.talk||U.choices){oval(1433,69,41,41,shade,gold,2);line([1425,57,1425,81],cream,5);line([1441,57,1441,81],cream,5);zone('menu',1380,10,109,113);}
  if(T-U.entered<210){draw('save');draw('alpha',1-(T-U.entered)/210);box(0,0,1500,1000,0,ink);draw('restore');}
 }
 if(U.panel){
   targets=[];
   switch(U.panel){
    case 'mix':mixPage();break;
    case 'actions':actionPanel();break;
    case 'puzzle':paintPuzzle();break;
    case 'saves':slotPage();break;case 'checkSlot':slotQuestion();break;
    case 'inquiry':casePanel();break;
    case 'bag':bag();break;case 'menu':menu();break;case 'book':journal();break;
    case 'help':help();break;case 'log':logs();break;case 'chapters':chapters();break;
    case 'rewind':case 'reset':confirmation();break;
   }
 }
 tutorial();
 if(protectedSave&&!U.panel&&U.mode==='title')badge(750,255,tr(protectedReason),1180);
 if(autoFailed&&!U.panel&&U.mode==='play')badge(750,202,tr('Salvataggio automatico sospeso. Usa uno spazio manuale.'),1090);
 if(hand&&hand.moved&&!hand.multi&&!hand.held&&U.mode==='play'){
   if(hand.item&&U.panel==='bag'){
     if(overStage(hand.x,hand.y)){
       if(canLeave(hand.x,hand.y)&&!hits(hand.x,hand.y).length)badge(hand.x,hand.y-132,'Lascia a terra');
       else hover(hand.x,hand.y,hand.item);
     }
     icon(hand.item,hand.x,hand.y-35,115);
   }else if(!hand.panel&&!hand.start&&!U.panel&&!U.talk&&!U.choices)hover(hand.x,hand.y,U.selected);
 }
}
function frame(t){tick(t);syncSound();paint();return JSON.stringify(commands);}
function debugState(){
 return JSON.parse(JSON.stringify({story:S,ui:U,targets:targets,items:goods(),hand:hand,places:places(),goal:task()}));
}

