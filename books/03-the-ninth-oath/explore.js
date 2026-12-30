var expeditions6={
  // Walkable floor interval, depth, then the feature to inspect.
  views:{
    cucine72:[143,1302,798,1043,535],
    luogo6a:[204,1184,820,1035,579],
    luogo6b:[224,1212,841,884,559],
    luogo6c:[215,1091,823,996,537],
    luogo6d:[195,1198,808,722,415]
  },
  people:{
    einar:'Voglio che la verità arrivi prima dell’ordine successivo.~I want the truth to get there before the next order.',
    sigurd:'Voglio che le famiglie mi scelgano per ciò che faccio.~I want families to choose me for what I do.',
    aila:'Voglio intervenire prima che qualcuno paghi il prezzo.~I want to act before someone pays the price.',
    fionn:'Voglio scegliere per chi uso quello che mi ha insegnato mio padre.~I will choose whom I serve with the skills my father taught me.',
    yrsa:'Voglio salvare i piccoli senza dover perdonare chi mi ha tradita.~I want to save the children without forgiving the betrayal.',
    lucius:'Voglio sapere dove finiscono davvero le clausole.~I want to know where the clauses really end.'
  },
  areas:[{
    id:'casa',name:'La Casa e le sue uscite~The House and its exits',
    on:function(c){return c>=1&&c<=8||c===11||c===12||c>=14&&c<=18;},
    start:function(c){return ({1:0,2:6,3:3,4:3,5:1,6:1,7:3,8:3,11:6,12:3,14:1,15:4,16:6,17:3,18:1})[c];},
    edges:'01 03 12 14 25 34 36 45 47 58 67 78 28',
    sites:[
      ['Porto~Harbour','porto','corda','Da qui si vede la finestra a ovest. Di lassù si distinguono persino le luci basse.~The west window is visible. From up there even low lights should show.'],
      ['Cortile~Yard','cortile','sasso','Una crepa parte dalla botte e arriva fino alla soglia.~A crack runs from the barrel all the way to the door.',504,676],
      ['Cancello nord~North gate','passerella','legno','Dietro il cancello una passerella permette di aggirare le mura.~There is a walkway around the wall behind the gate.'],
      ['Sala~Hall','sala','carta','Il passaggio per il consiglio è sotto lo scudo. A destra si arriva alla dispensa.~The council sits through the door under the shield. The pantry is to the right.'],
      ['Dispensa~Pantry','luogo6a','panno','Un lembo di stoffa si tende anche con l’uscio chiuso. L’aria arriva dalle cucine.~A rag flutters even with the door closed. Air comes from the kitchens.'],
      ['Cucine~Kitchens','cucine72','legno','Dietro la parete echeggiano passi. Sembrano salire verso il cancello.~Footsteps echo behind the wall, climbing towards the gate.'],
      ['Archivio~Archive','archivio','libro','Il registro ha due mani. Le correzioni usano un inchiostro più chiaro.~Two hands wrote this ledger. Corrections use paler ink.'],
      ['Porta bassa~Low door','caveau','bastone','Il pavimento ha una scanalatura larga quanto una leva.~There is a groove in the floor the width of a lever.'],
      ['Scala~Stairs','luogo6b','corda','Sul corrimano i segni delle dita sono tutti molto in basso.~The finger marks on the rail are low down.']
    ],
    lock:function(e,c,d){
      if(c===15&&['47','78','67'].includes(e))return 'Il fumo rasenta il pavimento. Devo salire.~Smoke hugs the floor. I need to climb.';
      if(e==='47'&&c<=14&&!f('c14s4'))return 'La porta è bloccata dal lato della dispensa. Serve una leva.~The door is stuck on the pantry side. I need a lever.';
      if(e==='28'&&!d.solved&&c!==15)return 'Da qui non vedo dove sbuca la passerella. Cerco un indizio in cucina.~I cannot see where the walkway ends. Look in the kitchen.';
    },
    room:function(j,c){if(c===14||c===15){if(j===1)return 'assedio';if(j===0)return 'fiamme';}},
    paint:function(i,c){
      if(i===1)line([213,724,387,696,442,628,576,617,741,561],c>15?'#ecc581':'#180e0cd1',4);
      if(c===15&&[4,5,7].includes(i))for(var k=0;k<8;k++)oval(k*221,807-k%3*50,335,174,'#3b373661');
      if(c>=16&&i===1)line([215,782,621,714,877,724,1188,661],'#f8e3b1ab',5);
    },
    returned:function(i,c){
      if(i===1&&c>=16)return 'La crepa ora attraversa il nuovo dormitorio. La riga di gesso taglia il letto di Einar.~The crack crosses the new dormitory. Chalk cuts through Einar’s old bed.';
      if(i===1&&c===14)return 'Halli può seguire la crepa anche se non sente la mia voce.~Halli can follow the crack even if he cannot hear me.';
      if(i===0&&c===15)return 'Due luci alte e una bassa. Ora riconosco il segnale di danni.~Two high lights, one low. I recognise the damage signal.';
    },
    proof:[4,5],here:8,quest:'Se la via bassa si chiude, dove posso guidare i piccoli?~Where can I lead the children if the low passage closes?',
    ask:'Dove saliranno i bambini senza dover attraversare la porta bassa?~Where can the children climb without using the low door?',
    answers:['Alla scala dietro la dispensa.~To the stairs behind the pantry.','Dal passaggio sotto l’archivio.~Through the passage beneath the archive.'],right:true,
    result:'Dal cancello si arriva alla scala dietro la dispensa. L’aria passa ancora.~The north gate leads to the stairs behind the pantry. Air still gets through.',
    retry:'Il passaggio dell’archivio torna alla porta bassa. Da dove spira l’aria?~The archive leads back to the low door. Where does the draught come from?',
    actions:['c01s2','c06s3','c12s2','c14s0','c14s1','c14s3','c14s5','c15s2','c15s3','c18s0']
  },{
    id:'tumuli',name:'I due tumuli~The two barrows',on:function(c){return c===9&&f('c09s3')||c===10;},
    reconstruction:function(c){if(c===9)return 'Ricostruzione sulla carta di Astrid~Tracing Astrid’s chart';},
    start:1,edges:'01 12 03 14 25 34 45',
    sites:[
      ['Sbarco di Svan~Svan’s landing','riva','corda','Da qui partono due piste. Le separa il crinale.~Two tracks leave the shore. A ridge separates them.'],
      ['Crocevia~Crossroads','strada','sasso','Tre strade antiche, tutte interrotte. Quale acqua non raggiunge il mare?~Three old roads, all broken. Which stream never reaches the sea?'],
      ['Foce~Estuary','luogo6c','acqua','Un ventaglio di limo chiaro si apre nella baia.~Pale silt fans out into the bay.'],
      ['Crinale~Ridge','muro','mappa','Si può tornare allo sbarco senza rifare la discesa fangosa.~I can reach the shore without taking the muddy descent.'],
      ['Calcare~Limestone','pietre','sasso','La vena bianca è porosa. Il ruscello sparisce prima della spiaggia.~The white vein is porous. The stream disappears above the beach.'],
      ['Nicchia~Niche','camera','panno','Un lembo fragile fra due tavolette. Esaminarlo qui lo spezzerebbe.~A brittle edge between two boards. It would break if opened here.']
    ],
    lock:function(e,c,d){if(e==='25'||e==='45'&&(!d.solved||c===9))return c===9?'Prima devo segnare la rotta e imbarcarmi con Svan.~First mark the course and sail with Svan.':'Dalla foce non si entra. Devo misurare e verificare il corso.~No entrance from the estuary. Survey the stream first.';},
    proof:[2,4],here:1,quest:'Dove finisce il ruscello?~Where does the stream end?',
    ask:'In quale terreno cerco la camera?~Where should I look for the chamber?',
    answers:['Sotto il limo portato fino alla baia.~Under the silt that reaches the bay.','Nella vena di pietra che assorbe l’acqua.~In the vein of stone that absorbs water.'],right:false,
    result:'La vena chiara coincide con l’acqua che scompare. Misuro prima di toccare la pietra.~The pale vein marks where water disappears. Measure before touching the stone.',
    retry:'Il limo arriva al mare. Che cosa dice la correzione di Astrid?~The silt reaches the sea. What did Astrid’s correction say?',
    actions:['c09s4','c10s0','c10s2','c10s3']
  },{
    id:'dublino',name:'Dublino · sotto copertura~Dublin · undercover',on:function(c){return c===13;},
    edges:'01 12 03 14 25 34 45',
    sites:[
      ['Banchina~Quay','porto','sacca','I capitani si scambiano gli orari delle partenze. Una notizia qui vale una cena.~Captains exchange sailing times. A tip here buys supper.'],
      ['Mercato~Market','stalle','moneta','Il venditore non nomina la fonte. Ricorda benissimo il prezzo.~The dealer forgets his source but remembers the price.'],
      ['Deposito vele~Sail loft','luogo6d','panno','Un cappuccio rosso. Il bordo si ferma sotto l’orecchio sinistro.~A red hood. Its edge stops below the left ear.'],
      ['Magazzino~Storehouse','archivio','lettera','Il registro dei compratori è in ordine di pagamento.~The buyers are listed in order of payment.'],
      ['Retro~Back lane','cortile','moneta','Qualcuno paga per sapere quando parte Svan. L’uomo si sfrega le dita.~Someone is paying for Svan’s departure time. The man rubs his fingers.'],
      ['Banco dei cambi~Exchange','tenda','sigillo','Sulle ricevute vedo un segno, non la faccia di chi ha pagato.~The receipts bear a mark. I cannot see who paid.']
    ],
    proof:[2,4],here:1,quest:'Quale voce posso far viaggiare senza tradire Svan?~What rumour can I plant without betraying Svan?',
    ask:'Come riconosco la mia notizia se mi torna indietro?~How will I recognise my own rumour if it comes back?',
    answers:['Creo un falso viaggio di copie a Birsay.~Invent a shipment of copies to Birsay.','Racconto la partenza di Svan.~Report Svan’s departure.'],right:true,
    retry:'Un capitano vero corre rischi veri. Mi serve un carico inventato.~A real captain faces real risks. Invent a cargo.',
    result:'Se la voce su Birsay mi torna, seguo il denaro fino alla lista dei compratori.~If Birsay comes back to me, follow the money to the buyers’ list.',
    lock:function(e,c,d){if(e==='34'&&!d.solved)return 'Mi serve una pista prima di passare dal retro.~I need a lead before using the back lane.';},
    returned:function(i){if(i===1&&f('c13s2'))return 'Quattro giorni. La mia voce ha già un prezzo.~Four days. My rumour already has a price.';},
    actions:['c13s0','c13s1','c13s2','c13s3']
  }]
};
