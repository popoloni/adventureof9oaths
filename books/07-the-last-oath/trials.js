(function(){
 var t=function(it,en){return [it,en];};
 var market=t('Kirkwall · Terzo mattino','Kirkwall · Third morning');
 trialDefine6('c09s1',{title:t('Prima dell’attracco','Before the landing'),label:market,pages:[{
  question:t('Per quale strada le nove parole possono aver preceduto la nave?','By what road could the nine words have beaten the ship?'),
  points:[
   [257,416,'carta',t('La porta','The door'),t('Il ritaglio era affisso quando ho aperto il magazzino.','The clipping was posted when I opened the warehouse.')],
   [766,373,'water',t('Il traghetto','The ferry'),t('Con questa marea, almeno mezza giornata da Rousay. Lo scafo è ancora al largo.','At least half a day from Rousay on this tide. The boat is still offshore.')],
   [1230,462,'horse',t('Finstown','Finstown'),t('Cambio di cavallo lungo la strada. Quel messaggero poteva essere al mercato prima di noi.','A fresh horse along the road. That messenger could have reached the market before us.')]],
  hints:[t('Il traghetto era già arrivato?','Had the ferry already landed?'),t('Osserva la porta, poi la costa.','Look at the door, then the coast.'),t('Controlla anche il cambio dei cavalli a Finstown.','Check the change of horses at Finstown too.')],confirm:t('Apri la carta','Open the map')
 }]});
 var copies=[t('Il mercante','The merchant'),t('Edric · La sintesi','Edric · Summary'),t('Il ritaglio','The clipping'),t('Canonico di Hexham','Canon of Hexham'),'Caithness'];
 var proof=[t('L’involto del mercante è arrivato dal canonico.','The merchant’s parcel came from the canon.'),
            t('Edric scrive al fratello. È la sua sintesi, non la lettera di Haldor.','Edric writes to his brother. This is his summary, not Haldor’s letter.'),
            t('Il ritaglio è già appeso sulla porta a Kirkwall.','The clipping is already on the door in Kirkwall.'),
            t('A Hexham il canonico ricopia la sintesi ricevuta dal fratello.','At Hexham the canon copies the summary received from his brother.'),
            t('La versione del mercante arriva in Caithness prima di passare alle isole.','The merchant’s version reaches Caithness before passing to the islands.')];
 var route=[1,3,0,4,2],counts=[112,86,64,37,9];
 trialDefine6('c10s4',{title:t('La parola di Aila','Aila’s word'),label:t('Fionn · I passaggi','Fionn · Transfers'),
  record:{title:t('Cinque passaggi','Five stages'),source:t('Fionn · Copie','Fionn · Copies'),columns:[
   t('Da 112 parole a 86, 64, 37 e infine nove.','From 112 words to 86, 64, 37 and finally nine.'),
   t('«Consolidato» compare sulla copia di lavoro e nella variante lunga.','“Consolidated” appears in the working copy and the long variant.'),
   t('Edric ha diffuso la sintesi. La frase più breve è passata per altre mani.','Edric sent the summary. Other hands shaped the shortest version.')]},
  pages:[
  {question:t('Seleziona i due testi in cui compare «consolidato».','Select the two texts containing “consolidated”.'),
   sites:4,draw:function(p,button){
    [caseL('Variante del mercato','Market variant'),caseL('Lettera di Haldor','Haldor’s letter'),caseL('Copia di lavoro','Working copy'),caseL('Nove parole','Nine words')].forEach(function(word,i){
     var x=451+600*(i%2),y=348+240*Math.floor(i/2);
     icon('lettera',x-214,y-15,137);
     button('word'+i,word,x+63,y-15,406,!!(p.seen&(1<<i)));
     txt([caseL('«Aveva consolidato gli accordi»','“Had consolidated the agreements”'),caseL('Haldor dubita dell’antichità del Nono.','Haldor questions the age of the Ninth.'),caseL('Rinnovo annotato come «consolidato».','Renewal noted as “consolidated”.'),caseL('«Haldor sapeva del falso Giuramento…»','“Haldor knew of the false Oath…”')][i],x,y+69,29,cream,'italic','center',554);
    });
   },
   tap:function(p,id){if(/^word[0-3]$/.test(id))p.seen^=1<<Number(id.slice(-1));},
   ready:function(p){return !!p.seen;},
   prompt:t('Confronta anche il ritaglio con la variante più lunga.','Compare the clipping against the longer variant too.'),
   check:function(p){if(p.seen!==5)return t('Un rinnovo non è il primo accordo. Rileggi le parole precise che ha scelto Aila.','A renewal is not the first agreement. Reread Aila’s exact choice of words.');},
   hints:[t('Confronta il testo affisso con quello ascoltato al mercato.','Compare the posted text with the market version.'),t('La lettera di Haldor non usa quel verbo.','Haldor’s letter does not use this verb.'),t('Abbina la variante lunga alla copia di lavoro.','Pair the longer variant with the working copy.')],confirm:t('Segui le copie','Trace the copies')},
  {title:t('Da centododici a nove','From 112 to nine'),question:t('Ricostruisci i passaggi in ordine. Il conteggio si apre a ogni consegna.','Rebuild the chain in order. Each delivery reveals a word count.'),
   sites:5,order:route,draw:function(p,button){
    copies.forEach(function(label,i){
      var x=i<3?284+i*467:511+(i-3)*478;
      button('copy'+i,label,x,i<3?320:454,437,!!(p.seen&(1<<i)));
    });
    line([263,599,1239,599],cream,4);
    route.forEach(function(idx,i){
     var x=262+244*i,known=p.seen&(1<<idx);
     oval(x,599,53,53,known?gold:ink,cream,2);
     txt(known?String(counts[i]):'?',x,599,35,known?ink:gold,'book');
    });
   },
   tap:function(p,id){
    if(!/^copy[0-4]$/.test(id))return;
    var n=Number(id.slice(-1));
    if(n===route[p.focus+1]){p.focus++;p.seen|=1<<n;}
    return proof[n];
   },
   ready:function(p){return p.seen===31;},
   prompt:t('Chi ha inviato la prima sintesi? Le ricevute chiariscono i passaggi successivi.','Who sent the first summary? Receipts identify the next transfers.'),
   hints:[t('A chi ha scritto Edric?','Who received Edric’s letter?'),t('Il canonico precede il mercante. Prima delle isole si passa dal Caithness.','The canon precedes the merchant. Caithness comes before the islands.'),t('Edric, Hexham, mercante, Caithness, ritaglio.','Edric, Hexham, merchant, Caithness, clipping.')],confirm:t('Riferisci a Fionn','Tell Fionn')}
  ]});
 var sign=storyData[19].steps.find(function(a){return a.flag==='c19s3';});
 sign.goal=sign.label=casePhrase('Il ragazzo e il carbone','The boy and the charcoal');
 sign.hint=casePhrase('Puoi guardare il disegno o restare ad ascoltare.','You can examine the drawing or keep listening.');
 trialDefine6('c19s3',{title:t('Il posto sul muretto','Room on the wall'),label:t('Il porto','The harbour'),
  alternative:'n>'+casePhrase('Il carbone grattava la pietra. Einar rimase ad ascoltare il ragazzo più grande.','Charcoal scratched on stone. Einar kept listening to the older boy.'),
  pages:[{
   question:t('Il più piccolo disegna sulla pietra. L’altro è ancora a metà della storia.','The younger boy draws on stone. The other is only halfway through his story.'),
   focusCount:2,look:true,draw:function(p,button){
    if(p.focus===1){
     box(129,303,1242,217,25,'#aba293','#706963',4);
     for(var i=0;i<9;i++){
      var x=237+127*i,s=i===2||i===6?-1:1;
      line([x-33*s,459,x-18*s,353,x+25*s,415,x-10*s,431],ink,7);
      if(i===7)line([x-31,381,x+32,458,x+38,353],ink,6);
     }
    }else icon('penna',750,390,207);
    button('look',p.focus===1?caseL('Riguarda il segno','Look again'):caseL('Osserva il disegno','Look at the drawing'),750,596,463,false);
   },
   tap:function(p,id){if(id==='look')p.focus=1;},
   ready:function(p){return p.focus===1;},
   caption:function(p){return p.focus===1?t('Due rovesciati. Uno sconosciuto. La parete del porto può aspettare.','Two reversed. One unknown. The harbour wall can wait.'):t('Mi basta voltarmi per chiedergli dove l’ha visto.','I need only turn to ask where he saw it.');},
   hints:[t('Il ragazzo ha ancora qualcosa da dire.','The boy has more to say.'),t('Il disegno può aspettare.','The drawing can wait.'),t('Scegli di ascoltare adesso o dopo aver guardato.','Listen now or after taking a look.')],
   offer:t('Resta ad ascoltare','Keep listening'),confirm:t('Torna al racconto','Back to the story')
  }]});
})();
