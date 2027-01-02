// Volume II · 7.5. Everyone answers, hints point somewhere, the notebook says
// what was found out. Only words change here: no flag, no item, no step. The
// taps are counted in memory, so the save format stays the one of 7.4.
var reworded75;
;(function(){
  var L=caseL;
  function say2(rows){return rows.map(function(r){return r[0]+'>'+casePhrase(r[1],r[2]);}).join('|');}
  // Replies belong to a moment. Each entry starts from a flag; the last one
  // whose flag is set is the one to read.
  function moments(rows){return rows.map(function(r){return [r[0],say2(r.slice(1))];});}
  function now(rows){
    var at=-1;
    rows.forEach(function(r,i){if(!r[0]||f(r[0]))at=i;});
    return at;
  }

  // Someone who is not the next step used to reply with a system message.
  // Lines come from the novel, chapter by chapter, wherever it has one.
  var idle={
    c00:{decimus:moments([['',
      ['decimus','Da piccolo pensavo che dall’altra parte del Vallo ci fosse la fine del mondo.','When I was a boy, I thought the end of the world lay on the other side of the Wall.'],
      ['lucio','Da piccolo vivevi a venti miglia da qui.','You lived twenty miles from here.'],
      ['decimus','Appunto. Era lontanissimo.','Exactly. It was very far.']]])},
    c02:{runa:moments([['',
      ['einar','Pensavo volessi che smettessi di fare ipotesi.','I thought you wanted me to stop guessing.'],
      ['runa','Voglio che smetti di sposarne una prima che le altre abbiano avuto il tempo di offenderti.','I want you to stop marrying one before the others have had time to offend you.']]]),
      aila:moments([['',
      ['aila','Tre ipotesi sono già abbastanza per una cosa che non sappiamo.','Three guesses are enough for something we don’t know.']]])},
    c03:{sigurd:moments([['',
      ['sigurd','Tu quando vuoi sapere qualcosa corri verso la porta. Io devo pensare a cosa succede se la porta appartiene a mio padre.','When you want to know something, you run at the door. I have to think about what happens if the door belongs to my father.'],
      ['einar','È una porta.','It’s a door.'],
      ['sigurd','Per te.','To you.']]]),
      svan:moments([['',
      ['svan','Tu vorresti partire con una borsa e una domanda.','You would leave with a bag and a question.'],
      ['einar','Ho anche tre sassi.','I have three pebbles, too.']]])},
    c04:{runa:moments([['',
      ['sigurd','Non dirlo a nessuno.','Tell no one.'],
      ['runa','Che non sai contare?','That you can’t count?'],
      ['sigurd','Che mi hai aiutato.','That you helped me.'],
      ['runa','Non ti sto aiutando a partire. Sto riducendo il numero di errori che farai dopo.','I’m not helping you leave. I’m reducing the number of mistakes you’ll make afterwards.']]])},
    c06:{c06s1:moments([['',
      ['aila','L’argento può aspettare. Prima quell’uomo deve rispondermi.','The silver can wait. First that man must answer me.']]]),
      c06s2:moments([['',
      ['n','«L’obbligo è registrato», ripete l’amministratore.','“The obligation is recorded,” the steward repeats.'],
      ['aila','Anche il suo braccio.','So is his arm.']]]),
      einar:moments([['',
      ['einar','È così che guardi sempre?','Is this how you always look?'],
      ['aila','Qui sì.','Here, yes.'],
      ['einar','Perché?','Why?'],
      ['aila','Perché qui so dove una cosa dovrebbe esserci.','Because here I know where something should be.']]])},
    c08:{sigurd:moments([['',
      ['einar','Non sappiamo quanto è profondo il torrente.','We don’t know how deep the stream is.'],
      ['sigurd','Meglio di qui.','Better than here.']]]),
      ketil:moments([['',
      ['ketil','Coltello a sinistra.','Knife on the left.'],
      ['yrsa','Tiranno.','Tyrant.']]])},
    c09:{aila:moments([['',
      ['einar','Non sto toccando.','I’m not touching it.'],
      ['aila','Lo stai pensando.','You’re thinking about it.'],
      ['einar','Pensare è ancora permesso?','Am I still allowed to think?'],
      ['aila','Con te, caso per caso.','With you, case by case.']]]),
      sigurd:moments([['',
      ['sigurd','Stai bene?','Are you well?'],
      ['einar','Sì.','Yes.'],
      ['sigurd','Risposta troppo veloce.','Too quick.']]])},
    c10:{aila:moments([['',
      ['aila','Ho guardato quali porte erano chiuse a chiave. Due.','I checked which doors were locked. Two.'],
      ['einar','Io ho contato i passi.','I counted the paces.'],
      ['aila','Lo so. Muovevi le labbra.','I know. Your lips were moving.']]]),
      lucius:moments([['',
      ['lucius','Se continui a fare domande mentre ho fame, risponderò peggio.','If you keep asking questions while I’m hungry, my answers will get worse.']],['c10s3',
      ['einar','Vecchia ferita?','Old wound?'],
      ['lucius','Vecchio errore.','Old mistake.'],
      ['einar','Quale?','What mistake?'],
      ['lucius','Pensare che saltare da un tetto fosse più rapido che usare le scale.','Thinking it was quicker to jump off a roof than use the stairs.']]])},
    c11:{lucius:moments([['',
      ['lucius','Non toccare quella pietra.','Don’t touch that stone.'],
      ['einar','Perché?','Why?'],
      ['lucius','È umida.','It’s damp.']],['c11s0',
      ['lucius','Non impilare quello sopra!','Don’t stack that on top!'],
      ['einar','Perché?','Why?'],
      ['lucius','Pergamena umida. Si attacca.','Wet parchment. It sticks.']]]),
      aila:moments([['',
      ['aila','Ventilazione?','Ventilation?'],
      ['lucius','Migliore di quanto sembra.','Better than it appears.'],
      ['aila','Quanto?','How much better?'],
      ['lucius','Siete la stessa persona divisa in due?','Are you the same person divided in two?']],['c11s0',
      ['einar','Questa pagina si è incollata.','This page has stuck.'],
      ['aila','Non tirare. Separiamo il peso, non il bordo.','Don’t pull. Separate the weight, not the edge.']]]),
      mara:moments([['',
      ['mara','Dieci anni fa abbiamo scavato di nuovo il canale. Lui soprattutto guardava.','Ten years ago we dug the drain out again. He mostly watched.'],
      ['lucius','Avevo una gamba ferita.','I had an injured leg.'],
      ['mara','Avevi una pala.','You had a spade.']],['c11s0',
      ['einar','Avete conservato sette secoli di segreti e li perderete per un po’ d’acqua?','You’ve preserved seven centuries of secrets and you’ll lose them to a little water?'],
      ['mara','Benvenuto nella storia.','Welcome to history.']]]),
      sigurd:moments([['',
      ['sigurd','Quelle nella stanza alta. Una persona per lato. Non trascinatele.','Those go to the upper room. One person at each end. Don’t drag them.'],
      ['n','Nessuno chiede perché tocchi a lui dirigere.','Nobody asks why Sigurd is the one in charge.']]])},
    c12:{aila:moments([['',
      ['aila','Le scarpe erano davvero cattive?','Were the shoes truly bad?'],
      ['lucius','Terribili. Ma sosteneva che erano già adattate ai suoi piedi.','Terrible. But she said they had already shaped themselves to her feet.'],
      ['einar','Era vero?','Was that true?'],
      ['lucius','Avevano due buchi.','They had two holes.']]]),
      lucius:moments([['',
      ['einar','Quando hai pensato di affidarle il mantello?','When did you think of giving her the mantle?'],
      ['lucius','Quando mi corresse, e poi rimase abbastanza a lungo da scoprire che aveva torto.','When she corrected me, then stayed long enough to discover she was wrong.'],
      ['einar','E che cosa fece?','What did she do?'],
      ['lucius','Tornò il giorno dopo con la correzione della correzione.','Returned the next day with a correction to the correction.']],['c12s2',
      ['lucius','Hai finito?','Finished?'],
      ['einar','No.','No.'],
      ['lucius','Peccato. Siediti.','A pity. Sit.']]])},
    c13:{einar:moments([['',
      ['sigurd','Smettila.','Stop it.'],
      ['einar','Di cosa?','Stop what?'],
      ['sigurd','Di guardarmi come se fossi una prova.','Looking at me as if I were evidence.'],
      ['einar','Non lo faccio.','I’m not.']],['c13s2',
      ['n','Stiamo abbastanza vicini da passarci un panno, e abbastanza lontani da fingere di non essere insieme.','We stand close enough to pass the cloth, and far enough apart to pretend we’re not together.']],['c13s4',
      ['einar','Volevo solo chiarire la catena di responsabilità.','I only wanted to clarify the chain of responsibility.']]]),
      aila:moments([['',
      ['aila','La stessa persona può scrivere diversamente in giorni diversi.','The same person can write differently on different days.'],
      ['sigurd','Quindi non è certo.','So it isn’t certain.'],
      ['aila','No.','No.']],['c13s2',
      ['sigurd','Tu da che parte stai?','Whose side are you on?'],
      ['aila','Dalla parte in cui Einar scopre che cosa è successo senza distruggersi, e tu riesci a guardare tuo padre senza adorarlo né odiarlo.','The side where Einar learns what happened without destroying himself, and you manage to look at your father without worshipping him or hating him.'],
      ['sigurd','È una parte molto affollata.','That’s a crowded side.']]])},
    c14:{aila:moments([['',
      ['fionn','Smettila di essere d’accordo.','Stop agreeing with me.'],
      ['aila','Perché?','Why?'],
      ['fionn','Perché rende tutto peggio.','Because it makes everything worse.']]])},
    c15:{lucius:moments([['',
      ['einar','Che cosa vuoi dimostrare?','What are you trying to prove?'],
      ['lucius','Niente.','Nothing.'],
      ['einar','Non ti credo.','I don’t believe you.'],
      ['lucius','Meglio.','Good.']]]),
      sigurd:moments([['',
      ['sigurd','Per quanto tempo?','For how long?'],
      ['lucius','Finché resta capace di dirci dove si trova.','As long as he remains able to tell us where he is.'],
      ['sigurd','Non è una misura.','That isn’t a measure.'],
      ['lucius','No. È una soglia.','No. It’s a threshold.']],['c15s1',
      ['aila','Con chi sei?','Who are you with?'],
      ['einar','Con persone irritanti.','Irritating people.'],
      ['sigurd','Bene.','Good.']]])},
    c16:{lucius:moments([['',
      ['lucius','Astrid probabilmente l’avrebbe già toccata.','Astrid would probably have touched it by now.'],
      ['einar','Lo dici per farmi decidere?','Are you saying that to make me decide?'],
      ['lucius','No.','No.']],['c16s1',
      ['lucius','Che cosa vedi?','What do you see?'],
      ['sigurd','Una pietra mancante.','A missing stone.'],
      ['lucius','Ti disturba?','Does that trouble you?'],
      ['sigurd','Non abbastanza da rovinarmi la giornata.','Not enough to ruin my day.']],['c16s2',
      ['sigurd','Einar lo sentirebbe come uno sgarbo.','Einar would hear it as a slight.'],
      ['lucius','Probabile.','Probably.']],['c16s3',
      ['sigurd','Non dire a Einar che me l’hai offerto.','Don’t tell Einar you offered it to me.'],
      ['lucius','Perché?','Why?'],
      ['sigurd','Ho detto no.','I said no.'],
      ['lucius','Non è una spiegazione.','That isn’t an explanation.']]])},
    c17:{svan:moments([['',
      ['fionn','Secondo te mente?','Do you think he’s lying?'],
      ['svan','Importa sapere su cosa.','It matters to know what he’s lying about.']],['c17s3',
      ['einar','Quanto è lontana Costantinopoli?','How far is Constantinople?'],
      ['svan','Una rotta non è solo una distanza. È stagioni, denaro, guerre, lingue e porti chiusi.','A route isn’t just a distance. It’s seasons, money, wars, languages and closed ports.']]]),
      aila:moments([['',
      ['aila','Una domanda alla volta. E non suggerirgli la risposta.','One question at a time. And don’t feed him the answer.']],['c17s2',
      ['aila','La cicatrice era dritta o curva?','Was the scar straight or curved?'],
      ['aldred','Era una cicatrice.','It was a scar.']],['c17s3',
      ['einar','Poteva essere tornata alle Orcadi.','She could have returned to Orkney.'],
      ['aila','Poteva.','She could.']]]),
      aldred:moments([['',
      ['aldred','Una storia su York vale almeno una moneta. Intera, non tagliata.','A story about York is worth at least one coin. Whole, not cut.']],['c17s2',
      ['aldred','La spilla la ricordo perché era rotta. Non valeva il passaggio.','I remember the brooch because it was broken. It wasn’t worth the passage.'],
      ['fionn','E lei?','And she?'],
      ['aldred','Disse che valeva più della mia barca.','She said it was worth more than my boat.']]]),
      einar:moments([['',
      ['einar','Questa corda è ridicola.','This cord is ridiculous.'],
      ['aila','Tu capisci le distanze.','You understand distances.'],
      ['einar','Capisco anche i numeri.','I understand numbers too.'],
      ['aila','Male, quando sei agitato.','Badly, when you’re agitated.']]])},
    c18:{lucius:moments([['',
      ['einar','Avete passato secoli a proteggere questa storia.','You’ve spent centuries protecting this story.'],
      ['lucius','Abbiamo protetto documenti, luoghi, versioni e, a volte, errori.','We’ve protected documents, places, versions and, at times, errors.']],['c18s4',
      ['einar','Niente parole memorabili?','No memorable words?'],
      ['lucius','Non perdete il cavallo.','Don’t lose the horse.']]])}
  };

  // Optional voices used to repeat themselves word for word. The authored
  // line comes first. The next tap hears this one, then they alternate.
  var second={
    c00:{c00x0:moments([['',
      ['decimus','Tua madre ti chiamava davvero etrusco quando eri stupido?','Did your mother really call you an Etruscan when you were being stupid?'],
      ['lucio','Mia madre mi chiamava molte cose.','My mother called me many things.'],
      ['decimus','Quindi sì.','So she did.']]])},
    c01:{aila:moments([['',
      ['aila','Se guardi me, non guardi il mare.','If you’re watching me, you’re not watching the sea.']]]),
      fionn:moments([['',
      ['sigurd','Stai zitto e tira.','Be quiet and pull.'],
      ['fionn','È così che iniziano le tirannie.','This is how tyrannies begin.']]]),
      einar:moments([['',
      ['yrsa','Sei disgustoso.','You’re disgusting.'],
      ['einar','Sto vincendo.','I’m winning.'],
      ['yrsa','Stai morendo.','You’re dying.'],
      ['einar','Possono essere entrambe.','Both can be true.']]]),
      yrsa:moments([['',
      ['yrsa','Ottimo comando.','Fine command.'],
      ['sigurd','Ho appena preso una decisione.','I just made a decision.'],
      ['yrsa','Quella di Aila.','Aila’s.']]]),
      sigurd:moments([['',
      ['sigurd','La parte migliore del comando è scegliere chi ha ragione.','The best part of command is choosing who is right.']]])},
    c02:{c02x0:moments([['',
      ['n','Sigurd mi ha chiesto se stavo interrogando il cavallo. Gli ho risposto che è più collaborativo di suo padre.','Sigurd asked if I was questioning the horse. I told him it’s more cooperative than his father.']]])},
    c03:{c03x0:moments([['',
      ['sigurd','Ho chiesto a Leif in quale estate la finisce. «Quella dopo la prossima crisi.»','I asked Leif which summer he’ll finish it. “The one after the next crisis.”'],
      ['einar','Quindi mai.','So never.']]])},
    c04:{c04x0:moments([['',
      ['n','La sfilo di due dita. Il filo è nuovo. Il peso è quello di allora.','I draw it a finger or two. The edge is new. The weight is the same as it was then.']]])},
    c05:{sigurd:moments([['',
      ['sigurd','Svan dice che devo smettere di guardare la stanza per capire chi sono.','Svan says I should stop looking at the room to learn who I am.'],
      ['einar','Siamo su una nave.','We’re on a ship.'],
      ['sigurd','Gliel’ho detto anch’io.','That’s what I told him.']]]),
      c05x0:moments([['',
      ['sigurd','Se una cosa passa per abbastanza mani, perde la storia?','If something passes through enough hands, does it lose its story?'],
      ['yrsa','Ne prende di più.','It gains more.'],
      ['aila','Oppure prende storie false.','Or it gains false stories.']]]),
      svan:moments([['',
      ['einar','Odio le tue lezioni.','I hate your lessons.'],
      ['svan','Per questo le ricordi.','That’s why you remember them.']],['c05s3',
      ['svan','Le mappe mostrano dove qualcuno è passato abbastanza spesso da disegnarlo. I marinai sopravvivono anche con le strade che nessuno disegna.','Maps show where someone has passed often enough to draw it. Sailors also survive by roads no one draws.']]])},
    c06:{c06x0:moments([['',
      ['n','«Questa non è più casa tua», mi dice l’amministratore.','“This is no longer your home,” the steward tells me.'],
      ['aila','Non lo è mai stata.','It never was.']]]),
      family744:moments([['',
      ['n','Il bambino tiene un braccio stretto al petto. Avrà sette anni.','The boy holds one arm tight against his chest. He can’t be more than seven.']]]),
      wheel745:moments([['',
      ['n','Una ruota tira a sinistra. Dovrò camminare da quella parte, accanto al bambino.','One wheel pulls to the left. I’ll have to walk on that side, next to the boy.']]])},
    c07:{c07x0:moments([['',
      ['fionn','Svan dice che le notizie passano di mano come le merci. Gli ho risposto che pensavo fossero pesci.','Svan says news passes from hand to hand like other goods. I told him I thought it was fish.']],['c07s2',
      ['fionn','Svan mi ha chiesto se mio padre sa dove vado. Gli ho detto che lo sa sempre.','Svan asked if my father knows where I’m going. I told him he always knows.']]])},
    c08:{yrsa:moments([['',
      ['yrsa','È scomodo.','It’s uncomfortable.'],
      ['ketil','Avevo ragione.','I was right.'],
      ['yrsa','Non significa che la tua soluzione fosse buona.','That doesn’t mean your solution was good.'],
      ['ketil','Significa esattamente quello.','It means exactly that.']],['c08s3',
      ['n','Yrsa non mi sente. Guarda soltanto suo padre.','Yrsa can’t hear me. She has eyes only for her father.']]])},
    c09:{yrsa:moments([['',
      ['yrsa','Non raccontare a nessuno come è morto. Non ancora.','Don’t tell anyone how he died. Not yet.'],
      ['fionn','Perché?','Why?'],
      ['yrsa','Appena lo racconto diventa una forma. E non so ancora quale gli fa meno torto.','As soon as I tell it, it takes a shape. And I don’t yet know which one wrongs him least.']]])},
    c10:{mara:moments([['',
      ['einar','La lastra sopra quella porta è capovolta.','The slab above that door is upside down.'],
      ['mara','La porta funziona lo stesso.','The door still works.'],
      ['einar','Non è questo il punto.','That isn’t the point.'],
      ['mara','Per la porta sì.','It is for the door.']]])},
    c11:{c11x0:moments([['',
      ['n','Dentro c’è una chiave che non apre niente. La conservano da trecento anni.','Inside is a key that opens nothing. They’ve kept it for three hundred years.']]])},
    c12:{c12x0:moments([['',
      ['n','Accanto a una lista di domande Lucius ha annotato: «Tre sono la stessa domanda con vestiti diversi».','Beside a list of questions Lucius has written: “Three are the same question in different clothes.”']]])},
    c13:{c13x0:moments([['',
      ['einar','È lui.','It’s him.'],
      ['sigurd','Ho detto che riconosco la crepa.','I said I recognise the crack.']]])},
    c14:{c14x0:moments([['',
      ['fionn','Sei molto utile.','You’re very helpful.'],
      ['n','Aila traccia un’altra linea.','Aila draws another line.']]])},
    c15:{aila:moments([['',
      ['einar','Se lo dico, lo metto ancora di più nella testa.','If I say it, I put it in my head even more.'],
      ['aila','Lo hai già nella testa.','It’s already in your head.']]])},
    c16:{c16x0:moments([['',
      ['n','Lucius si rialza prima di me. Fingo di non accorgermi nemmeno di questo.','Lucius gets up before I do. I pretend not to notice that either.']]])},
    c17:{c17x0:moments([['',
      ['fionn','È un modo molto ostile di fare commercio.','That’s a very hostile way to conduct trade.'],
      ['n','Aldred allontana il formaggio di un palmo.','Aldred moves the cheese a hand’s breadth away.']]])},
    c18:{aila:moments([['',
      ['einar','E se ci dividiamo?','What if we separate?'],
      ['aila','Ogni gruppo porta almeno una copia.','Every group carries at least one copy.']]])},
    c19:{c19x0:moments([['',
      ['n','La campana suona di nuovo. Il capitano grida che mollerà gli ormeggi, con o senza passeggeri.','The bell rings again. The captain shouts that he’ll cast off, with or without his passengers.']]])}
  };

  // Fionn describes the trail anew once he has read the note. That line comes
  // first again.
  second.c07.c07x0.changes=true;

  // Whoever steps in next is never idle: the story itself is the answer.
  function busy(q){
    return episode().steps.some(function(a){
      // The crew at the oars is drawn from areas, not from actors.
      return available(a)&&(a.flag===q.id||!!a.actor&&a.actor===(q.actor||q.id));
    });
  }
  var taps={},asked={},moment='';
  function turn(key){return taps[key]=(taps[key]||0)+1;}
  function goalOf(q){
    var who=q.actor?names[q.actor]:q.title;
    if(S.assist==='classic')return tr(who)+' '+L('non aggiunge altro.','has nothing to add.');
    return tr(who)+'  ·  '+tr(task()[1]);
  }
  function elsewhere(q,id){
    var rows=second[S.id]&&caseOwn(second[S.id],id)&&second[S.id][id],i=rows?now(rows):-1;
    if(i<0)return '';
    var a=q.entry||q.dialogue,flag=a&&(a.kind==='?'||a.kind==='*')?a.flag:'';
    // Something out of reach says so. The first hearing is the authored one.
    var key=S.id+'/'+id+'/'+i,anew=!flag||i&&rows.changes;
    if(flag&&!f(flag)){if(anew)turn(key);return '';}
    return turn(key)%2===(anew?0:1)?rows[i][1]:'';
  }
  var reach=act;
  act=function(q,k){
    var id=q.actor||q.id,rows=idle[S.id]&&caseOwn(idle[S.id],id)&&idle[S.id][id],line='',banner='';
    // Every step starts afresh: the person speaks before pointing ahead.
    if(moment!==S.id+currentStep().flag){moment=S.id+currentStep().flag;asked={};}
    if(!k&&!q.loose&&!restoringChoice&&!busy(q)){
      if(rows&&now(rows)>=0){
        asked[id]=(asked[id]||0)+1;
        if(asked[id]%2)line=rows[now(rows)][1];else banner=goalOf(q);
      }else line=elsewhere(q,id);
    }
    if(!line&&!banner)return reach(q,k);
    U.anchor=[q.mx,q.my];U.selected='';U.until=0;
    // A person answers. An object only draws a passing remark, outside the log.
    if(line&&!q.actor&&rows&&line.indexOf('|')<0){banner=tr(line.split('>').pop());line='';}
    if(line)say(line);else note(banner,2550);
    save();
  };

  // An empty hand gets a reason first, then the way to do it.
  var empty={
    c00s2:['Il blocco è in ombra. La lampada è nella borsa.','The stone is in shadow. The lamp is in the bag.'],
    c00s5:['Per misurare serve la corda col nodo. È nella borsa.','Measuring takes the knotted rope. It’s in the bag.'],
    c03s1:['Il banco è vuoto. I tre sassolini sono nella borsa.','The bench is bare. The three pebbles are in my bag.'],
    c07s1:['La base gira appena. La pedina è nella borsa.','The base turns a little. The piece is in my bag.'],
    c07s3:['Le braci sono ancora accese. Il foglietto è nella borsa.','The embers are still glowing. The note is in my bag.'],
    c09s3:['Quando smette di piovere, i rivoli spariscono. Devo segnarli. La tavoletta è nella borsa.','When the rain stops the streams will be gone. I need to mark them. The tablet is in my bag.'],
    c09s5:['Con le dita non arrivo sotto l’erba. Il coltello da scavo è nella borsa.','I can’t get under the turf with my fingers. The digging knife is in my bag.'],
    c10s3:['Lucius guarda la mia mano vuota. La copia è nella borsa.','Lucius looks at my empty hand. The copy is in my bag.'],
    c11s4:['Aila ha le mani libere. Le pergamene sono nella borsa.','Aila has her hands free. The parchments are in my bag.'],
    c12s4:['Lucius aspetta di vedere la tavoletta. È nella borsa.','Lucius is waiting to see the tablet. It’s in my bag.'],
    c13s4:['Einar ha il sangue nell’occhio. Il panno è nella borsa.','Einar has blood in his eye. The cloth is in my bag.'],
    c14s2:['La panca è vuota. I sassi sono nella borsa, uno per ogni rapporto.','The bench is empty. The pebbles are in my bag, one for each report.'],
    c14s4:['Aila aspetta una prova, non una battuta. La pedina è nella borsa.','Aila is waiting for proof, not a joke. The piece is in my bag.'],
    c15s4:['La nota da sola non dice niente. L’inventario è nella borsa.','On its own the note says nothing. The inventory is in my bag.'],
    c17s2:['Aldred tende la mano. La moneta è nella borsa.','Aldred holds out his hand. The coin is in my bag.'],
    c18s3:['Fra le provviste c’è posto per un involto. È nella borsa.','There’s room for a bundle among the supplies. It’s in my bag.'],
    c19s1:['Il capitano guarda la mano vuota della donna. L’argento è nella borsa.','The captain looks at the woman’s empty hand. The silver is in the bag.'],
    c19s3:['Per ricucire la fodera serve l’ago col filo azzurro. È nella borsa.','Mending the lining takes the needle with the blue thread. It’s in the bag.']
  };
  Object.keys(empty).forEach(function(k){casePhrase(empty[k][0],empty[k][1]);});
  var prompt=actionPrompt;
  actionPrompt=function(a){
    var how=S.assist!=='classic'&&a&&a.hint&&turn('hand/'+a.flag)%2===0;
    return how?a.hint:a&&caseOwn(empty,a.flag)?empty[a.flag][0]:prompt(a);
  };

  // Twenty-three hints only repeated a name. They now say where that person
  // is and what to talk about. Nine goals were labels, not things to do.
  function guide(c,i,goal,hint){
    var step=storyData[c].steps[i],row=scenes[storyData[c].id].tasks[i];
    if(goal)step.goal=row[1]=casePhrase(goal[0],goal[1]);
    if(hint)step.hint=row[2]=casePhrase(hint[0],hint[1]);
  }
  guide(0,3,null,['Decimus aspetta fra le anfore e le assi. Vuole sapere che cosa fare della pietra.','Decimus is waiting by the amphorae and the planks. He wants to know what to do with the stone.']);
  guide(1,0,['Guarda lo scoglio e le barche a dritta','Watch the rock and the boats to starboard'],null);
  guide(3,0,['Prendi i tre sassolini','Pick up the three pebbles'],null);
  guide(3,1,['Disegna la rotta con i sassolini','Lay out the route with the pebbles'],null);
  guide(3,3,null,['Svan è accanto al banco, col berretto rosso. Chiedigli se la tua mappa regge.','Svan is by the bench in his red cap. Ask him if your map holds up.']);
  guide(3,4,null,['Sigurd è vicino allo scafo di Leif, vestito di blu. Manca solo la sua risposta.','Sigurd is by Leif’s hull, dressed in blue. Only his answer is missing.']);
  guide(4,0,['Prepara la cassa sotto la finestra','Pack the chest under the window'],null);
  guide(4,1,null,['Runa è accanto al letto. Ha contato quello che hai messo nella cassa.','Runa is standing by the bed. She has counted what you put in the chest.']);
  guide(9,1,null,['Aila è a sinistra, col mantello verde. Vuole sapere dove credi di essere.','Aila is on the left in her green cloak. She wants to know where you think you are.']);
  guide(9,2,['Prendi la tavoletta di Aila','Take Aila’s tablet'],null);
  guide(9,4,['Prendi il coltello da scavo','Take the digging knife'],null);
  guide(10,0,null,['È l’uomo col mantello verde scuro e la chiave alla cintura. Chiedigli chi è.','He’s the man in the dark green cloak with a key at his belt. Ask him who he is.']);
  guide(10,1,null,['Aila è a destra, vicino a Mara. Vuole chiedere a Lucius del messo.','Aila is on the right, next to Mara. She wants to ask Lucius about the messenger.']);
  guide(10,5,null,['Lucius è rimasto in cortile, sotto la grondaia. Chiedigli di Astrid.','Lucius is still in the yard, under the gutter. Ask him about Astrid.']);
  guide(11,2,null,['Lucius è accanto alla scala. Sa quali carte temono di più l’acqua.','Lucius is beside the stairs. He knows which papers fear the water most.']);
  guide(11,5,null,['Mara è davanti agli scaffali e ha la leva pronta. Decidi dove mandare Edwin.','Mara is in front of the shelves with the lever ready. Decide where to send Edwin.']);
  guide(12,0,null,['Lucius è accanto alla cassa aperta, a sinistra. Chiedigli che cosa faceva qui tua madre.','Lucius is by the open chest on the left. Ask him what your mother was doing here.']);
  guide(12,2,null,['Aila è a destra, vicino alla candela. Ha rifatto un conto di Astrid.','Aila is on the right, beside the candle. She has redone one of Astrid’s sums.']);
  guide(13,2,null,['Einar è vicino alla porta, a sinistra. Ti guarda come se fossi una prova.','Einar is near the door on the left. He’s looking at you as if you were evidence.']);
  guide(13,4,['Passa il panno a Einar','Pass the cloth to Einar'],['Scegli il panno nella borsa e tocca Einar, a sinistra del pozzo.','Select the cloth in your bag and tap Einar, to the left of the well.']);
  guide(13,5,null,['Torna da Aila, a destra del tavolo. Ha messo vicine due date.','Go back to Aila, to the right of the table. She has put two dates side by side.']);
  guide(14,0,null,['Aila è in piedi a destra della panca. Dille che cosa hai fatto.','Aila is standing to the right of the bench. Tell her what you did.']);
  guide(14,5,null,['Aila è ancora accanto alla panca. Dille che con Yrsa non ce l’hai fatta.','Aila is still beside the bench. Tell her you couldn’t face Yrsa.']);
  guide(15,2,null,['Sigurd è dietro il leggio, a destra. Ti sta chiamando.','Sigurd is behind the stand on the right. He’s calling you.']);
  guide(15,5,null,['Lucius è a sinistra, con una mano alzata. Vuole sapere che cosa hai percepito.','Lucius is on the left with one hand raised. He wants to know what you sensed.']);
  guide(16,1,null,['Lucius è seduto sulla panca di pietra, a destra. Ha una domanda sul ragazzo dell’archivio.','Lucius is sitting on the stone bench to the right. He has a question about the boy in the archive.']);
  guide(17,0,null,['Aldred è accanto alle forme di formaggio, a sinistra. Chiedigli della storia su York.','Aldred is beside the wheels of cheese on the left. Ask him for his story about York.']);
  guide(17,1,['Prendi una moneta dal borsello','Take a coin from your purse'],['Tocca il borsello alla cintura di Fionn. L’argento andrà nella borsa.','Tap the purse at Fionn’s belt to put the silver in the bag.']);
  guide(17,2,['Paga Aldred','Pay Aldred'],['Scegli la moneta nella borsa e tocca Aldred, accanto al formaggio.','Select the coin in your bag and tap Aldred, beside the cheese.']);
  guide(17,3,null,['Svan è vicino ai muli, col berretto rosso. Quella spilla gli ricorda qualcosa.','Svan is near the mules in his red cap. That brooch reminds him of something.']);
  guide(17,5,['Rispondi ad Aila','Answer Aila'],['Aila è accanto al tavolo con la corda. Vuole sapere dove mettere il nome di Astrid.','Aila is by the table with the cord. She wants to know where to put Astrid’s name.']);
  guide(18,4,null,['Lucius è in cima al Vallo. Chiedigli che cosa sa davvero del primo Lucius.','Lucius is on top of the Wall. Ask him what he really knows about the first Lucius.']);

  // Each step stores its public discovery. The third column names the reader
  // who sees the corresponding private version:
  // a secret stays with those who know it, and nobody reads about himself by
  // name.
  var opened={
    '0.3':[['Il patto del 410. Chi resta al Vallo sorveglia i granai, tiene aperta la strada e custodisce i nove segni.','The pact of 410. Those who stay at the Wall guard the granaries, keep the road open and look after the nine marks.']],
    '0.5':[['I nove segni sono incisi in una pietra del Vallo. Già allora nessuno sapeva chi li avesse fatti.','The nine marks are carved into a stone at the Wall. Even then nobody knew who had made them.']],
    '1.2':[['La seconda barca ha virato troppo presto. La corrente l’ha spinta oltre il palo.','The second boat turned too early. The current pushed it past the post.']],
    '1.4':[['Astrid cercava il Vallo. Haldor non vuole dire perché, e due volte ha esitato prima di rispondere.','Astrid was looking for the Wall. Haldor won’t say why, and twice he hesitated before answering.']],
    '2.5':[['La striscia nel mantello del messo dice: ultima stazione, muro, custode. E poi: «La donna non è tornata al nord».','The strip in the messenger’s cloak says: last station, wall, custodian. And then: “The woman did not return north.”']],
    '3.4':[['Haldor ci vieta di andare a sud. Svan ci porta solo se Sigurd sceglie da che parte stare.','Haldor forbids us to go south. Svan will take us only if Sigurd chooses a side.'],
      ['Mio padre ci vieta di andare a sud. Svan ci porta solo se scelgo da che parte stare.','My father forbids us to go south. Svan will take us only if I choose a side.','sigurd']],
    '4.3':[['Siamo partiti. Haldor ha paura di qualcosa e non dice di che cosa. Runa manda un involto sigillato a Muirenn.','We’ve left. Haldor is afraid of something and won’t say what. Runa is sending a sealed packet to Muirenn.']],
    '5.2':[['Al timone bastano piccole correzioni. Chi corregge troppo fa girare la nave da solo.','Small corrections are enough at the helm. Oversteer and you turn the ship yourself.']],
    '5.4':[['Da sud arrivano notizie di un ponte crollato e di un pedaggio. Sigurd vuole vedere Miklagarðr.','News from the south: a fallen bridge and a toll. Sigurd wants to see Miklagarðr.'],
      ['Da sud arrivano notizie di un ponte crollato e di un pedaggio. Voglio vedere Miklagarðr.','News from the south: a fallen bridge and a toll. I want to see Miklagarðr.','sigurd']],
    '6.5':[['Astrid scrisse a Muirenn che il Vallo importa perché qualcuno conservò qualcosa. Aila aveva già letto quella lettera.','Astrid wrote to Muirenn that the Wall matters because someone kept something. Aila had already read that letter.']],
    '7.3':[['L’oste ha visto uomini armati a sudovest. Svan e Ketil hanno cambiato strada.','The innkeeper saw armed men to the southwest. Svan and Ketil changed our route.'],
      ['Niall vuole la rotta di Sigurd. Ho bruciato il foglietto. La pedina con i tre tratti è rimasta a me.','Niall wants Sigurd’s route. I burned the note. I kept the piece with the three strokes.','fionn'],
      ['Niall voleva la rotta di Sigurd. Fionn ha bruciato il foglietto e ha tenuto la pedina con i tre tratti.','Niall wanted Sigurd’s route. Fionn burned the note and kept the piece with the three strokes.','aila']],
    '8.4':[['Ketil è morto alla gola perché noi passassimo. Non sappiamo chi ha mandato quegli uomini.','Ketil died at the gorge so that we could cross. We don’t know who sent those men.']],
    '9.5':[['Al Vallo ci sono nove incisioni, la parola «Manent…» e muri sotto l’erba. La cenere era fresca.','At the Wall there are nine carvings, the word “Manent…” and walls beneath the grass. The ash was fresh.']],
    '10.5':[['Lucius conosceva Astrid. Crede che il messo si chiamasse Oswin.','Lucius knew Astrid. He thinks the messenger’s name was Oswin.']],
    '11.5':[['«Roma qui può anche essere finita. Noi no.» La frase compare tre secoli dopo il primo Lucius.','“Rome may be finished here. We’re not.” The words first appear three centuries after the first Lucius.']],
    '12.4':[['Astrid fu apprendista di Lucius. Quando i suoi uomini la persero, a sud del Vallo, era viva.','Astrid was Lucius’s apprentice. When his men lost her, south of the Wall, she was alive.']],
    '13.5':[['Haldor ordinò di trattenere Astrid in segreto, senza farle danno. Non sappiamo chi ricevette l’ordine, né quando.','Haldor ordered Astrid held in secret and unharmed. We don’t know who received the order, or when.']],
    '14.5':[['Fionn e Aila hanno parlato a lungo dietro la casa di Lucius. Non hanno detto di che cosa.','Fionn and Aila talked for a long time behind Lucius’s house. They didn’t say what about.'],
      ['Undici rapporti a Niall, forse dodici. Nessuno diceva dove e quando. Messi in fila, qualcuno poteva indovinare la strada.','Eleven reports to Niall, maybe twelve. None gave a place and a date. Put together, someone could guess the route.','fionn'],
      ['Fionn ha mandato undici rapporti a Niall, forse dodici. Messi in fila, qualcuno poteva indovinare la strada.','Fionn sent Niall eleven reports, maybe twelve. Put together, someone could guess the route.','aila']],
    '15.5':[['Il coltello «di Decimus» sostituisce un originale perduto. L’Eco di Einar mostra una storia, non una prova.','The “Decimus” knife replaces a lost original. Einar’s Echo shows a story, not proof.'],
      ['Il coltello «di Decimus» sostituisce un originale perduto. Il mio Eco mostra una storia, non una prova.','The “Decimus” knife replaces a lost original. My Echo shows a story, not proof.','einar']],
    '16.4':[['Sigurd e Lucius hanno parlato da soli sul Vallo. Sigurd non vuole dire di che cosa.','Sigurd and Lucius talked alone on the Wall. Sigurd won’t say what about.'],
      ['Lucius vorrebbe che un giorno portassi il suo nome. Ho detto di no. Einar sa solo che c’è qualcosa.','Lucius would like me to bear his name one day. I said no. Einar only knows there is something.','sigurd']],
    '17.5':[['Una donna con la cicatrice e la spilla di Astrid passò da York dopo la fuga. Probabile, non certo.','A woman with Astrid’s scar and brooch passed through York after the escape. Probable, not certain.']],
    '18.5':[['Niente prova che il primo Lucius abbia creato i Nove Marchi. A Haldor chiederemo dell’ordine, poi lo ascolteremo.','Nothing proves the first Lucius created the Nine Marks. We’ll ask Haldor about the order, then listen.']],
    '19.4':[['Una donna che si fa chiamare Anna segue il segno verso est. Sul retro di un foglio ha scritto un nome: Einar.','A woman who calls herself Anna follows the mark east. On the back of a sheet she wrote a name: Einar.']]
  };
  // 7.4 stored these last lines. Both sentences have been rewritten since.
  var oldNotes={
    'All’alba ripartiamo. La strada a sudovest è sorvegliata. Seguendo il consiglio dell’oste prendiamo il sentiero lungo il torrente.':'7.3',
    'Fionn gira la pedina che nascondeva il messaggio. Tre tagli come sulla guaina. La rimette in tasca.':'8.4',
    'Fionn, da solo, gira la pedina. Tre incisioni come sul fodero. Chi ha fatto quel segno?':'8.4',
    'Era un argomento mio. Insopportabile.':'10.5'
  };
  Object.keys(opened).forEach(function(k){
    var p=k.split('.'),last=storyData[Number(p[0])].steps[Number(p[1])].after.split('|').pop().split('>').pop();
    oldNotes[last]=k;
    var memo=opened[k][0][0];
    storyData[Number(p[0])].steps[Number(p[1])].memo=memo;
    oldNotes[memo]=k;
    opened[k].forEach(function(r){casePhrase(r[0],r[1]);});
  });
  function reading(line){
    if(!caseOwn(oldNotes,line))return line;
    var k=oldNotes[line],rows=opened[k],who=heroId();
    // Aila hears about the bone piece in XIV.
    if(k==='7.3'&&who==='aila'&&!f('c14s4'))return rows[0][0];
    return (rows.find(function(r){return r[2]===who;})||rows[0])[0];
  }
  // Lucius used to be listed among the faces nine chapters before anyone
  // met him. His page appears when the door opens, in X.
  function met(){return page().ch>9?bio:bio.filter(function(b){return b[0]!=='lucius';});}
  function asMet(run){
    var all=bio;
    try{bio=met();return run();}finally{bio=all;}
  }
  var leaf=journal,leaves=bookCount;
  bookCount=function(){return asMet(leaves);};
  journal=function(){
    var all=S.notes;
    try{S.notes=all.map(reading);asMet(leaf);}finally{S.notes=all;}
  };

  // A clue is signed by whoever saw the place, yet it was worded for whoever
  // holds the notebook now: in IV “Yard · Einar” spoke as Sigurd. Name and
  // describe the place as the witness did, in his latest chapter there.
  var clues=exploreNotes6;
  exploreNotes6=function(){
    var rows=clues(),id=S.id,ch=page().ch,who=heroId();
    function words(t){var a=t.split('~');return L(a[0],a[1]||a[0]);}
    expeditions6.areas.forEach(function(a){
      var d=S.explore6&&S.explore6.paths[a.id];
      if(d)d.seen.forEach(function(j){
        var by=d.authors&&d.authors[j],at=ch,signed=' · '+names[by];
        if(!by||by===who)return;
        var row=rows.find(function(r){return r.title===words(a.sites[j][0])+signed;});
        while(at&&!(storyData[at].hero===by&&a.on(at)))at--;
        if(!row||!at)return;
        try{
          S.id=storyData[at].id;
          row.title=words(a.sites[j][0])+signed;
          row.body=words(a.description7&&a.description7(j,at)||a.sites[j][3]);
        }finally{S.id=id;}
      });
    });
    return rows;
  };

  // Games saved in 7.4 carry the old sentences in an open dialogue and in
  // the log. Show the new ones on the same line, in both languages.
  var reworded=reworded75={
    'La sera trovo Sigurd sulla passerella. Lancia una pietra contro un palo. Centro.':
      'La sera trovo Sigurd ai piedi della passerella. Lancia una pietra contro un palo. Centro.',
    'Il giorno dopo, verso mezzogiorno. In archivio Aila ed Einar cercano tracce del Vallo. La terza tavoletta parla di lana venduta a Birsay.':
      'Il giorno dopo, verso mezzogiorno. In archivio, con Aila, cerco tracce del Vallo. La terza tavoletta parla di lana venduta a Birsay.',
    'La mano ricade. Lifolf cerca il battito. «È morto.» Runa raccoglie la busta. Sotto il mantello luccica una fibbia di bronzo.':
      'La mano ricade. Lifolf cerca il battito. «È morto.» Runa raccoglie la busta. Sotto il mantello luccica una fibbia di bronzo. Fionn guarda il morto, la busta, la fibbia. Troppo in fretta.',
    'Sul pontile Svan si raddrizza dalla botte.':
      'Più tardi troviamo Svan sul molo, sotto la pioggia.',
    'Alla quinta tappa, nella locanda, un mercante mi chiede se gioco ancora a fidchell. Spinge una pedina d’osso fuori dalla scacchiera, verso di me.':
      'Alla quinta tappa un mercante mi chiede se gioco ancora a fidchell. Spinge una pedina d’osso fuori dalla scacchiera, verso di me.',
    'L’ultima pietra è sulla tomba di Ketil. Gli uomini abbassano il capo. Yrsa stringe l’arpa.':
      'L’ultima pietra è sulla tomba di Ketil. Gli uomini abbassano il capo. Yrsa tocca la terra. L’arpa è accanto a lei.',
    'Sotto l’erba, a due dita, il lastricato. Più in là, sotto un blocco caduto, cenere fresca e uno stoppino.':
      'Sotto l’erba, a due dita, il lastricato. Più in là, in un cerchio di sassi, cenere fresca e uno stoppino.',
    'Era un argomento mio. Insopportabile.':
      'È un argomento che avrei usato io. Insopportabile.',
    'Prende a parte una tavoletta di cera. Riconosco il nome di Runa.':
      'Lucius tira fuori una tavoletta di cera tenuta a parte. Riconosco il nome di Runa.',
    'Yrsa ha sulle ginocchia il coltello di Ketil. Svan ricostruisce il passo con dei legnetti. Faccio tre passi verso di loro.':
      'Yrsa ha il coltello di Ketil alla cintura. Svan ricostruisce il passo con dei legnetti.',
    'Yrsa ha il coltello di Ketil alla cintura. Svan ricostruisce il passo con dei legnetti. Faccio tre passi verso di loro.':
      'Yrsa ha il coltello di Ketil alla cintura. Svan ricostruisce il passo con dei legnetti.',
    'Il mattino dopo, dalla mia parte del tavolo, vedo Lucius posare una fibbia davanti a Einar.':
      'Il mattino dopo, dalla mia parte del tavolo, vedo Lucius posare una fibbia avvolta in un panno davanti a Einar.',
    'Lucius riavvolge la fibbia. Einar l’ha lasciata sul tavolo.':
      'Lucius scioglie l’involto. Einar lascia la fibbia sul tavolo.',
    'Al tramonto salgo con Lucius sul Vallo. Si siede e sposta con due mani la gamba sinistra. Della torre resta un quadrato basso.':
      'Al tramonto salgo con Lucius sul Vallo. Si siede e sposta con due mani la gamba sinistra. Di una torre, più lontano, resta solo un quadrato basso.',
    'In archivio Aila stende una corda sul pavimento. Ogni nodo è un anno. Ogni legnetto, una notizia.':
      'In archivio Aila stende una corda sul tavolo. Ogni nodo è un anno. Ogni legnetto, una notizia.',
    'L’ultimo giorno l’archivio sembra più piccolo. Una copia ad Aila, una a Svan. Ne resta una.':
      'L’ultimo giorno il magazzino sembra più piccolo. Una copia ad Aila, una a Svan. Ne resta una.',
    'Prima di partire raggiungo Lucius in cima al Vallo.':
      'All’alba, prima di partire, raggiungo Lucius in cima al Vallo.',
    'Nel cortile Mara mi porge un panno spesso. È per me. Lo straccio con i documenti è già al sicuro.':
      'Nel cortile Mara mi porge un panno spesso. «Per gli oggetti.»'
  };
  Object.keys(reworded).forEach(function(old){
    if(!translations.en[reworded[old]])throw Error('7.5: '+reworded[old]);
    translations.en[old]=translations.en[reworded[old]];
  });
  // Two scenes have new lines at the end. A dialogue saved before or on the
  // line that changed goes on with the new ones, from the same place.
  var aboard=casePhrase('Fionn si alza dalla botte. Noi cinque salpiamo con Svan, Ketil e l’equipaggio.','Fionn gets up from the barrel. The five of us sail with Svan, Ketil and the crew.'),
      token=casePhrase('Fionn gira la pedina che nascondeva il messaggio. Tre tagli come sulla guaina. La rimette in tasca.','Fionn turns over the piece that held the note. Three cuts like those on the scabbard. He puts it back in his pocket.'),
      alone='Fionn, da solo, gira la pedina. Tre incisioni come sul fodero. Chi ha fatto quel segno?';
  function extended(d,log){
    [[aboard,storyData[4].steps[3]],[token,storyData[8].steps[4]],[alone,storyData[8].steps[4]]].forEach(function(e){
      var at=d.lines.findIndex(function(l){return l[1]===e[0];}),fresh=lines(e[1].after),last=log[log.length-1];
      if(at<0||d.index>at||!fresh.slice(0,at).every(function(l,i){return d.lines[i][0]===l[0]&&d.lines[i][1]===l[1];}))return;
      if(d.index===at&&last&&last[1]===e[0])last[1]=fresh[at][1];
      d.lines=fresh;
    });
  }
  var previous=upgradeSave;
  upgradeSave=function(q){
    q=previous(q);
    if(!q||q.volumeId!==book.id)return q;
    function current(row){if(Array.isArray(row)&&caseOwn(reworded,row[1]))row[1]=reworded[row[1]];}
    if(Array.isArray(q.log))q.log.forEach(current);
    if(q.talk&&Array.isArray(q.talk.lines)){
      q.talk.lines.forEach(current);
      extended(q.talk,Array.isArray(q.log)?q.log:[]);
    }
    return q;
  };
})();
