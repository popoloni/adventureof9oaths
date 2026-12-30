// Aiuti non modali. La guida osserva i gesti, non introduce nuove condizioni di avanzamento.
function guided(){return U.mode==='play'&&page().ch===0&&S.guida!==false;}
function learned(k){if(guided()){if(!S.gesti)S.gesti={};S.gesti[k]=true;}}
function tutorial(){
 if(!guided()||U.walk||U.reach||captionFrame6===commands||currentPlate6(U.talk)>=0)return;
 var id=S.id,d=U.talk,b=U.panel,g=S.gesti||{},m=U.selected,drag=hand&&hand.moved&&!hand.held;
 var a=currentStep(),step=episode().steps.indexOf(a)+1;
 function pulse(x,y,size){
   var p=S.still6 ? .5 : (Math.sin(T*.0045)+1)*.5,r=size+p*9;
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
   var k=a.need;
   if(a.pair)k=a.pair[m===a.pair[0]?1:0];
   if(k&&has(k)){
     var slot=itemSlot(S.bag.indexOf(k)+1);
     pulse(slot.x+83,slot.y+78,75);tip(m?'Tocca il secondo oggetto per unirli.':a.hint,277,true);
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
     box(1335,879,141,68,31,shade,'#d7b574',2);txt('Salta',1405,913,27,gold,'bold','center',117);
     zone('skip',1329,871,151,84);
   }
   if(!g.dialogo)tip('Tocca lo schermo per leggere la battuta successiva.');
   else if(step===2&&!g.log&&d.index===0)tip('Tieni ferme due dita per rileggere i dialoghi.');
   else if(step>2&&!g.skip&&d.index+1<d.lines.length){
     tip('Puoi saltare le battute scorrendo in giù con due dita.');demo(1104,299,1104,537,true);
   }
   return;
 }
 if(U.choices){tip(U.choices.title==='Che cosa scegli?'?'Hai toccato due oggetti. Scegline uno.':'Tocca una frase per rispondere.');return;}
 if(drag||U.until>T&&U.notice)return;
 if(a.pair||a.need&&m!==a.need){pulse(88,910,64);tip('Apri la borsa in basso a sinistra.',187);return;}
 var target=places().find(function(q){return q.id===a.id;});
 if(!target)return;
 pulse(target.mx,target.my,target.actor?79:55);
 if(m)tip('Ora tocca il bersaglio nel cerchio.',194);
 else tip(step===1?'Tocca il punto nel cerchio. Per vedere gli altri, tieni premuto.':step===2?'Trascina un dito sul cerchio e sollevalo, oppure tocca.':a.goal,target.my>790?187:911);
}

function guideSwitch(x,y){
 var w=x>600?394:500,dx=w/2-68;
 box(x-w/2,y-35,w,70,30,'#091d2ef5','#c6ab7b',1.8);
 txt('Prologo guidato',x-46,y+1,30,cream,'book','center',w-138);
 var active=S.guida!==false;
 box(x+dx-43,y-22,85,44,22,active?gold:'#425568');
 oval(x+dx+(active?20:-20),y,17,17,active?ink:cream);zone('guide',x-w/2,y-38,w,77);
}

