// The Martyr of the Islands. The witness, the person who told him and the
// singer need not have the same knowledge. No action depends on sound or time.
;(function(){
 var l=caseL,t=function(a,b){return [a,b];},night='#082432ed',sea='#a7e6dd';
 var eid=t('Einar · Egilsay','Einar · Egilsay'),yr=t('Yrsa · Birsay','Yrsa · Birsay');
 function board(flag,title,label,page){trialDefine6(flag,{title:title,label:label,pages:[page]});}
 function label(x,y,w,s){
   box(x-w/2,y-23,w,46,9,night,sea,1);
   txt(s,x,y,26,cream,'bold','center',w-18);
 }
 function stage(room){
   draw('save');draw('clip',56,251,810,408,16);
   draw('move',56,175);draw('scale',.54,.54);drawRoom(room);
 }
 function person(id,x,y,dir,reach){actBody(id,x,y,445,dir,0,false,false,actorSeed(id),!!reach);}
 function btn(b,id,v,i,active){b(id,v,1170,310+106*i,529,active);}
 function remember(flag){return S.trials6&&S.trials6[flag]&&S.trials6[flag].done;}
 function cloak(x,y,h,color,back){
   draw('save');draw('move',x,y);draw('scale',h/300,h/300);
   oval(0,0,66,14,'#140c0a80');
   line([-23,-51,-25,0,-41,0],'#372925',21);
   line([22,-51,22,0,38,0],'#372925',21);
   poly([-61,-208,-18,-239,32,-231,56,-198,82,-34,-76,-39],color,'#2e302c',6);
   poly([-52,-193,-8,-224,-21,-48,-74,-40],'#0c182b55');
   oval(0,-255,46,49,'#43372d','#2e302c',5);
   if(!back){
     oval(8,-251,34,36,'#d7a47b');line([-12,-259,-1,-259],'#3e2e22',4);
     line([15,-259,26,-259],'#3e2e22',4);line([-5,-236,21,-236],'#754b31',4);
   }
   oval(12,-210,11,11,gold,'#594333',3);
   draw('restore');
 }
 function harp(x,y,stopped){
   box(x-90,y-7,196,18,8,'#87512b','#e6bc76',4);
   line([x-85,y,x-55,y-205,x+80,y-156,x+97,y],'#b87944',14);
   line([x-49,y-196,x+72,y-151],gold,3);
   for(var i=0;i<8;i++){
     var dx=x-48+i*17;
     line([dx,y-191+i*6,dx+(stopped?0:i%2?7:-7),y-92,dx,y-9],cream,2.4);
   }
   if(stopped)line([x-50,y-88,x+88,y-86],'#e1ac75',19);
 }

 // Place three green cloaks, not three names. Keep the two lines of sight
 // separate even after Hrafn is gone and the spring basket has been emptied.
 board('c03s3',t('Tre mantelli verdi','Three green cloaks'),eid,{
   question:t('Da ciascun punto, che cosa si poteva vedere della lancia?','What could be seen of the spear from each position?'),
   tokens:[
     ['panno',t('Dal muro · la siepe copre il pugno','Wall · hedge hides the fist'),t('Verde anche il terzo mantello. Dal muro vedo il legno ma non le dita.','The third cloak is green too. From the wall I see wood but no fingers.'),2],
     ['panno',t('Dalla fonte · Hrafn in piedi','Spring · Hrafn standing'),t('Un uomo stringe l’asta. Hrafn non è ancora caduto.','A man holds the shaft. Hrafn is still standing.'),0],
     ['panno',t('Dalla siepe · Hrafn a terra','Hedge · Hrafn on the ground'),t('Un uomo alza la lancia dal fango. Chi l’ha lanciata?','A man lifts the spear from the mud. Who threw it?'),1]],
   to:[t('Prima della caduta','Before the fall'),t('Dopo la caduta','After the fall'),t('Mano nascosta','Hand obscured')],
   prompt:t('Tre mantelli uguali. La tacca sull’asta è della Casa.','Three matching cloaks. The notch on the shaft belongs to the House.'),
   hints:[t('Controlla dove si trovava Hrafn.','Check Hrafn’s position.'),t('Un uomo può raccogliere un’arma lanciata da un altro.','A man can pick up someone else’s weapon.'),t('Dal muro la mano è nascosta. Fonte prima, siepe dopo.','The wall hides the hand. Spring first, hedge later.')]
 });
 var baseStage=scenery;
 scenery=function(){
   baseStage();
   if(S.id==='c03'&&f('c03s2')&&!f('c03s5')){
     for(var i=0;i<3;i++)cloak(898+i*132,690-i%2*37,183,'#496344',i===2);
     line([853,707,1238,676],'#5b402c',7);
     poly([1233,664,1289,672,1236,687],'#bfc4bf','#4c5050',3);
   }
   if(S.id==='c07'&&f('c07s0'))fallenBowl(835,888);
 };
 board('c05s5',t('La cera dello jarl','The jarl’s wax'),t('Aila · Il consiglio','Aila · The council'),{
   question:t('Sigurd ha parlato. Posso consegnare a Tomas un ordine scritto?','Sigurd has spoken. Can I give Tomas a written order?'),
   focusCount:2,
   draw:function(p,b){
     cameo('sigurd',244,383,213);cameo('aila',398,548,166);
     box(555,252,798,299,24,'#935733',gold,5);
     box(587,284,733,235,8,'#563c2a','#45271e',7);
     var x=p.focus===1?1382:1032,y=p.focus===1?509:424;
     line([x,y,x+(p.focus===1?17:208),y-256],'#dcad6d',18);
     poly([x-13,y-12,x+11,y-6,x-5,y+27],'#b1bfc3');
     if(p.focus===0)label(935,396,578,l('Nessuna incisione','No incisions'));
     b('write',t('Cerca una firma','Look for a signature'),423,611,548,p.focus===0);
     b('lower',t('Segui lo stilo','Follow the stylus'),1077,611,548,p.focus===1);
   },
   tap:function(p,id){if(id==='write'||id==='lower')p.focus=id==='write'?0:1;},
   ready:function(p){return p.focus===1;},
   caption:function(p){return p.focus===1?t('Lo posa di fianco alla tavoletta. Nemmeno una lettera.','He puts it beside the tablet. Not one letter.'):t('La punta è sospesa sopra la cera.','The point hangs above the wax.');},
   hints:[t('La voce non incide la cera.','A voice leaves no mark on wax.'),t('Guarda la punta.','Watch the tip.'),t('Segui lo stilo fino a quando Sigurd lo posa.','Follow the stylus until Sigurd puts it down.')]
 });
 board('c06s0',t('Davanti alla soglia','At the threshold'),t('Leif · La stanza','Leif · The room'),{
   question:t('Harek chiama Vestar. Chi si tira indietro per secondo?','Harek calls to Vestar. Who steps back second?'),
   focusCount:2,
   draw:function(p,b){
     stage('stanza');
     box(579,289,290,452,6,'#110f14','#83583b',14);
     line([589,736,862,736],'#edc586',9);
     person('harek',1235,855,-1,false);
     cloak(p.focus<0?545:286,836,336,'#76534a',true);
     cloak(p.focus<1?901:1030,840,336,'#45566d',true);
     draw('restore');
     label(446,310,384,l('Soglia vuota','Empty threshold'));
     label(p.focus<0?350:210,636,171,'Vestar');
     label(p.focus<1?543:612,636,160,'Páll');
     btn(b,'vestar','Vestar',1,p.focus>=0);
     btn(b,'pall','Páll',2,p.focus===1);
   },
   tap:function(p,id){
     if(id==='vestar'&&p.focus<0)p.focus=0;
     if(id==='pall'){
       if(p.focus<0)return t('Páll aspetta la risposta di Vestar.','Páll waits for Vestar to answer.');
       p.focus=1;
     }
   },
   ready:function(p){return p.focus===1;},
   caption:function(p){return [
     t('Non c’è nessuno oltre la porta. Harek si volta verso l’uomo in bruno.','The doorway is empty. Harek turns to the man in brown.'),
     t('Vestar arretra. Harek punta il dito verso il mantello blu.','Vestar steps back. Harek points at the blue cloak.'),
     t('Anche Páll arretra. Ora Harek guarda Lifolf.','Páll steps back too. Now Harek is looking at Lifolf.')][p.focus+1];},
   hints:[t('Osserva chi chiama Harek.','Watch who Harek calls.'),t('Il primo mantello è bruno.','The first cloak is brown.'),t('Prima Vestar, poi Páll.','First Vestar, then Páll.')]
 });
 function fallenBowl(x,y){
   oval(x,y+5,64,18,'#120d0ab0');
   poly([x-36,y-63,x+22,y-45,x+42,y-10,x-14,y+3,x-51,y-22],'#916444','#5f3d20',4);
   oval(x+27,y-35,25,30,'#66412a','#db9d63',5);
 }
 // The bowl falls on inspection. Putting the knife away must still be a
 // decision for Svan when the player next interacts with the shelf.
 var bowl='Lifolf cercò di afferrare una ciotola. Gli sfuggì. La mano scivolò verso il coltello.';
 translations.en[bowl]='Lifolf reached for a bowl. It slipped from his grasp. His hand slid towards the knife.';
 storyData[7].steps[0].after='n>'+bowl;
 board('c07s1',t('Accanto al cuoco','Beside the cook'),t('Svan · La cucina','Svan · The kitchen'),{
   question:t('Come posso restare con Lifolf senza lasciargli il coltello a portata di mano?','How can I stay with Lifolf without leaving the knife within reach?'),
   focusCount:2,
   draw:function(p,b){
     if(p.focus===1)draw('img','scena6_3',56,251,816,408);
     else{
       stage('focolare');person('svan',409,847,1,p.focus===0);person('lifolf',966,847,-1,false);
       box(983,413,433,24,4,'#795330','#a37d52',5);
       icon('lama',p.focus===0?1223:638,p.focus===0?354:652,131);
       draw('restore');
     }
     fallenBowl(461,622);
     btn(b,'shelf',t('Riponi sullo scaffale','Put on the shelf'),1,p.focus>=0);
     btn(b,'sit',t('Siediti con lui','Sit with him'),2,p.focus===1);
   },
   tap:function(p,id){
     if(id==='shelf'&&p.focus<0)p.focus=0;
     if(id==='sit'){
       if(p.focus<0)return t('La lama è ancora sul bordo del tavolo.','The knife is still at the table’s edge.');
       p.focus=1;
     }
   },
   ready:function(p){return p.focus===1;},confirm:t('Resta con lui','Stay beside him'),
   caption:function(p){return p.focus<0?t('La ciotola è caduta. Lifolf non riesce a tenerla.','The bowl fell. Lifolf cannot hold it.'):t('Non devo riempire il silenzio.','I need not fill the silence.');},
   hints:[t('Cerca un posto lontano dalle mani.','Find a place beyond reach.'),t('Lo scaffale è alto.','The shelf is high.'),t('Riponi la lama e siediti.','Put the knife away, then sit.')]
 });
 // The same switchboard accepts statements before or after a survey. Distances
 // and sources are separate bits. Existing three-bit routes remain valid.
 var investigation=trialsByStep6.c08s3,paths=investigation.pages[0],links=investigation.pages[1];
 var oldDraw=paths.draw,oldTap=paths.tap,oldCaption=paths.caption;
 paths.sites=5;
 paths.question=t('Puoi aprire prima le deposizioni o misurare dalla soglia. Cosa provano i passi?','Read the statements or measure from the threshold first. What do the steps prove?');
 paths.draw=function(p,b){
   oldDraw(p);
   b('vestar','Vestar',416,467,265,p.focus===3);
   b('pall','Páll',957,322,245,p.focus===4);
   if(p.focus>=3)label(1047,599,484,p.focus===3?l('Vestar  ←  Páll','Vestar  ←  Páll'):l('Páll  →  Vestar','Páll  →  Vestar'));
 };
 paths.tap=function(p,id){
   if(id==='vestar'||id==='pall'){
     p.focus=id==='vestar'?3:4;p.seen|=1<<p.focus;
   }else oldTap(p,id);
 };
 paths.caption=function(p){
   if(p.focus===3)return t('Vestar • Ho rifiutato io. Ma avevo saputo da Páll che Leif doveva partire vivo.','Vestar • I refused myself. But Páll told me Leif was to leave alive.');
   if(p.focus===4)return t('Páll • Ne ho parlato a Vestar prima che Harek ci chiamasse.','Páll • I told Vestar before Harek called us.');
   if((p.seen&7)===7)return t('Nessuna misura ci dà un’ora o prova che una voce arrivasse alla cucina.','No distance gives a time or proves a voice could reach the kitchen.');
   return oldCaption(p);
 };
 paths.ready=function(p){return (p.seen&7)===7;};
 links.confirm=t('Consegna a Tomas','Give to Tomas');
 links.tokens[2][4]=t('Vestar • Quando ho sentito «vivo»? L’avevo saputo da Páll. Lascia il mio rifiuto, cambia solo la fonte della parola.','Vestar • When did I hear “alive”? Páll told me. Keep my refusal and correct only the source of the word.');
 function plank(){
   box(795,530,201,286,4,'#956444','#4e3720',8);
   line([829,552,826,793,968,791],'#b38054',6);
   for(var i=0;i<2;i++)line([863+i*50,541,845+i*50,613],'#e8cfa3',9);
 }
 board('c09s1',t('Dove posare l’arpa','Where to set the harp'),yr,{
   question:t('Quale asse della barca di Leif riconosco?','Which plank from Leif’s boat do I recognise?'),
   focusCount:2,
   draw:function(p,b){
     stage('luogo6c');person('yrsa',414,808,1,true);plank();
     box(1175,530,205,286,4,'#855838','#4f3026',8);
     line([1225,548,1281,612,1320,542],'#dbbc88',7);
     harp(p.focus===0?724:p.focus===1?1112:532,809,true);
     draw('restore');
     btn(b,'far',t('Accanto alla V','Beside the V'),1,p.focus===1);
     btn(b,'board',t('Due tacche','Two notches'),2,p.focus===0);
   },
   tap:function(p,id){if(id==='far'||id==='board')p.focus=id==='far'?1:0;},
   ready:function(p){return p.focus!==-1;},
   check:function(p){if(p.focus===1)return t('Svan mi ha mostrato due segni separati, non una V.','Svan showed me two separate marks, not a V.');},
   caption:function(){return t('La barca che non riuscirà a finire.','The boat he will never finish.');},
   hints:[t('Cerca i segni sulla parte alta.','Look at the marks on top.'),t('Svan ne conta due.','Svan counts two.'),t('Posa l’arpa accanto alle due tacche.','Set the harp beside the two notches.')]
 });
 board('c09s2',t('Una voce sulla soglia','A voice outside'),yr,{
   question:t('Chi resta in silenzio quando la folla riprende il nome di Leif?','Who stays silent when the crowd takes up Leif’s name?'),
   focusCount:3,
   draw:function(p,b){
     stage('luogo6c');
     box(1055,256,309,340,12,'#273b47','#a57952',17);
     actBody('lifolf',1212,759,468,-1,0,false,false,actorSeed('lifolf'),false);
     box(1023,531,363,282,5,'#4e372a','#bd8550',7);
     line([1199,261,1199,541],'#684f40',15);
     person('yrsa',302,804,1,true);
     harp(447,790,p.focus===2);
     for(var i=0;i<6;i++){
       var x=619+i*146,y=780+i%2*73;
       cloak(x,y,288+i%2*43,['#794b36','#5c5952','#335966'][i%3],p.focus!==1||i%2===0);
       if(p.focus===1&&i%2===1)line([x-42,y-357,x+2,y-399,x+52,y-362],gold,6);
     }
     draw('restore');
     label(431,298,657,[l('Due tacche sulla tavola','Two marks on the plank'),l('Otto vele. La zuppa.','Eight sails. Soup.'),l('«Leif!»','“Leif!”'),l('Un uomo alla finestra tace.','One man at the window is silent.')][p.focus+1]);
     btn(b,'song',t('Pizzica le corde','Pluck the strings'),0,p.focus===0);
     btn(b,'laugh',t('Osserva la navata','Watch the nave'),1,p.focus===1);
     btn(b,'hush',t('Ferma le corde','Still the strings'),2,p.focus===2);
     btn(b,'exit',t('Esci dalla chiesa','Leave the church'),3,false);
   },
   tap:function(p,id){
     if(id==='exit')return t('Il funerale non è finito. Resto nella navata.','The funeral is not over. I will stay in the nave.');
     if(id==='song'){p.focus=0;return;}
     if(id==='laugh'&&p.focus===0){p.focus=1;return;}
     if(id==='hush'&&p.focus===1){p.focus=2;return;}
     return t('Prima la strofa. Poi posso sentire la risposta della gente.','The verse comes first. Then I can hear how people respond.');
   },
   ready:function(p){return p.focus===2;},
   caption:function(p){return [
     t('La tavola porta ancora i due segni.','Both marks are still on the plank.'),
     t('La gente ride alla strofa della zuppa. Ma in fondo alla navata?','People laugh at the verse about soup. What about the back of the nave?'),
     t('Il nome di Leif copre la mia voce. E se smettessi di suonare?','Leif’s name drowns me out. What if I stopped playing?'),
     t('Lifolf. È venuto, ma non è entrato.','Lifolf. He came but he stayed outside.')][p.focus+1];},
   hints:[t('Non serve seguire il ritmo.','No need to keep time.'),t('Guarda come risponde la folla.','Watch the crowd respond.'),t('Suona, osserva la navata, poi ferma le corde.','Play, watch the nave, then still the strings.')]
 });
 board('c09s4',t('L’altra parte del muro','Beyond the wall'),yr,{
   question:t('Il funerale è finito. Dov’è il cuoco?','The funeral is over. Where is the cook?'),
   focusCount:4,
   draw:function(p,b){
     stage(p.focus>1?'cortile':'luogo6c');
     person('yrsa',478,p.focus>1?850:808,1,p.focus===3);
     if(p.focus===1)person('svan',964,808,-1,false);
     if(p.focus>1)person('lifolf',948,850,-1,false);
     if(p.focus===0)box(874,342,334,216,7,'#e1df9542',gold,10);
     draw('restore');
     btn(b,'svan',t('Chiedi a Svan','Ask Svan'),0,p.focus===1);
     btn(b,'window',t('Cerca la finestra','Find the window'),1,p.focus===0);
     btn(b,'outside',t('Esci nel recinto','Go to the yard'),2,p.focus===2);
     if(p.focus>1)btn(b,'speak',t('Parla con Lifolf','Talk to Lifolf'),3,p.focus===3);
   },
   tap:function(p,id){
     if(id==='svan'||id==='window')p.focus=id==='window'?0:1;
     if(id==='outside'){
       if(p.focus<0)return t('Ci sono due uscite. Posso seguire la luce o chiedere a Svan.','There are two exits. I can follow the light or ask Svan.');
       p.focus=2;
     }
     if(id==='speak'&&p.focus===2)p.focus=3;
   },
   ready:function(p){return p.focus===3;},
   caption:function(p){return [
     t('Le voci si allontanano dal portone.','The voices recede from the door.'),
     t('Dalla finestra vedo il recinto.','I can see the yard through the window.'),
     t('Svan • Era nel recinto. Sul fianco della chiesa.','Svan • He was in the yard. Beside the church.'),
     t('È qui con le spalle al muro.','He’s here with his back to the wall.'),
     t('Lifolf • Mi hai messo in una preghiera. Le sue parole non bastavano?','Lifolf • You put me in a prayer. Were his words not enough?')][p.focus+1];},
   hints:[t('Puoi chiedere aiuto.','You can ask for help.'),t('Sul fianco della chiesa c’è un recinto.','The yard lies at the side of the church.'),t('Guarda la finestra o chiedi a Svan, poi esci e parla.','Look through the window or ask Svan. Go out and talk.')]
 });
 board('c09s5',t('La strofa dell’alba','The dawn verse'),yr,{
   question:t('Confronta la prima strofa con il verbale. Come ricompongo il canto?','Compare the first verse with the record. How should the song go?'),
   tokens:[
     ['carta',t('Vestar si tira indietro','Vestar steps back'),t('Il primo rifiuto manca dal canto.','The first refusal is absent from the song.'),0],
     ['lettera',t('Páll rifiuta','Páll refuses'),t('Anche il secondo «no» è rimasto fuori.','The second “no” was left out too.'),0],
     ['croce',t('Preghiera per Lifolf','Prayer for Lifolf'),t('Yrsa • Quelle parole sono mie. Tomas non le ha scritte.','Yrsa • Those are my words. Tomas did not record them.'),2],
     ['penna',t('«Non lui»','“Not him”'),t('Lifolf lo ha sentito. Tomas annota le ultime parole.','Lifolf heard it. Tomas wrote down the last words.'),1]],
   to:[t('Ripristina i rifiuti','Restore the refusals'),t('Chiudi con Leif','End with Leif'),t('Verso di Yrsa','Yrsa’s own line')],
   hints:[t('La prima strofa ha cancellato due gesti.','Two actions disappeared from the first verse.'),t('Chi ha aggiunto la preghiera?','Who added the prayer?'),t('Due rifiuti, la preghiera di Yrsa, poi le parole di Leif.','Two refusals, Yrsa’s prayer, then Leif’s words.')],
   confirm:t('Riprendi il canto','Sing again')
 });
 board('c10s2',t('Due punti fermi','Two bearings'),t('Einar · La tomba','Einar · At the grave'),{
   question:t('Prima la porta della chiesa, poi il mare. Dove li ho visti prima dell’Eco?','First the church door, then the sea. Where did I see them before the Echo?'),
   focusCount:2,
   draw:function(p,b){
     stage('luogo6d');
     person('einar',715,831,1,false);
     if(p.focus>=0)trialGlyph6('niche',732,668,112);
     if(p.focus===1)trialGlyph6('water',284,508,112);
     draw('restore');
     b('north',t('Nord','North'),1167,313,327,false);
     b('west',t('Ovest','West'),1012,454,264,p.focus===1);
     b('east',t('Est','East'),1323,454,264,false);
     b('south',t('Sud','South'),1167,600,327,p.focus>=0);
   },
   tap:function(p,id){
     if(id==='south'){p.focus=0;return;}
     if(id==='west'&&p.focus===0){p.focus=1;return;}
     return p.focus<0?t('Cerca prima la porta. Il sole era a mezzogiorno.','Find the door first. The sun was due south.'):t('La porta resta a sud. Il mare era alla mia sinistra guardando a nord.','The door is still south. Facing north, the sea was on my left.');
   },
   ready:function(p){return p.focus===1;},
   caption:function(p){return p.focus===1?t('Il mare ritorna al suo posto. Il canto e la mano appartengono al mio ricordo.','The sea is back in place. The song and the hand belong to my memory.'):t('Riprendo fiato. Niente di ciò che ho rivissuto andrà nel verbale.','I catch my breath. Nothing I relived will go into the record.');},
   hints:[t('La porta guarda il sole a mezzogiorno.','The door faces the midday sun.'),t('Il mare è dalla parte del tramonto.','The sea is where the sun sets.'),t('Porta a sud, mare a ovest.','Door south, sea west.')]
 });
 var previous=fieldNotes6;
 fieldNotes6=function(){
   var rows=previous();
   if(heroId()==='einar'&&remember('c08s3'))rows.unshift({title:l('Consegna a Tomas','For Tomas'),body:l('Due rifiuti distinti. Una sola origine per «vivo». La cera non contiene un ordine scritto.','Two separate refusals. One source for “alive”. No written order in the wax.')});
   if(heroId()==='yrsa'&&remember('c09s5'))rows.unshift({title:l('Il mio canto','My song'),body:l('Ho restituito i due rifiuti. La preghiera è mia. «Non lui» è di Leif.','I restored both refusals. The prayer is mine. “Not him” is Leif’s.')});
   if(heroId()==='einar'&&remember('c10s2'))rows.unshift({title:l('Ricordo personale · Birsay','Personal memory · Birsay'),body:l('Una mano, il canto e il ferro. Non li conto tra le testimonianze.','A hand, the song and the iron. They are not testimony.')});
   return rows;
 };
})();
