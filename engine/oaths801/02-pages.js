// An entry is made after its scene, never by counting Marks. A scene may
// contain a question, a collation or a free answer. Only answers persist.
var scribe801=(function(L){
 function t(p){var a=p.split('~');return S.lang==='en'&&a.length>1?a[1]:a[0];}
 var roman='I II III IV V VI VII VIII IX'.split(' ');
 var fields=['Chi promette~Who promises','Che cosa~What','Finché~Until when','Chi controlla~Who checks'];
 var subjects=['Registri~Records','Copie~Copies','Discordanze~Discrepancies','Chiavi~Keys','Luoghi~Places','Comunità~Communities','Copia rivale~Rival copy','Mantello~Mantle','Silenzio~Silence'];
 var chores=['Conservare i registri delle proprietà~Keep the land records','Copiare le mappe di pozzi e guadi~Copy maps of wells and fords','Annotare a chi è stata tolta una bestia e il debito~Name whose animal was taken and the debt','Tenere le chiavi anche delle porte dimenticate~Keep keys even for forgotten doors','Vegliare su tre luoghi più antichi del forte~Watch three sites older than the fort','Due granai e la strada del fiume~Two granaries and the river road','Risparmiare le carte anche al freddo~Spare the papers even in the cold','Nominare chi subentra se il presidio parte~Name a successor if the garrison leaves'];
 var people=['Decimus','Ceredig','Brân','Maelona','Enid'];
 var jobs=['Controllare chi ha la chiave~Check who holds the key','Procurare legno per la strada~Bring timber for the road','Vegliare sui tre luoghi~Watch the three sites','Tenere la chiave del granaio~Keep the granary key','Annotare a chi passa il grano~Record who takes over the grain'];
 var opinions=['Fionn · Chi riesce a farlo credere agli altri.~Fionn · Whoever can make the others believe it.','Einar · Chi possiede le prove.~Einar · Whoever holds the evidence.','Sigurd · Chi deve rispondere delle conseguenze.~Sigurd · Whoever must answer for the consequences.','Aila · Dipende da chi resta esposto.~Aila · It depends who remains exposed.'];
 var pact=['Einar, Aila, Fionn, Yrsa, Sigurd','Torniamo tutti. Se uno rischia, ha voce in capitolo. Prima i fatti. Poi le canzoni.~We all turn back. Whoever is at risk has a say. Facts first. Songs later.','________________','I cinque~The five'];
 var detention=['Il capitano scrive il proprio nome.~The captain records his name.','Chi trattiene e per quale fatto.~Whom he detains and on what grounds.','All’ora scritta, la persona torna libera.~At the stated hour the person goes free.','Un testimone fuori dal comando.~A witness outside the chain of command.'];
 var tomorrow=['Chi dà l’ordine~Whoever issues the order','Solo per l’emergenza indicata~For the stated emergency alone','Alla data scritta~On the date recorded','Il Thing o i testimoni autorizzati~The Thing or authorised witnesses'];
 var works={};
 function add(flag,step){(works[flag]||(works[flag]=[])).push(step);return step;}
 function page(flag,title,body,button){
  return add(flag,{title:title,body:Array.isArray(body)?body:[body],go:button||'Continua~Continue'});
 }
 function ask(flag,title,body,prompt,labels,correct,why){
  var p=page(flag,title,body);p.prompt=prompt;p.labels=labels;p.right=correct;p.why=why;return p;
 }
 function choice(flag,title,body,prompt,labels,key){
  var q=ask(flag,title,body,prompt,labels);q.choice=key;return q;
 }
 function chosen(key){for(var i=0;i<5;i++)if(f('word801_'+key+i))return i;return -1;}
 function echo(flag,title,key,lines){
  var part=page(flag,title,[]);part.read=function(){var i=chosen(key);return [lines[i<0?0:i]];};
  return part;
 }
 function speech(flag,scene,lines){
  lines.forEach(function(line){page(flag,'',line).scene=scene;});
 }
 function answer(flag,scene,key,lines){
  echo(flag,'',key,lines).scene=scene;
 }
 function sheet(flag,title,values,button){
  var q=page(flag,title,values,button);q.fields=true;return q;
 }
 function clause(i){return L.clauses[i===8?9:i];}
 var last='L’ultimo giuramento~The Last Oath',copy='Copia di riferimento · Un’altra mano~Reference copy · Another hand';
 var compact='Il patto dei cinque~The pact of the five',tav='Vallo · 410~The Wall · 410';
 var versions='Tre copie del silenzio~Three copies of the rule of silence';
 var seal='IX · Nuovo accordo~IX · New agreement';
 var grave='Alla tomba di Leif~At Leif’s grave';
 var table='Il carbone di Fionn~Fionn’s charcoal';
 var cards=['Stabilità, obblighi, continuità~Stability, obligations, continuity','Vincolare Sigurd col riconoscimento~Bind Sigurd by recognising him','Qualunque interesse per Leif~Any interest in Leif','Garanzie sul Caithness~Guarantees for Caithness','Tenere la terraferma fuori dall’accordo norvegese~Keep the mainland out of the Norwegian agreement','Qualunque alternativa dinastica~Any rival claimant','Mediazione~Mediation','Evitare che gli amici si distruggano~Keep his friends from destroying each other','Sempre meno~Less and less'];
 var rule='Data, motivo dichiarato, testimoni e testo precedente.~Date, stated reason, witnesses and previous text.';
 if(book.volume===7){
  var key='c17s5',objects=['I dieci fili di Edric~Edric’s ten threads','Fascicolo, data e due nomi~File, date and two names','Le chiavi delle due navi~The keys to the two ships'];
  ['Chi non può leggere l’atto~Those who cannot read the deed','Un diritto comune~A common right','Due voci inconciliabili~Two conflicting accounts'].forEach(function(h,i){
   var p=ask(key,'Sul tavolo di Aila~At Aila’s table',L.final.slice(0,i).concat([roman[i]+'   ·   '+h,'__________________________']),'Posa accanto alla riga ciò che la giustifica.~Lay the evidence beside the line it supports.',objects,[1,2,0][i],['Chi sa che il fascicolo esiste?~Who knows the file exists?','Che cosa accade se una nave affonda?~What if one ship sinks?','Due fili possono portare a fonti diverse.~Two threads can lead to different sources.'][i]);
   p.body[i]=h;p.icons=['corda','libro','chiave'];p.blank=i;
  });
  page(key,'Tre righe~Three lines',L.final.concat(['Provenienza: ____~Provenance: ____']),'Leggi a Lifolf~Read to Lifolf');
  speech(key,'table',[L.speak[0],'Einar · La persona che ci ha dato la scrittura.~Einar · The person we got the writing from.',L.speak[1]]);
  ask(key,'','Provenienza: ____~Provenance: ____','Scrivi a margine~Write in the margin',['Chi la custodisce~Who holds it','Da chi viene~Where it came from'],1,'Una mano può portarla e un’altra custodirla.~One person can bring it and another keep it.').scene='table';
  speech(key,'table',[L.gloss,L.title[0],'Yrsa · Questo entrerà nella canzone.~Yrsa · That is going into the song.','Fionn · Ritiro.~Fionn · Withdrawn.',
   'Yrsa · Anche una canzone?~Yrsa · A song too?','Einar · Se diciamo che è una canzone.~Einar · If we say it is a song.','Yrsa · Allora posso vivere con voi.~Yrsa · Then I can live with you.']);
  speech(key,'thing',['Non era un giuramento segreto. Veniva letto davanti ai testimoni.~It was not a secret oath. It was read before witnesses.']
   .concat(L.final.map(function(s){return 'Edric · '+s.replace('~','~Edric · ');}),L.edric));
  choice(key,last,'Armod · Come copista.~Armod · As a copyist.','Quando firma Edric?~When does Edric sign?',['Per primo~First','Dopo tutti gli altri~After everyone else'],'edric').scene='thing';
  answer(key,'thing','edric',['Edric firmò per primo. Passò la penna a Runa.~Edric signed first. He passed Runa the pen.','Edric fece un passo indietro. Runa prese la penna.~Edric stepped back. Runa took the pen.']);
  speech(key,'thing',L.runa);
  answer(key,'thing','edric',['Runa firmò sotto il nome di Edric.~Runa signed beneath Edric’s name.','Runa firmò. Quando tutti ebbero firmato, anche Edric scrisse il suo nome.~Runa signed. Once everyone had signed, Edric added his name.']);
  add(key,{signed:true});
  answer('c18s4','kitchen','edric',['Lifolf · Edric per primo. Ha lasciato tutto questo spazio per Runa.~Lifolf · Edric first. He left all this room for Runa.','Lifolf · Edric, per ultimo. Gli è rimasto tutto il fondo della pagina.~Lifolf · Edric, last. He had the whole foot of the page to himself.']);
  ask('c16s4',seal,'Contadino · Revoca? Se domani arriva un uomo con quest’ordine, come so se devo obbedire?~Farmer · Revocation? If a man brings this order tomorrow, how do I know if I must obey?','Riformula per il contadino.~Put it in the farmer’s words.',['Finché lo vuole chi comanda~Until the commander says so','Alla data scritta, salvo rinnovo~On the stated date, unless renewed'],1,'L’uomo deve poter leggere la fine da sé.~The man must be able to read the end for himself.');
  page('c16s4',seal,'Aila · L’ordine finisce alla data indicata, a meno che il Thing o i testimoni autorizzati lo rinnovino.~Aila · The order ends on the stated date unless the Thing or authorised witnesses renew it.');
  ask('c10s5','','Edric · Da chi?~Edric · By whom?','A chi affidi il riesame?~Who should review it?',['Lucius da solo~Lucius alone','Lucius, Aila e Tomas~Lucius, Aila and Tomas'],1,'Sarebbe ancora Lucius a decidere da solo.~Lucius would still be deciding alone.').scene='ring';
  page('c03s5',tav,jobs.map(function(j,i){return people[i]+' · '+j.replace('~','~'+people[i]+' · ');}));
  add('c03s5',{title:'Il registro più antico~The oldest register',board:'register',items:chores.concat(['Nessun compito~No task']),cells:subjects,order:[4,3,8]});
  page('c03s5','IX · Il silenzio~IX · Silence',[clause(8),'Edric · Non trovo un compito per questa riga.~Edric · I can’t find a duty for this line.']);
 }
 if(book.volume===3){
  page('c00s2','La copia danneggiata · I – IV~Damaged copy · I – IV',L.clauses.slice(0,4),'Volta il foglio~Turn the leaf').number=0;
  page('c00s2','La copia danneggiata · V – VIII~Damaged copy · V – VIII',L.clauses.slice(4,9),'Accosta la seconda copia~Lay the second copy beside it').number=4;
  page('c00s2',copy,[L.clauses[7],L.clauses[8],L.clauses[9]]).number=7;
  sheet('c11s2','La copia della Casa~The House copy',['Il Custode~The Custodian','Tacere davanti a chi non è vincolato~Keep silent before the unbound','Finché il Custode giudichi…~Until the Custodian judges…','Il Custode~The Custodian']);
  choice('c11s2','IX · Due limiti~IX · Two limits',['Finché resta il pericolo e finché le parti non si possano convocare senza armi.~Until the danger passes and the parties can be summoned unarmed.',clause(8)],'Chi decide quando è finito?~Who decides when it is over?',opinions,'judge');
  add('c16s3',{title:versions,board:'strike'});
  answer('c16s3','copies','judge',opinions);
  ask('c05s3','','Aila · Quanto?~Aila · How long?','Fionn',['Quando sarà sicuro.~When it is safe.','Quando me lo chiederà Yrsa.~When Yrsa asks me.','Domani.~Tomorrow.'],2,'Aila · Come saprò che quel giorno è arrivato?~Aila · How will I know that day has come?').scene='pledge';
  speech('c05s3','pledge',['Fionn · Domani.~Fionn · Tomorrow.','Aila · Domani è una data.~Aila · Tomorrow is a date.']);
 }
 if(book.volume===5){
  ['Thorvald di Evie~Thorvald of Evie','Olafr di Hoy~Olafr of Hoy','Tormod mac Aedan'].forEach(function(n,i){
   ask('c00s4',n,[L.lords[i]],'Sigurd · Quale limite deve annotare Aila?~Sigurd · Which limit should Aila write down?',
   [['Due navi~Two ships','Stagione~Season'],['Già dovuti~Already owed','Uomini~Men'],['Accordi~Agreements','Isole~Islands','Terraferma~Mainland']][i],[1,0,2][i],['Si può salpare d’inverno?~Can they sail in winter?','Può pretendere nuovi servizi?~Can he demand new service?','Dove teme di restare vincolato?~Where does he fear being bound?'][i]);
  });
  page('c00s4','Sigurd · Tre giuramenti~Sigurd · Three oaths',L.swear);
  add('c06s4',{title:table,board:'table',items:cards,order:[4,6,2,1,5,3,7,0,8]});
  choice('c06s4',table,['Einar · L’hai scritta tu.~Einar · You wrote that.','Fionn · Per ricordarmi che non sono fuori dalla mappa.~Fionn · To remind myself that I am not outside the map.'],'Se riferisco ogni saluto invento un nemico. Se taccio lascio Sigurd al buio.~If I report every greeting I invent an enemy. If I keep quiet Sigurd is blind.',['Tutto ciò che può verificare.~Everything he can verify.','Taci per ora~Keep quiet for now'],'report');
  add('c19s2',{sails:true});
  answer('c17s0','greetings','report',['Sigurd · «Mi avvertisti di un saluto. Ho dovuto capire da solo che cosa valesse.»~Sigurd · “You warned me about a greeting. I had to work out its worth myself.”','Sigurd · «Quel saluto, Fionn. Avrei voluto saperlo da te.»~Sigurd · “That greeting, Fionn. I wish I’d heard it from you.”']);
  choice('c07s0','La casa di Sigrid~Sigrid’s house','Restare finché la casa resta della casa.~Remain while the house remains of the house.','Quale lettura verifichi per prima?~Which reading do you check first?',['La famiglia mantiene la casa~The family keeps the house','Il padre è in vita~The father is alive'],'house');
  echo('c07s2','Il tetto~The roof','house',['La ricevuta dà peso alla lettura che avevi scelto.~The receipt supports the reading you chose.','Il conto del tetto ti fa riconsiderare la durata.~The roof bill makes you reconsider the term.']);
  add('c11s3',{title:'La data della mano~The date of the hand',board:'dates'});
  page('c11s3','Marcellus',['Prima i Marchi. Otto clausole più stabili, una nona successiva e variabile. Le copie tarde spostavano le date all’indietro.~First the Marks. Eight more stable clauses, a later and variable ninth. Late copies pushed the dates back.','Astrid · Il Nono Giuramento nasce da una crisi vera.~Astrid · The Ninth Oath arose from a real crisis.']);
 }
 if(book.volume===2){
  page('c00s3',tav,L.opening,'Incidi i nomi~Cut the names');
  add('c00s3',{title:tav,board:'names',items:people,cells:jobs,order:[2,4,0,3,1]});
  ask('c00s3',tav,'Tenere aperta la strada fino al fiume…~Keep the river road open…','Finché~Until',['Roma risponde~Rome answers','Diventa impossibile~It becomes impossible'],1,'E se non arrivasse più un corriere?~What if no messenger ever comes?');
  ask('c00s3',tav,'Non bruciare documenti per scaldarsi…~Do not burn documents for warmth…','Finché~Until',['Esiste altro combustibile~Every other fuel is gone','C’è chi sa leggere~No readers remain'],0,'Che cosa si può mettere nel fuoco al posto della carta?~What can go in the fire instead of paper?');
  page('c00s3',tav,['Decimus · Come lo chiamiamo?~Decimus · What do we call it?','Lucius · Non lo chiamiamo.~Lucius · We don’t.']);
  choice('c03s4','','Einar · Svan non salperà senza sapere da che parte sta Sigurd.~Einar · Svan won’t sail until he knows where Sigurd stands.','Cosa dico a Sigurd?~What do I tell Sigurd?',['Digli la condizione.~Tell him the condition.','Tienila per te.~Keep it to yourself.'],'svan').scene='jetty';
  answer('c04s0','chest','svan',['Sigurd · Einar mi ha detto cosa vuole Svan. Anche salire a bordo è scegliere.~Sigurd · Einar told me what Svan wants. Even stepping aboard means choosing.','Sigurd · Einar non ha detto una parola. Cosa aspetta Svan per salpare?~Sigurd · Einar said nothing. What is Svan waiting for before he sails?']);
  speech('c14s4','garden',['Un passo.~One step.','Due.~Two.','Tre.~Three.']);
  choice('c14s4','','Fionn','Cosa faccio?~What do I do?',['Tento una battuta~Try a joke','Resto in silenzio~Say nothing'],'joke').scene='garden';
  answer('c14s4','garden','joke',['Fionn · Avete finalmente bisogno di qualcuno capace di disegnare?~Fionn · Do you finally need someone who can draw?','Yrsa alza la testa.~Yrsa looks up.']);
  answer('c14s4','garden','joke',['Yrsa · No.','Rimango zitto.~I stay silent.']);
  answer('c14s4','garden','joke',['Torno da Aila. La battuta è stata più facile della verità.~I go back to Aila. The joke came more easily than the truth.','Torno da Aila.~I go back to Aila.']);
  answer('c14s5','garden','joke',['Aila · Di solito la lasci finire, una battuta.~Aila · You usually finish a joke.','Aila · Ho sentito i passi. Poi niente.~Aila · I heard the footsteps. Then nothing.']);
 }
 if(book.volume===6){
  add('c13s5',{title:'Custodia temporanea~Temporary custody',board:'custody',items:detention,cells:fields,order:[3,2,0,1]});
  speech('c15s1','council',['Una famiglia chiese di rinnovare i giuramenti a Sigurd presso la tomba di Leif.~A family asked to renew their oaths to Sigurd at Leif’s grave.'].concat(L.families,L.ships));
  choice('c15s1',grave,'Aila','Dove consigli a Sigurd di ricevere il giuramento?~Where do you advise Sigurd to receive the oath?',['Alla tomba~At the grave','Solo al Thing~Only at the Thing'],'tomb').scene='council';
  answer('c15s1','council','tomb',['Sigurd · Riceverò le famiglie alla tomba. Stasera, però, vado per Leif.~Sigurd · I’ll receive the families at the grave. Tonight, though, I go for Leif.','Sigurd · Solo al Thing. Alla tomba andrò per mio zio.~Sigurd · Only at the Thing. I’ll go to the grave for my uncle.']);
  speech('c15s1','grave',['Quella sera, per la prima volta in pubblico, Sigurd andò alla tomba di Leif.~That evening Sigurd went to Leif’s grave in public for the first time.',
   'L’uomo con l’ascia · Se siete qui per Leif, non usate la legge per uccidere un altro.~The man with the axe · If you are here for Leif, do not use the law to kill another man.',
   'Sigurd · Se siete qui per Leif, non usate il suo nome per attaccare una casa.~Sigurd · If you are here for Leif, do not use his name to attack a household.',
   'Sigurd · Vengo per mio zio.~Sigurd · I have come for my uncle.','L’uomo con l’ascia · Era anche nostro.~The man with the axe · He was ours too.','Sigurd · Sì.~Sigurd · Yes.']);
  answer('c17s0','stone','tomb',['Fionn · Hai dato a una tomba la voce del Thing. Ora chi la farà tacere?~Fionn · You gave a grave the voice of the Thing. Who can silence it now?','Fionn · Hai rifiutato la tomba. Loro diranno che hai rifiutato Leif.~Fionn · You refused the grave. They’ll say you refused Leif.']);
 }
 if(book.volume===4){
  sheet('c19s3','L’atto temporaneo~The temporary act',tomorrow,'Scrivi la formula~Write the formula');
  ask('c17s5','','Einar · Data, testimone, interprete.~Einar · Date, witness, interpreter.','Cosa posso scrivere sotto la copia?~What can I write below the copy?',['Astrid è viva.~Astrid is alive.','Tornerà.~She will come back.','Ci ha perdonati.~She has forgiven us.'],0,'La copia testimonia un fatto. Che cosa sappiamo di certo?~The copy records a fact. What do we know for certain?').scene='archive';
  choice('c19s5','','Sigurd · Tornerai. È una promessa?~Sigurd · You’ll come back. Is that a promise?','Einar',['Sì. È una promessa.~Yes. It’s a promise.','È un’intenzione con buone fonti.~It is an intention with good sources.'],'return').scene='quay';
  answer('c19s5','quay','return',['Einar · Sì. È una promessa.~Einar · Yes. It’s a promise.','Einar · È un’intenzione con buone fonti.~Einar · It is an intention with good sources.']);
  answer('c19s5','quay','return',['Sigurd · Allora scrivici una data.~Sigurd · Then put a date on it.','Sigurd rise · Sei peggiorato.~Sigurd laughed · You have grown worse.']);
  answer('c19s5','quay','return',['Einar sorrise.~Einar smiled.','Einar · Anche tu.~Einar · So have you.']);
  speech('c19s5','quay',['Rimasero accanto all’acqua.~They remained beside the water.']);
 }
 if(book.volume===1){
  sheet('insieme',compact,pact,'Ripiega il foglio~Fold the sheet');
  page('nove','Le ipotesi di Yrsa e Sigurd~Yrsa and Sigurd’s guesses',['Persone  ·  Luoghi  ·  Compiti  ·  Famiglie  ·  Giuramenti~People  ·  Places  ·  Tasks  ·  Families  ·  Oaths','Aila · Questa non è una prova.~Aila · That is not evidence.'],'Lasciale aperte~Leave them open');
 }
 return {t:t,works:works,page:page,ask:ask,chosen:chosen,fields:fields,roman:roman,subjects:subjects,clause:clause,opinions:opinions,people:people,jobs:jobs,
  pact:pact,detention:detention,tomorrow:tomorrow,last:last,compact:compact,tav:tav,grave:grave,seal:seal,copy:copy,rule:rule};
})(leaves801);
