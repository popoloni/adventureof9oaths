// Volume I · At sea and along the coast. New scene state lives entirely in
// chapter flags. Neither the weather nor a player's reading speed moves a boat.
cast6('magnus','leif','Magnus');
cast6('donnchad','otryg','Donnchad');
function seaPaths6(paths){
 if(U.selected)return;
 var width=Math.min(370,1230/paths.length);
 paths.forEach(function(a,i){
  var x=817+(i-(paths.length-1)/2)*width;
  h(a[0],a[1],x,919,width-17,94,typeof a[2]==='string'?function(){enter(a[2]);}:a[2]);
  building[building.length-1].seaPath=true;
 });
}
function seaCrew6(orders,observation,master){
 n('magnus',376,803,master||'magnus>Se vedo le alghe troppo da vicino, intervengo. Fino ad allora, siete voi a governare.');
 n('sigurd',948,803,observation);
 n('aila',1208,801,orders);
}
function seaWind6(){
 var a=f('v6Angle');
 if(a<0)return 'Il vento è passato dietro la spalla sinistra. Gli scogli sono vicini.';
 if(a===1)return 'Sento il vento sulla guancia sinistra, ma la lana punta ancora verso poppa. Un colpo, due rapidi.';
 if(a>=2)return 'Vento in faccia. La lana punta a poppa. I colpi arrivano a coppie.';
 return 'Il vento preme sul fianco sinistro. La lana si tende di traverso. Tre colpi uguali.';
}
scene('v6capo',6,'ponte',682,
 'aila>Al primo capo il vento mi prende il fianco sinistro. Tienilo a mente.|sigurd>Tre colpi, tutti uguali. Le onde sul legno.|magnus>Guardate mentre c’è da guardare.',
 [['','Come riconoscerai la costa?','Osserva il promontorio, poi scegli la rotta con Aila.']],function(){
 function helm(){
  function turn(a){return function(){
   S.flags.v6Angle=a;S.flags.v6Start=a;S.flags.v6Trail=[];
   mark('v6Exit','Al primo capo, lana tesa di traverso, vento sul fianco sinistro. Tre colpi uguali.');
   if(a===2)mark('v6Wide');
   say(a===2?'sigurd>La barca di testa taglia il largo. Proviamoci anche noi!':'aila>Resto vicina alla costa. Finché si vede.','v6bianco');
  };}
  ask('Come passiamo il secondo capo?',[
   ['Tagliamo al largo.',turn(2)],
   ['Seguiamo il profilo della costa.',turn(1)],
   ['Ancora un’occhiata.',null]]);
 }
 seaCrew6(helm,f('v6PrivateAid')?'sigurd>Stavolta avvertimi come per le scorte. Sottovoce.':'sigurd>Le riserve di Runa le hai viste tu. La nebbia la vedo anche io.');
 h('costa','Profilo della costa',1117,303,578,207,earn('p6costa','Una fenditura, poi due scogli gemelli. Rame sulla riva. La cima spezzata è oltre la spiaggia.|aila>Lo segno. Fra i gemelli o dopo?|Dopo, dove il profilo si abbassa.',null,
 'Fenditura, scogli gemelli, spiaggia ramata, cima spezzata. La baia si apre dopo i gemelli.'));
 h('scia','La scia',299,409,428,111,earn('p6acqua','Dalla boa la schiuma corre verso est. La scia piega nella stessa direzione.',null,'La scia e la schiuma dietro la boa vanno a est.'));
 seaPaths6([['ordini','Passa il capo',helm]]);
});

scene('v6bianco',6,'ponte',700,function(){return 'n>La costa svanì. Per un momento si indovinava la vela di fianco. Poi sparì anche quella.|aila>A sinistra o a destra? E soprattutto, quando smetto di girare?'+'|'+seaWind6();},
 [['','Riporta la barca verso la baia','Gira a destra finché il vento torna sul fianco sinistro. Se lo senti alle spalle gira a sinistra. Poi tieni la rotta.']],function(){
 function order(delta){
  return function(){
   var trail=(f('v6Trail')||[]).slice(-5),a=Number(f('v6Angle'))+delta;
   trail.push(delta);S.flags.v6Trail=trail;
   if(a< -1||a>2){
    S.flags.v6Angle=f('v6Start')||1;
    return say('magnus>Remi fermi! Qui si sente il fondo. Vi riporto all’ultimo tratto sicuro.'+'|'+seaWind6());
   }
   S.flags.v6Angle=a;
   if(!delta&&!a)return say('sigurd>Tre colpi. Questa volta li ho sentiti anch’io.|aila>Tengo la prua. Ora ascolta davanti a noi.','v6parete');
   say(seaWind6());
  };
 }
 function orders(){
  ask('Un ordine per volta',[
   ['Un tratto a sinistra.',order(1)],
   ['Un tratto a destra.',order(-1)],
   ['Tieni così.',order(0)],
   ['Rallenta. Fammi ascoltare.',answer(seaWind6())]]);
 }
 seaCrew6(orders,function(){say(seaWind6());},'sigurd>Dobbiamo tornare?|magnus>Decidete voi.');
 h('lana','Lana sullo strallo',757,305,420,210,function(){say(seaWind6());});
 h('voce','Una voce nel bianco',301,302,307,187,function(){
  ask('«Da questa parte!»',[['Seguiamo la voce.',earn('v6Voice','n>La voce si allontanò. Il vento non era cambiato.|sigurd>E se l’altra barca stesse seguendo noi?')],['Restiamo qui.',null]]);
 });
 seaPaths6([['ordini','Ordini ad Aila',orders],['ascolta','Vento e onde',function(){say(seaWind6());}]]);
});

scene('v6parete',6,'scogli',719,'n>Gabbiani immobili a sinistra. Oltre le grida, il colpo secco dell’acqua sulle rocce.|sigurd>La spiaggia è a nord. Ma quale di quei varchi è il nostro?',
 [['v6Gap','Qual è il passaggio?','Indica il tratto basso dopo gli scogli gemelli. Sigurd ricorda il profilo.'],
 ['','Quanto ci sposta la corrente?','Confronta due volte la parete o ricorda la boa. Disegna un taglio verso nord-ovest e dai l’ordine ad Aila.']],function(){
 function check(){
  if(!f('v6Fix'))return earn('v6Fix','La crepa nera cade davanti alla punta della prua. Faccio un segno sul bordo.')();
  mark('p6acqua','La crepa arretra a sinistra della prua. Anche a remi fermi scivoliamo a est.');
  mark('v6Drift');
  say('La crepa adesso è a sinistra. E i remi sono fermi.|aila>Quindi siamo noi a muoverci verso est.');
 }
 function plot(){
  ask('Rotta da tracciare sul foglio',
   ['Nord','Nord-est','Nord-ovest'].map(function(label,i){return [label,function(){
    S.flags.v6Plot=i+1;S.flags.v6Tried=0;
    say('aila>Segnata. Dammi il segnale quando sei pronto.');
   }];}));
 }
 function sail(){
  if(!f('v6Gap'))return say('aila>Indica la spiaggia prima di farmi virare.');
  if(!f('v6Plot'))return plot();
  var p=f('v6Plot');S.flags.v6Tried=p;
  if(p!==3)return say(p===1?'sigurd>La baia ci scivola a sinistra!|magnus>Rimetto la prua sul riferimento. Guarda la crepa prima di riprovare.':'aila>Così aggiungo la forza dei remi alla corrente.|magnus>Indietro. Le rocce a est non perdonano.');
  say('sigurd>Se ci schiantiamo, ti odio.|Anche se non ci schiantiamo.|sigurd>Vero.','v6baia');
 }
 seaCrew6(sail,'sigurd>Prima i due fratelli di roccia. Poi la riva color rame. Quella bassa.',
  'magnus>Bene.|Bene cosa?|magnus>Continua.');
 h('varco','Profilo basso',1275,386,311,150,earn('v6Gap','Rame sulla battigia e la punta spezzata subito dopo. È qui.|aila>Nella foschia perdiamo il fondo. Disegna la rotta che vuoi prendere.'));
 h('gemelli','Tra gli scogli gemelli',278,295,371,210,'Vedo due punte. In mezzo, solo schiuma. La sabbia era più avanti.');
 seaPaths6([['crepa','Osserva la parete',check],['traccia','Traccia la rotta',plot],['ordini','Via, Aila!',sail]]);
});

// Both paths meet at the trial stone. All are reversible until the launch.
function bayExit6(){
 if(!f('v6Mark'))return say('aila>Torsten ci ha chiesto una prova dello sbarco. Lasciamo il segno.');
 if(!has('sasso')&&!onGround('sasso')){
  mark('v6Stone');give('sasso');
  return say('n>Sigurd fece scivolare una pietra piatta fra i piedi di Einar.|sigurd>Per il viaggio di ritorno. Se la tieni in bocca avremo un po’ di pace.|n>Einar la infilò in tasca.','v6ritorno');
 }
 enter('v6ritorno');
}
scene('v6baia',6,'baia',713,function(){
 if(!f('v6Laugh')){
  mark('p6rotta','La corrente ci spingeva a est. Aila ha virato a nord-ovest. Sigurd ha riso solo quando ha visto la baia.');
  mark('v6Laugh','Tre ragazzi sulla barca di Magnus. La baia era già visibile quando Sigurd ha riso.');
  return 'n>La baia emerse dal bianco. Solo allora Sigurd rise.|sigurd>Avevi ragione.|aila>Ho il segno della costa. Tu trova la pietra della prova.';
 }
 return '';
},[['v6Mark','Dov’è la pietra della prova?','Sali sulla cornice o percorri la spiaggia e raggiungi la pietra bianca.'],
 ['','Riparti per il porto','Scegli di salire sulla barca.']],function(){
 n('magnus',273,774,'magnus>La zavorra resta sul fondo. È lì che fa il suo mestiere.');
 n('sigurd',1082,762,'sigurd>Non stavo ridendo di te.|Lo so.|sigurd>Per una volta.');
 n('aila',1333,748,function(){say(f('v6High')?'La cima spezzata sembra intera da qui.|aila>La riconosceremo dalla fenditura. Tieni d’occhio quella.':'aila>Dall’alto vedresti anche il lato della roccia che ci aspetta al ritorno.');});
 seaPaths6([['spiaggia','Battigia','v6riva'],['cornice','Cornice alta','v6alto'],['riparti','A bordo',bayExit6]]);
});
var wayBay6=[['v6Mark','Trova la pietra di Torsten','Prosegui fino alla pietra bianca. Tocca la superficie chiara.'],['','Torna alla barca','Dalla battigia o dalla cornice raggiungi l’approdo e sali a bordo.']];
scene('v6riva',6,'baia',1090,'',wayBay6,function(){
 pickup('v6Stone','sasso',88,'piatto','Ciottolo piatto',902,732,200,125,function(){
  give('sasso');mark('v6Stone','Ho preso un ciottolo piatto sulla riva della baia. Mi sta nel palmo.');
  say('Così liscio che potrei farlo saltare sull’acqua.|sigurd>Allora lancialo.|No. Questo lo tengo.');
 });
 var pebble=building.find(function(q){return q.id==='piatto';});
 if(pebble)pebble.stance72=[753,808];
 n('sigurd',1328,537,'sigurd>Se racconto la nebbia a mio padre, ridi quando rido io. D’accordo?');
 seaPaths6([['approdo','Approdo','v6baia'],['pietra','Pietra bianca','v6pietra']]);
});
scene('v6alto',6,'baia',440,function(){
 if(f('v6High'))return '';
 mark('v6High','Al ritorno la cima pare intera. Ritrovare la fenditura e seguire la schiuma.');
 return 'n>Dall’alto le due metà della roccia combaciavano.|La cima sparirà al ritorno. La fenditura resterà.';
},wayBay6,function(){
 n('aila',1130,752,'aila>Al ritorno voglio vedere insieme la fenditura e il tetto della Casa. Fa’ un segno dove si incontrano.');
 seaPaths6([['approdo','Approdo','v6baia'],['pietra','Pietra bianca','v6pietra']]);
});
scene('v6pietra',6,'baia',444,'',wayBay6,function(){
 n('aila',953,763,'aila>Tre segni e tre barche già lontane. Speravo che almeno una si fosse persa.');
 h('segna','Pietra di Torsten',726,602,242,207,function(){
  if(f('v6Mark'))return say('Quattro segni. Il nostro è quello più basso.');
  mark('v6Mark');say('n>Einar tenne la pietra ferma. Aila lasciò il quarto segno.|aila>Tu vuoi scendere di là? Ci vediamo alla barca.');
 });
 building[building.length-1].stance72=[533,762];
 seaPaths6([['spiaggia','Battigia','v6riva'],['cornice','Cornice alta','v6alto']]);
});
scene('v6ritorno',6,'ponte',599,function(){return f('v6High')?'aila>Riconosci la fenditura? La schiuma va dall’altra parte.|sigurd>La rimessa è oltre quel tetto.':'sigurd>Dov’è finita la cima spezzata?|magnus>Vista da qui pare intera. Metti la fenditura sotto il tetto della Casa.';},
 [['','Quando virare verso casa?','Aspetta un tratto. Quando la fenditura e il tetto coincidono, correggi a sud.']],function(){
 var phase=Number(f('v6Phase')),state=[
  'Il tetto è ancora a sinistra della fenditura. La schiuma si è invertita.',
  'Tetto e fenditura coincidono. In mezzo, lo stendardo strappato.',
  'Il tetto è a destra della fenditura. Abbiamo oltrepassato la rimessa.'][phase];
 function steer(){
  ask('Quanto aspettiamo?',[
   ['Tieni i remi per cinque minuti.',function(){
    if(phase===2){S.flags.v6Phase=0;return say('magnus>Rifacciamo il giro, prima che ci tocchi tornare a piedi.');}
    S.flags.v6Phase=phase+1;say(phase?'sigurd>Lo stendardo è già alle spalle!':'sigurd>Lo stendardo. È proprio in mezzo!');
   }],
   ['Correggi a sud.',function(){
    if(phase===1)return say('aila>Ora!|n>Lo scafo scivolò sotto lo stendardo. Al molo erano già ormeggiate tre barche.','v6porto');
    S.flags.v6Phase=0;say(phase?'magnus>Troppo tardi. Vi riporto all’imboccatura.':'aila>Presto! Siamo ancora di traverso alla bocca del porto.');
   }],
   ['Ripeti la rotta di andata.',answer('aila>Con la corrente rovesciata? Finiremmo in mare aperto. Guarda il tetto.')]
  ]);
 }
 seaCrew6(steer,state,'Stai usando lui come segnale.|sigurd>Le persone sono più facili delle coste.|magnus>Vi sento.|sigurd>Era voluto.');
 // The cleft stays still. The roof moves only on an order, never on a look.
 h('fenditura8',caseL('Fenditura','Cleft'),744,368,176,101,function(){
   if(f('v6Sight8'))return say(state);
   mark('v6Sight8');
   say((f('v6High')?'La cima sembra intera. Ma dalla cornice ho visto dove si separa.':'Dalla spiaggia non si vedeva. Ora fra le due punte passa un filo di cielo.')+
     '|aila>Tieni d’occhio il tetto, io guardo la prua.|'+state);
 });
 h('prua8','Prua',750,480,100,111,function(){
   say('La schiuma passa dall’altro lato della prua. La corrente è cambiata.|aila>Guarda il tetto rispetto alla fenditura.');
 });
 seaPaths6([['osserva','Allineamento',answer(state)],['ordini','Ordini ad Aila',steer]]);
});
scene('v6porto',6,'porto',594,'torsten>Ultimi. Perché avete perso tanto tempo?',[['','Quanto è costato il ritorno?','Rispondi a Torsten sul molo.']],function(){
 n('yrsa',1281,752,'yrsa>Ho visto Sigurd ridere quando siete arrivati. Rideva anche prima?');
 n('aila',1000,733,'aila>L’attesa è stata una manovra. Diglielo.');
 n('sigurd',771,756,'sigurd>Gli dico che l’ultima virata è stata una mia idea?');
 n('torsten',282,764,function(){
  ask('Perché siete ultimi?',[
   ['Si era invertita la corrente.',answer('torsten>Bene.|Tutto qui?|torsten>Vuoi una canzone?|yrsa>Posso farla io.|torsten>Era una domanda retorica.|yrsa>Troppo tardi.','v7panche')],
   ['Volevo essere sicuro prima di virare.',answer('torsten>Quattro barche uscite, quattro tornate. È l’unica conta che m’interessa.|yrsa>Allora posso cantarla come voglio?','v7panche')]
  ]);
 });
});
scene('v7panche',7,'canto',702,function(){
 if(f('v7First'))return '';
 mark('v7First');
 return 'n>Una settimana dopo. Una famiglia si strinse sulla panca. Un marinaio posò il cucchiaio.|n>Yrsa sfiorò la spilla di sua madre, cercò lo sguardo di Fionn e attaccò.|yrsa>E Sigurd sfidò il vento con una risata!';
},[['','Chi sta ascoltando Yrsa?','Osserva la folla o entra nella sala fra i compagni.']],function(){
 h('sala','Il ritornello',750,424,469,482,earn('v7Pin','n>Le mani sulle tavole battevano il tempo. Yrsa rallentò una sola sillaba e tutta la sala rallentò con lei.'));
 seaPaths6([['panche','Alle panche',function(){
   if(f('v7Panche8'))return say('Di nuovo quella risata. Ogni volta c’è un’onda più alta.');
   mark('v7Bench');mark('v7Panche8','Alla seconda strofa la risata di Sigurd era diventata una sfida alla morte.');
   say('voce>Con la schiuma alla gola, rideva!|voce>Io ho sentito dire che ha riso in faccia alla morte.|'+
     (f('v7Stalle8')?'Fionn ha ragione. Dovrebbero chiederlo a Sigurd.':'L’ho sentito anch’io. Ma avevo già i piedi asciutti. Quasi.'));
 }],
 ['fuoco','Al fuoco',earn('v7Pin','n>Alla prima strofa Yrsa teneva una mano sulla spilla. Ora l’aveva lasciata. Ogni viso era girato verso di lei.')],
 ['seggio','Verso il seggio','canto']]);
});
scene('v7stalle',7,'stalle',532,'',[['','Che cosa canta il cortile?','Ascolta Fionn o torna alla festa.']],function(){
 n('fionn',955,748,function(){
  if(f('v7Stalle8'))return say('fionn>Direi che la risata è di Sigurd.');
  mark('v7Bench');mark('v7Stalle8');
  say((f('v7Panche8')?'Alle panche dicono che ha riso in faccia alla morte.|fionn>Allora fra due giorni avrà ucciso il mare a mani nude.':'fionn>Fra due giorni avrà ucciso il mare a mani nude.')+
    '|Dici che dovrei correggerla?|fionn>Direi che la risata è di Sigurd.');
 });
 seaPaths6([['sala','Torna alla festa','canto']]);
});

scene('v8via',8,'salitacasa',683,function(){
 if(f('v8Walk'))return '';
 mark('v8Walk');
 return 'leif>Vieni con me alla cappella. Dopo ci aspetta una barca da rimettere insieme.|E se mi perdo?|leif>Segui le impronte di chi voleva perdersi prima di te.';
},[['','Accompagna Leif','Scegli il sentiero dei campi o segui il muro fino alla cappella.']],function(){
 // The last step belongs to the last line. Re-entering the fork never calls him back.
 if(U.talk&&U.talk.lines.length===3)n('leif',U.talk.index===2?1185:950,731,'leif>Gli zoccoli lasciano una traccia profonda. I ragazzi che vogliono seguirmi, ancora di più.');
 function follow(id){return function(){
  if(!f('v8Trail74'))S.flags.v8Trail74=id;
  enter(id);
 };}
 seaPaths6([['campi','Per i campi',follow('v8campi')],['muro','Lungo il muro',follow('v8muro')]]);
});
var toChapel6=[['','Sul sentiero della cappella','Sali alla cappella e parla con Leif.']];
scene('v8campi',8,'salitacasa',1060,'',toChapel6,function(){
 if(f('v8Trail74')!=='v8muro')n('leif',701,755,earn('v8Field','leif>Ti somiglia, quella pecora.|Cos’ha fatto?|leif>Ha scavalcato tre muri per finire nello stesso campo.'));
 seaPaths6([['via','Bivio','v8via'],['cappella','Alla cappella','v8cappella']]);
});
scene('v8muro',8,'pietre',424,'',toChapel6,function(){
 if(f('v8Trail74')!=='v8campi')n('leif',780,736,'leif>Guardale da questa parte. Segui i tagli fino al bordo della pietra.');
 h('tracce','Tracce nel muro',1319,510,252,268,earn('v8Reuse',f('v8Trail74')==='v8campi'?
 'Un’incisione che finisce dove comincia la malta.|L’incisione è più antica del muro.':
 'Un’incisione che finisce dove comincia la malta.|leif>Allora cos’è venuto prima?|L’incisione.',null,
 'Una pietra può essere più antica del muro che la contiene.'));
 seaPaths6([['via','Bivio','v8via'],['cappella','Alla cappella','v8cappella']]);
});
scene('v8cappella',8,'cappella',609,'',
 [['p8leif','Dove ha già visto quei segni?','Chiedi a Leif che cosa cercava Astrid.'],
 ['','La barca di Leif','Scendi al cantiere quando vuoi.']],function(){
 n('leif',344,757,function(){
  if(f('p8leif'))return say('leif>La barca ci aspetta. Einar? La carta. Le domande corrono più in fretta quando il vento le aiuta.');
  mark('p8leif','Astrid chiese a Leif se avesse visto i Marchi in un monastero.');
  say('n>Einar spiegò il disegno dei Marchi.|Conosci questi segni?|leif>No.|Mia madre?|leif>Astrid mi mostrò una volta qualcosa di simile.|leif>Mi chiese se l’avevo visto in un monastero. Le dissi di no.|Poi?|leif>Si arrabbiò.|leif>Astrid aveva la curiosa abitudine di considerare personalmente offensiva l’ignoranza altrui.|Sembra proprio lei.|leif>Se cerchi qualcuno che possieda tutte le risposte, finirai per fidarti della persona sbagliata.');
 });
 h('croce','Croce sulla pietra',1100,514,223,318,earn('v8Reuse','voce>La croce consacra la soglia.|leif>Per il prete è la soglia. Guarda sotto il braccio della croce.|Una curva più vecchia, che continua sul fianco.',null,
 'Una pietra può essere più antica del muro che la contiene.'));
 seaPaths6([['campi','Ai campi','v8campi'],['muro','Al muretto','v8muro'],['cantiere','Al cantiere',function(){
  if(!f('p8leif'))return say('Prima di scendere voglio parlare a Leif del disegno.');
  enter('riparazione');
 }]]);
});

scene('v8scafo',8,'ponte',279,'leif>Ascolta anche dopo il colpo. Quanto dura la vibrazione?',
 [['','Quale tavola nasconde il marcio?','Usa il ciottolo su più punti. Tocca a mani libere la tavola di mezzo per sollevarla.']],function(){
 n('leif',1275,766,'leif>Una tavola sana risponde fino all’altro capo. Quella marcia inghiotte il colpo.');
 ['Tavola verso prua','Tavola al centro','Tavola verso poppa'].forEach(function(title,i){
  h('asse'+i,title,744,365+125*i,675,110,function(k){
   if(k){
    soundCue(i===1?'hollow':'stone');
    mark('v8Tap'+i);S.flags.v8Last=i+1;
    return say(i===1?'Un tonfo. La vibrazione muore sotto la mano.':
     i?'Un colpo chiaro. Sento la coda del suono fino al gomito.':
     'Un colpo secco. Il legno canta ancora quando sollevo il ciottolo.');
   }
   ask(title,[['Solleva questa tavola.',function(){
    if(i!==1){mark('v8Tough'+i);return say('sigurd>Non si piega neppure. Vuoi davvero spaccarla? Prova a sentire come risponde la prossima.');}
    mark('p8asse');
    say('n>Il bordo cedette sotto la prima pressione. Sotto il legno, una curva.|'+
      (f('ribattini8')?'leif>I ribattini tengono giù la tavola. La curva continua sotto.|Allora era lì prima che tu la fissassi.|leif>Questa tavola, sì. Della barca non so dirti.|':'')+
      'sigurd>Rimetti in tasca quel sasso prima di perderlo. Vieni a guardare dalla prua.','riparazione');
   }],['Prima voglio battere col ciottolo.',null]]);
  },'sasso');
 });
 seaPaths6([['porto','Torna in cantiere','riparazione']]);
});
scene('v7sguardo',7,'sguardo',600,function(){
 if(f('p7sguardo'))return '';
 mark('p7sguardo','La moneta d’argento di Sigurd è un premio. Haldor gliela diede a otto anni.');
 return 'haldor>Finalmente una canzone in cui mio figlio non cade in acqua!|n>Sigurd abbassò il mento. Un bordo d’argento affiorava fra le dita.|sigurd>Avevo otto anni quando me la diede. Avevo vinto.';
},[['','Chi guarda Sigurd?','Torna alla festa e parlane con lui.']],function(){
 h('padre','Il sorriso di Haldor',692,298,388,328,'Mentre la sala canta Haldor ride. Sigurd aspetta il momento esatto in cui si volta.');
 h('sguardo','Lo sguardo di Sigurd',1260,465,374,480,'Non ha guardato Yrsa neanche una volta.');
 seaPaths6([['sala','Torna alla festa','canto']]);
});
scene('v9luce',9,'archivio',185,'aila>Reggi tu l’angolo di sinistra. Io tengo fermo l’altro. Qui sopra c’è una H intatta.',
 [['p9luce','Che cosa resta sul margine?','Inclina la lettera di lato e confronta i tratti con la H sopra.'],
 ['','Ritorna al leggio','Tocca il leggio e scegli come trascrivere la riga.']],function(){
 n('aila',1275,821,'aila>Stessa mano, stessa traversa obliqua. Vedi una seconda lettera?|Vorrei.|aila>Anch’io.');
 h('confronto','Confronta le due righe',715,458,693,407,function(){
  if(f('v9Angle')!==2)return say('La macchia nasconde la traversa. Cambiamo l’angolo della luce.');
  mark('p9luce');say('La prima lettera sembra una H. Le altre sono sparite.|aila>Forse. Il bordo è rovinato.|Tu rendi tutto più difficile.|aila>È il mio dono.');
 });
 seaPaths6([['fronte','Di fronte',function(){S.flags.v9Angle=1;say('Il riflesso cancella l’inchiostro più pallido.');}],
  ['lato','Di taglio',function(){S.flags.v9Angle=2;say('Il solco del pennino getta un’ombra corta. Ora posso confrontare le righe.');}],
  ['leggio','Al leggio','carte']]);
});

// The upper part of the frame is free of the walk lane. A bearing, the last
// commands and the next arrival line are drawn from the actual simulation.
function seaBefore6(){
 if(S.walk6||page().ch<6||page().ch>10)return;
 var id=S.id,t=(U.perform||0)*.001,i,j;
 switch(id){
 case 'prova':
  if(f('p6palo')){
   for(i=0;i<3;i++)line([263,378+i*(36+i*5),295,375+i*(36+i*5)],cream,5);
  }
  if(f('v6Lean')||f('p6varo')){
   line([1092,669,1421,610],'#d9ececa8',5);
   line([1092,659,1421,f('p6varo')?600:647],'#edc473',4);
  }
  break;
 case 'v6capo':
 case 'v6bianco':
  if(id==='v6bianco'){
   // The mast and the crew stay visible. The horizon and other sail vanish.
   box(0,0,1500,410,0,'#c7d7e1fa');
   for(i=0;i<14;i++)box(0,409+i*10,1500,11,0,'#c7d7e1'+['f8','ef','e5','d6','c8','b7','a5','91','7b','65','4d','36','22','10'][i]);
   for(i=0;i<6;i++)oval(745+665*Math.cos(.18*t+i*2),100+i*55,613,56,'#e1e9ef49');
  }
  var a=id==='v6capo'?0:Number(f('v6Angle'));
  var angle=[-.64,0,.68,1.48][a+1]||0;
  line([751,236,749,456],'#30281f',13);
  line([748,236,746,452],'#b17f4b',4);
  draw('save');draw('move',751,271);draw('turn',angle);
  var sway=Math.sin(t*2.7)*6;
  poly([0,0,64,-6,121,3+sway,171,-3+sway,146,11,172,26+sway,121,31+sway,60,21,0,27],'#a33426','#512821',3);
  line([2,4,62,0,123,9+sway,146,7+sway],'#d89558',4);
  draw('restore');
  if(id==='v6bianco'){
   var trail=Array.isArray(f('v6Trail'))?f('v6Trail'):[];
   if(trail.length){
    box(1011,265,430,89,13,'#e8d4a9ed','#633d23',3);
    trail.forEach(function(turn,ix){
     var x=1051+ix*69,y=309;
     draw('save');draw('move',x,y);draw('turn',turn*Math.PI/2);
     line([0,21,0,-18,-10,-6,0,-18,10,-6],ink,4);draw('restore');
    });
   }
  }
  break;
 case 'v6parete':
  var fix=f('v6Fix'),drift=f('v6Drift'),p=f('v6Plot');
  if(fix)line([748,433,748,486],gold,5);
  if(drift)line([654,484,662,514],cream,4);
  if(p||fix){
   var sx=660,sy=271;
   box(sx-178,sy-111,356,228,14,'#39241580','#4e372e',3);
   box(sx-181,sy-116,356,228,14,'#f3dbadf7','#825631',3);
   txt('N',sx,sy-84,28,ink,'book');
   line([sx-155,sy-61,sx+151,sy-61],'#9c7d58',2);
   line([sx,sy-62,sx,sy+85],'#988059',2);
   if(p){
    var off=[0,0,75,-75][p];
    line([sx,sy+78,sx+off,sy-55],'#273b60',5);
    oval(sx+off,sy-55,7,7,'#273b60');
    if(f('v6Tried'))line([sx,sy+78,sx+off+75,sy-55],'#9e4328',5);
   }
   if(fix){
    oval(sx-(drift?75:0),sy-55,9,9,'#805b28');
    if(drift)line([sx-70,sy-35,sx-12,sy-35,sx-25,sy-44,sx-12,sy-35,sx-25,sy-26],'#805b28',3);
   }
   oval(sx,sy+78,9,9,ink);
  }
  for(i=0;i<3;i++){
   var bx=185+i*102,by=197+i%2*37;
   line([bx-27,by,bx-11,by-5,bx,by+5,bx+10,by-4,bx+27,by],'#152632',4);
  }
  break;
 case 'v6alto':
 case 'v6riva':
 case 'v6pietra':
  draw('save');
  if(id==='v6alto'){
   draw('move',-174,-85);draw('scale',1.19,1.19);
  }else if(id==='v6riva'){
   mare74BayCamera();
  }else{
   draw('move',-450,-270);draw('scale',1.32,1.32);
  }
  scenePic('baia');draw('restore');
  if(id==='v6pietra')mare74Marker();
  break;
 case 'v6ritorno':
  mare74Return(Number(f('v6Phase')));
  break;
 case 'v8campi':
  draw('save');draw('move',-455,-255);draw('scale',1.36,1.36);scenePic('salitacasa');draw('restore');break;
 case 'v8scafo':
  box(0,0,1500,1000,0,'#100d116b');
  break;
 case 'v9luce':
  box(0,0,1500,1000,0,'#1c212b83');
  break;
 case 'v10dietro':
 case 'v10fuoco':
  box(0,0,1500,1000,0,'#10173566');
  if(id==='v10fuoco')mare74Letters();
  break;
 }
}
function seaAfter6(){
 if(S.walk6||page().ch<6||page().ch>10)return;
 var t=(U.perform||0)*.001,id=S.id,i,j;
 if(id==='v8scafo'){
  // Echo length, not a colour code, identifies the decayed plank.
  box(367,257,754,456,13,'#241711f2','#a47646',4);
  for(i=0;i<3;i++){
   var y=365+125*i;
   box(394,y-56,700,112,7,'#8e5632','#2a1c16',4);
   for(j=0;j<6;j++){
    var yy=y-42+j*17;
    line([403,yy,597,yy+4*Math.sin(j),727,yy+4,909,yy-3,1085,yy+3],j%2?'#5e352898':'#c7834587',2);
   }
   // Clinker rivets with a worn, rounded head. Screws came much later.
   [426,1060].forEach(function(x){
    oval(x,y+2,13,12,'#2a1c1699');
    oval(x,y,11,11,'#443933','#6e5a44',2);oval(x-3,y-4,3.5,3,'#a39476');
   });
   if(f('v8Tap'+i)){
    var end=i===1?10:29;
    var trace=[];
    for(j=0;j<36;j++)trace.push(479+j*15,y+(j>=end?0:Math.sin(j*2.44)*41*(1-j/end)));
    line(trace,'#ffdea4',4);
   }
  }
 }else if(id==='v9luce'){
  var side=f('v9Angle')===2;
  draw('save');draw('move',715,457);draw('turn',side?-.081:.024);
  box(-360,-218,720,436,8,'#2c201b85');
  box(-363,-222,720,436,8,side?'#ecd29c':'#f0ddb8','#ab8850',4);
  for(i=0;i<4;i++)line([-309,-144+i*85,299,-144+i*85],'#b2946077',2);
  txt('H',-230,-121,93,'#5e351c','italic');
  txt('…  Lucius  …',50,-124,55,'#5e351c','italic');
  for(i=0;i<8;i++){
   var x=-260+(i*81)%529;
   line([x,-41,x+22,-52,x+25,-39,x+40,-45,x+48,-35,x+52,-50],'#6b4c29',4);
  }
  oval(-47,97,261,64,'#ac815152');
  if(side)txt('H',-230,86,93,'#725637','italic');
  else line([-252,52,-264,99],'#a68a5877',6);
  for(i=0;i<9;i++)oval(-110+i*45,75+Math.sin(i*12)*26,49,32,'#96743c23');
  for(i=0;i<6;i++)line([-115+i*49,118,-91+i*49,118],'#827152',2);
  draw('restore');
 }else if(id==='ostaggio'){
  if(seaFionn6())icon('lettera',355,603,88);
  mare74Packet(f('p10haldor')?965:1202);

 }
 if(U.talk||U.choices||U.selected)return;
 places().forEach(function(q){
  if(!q.seaPath)return;
  var x=q.mx,y=q.my,w=q.w-6;
  box(x-w/2,y-39,w,78,13,'#061b2bef','#ceb180',2);
  txt(q.title,x,y,32,cream,'book','center',w-29);
 });
}

// Let Fionn finish his line before he leaves the high table.
function seaFionn6(){
 return !f('p10fuori')||!!(U.talk&&U.talk.lines.some(function(row){return row[0]==='fionn';})&&U.talk.index<U.talk.lines.length-1);
}
