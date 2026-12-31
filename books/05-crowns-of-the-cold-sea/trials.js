(function(){
 var t=function(it,en){return [it,en];};
 var reading=t('La lettura in cortile','The courtyard reading');
 trialDefine6('c01s1',{title:t('Il legno bruciato','Charred timber'),label:t('Einar · Il ritorno','Einar · Homecoming'),
  pages:[{
   question:t('Il fumo e il sangue li ricordo già. Come posso proteggere il ricordo di quella notte?','I remember the smoke and blood already. How can I keep that memory safe?'),
   focusCount:2,draw:function(p,button){
    draw('save');draw('clip',70,249,543,414,16);
    draw('img','approdo744',70,249,543,414,0,94,340,259);draw('restore');
    button('beam0',caseL('Cerca conferma nel legno','Seek confirmation in the wood'),991,375,661,p.focus===0);
    button('beam1',caseL('Abbassa la mano','Lower your hand'),991,523,661,p.focus===1);
   },
   tap:function(p,id){if(id==='beam0'||id==='beam1')p.focus=Number(id.slice(-1));},
   ready:function(p){return p.focus===1;},
   caption:function(p){
    return p.focus===0?t('Riconoscerei il fumo anche se non fosse rimasto nulla in questa trave. A cosa mi servirebbe?','I would recognise smoke even if this beam held nothing. How could that help?'):
      p.focus===1?t('Posso registrare il ricordo come mio. Svan ha lasciato il carbone sul banco.','I can record it as my own memory. Svan left the charcoal on the desk.'):
        t('Conosco questa trave da prima che bruciasse.','I knew this beam before it burned.');
   },
   hints:[t('Pensa a ciò che conoscevi prima di sbarcare.','Think about what you knew before landing.'),t('Per verificare serve una fonte diversa.','You need a different source to verify this.'),t('Abbassa la mano. Conserva il ricordo.','Lower your hand. Keep the memory.')],confirm:t('Torna da Svan','Return to Svan')
  }]});
 trialDefine6('c15s4',{choices:3,title:t('Le dodici copie','Twelve copies'),label:reading,
  record:{title:t('Quel che arriva alle porte','What reaches each door'),source:t('Einar · Lettura','Einar · Reading'),columns:[
   t('La versione breve conserva nomi e cifre.','The short version keeps names and sums.'),
   t('Le dodici copie distinguevano prove e ipotesi.','The twelve copies distinguished evidence from conjecture.'),
   t('Non sappiamo cosa abbiano letto gli aggressori.','We do not know what the attackers read.')]},
  pages:[
   {question:t('Scegli una copia da accompagnare. Le altre undici partono anche senza di te.','Choose one copy to accompany. The other eleven leave without you.'),
    draw:function(p,button){
     for(var i=0;i<12;i++){
      var x=214+i%6*215,y=317+130*Math.floor(i/6);
      if(i===p.choice*4)oval(x,y,79,73,'#ffd77555',gold,3);
      icon('lettera',x,y,143);
     }
     ['Una famiglia','Il cantiere','I rematori'].forEach(function(n,i){
      button('route'+i,caseL(n,['A family','The shipyard','The rowers'][i]),310+i*440,600,390,p.choice===i);
     });
    },
    tap:function(p,id){if(/^route[0-2]$/.test(id))p.choice=Number(id.slice(-1));},
    ready:function(p){return p.choice>=0;},
    reset:function(p){p.choice=-1;},
    prompt:t('Tre strade partono dal cortile. Il testo in testa porta la firma di Einar.','Three roads leave the yard. Einar signed the master text.'),
    hints:[t('Puoi seguire una sola strada alla volta.','Follow one route at a time.'),t('Ogni destinatario può rileggere una copia.','Each recipient can read a copy.'),t('Tocca una destinazione, poi segui la copia.','Choose a destination and follow the copy.')],confirm:t('Segui la copia','Follow the copy')},
   {title:t('Chi è arrivato prima?','Who got there first?'),question:t('Prima di leggere il foglio intero, raccogli le parole già in circolazione.','Before reading the entire sheet, gather the words already circulating.'),
    points:[
     [285,393,'carta',t('La copia','Full copy'),t('Tutti i nomi e gli importi. A margine, «documentato», «probabile», «irrisolto».','Names and amounts. In the margin, “documented”, “probable”, “unresolved”.')],
     [750,469,'lettera',t('La sintesi','Summary'),t('È arrivata prima della nostra copia. Restano nomi e importi. Nessun margine.','It arrived before our copy. Names and amounts remain. No margin.')],
     [1204,393,'penna',t('Le obiezioni','Objections'),t('La lettera non prova chi mandò l’uomo sull’isola. Questo inciso nella sintesi non c’è.','The letter does not prove who sent the man to the island. The summary leaves this out.')]],
    caption:function(p){return [
     t('La famiglia ha già sentito parlare di denaro. «Con che certezza?»','The family has already heard of the money. “How certain are they?”'),
     t('Il carpentiere recita i nomi prima ancora che io apra il foglio.','The carpenter lists the names before I even open my sheet.'),
     t('Il capovoga ricorda le cifre, ma le annotazioni gli sono nuove.','The head rower recalls the sums but has never heard the annotations.')][p.choice];},
    hints:[t('Cerca cosa legge il destinatario.','See what the recipient reads.'),t('Affianca la sintesi alla copia annotata.','Compare the summary to the annotated copy.'),t('Leggi anche le obiezioni.','Read the objections too.')]},
   {title:t('La parte che manca','The missing part'),question:t('Separa quanto hanno letto, quanto si è perso e quanto rimane da dimostrare.','Separate what they read from what was lost and what remains unproven.'),
    tokens:[
     ['moneta',t('Nomi e somme','Names and sums'),t('Sono gli stessi su entrambi i fogli.','Both sheets carry the same ones.'),0],
     ['penna',t('Gradi di certezza','Degrees of certainty'),t('«Probabile» compare in margine nella copia firmata.','“Probable” appears in the margin of the signed copy.'),1],
     ['sigillo',t('Il mandante sull’isola','Who sent the man'),t('Il silenzio della sintesi non risolve il dubbio dell’originale.','Silence in the summary cannot settle the original doubt.'),2]],
    to:[t('Su entrambe','Both versions'),t('Solo sull’originale','Original only'),t('Ancora ignoto','Still unknown')],
    hints:[t('Quali cautele ha sentito chi ti parla?','Which caveats has your listener heard?'),t('I numeri hanno viaggiato. Le riserve no.','Figures travelled. Caveats did not.'),t('Nomi su entrambe, cautele sull’originale, mandante ignoto.','Names on both, caveats on the original, sender unknown.')]}
  ]});
 trialDefine6('c16s4',{title:t('Due giorni dopo · Caithness','Two days later · Caithness'),label:t('Un altro testo','A different text'),pages:[{
  question:t('Quale riga dell’annuncio di Aila ha perso questa copia?','Which line of Aila’s notice did this copy lose?'),
  focusCount:3,draw:function(p,button){
    box(95,272,1310,156,17,'#f3e5c4','#9d6841',3);
    txt(caseL('«Einar non è più consigliere. È libero di lavorare.»','“Einar is no longer an adviser. He is free to work.”'),750,348,34,ink,'italic','center',1226);
    [caseL('Consiglio','The council'),caseL('Nessuna accusa','No charges'),caseL('Il lavoro','His work')].forEach(function(s,i){
     button('line'+i,s,308+442*i,573,410,p.focus===i);
    });
  },
  tap:function(p,id){if(/^line[0-2]$/.test(id))p.focus=Number(id.slice(-1));},
  ready:function(p){return p.focus>=0;},confirm:t('Accosta i testi','Compare texts'),
  check:function(p){if(p.focus!==1)return t('Quell’informazione si legge ancora sulla copia di Fionn.','That information is still in Fionn’s copy.');},
  caption:function(p){return [t('Einar non agisce più come consigliere.','Einar no longer serves as adviser.'),t('Nessuna accusa di tradimento, nessun bando.','No accusation of treason, no banishment.'),t('È libero di lavorare.','He is free to work.')][p.focus]||t('Le tre righe sono state lette in cortile. Fionn ne ritrova solo due.','Three lines were read in the yard. Fionn finds only two.');},
  hints:[t('La lettera è diversa dal resoconto di Einar.','This is a different text from Einar’s account.'),t('Che cosa temeva Yrsa?','What did Yrsa fear?'),t('Manca la seconda riga, quella che nega le accuse.','The second line is missing, the denial of any charges.')]
 }]});
})();
