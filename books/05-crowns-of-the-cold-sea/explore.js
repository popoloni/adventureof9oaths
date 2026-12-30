var expeditions6={
  // Walkable floor interval, depth, then the feature to inspect.
  views:{
    luogo6a:[234,1262,833,676,495],
    luogo6b:[222,1325,835,971,454],
    luogo6c:[192,1294,825,720,479],
    luogo6d:[197,1280,777,638,432]
  },
  people:{
    sigurd:'Voglio che nessuno decida in mio nome.~I want no one else deciding in my name.',
    einar:'Voglio dire la verità e restare fratello di Sigurd.~I want to speak the truth and remain Sigurd’s brother.',
    aila:'Voglio sapere se gli impegni presi si possono mantenere.~I want to know whether these promises can be kept.',
    runa:'Voglio che la farina arrivi in tempo alle famiglie.~I want the flour to reach the families in time.',
    yrsa:'Voglio sapere che cosa resta della mia strofa.~I want to hear what survives of my verse.',
    fionn:'Voglio liberare i prigionieri senza fabbricare un’alleanza.~I want to free the captives without inventing an alliance.',
    arnald:'Voglio distinguere il dono dal debito.~I want to distinguish a gift from a debt.',
    leif:'Voglio tornare a casa per finire la mia barca.~I want to get home to finish my boat.'
  },
  areas:[{
    id:'voci',name:'Le vie delle notizie~How news travels',on:function(c){return c>=1&&c<=16&&c!==4;},
    edges:'01 12 03 14 25 34 36 45 47 58 67 78',
    start:function(c){return ({1:0,2:1,3:5,5:4,9:3,11:5,13:7,14:7,15:4,16:4})[c]||0;},
    sites:[
      ['Molo~Quay','porto','corda','Le notizie corrono fra le navi anche quando nessuno sbarca.~News travels between ships even when no one lands.'],
      ['Magazzino~Store','luogo6d','legno','Le tacche contano i sacchi scaricati. Gli altri sono ancora in stiva.~The marks count only sacks already unloaded. The rest remain below deck.'],
      ['Casa di Halla~Halla’s house','focolare','moneta','Il peso della farina è cambiato. Le monete sul tavolo sono sempre quelle.~The flour weighs less. The coins on the table have not changed.'],
      ['Mercato~Market','luogo6a','sacca','Una persona attraversa il banco, compra e torna in coda con un’altra borsa.~One shopper crosses the stall, buys something and queues again with another bag.'],
      ['Cortile~Court','cortile','penna','Da qui si sente chi parla alla porta, ma il vento porta via intere parole.~I can hear the speaker at the door, but the wind takes whole words.'],
      ['Archivio~Archive','archivio','libro','Sul margine, due righe in più. Le riserve si perdono per prime quando si ha fretta.~Two extra lines in the margin. Qualifications go first in a hurry.'],
      ['Vicolo~Alley','passerella','panno','Un padre passa sul retro. Il suo bambino ha la febbre.~A father slips around the back. His child has a fever.'],
      ['Casa di Leif~Leif’s house','luogo6b','acqua','Una ciotola sulla soglia. Nessuno registra chi chiede aiuto.~A bowl at the door. Nobody lists those who come seeking help.'],
      ['Cantiere~Shipyard','ovest','legno','Lo stesso mantello del vicolo. Il cantiere comunica con il retro della casa.~The same cloak as in the alley. The yard leads to the back of the house.']
    ],
    lock:function(e,c,d){
      if(f('c15s4')&&['01','12','14'].includes(e))return 'L’incendio ha chiuso il magazzino. Passo dal mercato.~Fire closed the store. Go by the market.';
      if(e==='67'&&!d.seen.includes(6)&&!d.seen.includes(8))return 'Prima devo capire chi apre la porta sul retro.~First I need to know who opens the back door.';
    },
    paint:function(i,c){
      if(f('c15s4')&&i===0)for(var j=0;j<7;j++)oval(1113+j*26,410-j*50,114,122,'#2d242779');
      if(c===5&&i===4)icon('penna',873,643,72);
    },
    returned:function(i,c){
      if(i===4&&f('c05s2'))return '«Del giorno dopo» è sparito. Ora la strofa cambia senso.~“The day after” is gone. Now the verse means something else.';
      if(i===5&&c===16)return 'La sedia di Einar è vuota. Gli hanno tolto il seggio, non la Casa.~Einar’s chair is empty. He lost his seat, not his home.';
    },
    proof:[3,6],here:7,quest:'Posso contare i sostenitori contando chi attende alla porta?~Can I count supporters by counting people at the door?',
    ask:'Che cosa dimostra davvero la coda?~What does the queue actually tell me?',
    answers:['Quante persone vogliono Leif al potere.~How many people want Leif in power.','Che qualcuno ha bisogno di aiuto.~That someone needs help.'],right:false,
    retry:'Chi torna in coda conta due volte. Il bambino aspetta un medico.~A second visit counts twice. The child needs a doctor.',
    result:'Leif ha due porte. Segui una persona prima di contare le visite.~Leif has two doors. Follow one person before counting visits.',
    actions:['c02s2','c05s2','c08s2','c09s0','c13s0','c13s2','c13s3','c15s0','c16s0']
  },{
    id:'birsay',name:'I pascoli di Birsay~Birsay pastures',on:function(c){return c===4;},
    start:1,edges:'01 12 03 14 25 34 45',
    sites:[
      ['Arni~Arni','pietre','sasso','Otto passi per Arni. La pietra è già stata spostata.~Arni counts eight paces. The stone has already been moved.',457,614],
      ['Confine~Boundary','luogo6c','sasso','Il terreno scuro conserva la forma di un blocco. Non so da quanto.~The dark soil keeps a block’s imprint. I cannot tell its age.'],
      ['Thorstein~Thorstein','pietre','corda','Thorstein conta dodici passi partendo dal muro.~Thorstein counts twelve paces from the wall.',1009,534],
      ['Canale~Channel','marea','acqua','Le impronte delle due mandrie si sovrappongono all’acqua.~At the water the hoofprints of both herds overlap.'],
      ['Sorgente~Spring','rovine','acqua','Due sentieri scendono alla stessa vena d’acqua dolce.~Two paths lead down to the same fresh spring.'],
      ['Muro~Wall','stalle','legno','Basterebbe richiudere questo tratto perché il bestiame non passi.~Closing this gap would keep the cattle from crossing.']
    ],
    proof:[0,2],here:4,quest:'I due confini lasciano libero almeno un accesso comune?~Do the two boundaries leave any shared access?',
    ask:'Su cosa possono accordarsi le famiglie prima di spostare la pietra?~What can the families agree on before moving the stone?',
    answers:['L’acqua serve a tutti e due i pascoli.~Both pastures need the water.','Dieci passi devono essere la misura esatta.~Ten paces must be the exact distance.'],right:true,
    result:'La sorgente serve a entrambi. Al muro devo proteggere anche chi non ha mosso la pietra.~Both sides need the spring. At the wall protect those who never moved the stone.',
    retry:'La media fra due ricordi non è una misura. Da dove bevono le bestie?~Averaging memories is no measurement. Where do both herds drink?',
    description7:function(i){
      if(i===5&&f('c04s4'))return 'Quattro giorni dopo il patto. Due piste fresche passano nel varco. Sono le due bestie del cugino di Arni.~Four days after the settlement. Two fresh trails through the gap. These are Arni’s cousin’s two beasts.';
    },
    paint:function(i){if(i===5&&f('c04s4'))plateV74(5,0,0,1500,1000);},
    actions:['c04s0','c04s1','c04s3','c04s4','c04s5']
  },{
    id:'flotta',name:'Prima della partenza~Before sailing',on:function(c){return c===17||c===18;},
    start:1,edges:'01 12 03 14 25 34 45',
    sites:[
      ['Consiglio~Council','consiglio','sigillo','La pergamena firmata ha un margine vuoto.~The signed parchment has a blank margin.'],
      ['Banco dei ruoli~Muster desk','archivio','libro','Un nome per ogni posto sulla seconda nave. Ventisei nomi.~One name per berth on the second ship. Twenty-six names.'],
      ['Segnali~Signals','marea','panno','Il segnale raggiunge la costa, ma da qui non vedo cosa c’è dietro.~The signal reaches the coast. I cannot see what lies beyond.'],
      ['Prima nave~First ship','nave','corda','La cima è già avvolta. Qui tutti hanno un posto.~The line is coiled. Everyone here has a berth.',308,603],
      ['Passerelle~Gangways','porto','penna','Un ragazzo torna indietro a riprendere la coperta.~A boy goes back for his blanket.'],
      ['Seconda nave~Second ship','ovest','sacca','Ventotto uomini portano a bordo il loro sacco.~Twenty-eight men bring bags aboard.']
    ],
    description7:function(i){
      if(!f('c18s0'))return;
      if(i===1)return 'Ventisei iscritti. Due dei loro nomi hanno una tacca per il servizio alle vele.~Twenty-six names. Two are marked for duty on the sails.';
      if(i===4)return 'I due ragazzi sono scesi con i loro sacchi. Aspettano a terra.~The two lads came down with their bags. They’re waiting ashore.';
      if(i===5)return 'Prima erano ventotto. Ora conto ventisei uomini a bordo. Due sono già alle vele.~There were twenty-eight. Now I count twenty-six aboard. Two are already on the sails.';
    },
    proof:[1,5],here:4,
    get quest(){return f('c18s0')?'Chi è rimasto a bordo dopo l’ordine?~Who stayed aboard after the order?':'Tutti quelli che partono sono sul ruolo?~Is everyone sailing on the roll?';},
    get ask(){return f('c18s0')?'Prima dell’ordine c’erano ventotto sacchi. Chi è adesso alle vele?~Before the order there were twenty-eight bags. Who is on the sails now?':'Con ventotto sacchi e ventisei iscritti che controllo faccio?~Twenty-eight bags, twenty-six names. What should I check?';},
    get answers(){return f('c18s0')?['I due ragazzi scesi a terra.~The two lads who went ashore.','Due uomini già sul ruolo.~Two men already on the list.']:['Il peso dei sacchi.~The weight of the bags.','Cerco i due uomini in più.~Find the two extra men.'];},right:false,
    get result(){return f('c18s0')?'Ventisei a bordo e sul ruolo, compresi i due alle vele. Due ragazzi a terra.~Twenty-six aboard and listed, including the two on the sails. Two lads ashore.':'Verificare le presenze una per una e il margine sulla sola copia firmata.~Check each person and the margin on the signed copy.';},
    retry:'Dobbiamo autorizzare uomini, non merci.~We authorise people, not goods.',
    lock:function(e,c,d){if(e==='25'&&!d.solved)return 'Il capitano chiede il ruolo. Posso usare la passerella interna.~The captain wants the roll. Take the inner gangway.';},
    actions:['c17s4','c18s0','c18s1','c18s2','c18s4']
  },{
    id:'mare',name:'In rotta per Egilsay~Bound for Egilsay',on:function(c){return c===19;},
    edges:'01 12 03 14 25 34 45',start:1,
    sites:[
      ['Prua~Bow','nave','panno','Cinque vele ben distinte. La costa copre il tratto di mare più lontano.~Five distinct sails. The coast conceals the more distant water.',748,393],
      ['Albero~Mast','nave','corda','Spostandomi lungo la fiancata vedo le vele separarsi.~Walking along the rail I see sails draw apart.',183,460],
      ['Poppa~Stern','nave','panno','Tre alberi si separano dal profilo del promontorio.~Three masts emerge from the headland.',1104,392],
      ['Cassa~Chest','nave','sacca','Lifolf ha avvolto la cipolla nel panno della cucina.~Lifolf wrapped an onion in the kitchen cloth.',1312,559],
      ['Timone~Helm','nave','legno','La prua di Sigurd è allineata al promontorio.~Sigurd’s bow lines up with the headland.',492,525],
      ['Bandiere~Flags','nave','panno','Arni può trasmettere il conto da qui.~Arni can signal our count from here.',1227,478]
    ],
    paint:function(j){
      var count=[5,6,8,5,7,8][j];
      for(var i=0;i<count;i++){
        var x=346+i*105,y=436-i%3*11;
        line([x,y-73,x,y+18],'#35251f',3);poly([x+3,y-65,x+32,y-53,x+38,y-4,x+2,y-14],'#e1c49a','#5a3826',2);
        poly([x-25,y,x+51,y,x+36,y+12,x-9,y+10],'#40271e');
      }
    },
    proof:[0,2],here:4,quest:'Il conto cambia fra prua e poppa. Perché?~Why does the count differ from bow to stern?',
    ask:'Chi può vedere solo cinque vele in buona fede?~Who might honestly see only five sails?',
    answers:['Chi ha il promontorio sulla stessa linea delle navi.~Someone with the headland in the same line of sight.','Nessuno. Qualcuno mente.~Nobody. Someone is lying.'],right:true,
    result:'Segnala otto. Dalla nave di Sigurd la costa può nascondere le altre tre.~Signal eight. The coast can hide the other three from Sigurd’s ship.',
    retry:'Muoviti lungo la fiancata. Non tutte le navi si distinguono da prua.~Move along the rail. The bow does not give a clear sight of every ship.',
    actions:['c19s1','c19s2','c19s3','c19s5']
  }]
};
