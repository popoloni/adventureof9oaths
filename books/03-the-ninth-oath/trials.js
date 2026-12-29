(function(){
 var t=function(it,en){return [it,en];};
 var siege=t('La Casa in fiamme','The burning House');
 trialDefine6('c02s2',{title:t('Il ritmo della pietra','The rhythm of stone'),pages:[{
  echo:true,question:t('Segui i colpi sul nono segno. Che cosa cambia dopo la pausa?','Follow the blows on the ninth mark. What changes after the pause?'),
  art:function(){for(var i=0;i<9;i++)line([165+i*144,288,176+i*144,i<4?369:320],i<4?gold:cream,i<4?11:5);},
  points:[
   [349,457,'marks',t('Incavo','Deep groove'),t('Colpi lenti e profondi. Il polso fa male a ogni colpo.','Slow, deep blows. Each one hurts my wrist.')],
   [750,492,'hand',t('Pausa','Pause'),t('Un respiro. Per quanto tempo è rimasta ferma quella mano?','A breath. How long was the hand still?')],
   [1160,455,'ago',t('Punta fine','Fine point'),t('Un ferro più sottile. Colpi rapidi, una parola che non capisco.','A thinner tool. Quick blows and a word I do not understand.')]],
  hints:[t('Guarda sia il solco che la pressione.','Look at depth as well as pressure.'),t('Il ritmo si spezza dove la mano si ferma.','The rhythm breaks where the hand stops.'),t('L’acqua può rivelare una diversa profondità. La data resta aperta.','Water can reveal a different depth. The date remains open.')],
  confirm:t('Torna da Otryg','Return to Otryg')
 }]});
 trialDefine6('c10s3',{title:t('Quello che resta nella cenere','What the ash holds'),
  record:{title:t('La nicchia','The recess'),source:t('Einar · Cenere','Einar · Ash'),columns:[
   t('Luce rossa e un suono indistinto.','Red light and an indistinct sound.'),t('Yrsa ha contato quarantacinque respiri.','Yrsa counted forty-five breaths.'),t('«Novem» resta una lettura possibile.','“Novem” is one possible reading.')]},
  pages:[{
   echo:true,question:t('La linea si interrompe. Dove riprende la luce?','The line breaks off. Where does the light return?'),
   art:function(p){
    box(0,245,1500,440,0,'#2c121c5e');
    line([125,527,465,473,648,530,958,423,1193,428,1396,379],'#da6746',8);
    if(p.focus===1)oval(788,365,217,144,'#ff934043');
   },
   points:[
    [254,434,'fuoco',t('Cenere','Ash'),t('Un punto rosso corre lungo la fessura. La polvere copre il bordo.','A red spot travels along a crack. Dust covers the edge.')],
    [768,361,'niche',t('Il vuoto','The hollow'),t('Qualcosa nella nicchia. La voce potrebbe dire «novem». O sono io che cerco nove?','Something in the recess. The voice may say “novem”. Am I listening for nine?')],
    [1211,474,'panno',t('La piega','The fold'),t('Il tessuto è asciutto. Qualcuno mi stringe le dita. Quanto tempo è passato?','The cloth is dry. Someone holds my fingers. How long has it been?')]],
   hints:[t('Segui la linea rossastra.','Follow the red line.'),t('Il suono è troppo breve per capire la lingua.','The sound is too short to identify a language.'),t('Cerca il panno di Aila per tornare.','Find Aila’s cloth to come back.')],
   confirm:t('Ascolta Yrsa','Listen to Yrsa')
  }]});
 trialDefine6('c15s1',{title:t('Due luci alte e una bassa','Two high lights, one low'),label:siege,pages:[{
  question:t('Ventuno persone mobili. Solo tre sanno lavorare sulle barche. Chi mandi al porto?','Twenty-one people can move. Only three know the boats. Who goes to the harbour?'),
  sites:3,draw:function(p,button){
    var a=p.seen&1,b=p.seen&2,d=p.seen&4;
    var total=(a?3:0)+(b?9:0)+(d?9:0);
    box(80,255,622,385,20,'#092436dc','#70b8b2',3);
    [[227,335],[540,335],[385,433]].forEach(function(q){trialGlyph6('light',q[0],q[1],58);});
    txt(caseL('Al porto','At the harbour')+'   '+total,390,528,40,gold,'book');
    txt(caseL('Alla Casa','At the House')+'   '+(21-total),390,588,34,cream,'book');
    [caseL('Esperti di barche','Boat crews'),caseL('Uomini del cancello','Gate detail'),caseL('Uomini dei dormitori','Dormitory detail')].forEach(function(name,i){
     var y=301+145*i,active=!!(p.seen&(1<<i));
     button('crew'+i,name+'  ·  '+(i===0?3:9),1088,y,610,active);
     for(var j=0;j<(i===0?3:9);j++)oval(964+j*31,y+60,10,10,active?gold:cream,'#152936',2);
    });
  },
  tap:function(p,id){if(/^crew[0-2]$/.test(id))p.seen^=1<<Number(id.slice(-1));},
  prompt:t('Mancano undici bambini e quattro adulti. Seleziona le squadre da mandare. Puoi richiamarle prima di dare l’ordine.','Eleven children and four adults are missing. Select teams for the harbour. You can recall them before giving the order.'),
  ready:function(p){return !!p.seen;},
  check:function(p){
   if(!(p.seen&1))return t('La terza luce chiede aiuto con le barche. Chi saprebbe tenerle in acqua?','The third light calls for help with the boats. Who could keep them afloat?');
   if(p.seen!==1)return t('Se svuoto un intero reparto, chi mi rimane per le due uscite della Casa?','If I empty a whole station, who stays to cover both ways out of the House?');
  },
  confirm:t('Dai l’ordine','Give the order'),
  hints:[t('A che cosa servono quelle braccia al porto?','What are people needed for at the harbour?'),t('Prova a inviarne dodici. Guarda quanti ne restano.','Try sending twelve. See how many are left.'),t('Invia solo i tre che conoscono le barche.','Send only the three who know the boats.')]
 }]});
 var rooms=[t('Cortile','Yard'),t('Porta bassa','Low door'),t('Dispensa','Pantry'),t('Scala','Stairs'),t('Cucine','Kitchens')];
 var pt=[[195,474],[678,344],[532,596],[948,596],[1268,430]];
 trialDefine6('c15s3',{title:t('Raggiungi i sei bambini','Reach the six children'),label:siege,pages:[{
  question:t('Traccia il percorso delle due guardie dal cortile alle cucine.','Trace the two guards’ route from the yard to the kitchens.'),
  sites:5,order:[0,2,3,4],draw:function(p){
    [[0,1],[1,4],[0,2],[2,3],[3,4]].forEach(function(e){
     var a=pt[e[0]],b=pt[e[1]];
     line([a[0],a[1],b[0],b[1]],(p.seen&(1<<e[0]))&&(p.seen&(1<<e[1]))?gold:'#cabcaa',10);
    });
    for(var i=0;i<7;i++)oval(706+i*34,299+16*(i%3),79-6*i,37,'#a4aeb9a3');
    pt.forEach(function(a,i){
      ribbon('t6:room'+i,caseValue(rooms[i]),a[0],a[1],272,85,!!(p.seen&(1<<i)));
    });
  },
  tap:function(p,id){
    if(!/^room[0-4]$/.test(id))return;
    var n=Number(id.slice(-1)),route=[0,2,3,4];
    if(n===0){p.focus=0;p.seen=1;return;}
    if(n===1){p.focus=0;p.seen=1;return t('Le guardie tornano tossendo. Il fumo ha invaso la porta che Einar aveva liberato.','The guards return coughing. Smoke has reached the door Einar opened.');}
    if(n!==route[p.focus+1])return t('Non posso attraversare il muro. Riparto dal cortile o seguo il prossimo tratto.','I cannot cross a wall. Start again in the yard or follow the next stretch.');
    p.focus++;p.seen|=1<<n;
  },
  ready:function(p){return p.seen===29;},
  prompt:t('Aila ha visto il fumo in basso. Una seconda scala è dietro la dispensa. Tocca i luoghi in ordine.','Aila saw smoke down low. A second staircase lies behind the pantry. Tap places in order.'),
  hints:[t('Quale rapporto è arrivato per ultimo?','Which report came last?'),t('Il fumo ora blocca la via bassa.','Smoke now blocks the lower route.'),t('Cortile, dispensa, scala, cucine.','Yard, pantry, stairs, kitchens.')],
  confirm:t('Raggiungi Einar','Reach Einar')
 }]});
})();
