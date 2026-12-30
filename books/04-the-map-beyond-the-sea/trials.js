(function(){
 var t=function(it,en){return [it,en];};
 var shelf=storyData[7].steps.find(function(a){return a.flag==='c07s1';});
 shelf.goal=shelf.label=casePhrase('Esamina la mensola','Inspect the shelf');
 shelf.hint=casePhrase('Puoi misurare la parete con Yue anche senza cercare un Eco.','You can measure the wall with Yue even if you decline the Echo.');
 trialDefine6('c07s1',{title:t('Il muro di Astrid','Astrid’s wall'),label:t('Prima del contatto','Before contact'),
  alternative:'einar>'+casePhrase('Voglio ritrovare mia madre. Rischio di sentirla anche se non c’è. Yue, mi presti la corda?','I want to find my mother. I might hear her even if she was never here. Yue, may I borrow your measuring cord?'),
  pages:[
   {question:t('Vorrei riconoscere mia madre. Che cosa posso verificare già con gli occhi?','I hope to recognise my mother. What can I already verify by sight?'),
    sites:3,draw:function(p,button){
     box(184,299,1132,274,10,'#c7af86','#765938',4);
     for(var j=0;j<12;j++)line([193+j*41,305,220+j*41,566],'#a7885c55',4);
     line([775,557,908,426,1100,484,1266,325],'#856143',3);
     box(134,533,1232,60,8,'#87512b','#372316',4);
     [324,739,1155].forEach(function(x,i){
       var y=i===2?368:431;
       line([x,y,x+8,y+28],'#2d271f',17);
       oval(x,y,25,15,i===2?'#4a5555':'#764329',ink,3);
       if(p.seen&(1<<i))oval(x,y,54,54,null,cream,4);
       zone('t6:nail'+i,x-81,y-67,162,134);
     });
     if(p.seen===7)line([207,431,1274,431],ink,3);
     else txt(caseL('Tocca le tre teste di ferro.','Touch all three iron heads.'),750,628,31,cream,'book');
    },
    tap:function(p,id){if(/^nail[012]$/.test(id))p.seen|=1<<Number(id.slice(-1));},
    ready:function(p){return p.seen===7;},
    caption:function(p){return p.seen===7?t('Il terzo è più alto e ha un colore diverso. Posso fermarmi qui.','The third is higher and a different colour. I can stop here.'):t('La calce è più chiara a destra. Posso scegliere la misura al posto del contatto.','The lime is lighter on the right. I can choose to measure instead of touching.');},
    hints:[t('Osserva l’intonaco.','Look at the plaster.'),t('Il legno suggerisce la linea di riferimento.','The wood provides a baseline.'),t('Puoi scegliere «Misura con Yue» oppure toccare tutti i chiodi e cercare l’Eco.','Choose “Measure with Yue” or touch every nail and seek the Echo.')],
    offer:t('Misura con Yue','Measure with Yue'),confirm:t('Sfiora la mensola','Touch shelf')},
   {echo:true,question:t('La stanza si inclina. Di chi è la voce?','The room tilts. Whose voice is that?'),
    points:[
     [299,433,'sasso',t('La calce','Lime'),t('Bianco sotto l’unghia, come polvere di conchiglia.','White beneath my nail, like shell dust.')],
     [738,362,'hand',t('Il pollice','Thumb'),t('Brucia. Il dito preme nella fessura.','It burns. A finger presses into the crack.')],
     [1191,439,'niche',t('Una voce','A voice'),t('«Prima». Una parola sola. Non riesco a riconoscerla.','“First.” A single word. I cannot place the voice.')]],
    hints:[t('Cerca la polvere chiara.','Find the pale dust.'),t('Il pollice preme nella fessura.','The thumb presses into the crack.'),t('Osserva anche la nicchia. Poi richiama Yue.','Check the recess too. Then call Yue.')],
    confirm:t('Cerca Yue','Find Yue')}
  ]});
 trialDefine6('c09s0',{title:t('Le nove percosse','Nine blows'),pages:[{
  echo:true,question:t('Tieni separati il luogo e i due suoni. Quale traccia dura più a lungo?','Separate the place from the two sounds. Which trace lasts longer?'),
  points:[
   [279,447,'water',t('Sulla pelle','On my skin'),t('Pietra bagnata, sale. Le spalle sfiorano entrambe le pareti.','Wet stone, salt. My shoulders brush both walls.')],
   [739,356,'pulse',t('Il passaggio','The crossing'),t('Nove impulsi asciutti. Cadono uno dopo l’altro.','Nine sharp beats. They fall one after another.')],
   [1203,450,'buckle',t('Nel metallo','In the metal'),t('Resta un fischio lungo. Le dita tremano.','One long whistle lingers. My fingers shake.')]],
  art:function(p){
   if(p.seen&2)for(var j=0;j<9;j++)line([496+54*j,521,496+54*j,565],gold,8);
   if(p.seen&4)line([484,590,944,590],cream,4);
  },
  hints:[t('Il luogo è tanto stretto che sfioro le pareti.','The place is so narrow I brush the walls.'),t('Conta i tratti brevi.','Count the short strokes.'),t('Nove colpi. La linea lunga è un fischio.','Nine blows. The long line is a whistle.')],confirm:t('Ritrova il foglio','Find the sheet')
 }]});
 trialDefine6('c09s2',{title:t('Due storie da verificare','Two stories to check'),label:t('La tavola di Yue','Yue’s table'),
  pages:[
   {question:t('Scegli dove è attestato ogni dettaglio. Apri le schede in qualsiasi ordine.','Find where each detail is attested. Open the cards in either order.'),
    tokens:[
     ['anello',t('Fischio prolungato','Long whistle'),t('Rivedo la traccia lunga accanto ai colpi. Sul foglio di Orm la riga finisce prima.','I see the long mark beside the blows. On Orm’s sheet the line ends earlier.'),0],
     ['carta',t('Nove colpi alla strettoia','Nine blows at the crossing'),t('Orm traduce «nove colpi». Rivedo nove tracce brevi nel metallo.','Orm translates “nine blows”. I see nine short marks in the metal.'),1]],
    to:[t('Solo nel contatto','In the Echo alone'),t('In entrambi','In both'),t('Solo nel racconto','In the account alone')],
    hints:[t('Quale suono non figura nel foglio?','Which sound is missing on the page?'),t('Orm traduce il numero di colpi.','Orm translates the number of blows.'),t('Il fischio è soltanto nell’Eco. I colpi sono in entrambi.','Only the Echo has a whistle. The blows appear in both.')]},
   {question:t('Dove cerchi il nome di chi ha consegnato la fibbia? E quello di chi ha portato il foglio?','Where would you look for the name of the person who delivered the buckle? And the sheet?'),
    tokens:[
     ['moneta',t('Il seme di Yue · Metallo','Yue’s seed · Metal'),t('Yue ricevette il bronzo. Conservò la striscia di carta che lo accompagnava.','Yue received the bronze. She kept the strip of paper that came with it.'),1],
     ['cera',t('La cera di Orm · Racconto','Orm’s wax · Account'),t('Orm ha scritto la traduzione. Resta il sigillo sul documento di consegna.','Orm wrote the translation. A seal remains on the delivery slip.'),1]],
    to:caseFiles.c09s1.board.targets,
    hints:[t('Chi riceve e chi consegna fanno cose diverse.','Receiving and delivering are different acts.'),t('Cerco un documento firmato.','I need a signed record.'),t('Collega ciascun oggetto alla sua ricevuta.','Link each item to its receipt.')]}
  ],finish:function(p){
    var r=caseEntry('c09s1');
    if(r)caseData().boards[r.key]={links:p.links.slice(),checked:true};
  }});
 // Orm's account can be handed in before the buckle has been touched. In
 // that order Yue hosts the same comparison once both accounts exist.
 // Keep c09s2 as a valid save key, including for a board already in progress.
 var compare=trialsByStep6.c09s2,begin=trialStart6;
 trialDefine6('c09s3',compare);
 trialStart6=function(step,item){
   if(step.flag==='c09s2'&&!f('c09s0'))return false;
   if(step.flag==='c09s3'&&!restoringChoice){
     var boards=S.trials6,prior=boards&&boards.c09s2;
     if(prior&&prior.done&&caseFiles.c09s1.board.solution.every(function(v,i){return prior.links[i]===v;})){
       // Older saves could finish the board before its journal entry existed.
       // Respect any changes the reader subsequently made in the journal.
       if(!caseData().boards.c09s1)compare.finish(prior);
       return false;
     }
     if(prior&&!prior.done&&!boards.c09s3){
       boards.c09s3=prior;
       delete boards.c09s2;
     }
   }
   return begin(step,item);
 };
})();
