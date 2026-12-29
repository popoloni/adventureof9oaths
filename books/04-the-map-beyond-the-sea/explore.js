var expeditions6=(function(){
  // Before the departure and after it we keep the same landmarks and allow
  // recognition of the back gate even though the objective has changed.
  var streets='01 12 03 14 25 34 36 45 47 67 78 68';
  var places=[
    ['Banchina~Quay','costantinopoli','corda','Ogni imbarco lascia due registri, uno a terra e uno sulla nave.~Each boarding leaves two records, one on land and one at sea.'],
    ['Magazzini~Warehouses','bottega','lettera','Due fratelli col nome Stephanos. Solo uno affittava camere.~Two brothers named Stephanos. Only one let rooms.'],
    ['Arco~Arch','chiostro','sasso','La pietra incisa è girata. La malta copre metà del cerchio.~The carved stone is turned sideways. Mortar covers half the circle.'],
    ['Mercato~Market','mercato','corda','Una corda tira la tela, l’altra è una cinghia. Hanno nodi diversi.~One rope holds the awning. The other is a strap. Their knots differ.',395,351],
    ['Cortile~Court','costantinopoli','penna','Dal cortile si vede la scala del locatore e la finestra sul tetto basso.~The landlord’s steps and a window over a low roof face the court.',522,538],
    ['Archivio~Archive','archivio','mappa','Alla luce radente si distingue il tratto coperto dall’intonaco.~Grazing light shows the stroke covered by plaster.'],
    ['Vicolo~Alley','mercato','legno','Impronte di ruote. Un carro occuperebbe l’intera strada.~Wheel marks. A single cart could block this lane.',707,589],
    ['Deposito~Store','stanza','bastone','Sul retro, il perno esce dal lato dei cardini.~At the back, the pin slides out on the hinge side.',241,585],
    ['Porta bassa~Low door','camera','chiave','Il pavimento si illumina sotto la porta chiusa.~Light reaches the floor under the closed door.',215,629]
  ];
  var attack=places.slice();
  attack[1]=['Prestatori~Lenders','bottega','moneta','Un foglio torna al proprietario fra due giorni. Il prestito limita il confronto.~One sheet goes home in two days. The loan limits our comparison.'];
  attack[4]=['Casa di Shen~Shen’s house','costantinopoli','sigillo','La casa compare sulle piante. I depositi spesso portano solo il nome del proprietario.~Houses appear on maps. Stores often bear only the owner’s name.'];
  return {
    people:{
      yuebambina:'Voglio salvare almeno una strada di mio padre.~I want to save at least one of Father’s paths.',
      yue:'Voglio decidere io cosa affidare agli altri.~I want to choose what I entrust to others.',
      einar:'Voglio trovare una traccia di mia madre che un altro possa verificare.~I want evidence of my mother someone else can check.',
      sigurd:'Voglio arrivare da mio padre in tempo per parlargli.~I want to reach Father in time to speak to him.',
      aila:'Voglio ricordare che cosa sapevamo al momento di partire.~I want to remember what we knew when we left.',
      fionn:'Voglio essere utile anche lontano da casa.~I want to be useful far from home.',
      yrsa:'Voglio conservare i dettagli che la carta non riporta.~I want to keep the details the map leaves out.'
    },areas:[{
      id:'arco',name:'Costantinopoli · il quartiere~Constantinople · the quarter',on:function(c){return c>=3&&c<=10;},
      edges:streets,sites:places,unmapped:7,start:function(c){return [0,0,0,0,1,4,5,4,5,5,4][c];},
      proof:[1,2],here:5,quest:'Come posso registrare il segno senza inventarne l’origine?~How do I record the sign without inventing its origin?',
      ask:'Che cosa deve accompagnare il calco?~What belongs with the rubbing?',
      answers:['Il nome di chi abitò la camera.~The name of the tenant.','Il punto del ritrovamento e il riuso della pietra.~Where we found it, and that the stone was reused.'],right:false,
      result:'Il calco conserva il segno. Per la camera occorrono una misura e due chiodi di confronto.~The rubbing records the sign. In the room measure against two other nails.',
      retry:'Il locatore non ricorda il nome della donna. La malta invece si vede.~The landlord forgets her name. The mortar is visible.',
      lock:function(e,c,d){if(e==='25'&&!d.seen.includes(2))return 'Ricalco prima la pietra all’arco.~First make a rubbing at the arch.';},
      returned:function(i,c){if(i===4&&c>=7)return 'Dalla finestra si può passare al tetto. Una seconda uscita per Astrid.~The window leads to the roof. A second exit for Astrid.';},
      actions:['c03s0','c03s2','c03s3','c06s2','c07s2','c07s3','c08s2','c09s1']
    },{
      id:'retro',name:'Dopo la partenza~After the departure',on:function(c){return c>=12&&c<=18;},
      edges:streets,sites:attack,unmapped:7,start:function(c){return c===13?3:c===18?0:4;},
      lock:function(e,c,d){
        if(c===13&&e==='47')return 'Il cortile è presidiato. Meglio percorrere il vicolo.~The court is guarded. Try the alley.';
        if(c===13&&e==='67')return 'Un carro senza ruota chiude la via. Posso aggirarlo dal retro.~A cart with a broken wheel blocks the way. Try going round the back.';
        if(c===13&&e==='78'&&!f('c13s4'))return 'Occorre il martelletto della custodia. Torno dai miei compagni.~I need the little hammer from the case. Back to my companions.';
        if(c===15&&e==='14')return 'Il banco è chiuso per l’inverno.~The stall is closed for winter.';
      },
      proof:[6,8],here:3,quest:'Come distinguo una strada mancante da un vicolo cieco?~How do I tell a missing street from a dead end?',
      ask:'Il vicolo si chiude. Come verifico se esiste un’altra uscita?~The alley is blocked. Where could another exit be?',
      answers:['Cerco dietro il carro la porta che lascia filtrare luce.~Look behind the cart for the door that leaks light.','Seguo il carro lungo il vicolo.~Follow the cart along the lane.'],right:true,
      result:'La luce rivela la porta. Il perno si libera dal lato dei cardini col martelletto.~Light reveals the door. Tap out the pin from the hinge side with the hammer.',
      retry:'Un carro occupa tutta la strada. Dietro la porta c’è già luce.~A cart fills this street. There is light behind the door.',
      paint:function(i,c){
        if(i===8)line([96,681,319,651],'#ffeec393',9);
        if(c===13&&i===6){
          for(var j=0;j<5;j++)box(377,494+j*36,782,34,4,'#653a22','#281c1c',3);
          oval(532,684,107,107,'#311f15','#986336',13);
          for(var k=0;k<8;k++)line([532,684,532+98*Math.cos(k*.785),684+98*Math.sin(k*.785)],'#95643f',8);
          line([402,644,1227,724],'#452518',22);
        }
        if(c===15)box(0,0,1500,1000,0,'#2d4d7026');
      },
      returned:function(i,c){
        if(i===8&&S.explore6.paths.arco&&S.explore6.paths.arco.seen.includes(7))return 'Riconosco il perno visto nel deposito. Il foro è dal mio lato.~I recognise the pin from the store. Its socket faces me.';
        if(i===1&&c>=16)return 'È primavera. Orm ha riaperto il banco.~Spring. Orm has opened his stall again.';
      },
      actions:['c12s0','c13s0','c13s1','c13s2','c13s3','c13s5','c15s3','c17s2']
    },{
      id:'thing',name:'Ritorno alle Orcadi~Return to Orkney',on:function(c){return c===19;},
      edges:'01 12 03 14 25 34 45',start:3,
      sites:[
        ['Molo~Quay','porto','corda','Gli armatori hanno lasciato gli ormeggi per l’assemblea.~The shipowners have left their moorings for the assembly.'],
        ['Casa~House','cortile','carta','Dietro le finestre si vedono letti nuovi.~There are new beds beyond the windows.'],
        ['Panche~Benches','sala','panno','Una donna aspetta in piedi. Ha rifiutato il posto che le hanno offerto.~A woman stands waiting. She has declined a seat.'],
        ['Thing~Thing','campo','penna','Sulle tavolette di Aila ogni obbligo ha un termine.~Every duty on Aila’s tablets has an end date.'],
        ['Armatori~Shipowners','passerella','sigillo','Dalle ultime file nessuno vede oltre le spalle degli armatori.~No one in the last rows can see past the shipowners.'],
        ['Varchi~Aisles','stalle','sasso','Resta una spanna fra l’ultima panca e la porta.~Only a handspan separates the last bench from the door.']
      ],
      proof:[2,4],here:5,quest:'Come faccio a sentire chi resta fuori?~How can I hear those left outside?',
      ask:'Chi deciderà se la madre di Tovi parla?~Who decides whether Tovi’s mother speaks?',
      answers:['Parlerò per lei.~I will speak for her.','Lei stessa. Faccio spazio.~She will. I will make room.'],right:false,
      result:'Fare largo fra gli armatori. La domanda è della madre di Tovi.~Make way among the shipowners. The question belongs to Tovi’s mother.',
      retry:'Ha già rifiutato un posto scelto per lei.~She already declined a place others chose for her.',
      lock:function(e,c,d){if(e==='25'&&!d.solved&&!f('c19s2'))return 'La gente si stringe sulle panche. C’è un’altra via dal campo.~People crowd the benches. There is another way from the field.';},
      actions:['c19s1','c19s2','c19s3']
    }]
  };
})();
