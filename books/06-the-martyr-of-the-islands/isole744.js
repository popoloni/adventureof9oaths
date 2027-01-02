// Volume VI. Distinguish the two islands, the Caithness negotiation and
// the later building works. Numbers are on the 1500 x 1000 drawing.
;(function(){
 function view(ch,o){
   switch(ch){
    case 0:return 'poppa';
    case 1:return o.c01s3?'sagrato':'approdo';
    case 2:return 'quote';
    case 3:return o.c03s4?'quote':o.c03s3?'verbale':o.c03s2?'fonte74':o.c03s0?'ferito':'via';
    case 4:return !o.c04s0||o.c04s3?'stanza':'piolo';
    case 5:return 'imposta';
    case 6:return 'alba';
    case 7:return o.c07s3?'imbarco':'cucina';
    case 8:return o.c08s2&&!o.c08s3?'verbale':'deposizioni';
    case 9:return o.c09s3&&!o.c09s4?'fiato':'esequie';
    case 10:return o.c10s2&&!o.c10s3?'verbale':'tomba';
    case 11:return o.c11s4?'assemblea':'offerte';
    case 12:return o.c12s3?'assemblea':o.c12s1?'proposta':'pali';
    case 13:return o.c13s1&&!o.c13s3?'pagnotta':'razioni';
    case 14:return o.c14s3?'hallvard':o.c14s2?'salpare':'wick';
    case 15:return !o.c15s0||o.c15s2?'consiglio':'isole';
    case 16:return o.c16s1&&!o.c16s2?'chiodi':'rimessa';
    case 17:return o.c17s4?'trincea':o.c17s1?'cava':'progetti';
    case 18:return 'abside';
    case 19:return o.c19s0?'copie':'dispacci';
   }
 }
 function guest(j,x,y,h){
   var sx=[0,342,625,892,1200],w=h*(sx[j+1]-sx[j])/770;
   oval(x,y,w*.35,h*.028,'#160d085a');
   draw('img','ospiti744',x-w/2,y-h,w,h,sx[j],16,sx[j+1]-sx[j],770);
 }
 function paint(v,o,c){
   switch(v){
    case 'cava':
      if(o.c17s3){
        // The quarry wedges in the crack use the same painted wood as the inventory.
        for(var i=0;i<3;i++){
          draw('save');draw('move',937-i*17,403+i*72);draw('turn',-.18);
          draw('img','reperti744',-49,-46,97,96,512,768,256,256);draw('restore');
        }
      }
      break;
    case 'ferito':if(!o.c03s1)icon('itemc03s1',1380,685,113);break;
    case 'fonte74':
      draw('save');draw('move',735,887);draw('turn',.085);
      draw('img','indizi74',-336,-49,680,91,774,136,755,70);draw('restore');break;
    case 'imposta':if(o.c05s2)box(164,120,349,419,3,'#9bbee71c');break;
    case 'cucina':
      if(o.c07s2)guest(3,192,762,359);
      icon('panno',476,613,91);break;
    case 'dispacci':icon('itemc19s0',885,444,117);break;
    case 'deposizioni':if(!o.c08s0)icon('itemc08s0',777,457,91);
      if(!o.c08s1)icon('itemc08s1',957,462,94);break;
    case 'offerte':
      guest(3,405,771,355);icon('carta',1050,689,142);break;
    case 'wick':guest(0,902,779,376);break;
    case 'hallvard':guest(1,905,863,401);break;
    case 'consiglio':if(c===15&&o.c15s2&&!o.c15s4)guest(3,757,894,395);break;
    case 'stanza':if(!o.c04s1)icon('itemc04s1',1112,695,108);if(!o.c04s0)icon('itemc04s0',1337,523,134);break;
    case 'copie':if(o.c19s2)icon('carta',551,667,226);break;
   }
 }
 var plan={
  view:view,paint:paint,shared:[],
  details:['piolo','verbale','pagnotta','isole','proposta','chiodi','cava','trincea','copie','fiato','assemblea'],
  scales:{poppa:1.04,via:.87,approdo:.9,stanza:1.04,alba:1.06,ferito:.94,abside:.92,consiglio:1.06},
  approach:{c08s0:576,c08s1:613,c08x0:977,c13s0:645,c13x0:1172,c19s0:586},
  cast:{
   poppa:[610,864],approdo:[662,335,876,136],sagrato:[583,154,762,1324],
   quote:[427,1241,857,638],via:[551,316,850,1327],ferito:[501,159,717,0],
   fonte74:[591,137,410,1206],stanza:[703,375,933],imposta:[773,532,994],
   alba:[794,561,1010],cucina:[737,980],imbarco:[518,212],dispacci:[604,318],deposizioni:[490,237,1221],
   esequie:[501,1003,1284],tomba:[441],offerte:[731,175,935],
   pali:[524,241],razioni:[561,255],wick:[649],salpare:[580],hallvard:[672],
   consiglio:[650,1020,1316,188],rimessa:[935,683],progetti:[927,1268,677],abside:[823,142,1010,627]
  },
  inspectable:function(k){return k==='c04s3';},
  detailPoint:function(k,v){
    if(k==='c17s4'&&v==='cava'&&S.routes8&&S.routes8.extra.bucket)return [895,477,220,330];
    if(v!=='stanza')return;
    if(k==='c04s1')return [1112,694,152,132];
    if(k==='c04s3')return [1107,806,204,120];
  },
  points:{
   c00s0:[1267,627,315,148],c00s1:[811,370,777,220],c00s2:[1250,169,338,215],c00s4:[239,404,438,340],
   c01s1:[1102,469,165,326],c01s2:[1265,382,202,165],c01s4:[1034,409,491,550],
   c02s1:[1032,620,358,201],c02s2:[233,644,299,148],c02x0:[1394,563,199,314],
   c03s0:[1217,552,437,399],c03s1:[1375,693,231,165],c03s3:[737,889,668,126],c03s4:[745,530,1131,580],c03x0:[238,375,422,238],
   c04s0:[1337,523,255,140],c04s1:[305,713,246,139],c04s3:[847,419,482,477],
   c05s2:[609,335,240,462],c05s4:[1294,625,235,142],c05x0:[329,451,295,231],
   c06s1:[779,611,212,345],c06s2:[334,426,385,642],c06s4:[413,326,222,326],c06x0:[1273,823,189,190],
   c07s0:[1259,560,334,136],c07s1:[1298,329,353,300],c07s3:[194,463,274,521],c07s4:[1195,502,509,429],c07x0:[474,609,178,164],
   c08s0:[774,453,161,146],c08s1:[956,456,171,144],c08s3:[390,517,607,572],c08x0:[1383,582,167,441],
   c09s1:[188,613,214,357],c09s2:[710,670,484,130],c09s4:[713,501,532,782],c09s5:[187,613,208,358],c09x0:[695,525,417,123],
   c10s0:[831,532,237,253],c10s1:[831,532,237,253],c10s2:[831,532,237,253],c10s3:[466,502,692,588],c10s4:[149,732,264,403],c10x0:[1002,794,380,183],
   c11s0:[1309,705,167,113],c11s1:[406,575,176,372],c11s2:[1317,510,308,296],c11s5:[978,452,682,451],c11x0:[1050,690,144,131],
   c12s0:[1104,620,147,214],c12s2:[374,612,333,537],c12s3:[813,521,678,472],c12s4:[350,643,531,229],c12x0:[1362,732,257,236],
   c13s0:[952,566,360,232],c13s2:[287,680,442,412],c13s3:[1367,375,246,274],c13s5:[946,561,410,197],c13x0:[1365,529,187,154],
   c14s0:[258,624,351,168],c14s1:[632,429,278,476],c14s2:[908,588,186,394],c14s3:[1206,502,520,384],c14s4:[1297,546,363,192],c14x0:[1330,227,264,218],
   c15s0:[440,515,147,198],c15s1:[727,488,822,709],c15s2:[1329,457,319,748],c15s4:[757,667,182,412],c15s5:[1128,621,225,171],
   c16s0:[415,428,769,384],c16s2:[1121,649,635,475],c16s5:[1010,282,296,386],c16x0:[1070,590,179,128],
   c17s2:[733,744,362,157],c17s3:[895,477,210,321],c17s4:[1185,725,211,278],c17s5:[662,670,918,361],c17x0:[1233,291,426,439],
   c18s2:[441,707,315,315],c18s3:[1158,589,145,173],c18s4:[431,704,291,303],c18x0:[1363,523,195,166],
   c19s0:[885,444,271,151],c19s1:[778,590,466,212],c19s3:[521,670,609,330],c19s4:[1214,555,511,319]
  },
  visible:function(k,v){
   return ({c03x0:'via',c07x0:'cucina',c08x0:'deposizioni',c09x0:'esequie',c10x0:'tomba',c11x0:'offerte',c12x0:'pali',c13x0:'razioni',c14x0:'salpare',c16x0:'rimessa',c17x0:'trincea'})[k]===v||['c02x0','c05x0','c06x0','c18x0'].includes(k);
  },
  hints:{
   c00s0:['Tocca il foglio piegato sul tavolino di poppa.','Touch the folded sheet on the stern table.'],
   c00s1:['Guarda le vele piccole al largo, fra il promontorio e i segnali.','Look at the small sails between the headland and the signals.'],
   c00s2:['Leggi i due segnali in alto a destra. Chi li ha mandati?','Read the two signals high on the right. Who sent them?'],
   c00s4:['Prendi come riferimento la prua ricurva a sinistra.','Use the curved prow on the left as your bearing.'],
   c01s1:['Prendi la cima che pende sotto il primo vessillo.','Take the loose line under the first banner.'],
   c01s2:['Usa la cima sull’anello del palo di mezzo.','Use the line on the middle pole’s ring.'],
   c01s4:['Lascia le armi ai ganci a destra della porta della chiesa.','Leave the weapons on the hooks to the right of the church door.'],
   c02s1:['Cerca le razioni nel registro accanto alla cesta.','Look for the rations in the ledger beside the basket.'],
   c02s2:['La protesta delle famiglie è sul primo tavolo a sinistra.','The families’ protest is on the left table.'],
   c03s0:['Sali per il sentiero sulla destra.','Take the uphill path on the right.'],
   c03s1:['Prendi il telo nella cesta accanto a Hrafn, sulla destra.','Take the cloth from the basket beside Hrafn, on the right.'],
   c03s3:['L’asta è a terra, davanti a te. Confronta le tre visuali.','The spear lies at your feet. Compare the three views.'],
   c04s0:['Prendi il coltello dal banco sulla destra.','Take the knife from the bench on the right.'],
   c04s1:['Cerca il piolo nella gamba dello sgabello o, da vicino, sotto la lama.','Look for the peg in the stool leg or, in close-up, below the blade.'],
   c04s3:['Usa il piolo rifatto nel punto in cui la gamba entra nel sedile.','Fit the new peg where the leg joins the seat.'],
   c05s2:['Muovi l’imposta di legno a destra della finestra.','Move the wooden shutter on the right of the window.'],
   c06s1:['Tocca lo spazio fra Harek e Lifolf.','Touch the space between Harek and Lifolf.'],
   c06s4:['Tomas guarda dalla porta socchiusa.','Tomas is looking in through the half-open door.'],
   c07s0:['Il coltello è sul bordo del tavolo a destra.','The knife is on the edge of the table on the right.'],
   c07s1:['Scegli il coltello e riponilo fra le ciotole in alto.','Select the knife and put it by the bowls on the shelf.'],
   c07s4:['Prima di salpare, tocca la barca ormeggiata a destra.','Touch the boat moored on the right before setting sail.'],
   c08s0:['Cerca il foglio col sigillo rosso sullo scrittoio.','Find the red seal on the writing desk.'],
   c08s1:['La deposizione di Páll ha il sigillo blu.','Páll’s testimony has a blue seal.'],
   c09s4:['Lifolf ha ascoltato da fuori. Avvicinati a lui.','Lifolf listened from outside. Approach him.'],
   c10s4:['Le assi a sinistra portano alla porta della chiesa.','The planks on the left lead to the church door.'],
   c11s0:['La fibbia è sul drappo a destra delle monete.','The buckle lies on the cloth to the right of the coins.'],
   c11s2:['Riponi la fibbia nella scatola aperta.','Put the buckle into the open box.'],
   c12s0:['Contali dalla nave. Soppesa il sacco vicino alle casse.','Count from the ship. Weigh the sack nearest the crates.'],
   c13s2:['Incidi la cera nella tavoletta accanto al registro.','Write on the wax tablet next to the ledger.'],
   c14s0:['Sul banco di sinistra c’è la lettera sigillata.','The sealed letter is on the left bench.'],
   c14s1:['Porta la lettera alla luce della porta aperta fra le balle di lana.','Hold the letter in the light between the wool bales.'],
   c14s3:['Hallvard è a Kirkwall. Imbarcati sulla nave con la vela rattoppata.','Hallvard is in Kirkwall. Board the ship with the patched sail.'],
   c15s4:['Vestar è al centro, con la spada ancora nel fodero.','Vestar is in the middle, his sword still sheathed.'],
   c16s0:['Controlla le tavole mancanti sullo scafo a sinistra.','Check the missing planks on the hull to the left.'],
   c16s5:['Passa dalla porta della rimessa, in fondo.','Go out through the boathouse door at the back.'],
   c17s2:['Raccogli i cunei davanti al grande blocco.','Pick up the wedges in front of the large block.'],
   c17s3:['Seleziona i cunei, poi tocca la crepa verticale.','Select the wedges and touch the vertical crack.'],
   c17s4:['Tocca il secchio del ragazzo e poi i cunei nella fenditura.','Touch the boy’s bucket and then the wedges in the crack.'],
   c17s5:['Scendi nel fango dove lavorano gli uomini.','Go down into the mud where the men are working.'],
   c18s3:['Prendi il discorso dal leggio a sinistra del libro.','Take the speech from the stand to the left of the book.'],
   c18s4:['Parla dalla pietra davanti ai pellegrini.','Speak from the stone before the pilgrims.'],
   c19s4:['Chiudi la cassa delle copie a destra.','Close the chest on the right.']
  },
  bridges:{
   c01s3:['Dall’approdo il sentiero saliva alla chiesa. Accanto alla porta c’erano già i ganci per le cinture.','The path from the landing climbed to the church. Hooks for the belts were already in place beside the door.','sagrato'],
   c03s3:['Tomas aprì il registro. Sulla carta la distanza fra i tre testimoni era appena un dito.','Tomas opened the record. On the map the three witnesses were barely a finger’s width apart.','tomas'],
   c07s3:['Al primo chiarore Svan indicò a Lifolf il sentiero per la barca. Prima di salpare per Birsay restava il carico da controllare.','At first light Svan showed Lifolf the path to the boat. They still had to check the cargo before sailing for Birsay.','imbarco'],
   c09s3:['Un respiro al davanzale. Dal recinto Yrsa poteva raggiungere la finestra.','A breath by the sill. Yrsa could reach the window through the churchyard.','chiesab'],
   c11s4:['Arnald portò al Thing le deposizioni. Quel giorno si giudicavano le azioni di Harek.','Arnald took the statements to the Thing. That day Harek’s actions would be judged.','assemblea'],
   c12s1:['Runa lasciò i sacchi sul molo. Prima di presentarsi al Thing voleva mettere per iscritto un limite al comando.','Runa left the sacks on the quay. Before going to the Thing she wanted to put a limit on command in writing.','proposta'],
   c14s2:['A Wick avevo ottenuto la parola di Domnall. Per avere quella di Hallvard dovevo tornare a Kirkwall.','In Wick I had Domnall’s word. To get Hallvard’s I had to sail back to Kirkwall.','salpare'],
   c17s1:['Accordato il pascolo, Sigurd raggiunse la cava. Il primo blocco di arenaria era ancora nella parete.','With the pasture settled, Sigurd went to the quarry. The first sandstone block was still in the rock face.','cava'],
   c17s4:['Al disgelo la pietra era a Kirkwall. Nella trincea, invece, la terra cominciava a muoversi.','By the thaw the stone was in Kirkwall. Down in the trench the ground was beginning to shift.','trincea']
  },
  still:function(k,i,d){
   if(k==='c15s4'&&i>=2)return 'wyre';
   if(k==='c15s0')return 'isole';
   if(!d.step74&&d.lines[0].join('>')===episode().intro.split('|')[0])
     return ({c04:'custodia',c10:'spoglio',c19:'bergen'})[S.id];
  },
  items:['c01s1','c02s2','c03s1','c04s0','c04s1','c04s2','c05s4','c07s0','c08s0','c08s1','c08s2','c11s0','c12s2','c15s0','c17s2','arpa'],
  regions:Array.from({length:16},function(_,i){return [256*(i%4),256*Math.floor(i/4),256,256];}),
  walk:{
   egilsay:[['approdo',176,426],['fonte74',313,617],['siepe',563,276],['piazza',998,510],['quote',1049,637],['custodia',297,410],['sagrato',299,501],['cucina',780,548],['retro',699,605]],
   custodia:[['spioncino',713,336],['stanza',298,450],['alba',352,544],['stanza',1285,490],['stanza',1127,696],['alba',624,468]],
   birsay:[['chiesab',572,475],['esequie',681,556],['esequie',1351,362],['finestra74',595,468],['tomba',828,515],['sentiero',1158,689]],
   cantiere:[['consiglio',828,580],['deposito',603,651],['rimessa',434,500],['argano',1055,597],['argano',497,404],['carretto',472,554]]
  },
  walkPaint:function(a,i,c){
   if(a==='egilsay'&&i===1&&!f('c03s1')&&c<4)icon('itemc03s1',311,612,103);
   if(a==='egilsay'&&c===5&&[0,1,2,3,8].includes(i))rain(72,.64);
   if(a==='birsay'&&i===4&&c===11){icon('sacca',691,676,95);icon('panno',939,746,90);}
  }
 };
 staging744(plan);
})();
