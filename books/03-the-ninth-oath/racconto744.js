// III · Use the saved line position for every cut. Nothing is scheduled on a
// timer. Skipping and restoring a caption have no effect on travel or evidence.
;(function(){
  var t=casePhrase;
  plates6[3].to=2;plates6[4].to=1;
  function intro(ch,it,en){
    var c=storyData[ch];
    scenes[c.id].intro=c.intro='n>'+t(it,en)+'|'+c.intro;
  }
  function append(ch,i,it,en){
    storyData[ch].steps[i].after+='|n>'+t(it,en);
  }
  function replace(ch,i,j,it,en){
    var a=storyData[ch].steps[i],lines=a.after.split('|');
    lines[j]='n>'+t(it,en);a.after=lines.join('|');
  }

  intro(2,'Alla Casa delle Maree la lezione di voga è finita. Aila mi raggiunge a colazione e mi porta nel laboratorio.','Back at the House of Tides, the rowing lesson is over. Aila finds me at breakfast and leads me to the workroom.');
  storyData[2].intro=scenes.c02.intro=storyData[2].intro.split('|').slice(0,2).join('|')+'|n>'+t(
    'Ho lasciato la ciotola a metà. Sui panni Aila ha disposto osso, pietra, metallo, pergamena e un disegno.',
    'I left my bowl half full. Aila has laid bone, stone, metal, parchment and a drawing on the cloths.');
  append(3,0,'Il primo conto da verificare ci aspetta al porto. Einar mi accompagna alla nave di Westray.',
    'The first accounts to check are at the harbour. Einar walks with me to the ship from Westray.');
  intro(4,'Di ritorno dal porto cerco il conto dell’orzo. Trovo un foglio che nessuno dei due stava cercando.',
    'Back from the harbour, I look for the barley accounts. I find a page neither of us was looking for.');
  append(4,1,'Mi immagino la sala se dessimo la notizia durante il banchetto. Gli Arni a un tavolo, i parenti di Torvald all’altro.',
    'I picture the hall if we break the news at the feast. The Arni at one table, Torvald’s kin at the other.');
  append(4,4,'Le nozze passano senza incidenti. Il sacerdote torna. Al dodicesimo giorno portiamo la copia sigillata in sala.',
    'The wedding passes without incident. The priest returns. On the twelfth day we bring the sealed copy into the hall.');
  replace(4,5,0,'Dopo le deposizioni separate riuniamo i testimoni. Vola uno sgabello. Nessun coltello. Gli accordi sui pascoli reggono. La disputa continua.',
    'After the separate hearings we bring the witnesses together. A stool flies. No knives. The grazing agreements hold. The dispute goes on.');
  intro(6,'Il mattino seguente consegno la pagina ad Aila. Prima che possa parlare, una guardia ci chiama. Hanno fermato un capitano.',
    'Next morning I give Aila the page. Before I can speak, a guard calls us. They have stopped a captain.');
  append(7,2,'Nessuno mi chiede di restare. Torno al dormitorio a preparare la borsa.',
    'Nobody asks me to stay. I go back to the dormitory to pack.');
  append(7,4,'Dalla porta vedo Yrsa scendere i gradini della sala. Si ferma in cortile.',
    'From the doorway I see Yrsa coming down the hall steps. She stops in the yard.');
  intro(8,'Fionn deve rispondere di ciò che ha fatto. Runa ci aspetta nella sala del consiglio con i vecchi patti.',
    'Fionn must answer for what he did. Runa is waiting in the council chamber with the old agreements.');
  intro(9,'Mentre Fionn è lontano, all’archivio della Casa riapriamo gli appunti di Astrid.',
    'While Fionn is away we reopen Astrid’s notes in the archive at the House.');
  append(9,5,'Allo sbarco lasciamo Svan alla barca. Il sentiero si divide sotto il crinale.',
    'At the landing we leave Svan with the boat. The path forks below the ridge.');
  intro(10,'Dalla pietra al crocevia seguiamo il ramo che risale il ruscello. La foce nella baia è alle nostre spalle.',
    'At the standing stone we take the path upstream. The mouth of the other stream lies behind us in the bay.');
  append(10,5,'Avvolgiamo le tavolette senza separarle. Svan ci riporta alla Casa. La pergamena dovrà asciugare in archivio.',
    'We wrap the boards without separating them. Svan takes us back to the House. The parchment will have to dry in the archive.');
  intro(13,'Mentre Einar interroga Haldor, io conto i giorni che mi restano lontano dalla Casa.',
    'While Einar questions Haldor I count the days I have left away from the House.');
  append(13,2,'Seguo il denaro fino al magazzino. Torlak ha già lasciato il vicolo. Il registro è aperto sul tavolo.',
    'I follow the money to the warehouse. Torlak has already left the alley. The ledger lies open on the table.');
  append(13,3,'Mi fascio il braccio. Al molo una nave ha già calato la passerella. Devo salire con la lista prima che la ritirino.',
    'I bind my arm. At the quay a ship has lowered its gangplank. I must take the list aboard before they draw it in.');
  append(14,0,'Leif corre al cancello. Io resto con Yrsa. Per i bambini ci serve una seconda uscita. Sul barile c’è un pezzo di carbone.',
    'Leif runs to the gate. I stay with Yrsa. We need a second way out for the children. There is charcoal on the barrel.');
  append(14,2,'Raggiungo la dispensa con Yrsa. La porta è ancora bloccata. La scala le passa accanto.',
    'I reach the pantry with Yrsa. The door is still stuck. The stairs run beside it.');
  append(14,4,'Halli si è nascosto accanto a una botte. Una crepa nel pavimento arriva fino alla soglia. Gli faccio segno di seguirla.',
    'Halli has hidden beside a barrel. A crack runs along the floor to the threshold. I point it out to him.');
  replace(15,3,0,'Le guardie tengono aperto il cancello nord. Esce anche l’ultimo bambino.',
    'The guards hold the north gate open. The last child makes it out.');
  append(15,3,'All’alba scendo al porto. Svan mi dà tre nomi. Aslak. Brand. Tovi. Sua madre mi aspetta fra le rovine.',
    'At dawn I go down to the harbour. Svan gives me three names. Aslak. Brand. Tovi. His mother is waiting in the ruins.');
  append(15,4,'La lascio andare. Sul molo, accanto ai resoconti, Einar ha posato una tavoletta.',
    'I let her go. On the quay Einar has set down a tablet beside the reports.');
  intro(17,'Portiamo i risultati all’assemblea delle isole. C’è ancora da decidere quali pagine leggere davanti a tutti.',
    'We bring our findings to the island assembly. We still have to decide which pages to read in public.');
  intro(18,'Dopo il Thing torniamo alla Casa. Otryg ha già alzato le prime travi del nuovo dormitorio.',
    'After the Thing we return to the House. Otryg has already raised the first beams of the new dormitory.');
  append(18,2,'Prima di scendere al porto, Aila mi chiama. Ha lasciato una tavoletta sulla coperta, a sinistra.',
    'Before we go down to the harbour Aila calls me over. She left a tablet on the blanket to the left.');
  append(18,3,'Scendo al molo con Sigurd. La vela verde di Niall si gonfia. Fionn è rimasto a terra.',
    'I walk down to the quay with Sigurd. Niall’s green sail fills. Fionn has stayed ashore.');
  append(18,3,'Fionn si avvia verso la sala. Da qui voglio vedere Niall prendere il largo.',
    'Fionn sets off for the hall. From here I want to watch Niall sail away.');
  append(18,4,'Più tardi, al molo, restiamo soli io e Sigurd.',
    'Later, Sigurd and I are alone on the quay.');

  var drawBefore=storyDraw6;
  function plate(id,top){
    box(0,0,1500,1000,0,'#071926');
    draw('img',id+'744',0,0,1500,750,0,top===undefined?75:top,900,450);
    box(0,750,1500,3,0,gold);return true;
  }
  function castAt(bg,party){
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);draw('move',0,-209);
    scenePic(bg);
    party.forEach(function(a){
      var x=a[1],y=a[2],ht=a[3];
      if(a[0]==='leif'){
        // Leif shares his full-length portrait with Books I and IV.
        oval(x,y,91,15,'#030d17a6');
        draw('img','adulti',x-ht*.324,y-ht,ht*.648,ht,106,0,329,508);
      }else actBody(a[0],x,y,ht,a[4],0,false,U.talk.lines[U.talk.index][0]===a[0],actorSeed(a[0]),false);
    });
    draw('restore');box(0,750,1500,3,0,gold);return true;
  }
  var still={
    c00s2:'distesa',c00s4:'misura',c01:'halli',c01s4:'timoniere',
    c02s0:'solchi',c03s0:null,c04:'birra',c04s0:'birra',c05s2:'cambio',
    c06s2:'lettere',c06s3:'lettere',c08s0:'custodia',c08x0:'custodia',
    c09s2:'direzioni',c09s4:'orcadi',c11s0:'fascicolo',c11s1:'fascicolo',
    c12s4:'fuga',c16s1:'fili',c16s2:'fili',c16s3:'fili',
    c18s1:'gesso',c19s2:'oriente',c19s3:'oriente',c19s4:'oriente'
  };
  storyDraw6=function(){
    var d=U.talk;if(!d)return drawBefore();
    var k=d.step74||d.storyKey6,j=d.index;
    if(!k&&episode().intro===d.lines.map(function(l){return l.join('>');}).join('|'))k=S.id;
    if(still[k])return plate(still[k],k==='c04'||k==='c04s0'?135:k==='c01'||k==='c01s4'?21:75);
    if(k==='c01s2'&&j===3||k==='c01s3'&&j===1)return plate('timoniere',29);
    if(k==='c02s1')return plate('impronta',2);
    if(k==='c02s5'&&j===1)return plate('lettiga',26);
    if(k==='c03s0')return j?plate('westray'):castAt('reggenza744',[['runa',495,881,414,1],['sigurd',797,919,415,-1],['einar',1035,886,392,-1]]);
    if(k==='c04s1'&&j===1)return plate('nozze');
    if(k==='c04s5'&&j===0)return plate('testimoni');
    if(k==='c04x0')return !j?plate('birra',49):castAt('sala',[['einar',468,908,397,1],['yrsa',756,896,395,-1]]);
    if(k==='c06'&&j===1)return castAt('stanza',[['einar',250,885,393,1],['sigurd',546,907,417,1],['fionn',894,891,401,-1],['aila',1137,895,396,-1]]);
    if(k==='c06s5'&&j===2)return castAt('sala',[['yrsa',235,891,413,1],['einar',845,875,401,-1],['aila',1100,900,413,-1],['fionn',1335,887,393,-1]]);
    if(k==='c07s2'&&j<2)return castAt('sala',[['aila',328,904,402,1],['fionn',766,913,402,-1],['einar',1044,880,397,-1],['yrsa',1320,864,378,-1]]);
    if(k==='c07s5'&&S.trials6&&S.trials6.c07s5){
      if(S.trials6.c07s5.focus===1)return castAt('cortile',[['fionn',422,905,479,1],['yrsa',1029,892,459,-1]]);
      draw('img','soglia75',0,0,1500,750);
      box(0,750,1500,250,0,'#071926');box(0,750,1500,3,0,gold);return true;
    }
    if(k==='c09s3')return plate(j===2?'orcadi':'direzioni');
    if(k==='c09s5'&&j>0)return j===1?castAt('porto',[['svan',306,872,417,1],['einar',572,899,422,1],['aila',917,894,403,-1],['yrsa',1195,882,398,-1]]):plate('sbarco');
    if(k==='c10')return plate(j?'calcare':'crocevia',41);
    if(k==='c10s5'&&j===4)return plate('sbarco');
    if(k==='c11s4'){
      // Keep both faces and the parchment above the two-line caption.
      box(0,0,1500,1000,0,'#071926');
      draw('img','giuramento75',0,0,1500,750,0,26,1536,768);
      box(0,750,1500,3,0,gold);return true;
    }
    if(k==='c13s0')return castAt('luogo6d',[['fionn',465,915,418,1],['torlak',994,902,461,-1]]);
    if(k==='c13s2')return plate(j?'deposito':'retro');
    if(k==='c13s3'&&!j)return plate('deposito');
    if(k==='c14'){
      if(!j)return plate('incendio',23);
      if(j===1)return plate('assalto',65);
      return castAt('incendio744',[['runa',431,916,536,1],['einar',757,919,515,-1],['sigurd',1100,901,522,-1]]);
    }
    if(k==='c14s0'&&j<2)return castAt('nord744',[['leif',921,897,424,-1],['sigurd',561,919,418,1]]);
    if(k==='c14s4'&&j===2)return castAt('porta74',[['yrsa',1073,921,501,-1],['halli',382,926,365,1]]);
    if(k==='c14s4'&&j===3)return plate('botte');
    if(k==='c14s5')return plate('vedetta',12);
    if(k==='c15s3')return j?plate('verbale'):plate('uscita');
    if(k==='c15s4'&&j===3)return plate('verbale');
    if(k==='c18')return plate(j?'nastro':'ricostruzione');
    if(k==='c18s3'&&!j)return castAt('ricostruzione744',[['aila',537,932,592,1],['einar',996,917,579,-1]]);
    if(k==='c18s3'&&j===2)return castAt('irlandese744',[['fionn',297,927,508,-1],['einar',658,916,506,1],['sigurd',1042,918,536,-1]]);
    if(k==='c18s4'&&j===2)return castAt('irlandese744',[['einar',519,927,509,1],['sigurd',957,917,526,-1]]);
    return drawBefore();
  };
})();
