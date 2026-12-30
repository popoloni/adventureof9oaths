// The House of Tides · actions belong to their original scenes. The normal
// action and answer handlers also reconstruct pending choices on a cold launch.
(function(){
 // Load dialogue before boot so a save can switch language mid-conversation.
 Object.assign(translations.en,{
  "Ruota il rilievo sulla pianta finché il mare è sotto il muro. Oppure guarda la nicchia dal fianco della cappella.": "Turn the tracing until the sea lies below the wall. Or view the niche from the side of the chapel.",
  "Due mani della stessa misura. Dimmi ancora di chi era quel sangue.": "Two hands the same size. Tell me again whose blood that was.",
  "Questo non lo so.": "I cannot tell.",
  "Se tengo la torcia a sinistra la sporgenza fa ombra sul taglio. Indicami l’altro lato.": "With the torch on the left the ledge shades the notch. Show me the other side.",
  "Ora vedo la tacca nello stipite. Seguiva il tuo sguardo.": "Now I see the notch in the jamb. I followed your gaze.",
  "Ruota il rilievo": "Turn tracing",
  "Se lascio il rilievo così, ho il mare dalla parte sbagliata. Segui le onde sulla carta.": "If I leave the tracing like this, the sea is on the wrong side. Follow the waves on the drawing.",
  "Siete scesi dalla cappella alla nicchia. Aila, fammi vedere quel tratto.": "You came down from the chapel to the niche. Aila, show me that stretch.",
  "Avete seguito la costa dalla conca fino alla nicchia. Aila, fammi vedere.": "You followed the shore from the hollow to the niche. Aila, show me.",
  "Avete trovato la lana vicino alla soglia?": "Did you find the wool near the threshold?",
  "Abbiamo girato il rilievo. Il muro segue la costa, fuori dal tumulo.": "We turned the tracing. The wall follows the shore, outside the mound.",
  "Dal fianco della cappella si vede lo spazio fra il muro e la camera.": "From the side of the chapel you can see the gap between the wall and the chamber.",
  "Yrsa · la cima": "Yrsa · rope",
  "Yrsa teneva la cima. Dove si trovava?": "Yrsa held the rope. Where was she?",
  "Tenevo ferma la barca. Da lì il ferro spuntava sopra la spalla di Einar.": "I held the boat steady. From there the blade rose above Einar’s shoulder.",
  "La cima finiva a prua. Non potevo lasciarla.": "The rope ended at the bow. I could not let go of it.",
  "Fionn · gli spruzzi": "Fionn · spray",
  "Ho visto un movimento. Non posso dirti a che altezza fosse la lama.": "I saw movement. I can’t tell you how high the blade was.",
  "Fionn era steso al riparo. Dove?": "Fionn was lying under cover. Where?",
  "Ero sotto le rocce, col mento a terra. Vedevo il pugno basso, contro il cielo.": "I was under the rocks, chin on the ground. I saw his fist low against the sky.",
  "La schiuma passava sopra il masso che mi copriva.": "The spray came over the boulder sheltering me.",
  "Aila · il riflesso": "Aila · glint",
  "Aila vedeva la nuca di Einar. Da dove?": "Aila saw the back of Einar’s head. From where?",
  "Da dietro Einar vedevo un lampo. La sua schiena nascondeva il polso.": "I saw a glint from behind Einar. His back hid the wrist.",
  "Da quel punto vedrei il viso di Einar. Io vedevo la nuca.": "From there I would see Einar’s face. I saw his neck.",
  "Fra le rocce basse.": "Among the low rocks.",
  "Accanto alla prua.": "Beside the bow.",
  "Sul sentiero dietro Einar.": "On the path behind Einar.",
  "Da dove guardavano?": "Where were they watching from?",
  "Tocca i tre nomi e sposta le pedine nella baia. La cima arriva alla barca. Il masso ripara dagli spruzzi.": "Tap the three names to place the counters in the bay. The rope leads to the boat. A boulder shelters you from the spray.",
  "Su questo disegno ognuno rimetta i piedi dove li aveva. Poi cambiamo posto.": "On this sketch, put your feet where you stood. Then we swap places.",
  "Ci manca ancora qualcuno sulla riva. Tocca il suo nome.": "Someone is still missing on the shore. Tap their name.",
  "Le tre date": "Three dates",
  "Prima della marea il mercante ingaggia il capitano. Poi Arvid muore nella baia. Solo oggi lo jarl dispone il doppio per la famiglia.": "Before the tide the merchant hires the captain. Then Arvid dies in the bay. Only today does the jarl order double payment for the family.",
  "Hai confuso due pagamenti. Rileggi le tre date sul tavolo.": "You have confused two payments. Read the three dates at the table.",
  "Non volevo che lo punissero per me.": "I did not want him punished on my account.",
  "Halli, rifacciamo il tuo giro.": "Halli, let’s retrace your steps.",
  "Hai seguito il parapetto fino in fondo?": "Did you follow the railing all the way?",
  "Di là le assi erano asciutte. Avevo già i piedi bagnati.": "Those planks were dry. My feet were already wet.",
  "Hai messo i piedi dove li aveva messi lui?": "Did you put your feet where he put his?",
  "Halli ha seguito Sigurd sulla passerella.": "Halli followed Sigurd onto the walkway.",
  "Ho fatto i suoi stessi passi. Quando suo padre ha sorriso ho pensato che si potesse.": "I walked in his footsteps. When his father smiled I thought it was allowed.",
  "Sbarra il varco": "Bar the gap",
  "Tieni la cima finché la lego. Ora puoi cercare Sigurd.": "Hold this end while I tie it. Now go and find Sigurd.",
  "Ti ho visto tendere la cima. Io non ho mosso un dito.": "I saw you stretch the rope across. I never lifted a finger.",
  "Torsten sta chiudendo il passaggio. Vieni con me a parlare a Halli.": "Torsten is closing the walkway. Come and talk to Halli with me.",
  "La riga di Fionn": "Fionn’s line",
  "Quanto ho visto del fuoco?": "How much of the fire did I see?",
  "Tocca la riga di Fionn. Correggi l’appunto o confida il dubbio ad Aila.": "Tap Fionn’s line. Correct his note or share your doubt with Aila.",
  "Fionn ha scritto «incendio».": "Fionn has written “fire”.",
  "Lascialo. Ho visto le fiamme.": "Leave it. I saw the flames.",
  "Dove? Quando l’hai raccontato la prima volta hai indicato solo la guancia.": "Where? The first time you told us, you only pointed to your cheek.",
  "Correggo con Fionn. Ho sentito calore.": "I correct it with Fionn. I felt heat.",
  "Calore, a sinistra. Sposto «incendio» qui, dove tengo le domande.": "Heat, on the left. I’ll move “fire” here, where I keep my questions.",
  "Lo confido ad Aila. Temevo di vedere il fuoco.": "I tell Aila. I was afraid I would see fire.",
  "Scrivo quello che temevi su un’altra riga. Se succede ancora, lascia che ti fermi.": "I’ll put your fear on another line. If it happens again, let me stop you.",
  "Ho la tavoletta. Come per il calore, dimmi prima il suono. Il nome può aspettare.": "I have the tablet. As with the heat, give me the sound first. The name can wait.",
  "Al muro me lo hai chiesto tu. Ti fermo qui. La parola può restare a metà.": "You asked me at the wall. I am stopping you here. The word can stay unfinished.",
  "Haldor sorrise. Halli cercò lo stesso sguardo e mise il piede sul legno bagnato.": "Haldor smiled. Halli looked for the same approval and stepped onto the wet wood.",
  "La tavola cedette sotto il passo più corto.": "The plank gave way under the shorter stride."
});

 var L=caseL,teal='#98dad2',sea='#0b2739f2',sand='#f4d294';
 function hook(id,key,fn){
   more6(id,function(){
     var target=building.find(function(q){return q.id===key;});
     if(!target)return;
     var original=target.action;
     target.action=function(k){return fn(original,k);};
   });
 }
 function amend(id,fn){
   var intro=scenes[id].intro;
   scenes[id].intro=function(){
     var text=typeof intro==='function'?intro():intro;
     return [text,fn()].filter(Boolean).join('|');
   };
 }
 function plate(x,y,width,title,done){
   box(x-width/2,y-36,width,72,12,sea,done?teal:gold,2);
   txt(title,x,y,27,done?teal:cream,'bold','center',width-18);
 }
 function extra(id,label,x,y,w,action){
   h(id,label,x,y,w,85,action);
   if(id!=='cordone7')building[building.length-1].overlay72=true;
 }
 function body(id,x,y,h,dir,moving){
   actBody(id,x,y,h,dir,moving?1:0,!!moving,false,actorSeed(id),false);
 }
 function prepend(actor,text){
   if(!U.talk)return;
   // Put this exchange just after the currently logged line. advance() owns
   // the log, save and skip semantics for all following lines.
   U.talk.lines.splice(1,0,[actor,text]);
 }
 function witness(key,heading,source,a,b,c,people){
   caseFiles[key]={title:heading,source:source,columns:[a,b,c],present:people||[]};
 }
 var guide=scenes.i_mappa.tasks;
 guide[4][2]='Ruota il rilievo sulla pianta finché il mare è sotto il muro. Oppure guarda la nicchia dal fianco della cappella.';
 // A hand in the present, a hand in the Echo. The second touch aligns them.
 hook('visione','mano',function(old,k){
   old(k);
   if(!f('qui')||!U.choices)return;
   var yes=U.choices.actions[1];
   U.choices.actions[1]=function(){mark('v7Palmo');yes();};
 });
 amend('ritorno',function(){return f('v7Palmo')?'astrid>'+'Due mani della stessa misura. Dimmi ancora di chi era quel sangue.'+'|'+'Questo non lo so.':'';});
 replace6('lampo3','ombra',function(){
   mark('v7Ombra');
   say('aila>'+'Se tengo la torcia a sinistra la sporgenza fa ombra sul taglio. Indicami l’altro lato.');
 });
 hook('lampo3','torcia',function(old,k){old(k);prepend('aila','Ora vedo la tacca nello stipite. Seguiva il tuo sguardo.');});
 // I-A. Remember where the wool was actually picked up, including on the
 // route that arrived via the threshold. No time passes on the drawing.
 ['i_conca','i_cappella','i_soglia'].forEach(function(id){
   hook(id,'via_i_muro',function(old,k){
     if(!f('i_nicchia')&&!f('i_fuga'))S.flags.v7WallFrom=id;
     old(k);
   });
 });
 var map=scenes.i_mappa.setup;
 scenes.i_mappa.setup=function(){
   map();
   if(!f('i_nicchia')||f('i_origine'))return;
   extra('ruota7','Ruota il rilievo',302,693,296,function(){
     S.flags.v7Angle=((Number(f('v7Angle'))||0)+1)%4;
   });
   building.forEach(function(q){
     if(!q.id.startsWith('segna_'))return;
     var old=q.action;
     q.action=function(){
       if(q.id==='segna_i_muro'&&f('v7Angle')!==1){
         mark('v7Displaced');
         return say('aila>'+'Se lascio il rilievo così, ho il mare dalla parte sbagliata. Segui le onde sulla carta.');
       }
       if(q.id!=='segna_i_muro')mark('v7Outside');
       old();
     };
   });
 };
 hook('i_cappella','profilo',function(old,k){
   old(k);
   if(!U.choices)return;
   var no=U.choices.actions[0],yes=U.choices.actions[1];
   U.choices.actions[0]=function(){mark('v7Outside');no();};
   U.choices.actions[1]=function(){mark('v7Sight');yes();};
 });
 amend('rientro14',function(){
   if(!f('i_origine'))return '';
   var from=f('v7WallFrom');
   return 'runa>'+(from==='i_cappella'?'Siete scesi dalla cappella alla nicchia. Aila, fammi vedere quel tratto.':
    from==='i_conca'?'Avete seguito la costa dalla conca fino alla nicchia. Aila, fammi vedere.':
    'Avete trovato la lana vicino alla soglia?')+
    '|aila>'+(f('i_misura')?'Abbiamo girato il rilievo. Il muro segue la costa, fuori dal tumulo.':
    'Dal fianco della cappella si vede lo spazio fra il muro e la camera.');
 });
 // I-B. The surviving accounts place each witness, never the height of the
 // knife. Player-controlled counters and persistent lines of sight.
 var witnesses=[
  ['ys7','yrsa',1,'Yrsa · la cima',
    'Yrsa teneva la cima. Dove si trovava?',
    'Tenevo ferma la barca. Da lì il ferro spuntava sopra la spalla di Einar.',
    'La cima finiva a prua. Non potevo lasciarla.'],
  ['fn7','fionn',0,'Fionn · gli spruzzi',
    'Fionn era steso al riparo. Dove?',
    'Ero sotto le rocce, col mento a terra. Vedevo il pugno basso, contro il cielo.',
    'La schiuma passava sopra il masso che mi copriva.'],
  ['ai7','aila',2,'Aila · il riflesso',
    'Aila vedeva la nuca di Einar. Da dove?',
    'Da dietro Einar vedevo un lampo. La sua schiena nascondeva il polso.',
    'Da quel punto vedrei il viso di Einar. Io vedevo la nuca.']];
 var spots=['Fra le rocce basse.','Accanto alla prua.','Sul sentiero dietro Einar.'];
 function survey(){return witnesses.every(function(w){return f('v7'+w[0]);});}
 scenes.deposizioni15.tasks.unshift(['v7Survey','Da dove guardavano?',
   'Tocca i tre nomi e sposta le pedine nella baia. La cima arriva alla barca. Il masso ripara dagli spruzzi.']);
 amend('deposizioni15',function(){return f('p15Vista')?'':'runa>'+'Su questo disegno ognuno rimetta i piedi dove li aveva. Poi cambiamo posto.';});
 more6('deposizioni15',function(){
   // The two groups face the lectern. Reaching for the drawing or listening
   // to the witnesses must leave the page in view.
   building.forEach(function(q){
     if(q.id==='nome'||q.id==='conto')q.overlay72=true;
     else q.stance72=[q.mx<526?501:548,q.mx<526?824:797];
   });
   if(f('p15Vista'))return;
   witnesses.forEach(function(w,j){
     extra(w[0],w[3],350+j*400,186,356,function(){
       if(f('v7'+w[0])){S.flags.v7Eye=w[0];return say(w[1]+'>'+w[5]);}
       ask(w[4],spots.map(function(name,i){return [name,function(){
         S.flags.v7Eye=w[0];
         if(i!==w[2]){
           S.flags.v7Misplaced=i+1;
           return say(w[1]+'>'+w[6]);
         }
         delete S.flags.v7Misplaced;
         mark('v7'+w[0]);if(survey())mark('v7Survey');
         say(w[1]+'>'+w[5]);
       }];}));
     });
   });
 });
 hook('deposizioni15','disegno',function(old,k){
   if(!f('p15Vista')&&!survey())return say('runa>'+'Ci manca ancora qualcuno sulla riva. Tocca il suo nome.');
   old(k);
 });
 // An old save that already passed the drawing keeps its known evidence.
 var oldTask=task;
 task=function(){if(S.id==='deposizioni15'&&f('p15Vista')&&!f('v7Survey'))return scenes.deposizioni15.tasks[2];return oldTask();};
 witness('v7Dates',['Prima e dopo','Before and after'],['Conti · Runa','Accounts · Runa'],
  ['Prima della marea, un incarico.','Before the tide, an assignment.'],['Arvid muore nella baia.','Arvid dies in the bay.'],
  ['La famiglia riceve il doppio solo dopo il consiglio.','Only after the council does the family receive double payment.'],['runa','leif']);
 ['pace','consiglio15'].forEach(function(id){
   more6(id,function(){
     // Keep the witness statements on the actual table, clear of the fire.
     building.forEach(function(q){q.stance72=[756,821];});
     if(!f('costo')||f('pace'))return;
     extra('date7','Le tre date',745,222,336,function(){
       mark('v7Dates');
       say('runa>'+'Prima della marea il mercante ingaggia il capitano. Poi Arvid muore nella baia. Solo oggi lo jarl dispone il doppio per la famiglia.');
     });
   });
   hook(id,'haldor',function(old,k){
     old(k);if(!U.choices||!f('costo')||!f('p15Pista'))return;
     var no=U.choices.actions[0];
     U.choices.actions[0]=function(){mark('v7Accuse');no();};
     var yes=U.choices.actions[1];
     U.choices.actions[1]=function(){
       if(f('v7Accuse')&&!f('v7Dates'))return say('haldor>'+'Hai confuso due pagamenti. Rileggi le tre date sul tavolo.');
       yes();
     };
   });
 });
 // Private testimony is readable only at Einar’s desk. Never offer it as
 // an epilogue citation, even when the listener is present in a later scene.
 witness('v7Pier',['Sul molo','On the pier'],['Privato · Haldor','Private · Haldor'],
   ['Ho chiesto se Astrid è viva.','I asked if Astrid is alive.'],['Haldor non sa se è morta.','Haldor does not know if she died.'],
   ['Fionn non era sul molo.','Fionn was not on the pier.']);
 hook('udienza15','haldor',function(old,k){mark('v7Pier');old(k);});
 var listeners=caseListeners,cite=caseCite,records=caseRecords;
 caseRecords=function(){var list=records();return heroId()==='fionn'?list.filter(function(r){return r.key!=='v7Pier';}):list;};
 caseListeners=function(){var r=U.panel==='inquiry'&&caseRecords()[U.caseIndex];return r&&r.key==='v7Pier'?[]:listeners();};
 caseCite=function(r,id){if(r.key!=='v7Pier')cite(r,id);};
 // I-C. When the evidence comes from Halli, he has to describe what he
 // followed. This is a separate source, not a hint about the footprints.
 replace6('corsa','halli',function(){
   if(f('testimone'))return say('halli>'+'Non volevo che lo punissero per me.');
   ask('Halli, rifacciamo il tuo giro.',[
    ['Hai seguito il parapetto fino in fondo?',answer('halli>'+'Di là le assi erano asciutte. Avevo già i piedi bagnati.')],
    ['Hai messo i piedi dove li aveva messi lui?',function(){
      mark('v7Halli','Halli ha seguito Sigurd sulla passerella.');
      mark('orme');say('halli>'+'Ho fatto i suoi stessi passi. Quando suo padre ha sorriso ho pensato che si potesse.');
    }]
   ]);
 });
 more6('corsa',function(){
   if(!f('testimone')||f('v7Rope'))return;
   extra('cordone7','Sbarra il varco',732,214,348,function(){
     mark('v7Rope');
     say('torsten>'+'Tieni la cima finché la lego. Ora puoi cercare Sigurd.');
   });
 });
 hook('corsa','sigurd',function(old,k){if(f('testimone')&&!f('v7Rope'))mark('v7SigurdFirst');old(k);});
 amend('infermeria16',function(){
   return f('v7Rope')?'sigurd>'+'Ti ho visto tendere la cima. Io non ho mosso un dito.':
    'sigurd>'+'Torsten sta chiudendo il passaggio. Vieni con me a parlare a Halli.';
 });
 witness('v7Aila',['Il dubbio di Einar','Einar’s doubt'],['Aila · Muro','Aila · Wall'],
   ['Calore a sinistra.','Heat on the left.'],['Ho parlato ad Aila delle fiamme che mi aspettavo.','I told Aila about the flames I expected.'],
   ['Aila mi fermerà se le confondo.','Aila will stop me if I confuse them.'],['aila']);
 witness('v7Fionn',['La correzione di Einar','Einar’s correction'],['Tavoletta · Muro','Tablet · Wall'],
   ['Calore a sinistra.','Heat on the left.'],['Fionn ha spostato «incendio» sul margine.','Fionn moved “fire” to the margin.'],
   ['Prima il suono. Poi la mia ipotesi.','First the sound. Then my guess.'],['fionn']);
 var doubt='La riga di Fionn';
 scenes.patto.tasks.unshift(['v7Doubt','Quanto ho visto del fuoco?',
   'Tocca la riga di Fionn. Correggi l’appunto o confida il dubbio ad Aila.']);
 var usualTask=task;
 task=function(){if(S.id==='patto'&&f('regola')&&!f('v7Doubt'))return scenes.patto.tasks.slice(1).find(function(t){return !f(t[0]);})||scenes.patto.tasks[6];return usualTask();};
 function correct(){
   ask('Fionn ha scritto «incendio».',[
    ['Lascialo. Ho visto le fiamme.',answer('yrsa>'+'Dove? Quando l’hai raccontato la prima volta hai indicato solo la guancia.')],
    ['Correggo con Fionn. Ho sentito calore.',function(){
      mark('v7Doubt');mark('v7Fionn');
      say('fionn>'+'Calore, a sinistra. Sposto «incendio» qui, dove tengo le domande.');
    }],
    ['Lo confido ad Aila. Temevo di vedere il fuoco.',function(){
      mark('v7Doubt');mark('v7Aila');
      say('aila>'+'Scrivo quello che temevi su un’altra riga. Se succede ancora, lascia che ti fermi.');
    }]
   ]);
 }
 more6('patto',function(){
   building.forEach(function(q){
     if(q.actor||q.id==='coperta')q.stance72=q.mx>960?[961,839]:[492,817];
   });
   if(!f('regola')&&!f('v7Doubt'))extra('nota7',doubt,747,219,479,correct);
 });
 ['aila','fionn','yrsa','sigurd'].forEach(function(person){
   hook('patto',person,function(old,k){
     if(!f('regola')&&!f('v7Doubt'))return correct();
     old(k);
   });
 });
 amend('nome',function(){
   return f('v7Fionn')?'fionn>'+'Ho la tavoletta. Come per il calore, dimmi prima il suono. Il nome può aspettare.':
    f('v7Aila')?'aila>'+'Al muro me lo hai chiesto tu. Ti fermo qui. La parola può restare a metà.':'';
 });
 var lastName=scenes.nome.intro;
 scenes.nome.intro=function(){
   var speech=lastName();
   if(!f('v7Doubt'))return speech;
   var list=speech.split('|');
   if(list[0].startsWith('n>'))list.shift();
   return [list.pop()].concat(list).join('|');
 };
 // Pose changes depend on the exact dialogue frame. The old save clock
 // can neither consume a pledge nor show an action twice.
 var before=finishView6;
 finishView6=function(){
   before();if(S.walk6)return;
   var d=U.talk,i=d?d.index:-1;
   if(S.id==='i_mappa'&&f('i_nicchia')&&!f('i_origine')){
     box(160,414,284,213,13,'#eddeba','#73543e',2);
     txt(L('Rilievo · Costa','Tracing · Shore'),302,444,24,ink,'book','center',258);
     draw('save');draw('move',302,540);draw('turn',(f('v7Angle')||0)*Math.PI*.5);
     for(var a=-1;a<=1;a++)box(-9,a*44-20,25,40,4,'#a89668','#694929',3);
     line([25,-67,25,67],ink,3);
     line([44,-62,38,-42,49,-22,38,-2,49,18,38,38,44,58],'#277b86',5);
     draw('restore');
     plate(302,693,296,'Ruota il rilievo',false);
     for(var z=0;z<3;z++)line([1005+z*104,736,1029+z*104,726,1053+z*104,736,1077+z*104,726,1101+z*104,736],'#277b86',4);
     if(f('v7Outside')||f('v7Displaced'))line([1007,522,1103,522,1201,515,1291,530],'#a14420',9);
   }
   if(S.id==='i_cappella'&&f('i_nicchia')&&!f('i_origine')){
     // View from the second side. The two profiles do not meet.
     box(67,205,507,176,10,sea,gold,2);
     line([98,337,327,337,343,328],sand,11);
     line([409,338,409,249,523,249],teal,11);
     line([345,331,399,331],teal,2);
     txt(L('Muro','Wall'),185,282,27,cream,'book');
     txt(L('Soglia','Threshold'),479,293,25,cream,'book');
   }
   if(S.id==='deposizioni15'&&f('p15Vista')){
     [506,994].forEach(function(px,j){
       box(px-212,175,424,102,13,sea,gold,2);
       icon(j?'lettera':'rapporto',px-145,226,88);
       txt(j?'Pergamena bagnata':'Conti',px+41,226,27,cream,'book','center',296);
     });
   }
   if(S.id==='deposizioni15'&&!f('p15Vista')){
     box(154,139,1192,180,16,sea,gold,2);
     var x=[238,657,1057],labels=[L('Rocce','Rocks'),L('Prua','Bow'),L('Sentiero','Path')];
     var hot=witnesses.find(function(w){return f('v7Eye')===w[0];});
     for(var j=0;j<3;j++){
       var w=witnesses[j];
       plate(350+j*400,186,356,w[3],!!f('v7'+w[0]));
       txt(labels[j],x[j]+62,270,25,cream,'book','left',188);
       oval(x[j],270,35,35,'#164158',teal,2);
     }
     witnesses.forEach(function(w){if(f('v7'+w[0]))cameo(w[1],x[w[2]],270,70);});
     if(hot){
       var misplaced=!f('v7'+hot[0])&&f('v7Misplaced');
       var bx=x[misplaced?misplaced-1:hot[2]];
       var point=inletPoints72[misplaced?misplaced-1:hot[2]];
       line([bx,309,point[0],351,point[0],point[1]-14],misplaced?'#fc8870':sand,3);
       if(misplaced)line([bx-21,249,bx+21,291,bx,270,bx-21,291,bx+21,249],'#ef7252',8);
       else oval(point[0],point[1],14,12,null,'#81371c',3);
     }
   }
   if((S.id==='pace'||S.id==='consiglio15')&&f('costo')&&!f('pace')){
     plate(745,222,336,'Le tre date',!!f('v7Dates'));
     if(f('v7Dates'))plate(750,317,988,L('Contratto    →    Morte di Arvid    →    Compenso','Contract    →    Arvid’s death    →    Compensation'),true);
   }
   if(S.id==='prima16'&&d&&d.next==='corsa'){
     // Freeze the same deck on the three lines. The feet are on the
     // painted planks, scale taken from the shed door at the same depth.
     // Use the unbroken wood until Halli reaches the weak board.
     var stage=Math.min(2,i);
     draw('save');draw('scale',1.375,1.375);draw('move',-352,0);
     draw('img','passerella',0,0,1500,1000);
     if(stage<2)intactSpan72(true);
     body('haldor',1081,437,249,-1,false);
     body('sigurd',stage?959:903,449,225,stage?-1:1,stage===0);
     if(stage===2){
       // The loose plank drops under him. His boots pass through the
       // opening while the front edge of the deck stays in front of them.
       draw('save');draw('move',799,517);draw('turn',.36);
       var child=bodyFor('halli','step'),crop=child.image,width=183*crop[3]/crop[4];
       draw('scale',-child.sign,1);
       draw('img',crop[0],-width/2,-183,width,183,crop[1],crop[2],crop[3],crop[4]);
       draw('restore');
       draw('img','passerella',731,477,147,51,749,488,151,52);
     }else body('halli',stage===0?452:635,448,182,1,stage===1);
     draw('restore');
     if(stage===1){
       var smile=players.haldor&&players.haldor.warm;
       if(smile){
         draw('save');draw('clip',78,248,203,203,102);
         draw('img',smile[0],78,248,203,203,smile[1],smile[2],smile[3],smile[3]);
         draw('restore');oval(179,349,102,102,null,gold,5);
       }else cameo('haldor',179,349,202);
     }
   }
   if(S.id==='corsa'&&f('testimone')){
     if(!f('v7Rope'))plate(732,214,348,'Sbarra il varco',false);
     else cordon72();
   }
   if(S.id==='patto'){
     if(!f('regola')&&!f('v7Doubt'))plate(747,219,479,doubt,false);
     if(f('v7Doubt'))plate(747,221,645,L('Calore    ·    incendio ?','Heat    ·    fire ?'),true);
     var positions=[['p17Dado',620],['p17Spilla',693],['p17Carbone',769],['p17Moneta',841],['pegno',908]];
     if(f('regola')){
       var empty=positions.find(function(a){return !f(a[0]);});
       if(empty)oval(empty[1],499,30,20,null,'#eed699ba',3);
     }
   }
   if(S.id==='fratelli17'&&f('p17Scuse')&&!f('p17Custode'))icon('sasso',877,499,52);
   if(S.id==='fratelli17'&&d&&d.next==='fuori'&&f('p17Promessa')){
     scenePic('baia');
     box(0,0,1500,1000,0,'#07213c85');
     var a=i<3?536:604,b=i<3?912:830;
     body('einar',a,824,416,1,false);body('sigurd',b,808,458,-1,false);
   }
   if(S.id==='visione'&&f('qui')){
     // The outline follows the outstretched hand in eco.webp.
     var dx=U.choices||f('v7Palmo')?0:68;
     var palm=[379,147,310,175,252,201,200,242,141,275,104,289,97,310,106,323,132,329,174,312,225,279,192,317,170,363,152,388,155,408,170,416,204,408,231,377,249,331,281,300,294,295,276,333,281,366,302,407,340,454,359,454,373,438,370,409,348,364,333,335,342,318,365,368,408,393,462,412,477,406,476,385,457,374,418,355,393,334,381,304,404,279,464,268,512,269,520,304,550,324,572,324,583,311,577,270,588,245,575,222,548,190,503,165,475,151,442,147];
     draw('save');draw('scale',1.875,1.875);
     poly(palm,'#431f1a37',gold,2.4);
     draw('move',dx,0);poly(palm,'#97614c44',teal,2.4);draw('restore');
   }
   if(S.id==='lampo3'&&(f('v7Ombra')||f('segno6'))){
     if(f('segno6')){poly([1340,364,701,273,700,535],'#ffe59c62');line([790,318,823,349,807,386],gold,5);}
     else poly([240,360,872,301,872,532],'#05131bd4');
   }
   if(S.id==='sotto'&&(f('i_alto')||f('i_taglio'))){
     if(f('i_taglio')){poly([351,718,285,490,123,491],'#ffe29063');line([122,612,310,602],sand,6);}
     else poly([179,322,310,602,112,611],'#07101196');
   }
 };
 ['haldor','bandiera'].forEach(function(key){
   hook('prima16',key,function(old,k){
     old(k); if(!U.talk||U.talk.next!=='corsa')return;
     U.talk.lines.splice(1,1,['n','Haldor sorrise. Halli cercò lo stesso sguardo e mise il piede sul legno bagnato.'],
       ['n','La tavola cedette sotto il passo più corto.']);
   });
 });
})();
