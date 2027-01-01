// Only the character's own notes travel to the other desk. The transcript
// remains a separate reading archive for the player, with no citation action.
(function(){
 function evidence(key,it,en,witnesses){
  var rows=it.map(function(t,i){return [t,en[i]];});
  caseFiles[key]={title:rows[0],source:rows[1],columns:rows.slice(2),present:witnesses||[]};
 }
 evidence('ferita6',['La spada di legno','Fatto · Cortile','Sigurd ha perso il controllo del colpo.','Torsten ha fermato l’assalto.','Posso dargli il tempo di parlare.'],
 ['The wooden sword','Fact · Yard','Sigurd lost control of the stroke.','Torsten stopped the bout.','I can give him time to speak.'],['sigurd','torsten','aila']);
 evidence('stuoia6',['Sotto il banco','Fatto · Prua','Due sacchi col marchio della nave.','Sigurd conta un sacco al giorno.','Si aggiungono ai sei visibili sul ponte.'],
 ['Under the seat','Fact · Bow','Two sacks bearing the ship’s mark.','Sigurd counts one sack per day.','Add them to the six visible sacks.']);
 evidence('registro6',['Le scorte','Conto · Magazzino','Due a prua, sei in vista, quattro a terra.','Un sacco al giorno per tutti.','Le riserve a terra non viaggiano.'],
 ['Provisions','Tally · Stores','Two forward, six visible, four ashore.','One sack per day for the crew.','Supplies ashore do not travel.']);
 evidence('tempo',['La domanda di Runa','Voce · Archivio','Runa ha nominato Lucius.','Mi ha chiesto se Astrid lo conoscesse.','È un nome che ora mi aspetto di sentire.'],
 ['Runa’s question','Account · Archive','Runa mentioned Lucius.','She asked whether Astrid knew him.','It is a name I now expect to hear.'],['runa']);
 evidence('segno6',['Il lato della torcia','Eco · Corridoio','Una luce taglia lo stipite a destra.','Aila mi ha visto fermarmi.','Non so chi corresse.'],
 ['The torch side','Echo · Passage','Light cuts across the right jamb.','Aila saw me stop.','I cannot tell who ran.'],['aila']);
 evidence('paura',['Uscire','Eco · Arco','Mi è rimasta addosso la fretta.','Sigurd mi ha afferrato i polsi.','La sensazione non indica una via.'],
 ['Get out','Echo · Arch','I still feel that urgency.','Sigurd held my wrists.','A feeling is not a map.'],['aila','sigurd','yrsa','fionn']);
 evidence('misura6',['Due estremi fissi','Misura · Corridoio','Stipite e spigolo. Undici passi dentro.','Sigurd ne ha contati almeno quattordici fuori.','Cosa occupa i tre passi di scarto?'],
 ['Fixed points','Measure · Passage','Jamb to corner. Eleven paces inside.','Sigurd counted at least fourteen outside.','What occupies the extra three paces?'],['aila','sigurd']);
 evidence('v6Laugh',['La risata di Sigurd','Fatto · Baia','Eravamo in tre con Magnus.','Sigurd ha riso quando si vedeva la baia.','Ridere di sollievo è diverso da sfidare il vento.'],
 ['Sigurd’s laugh','Fact · Bay','There were three of us with Magnus.','Sigurd laughed once we saw the bay.','Relief is different from defiance.'],['aila','sigurd','magnus']);
 evidence('v7Hall',['La strofa di Yrsa','Canto · Sala','La sala ripete il verso di Yrsa.','La risata arriva nella nebbia.','Di chi è il ricordo che mi rimarrà?'],
 ['Yrsa’s verse','Song · Hall','The hall echoes Yrsa’s verse.','The laugh comes in the fog.','Whose memory will stay with me?'],['yrsa','sigurd','fionn','haldor']);
 evidence('p7sguardo',['La moneta','Ricordo · Sala','Sigurd cercava il padre con lo sguardo.','Haldor lo premiò a otto anni.','Quanto conta vincere davanti a lui?'],
 ['The coin','Memory · Hall','Sigurd looked at his father.','Haldor rewarded him at eight.','How much does winning in front of him matter?'],['sigurd']);
 evidence('p9lucius',['Il pezzo spezzato','Lettera · Archivio','Il nome di Lucius è leggibile qui.','Muirenn raccomanda di non rispondere per lettera.','Chi poteva intercettare il foglio?'],
 ['The broken piece','Letter · Archive','The name Lucius is legible here.','Muirenn advises against a written reply.','Who might intercept it?'],['aila']);
 evidence('i_nicchia',['La lana','Fatto · Nicchia','Yrsa ha trovato il filo nel muro norreno.','Mi ricorda il mantello di Astrid.','Dove ha avuto origine?'],
 ['The wool','Fact · Niche','Yrsa found the thread in the Norse wall.','It reminds me of Astrid’s cloak.','Where did it come from?'],['yrsa','aila']);
 evidence('i_qui',['La mano bassa','Eco · Tumulo','Mano in basso. Calore a sinistra. «…man…»','Sigurd ha dovuto ricordarmi di contare anche me.','Non ho visto fiamme.'],
 ['The low hand','Echo · Mound','Hand low. Heat on my left. “…man…”','Sigurd had to remind me to count myself.','I saw no flames.'],['sigurd','yrsa','aila','fionn']);
 evidence('i_taglio',['La lastra','Fatto · Tumulo','Portando la luce in basso il bordo è pulito.','L’ombra mostrava il modo di guardare.','Qualcuno può averla spostata da poco.'],
 ['The slab','Fact · Mound','Low light reveals a clean edge.','The shadow showed the angle to use.','Someone may have moved it recently.'],['aila','sigurd','fionn','yrsa']);
 evidence('i_morto',['Arvid','Fatto · Insenatura','Sigurd mi ha salvato. Un uomo è morto.','Nessuno vedeva la scena dallo stesso punto.','Chi gli aveva detto il mio nome?'],
 ['Arvid','Fact · Inlet','Sigurd saved me. A man died.','We each had a different view.','Who had told him my name?'],['sigurd','fionn','yrsa','aila']);
 evidence('i_confronto',['Il mantello','Testimonianza · Runa','Il bordo della stoffa è simile.','Runa ricorda il mantello di Astrid.','La somiglianza non identifica chi lo portava.'],
 ['The cloak','Witness · Runa','The border is similar.','Runa remembers Astrid’s cloak.','Similarity cannot identify the wearer.'],['runa']);
 evidence('mandato',['La rete del mercante','Registro · Consiglio','La Casa aveva contratti con il mercante.','Il mercante pagava il capitano. Arvid lavorava per lui.','Chi ha dato l’incarico?'],
 ['The merchant’s ties','Ledger · Council','The House had contracts with the merchant.','He paid the captain. Arvid worked for the captain.','Who gave the order?'],['runa','aila']);
 evidence('costo',['Il compenso','Testimonianza · Consiglio','Arvid lascia due bambini.','Haldor ha disposto un doppio compenso tramite Eirik.','È una decisione successiva alla morte.'],
 ['Compensation','Witness · Council','Arvid left two children.','Haldor ordered double compensation through Eirik.','A decision taken after the death.'],['haldor','leif','runa']);
 evidence('p16Debito',['Il silenzio di Halli','Testimonianza · Infermeria','La passerella era bagnata.','Il padre di Halli ha un debito con lo jarl.','Perché avrebbe paura di accusare Sigurd?'],
 ['Halli’s silence','Witness · Sickroom','The walkway was wet.','Halli’s father owes the jarl a ship.','Why might he fear accusing Sigurd?'],['halli','sigurd']);
 evidence('regola',['Il patto dei cinque','Accordo · Muro','Prima dichiaro cosa mi aspetto.','Se rischiamo, nessuno va da solo.','Racconto subito ciò che ho percepito. Le ipotesi vengono dopo.'],
 ['Our oath','Agreement · Sea wall','First I say what I expect.','If there is danger, no one goes alone.','I tell what I sensed at once. Guesses come later.'],['sigurd','yrsa','aila','fionn']);
 evidence('spessore',['Il conto del muratore','Documento · Camera','Una corda con i nodi conferma lo scarto.','Settant’anni fa tre uomini chiusero un passaggio.','Dobbiamo trovare il tratto cavo.'],
 ['The mason’s bill','Document · Chamber','A knotted rope confirms the gap.','Three men closed a passage seventy years ago.','We must look for the hollow section.'],['aila','sigurd','yrsa','fionn']);
 evidence('p18Pallore',['Il volto di Runa','Fatto · Uscita','Runa è impallidita sentendo il nome Lucius.','Tutti e cinque l’abbiamo vista.','Haldor non era presente.'],
 ['Runa’s face','Fact · Exit','Runa went pale at the name Lucius.','All five of us saw her.','Haldor was not present.'],['aila','fionn','sigurd','yrsa','runa']);
 var add=caseRecord,all=caseRecords,baseTalk=caseListeners,basePage=journal,baseControls=caseControls,
     prevClick=caseClick,prevPanel=casePanel,baseCite=caseCite;
 caseRecords=function(){
   var rows=all();return heroId()==='fionn'?rows.filter(function(r){return r.key!=='i_leif'&&r.heard.includes('fionn');}):rows;
 };
 caseRecord=function(k){
   add(k);
   var data=caseFiles[k],r=data&&caseEntry(k);
   if(r&&data.present&&!restoringChoice)data.present.forEach(function(a){caseWitness(r,a);});
 };
 caseListeners=function(){
   var r=U.panel==='inquiry'&&caseRecords()[U.caseIndex];
   return r&&r.key==='i_leif'?[]:baseTalk();
 };
 caseCite=function(r,id){if(r.key!=='i_leif')baseCite(r,id);};
 journal=function(){
   if(heroId()!=='fionn')return basePage();
   var notes=S.notes;
   try{
    S.notes=caseRecords().map(function(r){var e=caseFiles[r.key];return caseValue(e.title)+' · '+caseValue(e.columns[0]);});
    basePage();
   }finally{S.notes=notes;}
 };
 var notesCount=bookCount;
 bookCount=function(){return heroId()==='fionn'?1+Math.ceil(bio.length/5)+Math.max(1,Math.ceil(caseRecords().length/5)):notesCount();};
 caseControls=function(){
   baseControls();
   if(U.page===0&&caseRecords().length)ribbon('pair6:open',caseL('Confronta','Compare'),1158,700,269,74);
 };
 var pairs={
  'registro6/stuoia6':['Le stesse due razioni figurano nel conto e sotto il banco. Non vanno sommate due volte.','The same two rations are listed and under the seat. Count them only once.'],
  'p6rotta/v7Hall':['La strofa sposta la risata. Prima è tornata visibile la baia. Poi Sigurd ha riso.','The song moves the laugh. First the bay came into view, and then Sigurd laughed.'],
  'v6Laugh/v7Hall':['Yrsa ne fa una sfida al vento. Sigurd ha riso quando la paura era già passata.','Yrsa makes it sound like defiance. Sigurd laughed when the fear had passed.'],
  'i_confronto/i_nicchia':['Il bordo è compatibile. Rimane da spiegare come la lana sia finita nel muro norreno.','The edging matches. How the wool reached the Norse wall remains open.'],
  'i_qui/i_taglio':['La postura dell’Eco suggerisce dove mettere il lume. Il bordo pulito si vede anche adesso.','The Echo’s posture showed where to hold the lamp. The clean edge is visible now.'],
  'costo/mandato':['Eirik paga dopo la morte di Arvid. I contratti da soli non dimostrano un ordine di Haldor.','Eirik pays after Arvid’s death. Contracts alone cannot establish an order from Haldor.'],
  'i_morto/mandato':['Il capitano poteva incaricare Arvid. Chi gli ha dato il nome di Einar?','The captain could have hired Arvid. Who gave him Einar’s name?'],
  'misura6/spessore':['Tre passi, due metodi di misura. Il conto antico spiega perché il vuoto è rimasto.','Three paces, two methods. An old bill explains why the space remained.'],
  'p9lucius/tempo':['Conoscevo il nome prima di trovarlo scritto. Potrei completarlo anche se mancasse.','I knew the name before seeing it written. I might supply it even if missing.'],
  'i_qui/regola':['Calore è una sensazione. Incendio è un’ipotesi da verificare.','Heat is a sensation. A fire is an inference to test.'],
  'p18Pallore/regola':['Scrivere soltanto la reazione di chi era presente. Nessuno ha visto lo jarl.','Record only the reaction of someone present. Nobody saw the jarl.']
 };
 function pins(){
   var a=f('pair6_'+heroId());return Array.isArray(a)?a.filter(function(k){return typeof k==='string'&&caseEntry(k);}).slice(0,2):[];
 }
 function compare(){
  paper();var rows=caseRecords(),a=pins(),offset=U.compare6||0;
  txt(caseL('Due pagine a confronto','Two pages side by side'),729,160,40,ink,'book');
  rows.slice(offset,offset+4).forEach(function(r,i){
   var k=r.key; ribbon('pair6:'+k,caseValue(caseFiles[k].title),330+i*278,249,262,68,a.includes(k));
  });
  if(offset>0)ribbon('pair6:prev','‹',225,353,82,73);
  if(offset+4<rows.length)ribbon('pair6:next','›',1268,353,82,73);
  [0,1].forEach(function(i){
    var r=caseEntry(a[i]),x=512+i*472;
    box(x-222,315,444,299,14,'#f8f2d594','#87643c',2);
    if(!r)return txt(caseL('Scegli una scheda','Pick a card'),x,467,29,ink,'italic','center',402);
    var e=caseFiles[r.key];
    txt(caseValue(e.title),x,355,32,'#75401f','book','center',406);
    txt(caseValue(e.source),x,398,23,ink,'italic','center',410);
    caseLines(e.columns[0],x,459,29,25,398,'#1b6359');caseLines(e.columns[1],x,554,29,24,398,'#793621');
  });
  if(a.length===2)caseLines(pairs[a.slice().sort().join('/')]||['Due osservazioni. Qualcuno era presente in entrambi i momenti?','Two observations. Was anyone present at both moments?'],750,684,65,28,1025);
  else caseLines(['Tocca due schede. Puoi cambiare pagina senza perdere la prima.','Tap two cards. The first stays when you move to another page.'],750,684,69,26,980);
  ribbon('pair6:swap',caseL('Inverti','Swap'),337,814,267,71);
  ribbon('pair6:clear',caseL('Separa','Unlink'),637,814,267,71);
  if(f('regola'))ribbon('pair6:oath',caseL('Il patto','The oath'),1024,814,372,71,true);
 }
 function oathPage(){
   paper();txt(caseL('Il patto dei cinque','The oath of the five'),750,169,46,ink,'book');
   var pending=caseL('…','…');
   var before=f('p18Nome')?'Lucius':f('p18Madre')?'Astrid':f('p18Paura')?caseL('Temo di completare il nome.','I fear I might complete the name.'):pending;
   var heard=f('p18Quinto')?caseL('Due parole spezzate. Una figura seduta.','Two broken words. A seated figure.'):pending;
   var check=f('p18Lacuna')?caseL('Una lacuna. Runa aveva già detto il nome.','A gap. Runa had already spoken the name.'):f('p18Lucius')?caseL('Forse Lucius. Un’ipotesi.','Possibly Lucius. A guess.'):pending;
   [[caseL('Prima del contatto','Before contact'),before],[caseL('Al ritorno','On returning'),heard],[caseL('Verifica','Check'),check]].forEach(function(row,i){
    var y=301+150*i;txt(row[0],274,y,29,'#84472b','book','left',890);txt(row[1],277,y+54,32,ink,'normal','left',957);
   });
   ribbon('pair6:open',caseL('Confronta','Compare'),750,807,389,78,true);
 }
 casePanel=function(){if(U.caseView==='pair6')return compare();if(U.caseView==='oath6')return oathPage();prevPanel();};
 caseClick=function(id){
   if(!id||!id.startsWith('pair6:'))return prevClick(id);
   var key=id.slice(6),a=pins();
   if(key==='open'){caseOpen();U.caseView='pair6';U.compare6=Math.floor((caseRecords().length-1)/4)*4;}
   else if(key==='oath'&&f('regola'))U.caseView='oath6';
   else if(key==='prev'||key==='next')U.compare6=clamp(U.compare6+(key==='next'?4:-4),0,Math.floor((caseRecords().length-1)/4)*4);
   else {
    if(key==='swap')a.reverse();
    else if(key==='clear')a=[];
    else if(caseEntry(key))a=a.includes(key)?a.filter(function(k){return k!==key;}):a.slice(-1).concat(key);
    S.flags['pair6_'+heroId()]=a;save();
   }
   return true;
 };
})();
