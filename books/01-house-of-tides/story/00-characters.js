var names={cicatrice:'L’uomo con la cicatrice',pane:'Lifolf',sigurdfermo:'Sigurd',einar:'Einar',astrid:'Astrid',sigurd:'Sigurd',yrsa:'Yrsa',aila:'Aila',fionn:'Fionn',runa:'Runa',leif:'Leif',haldor:'Haldor',svan:'Svan',lifolf:'Lifolf',otryg:'Otryg',torsten:'Torsten',eco:'Eco',messo:'L’uomo di Haldor',n:'Orcadi',voce:'Una voce',brigid:'Brigid',mu:'Muirenn',niall:'Niall',halli:'Halli'};
var labels={cassa6:'Cassa di Einar',zavorra:'Zavorra',disco:'Frammento',lana:'Lana',cera:'Tavoletta',chiave:'Chiave',lume:'Lucerna',corda:'Corda a nodi',filo:'Filo azzurro',sasso:'Ciottolo',lettera:'Per Brigid',rapporto:'Per Niall',fardello:'Frammento avvolto',esca:'Falso involto',straccio:'Straccio',pietra:'Sasso del porto',calco:'Copia del segno',schizzo:'Disegno di Runa',foglio:'Lettera rotta',misura:'Misura esterna',pezza:'Secondo panno',fibbia:'Fibbia'};
var bio=[
 ['einar','Ha tredici anni. Odia il mare e fa domande a cui gli adulti non rispondono.'],
 ['sigurd','Figlio dello jarl. Capisce le persone più in fretta delle regole.'],
 ['aila','Viene dal Caithness. Prima di fidarsi di una frase vuole sapere chi l’ha scritta.'],
 ['yrsa','Figlia del capitano Ketil. Ricorda le storie nella forma in cui saranno raccontate.'],
 ['fionn','Figlio di Niall. La sua permanenza alle Orcadi garantisce un’alleanza.'],
 ['astrid','Madre di Einar. Gli insegna a riconoscere una lettera e a dubitare di una certezza.'],
 ['runa','Tiene insieme la Casa contando provviste, passi e silenzi.'],
 ['haldor','Jarl delle Orcadi. Per lui anche un favore ha una lunga memoria.'],
 ['leif','Fratello di Haldor. Sa quanto poco il mare abbia a che fare con le leggende.'],
 ['torsten','Addestra i ragazzi in mare e a terra. Dormire è un’offesa personale.'],
 ['svan','Conosce le rotte che portano ben oltre le isole.'],
 ['lifolf','In cucina sa chi ha fame anche quando dice di no.'],
 ['otryg','Legge la storia dei muri nel taglio di una pietra.']
];
function heroId(){return page().ch===19?'fionn':'einar';}
function floorY(){return {stanza:772,vecchia:749,tempesta:665,camera:779,archivio:752,sotto:730,passerella:755}[S.room]||722;}
function actorHeight(id,y){
 var youth=['einar','sigurd','yrsa','aila','fionn'].includes(id);
 return inPerspective(id==='halli'?252:youth?(id==='sigurd'?324:316):357,y);
}
function biography(b){return b[0]==='fionn'&&page().ch<10?'Viene dall’Irlanda. Ha sempre una battuta pronta, soprattutto quando ha paura.':b[1];}

// A supporting role can share the same costume and portraits in both players.
function cast6(key,base,name){
  names[key]=name;cast[key]=cast[base];players[key]=players[base];faces[key]=faces[base];
}
