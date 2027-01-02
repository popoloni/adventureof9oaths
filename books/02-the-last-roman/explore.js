var expeditions6={
  // Walkable floor interval, depth, then the feature to inspect.
  views:{
    luogo6a:[372,1149,825,748,399],
    luogo6b:[371,1051,839,1028,575],
    luogo6c:[398,997,836,664,518],
    luogo6d:[203,1300,825,1192,338]
  },
  people:{
    einar:'Voglio ritrovare mia madre e tornare con tutti gli altri.~I want to find my mother and bring everyone home.',
    sigurd:'Voglio decidere io chi servire.~I want to decide whom I serve.',
    aila:'Einar deve poter scegliere sapendo quello che so io.~Einar deserves to make his choice knowing what I know.',
    fionn:'Non venderò a mio padre la strada dei miei amici.~I will not sell my friends’ route to my father.',
    yrsa:'Voglio ricordare mio padre senza offrirlo a una sala.~I want to remember my father without offering him to a hall.',
    lucio:'Voglio tenere qui gli uomini fino alla paga.~I want to keep the men here until payday.',
    anna:'Devo cambiare nave senza lasciare una pista.~I need to change ships without leaving a trail.'
  },
  areas:[{
    id:'casa',name:'Le vie della Casa~Paths through the House',on:function(c){return c>=2&&c<=4||c===1&&f('c01s3');},
    start:function(c){return [0,0,4,1,3][c];},edges:'01 03 12 14 25 34 45',
    lock:function(e,c,d){
      if(c===1&&['14','34','45'].includes(e))return 'Runa tiene chiusa la stanza.~Runa has the room locked.';
      if(e==='45'&&!d.solved)return 'La porta è stretta. Devo capire come accostarmi al cavallo.~A narrow door. How do I approach the horse?';
    },
    sites:[
      ['Molo~Quay','porto','corda','Le reti occupano un lato della discesa. I cavalieri usano la rampa opposta.~Nets cover one slope. Riders take the opposite ramp.',501,590],
      ['Cortile~Yard','cortile','panno','Un guanto col palmo liscio. Sigurd aspetta che sia il cavallo ad avvicinarsi.~A glove with a smooth palm. Sigurd lets the horse come close first.',853,666],
      ['Stalle~Stables','stalle','corda','Tutte le redini mordicchiate a destra, nemmeno un segno a sinistra.~All the reins are chewed on the right, clean on the left.',1205,503],
      ['Rimessa~Shed','stanza','legno','Il bordo del tavolo segue la costa, ma le baie ne rientrano ben dentro.~The table edge follows the coast. The bays cut deep into it.'],
      ['Stanza del messo~Messenger’s room','focolare','ago','La luce obliqua rivela i punti più recenti di un orlo.~Slanting light reveals the newer stitches on a hem.',1180,484],
      ['Porta di servizio~Side door','passerella','chiave','Un graffio sul chiavistello. Qui passa anche il garzone con le bestie.~A scratch on the latch. This is where the stable boy brings the horses through.',1196,384]
    ],
    proof:[1,2],here:5,quest:'Come posso passare senza spaventare il cavallo?~Can I pass without startling the horse?',
    ask:'Da che lato mi avvicino?~Which way should I approach?',
    answers:['Da destra, tirando le redini.~From the right, pulling the reins.','Da sinistra. Gli lascio fiutare il guanto.~From the left. Let it smell the glove.'],right:false,
    retry:'A destra trovo il segno dei denti. Meglio l’altro lato.~The teeth marks are on the right. Better try the other side.',
    result:'Il cavallo si scosta. La porta conduce alla stanza. Da lì il mantello si vede in controluce.~The horse steps aside. The door leads into the room where the cloak is backlit.',
    returned:function(i){if(i===2)return 'I denti hanno lasciato il segno sempre dallo stesso lato.~The bite marks are always on the same side.';},
    actions:['c02s0','c02s1','c02s2','c03s0','c03s3','c04s1']
  },{
    id:'caithness',name:'Il carro di Caithness~The Caithness cart',on:function(c){return c===6;},
    edges:'01 12 03 14 25 34 45',start:1,
    sites:[
      ['Fattoria~Farm','stalle','legno','Due tacche sul battente. Due giorni senza carro.~Two notches on the door. Two days without a cart.'],
      ['Strada~Road','strada','sasso','La carreggiata scende a sinistra. Una ruota storta tirerebbe verso il fosso.~The road falls away to the left. A bent wheel would pull towards the ditch.'],
      ['Amministratore~Steward','archivio','moneta','Sul conto sono scritte giornate di lavoro. Nessuna clausola trattiene il bambino.~The ledger lists days of labour. No clause binds the boy.'],
      ['Muro caduto~Fallen wall','stalle','sasso','Il campo è coltivato. Non è rimasto nessuno a riparare il muro.~The field is tended. Nobody is left to mend the wall.'],
      ['Il carro~Cart','cortile','legno','Qualcuno ha rinforzato il mozzo con una striscia di cuoio.~Someone has bound the hub with leather.'],
      ['Casa di Muirenn~Muirenn’s house','focolare','panno','La stecca è pronta sul tavolo, a portata della mano buona.~The splint is ready on the table, within reach of the good hand.']
    ],
    proof:[0,2],here:4,quest:'Che cosa tiene fermo il carro?~What is holding the cart here?',
    ask:'A quali condizioni posso portarlo da Muirenn?~How can I get him to Muirenn?',
    answers:['Pago le due giornate arretrate.~Pay for two days of labour.','Impegno un altro figlio della famiglia.~Pledge another child of the family.'],right:true,
    retry:'Sul conto non figura nessun nome. Si può pagare in argento.~There are no names on that account. Silver will do.',
    result:'Due giornate valgono una mano? Devo offrire l’argento e sorreggere la stecca.~Two days for a hand? Offer the silver and hold the splint steady.',
    lock:function(e,c,d){if(e==='45'&&!d.solved&&!f('c06s2'))return 'C’è un debito da chiarire. Posso passare dall’amministratore.~A debt is in the way. Try the steward.';},
    actions:['c06s0','c06s1','c06s3']
  },{
    id:'gola',name:'Il sentiero della croce~The path of the cross',on:function(c){return c===7||c===8&&!f('c08s3');},
    start:function(c){return c===7?0:1;},edges:'01 12 03 13 14 25 34 45',
    sites:[
      ['Stalla~Stable','stalle','fuoco','Le braci sul retro non si vedono dalla strada.~You cannot see the embers behind the stable from the road.'],
      ['Bivio~Fork','strada','mappa','L’acqua corre a sinistra. Dalla strada non vedo oltre l’ansa.~The water runs to the left. From the road I can’t see beyond the bend.'],
      ['Ponte alto~High bridge','passerella','corda','Da sotto si distinguono persino i nodi delle corde. È troppo scoperto.~Even the knots show from below. There is too little cover.'],
      ['Pietra incisa~Carved stone','bosco','croce','Dal sentiero laterale la croce sembra capovolta. E se arrivassi dalla parte opposta?~The cross looks upside down from the side path. What if I came from the other way?',397,553],
      ['Ansa~Bend','luogo6b','acqua','Nel riflesso il bosco cambia sponda. La corrente continua a valle.~In the reflection the forest changes banks. The water still flows downstream.'],
      ['Radice~Root','luogo6a','legno','Fra i massi spunta una radice. Il resto del sentiero sparisce fra gli alberi.~A root shows between the rocks. The rest of the path disappears into the trees.']
    ],
    proof:[1,3],here:4,quest:'Perché il torrente sembra cambiare lato?~Why does the stream appear to change sides?',
    ask:'Come verifico da che parte veniva il viandante?~How do I check which way the traveller came?' ,
    answers:['Mi fido del riflesso nel torrente.~Trust the reflection in the stream.','Confronto la croce con la corrente.~Compare the cross with the current.'],right:false,
    retry:'Nel riflesso le sponde sembrano scambiarsi. Guarda come scorre l’acqua.~The banks seem to swap in the reflection. Watch how the water flows.',
    result:'La croce resta fissa. Il lato del torrente cambia se giro intorno alla pietra.~The cross stays still. The stream changes sides when I walk round the stone.',
    lock:function(e,c,d){
      if(c===8&&['01','03'].includes(e))return 'I dardi tagliano la via della stalla.~Bolts cut off the stable.';
      if(e==='25')return 'Troppo esposto agli occhi di chi è sull’altra riva.~The opposite bank has a clear view.';
      if(e==='45'&&!d.solved&&!f('c08s1'))return 'Devo orientare la croce rispetto all’acqua.~I must align the cross with the water.';
    },
    paint:function(i,c){if(i===3){line([381,521,420,581],'#ece0ca97',6);line([379,561,421,534],'#ece0ca97',5);}if(c===8&&i===2)box(0,0,1500,1000,0,'#460a1026');},
    actions:['c07s0','c08s0','c08s1','c08s2','c08s3']
  },{
    id:'vallo',name:'Il forte segue l’acqua~Water at the fort',on:function(c){return c===9||c===10&&f('c10s0')||c>=11&&c<=18;},
    edges:'01 12 03 14 25 34 36 45 46 47 67 58 78',start:function(c){return c===9?0:c===16?8:c===10||c===14||c===17?4:7;},
    sites:[
      ['Rovine~Ruins','rovine','acqua','La pioggia disegna due linee parallele prima di curvare.~Rain draws two parallel lines before turning.'],
      ['Angolo sepolto~Buried corner','vallo','sasso','Il terreno è più alto di due dita sotto la curva.~The ground rises by two fingers under the bend.',633,613],
      ['Canale~Channel','rovine','corda','Il canale scende verso nord. Se fosse ostruito, l’acqua risalirebbe sotto i pavimenti.~The channel falls northwards. A blockage would push water up through the floors.',1133,644],
      ['Focolare~Hearth','camera','fuoco','Qui il nero è lucido. In fondo invece la fuliggine si sfarina.~The black here gleams. Further back the soot turns to powder.'],
      ['Cortile~Yard','cortile','sasso','Ci hanno fatto girare più volte. La voce dell’acqua è rimasta a est.~They turned us around repeatedly. The sound of water stayed east.'],
      ['Grata nord~North grate','luogo6c','chiave','La leva si muove dal lato asciutto. Non serve immergere le mani.~The lever moves from the dry side. No need to put your hands in the water.'],
      ['Pozzo~Well','stalle','acqua','Accanto al secchio ci sono due posti asciutti. Si può stare qui senza parlare.~There are two dry places by the bucket. A good spot to sit in silence.',413,612],
      ['Archivio~Archive','archivio','libro','Le pagine raschiate sono quasi trasparenti. Basta una goccia per rovinarle.~The scraped pages are almost transparent. One drop would ruin them.'],
      ['Torre~Tower','luogo6d','chiave','Il gradino alto costringe Lucius a fermarsi. Da qui si vedono le partenze.~The high step forces Lucius to stop. From here one can see the departures.']
    ],
    proof:[0,2],here:1,quest:'Posso seguire un muro anche dove manca?~Can I follow a wall where none remains?',
    ask:'Che cosa spiega le due svolte della pioggia?~Why does the rain turn twice?',
    answers:['Spigoli di muratura sotto il prato.~Masonry corners under the grass.','L’ombra delle torri sul prato.~Shadows of towers on the grass.'],right:true,
    retry:'Le ombre si spostano. I rivoli seguono lo stesso tracciato.~Shadows shift. The rivulets keep to the same lines.',
    result:'Segui gli angoli e il dislivello. L’acqua dovrebbe uscire dalla grata nord.~Follow the corners and the slope. The water should escape through the north grate.',
    lock:function(e,c,d){
      if(c===9&&['14','25','34','36'].includes(e))return 'Su questa sponda si perdono i rivoli. È buio oltre le rovine.~The water disappears on this bank. It is dark beyond the ruins.';
      if(c===10&&['47','67'].includes(e))return 'Mara ha chiuso il magazzino. Lucius ci porterà oltre la porta domattina.~Mara has locked the storeroom. Lucius will take us through tomorrow morning.';
      if(c<16&&['58','78'].includes(e))return 'La torre è chiusa. Solo Lucius ha la chiave.~The tower is locked. Only Lucius has the key.';
      if(e==='25'&&!d.solved&&c>9)return 'Il muro basso si confonde con l’erba. Ricontrollo la curva.~The low wall blends into the turf. Check the bend again.';
    },
    returned:function(i,c){if(i===7&&c>=12)return 'Una striscia umida segna l’altezza della piena.~A damp line marks the high water.';if(i===6&&c>=16)return 'Sigurd si è fermato qui. Non gli chiedo altro.~Sigurd stopped here. I will not press him.';},
    paint:function(i,c){
      if(c===9&&i!==3)rain(65,.77);
      if(i===1)line([313,661,555,614,998,683],'#9cd4e5ac',6);
      if(i===7&&c>=11)box(0,c===11&&f('c11s1')?715:792,1500,c>11?9:60,0,'#44607860');
    },actions:['c09s0','c09s2','c09s4','c11s1','c11s3','c11s5','c15s0','c16s2']
  }]
};
