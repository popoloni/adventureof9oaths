(function(){
 var t=function(it,en){return [it,en];};
 var names6=[t('Chiesa','Church'),t('Cucina','Kitchen'),t('Casa lunga','Longhouse')];
 var pt=[[391,326],[649,602],[1188,459]],distances=[132,47,79];
 trialDefine6('c08s3',{title:t('I passi di Einar','Einar’s steps'),label:t('Egilsay · Ricostruzione','Egilsay · Reconstruction'),
  record:{title:t('La parola «vivo»','The word “alive”'),source:t('Einar · Deposizioni','Einar · Statements'),columns:[
   t('Due uomini hanno rifiutato.','Two men refused.'),
   t('Vestar ha saputo dell’ordine da Páll.','Vestar heard about the order from Páll.'),
   t('La cera resta vuota. Nessun Eco vale come testimone.','The wax remains blank. No Echo counts as a witness.')]},
  pages:[
  {question:t('Rifai i tre percorsi dalla soglia. Quanto lontano erano i testimoni?','Retrace three paths from the threshold. How far away were the witnesses?'),
   sites:3,inspect:true,draw:function(p){
    box(154,246,1192,423,26,'#e5d4ac','#9b6c3a',4);
    [[735,453,621,369,597,329,391,326],[735,453,739,514,649,602],[735,453,899,398,1070,513,1188,459]].forEach(function(path,i){
     line(path,(p.seen&(1<<i))?'#9a442c':'#887f70',6);
    });
    trialGlyph6('niche',732,453,59);
    pt.forEach(function(a,i){
      ribbon('t6:walk'+i,caseValue(names6[i]),a[0],a[1],291,84,p.focus===i);
      if(p.seen&(1<<i))txt(String(distances[i])+' '+caseL('passi','steps'),a[0],a[1]+(i===1?-71:71),31,ink,'book');
    });
   },
   tap:function(p,id){if(/^walk[0-2]$/.test(id)){p.focus=Number(id.slice(-1));p.seen|=(1<<p.focus);}},
   ready:function(p){return p.seen===7;},
   caption:function(p){return p.seen===7?t('Le distanze indicano posizioni possibili. Nessuna di queste misure dà un’ora esatta.','The distances suggest possible positions. None gives an exact time.'):t('Una linea per ogni percorso. Non c’è un orologio sulla mappa.','One line per path. There is no clock on the map.');},
   hints:[t('Parti dalla soglia al centro.','Start from the threshold in the centre.'),t('Il percorso più breve porta al pane.','The shortest route leads to bread.'),t('Tocca chiesa, cucina e casa lunga in qualsiasi ordine.','Tap church, kitchen and longhouse in any order.')],confirm:t('Apri le deposizioni','Open statements')},
  {title:t('Due rifiuti, una notizia','Two refusals, one report'),question:t('Chi riferisce il proprio gesto? Per «vivo», risali alla fonte di Vestar.','Who reports his own action? For “alive”, trace Vestar’s source.'),
    tokens:[
     ['carta',t('Primo rifiuto','First refusal'),t('Vestar è il primo a dire di no.','Vestar was the first to refuse.'),1],
     ['lettera',t('Secondo rifiuto','Second refusal'),t('Poi si è tirato indietro Páll.','Páll was the next to step back.'),0],
     ['penna',t('«Vivo», secondo Vestar','“Alive”, said Vestar'),t('Vestar ha dichiarato «Me l’aveva riferito Páll».','Vestar said “Páll had told me.”'),0],
     ['cera',t('Ordine scritto','Written order'),t('Sigurd ha posato lo stilo. Sulla cera non leggo nulla.','Sigurd set down the stylus. Nothing was written in the wax.'),2]],
    to:['Páll','Vestar',t('Nessun documento','No document')],
    hints:[t('Cosa ha fatto Vestar? Cosa ha saputo da altri?','What did Vestar do? What did he hear from others?'),t('Cerca il verbo «riferire».','Look for the verb “told”.'),t('Il secondo rifiuto e la parola «vivo» portano a Páll. La cera è vuota.','The second refusal and “alive” lead to Páll. The wax is blank.')]}
  ]});
 trialDefine6('c10s1',{title:t('La memoria di Birsay','The memory of Birsay'),pages:[{
  echo:true,question:t('Prima c’erano una porta a sud e il mare a ovest. Ora cosa si sovrappone alla pietra?','There was a door to the south and the sea to the west. What now overlaps the stone?'),
  points:[
   [307,405,'hand',t('Una mano','A hand'),t('Dita piccole sulla pietra. Sono le sue, le mie o quelle di un altro bambino?','Small fingers on stone. His, mine or another child’s?')],
   [734,451,'song',t('Il canto','The song'),t('Un Leif senza paura. Ma aveva chiesto a Tomas di scrivere che aveva avuto paura.','A fearless Leif. Yet he asked Tomas to write that he was afraid.')],
   [1195,372,'axe',t('Il ferro','Iron'),t('Un colpo. La voce del cuoco, poi il mio respiro. Tutto insieme.','A blow. The cook’s voice, then my breathing. All at once.')]],
  art:function(p){
    if(p.seen&1)line([179,377,441,447,840,536,1217,598],'#efc57b9e',7);
    if(p.seen&2)for(var j=0;j<3;j++)line([177,537+12*j,624,363+12*j,1255,395+12*j],'#a2e3d287',3);
    if(p.seen&4)line([894,244,850,386,922,480,733,667],'#e26a5f8c',17);
  },
  hints:[t('Separa la mano dal canto.','Separate the hand from the song.'),t('Le parole affidate a Tomas restano un’altra fonte.','The words entrusted to Tomas remain a different source.'),t('Esamina anche il ferro, poi ritrova il respiro.','Examine the iron too, then find your breath.')],confirm:t('Torna alla pietra','Back to the stone')
 }]});
})();
