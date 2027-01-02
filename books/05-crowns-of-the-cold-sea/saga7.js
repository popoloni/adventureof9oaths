// Copies, omissions and consequences. The cursor belongs to the underlying
// story action, so rewinding a chapter restores exactly its own evidence.
;(function(){
 var l=caseL,t=function(a,b){return [a,b];},night='#082432ee',sea='#a7e6dd';
 function board(flag,title,label,page){
   trialDefine6(flag,{title:title,label:label,pages:[page]});
 }
 function banner(x,y,w,s){
   box(x-w/2,y-23,w,46,9,night,sea,1);
   txt(s,x,y,26,cream,'bold','center',w-18);
 }
 function stage(room,actor){
   draw('save');draw('clip',56,251,810,408,16);
   draw('move',56,175);draw('scale',.54,.54);drawRoom(room);
   if(actor)actBody(actor,511,836,455,1,0,false,false,actorSeed(actor),false);
 }
 function choice(button,id,v,i,active){button(id,v,1170,310+106*i,529,active);}
 function remember(flag){return S.trials6&&S.trials6[flag]&&S.trials6[flag].done;}
 var voice=t('Yrsa · Le varianti','Yrsa · Variants'),hand=t('Einar · Il margine','Einar · In the margin');

 // A refrain loses its qualification. The comparison can start on either side.
 board('c05s3',t('Le parole fuori dalla sala','Beyond the hall'),voice,{
   question:t('Come cambia il ritratto di Sigurd nel canto del cortile?','How does the yard’s version change the way Sigurd sounds?'),
   sites:2,focusCount:4,
   draw:function(p,b){
     stage(p.focus===1?'cortile':'canto744','yrsa');draw('restore');
     if(p.seen&1)banner(459,298,766,l('Tavola  ·  Sigurd sa il prezzo del giorno dopo.','Table  ·  Sigurd knows the price of the day after.'));
     if(p.seen&2)banner(459,611,766,l('Cortile  ·  Leif sa il volto, Sigurd il prezzo.','Yard  ·  Leif knows the face, Sigurd the price.'));
     choice(b,'table',t('Ricorda la tavolata','Recall the table'),0,p.focus===0);
     choice(b,'yard',t('Ascolta il cortile','Listen in the yard'),1,p.focus===1);
     if(p.seen===3){
       choice(b,'face',t('Sembra più generoso','He seems more generous'),2,p.focus===2);
       choice(b,'margin',t('Sembra fare solo i conti','He just counts the cost'),3,p.focus===3);
     }
   },
   tap:function(p,id){
     var n=['table','yard','face','margin'].indexOf(id);
     if(n<0||n>1&&p.seen!==3)return;
     p.focus=n;if(n<2)p.seen|=1<<n;
   },
   ready:function(p){return p.seen===3&&p.focus>=2;},
   check:function(p){if(p.focus===2)return t('Leif ricorda il volto. A Sigurd, in cortile, cosa resta?','Leif remembers the face. What is left for Sigurd in the yard?');},
   caption:function(p){return p.focus===3?t('Resta il prezzo. Sulla tavoletta posso ricostruire il verso intero.','Only the cost is left. I can restore the full verse on the tablet.'):t('Yrsa • Con il carbone posso segnare sul margine la parte perduta.','Yrsa • I can mark the lost words in charcoal in the margin.');},
   confirm:t('Prendi il carbone','Take the charcoal'),
   hints:[t('Le due voci si alternano fuori.','Two voices alternate outside.'),t('Fuori si canta ancora il prezzo, ma di che cosa?','Outside they still sing about the cost, but of what?'),t('A Sigurd è rimasto solo il conto.','All Sigurd has left is the bill.')]
 });

 // Sideways parallax in the merchant's glass. Recognition requires neither
 // touching an artefact nor triggering an Echo.
 board('c09s1',t('Il vetro del mercante','The merchant’s glass'),t('Einar · Al banco','Einar · The stall'),{
   question:t('Dalla mia altezza posso vedere insieme la porta e il vicolo?','Can I see the door and the alley in the same reflection?'),
   focusCount:4,
   draw:function(p,b){
     var side=p.focus>0,bag=p.focus>1,scar=p.focus===3;
     stage('stoffe744');
     // A change in the viewing angle reveals the alley in the polished
     // glass. Retain the same door jamb as the reference for both shots.
     box(184,210,1132,530,16,'#391e10c2','#371807',6);
     box(198,203,1104,509,12,'#825033','#d6ab67',7);
     box(215,218,1070,477,6,'#281e15','#52311e',7);
     draw('save');draw('clip',229,232,1042,448,5);
     draw('img','vicoloMercato744',229,232,1042,448,side?160:0,158,620,267);
     if(bag){
       oval(893,650,72,14,'#170e0a93');
       actBody('astrid',893,650,359,-1,0,false,false,actorSeed('astrid'),false);
     }
     icon('borselloV',side?774:1139,bag?537:490,136);
     box(229,232,1042,448,3,'#26738a29');
     poly([240,232,495,232,791,680,616,680],'#dcf7ff1a');
     line([914,232,1197,680],'#ffffff23',6);
     draw('restore');draw('restore');
     if(scar){
       draw('save');draw('clip',56,251,810,408,16);draw('img','scena6_0',56,251,810,408,273,0,540,272);draw('restore');
     }
     // Keep the other hand out of frame until the embrace.
     if(!scar)banner(460,291,543,side?l('Porta   ·   vicolo','Door   ·   alley'):l('La porta copre il vicolo','Door obscuring the alley'));
     choice(b,'front',t('Davanti al banco','Face the stall'),0,!side);
     choice(b,'side',t('Spostati di lato','Step sideways'),1,side);
     if(side)choice(b,'bag',t('Segui la borsa','Watch the bag'),2,bag);
     if(bag)choice(b,'scar',t('Segui il pollice','Follow the thumb'),3,scar);
   },
   tap:function(p,id){
     if(id==='front')p.focus=0;
     if(id==='side')p.focus=1;
     if(id==='bag'&&p.focus===1)p.focus=2;
     if(id==='scar'&&p.focus===2)p.focus=3;
   },
   ready:function(p){return p.focus===3;},
   caption:function(p){return [
     t('Il vetro riflette soltanto la porta.','The glass reflects only the doorway.'),
     t('La porta e il vicolo sono allineati. La borsa si muove.','The door and the alley line up. The bag moves.'),
     t('La borsa scivola. Lei alza la mano al mio sopracciglio.','Her bag slips. She reaches for my eyebrow.'),
     t('Qui Sigurd mi colpì con la spada di legno. Astrid lo ricorda.','Sigurd struck me here with a wooden sword. Astrid remembers.')][Math.max(0,p.focus)];},
   hints:[t('Non toccare il vetro.','Leave the glass alone.'),t('Cambia angolo.','Change your angle.'),t('Di lato osserva prima la borsa, poi la mano.','From the side watch the bag and then the hand.')]
 });

 board('c12s0',t('La nota di Petrus','Petrus’s note'),hand,{
   question:t('Quale parte posso coprire senza rendere impossibile il controllo del conto?','What can I cover and still let people check the account?'),
   sites:2,
   draw:function(p,b){
     [0,1].forEach(function(n){
       var x=80+698*n;
       box(x,265,641,267,14,'#f4dfb5','#9d6841',5);
       txt(n?l('Foglio pubblico','Public sheet'):l('Archivio privato','Private archive'),x+322,308,34,ink,'book');
       txt('Petrus',x+315,385,37,ink,'italic');
       for(var i=0;i<7;i++)icon('moneta',x+147+i*58,470,55);
       if(n&&p.seen&1)box(x+170,359,306,57,3,ink);
       if(n&&p.seen&2)box(x+89,440,462,61,3,ink);
     });
     b('name',t('Copri il nome','Cover name'),424,609,510,!!(p.seen&1));
     b('sum',t('Copri la somma','Cover amount'),1076,609,510,!!(p.seen&2));
   },
   tap:function(p,id){if(id==='name'||id==='sum')p.seen^=id==='name'?1:2;},
   ready:function(p){return !!p.seen;},
   check:function(p){if(p.seen&2)return t('Con la somma coperta non posso rifare il conto. Scoprila.','I cannot check the sum while it is covered. Uncover it.');},
   caption:function(){return t('Confronta le due colonne. Tocca di nuovo per sollevare una striscia.','Compare the sheets. Tap again to lift a strip.');},
   confirm:t('Proponi ad Astrid','Show Astrid'),
   hints:[t('Qual è il dato necessario?','What do we need to check?'),t('I segni in basso rendono verificabile la cifra.','The marks below let us verify the sum.'),t('Copri soltanto il nome.','Only cover the name.')]
 });

 var draft={
    question:t('Sulla bozza assegna a ciascuna voce il suo grado di certezza.','Mark the degree of certainty of each entry on the draft.'),
    tokens:[
      ['lettera',t('Una rete di protezioni','A protection network'),t('Nomi e passaggi coincidono, ma non per tutti.','Names and routes match, though not for everyone.'),1],
      ['moneta',t('Tributi riscossi','Tribute collected'),t('Le somme coincidono con il conto di Arne.','The sums match Arne’s account.'),0],
      ['sigillo',t('Mandante sull’isola','Who gave the order'),t('Non ho trovato un ordine firmato.','I found no signed order.'),2]],
    to:[t('Documentato','Documented'),t('Probabile','Probable'),t('Irrisolto','Unresolved')],
    caption:function(){return remember('c12s0')?t('Riprendo la proposta del cantiere. Cifra leggibile, nome coperto.','I am using my proposal from the yard. Amount visible, name covered.'):t('Aila mi porge una striscia. Posso coprire il nome lasciando leggibile la cifra.','Aila hands me a strip. I can cover the name and leave the amount visible.');},
    hints:[t('Confronta prima il conto di Arne.','Start with Arne’s account.'),t('La coincidenza non è una firma.','A match is not a signature.'),t('Rete probabile, tributi certi, mandante ignoto.','Network likely, tribute certain, sender unknown.')]
 };
 board('c15s2',t('Prima delle dodici copie','Before the twelve copies'),hand,draft);
 var objections=[
   t('La famiglia • «Il nome c’è. Ma dov’è scritto che fosse colpevole?»','The family • “His name is here. Where does it say he was guilty?”'),
   t('Il carpentiere • «Queste cifre le sapevo. Le obiezioni, no.»','The carpenter • “I knew these figures. The objections are new to me.”'),
   t('Il capovoga • «Prima del foglio avevamo solo i nomi e le somme.»','The head rower • “Before the sheet we had only names and sums.”')];
 var street=trialsByStep6.c15s4;
 street.pages.push({
   title:t('Chi ripete il testo?','Who repeats the text?'),
   question:t('Raggiungi un’altra fonte. Segui il fumo solo quando hai confrontato due voci.','Find another source. Compare two accounts before following the smoke.'),
   sites:4,focusCount:4,
   draw:function(p,b){
     var k=p.focus<0?p.choice:p.focus;
     if(k===3)plateV74(3,56,251,810,408);
     else{
       stage(['halla744','luogo6b','approdo744'][k]);
       actBody('einar',k===0?1023:511,836,455,k===0?-1:1,0,false,false,actorSeed('einar'),false);
       icon('lettera',k===0?915:621,609,114);
       draw('restore');
     }
     var names=[t('Famiglia','Family'),t('Cantiere','Shipyard'),t('Rematori','Rowers')];
     names.forEach(function(a,i){choice(b,'site'+i,a,i,k===i);});
     choice(b,'fire',t('Magazzino','Storehouse'),3,k===3);
     banner(460,298,714,k===3?l('La strada è chiusa','Road closed'):l('Prima voce','First account')+'  ·  '+caseValue(names[p.choice]));
   },
   tap:function(p,id){
     if(/^site[0-2]$/.test(id)){p.focus=Number(id.slice(-1));p.seen|=1<<p.focus;}
     if(id==='fire'){
       if(!(p.seen&7&~(1<<p.choice)))return t('Ho ancora una sola voce. Chi ha ricevuto un’altra copia?','I have just one account. Who received another copy?');
       p.focus=3;p.seen|=8;
     }
   },
   caption:function(p){return p.focus===3?t('La porta è annerita. La cenere non mi dice quale foglio abbiano letto.','The doorway is blackened. Ash cannot tell me which paper they read.'):objections[p.focus<0?p.choice:p.focus];},
   ready:function(p){return p.focus===3&&!!(p.seen&7&~(1<<p.choice));},
   hints:[t('Puoi tornare alla prima fonte.','You can return to the first source.'),t('Rileggi le obiezioni con un altro destinatario.','Read the objections with another recipient.'),t('Visita un secondo luogo, poi il magazzino.','Visit a second place, then the storehouse.')]
 });
 // The staff lies in the street eleven days later. The encounter with Ingrid
 // belongs after the walk to her door. Replay legacy dialogue at its own cursor.
 var history=caseLine,plate=currentPlate6,steps=storyData[15].steps;
 var first=steps[4].after.split('|'),beforeVisit=steps[5].after;
 steps[4].after=first.slice(0,4).join('|');
 steps[5].after='n>'+casePhrase('Ingrid trattenne Einar ancora un momento sulla soglia.',
   'Ingrid stopped Einar for one last moment at the door.')+'|'+first[5]+'|'+beforeVisit;
 plates6[3].at=['c15s5'];plates6[3].from=0;plates6[3].to=1;
 currentPlate6=function(d){
   if(d&&d.storyKey6==='c15s4'&&d.lines.length===6&&d.index>=4)return 3;
   return plate(d);
 };
 caseLine=function(s){
   if(s.flag==='c15s5')return (S.album6||[]).includes(3)?beforeVisit:s.after;
   return history(s);
 };
 board('c15s5',t('Il bastone sulla strada','The staff in the road'),t('Einar · Undici giorni dopo','Einar · Eleven days later'),{
   question:t('Prima di rispondere a Sigurd, chi devo ascoltare?','Before answering Sigurd, who do I need to hear?'),
   focusCount:4,
   draw:function(p,b){
     if(p.focus>0)draw('img','scena6_3',57,251,812,406);
     else if(p.focus===0){
       stage('ingrid744','einar');draw('restore');
     }else draw('img','scena6_2',56,251,810,408,587,295,434,217);
     choice(b,'street',t('Segui la strada','Follow the road'),0,p.focus===0);
     if(p.focus>=0)choice(b,'door',t('Bussa da Ingrid','Knock at Ingrid’s'),1,p.focus===1);
     if(p.focus>0){
       choice(b,'judge',t('Chiedi un verdetto','Ask for a verdict'),2,p.focus===2);
       choice(b,'listen',t('Ascolta Ingrid','Hear Ingrid'),3,p.focus===3);
     }
   },
   tap:function(p,id){
     if(id==='street')p.focus=0;
     if(id==='door'&&p.focus>=0)p.focus=1;
     if(id==='judge'&&p.focus>0)p.focus=2;
     if(id==='listen'&&p.focus>0)p.focus=3;
   },
   ready:function(p){return p.focus===3;},
   confirm:t('Saluta Ingrid','Say goodbye'),
   caption:function(p){return [
     t('Asmund è fuggito. Nella polvere è rimasto il bastone di Halli.','Asmund fled. Halli’s staff lies in the dust.'),
     t('La casa è in fondo alla strada. Ho con me entrambe le versioni.','The house is at the end of the road. I have both versions.'),
     t('La porta si apre. La vedova aspetta.','The door opens. The widow waits.'),
     t('Ingrid • Non farò di mio marito la prova che ti serve.','Ingrid • I will not turn my husband into the proof you need.'),
     t('Ingrid • Non so cosa avessero letto. Posso dirti solo chi non è tornato.','Ingrid • I don’t know what they read. I can only tell you who never came home.')][p.focus+1];},
   hints:[t('Osserva il bastone.','Look at the staff.'),t('Vai alla porta della vedova.','Reach the widow’s door.'),t('Bussa e ascolta Ingrid.','Knock and hear Ingrid.')]
 });
 var lines=[
   t('Einar non è più consigliere.','Einar is no longer an adviser.'),
   t('Nessun tradimento, nessun bando.','No treason, no banishment.'),
   t('È libero di lavorare.','He is free to work.'),
   t('Il legame di parentela resta immutato.','Family ties are unchanged.')];
 board('c16s3',t('La bozza di Aila','Aila’s draft'),t('Aila · Il consiglio','Aila · The council'),{
   question:t('Sigurd propone di certificare la parentela. Quale riga escludo dalla lettura?','Sigurd proposes certifying their kinship. Which line should I leave out of the reading?'),
   focusCount:4,
   draw:function(p,b){
     cameo('aila',231,400,223);cameo('sigurd',427,527,200);
     lines.forEach(function(a,i){
       b('strike'+i,(i+1)+'   '+caseValue(a),984,305+101*i,897,p.focus===i);
       if(p.focus===i)line([614,311+101*i,1353,297+101*i],'#88352c',4);
     });
   },
   tap:function(p,id){if(/^strike[0-3]$/.test(id))p.focus=Number(id.slice(-1));},
   ready:function(p){return p.focus>=0;},
   check:function(p){if(p.focus!==3)return t('Questa riga cambia ciò che Einar può fare o come verrà trattato. La proposta di Sigurd riguarda il sangue.','This line changes Einar’s work or treatment. Sigurd’s addition concerns blood.');},
   caption:function(){return t('Tocca una riga per escluderla dalla lettura in cortile.','Touch a line to leave it out of the public reading.');},
   confirm:t('Leggi le altre tre','Read the other three'),
   hints:[t('Chi può parlare a nome della Casa?','Who can speak for the House?'),t('Il legame di sangue non dipende dal consiglio.','Kinship is not a matter for the council.'),t('Escludi la quarta riga.','Leave out the fourth line.')]
 });
 trialsByStep6.c16s4.label=t('Fionn · La copia','Fionn · The copy');
 var compare=trialsByStep6.c16s4.pages[0];
 compare.question=t('Confronto la copia del Caithness con la lettura. Quale riga è andata persa?','I compare the Caithness copy to the reading. Which line was lost?');
 compare.focusCount=4;
 compare.draw=function(p,b){
   box(65,250,697,421,14,'#f0e2c2','#a87237',4);
   for(var i=0;i<4;i++){
     var y=304+101*i;
     if(i!==0)line([92,y-49,735,y-49],'#baa784',3);
     if(p.focus===i)box(80,y-42,665,86,8,i===0||i===2?'#b8c2ad':'#e2b190');
     txt(i===0||i===2?caseValue(lines[i]):i===3?l('Sigillo · Tre righe','Seal · Three lines'):'·······',414,y,30,ink,'book','center',624);
     b('line'+i,(i+1)+'   '+caseValue(lines[i]),1110,y,671,p.focus===i);
   }
 };
 compare.tap=function(p,id){if(/^line[0-3]$/.test(id))p.focus=Number(id.slice(-1));};
 compare.check=function(p){
   if(p.focus===3)return t('Il sigillo garantisce tre righe. La quarta era una proposta, mai letta in cortile.','The seal covers three lines. The fourth was a proposal, never read aloud.');
   if(p.focus!==1)return t('Questa riga si legge ancora sulla copia del Caithness.','That line survives on the Caithness copy.');
 };
 compare.caption=function(){return remember('c05s3')?t('Fionn • Come la canzone di Yrsa. Segno sul margine il vuoto tra i due versi.','Fionn • Like Yrsa’s song. I mark the gap between the lines.'):t('Fionn • Ho il foglio del cortile e quello del Caithness. Posso allinearli.','Fionn • I have the yard copy and the Caithness sheet. I can align them.');};
 var previous=fieldNotes6;
 fieldNotes6=function(){
   var rows=previous();
   if(heroId()==='yrsa'&&remember('c05s3'))rows.unshift({title:l('Sul margine','In the margin'),body:l('In cortile è caduto «del giorno dopo».','The yard left out “of the day after”.')});
   if(heroId()==='einar'&&remember('c12s0'))rows.unshift({title:l('Conto pubblico','Public account'),body:l('Ho coperto il nome, lasciando leggibile la somma. Resta il rischio di riconoscere il percorso.','I covered the name but kept the amount legible. The route may still identify its source.')});
   if(heroId()==='einar'&&remember('c15s4'))rows.unshift({title:l('Prima voce','First account'),body:caseValue(objections[S.trials6.c15s4.choice])});
   if(heroId()==='einar'&&remember('c15s5'))rows.unshift({title:'Ingrid',body:l('Non sappiamo cosa abbiano letto gli aggressori.','We do not know what the attackers read.')});
   return rows;
 };
})();
