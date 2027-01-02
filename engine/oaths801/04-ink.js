;(function(A,L){
 var t=A.t,rust='#88351f',teal='#15545a',vellum='#f1e4c4',brown='#805030';
 function head(title){
   box(0,0,1500,1000,0,'#081d2c');emblem(95,75,92);
   txt(t(title),180,74,49,cream,'book','left',1195);
   line([60,142,1440,142],gold,2);
 }
 function paper(x,y,w,h){
   box(x+6,y+9,w,h,10,'#00091088');
   box(x,y,w,h,9,vellum,'#ddb46e',2);
   box(x+10,y+9,w-20,h-18,5,null,'#b8925f91',2);
 }
 function block(s,x,y,w,size,color,style){
   var lines=wrap(t(s),Math.floor(w/(size*.54)));
   lines.forEach(function(a,i){
    var c=color;
    txt(a,x,y+i*(size+7),size,c,style||'book','left',w);
   });
   return y+lines.length*(size+7);
 }
 function writing(p,x,y,w,h){
   var body=p.read?p.read():p.body;
   var units=body.reduce(function(sum,s){return sum+Math.max(1,Math.ceil(t(s).length/51));},0);
   var size=p.fields?30:Math.min(38,Math.max(25,Math.floor((h-60-18*body.length)/Math.max(1,units))-6));
   var py=y+63;
   body.forEach(function(s,i){
     var prefix='',c=ink;
     if(p.fields){
       txt(t(A.fields[i]).toUpperCase(),x+50,py-15,23,rust,'bold','left',w-100);
       py+=23;
     }
     if(p.number!==undefined){
       var n=i+p.number;
       if(n===8)c=brown;
       else{prefix=A.roman[Math.min(8,n)]+'     ';if(n===9)c=teal;}
     }
     if(p.blank!==undefined&&i===p.blank){prefix=A.roman[i]+'     ';c=rust;}
     if(p.item||p.icon){
       if(!i){icon(p.item||p.icon,x+w/2,py+58,175);py+=188;}
     }
     py=block(prefix+t(s),x+50,py,w-100,size,c,c===teal?'italic':'book')+(p.fields?40:19);
   });
 }
 function render(p,state){
   head(p.title);
   var w=p.labels?724:1230,x=p.labels?56:135;
   paper(x,178,w,638);
   writing(p,x,178,w,638);
   if(p.labels){
     block(p.prompt,827,233,592,32,gold);
     var gap=p.labels.length===4?112:133;
     var top=792-(p.labels.length-.5)*gap;
     if(t(p.prompt).length>82)top+=28;
     p.labels.forEach(function(l,i){
       var y=top+i*gap,wide=p.icons?462:550,off=p.icons?89:0;
       box(824,y-49,614,98,13,'#133548','#bf9d65',2);
       if(p.icons)icon(p.icons[i],885,y,80);
       var lines=wrap(t(l),Math.floor(wide/16));
       lines.forEach(function(s,j){txt(s,1131+off*.5,y+(j-(lines.length-1)/2)*33,30,cream,'book','center',wide);});
       zone('o801:pick'+i,824,y-49,614,98);
     });
     if(state.error)block(p.why,100,883,1290,30,gold);
   }else ribbon('o801:go',t(p.go),750,906,628,87,true);
 }
 function tile(i,label,x,y,w,h,sel,done,size){
   box(x,y,w,h,8,done?'#d7e4cd':sel?gold:vellum,sel?'#ffffff':'#ab8b56',sel?4:2);
   var rows=wrap(t(label),Math.floor((w-28)/(size*.53)));
   rows.forEach(function(s,j){
    txt(s,x+w/2,y+h/2+(j-(rows.length-1)/2)*(size+3),size,done?teal:ink,'book','center',w-25);
   });
   if(i!==null)zone('o801:cell'+i,x,y,w,h);
 }
 var dates=['Otto clausole · tempo di Marcellus · nessuna nona~Eight clauses · Marcellus’s time · no ninth',
 'Nona al margine · due generazioni dopo · attribuita a Marcellus~Ninth in margin · two generations later · attributed to Marcellus',
 'Nove in colonna · mano più recente · si dice anteriore a Marcellus~Nine in column · latest hand · claims to predate Marcellus'];
 var strike=['Finché permane il pericolo~While the danger endures','comune~common','dalla custodia~from custody'];
 // A failed placement calls back to the evidence on this card.
 var prompts={
   table:[
    'Hallvard lo direbbe in pubblico. Ammetterebbe di volerlo?~Hallvard would say this aloud. Would he admit wanting it?',
    'Per Hallvard il riconoscimento crea un vincolo. Lo direbbe ad alta voce?~Recognition binds Sigurd. Would Hallvard say so out loud?',
    'Hallvard non vuole che il nome di Leif venga associato al suo.~Hallvard wants no one to link his name with Leif’s.',
    'Che cosa chiede apertamente Domnall per il Caithness?~What does Domnall openly demand for Caithness?',
    'Pensa al vantaggio che Domnall cerca per la terraferma.~Think of what Domnall hopes to gain for the mainland.',
    'Quale alternativa al trono Domnall può smentire?~Which rival claim to the throne can Domnall disown?',
    'Come descriverebbe Fionn il proprio ruolo ai due uomini?~How would Fionn describe his role to the two men?',
    'Quali amici vorrebbe salvare il mediatore?~Whose friends does the mediator hope to save?',
    'Questa è la casella che Fionn preferirebbe lasciare vuota.~This is the cell Fionn would prefer to leave empty.'
   ],
   register:{
    4:'Il presidio può dimenticarne lo scopo. Che cosa deve ancora difendere?~The garrison may forget their purpose. What must it still defend?',
    3:'Pensa al nome di chi può aprire una porta.~Think of the name of the one who can open a door.',
    8:'La formula di chiusura precede questa aggiunta.~The closing formula comes before this addition.'
   },
   custody:[
    'Il capitano scrive il nome di chi si assume la responsabilità.~The captain names the person taking responsibility.',
    'Chi viene trattenuto, e per quale fatto? È il contenuto dell’ordine.~Who is detained, and why? That is what the order says.',
    'Cerca il limite oltre il quale l’ordine non vale più.~Look for the point beyond which the order no longer holds.',
    'Chi può verificare l’ordine senza dipendere dal capitano?~Who can check the order independently of the captain?'
   ]
 };
 function board(p,s){
   head(p.title);
   var n=s.count||0;
   var isTable=p.board==='table',isReg=p.board==='register';
   var done=n===(p.order?p.order.length:3);
   var prompt='';
   if(p.board==='strike'){
    L.study.forEach(function(a,i){
      paper(60+i*464,186,444,350);
      txt(A.roman[i],282+i*464,240,40,rust,'book');
      block(a,95+i*464,305,377,29,ink);
    });
    prompt=['I → II · Cancella il limite di tempo.~I → II · Strike out the time limit.','I → II · Chi può ancora custodire insieme? Togli l’aggettivo perduto.~I → II · Who can still share custody? Strike out the lost adjective.','II → III · Quale luogo diventa un uomo?~II → III · Which place becomes a man?','Un tempo, poi una custodia condivisa, infine un luogo.~First a time, then shared custody, finally a place.'][n];
    [2,0,1].forEach(function(i,j){
      var x=60+j*464;
      tile(i<n?null:i,strike[i],x,583,444,122,false,i<n,28);
      if(i<n)line([x+30,657,x+410,630],rust,5);
    });
   }else if(p.board==='dates'){
    prompt='Dal foglio più antico al più recente. Segui la mano del copista.~Oldest sheet first. Follow the copyist’s hand.';
    [2,0,1].forEach(function(i,j){
      var y=220+j*171;
      tile(i<n?null:i,dates[i],100,y,1055,142,false,i<n,31);
      if(i<n)txt(A.roman[i],1280,y+71,47,gold,'book');
    });
   }else{
    if(!done){
      var card=p.order[n];
      txt(t(isTable?'SCHEDA DI FIONN~FIONN’S CARD':isReg?'OBBLIGO · 410~DUTY · 410':p.board==='names'?'FIRMA~SIGNATURE':'FORMULA~WORDING'),70,220,25,gold,'bold','left',317);
      tile(null,p.items[card],390,169,1038,102,true,false,30);
    }
    if(isTable){
      ['Cosa dicono~What they say','Cosa vogliono~What they want','Cosa possono negare~What they can deny'].forEach(function(v,i){
        txt(t(v),477+i*381,325,28,gold,'book','center',345);
      });
      ['Hallvard','Domnall','Fionn'].forEach(function(v,i){txt(v,80,422+i*142,34,cream,'book','left',194);});
      prompt='Posa la scheda nella casella giusta.~Place the card in the right cell.';
    }else if(isReg)prompt='Abbina il compito alla clausola della copia antica.~Match the duty to the clause in the old copy.';
    else if(p.board==='names')prompt='Brân conosce i luoghi. Ceredig porta il legno. Enid registra il passaggio.~Brân knows the sites. Ceredig brings timber. Enid records the handover.';
    else prompt='Ricostruisci i quattro campi dell’ordine.~Complete the four fields of the order.';
    p.items.forEach(function(s,i){
      var ok=p.order.indexOf(i)<n,label;
      if(isTable)label=ok?s:'—';
      else if(isReg)label=A.roman[i]+'   '+t(p.cells[i])+(ok?' · '+t(s):'');
      else label=t(p.cells[i])+'   ·   '+(ok?t(s):'________');
      if(isTable)tile(ok?null:i,label,293+i%3*381,357+Math.floor(i/3)*142,365,129,false,ok,25);
      else if(isReg)tile(ok?null:i,label,69+i%3*462,305+Math.floor(i/3)*152,440,134,false,ok,ok?23:29);
      else tile(ok?null:i,label,122,299+i*97,1256,86,false,ok,29);
    });
   }
   if(done)ribbon('o801:go',t('Volta il foglio~Turn the leaf'),750,900,570,85,true);
   else{
     var hint=prompts[p.board]&&prompts[p.board][p.order[n]];
     block(s.error?(hint||t('Rileggi gli indizi. ~Read the clues again. ')+t(prompt)):prompt,84,857,1340,30,s.error?'#ffbf95':cream);
   }
 }
 A.draw=function(w){
   var p=A.works[w.step][w.index];
   if(p.board)board(p,w.state);else render(p,w.state);
 };
 A.tap=function(w,key){
   var s=w.state,p=A.works[w.step][w.index],n=s.count||0;
   if(p.board){
     var order=p.order||[0,1,2];
     if(n===order.length)return key==='o801:go';
     if(key.indexOf('o801:cell')!==0)return false;
     s.error=key!=='o801:cell'+order[n];
     if(!s.error)s.count=n+1;
     return false;
   }
   if(!p.labels)return key==='o801:go';
   if(!/^o801:pick[0-4]$/.test(key))return false;
   var i=Number(key.slice(-1));if(!p.labels[i])return false;
   if(p.choice){S.flags['word801_'+p.choice+i]=true;return true;}
   s.error=i!==p.right;return !s.error;
 };
 A.ink={head:head,paper:paper,writing:writing,block:block,tile:tile};
})(scribe801,leaves801);
