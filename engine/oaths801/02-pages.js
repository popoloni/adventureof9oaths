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
  var part=page(flag,title,[]);part.read=function(){var i=chosen(key);return i<0?[]:[lines[i]];};
 }
 function sheet(flag,title,values,button){
  var q=page(flag,title,values,button);q.fields=true;return q;
 }
 function clause(i){return L.clauses[i===8?9:i];}
 var last='L’ultimo giuramento~The Last Oath',copy='Copia di riferimento · Un’altra mano~Reference copy · Another hand';
 var compact='Il patto dei cinque~The pact of the five',tav='Vallo · 410~The Wall · 410';
 var versions='Tre copie del silenzio~Three copies of the rule of silence';
 var seal='La nona clausola · Il nuovo accordo~The ninth clause · The new agreement';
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
  page(key,'Tre righe~Three lines',L.final,'Leggi a Lifolf~Read to Lifolf');
  ask(key,'Provenienza~Provenance',[L.speak[0],'Einar · La persona che ci ha dato la scrittura.~Einar · The person we got the writing from.',L.speak[1]],'Scrivi a margine~Write in the margin',['Chi la custodisce~Who holds it','Da chi viene~Where it came from'],1,'Una mano può portarla e un’altra custodirla.~One person can bring it and another keep it.');
  page(key,'Il titolo~The title',L.title,'L’ultimo giuramento~The Last Oath');
  page(key,last,[L.final[1]].concat(L.runa),'Runa firma~Runa signs');
  choice(key,last,[L.edric[0]],'Armod guarda il posto accanto alla firma di Runa.~Armod looks at the space beside Runa’s name.',['Ora, come copista~Now, as copyist','Dopo tutti gli altri~After everyone else'],'edric');
  var sign=page(key,last,[],'Consegna le copie~Send the copies');
  sign.read=function(){return [L.edric[1],chosen('edric')===1?'Edric aspettò. Quando tutti ebbero firmato, aggiunse il suo nome in fondo.~Edric waited. Once everyone had signed, he added his name at the foot.':'Edric firmò accanto a Runa.~Edric signed beside Runa.','Provenienza · Da chi viene~Provenance · Where it came from'].concat(L.final);};
  echo('c18s4','In cucina · Lifolf~In the kitchen · Lifolf','edric',['«Accanto a Runa. Guarda come ha scritto piccolo per starci.»~“Beside Runa. Look how small he wrote to fit it in.”','«Edric, per ultimo. Gli è rimasto tutto il fondo della pagina.»~“Edric, last. He had the whole foot of the page to himself.”']);
  ask('c16s4',seal,'Contadino · Revoca? Se domani arriva un uomo con quest’ordine, come so se devo obbedire?~Farmer · Revocation? If a man brings this order tomorrow, how do I know if I must obey?','Riformula per il contadino.~Put it in the farmer’s words.',['Finché lo vuole chi comanda~Until the commander says so','Alla data scritta, salvo rinnovo~On the stated date, unless renewed'],1,'L’uomo deve poter leggere la fine da sé.~The man must be able to read the end for himself.');
  page('c16s4',seal,'Aila · L’ordine finisce alla data indicata, a meno che il Thing o i testimoni autorizzati lo rinnovino.~Aila · The order ends on the stated date unless the Thing or authorised witnesses renew it.');
  ask('c10s3','Le chiavi di Edric~Edric’s keys',['Lucius · Le chiavi, Edric.~Lucius · Your keys, Edric.','Edric · Per quanto?~Edric · How long?','Lucius · Finché decido.~Lucius · Until I decide.','Aila · No.','Lucius · Tre giorni. Poi un riesame.~Lucius · Three days. Then a review.','Edric · Da chi?~Edric · By whom?'],'A chi affidi il riesame?~Who should review it?',['Lucius da solo~Lucius alone','Un secondo lettore~A second reader'],1,'Sarebbe ancora Lucius a decidere da solo.~Lucius would still be deciding alone.');
  page('c03s5',tav,jobs.map(function(j,i){return people[i]+' · '+j.replace('~','~'+people[i]+' · ');}));
  add('c03s5',{title:'Il registro più antico~The oldest register',board:'register',items:chores.concat(['Nessun compito~No task']),cells:subjects,order:[4,0,6,2,1,7,5,3,8]});
  page('c03s5','IX · Il silenzio~IX · Silence',[clause(8),'Edric · Non trovo un compito per questa riga.~Edric · I can’t find a duty for this line.']);
 }
 if(book.volume===3){
  page('c00s2','La copia danneggiata · I – IV~Damaged copy · I – IV',L.clauses.slice(0,4),'Volta il foglio~Turn the leaf').number=0;
  page('c00s2','La copia danneggiata · V – VIII~Damaged copy · V – VIII',L.clauses.slice(4,9),'Accosta la seconda copia~Lay the second copy beside it').number=4;
  page('c00s2',copy,[L.clauses[7],L.clauses[8],L.clauses[9]]).number=7;
  sheet('c11s2','La copia della Casa~The House copy',['Il Custode~The Custodian','Tacere davanti a chi non è vincolato~Keep silent before the unbound','Finché il Custode giudichi…~Until the Custodian judges…','Il Custode~The Custodian']);
  choice('c11s2','IX · Due limiti~IX · Two limits',['Finché resta il pericolo e finché le parti non si possano convocare senza armi.~Until the danger passes and the parties can be summoned unarmed.',clause(8)],'Chi decide quando è finito?~Who decides when it is over?',opinions,'judge');
  add('c16s3',{title:versions,board:'strike'});
  echo('c16s3',versions,'judge',opinions);
  page('c16s3','Aila · Ogni nuova modifica~Aila · Every future amendment',[rule],'Annota la regola~Record the rule');
 }
 if(book.volume===5){
  ['Thorvald di Evie~Thorvald of Evie','Olafr di Hoy~Olafr of Hoy','Tormod mac Aedan'].forEach(function(n,i){
   ask('c00s4',n,[L.lords[i]],'Sigurd · Quale limite deve annotare Aila?~Sigurd · Which limit should Aila write down?',
   [['Due navi~Two ships','Stagione~Season'],['Già dovuti~Already owed','Uomini~Men'],['Accordi~Agreements','Isole~Islands','Terraferma~Mainland']][i],[1,0,2][i],['Si può salpare d’inverno?~Can they sail in winter?','Può pretendere nuovi servizi?~Can he demand new service?','Dove teme di restare vincolato?~Where does he fear being bound?'][i]);
  });
  page('c00s4','Sigurd · Tre giuramenti~Sigurd · Three oaths',L.swear);
  add('c06s4',{title:table,board:'table',items:cards,order:[4,6,2,1,5,3,7,0,8]});
  choice('c06s4',table,['Einar · L’hai scritta tu.~Einar · You wrote that.','Fionn · Per ricordarmi che non sono fuori dalla mappa.~Fionn · To remind myself I’m on the map too.'],'Se riferisco ogni saluto invento un nemico. Se taccio lascio Sigurd al buio.~If I report every greeting I invent an enemy. If I keep quiet Sigurd is blind.',['Riferisci a Sigurd~Tell Sigurd','Taci per ora~Keep quiet for now'],'report');
  echo('c17s0','Sigurd · I saluti~Sigurd · Greetings','report',['«Mi avvertisti di un saluto. Ho dovuto capire da solo che cosa valesse.»~“You warned me about a greeting. I had to work out its worth myself.”','«Quel saluto, Fionn. Avrei voluto saperlo da te.»~“That greeting, Fionn. I wish I’d heard it from you.”']);
  choice('c07s0','La casa di Sigrid~Sigrid’s house','Restare finché la casa resta della casa.~Remain while the house remains of the house.','Quale lettura verifichi per prima?~Which reading do you check first?',['La famiglia mantiene la casa~The family keeps the house','Il padre è in vita~The father is alive'],'house');
  echo('c07s2','Il tetto~The roof','house',['La ricevuta dà peso alla prima lettura di Sigurd.~The receipt supports Sigurd’s first reading.','Il conto del tetto spinse Sigurd a riconsiderare la durata.~The roof bill made Sigurd reconsider the term.']);
  add('c11s3',{title:'La data della mano~The date of the hand',board:'dates'});
  page('c11s3','Marcellus',['Prima i Marchi. Otto clausole più stabili, una nona successiva e variabile. Le copie tarde spostavano le date all’indietro.~First the Marks. Eight more stable clauses, a later and variable ninth. Late copies pushed the dates back.','Astrid · Il Nono Giuramento nasce da una crisi vera.~Astrid · The Ninth Oath grew out of a real crisis.']);
 }
 if(book.volume===2){
  page('c00s3',tav,L.opening,'Incidi i nomi~Cut the names');
  add('c00s3',{title:tav,board:'names',items:people,cells:jobs,order:[2,4,0,3,1]});
  ask('c00s3',tav,'Tenere aperta la strada fino al fiume…~Keep the river road open…','Finché~Until',['Roma risponde~Rome answers','Finché possibile~Until it becomes impossible'],1,'E se non arrivasse più un corriere?~What if no messenger ever comes?');
  ask('c00s3',tav,'Non bruciare documenti per scaldarsi…~Do not burn documents for warmth…','Finché~Until',['Finché esiste altro combustibile~Until every other fuel is gone','Finché c’è chi sa leggere~Until no readers remain'],0,'Che cosa si può mettere nel fuoco al posto della carta?~What can go in the fire instead of paper?');
  page('c00s3',tav,['Decimus · Come lo chiamiamo?~Decimus · What shall we call it?','Lucius · Non lo chiamiamo.~Lucius · We won’t name it.']);
  choice('c14s4','Tre passi verso Yrsa~Three steps towards Yrsa','Fionn · Un passo. Due. Tre.~Fionn · One step. Two. Three.','Cosa faccio?~What do I do?',['Tento una battuta~Try a joke','Resto in silenzio~Say nothing'],'joke');
  echo('c14s4','Yrsa','joke',['Fionn · Avete finalmente bisogno di qualcuno capace di disegnare?   Yrsa · No.   Torno da Aila. La battuta è stata più facile della verità.~Fionn · Do you finally need someone who can draw?   Yrsa · No.   I go back to Aila. The joke came more easily than the truth.','Yrsa alza la testa. Rimango zitto. Torno da Aila.~Yrsa looks up. I stay silent. I go back to Aila.']);
  echo('c14s5','Aila','joke',['«Di solito la lasci finire, una battuta.»~“You usually finish a joke.”','«Ho sentito i passi. Poi niente.»~“I heard the footsteps. Then nothing.”']);
 }
 if(book.volume===6){
  add('c13s5',{title:'Custodia temporanea~Temporary custody',board:'custody',items:detention,cells:fields,order:[3,2,0,1]});
  page('c15s1',grave,['Una famiglia chiese di rinnovare i giuramenti a Sigurd presso la tomba di Leif.~A family asked to renew their oaths to Sigurd at Leif’s tomb.'].concat(L.families));
  page('c15s1',grave,L.ships);
  sheet('c15s1',grave,['Le famiglie~The families','Rinnovare la fedeltà a Sigurd~Renew allegiance to Sigurd','________________','Leif †']);
  choice('c15s1',grave,L.families,'Sigurd, dove ricevi il giuramento?~Sigurd, where will you receive the oath?',['Alla tomba~At the grave','Solo al Thing~Only at the Thing'],'tomb');
  echo('c17s0','Fionn · La pietra~Fionn · The stone','tomb',['«Hai dato a una tomba la voce del Thing. Ora chi la farà tacere?»~“You gave a grave the voice of the Thing. Who can silence it now?”','«Hai rifiutato la tomba. Loro diranno che hai rifiutato Leif.»~“You refused the grave. They’ll say you refused Leif.”']);
 }
 if(book.volume===4){
  sheet('c19s3','L’atto temporaneo~The temporary act',tomorrow,'Scrivi la formula~Write the formula');
  choice('c19s5','Il porto~The harbour','Sigurd · Tornerai. È una promessa?~Sigurd · You’ll come back. Is that a promise?','Einar',['Sì. È una promessa.~Yes. It’s a promise.','Un’intenzione con buone fonti.~An intention backed by good sources.'],'return');
  echo('c19s5','La mappa di Yue~Yue’s map','return',['Ora che l’aveva promesso, Einar cercò sulla mappa di Yue il prossimo punto da cui avrebbe potuto tornare.~Now he had promised, Einar looked on Yue’s map for the next place he could come home from.','Un’intenzione, si ripeté. Sulla mappa di Yue cercò il prossimo punto da cui avrebbe potuto tornare.~An intention, he told himself. On Yue’s map he looked for the next place he could come home from.']);
 }
 if(book.volume===1){
  sheet('insieme',compact,pact,'Ripiega il foglio~Fold the sheet');
  page('nove','Le ipotesi di Yrsa e Sigurd~Yrsa and Sigurd’s guesses',['Persone  ·  Luoghi  ·  Compiti  ·  Famiglie  ·  Giuramenti~People  ·  Places  ·  Tasks  ·  Families  ·  Oaths','Aila · Questa non è una prova.~Aila · That is not evidence.'],'Lasciale aperte~Leave them open');
 }
 return {t:t,works:works,page:page,ask:ask,chosen:chosen,fields:fields,roman:roman,subjects:subjects,clause:clause,opinions:opinions,people:people,jobs:jobs,
  pact:pact,detention:detention,tomorrow:tomorrow,last:last,compact:compact,tav:tav,grave:grave,seal:seal,copy:copy,rule:rule};
})(leaves801);
