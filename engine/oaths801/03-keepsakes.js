// Special pocket. The bearer keeps the object even if the player changes
// viewpoint. Inventory packing and case history use the same action flags.
(function(A){
 var rows={
  2:['La fibbia del messo~The messenger’s buckle','cera',
   ['c02s1','Runa · Per riconoscerla, cosa imprimi nella cera?~Runa · What will you press into the wax to recognise it again?','Le impronte dei ferri~The horseshoe prints','La fila dei nove sul bronzo~The row of nine on the bronze',1,'Nove sul bronzo. Il settimo è capovolto.~Nine on bronze. The seventh is upside down.'],
   ['c12s1','Aila · Accosta la cera alla quarta copia. Quale dettaglio può cambiare se giri il foglio?~Aila · Put the wax beside the fourth copy. What can change if you turn the sheet?','Il verso del settimo~The way the seventh faces','Quanti segni ci sono~How many signs there are',0,'La cera conserva il verso della fibbia.~The wax preserves the orientation on the buckle.'],
   ['c16s0','Sigurd · Riapro la cera. Lucius avvolge un’altra fibbia. Cosa tengo distinto?~Sigurd · I unfold the wax. Lucius wraps another buckle. What must I keep separate?','I due proprietari~The two owners','Un solo proprietario~One owner',0,'Il bronzo da solo non dà un nome al messo.~Bronze alone cannot name the messenger.']],
  3:['Il Nono · Copia della Casa~The Ninth · House copy','carta',
   ['c11s2','Quali parole ricopio a margine?~Which words do I copy into the margin?','Finché il Custode giudichi~Until the Custodian judges','Finché depongono le armi~Until they lay down arms',0,'Il giudizio spetta al Custode.~The Custodian decides.'],
   ['c16s3','Aila · Quale mano assomiglia alla nostra per il potere che concede?~Aila · Which hand resembles ours in the power it grants?','La prima~The first','La terza~The third',1,'Alla fine è un uomo a giudicare il rischio.~In the end a man judges the risk.'],
   ['c17s0','Rendo conto della modifica. Quali parole allego?~I account for the change. Which wording do I attach?','Solo il testo corretto~Only the corrected text','Anche la versione sostituita~The superseded version too',1,'Le due lezioni viaggiano insieme.~Both readings travel together.']],
  4:['La metà salvata da Yue~Yue’s surviving half','mappa',
   ['c00s3','Dove fermerà il pennello Yue?~Where will Yue stop her brush?','Al margine bruciato~At the burnt edge','Dopo il nono segno~After the ninth mark',0,'Quattro segni e il bianco.~Four marks and blank paper.'],
   ['c08s4','Come confrontare le distanze con la metà di Yue?~How can the distances be checked against Yue’s half?','Un solo righello per tutto~One ruler throughout','Verificare prima le scale~Check the scales first',1,'La scala varia da un tratto all’altro.~Scale varies from stretch to stretch.'],
   ['c15s0','Che cosa segnare oltre il bordo della copia?~What belongs beyond the edge of the copy?','Il tratto mancante come misura~The lost stretch as a measurement','Una lacuna~A gap',1,'Il bianco resta visibile.~The blank remains visible.']],
  5:['I quarantacinque giorni~The forty-five days','cera',
   ['c12s4','Runa · Incidi la scadenza per chi ascolta.~Runa · Cut the deadline into the wax for those listening.','Quando sarà pronto~When it is ready','Quarantacinque giorni~Forty-five days',1,'La scadenza è pubblica.~The deadline is public.'],
   ['c15s1','Einar · Il ventiduesimo giorno. Quanto resta sulla tavoletta?~Einar · Day twenty-two. How much time is left on the tablet?','Ventitré giorni~Twenty-three days','Altri quarantacinque~Another forty-five',0,'Il resoconto parziale precede la scadenza.~The partial account precedes the deadline.'],
   ['c18s3','La tavoletta può aggiungere una condizione all’accordo firmato?~Can the tablet add a term to the signed agreement?','Sì, basta la data~Yes, the date is enough','No, riguarda il resoconto~No, it concerns the account',1,'La scadenza vale per il resoconto.~The deadline applies to the account.']],
  6:['La cera vuota~The blank wax','cera',
   ['c05s5','Che cosa conservare della risposta di Sigurd?~What should be kept of Sigurd’s reply?','La superficie intatta~The unmarked surface','Una firma ricostruita~A reconstructed signature',0,'Lo stilo non ha toccato la cera.~The stylus never touched the wax.'],
   ['c08s2','La cera scioglie il dubbio sulla parola «vivo»?~Does the wax settle the question of the word “alive”?','Conferma Vestar~It confirms Vestar','Manca un ordine scritto~There is no written order',1,'Due voci. Nessun ordine inciso.~Two voices. No order cut in wax.'],
   ['c12s3','Runa · Dove scrivo la nuova regola?~Runa · Where shall I write the new rule?','Su un altro supporto~On a separate sheet','Sopra la cera vuota~On the blank wax',0,'La cera è rimasta una prova.~The wax remains evidence.']],
  7:['Il mantello di Lucius~Lucius’s mantle','panno',
   ['c04s4','Cosa permette di riconoscere il mantello?~How will you recognise the mantle?','Uno stemma ricamato~An embroidered crest','I tre rammendi~Three darns',1,'Stoffa scura. Tre rammendi.~Dark cloth. Three darns.'],
   ['c13s5','Lucius · Porta il mantello.~Lucius · Bring the mantle.','Prendi il panno con tre rammendi~Take the cloth with three darns','Torna per le casse~Go back for the chests',0,'Il mantello è uscito dall’incendio.~The mantle came through the fire.'],
   ['c14s4','Cosa riporre con il mantello?~What belongs with the mantle?','Il nome di Lucius XVIII~The name of Lucius XVIII','La nota sulle riparazioni~The repair note',1,'I rammendi sono documentati. Nessun successore presunto.~The darns are recorded. No successor is assumed.']]
 };
 var r=rows[book.volume];
 A.hasObject=function(){return !!r&&f(r[2][0]);};
 if(!r)return;
 A.object={name:r[0],icon:r[1],notes:function(){return r.slice(2).filter(function(a){return f(a[0]);}).map(function(a){return a[5];});}};
 r.slice(2).forEach(function(a,i){
   var p=A.ask(a[0],r[0],i?[r[i+1][5]]:['Scomparto delle prove~Evidence pocket'],a[1],a.slice(2,4),a[4],a[5]);
   p.item=r[1];
 });
})(scribe801);
