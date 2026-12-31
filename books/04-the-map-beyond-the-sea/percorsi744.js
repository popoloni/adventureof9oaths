// The same merchants' quarter can be revisited before and after the
// attack. Preserve the topology, visits, authors and clues in older saves.
(function(){
 var atlas=expeditions6,arc=atlas.areas[0],rear=atlas.areas[1],assembly=atlas.areas[2],icons={};
 function asset(key){return key.indexOf('luogo6')===0?key:key+'_744';}
 function register(data){
   var k=asset(data[0]);
   atlas.views[k]=[data[4]||183,data[5]||1312,Math.min(data[3],850),data[1],data[2]];
   return k;
 }
 var quay=['prove_3',1261,441,850,537],arch=['svolte_0',254,402,881],
     market=['luogo6a',543,374,849,271,1304],alley=['luogo6d',585,601,853],
     store=['luogo6c',1223,571,856],low=['lotta_3',267,665,876],
     attack=['lotta_0',1354,379,850,368],fallen=['lotta_1',1262,667,850,358,1128],cart=['lotta_2',673,581,841],
     chamber=['studio_0',1232,298,850,487],dome=['studio_1',1253,493,863],mint=['studio_2',1258,331,860],
     winter=['prove_0',1304,395,877],spring=['prove_1',885,477,843],copyist=['adunanza_0',1290,456,850,389],
     actors=['adunanza_1',440,340,844,227,1246],petition=['adunanza_2',1322,407,844,227,1246];
 var streets=[quay,['inizio_3',407,338,843],arch,market,['svolte_1',176,512,879],
   ['mercanti_3',211,497,850,400,534],alley,store,low];
 var later=[quay,['ritorno_2',1188,512,868],arch,market,['ritorno_3',1328,420,850,535],
   ['mercanti_3',211,497,850,400,534],alley,store,low];
 var islands=[['thing_2',895,460,858],['thing_3',1041,501,869],['passi_0',212,449,869,483],
   ['adunanza_1',1322,408,844,227,1246],actors,['passi_1',784,570,869]];
 [attack,fallen,cart,chamber,dome,mint,winter,spring,copyist,petition].forEach(register);
 function site(a,j,c){
   if(a===arc){
     if(j===5)return ({7:chamber,8:dome,9:mint})[c]||streets[j];
     return streets[j];
   }
   if(a===rear){
     if(c===13&&j===3)return f('c13s1')?fallen:attack;
     if(c===13&&j===6)return cart;
     if(c===15&&j===5)return winter;
     if(c===17&&j===5)return copyist;
     if(c>=16&&j===1)return spring;
     return later[j];
   }
   if(j===3&&f('c19s2'))return petition;
   return islands[j];
 }
 function install(a,sets){
   // The original areas share some rows by reference. Never mutate the
   // location or anchor of another phase of the walk through such a row.
   a.sites=a.sites.map(function(s,i){
     var row=s.slice();row[1]=register(sets[i]);
     // The lane carries the anchor so it can also vary on later visits.
     row.length=4;
     if(a===arc&&i===5)Object.defineProperty(row,'0',{get:function(){
       return ({7:'Camera~Bedroom',8:'Sala delle carte~Map room',9:'Banco dei pesi~Weighing counter'})[page().ch]||'Archivio~Archive';
     }});
     if(a===assembly&&i===3){row[4]=1322;row[5]=408;}
     return row;
   });
   a.room=function(i,c){return asset(site(a,i,c)[0]);};
   a.paint=function(){};
   a.icon7=function(i){
     var v=site(a,i,page().ch),name='iv:'+a.id+i;
     icons[name]=[asset(v[0]),clamp(v[1]*.6-72,0,756),clamp(v[2]*.6-72,0,456)];
     return name;
   };
 }
 install(arc,streets);install(rear,later);install(assembly,islands);
 var oldIcon=icon;
 icon=function(k,x,y,w){
   var r=icons[k];if(!r)return oldIcon(k,x,y,w);
   draw('save');draw('clip',x-w/2,y-w/2,w,w,w/2);
   draw('img',r[0],x-w/2,y-w/2,w,w,r[1],r[2],144,144);draw('restore');
 };
 var oldHeight=actorHeight;
 actorHeight=function(k,y,room){
   if(room&&atlas.views[room])return (k==='sigurd'?413:391)+(y-855)*.34;
   return oldHeight(k,y,room);
 };
 var marketText='La corda del telo scende dal palo. A un altro nodo è appesa la merce.~An awning rope hangs from the pole. A separate knot holds the goods.';
 arc.sites[3][3]=rear.sites[3][3]=marketText;
 arc.sites[2][3]=rear.sites[2][3]='Il cerchio è aperto. La pietra incisa è più chiara del muro che la circonda.~The circle is open. The carved stone is paler than the surrounding wall.';
 arc.sites[5][3]=rear.sites[5][3]='Il foglio sul leggio raccoglie i segni. La loro posizione non dice quando furono copiati.~The signs are on the lectern. Their position cannot tell us when they were copied.';
 arc.description7=function(i,c){
   if(i!==5)return;
   if(c===7)return 'I chiodi sotto la mensola non sembrano allineati. Yue può verificarlo.~The nails below the shelf look uneven. Yue can check them.';
   if(c===8)return 'Sul cavalletto due carte diverse mostrano lo stesso tratto di costa.~The two maps on the easel show the same stretch of coast.';
   if(c===9)return 'Una bilancia misura il bronzo. Non può dirci quante mani ha cambiato.~Scales can weigh bronze. They cannot say how many hands it has passed through.';
 };
 rear.description7=function(i,c){
   if(i===6&&c===13)return 'Il carro inclinato chiude il vicolo. Resta un filo di luce sotto la porta sulla destra.~The tilted cart blocks the alley. A line of light shows under the door on the right.';
   if(i===3&&c===13)return f('c13s1')?'Il telo è caduto. Sotto il giallo affiora la pelle della custodia.~The awning has fallen. The leather case shows against the yellow cloth.':'La custodia è appesa al palo destro. La corda che regge il telo è distinta dalla cinghia.~The case hangs from the right post. The awning rope is separate from the strap.';
   if(i===1&&c>=16)return 'La via per il banco dei prestatori è di nuovo aperta. Al passaggio è pronta la sacca della posta.~The way to the lenders is open again. The mail satchel waits by the passage.';
   if(i===5&&c===15)return 'Il filo segue un percorso sulla carta. I suoi nodi indicano dove fermarsi.~The thread traces a route on the map. Its knots mark the stops.';
   if(i===5&&c===17)return 'La cera chiude un messaggio sul leggio dei prestiti.~Wax seals a message on the loan register stand.';
 };
 assembly.sites[1][3]='Accanto al fuoco restano le tre lettere che Sigurd leggeva al nostro arrivo.~The three letters Sigurd read as we arrived are still by the fire.';
 assembly.sites[3][3]='Sul tavolo del Thing, i sigilli delle famiglie tengono aperto il foglio degli impegni.~On the Thing table the families’ seals hold the list of pledges open.';
 assembly.sites[5][3]='Tra l’ultima panca e la corda resta un varco. Gli armatori bloccano la vista.~A gap remains between the last bench and the rope. The shipowners block the view.';
 // After sailing north only the remembered route is accessible.
 rear.reconstruction=function(c){
   if(c===18&&f('c18s4'))return 'Il quartiere che abbiamo lasciato · Ricordo~The quarter we left behind · Memory';
 };
})();
