// The choice of order at the granary changes who asks the first question.
scene('orzo',3,'deposito',628,
 'runa>Arne dice che manca un barile d’orzo. Voglio sapere cosa scriverai tu nel registro.',[
 ['contato6','Manca davvero un barile?','Esamina i cerchi incisi sui barili a sinistra.'],
 ['lettoConto6','Che cosa è stato consegnato?','Leggi il conto sul tavolo a destra.'],
 ['','Che cosa scrivo?','Riferisci a Runa ciò che hai verificato. Il barile con la croce era destinato alla cucina.']],function(){
 n('runa',867,770,function(){
   if(!f('contato6')||!f('lettoConto6'))return say(f('contato6')?'runa>Adesso dimmi se dovevano essere tutti qui.':'runa>La carta ti dice cosa doveva esserci. Cosa c’è?');
   ask('Inventario dell’orzo',[
    ['Rubato un barile.',answer('runa>Hai visto un furto?')],
    ['Tre in deposito. Il quarto va verificato in cucina.',function(){mark('orzo6');say('runa>Questa è una riga che posso firmare. Vieni con me.','candela');}],
    ['Quattro consegnati. Il conto torna.',answer('runa>La croce indica una destinazione. Hai visto la consegna?')]]);
 });
 h('barili','Barili',338,498,435,340,earn('contato6','Tre barili. Due col cerchio, uno col segno di un remo. Nessuna croce.',null,'Ho contato tre barili nel magazzino. Arne ne aspettava quattro.'));
 h('registro','Registro',1236,499,332,200,earn('lettoConto6','Due cerchi, un remo, una croce. In fondo alla pagina, «Croce — cucine».'));
});
replace6('chiave','fionn',function(){
 if(!f('fiducia'))return say('fionn>Mi mostrerete prima o poi quello che vi tiene così occupati?');
 if(f('furto'))return say('fionn>Prova la porta sotto le scale.');
 say('fionn>Dalla finestra ho visto la mappa di Runa. Ci manca un pezzo di Casa.|aila>Vieni, Einar. C’è un passaggio dietro i letti.','stipite3');
});
scene('stipite3',3,'corridoio',620,'',[
 ['','Il corridoio più antico','Tocca la pietra a lato della porta.']],function(){
 n('aila',398,740,f('inciso6')?'aila>Riconosci il taglio della pietra del molo?':'aila>Gli stipiti sono più vecchi delle porte.');
 h('pietra','Pietra levigata',991,438,283,567,function(){soundCue('echo');enter('lampo3');});
});
scene('lampo3',3,'ecostipite',600,'eco>Un passo. Un altro. Poi il silenzio.',[
 ['','Un taglio di luce','Scegli il lato della torcia o l’ombra lontana.']],function(){
 function flash(side){
  if(side)mark('segno6','Una torcia a destra. Nel corridoio la stessa pietra è annerita.');
  say(side?'La luce da destra. Segnala, Aila.|aila>Ti sei fermato a metà di una parola.':'Chi era?|aila>Qui ci siamo solo noi. Lascia il viso in bianco.','chiave3');
 }
 h('ombra','Ombra',469,504,745,617,function(){flash(false);});
 h('torcia','Torcia',1143,492,557,665,function(){flash(true);});
});
scene('chiave3',3,'cortile',530,'fionn>Non l’ho rubata. L’ho convinta a cambiare custode.',
 [['furto','Il nuovo custode','Parla con Fionn.'],scenes.chiave.tasks[2]],function(){
 scenes.chiave.setup();
 var q=building.find(function(a){return a.id==='fionn';});
 q.action=function(){if(!f('furto')){give('chiave');mark('furto');}say('fionn>Vorrei che qualcuno riconoscesse il mio talento prima di farmi impiccare.');};
});
replace6('arco','muro',function(){
 if(!f('luce'))return say('Troppa luce sotto la porta.');
 if(f('paura'))return say('Mi basta una volta.');
 soundCue('echo');enter('polsi4');
});
scene('polsi4',4,'ecopolsi',495,'eco>Uscire. Prima che finisca la luce.|sigurd>Guardami.',[
 ['','Un appiglio nel presente','Tocca le mani di Sigurd o cerca il suo sguardo.']],function(){
 function anchor(s){
  mark('paura','Ho sentito l’urgenza di uscire. Nessuna strada visibile.');
  say(s+'|'+'aila>Dove sei?|Casa delle Maree.|aila>Con chi?|Voi.|fionn>Deludente, ma corretto.|aila>Allora l’Eco può lasciarti qualcosa.|Non chiamarlo così. Sembra che sappiamo cos’è.','risveglio4');
 }
 h('polsi','Polsi',754,735,1398,404,function(){anchor('Mi stringi troppo.|sigurd>Finalmente.');});
 h('occhi','Occhi',717,298,799,389,function(){anchor('Sigurd. Hai paura anche tu.');});
});
scene('risveglio4',4,'stanza',609,'',scenes.arco.tasks,function(){
 scenes.arco.setup();n('sigurd',505,787,'sigurd>Posso contare i passi nel corridoio. Scegli tu i due estremi.');
 n('fionn',1152,799,'fionn>La pietra sotto il chiodo si muove.');
 var q=building.find(function(a){return a.id==='segno';}),action=q.action;
 q.action=function(k){
   if(f('copia')&&k==='fardello'){
    mark('confronto');say('Il taglio coincide, il cerchio no.|yrsa>Astrid è stata qui?|aila>Per ora abbiamo due segni. Proviamo a misurare la stanza.','misura4');return;
   }
   action(k);
 };
});
scene('misura4',4,'stanza',471,'aila>La porta e lo spigolo sono passanti. Il tavolo e la torcia si possono spostare.',[
 ['','Due misure confrontabili','Confronta porta e spigolo su entrambi i lati. Poi torna da Aila.']],function(){
 n('aila',341,783,function(){
   ask('Da dove a dove?',[
    ['Dal tavolo alla porta.',answer('aila>Il tavolo non attraversa la parete. Da fuori dove inizio?')],
    ['Dallo stipite allo spigolo.',function(){mark('dentro6');say('Undici passi. Resta qui, Aila.','esterno4');}],
    ['Dalla torcia all’arco.',answer('aila>La torcia è appesa a un gancio. Guarda quanti ganci ci sono fuori.')]]);
 });
});
scene('esterno4',4,'corridoio',451,'',[
 ['','Quanto manca?','Misura fra stipite e spigolo. Confronta i quattordici passi con gli undici di Aila.']],function(){
 n('sigurd',695,776,function(){
   if(!f('fuori6'))return say('sigurd>Da dove comincio?');
   ask('Lo scarto',[
    ['Nessuno. La stanza è tutta qui.',answer('sigurd>Aila ha contato undici passi. Io quattordici.')],
    ['Tre passi. Potrebbero essere quattro.',function(){
     mark('misura6','Tra porta e spigolo, undici passi dentro e quattordici fuori. C’è uno spazio da cercare.');
     say('runa>Il tuo cuore è ancora veloce. Astrid faceva la stessa faccia dopo certe… esperienze.|Lei aveva Echi?|runa>Non ho detto questo. Domani ne parliamo.','domanda');
    }]]);
 });
 n('runa',249,747,'runa>Aspetto che abbiate finito.');
 h('torcia','Gancio',821,266,196,211,'Da qui sono dodici. Ma non c’era un gancio dall’altro lato.');
 h('stipite','Stipite',1052,480,214,439,earn('fuori6','sigurd>Quattordici fino allo spigolo. O quindici. Fionn, spostati.'));
});
replace6('domanda','cofano',function(){enter('reperti5');});
var finds6=[['fibbia','Fibbia','Buckle'],['moneta','Moneta','Coin'],['coccio','Coccio','Shard']];
scene('reperti5',5,'archivio',562,'',[
 ['','Quale segno somiglia al calco?','Ruota la fibbia due volte per vedere il taglio a tre tratti. Accostala al calco.']],function(){
 finds6.forEach(function(a,i){
  h(a[0],caseL(a[1],a[2]),404+343*i,459,290,280,function(){
   S.flags['giro6'+i]=(Number(f('giro6'+i))+1)%4;S.flags.scelto6=i+1;
   var descriptions=[
    ['La cerniera è spezzata. Gira ancora.','Tre tagli e una spina. Come sul calco.','Il bordo è consumato.','Il dritto della fibbia.'],
    ['Forata dopo il conio.','Il bordo è liscio.','Un profilo. Nessun nome.','Un foro quadrato.'],
    ['Terra chiara.','Due tratti paralleli.','Lo smalto è scuro.','Odora ancora di fumo.']];
   note(tr(descriptions[i][Number(f('giro6'+i))]));
  });
 });
 h('calco6','Accosta al calco',752,729,581,158,function(){
  if(f('scelto6')!==1||f('giro60')!==2)return say('runa>Tre tagli e una spina. Quale faccia mi stai mostrando?');
  mark('esame');say('La fibbia ha un segno simile.|runa>Adesso prova a dirmi a chi apparteneva.','confronto5');
 });
});
scene('confronto5',5,'archivio',749,'',scenes.domanda.tasks,scenes.domanda.setup);
function casaPaint6(){
 if(S.id==='tracce0')for(var i=0;i<8;i++)oval(559+i*59,778+(i%2)*18,21,8,'#2d221cc4');
 if(S.id==='sbarco'&&!f('letto6')&&(chestAt6()==='mano'||chestAt6()===here6())){
   var x=here6()==='ala'?705:1090;
   box(x-81,687,162,100,12,'#703e23','#341d18',4);
   box(x-83,690,166,35,7,'#a76432','#432417',4);
   [x-56,x+44].forEach(function(dx){box(dx,690,12,95,1,'#362f29');});
   box(x-11,715,22,32,5,gold,ink,3);oval(x,730,4,6,ink);
   if(chestAt6()==='mano')badge(x,646,'Posa la cassa',308);
 }
 if(S.id==='vela'&&!S.walk6&&f('tesa6')){
   line([127,219,403,296,530,652],'#c2a277',8);line([324,336,366,321,388,367,427,359],'#301c19',9);
   line([330,338,350,312,374,335],'#f4e3ba',4);
 }
 if(S.id==='reperti5'){
   box(159,205,1182,623,24,'#21160ff7',gold,3);
   finds6.forEach(function(a,i){
    var x=404+343*i;
    box(x-151,279,302,341,16,'#583925',f('scelto6')===i+1?cream:'#b08b5e',3);
    draw('save');draw('move',x,431);draw('turn',Number(f('giro6'+i))*Math.PI/2);
    if(i===0){icon('fibbia',0,0,208);if(f('giro60')===2)rune6(-50,0);}
    if(i===1){oval(0,0,89,89,'#b59768','#cfb98e',6);oval(0,-47,13,13,'#422c1e');line([-44,-31,17,6,-14,50,34,52],'#765734',7);}
    if(i===2){poly([-92,-22,-73,-77,28,-108,78,-19,22,61,-42,90],'#ddae7a','#845837',8);line([-63,-52,36,23,-25,-57,40,-10],'#81522c',6);}
    draw('restore');txt(caseL(a[1],a[2])+'   ↻',x,572,32,cream,'book','center',246);
   });
   box(462,660,580,128,15,'#eddbb6',gold,3);rune6(525,715);txt('Accosta al calco',837,724,31,ink,'book','center',362);
 }
}
function rune6(x,y){for(var i=0;i<3;i++)line([x+i*24,y+31,x+i*24+18,y-25],'#311e17',7);line([x+58,y-12,x+85,y+4,x+53,y+17],'#311e17',6);}
