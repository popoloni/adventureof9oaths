// Aiuti non modali. La guida osserva i gesti, non introduce nuove condizioni di avanzamento.
function guided(){return U.mode==='play'&&page().ch===0&&S.guida!==false;}
function learned(k){if(guided()){if(!S.gesti)S.gesti={};S.gesti[k]=true;}}
function tutorial(){
 if(!guided()||U.walk||U.reach)return;
 var id=S.id,d=U.talk,b=U.panel,g=S.gesti||{},m=U.selected,drag=hand&&hand.moved&&!hand.held;
 var step=['sveglia','salita','tumulo','visione','ritorno','domani','assenza'].indexOf(id)+1;
 function pulse(x,y,size){
   var p=(Math.sin(T*.0045)+1)*.5,r=size+p*9;
   oval(x,y,r+3,r+3,null,'#041222b3',5);oval(x,y,r,r,'#ffd89114','#ffda86',4);
   oval(x,y,size-6,size-6,null,'#fff6d8b8',1.8);
 }
 function demo(x,y,x1,y1,two){
   if(drag||hand)return;
   var k=clamp((T%2180-370)/1240,0,1),dx=x1-x,dy=y1-y;
   k=k*k*(3-2*k);
   for(var j=0;j<(two?2:1);j++){
    var a=x+j*80,b=a+dx*k,c=y+dy*k;
    for(var f0=.06;f0<1;f0+=.078)oval(a+dx*f0,y+dy*f0,3.8,3.8,'#ffeebcba');
    oval(b,c,23,23,'#fff6d46b','#0a1e35c9',5);oval(b,c,21,21,null,'#ffecbb',3);
   }
 }
 function tip(msg,yy,bag){
   var y=yy||914,x=bag?1048:794,w=bag?747:Math.min(1030,Math.max(620,tr(msg).length*15.3+152)),l=x-w/2;
   var a=wrap(tr(msg),bag?39:55),ht=a.length>1?108:84;
   box(l+3,y-ht/2+5,w,ht,18,'#030d1a70');box(l,y-ht/2,w,ht,18,'#091c2ef3','#d8b676',2.2);
   oval(l+51,y,27,27,'#edc786');txt(String(step),l+51,y+1,32,ink,'book');
   a.forEach(function(s,j){txt(s,l+101,y+(j-(a.length-1)/2)*36,29,cream,'normal','left',w-131);});
 }
 if(recoverGuide(pulse,tip))return;
 if(b==='bag'){
   if(drag)return;
   if(id==='ritorno'&&!f('avvolto')){
    var wool=itemSlot(S.bag.indexOf('lana')+1).x+83,fragment=itemSlot(S.bag.indexOf('disco')+1).x+83;
    if(m){var target=m==='disco'?wool:fragment;pulse(target,285,73);tip('Tocca il secondo oggetto per unirli.',269,true);}
    else{demo(wool,283,fragment,283,false);tip('Trascina la lana sul frammento. Puoi anche toccarli uno dopo l’altro.',269,true);}
   }else if(id==='domani'&&!f('nascosto')){
    pulse(317,284,72);tip('Tocca il frammento avvolto per selezionarlo.',269,true);
   }else if(!g.book){pulse(132,279,72);tip('Tocca il taccuino per leggere obiettivi e indizi.',269,true);}
   return;
 }
 if(b==='log'||b==='book'){
   if(!g.pages&&(b==='book'||S.log.length>5))tip('Scorri a destra o a sinistra per sfogliare le pagine.',933);
   return;
 }
 if(b)return;
 if(d){
  if(d.index+1<d.lines.length){
   var pos=S.room==='eco'?202:913;
   box(1335,pos-34,141,68,31,shade,'#d7b574',2);
   txt('Salta',1405,pos,27,gold,'bold','center',117);
   zone('skip',1329,pos-42,151,84);
  }
  if(id==='sveglia'&&!g.dialogo&&!f('lampada'))tip('Tocca lo schermo per leggere la battuta successiva.');
  else if(id==='sveglia'&&!g.skip&&!f('lampada')&&d.index>=2){
   tip('Puoi saltare le battute scorrendo in giù con due dita.');
   demo(1104,299,1104,537,true);
  }else if(id==='salita'&&!g.log&&d.index<2)tip('Tieni ferme due dita per rileggere i dialoghi.');
  return;
 }
 if(U.choices){
  var c=U.choices;
  if(c.title==='Che cosa scegli?'){tip('Hai toccato due oggetti. Scegline uno.');return;}
  if(id==='visione'){
    tip(f('qui')?'Scegli solo quello che Einar ha visto.':'Tocca la risposta che vuoi dare ad Astrid.');
    if(g.errore){var t=targets.filter(function(q){return q.id==='pick:1';})[0];if(t)pulse(t.x+39,t.y+44,27);}
  }else if(id==='domani'){
    draw('save');draw('move',1156,410);draw('turn',-.075);
    icon('cera',0,0,482);box(-156,-60,310,116,7,'#4e2f20');txt('R   M   N',0,-2,61,'#ffe3b4','book');draw('restore');
    tip('Osserva la tavoletta. Tocca le stesse lettere.');
  }else if(id==='assenza')tip('Ricorda le parole di Astrid. La risposta è tua.');
  else tip('Tocca una frase per rispondere.');
  return;
 }
 if(drag||U.until>T&&U.notice||m&&id!=='domani'&&id!=='ritorno')return;
 if(id==='sveglia'){
  if(f('lampada')){pulse(126,446,54);tip('Tocca la porta per uscire con Astrid.');}
  else if(!g.walk&&!g.hold){pulse(858,797,38);tip('Tocca il pavimento per far camminare Einar.',194);}
  else if(!g.hold){pulse(814,354,39);tip('Tieni fermo un dito per scoprire cosa puoi toccare.');}
  else{pulse(1027,468,49);tip('Tocca la lampada. Einar si avvicina e la raccoglie.');}
 }else if(id==='salita'){
  pulse(1130,569,54);demo(830,366,1129,568,false);tip('Trascina un dito fino all’ingresso e rilascialo.');
 }else if(id==='tumulo'){
  if(f('lastra')){pulse(1115,565,52);tip('Adesso tocca la lastra per aiutare Astrid.');}
  else{pulse(1116,389,45);tip('Tocca la fessura. Per un indizio apri l’obiettivo in alto.');}
 }else if(id==='visione'){
   pulse(727,503,49);tip(f('qui')?'Tocca la visione e racconta ciò che hai visto.':'Tocca la mano per rispondere ad Astrid.');
 }else if(id==='ritorno'){
  if(!f('avvolto')){pulse(88,908,67);tip(m?'Riapri la borsa per scegliere il secondo oggetto.':'Apri la borsa in basso a sinistra.');}
  else{pulse(179,514,55);tip('Tocca l’uscita illuminata per tornare a casa.');}
 }else if(id==='domani'){
  if(!f('nascosto')){
    if(m==='fardello'){pulse(542,706,49);tip('Tocca la pietra per usare l’oggetto selezionato.',213);}
    else{pulse(88,908,67);tip('Apri la borsa e scegli il frammento avvolto.');}
  }else{pulse(932,557,63);tip(f('lezione')?'Tocca Astrid per leggere la tavoletta.':'Tocca Astrid per parlarle.');}
 }else if(id==='assenza'&&!f('bugia')){
   if(f('uomini')){pulse(147,435,51);tip('Tocca la porta. Poi proseguirai senza guida.');}
   else{pulse(1158,345,53);tip('Guarda fuori. Tocca la finestra.');}
 }
}
function guideSwitch(x,y){
 var w=x>600?394:500,dx=w/2-68;
 box(x-w/2,y-35,w,70,30,'#091d2ef5','#c6ab7b',1.8);
 txt('Prologo guidato',x-46,y+1,30,cream,'book','center',w-138);
 var active=S.guida!==false;
 box(x+dx-43,y-22,85,44,22,active?gold:'#425568');
 oval(x+dx+(active?20:-20),y,17,17,active?ink:cream);zone('guide',x-w/2,y-38,w,77);
}

