// Prologue and first lessons. The stable scene IDs still accept old saves.
function replace6(id,key,action){
 var setup=scenes[id].setup;
 scenes[id].setup=function(){
  setup();
  var q=building.find(function(a){return a.id===key;});
  if(q)q.action=action;
 };
}
function more6(id,fn){
 var setup=scenes[id].setup;
 scenes[id].setup=function(){setup();fn();};
}
replace6('ritorno','uscita',function(){
 if(!f('avvolto'))return say('astrid>Non sulla pelle. Usa la lana.');
 say('astrid>Torniamo dalla costa.|Ma ci metteremo il doppio.|astrid>Lo spero.','tracce0');
});
scene('tracce0',0,'pietre',1130,'n>Una seconda fila di impronte attraversava il sentiero.',[
 ['','Qualcuno ci ha seguiti?','Osserva le impronte sul sentiero o segui Astrid a sinistra.']],function(){
 n('astrid',378,750,answer('astrid>Resta qui.|n>Uscì dal capanno con un pacchetto sotto il mantello.|Cos’è?|astrid>Una copia. Di una cosa che qualcuno ha cercato di far sparire.','domani'));
 h('orme','Impronte',750,784,397,173,earn('orme6','Le punte sono rivolte al mare. Chi è passato qui veniva da casa nostra.',null,'Sul sentiero c’era una seconda fila di impronte verso il mare.'));
});
scenes.domani.tasks[0][2]='Quale punto resta invisibile dalla porta e dalla finestra? Prova l’involto sul pavimento.';
more6('domani',function(){
 h('vista','Finestra',1120,346,230,167,'Dal vetro si vede il letto. Il bordo del tavolo nasconde la pietra.');
});
replace6('stivali','costa',function(){
 if(!f('scuse'))return say('Prima gli stivali. Poi la costa.');
 say('Pensavo fosse più grande.|yrsa>Aspetta di dover pulire il cortile.|sigurd>Runa è già sul pontile.','sbarco');
});
scenes.vela.tasks[0]=['schiocco','Quanto reggerà la vela?','Prendi la cima per tendere la tela. Osserva la vela sotto sforzo.'];
replace6('vela','cima',function(){
 S.flags.tesa6=!f('tesa6');soundCue('rope');
 say(f('tesa6')?'La vela si tende. La pezza scura è immobile. Sento uno schiocco.':'La cima si allenta. Il filo torna ad appoggiarsi sulla tela.');
});
replace6('vela','vela',function(){
 if(!f('tesa6'))return say('Una cucitura scura e un rinforzo più chiaro. Senza vento tutto sembra a posto.|aila>Posso tenerti la cima.');
 mark('schiocco');say('La tela si apre di un dito proprio accanto al rinforzo.|aila>Allenta di nuovo la cima. Vedi come si nasconde il filo?');
});
replace6('vela','sigurd',function(){
 if(f('tesa6'))return say('sigurd>Prima allenta la cima.');
 if(!f('cucitura'))return say('sigurd>Se tiri la cima terrò ferma la vela.');
 enter('cortile2');
});
scene('cortile2',2,'cortile',530,'torsten>Con le spade di legno. Tre colpi.|n>Torsten tacque. I ragazzi raddrizzarono le spalle.|haldor>Einar. Come ti trovi alla Casa?',[
 ['jarl6','La domanda dello jarl','Rispondi a Haldor, al centro del cortile.'],
 ['','Tre colpi','Affronta Sigurd.']],function(){
 n('haldor',785,723,function(){
   if(f('jarl6'))return say('haldor>Fatemi vedere cosa sapete fare.');
   ask('Come ti trovi?',[
    ['Male.',function(){mark('malecasa');mark('jarl6');say('n>Sigurd chiuse gli occhi. Haldor quasi sorrise.|haldor>Avete sentito? Almeno uno che sa rispondermi.');}],
    ['Mi sto abituando.',earn('jarl6','haldor>Un giorno dimmi cosa pensi davvero.|sigurd>Questa era la risposta che avevo preparato per te.')]]);
 });
 n('torsten',258,746,'torsten>Non guardare la punta. Guarda il braccio.');
 n('sigurd',1080,768,function(){
  if(!f('jarl6'))return say('sigurd>Sta aspettando te.');
  soundCue('hollow');enter('colpo2');
 });
 n('aila',1338,741,'aila>Il legno fa male lo stesso.');
});
scene('colpo2',2,'colpo',500,'',[
 ['','Sopra l’occhio','Premi la mano sulla ferita di Einar, a sinistra.']],function(){
 h('spada','Spada di legno',1100,538,580,358,'torsten>Giù la spada, Sigurd!');
 h('mano','Sopracciglio',310,336,494,395,function(){
  mark('ferita6');say('aila>Premi.|Perché tutti qui mi dicono cosa fare?|aila>Perché continui a sanguinare sulle cose che dobbiamo pulire.','lavatoio');
 });
});
scene('lavatoio',2,'ferita',572,'sigurd>Io...',[
 ['','Aspettare o interromperlo?','Tocca la mano aperta di Sigurd o la spada caduta.']],function(){
 function listen(wait){
  if(wait)mark('attesa6');else mark('interrotto6');
  mark('scuse6','Sigurd ha detto «Ho sbagliato il colpo». Senza aggiungere altro.');
  say((wait?'n>Gli lasciò il tempo di finire.':'Hai intenzione di restare lì con la bocca aperta?')+
   '|' +'sigurd>Ho sbagliato il colpo. Scusa.|Da vecchio potrò dire che questa me l’ha fatta il grande Sigurd Haldorsson.|sigurd>Vuoi che te la firmi?|torsten>Dieci giri. Tutti e due. Poi al porto.','scorte');
 }
 h('ascolta','Aspetto',1050,514,695,593,function(){listen(true);});
 h('interrompi','Spada a terra',642,881,688,184,function(){listen(false);});
});
scene('scorte',2,'porto',448,function(){return f('chiesto6')?'':'haldor>Diciotto uomini. Venti remi. Quanto possono stare fuori?|sigurd>Sei sacchi. Uno al giorno per tutti. Sei giorni.|runa>Einar?';},[
 ['','Quanto può durare il viaggio?','Controlla sotto il banco dalla passerella o il carico al magazzino. Poi rispondi a Haldor.']],function(){
 n('haldor',888,745,function(){
  ask('Per quanti giorni?',[
   ['Sei. Esattamente sei.',answer('haldor>Hai visto tutta la barca da lassù?')],
   ['Otto giorni.',function(){
     if(!f('registro6')&&!f('stuoia6'))return say('haldor>E dove hai trovato gli altri due giorni?');
     mark('otto6');say((f('v6PrivateAid')?'sigurd>Due sacchi sotto il banco. Me li ha mostrati Einar.|haldor>Vi ascoltate. Bene.':
       f('registro6')?'Il conto di carico segna altri due sacchi a prua.|sigurd>Ti sei divertito a battermi?':'Due sacchi sotto il banco.|sigurd>Potevi dirmelo prima.'),'orzo');
   }],
   ['Almeno sei. Di più non so.',function(){mark('minimo6');say('runa>Due sacchi sotto il banco. Otto giorni.|haldor>Un minimo è una buona risposta. Ricordatelo, Sigurd.','orzo');}]]);
 });
 n('sigurd',1199,767,function(){
   if(!f('stuoia6')&&!f('registro6'))return say('sigurd>Se conto quelli rimasti sulla banchina la nave avrà parecchia fame.');
   mark('v6PrivateAid');say('Guarda sotto il banco. Piano.|sigurd>Perché non hai risposto tu?|Mi devi ancora una firma.');
 });
 n('runa',625,739,'runa>Il registro distingue le scorte caricate da quelle sulla banchina.');
 h('passerella','Passerella bassa',281,553,389,328,function(){mark('chiesto6');enter('banco6');});
});
scene('banco6',2,'sottobanco',800,'',[
 ['','Sotto il banco','Guarda i sacchi sotto la stuoia e tocca il bordo in alto per risalire.']],function(){
 h('sacchi','Stuoia',580,659,798,492,earn('stuoia6','Due sacchi col marchio della nave. Su ciascuno, diciotto tacche.',null,'Sotto la stuoia di prua altre due razioni per l’intero equipaggio.'));
 h('risali','Torna sul molo',770,287,1410,246,function(){enter('scorte');});
});
