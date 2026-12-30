var expeditions6={
  // Walkable floor interval, depth, then the feature to inspect.
  views:{
    luogo6a:[392,1230,839,277,637],
    luogo6b:[345,1192,827,872,585],
    luogo6c:[231,1259,808,625,354],
    luogo6d:[301,1280,831,730,557]
  },
  people:{
    leif:'Voglio finire la mia barca e non far morire altri per me.~I want to finish my boat and keep others from dying for me.',
    sigurd:'Voglio che mio zio parta vivo e le isole restino unite.~I want my uncle to leave alive and the islands to stay together.',
    aila:'Voglio che l’ordine sia chiaro anche quando lo jarl è assente.~The order must be clear when the jarl is absent.',
    yrsa:'Voglio proteggere Lifolf. Devo anche ascoltarlo.~I want to protect Lifolf. I must listen to him too.',
    einar:'Devo distinguere chi era lì da chi lo ha saputo dopo.~I must distinguish eyewitnesses from those told later.',
    svan:'Voglio restare con chi deve vivere dopo il colpo.~I will stay with those who have to live after the blow.',
    arnald:'Voglio lasciare traccia anche delle testimonianze discordi.~I want to keep conflicting testimony on record too.',
    fionn:'Non lascerò che il nome di Leif raduni uomini in armi.~I will not let Leif’s name rally an armed force.',
    runa:'Voglio porre un limite agli ordini affidati alla buona fede.~I want to limit orders entrusted to good faith alone.'
  },
  areas:[{
    id:'egilsay',name:'Egilsay · due strade alla sala~Egilsay · two ways to the hall',
    on:function(c){return [1,2,5,7,8].includes(c)||c===3&&f('c03s2');},start:function(c){return c===1?0:c===3?1:c===7?7:4;},
    reconstruction:function(c){if(c===8)return 'Ricostruzione dalle deposizioni~Reconstructing the accounts';},
    edges:'01 03 12 13 14 25 34 36 45 47 67 78 58',
    sites:[
      ['Approdo~Landing','riva','corda','Una barca larga senza colori resta ormeggiata lontano dai vessilli.~A broad boat with no colours is moored away from the flags.'],
      ['Fonte~Spring','luogo6a','panno','La tela che copre il pane è pulita. Il cuoco tiene la cesta a portata di mano.~Clean cloth covers the bread. The cook keeps his basket close.'],
      ['Siepe~Hedge','stalle','panno','Un panno legato alla siepe si muove verso la finestra.~Cloth tied to the hedge blows towards the window.',393,531],
      ['Piazzale~Square','cortile','sasso','Da questo muro la soglia è visibile. Della stanza non vedo niente.~This wall gives a view of the threshold, but not of the room.'],
      ['Sala lunga~Longhouse','sala','penna','I testimoni non stavano tutti nella stessa stanza. Un ordine può passare di bocca in bocca.~Witnesses stood in different rooms. An order can travel by word of mouth.'],
      ['Casa sorvegliata~Guarded house','stanza','chiave','Il chiavistello è all’esterno. Dentro si sente la voce di chi sta alla siepe.~The latch is outside. From inside one hears the voices at the hedge.'],
      ['Chiesa~Church','chiesa','croce','Dal piazzale alla chiesa si perde di vista la porta a ogni svolta.~Between square and church every turn hides the door.'],
      ['Cucina~Kitchen','focolare','legno','Fra cucina e retro della casa sento i passi. Le parole arrivano interrotte.~I hear footsteps between kitchen and house. Words come in fragments.'],
      ['Retro~Back lane','passerella','panno','Passo attraverso le assi. Una voce fuori può sembrare vicinissima.~Sound carries through the boards. Someone outside can sound very close.']
    ],
    lock:function(e,c,d){
      if(['25','45','58'].includes(e)&&c>=3&&c<=7)return 'Qui resta la guardia. Dal retro posso ascoltare senza entrare.~The guard stays here. I can listen from the back lane.';
      if(e==='25'&&!d.solved)return 'Dalla siepe non posso entrare. Devo capire cosa si sente dal retro.~The hedge blocks the way. What can be heard from the back?';
    },
    proof:[3,8],here:7,quest:'Vedere la soglia e sentire una voce basta per riconoscerla?~Can a voice at the threshold identify a witness?',
    ask:'Come raccolgo le deposizioni?~How should I take these statements?',
    answers:['Ogni persona presente ha sentito l’intero ordine.~Everyone present heard the whole order.','Chiedo dove si trovava e da chi ha sentito le parole.~Ask where each stood and who spoke the words.'],right:false,
    result:'Le voci attraversano il legno. Per ogni deposizione occorrono il posto e la fonte.~Voices carry through wood. Each statement needs a location and a source.',
    retry:'Dal piazzale vedo una porta, non chi parla. Nel retro le voci si confondono.~The square shows a door, not a speaker. Voices mingle in the lane.',
    returned:function(i,c){
      if(i===1&&f('c03s2'))return 'La tela del pane è stata usata per Hrafn. La cesta è scoperta.~The bread cloth went to Hrafn. The basket is uncovered.';
      if(i===7&&c>=7)return 'L’impasto ha continuato a lievitare. Il coltello può tornare sullo scaffale.~The dough kept rising. The knife can go back on the shelf.';
    },
    paint:function(i,c){

      if(i===1&&(f('c03s1')||f('c03s2')||c>3))scenePic('fonte74');
      if(c===5&&[0,1,2,3,8].includes(i))rain(72,.64);
      if(c===8)box(0,0,1500,1000,0,'#613c252f');
    },
    actions:['c02s0','c03s0','c03s1','c03s3','c03s4','c05s2','c05s3','c07s3','c08s0','c08s1','c08s4']
  },{
    id:'custodia',name:'Dentro la casa sorvegliata~Inside the guarded house',on:function(c){return c===4||c===6;},
    start:1,edges:'01 12 03 14 25 34 45',
    sites:[
      ['Finestra~Window','luogo6b','panno','Un lembo di stoffa alla siepe. Una donna aspetta e prega.~A strip of cloth on the hedge. A woman waits and prays.',631,341],
      ['Stanza~Room','luogo6b','chiave','La guardia ha la chiave. Sento chi è fuori senza dover aprire.~The guard has the key. I can hear people without opening the door.',354,401],
      ['Soglia~Threshold','luogo6b','legno','Il legno vibra al peso di chi aspetta dall’altra parte.~The boards bend under those waiting outside.',1180,491],
      ['Tavolo~Table','focolare','lama','La lama corta serve a lavorare il legno.~The short blade is meant for wood.',1158,549],
      ['Sgabello~Stool','luogo6b','legno','Fra gamba e traversa entra la punta del dito.~My fingertip fits between leg and crossbar.'],
      ['Parete~Wall','stanza','sasso','Se alzo la voce, fuori possono sentirmi senza che nessuno entri.~If I raise my voice they can hear me without coming in.']
    ],
    proof:[2,5],here:1,quest:'Posso farmi sentire senza aprire la porta?~Can I be heard without opening the door?',
    ask:'Come posso evitare che gli uomini entrino?~How can I keep the men outside?',
    answers:['Chiedo a voce alta di restare fuori.~Call loudly for them to stay outside.','Batto il segnale di ingresso sul legno.~Tap the entry signal against the wood.'],right:true,
    result:'La parete porta la voce fuori. Posso fermare gli uomini anche da qui.~The wall carries my voice outside. I can stop the men from here.',
    retry:'Un segnale farebbe entrare gli uomini. Posso parlare.~A signal would bring them in. I can speak.',
    paint:function(j,c){if(c===6)box(0,0,1500,1000,0,'#0e203a58');if(j===4&&!f('c04s3'))icon('legno',972,741,76);},
    actions:['c04s0','c04s1','c06s1','c06s2','c06s3']
  },{
    id:'birsay',name:'Birsay · chi ascolta da fuori~Birsay · those listening outside',
    on:function(c){return c>=9&&c<=11;},start:function(c){return c===10?4:1;},edges:'01 12 03 14 25 34 45',
    sites:[
      ['Recinto~Churchyard','cortile','panno','Un sentiero costeggia il muro e sbuca accanto alla finestra.~A path skirts the wall and emerges beside the window.'],
      ['Navata~Nave','luogo6c','legno','Due segni sulla tavola. Leif aveva ancora del lavoro da fare.~Two marks on the plank. Leif still had work to do.',903,588],
      ['Davanzale~Sill','luogo6c','panno','Da qui si distingue il fiato della cantante anche senza vedere l’arpa.~From here I can hear the singer breathe without seeing her harp.'],
      ['Finestra~Window','stalle','panno','Dal lato esterno si sente prima la folla, poi una voce sola.~From outside, first comes the crowd and then a single voice.'],
      ['Tomba~Grave','luogo6d','sasso','La porta guarda a sud. Il mare è a ovest.~The door faces south. The sea lies west.'],
      ['Sentiero~Path','pietre','legno','Un modellino di barca si può appoggiare qui senza chiudere il passaggio.~A model boat could rest here without blocking the path.']
    ],
    lock:function(e,c,d){
      if(c===9&&!f('c09s3')&&['01','14','25'].includes(e))return 'Resto nella navata fino alla fine del funerale. Poi andrò da Lifolf.~I stay in the nave until the funeral ends. Then I will find Lifolf.';
      if(c===11&&e==='34')return 'Le offerte occupano il passaggio. Posso tornare dal recinto.~Offerings block this path. Go round by the yard.';
    },
    proof:[1,3],here:2,quest:'Dove ascolta chi non entra in chiesa?~Where can those outside hear the song?',
    ask:'A chi chiedo quali parole mancano?~Whom should I ask about the missing words?',
    answers:['A chi ha cantato il nome più forte.~Whoever chanted the name loudest.','A chi ha sentito Leif e ascolta da fuori.~The man who heard Leif and listens outside.'],right:false,
    result:'Lifolf ha sentito le ultime parole. Alla finestra devo lasciare parlare lui.~Lifolf heard the last words. At the window I must let him speak.',
    retry:'La folla può ripetere una canzone. Chi era nella stanza?~A crowd can repeat a song. Who was in the room?',
    paint:function(i,c){if(i===0||i===3)scenePic('finestra74');if(i===4&&c===11){icon('sacca',365,671,84);icon('panno',479,700,109);}},
    actions:['c09s4','c09s5','c10s0','c10s1','c11s1']
  },{
    id:'cantiere',name:'Kirkwall · il cantiere~Kirkwall · the works',on:function(c){return c===12||c===13||c>=15&&c<=18;},
    start:function(c){return c===12?3:c>=17?5:1;},edges:'01 12 03 14 25 34 45',
    sites:[
      ['Consiglio~Council','consiglio','sigillo','Un permesso di trasporto non autorizza una scorta armata.~A transport permit does not authorise an armed escort.'],
      ['Deposito~Store','archivio','carta','Le pietre si contano qui. Pane e calce hanno registri diversi.~Stone is counted here. Bread and lime have separate ledgers.'],
      ['Rimessa~Shed','stanza','legno','Mancano tavole, corde e la vela buona. La barca di Leif è ancora sul cavalletto.~Planks, ropes and the good sail are missing. Leif’s boat is still on its stand.'],
      ['Chiatte~Barges','porto','corda','Il prezzo del viaggio non compare sul conto dei materiali.~The crossing is not included in the materials ledger.'],
      ['Argano~Winch','passerella','acqua','Una cima bagnata si stringe. Anche il cuneo di legno cambia misura con l’acqua.~A wet line tightens. Wood changes size with water too.'],
      ['Piazzale~Forecourt','cortile','sasso','La strada dei carri è anche la via più breve per chi arriva a piedi.~The cart track is also the shortest route on foot.']
    ],
    room:function(j,c){if(j===5&&c>=17)return 'cattedrale';},
    lock:function(e,c){if(c===18&&e==='45')return 'Passa la processione. Meglio dalla rimessa.~The procession is passing. Go through the shed.';},
    proof:[1,3],here:0,quest:'Che cosa manca nel costo della pietra?~What is missing from the cost of stone?',
    ask:'Quale conto manca per completare il lavoro?~Which costs have we missed?',
    answers:['Trasporto, pane e giornate perse.~Transport, bread and days of work lost.','Un’altra copia del peso dei blocchi.~Another copy of the weight of the blocks.'],right:true,
    result:'Controlla il secondo fascio dei conti. Alla cava sarà l’acqua a gonfiare i cunei.~Check the second bundle of accounts. At the quarry water will swell the wedges.',
    retry:'I blocchi non camminano da soli fino al cantiere.~Blocks do not walk to the works by themselves.',
    actions:['c12s0','c13s0','c15s2','c16s0','c17s0','c17s2','c17s4','c18s2']
  }]
};
