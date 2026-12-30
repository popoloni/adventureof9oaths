var expeditions6=(function(){
  var routes='01 03 12 14 25 34 36 45 47 67 78 58';
  var port=[
    ['Cattedrale~Cathedral','cattedrale','sasso','Tre passi di scarto cambiano il confine del pascolo.~Three paces change the edge of a pasture.'],
    ['Mercato~Market','stalle','carta','Alla porta le notizie arrivano da terra e dal mare. I bandi sono affissi all’alba.~At this gate news arrives by land and sea. Notices go up at dawn.',1191,508],
    ['Via di Finstown~Finstown road','strada','sacca','Al cambio dei cavalli si può guadagnare mezza giornata.~A change of horses can save half a day.'],
    ['Archivio~Archive','archivio','cera','I fogli di lavoro restano separati dagli originali. Dal banco si raggiunge il sigillaio.~Working sheets are kept apart from originals. The seal maker is close by.'],
    ['Molo~Quay','porto','corda','Con questa marea da Rousay si arriva dopo l’apertura del mercato.~On this tide the Rousay ferry lands after the market opens.'],
    ['Catena~Chain','luogo6a','anello','Con la catena sollevata le barche devono aspettare al largo.~When the chain is raised boats must wait offshore.'],
    ['Depositi~Stores','stanza','legno','Fra le casse c’è spazio per una fila fino al pontile.~There is room between the crates for a line all the way to the jetty.'],
    ['Pontile~Jetty','nave','panno','Una macchia di vernice sul fasciame segna il limite del carico.~A mark on the planks gives the load limit.'],
    ['Vicolo~Alley','luogo6b','bastone','Muro a sinistra, legna a destra. Dal varco vedo le passerelle.~Wall to the left, firewood on the right. I can see the gangways through a gap.']
  ];
  var emergency=port.slice();
  emergency[0]=['Sala~Hall','sala','panno','Un panno bianco e uno rosso. Servono a ritrovare le famiglie e i feriti.~One white rag and one red. They help locate families and the wounded.'];
  emergency[3]=['Camere~Rooms','focolare','carta','Le famiglie cercano chi manca. Non c’è un campo per il vessillo.~Families look for those missing. There is no column for banners.'];
  emergency[6]=['Depositi~Stores','stanza','corda','Una corda grezza attraversa il deposito fino alla passerella. Si può seguire al buio.~A coarse rope leads through to the gangway. It can be followed in darkness.'];
  return {
    // Walkable floor interval, depth, then the feature to inspect.
    views:{
      luogo6a:[232,1241,829,625,488],
      luogo6b:[231,1271,830,841,513],
      luogo6c:[260,1228,819,558,557],
      luogo6d:[200,1184,820,746,511]
    },
    people:{
      einar:'Voglio custodire i racconti senza decidere da solo chi possa leggerli.~I want to keep the stories without deciding alone who can read them.',
      sigurd:'Voglio finire la guerra senza riaprire la rete di mio padre.~I want to end the war without reviving my father’s network.',
      yue:'Voglio rendere visibile la provenienza di ogni copia.~I want every copy to show where it came from.',
      aila:'Voglio che chi non può partire abbia ancora una scelta.~I want those unable to leave to have a choice.',
      svan:'Voglio portarli fuori vivi, fino all’ultimo.~I want to get every last one out alive.',
      fionn:'Voglio capire che cosa ha scritto davvero Edric.~I want to know what Edric actually wrote.',
      yrsa:'Voglio ricordare Svan anche senza cantare.~I want to remember Svan even if I cannot sing.'
    },areas:[{
      id:'porto',name:'Kirkwall · prima della crisi~Kirkwall · before the crisis',
      on:function(c){return c>=0&&c<=10;},start:function(c){return [3,0,3,4,3,3,2,3,0,1,3][c];},
      sites:port,edges:routes,proof:[2,4],here:1,quest:'Che cosa arriva al mercato prima del traghetto?~What could reach the market ahead of the ferry?',
      ask:'Un bando è già sulla porta. Quale pista può spiegare l’anticipo?~The notice is already on the gate. How did it get there so early?',
      answers:['Il traghetto della stessa mattina.~This morning’s ferry.','Un cavaliere con un cambio lungo la strada.~A rider with a change of horse on the road.'],right:false,
      result:'La strada da Finstown può precedere il traghetto. Verifica gli orari, poi confronta i testi.~The Finstown road can beat the ferry. Check the times, then compare the texts.',
      retry:'La marea tiene ancora lontana la nave. Chi può cambiare cavallo?~The tide keeps the ship away. Who can change horses?',
      lock:function(e,c,d){if(e==='25'&&!d.seen.includes(2))return 'Devo verificare dove si cambiano i cavalli.~First find where riders change horses.';},
      paint:function(i,c){
        if(i===1&&c>=9)icon('carta',1191,508,144);

      },
      returned:function(i,c){if(i===1&&c>=9)return 'Il foglio è già qui. Dal molo il traghetto sembra un punto.~The page is here already. The ferry is still a speck offshore.';},
      actions:['c01s4','c03s0','c07s0','c09s0','c09s2','c10s0','c10s1']
    },{
      id:'evacuazione',name:'Kirkwall · la via dei civili~Kirkwall · the civilian route',
      on:function(c){return c===11||c===12;},start:function(c){return c===12?7:0;},sites:emergency,edges:routes,
      proof:[0,6],here:7,quest:'Come guido la fila al pontile se viene chiusa la catena?~How do I reach the jetty if the chain is closed?',
      ask:'La stoffa è finita. Che cosa posso seguire al buio?~We are out of cloth. What can we follow in the dark?',
      answers:['La corda che attraversa i depositi.~The rope through the stores.','Il colore dei vessilli alla catena.~The colours of the banners by the chain.'],right:true,
      result:'Dalle camere ai depositi, poi al pontile lungo la corda. Un solo elenco per tutti.~Rooms to stores, then follow the rope to the jetty. Keep one list for all.',
      retry:'Al buio non distinguo i colori. Cerco un percorso che possa sentire con la mano.~I cannot see colours in the dark. Look for something I can feel.',
      lock:function(e,c,d){if((c===12||f('c11s4'))&&['45','25','58'].includes(e))return 'La mischia ha chiuso la catena. Passa dal molo o dai depositi.~Fighting blocks the chain. Take the quay or the stores.';},
      paint:function(i,c){
        if(i===0){icon('panno',460,550,78);box(531,505,42,99,5,'#8f3429');}
        if(i===6)line([207,658,774,700,1408,589],'#ba8856',10);
        if(i===7&&c===12){
          var dock=expeditions6.areas.find(function(a){return a.id==='evacuazione';});
          var passengers=dock.passengerCount?dock.passengerCount():(f('c12s1')?64:60);
          line([302,569,1272,569],'#b2351c',9);
          badge(726,418,passengers+' / 64',298);
        }
        if(c===12&&i===8)box(0,0,1500,1000,0,'#370e1139');
      },
      room:function(i,c){if(c===12&&i===4)return 'fiamme';},
      returned:function(i,c){if(i===7&&c===12)return f('c12s1')?'Anche gli ultimi quattro sono a bordo. Sessantaquattro in tutto.~The last four are aboard. Sixty-four people in all.':'Restano quattro persone dello stesso elenco. La linea è già sull’acqua.~Four from that same list remain. The line already touches water.';},
      actions:['c11s0','c11s2','c11s3','c11s5','c12s0','c12s1','c12s3']
    },{
      id:'vallo',name:'Il Vallo · la via nella pietra~The Wall · the stone path',
      on:function(c){return c===13&&!f('c13s4');},start:0,edges:'01 12 03 14 25 34 45',
      sites:[
        ['Cortile~Yard','assedio','panno','Dalla porta sud si sente un urto. Fra il fumo distinguo i muri bassi.~A blow at the south door. Low walls show through the smoke.'],
        ['Porta sud~South door','luogo6c','legno','Una trave raschia il legno dall’interno.~A beam scrapes the wood from inside.'],
        ['Sala delle casse~Crate hall','archivio','libro','Una cassa si può lasciare a terra. Con le mani occupate non posso sollevare nessuno.~A crate can stay behind. I cannot lift anyone with my hands full.'],
        ['Parete~Wall','camera','sasso','La pietra continua sulla sinistra anche dopo che spariscono le travi.~Stone continues on the left even when the beams disappear.'],
        ['Angolo~Corner','stanza','fuoco','Una corrente fredda arriva dalla fessura sul fondo.~A cold draught comes from a gap at the far end.'],
        ['Stanza bassa~Lower room','focolare','chiave','I cardini sono all’interno. Una spalla può spingere ancora.~The hinges are inside. A shoulder could push farther.']
      ],
      proof:[1,3],here:4,quest:'Come ritrovo la porta senza vedere le travi?~How can I find the door without seeing the beams?',
      ask:'Quale segno mi guida anche col fumo?~What can guide me through smoke?',
      answers:['Il colore delle casse.~The colour of the crates.','La parete sotto la mano sinistra.~The wall under my left hand.'],right:false,
      retry:'Al quinto passo le travi scompaiono. Che cosa posso toccare?~The beams vanish at the fifth step. What can I touch?',
      result:'Mano sinistra sulla pietra. Alla corrente d’aria spingi la porta verso l’interno.~Left hand on stone. At the draught push the door inwards.',
      lock:function(e,c,d){
        if(e==='25'&&f('c13s0'))return 'Il fumo ha invaso la sala. Segui il muro.~Smoke fills the hall. Follow the wall.';
        if(e==='45'&&!d.solved&&!f('c13s2'))return 'Cerco la corrente d’aria seguendo la parete.~I must find a draught along the wall.';
      },
      paint:function(i){if(i!==0)for(var j=0;j<8;j++)oval(j*209,333+j%3*72,276,211,'#271e2150');},
      actions:['c13s0','c13s1','c13s2','c13s3']
    },{
      id:'mulino',name:'Il mulino · ciò che resta~The mill · what remains',
      on:function(c){return c===14;},start:1,edges:'01 12 03 14 25 34 45',
      sites:[
        ['Strada~Road','strada','sasso','La strada del ritorno è chiusa. Nessuno rientra al Vallo.~The road back is closed. No one returns to the Wall.'],
        ['Casa del mugnaio~Miller’s house','stanza','panno','A ogni giro della macina vibra il pavimento.~The floor trembles with each turn of the millstone.'],
        ['Casse salve~Saved crates','archivio','libro','Nove casse sono qui. Il numero sul legno non indica la quantità.~Nine crates here. The number on the wood is not a count.'],
        ['Macina~Millstone','luogo6d','sasso','Le tacche sul bordo ritornano al punto di partenza.~Notches on the rim return to their starting place.'],
        ['Lista~List','sala','penna','I segni per le altre undici casse sono rimasti senza spunta.~The marks for eleven other crates remain unchecked.'],
        ['Tavolo~Desk','focolare','carta','Dopo il diciassette la riga è bianca.~After seventeen there is a blank line.']
      ],
      proof:[2,4],here:5,quest:'Come tengo traccia di ciò che è andato perduto?~How can I keep track of what was lost?',
      ask:'Quante casse potranno essere aperte davanti ai testimoni?~How many crates can be opened before witnesses?',
      answers:['Nove. Per le altre undici conservo l’elenco.~Nine. Keep the list of the other eleven.','Venti, se conto anche l’elenco.~Twenty if I count the list.'],right:true,
      retry:'Una riga senza spunta non contiene il quaderno perduto.~An unchecked line does not contain the lost notebook.',
      result:'Le casse perdute rimangono nel conto. Una pagina bianca può spiegare le ragioni del vuoto.~Lost crates stay in the count. A blank page can explain the gap.',
      actions:['c14s0','c14s2','c14s3','c14s4']
    }]
  };
})();
