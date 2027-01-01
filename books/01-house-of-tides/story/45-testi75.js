// Volume I · 7.5.1. Every line whose wording changed since 7.4, old and new.
// The log, the running dialogue and a pending question are saved with the
// Italian text of their edition. They still need an English translation, and
// a question is compared word for word before its answers return.
var reworded75={
 // The narrator speaks of Einar, never as Einar.
 'Quella notte avrei dormito con i piedi sulla serratura.':'Quella notte Einar dormì con i piedi sulla serratura.',
 'Gli uccelli salirono insieme. Per un momento il mare si aprì sotto i nostri piedi.':'Gli uccelli salirono insieme. Per un momento il mare si aprì sotto i loro piedi.',
 'Una testa spunta sulla spiaggia. Fionn mi tira giù prima che l’uomo alzi gli occhi.':'Una testa spuntò sulla spiaggia. Fionn tirò giù Einar prima che l’uomo alzasse gli occhi.',
 'Fionn ci guidò uno per volta. Al mio turno il sentiero era già vuoto.':'Fionn li guidò uno per volta. Quando toccò a Einar, il sentiero era già vuoto.',
 'Sentii la voce di Yrsa.':'Einar sentì la voce di Yrsa.',
 'Fionn mi porse il dado per lasciarmelo controllare.':'Fionn porse il dado a Einar per lasciarglielo controllare.',
 'Il mare si sentiva fin qui.':'Il mare si sentiva fin dal cortile.',
 // Wrong word, unclear reference, typography or a mismatch with the picture.
 'Io...':'Io…',
 'fionn>Fra i massi ci vedrà solo se si gira.':'Fra i massi ci vedrà solo se si gira.',
 'Una cucitura scura e un rinforzo più chiaro. Senza vento tutto sembra a posto.':'Una cucitura scura intorno a un rinforzo. Senza vento tutto sembra a posto.',
 'Il facchino l’ha riportata qui. L’ultima volta te la porti tu.':'Il facchino l’ha riportata qui. Questa volta te la porti tu.',
 'La luce da destra. Segnala, Aila.':'La luce viene da destra. Segna qui, Aila.',
 'Conoscevi gli Echi. E lo sapeva anche mia madre, prima di portarmi al tumulo.':'Conoscevi gli Echi. E li conosceva anche mia madre, prima di portarmi al tumulo.',
 'Se quel segno era qui prima dell’asse, servirebbe la barca a cui apparteneva prima.':'Se il segno è più vecchio dell’asse, bisognerebbe trovare la barca a cui apparteneva prima.',
 'Conosco quel sigillo. Puoi tenerla.':'Conosco quel sigillo. Tieni pure la lettera.',
 'Tu conti i viaggi di tua madre. Io conto quelli che mancano prima che si accorgano della nostra assenza.':'Tu conti i viaggi di tua madre. Io conto quanti possiamo farne noi prima che qualcuno si accorga che manchiamo.',
 'Fra le zolle si apriva un passaggio. All’interno non si sentivano più gli uccelli.':'Fra le zolle si apriva un passaggio. Ne usciva un’aria fredda, che sapeva di terra e di pietra.',
 'Sul muro a nord.':'Al muro sul mare.',
 'Volevo evitare che una disputa privata diventasse un atto del jarl.':'Volevo evitare che una disputa privata diventasse un atto dello jarl.',
 'L’ho messo io. Avrebbero guardato prima nel tuo.':'L’ho messo io. Tu eri il primo posto dove avrebbero cercato.',
 'Allora scriviamo “forse Lucius”.':'Allora scriviamo «forse Lucius».',
 'Qui manca una parola. Il tuo nome, Lucius, comincia così.':'Qui manca una parola. Il nome che mi avevi detto tu, Lucius, comincia così.',
 'Quel nome è tuo. Ho sentito solo una parte.':'Quel nome viene da te. Ho sentito solo una parte.'
};
Object.keys(reworded75).forEach(function(old){translations.en[old]=translations.en[reworded75[old]];});
(function(previous){
 function current(text){return caseOwn(reworded75,text)?reworded75[text]:text;}
 restoreChoice=function(c){
  if(c&&typeof c.title==='string'&&Array.isArray(c.options)){
   c=JSON.parse(JSON.stringify(c));
   c.title=current(c.title);
   c.options.forEach(function(o){if(Array.isArray(o)&&typeof o[0]==='string')o[0]=current(o[0]);});
  }
  previous(c);
 };
})(restoreChoice);

// Lines that took the place of a repetition. Most come from the same chapter
// of the novel and the translation from its English edition.
Object.assign(translations.en,{
 'In questa Casa mangerete lo stesso pane, farete gli stessi turni e verrete puniti per le stesse stupidaggini.':'In this House you will eat the same bread, work the same rotations, and be punished for the same stupidities.',
 'Dobbiamo tornare?':'Do we turn back?',
 'Decidete voi.':'You decide.',
 'Bene cosa?':'What is?',
 'Continua.':'Continue.',
 'Stai usando lui come segnale.':'You’re using him as a signal.',
 'Le persone sono più facili delle coste.':'People are easier than coasts.',
 'Vi sento.':'I can hear you.',
 'Era voluto.':'That was intentional.',
 'Metà di queste assi è più giovane della barca.':'Half these planks are younger than the boat.',
 'Io voglio andare.':'I want to go.',
 'Perché ho portato io la storia.':'Because I brought the story.',
 'Non è una ragione migliore di quella di Einar.':'That is not a better reason than Einar’s.',
 'Non ho detto che lo è.':'I didn’t say it was.',
 'Se il tempo cambia, torno anche se tu resti seduto sulle pietre.':'If the weather changes, I turn back even if you sit on the stones and refuse.',
 'Non mi lasceresti.':'You would not leave me.',
 'Ti carico sulla barca.':'I’ll carry you aboard.',
 'Ho preso decisioni peggiori con meno motivi.':'I have made worse decisions for less cause.',
 'Quella quadrata. Se non la sposti tu, lo faccio io.':'The square one. If you don’t move it, I will.',
 'Stiamo guardando da mezz’ora.':'We’ve been looking for half an hour.',
 'No. Tu stai aspettando di entrare da mezz’ora.':'No. You’ve been waiting to go in for half an hour.',
 'È confortante che anche le rocce abbiano discussioni familiari.':'It is comforting to know even rocks have family arguments.',
 'Se continui a fare così, morirò io.':'If you keep doing that, I’ll be the one who dies.',
 'Non stare dietro di me.':'Don’t stand behind me.',
 'È una stanza piccola.':'It is a small room.',
 'Trova una soluzione.':'Find a solution.',
 'Fionn aprì la bocca. «Non dirlo», sussurrarono in tre.':'Fionn opened his mouth. “Don’t say it,” three of them whispered.',
 'Ci stanno tagliando.':'They’re cutting us off.',
 'Se continuiamo così ci incontrano prima della costa.':'If we keep this course, they’ll meet us before the coast.',
 'Sembrava minaccioso.':'He looked threatening.',
 'Non è ciò che ho chiesto.':'That is not what I asked.',
 'Aveva una lancia.':'He had a spear.',
 'Svan sollevò un sopracciglio.':'Svan raised an eyebrow.',
 'Generoso.':'Generous.',
 'Costoso.':'Costly.',
 'La differenza?':'The difference?',
 'La generosità riguarda come mi sento. Il costo riguarda cosa insegna agli altri.':'Generosity concerns how I feel. Cost concerns what it teaches others.',
 'Chi passa di lì perde la gara.':'Anyone who crosses there loses the contest.',
 'Torsten strinse la mascella. Poi alzò gli occhi verso la passerella.':'Torsten clenched his jaw. Then he looked up at the walkway.',
 'La lettera è già in una sacca cerata.':'The letter’s already in a waxed bag.'
});

// A greeting, an arrival or a discovery happens once. On a second touch the
// scene has moved on and a shorter line follows. Most first touches already
// leave a flag. The rows that end in true set one of their own.
Object.assign(translations.en,{
 'Che hai lì?':'What have you got there?',
 'È notevole quanto spesso le persone tocchino «niente» per controllare che sia ancora al proprio posto.':'It is remarkable how often people touch “nothing” to make sure it is still in place.',
 'Yrsa aveva già convinto un marinaio a raccontarle di una nave norvegese spezzata sugli scogli di Westray.':'Yrsa had already persuaded a sailor to tell her about a Norwegian ship wrecked on the rocks of Westray.',
 'Aila tornò alla tavoletta. Alzava gli occhi soltanto quando il timoniere cambiava rotta.':'Aila went back to her tablet. She looked up only when the helmsman changed course.',
 'La lastra è tornata al suo posto. La polvere no.':'The slab is back in its place. The dust isn’t.',
 'I tre uomini aspettano davanti alla porta.':'The three men are waiting at the door.',
 'Mangiate.':'Eat.',
 'Adesso sono dodici minuti.':'Twelve minutes now.',
 'La luce non passa più sotto la porta.':'No more light under the door.',
 'La M è ancora lì. Non ho ancora deciso che cosa significa.':'The M is still there. I haven’t decided what it means yet.',
 'Ha esitato. Potrebbe voler dire qualunque cosa.':'She hesitated. That could mean anything.',
 'Verso le stalle. Con un secchio.':'Towards the stables. With a bucket.',
 'Non dirgli che ne abbiamo parlato.':'Don’t tell him we spoke about it.',
 'Haldor non aveva ancora ripreso la cassa. Guardava suo figlio.':'Haldor had not picked up the crate again. He was watching his son.'
});
replace6('ritorno','crepa',answer('La lastra è tornata al suo posto. La polvere no.'));
[
 ['assenza','finestra','uomini','I tre uomini aspettano davanti alla porta.'],
 ['stivali','yrsa','n1Yrsa','n>Yrsa aveva già convinto un marinaio a raccontarle di una nave norvegese spezzata sugli scogli di Westray.',true],
 ['stivali','fionn','n1Fionn','fionn>Che hai lì?|Niente.|fionn>È notevole quanto spesso le persone tocchino «niente» per controllare che sia ancora al proprio posto.',true],
 ['stivali','aila','n1Aila','n>Aila tornò alla tavoletta. Alzava gli occhi soltanto quando il timoniere cambiava rotta.',true],
 ['cena6','haldor','cenno6','haldor>Mangiate.'],
 ['candela','tacche','tempo','Adesso sono dodici minuti.'],
 ['arco','lampada','luce','La luce non passa più sotto la porta.'],
 ['arco','chiodo','cuoio','La M è ancora lì. Non ho ancora deciso che cosa significa.'],
 ['domanda','candela','n5Madre','Ha esitato. Potrebbe voler dire qualunque cosa.',true],
 ['confronto5','candela','n5Madre','Ha esitato. Potrebbe voler dire qualunque cosa.',true],
 ['cortile14','yrsa','p14Tace','yrsa>Verso le stalle. Con un secchio.'],
 ['cucina15','lifolf','n15Lifolf','lifolf>Non dirgli che ne abbiamo parlato.',true],
 ['prima16','haldor','p16Sguardo','n>Haldor non aveva ancora ripreso la cassa. Guardava suo figlio.'],
 ['notte17','sigurd','p17Resa','yrsa>Ho una coperta. Venite.'],
 ['notte17','cofano','p17Resa','yrsa>Ho una coperta. Venite.']
].forEach(function(row){
 var flag=row[2],later=row[3],own=row[4];
 more6(row[0],function(){
  var q=building.find(function(t){return t.id===row[1];});
  if(!q)return;
  var first=q.action;
  q.action=function(k){
   if(f(flag))return say(later);
   if(own)mark(flag);
   first(k);
  };
 });
});
