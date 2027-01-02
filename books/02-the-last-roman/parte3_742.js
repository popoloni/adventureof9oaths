// Volume II · The last days at the Wall and the two ports.
// Story flags own the props. No duplicate bag entries or scene IDs are created.
;(function(){
 var word=casePhrase,L=caseL,t=function(it,en){return [it,en];};
 // The rag was used to wrap the third copy. Mara hands Einar another
 // cloth when they say goodbye. The exit never requires it. packForExit
 // collects it from the floor and enter clears the bag for Anna as usual.
 labels.itemc18s4=word('Panno spesso di Mara','Mara’s thick cloth');
 items.itemc18s4=['itemc18s4',labels.itemc18s4];
 storyIcons.itemc18s4='panno';
 storyData[18].steps[4].take='itemc18s4';
 trialDefine6('c17s4',{title:t('I nodi di Aila','Aila’s knots'),label:t('York · Archivio','York · Archive'),pages:[{
   question:t('Collega ogni indizio a ciò che puoi scrivere sulla tavoletta.','Match each clue to what you can enter on the tablet.'),
   tokens:[
    ['corda',t('La piena e la deviazione','The flood and the detour'),t('Anche il vecchio capitano ricorda il ponte chiuso e i due giorni di strada in più.','The old captain also remembers the closed bridge and two extra days on the road.'),1],
    ['moneta',t('Il pagamento di Anna','Anna’s payment'),t('Aldred contrattò il prezzo della spilla. Il capitano non vide la donna.','Aldred haggled over the brooch. The captain never saw the woman.'),0],
    ['mappa',t('Arrivo a Costantinopoli','Arrival in Constantinople'),t('Lucius ricorda una possibilità. Nessuno sa dove sia sbarcata.','Lucius remembers a possibility. Nobody knows where she landed.'),2]],
   to:[t('Lo racconta solo Aldred','Aldred alone reports it'),t('Due testimoni concordano','Two witnesses agree'),t('Nessuna conferma','No confirmation')],
   hints:[t('Il capitano ha visto la donna o il ponte?','Did the captain see the woman or the bridge?'),t('Il nodo fissa un anno, non una destinazione.','The knot dates a year, not a destination.'),t('Piena a due testimoni, pagamento ad Aldred, arrivo senza conferma.','Both recall the flood, only Aldred the payment. Arrival is unconfirmed.')],
   confirm:t('Fissa il nodo','Tie the knot')
 }]});
 // All coordinates are on the 1500 × 1000 stage, including the second
 // port. A glance at a future target must not reveal a different location.
 var points={
  c13s0:[728,424,150,144],c13s1:[728,424,174,144],c13x0:[825,400,104,121],
  c13s3:[1069,690,144,122],
  c14s1:[74,690,140,130],c14s2:[760,614,328,142],c14x0:[394,539,166,135],
  c15s0:[708,421,131,117],c15s1:[808,430,119,130],c15s3:[738,422,143,128],c15s4:[738,422,163,145],
  c16s0:[736,425,166,147],c16s2:[1000,632,171,170],c16s3:[554,843,180,146],
  c16s4:[336,612,244,214],c16x0:[1050,457,147,154],
  c17s1:[730,626,141,123],c17s4:[735,804,256,140],c17x0:[121,690,144,154],
  c18s0:[740,416,164,151],c18s1:[1013,499,158,143],c18s3:[414,149,173,122],c18s5:[174,542,143,191],
  c19s0:[473,721,139,142],c19s1:[339,471,508,260],
  c19s2:[1062,726,165,148],c19s3:[1250,737,182,158],c19s4:[1117,626,589,391],c19x0:[785,310,180,155]
 };
 var requires={c13s3:'c13s2',c15s3:'c15s2',c15s4:'c15s3',c16s3:'c16s2',c16s4:'c16s3',
   c17s4:'c17s3',c18s5:'c18s4',c19s2:'c19s1',c19s3:'c19s1',c19s4:'c19s3'};
 var place=placeObject;
 placeObject=function(a,live){
  var k=a.flag,p=points[k];
  if(!p)return place(a,live);
  var missing=requires[k]&&!f(requires[k])||k==='c13x0'&&f('c13s2')||
    k==='c17x0'&&f('c17s3')||k==='c19x0'&&f('c19s1');
  // A legacy save may be partway through an early inspection.
  var resume=S.resume&&(S.resume.walk||S.resume.reach);
  if(missing&&!restoringChoice&&(!resume||resume.id!==a.id))return;
  if(k==='c13s1'&&!f('c13s0'))p=[694,289,152,115];
  if(k==='c16s2'&&!f('c16s0'))p=[1068,495,150,131];
  if(k==='c16x0'&&!f('c16s0'))p=[1098,312,157,137];
  var title=k==='c16s2'&&!f('c16s0')?word('Bastone di Lucius','Lucius’s staff'):
    k==='c16x0'&&!f('c16s0')?word('Il Vallo dalla finestra','The Wall through the window'):a.label;
  h(a.id,title,p[0],p[1],p[2],p[3],interactable(title,a,live||a.kind==='*'),live?a.need:'');
  var q=building[building.length-1];
  if(!missing&&(live||a.kind==='*'||a.take))q.entry=a;
  if(k==='c19s4')q.overlay72=true;
  if(k==='c17s4')q.stance72=[544,866];
  if(k==='c13s3')q.stance72=[918,842];
 };
 var early=earlyResponse;
 earlyResponse=function(a,label){
  var k=a&&a.flag;
  if(k==='c16s2'&&!f('c16s0'))return L('Lucius aspetta. Prima guardo la fibbia sul leggio.','Lucius is waiting. I’ll look at the buckle on the stand first.');
  if(k==='c15s1')return L('Prima annotiamo sulla tavoletta ciò che sappiamo.','First we record what we know on the tablet.');
  if(k==='c19s1')return L('La nave rossa è più veloce. Mi servono i due pezzi d’argento.','The red ship is faster. I need the two pieces of silver.');
  return early(a,label);
 };
 // Keep the drop target and its goal in sync on both sides of the action.
 function instruction(ch,i,it,en,hint,help){
   var s=storyData[ch].steps[i];s.goal=word(it,en);s.hint=word(hint,help);
   scenes[storyData[ch].id].tasks[i]=[s.flag,s.goal,s.hint];
 }
 instruction(16,2,'Avvicinati a Lucius','Approach Lucius','Tocca la chiave a destra di Lucius. Sul gradino tieni il suo passo.','Touch the key to the right of Lucius. Match his pace at the step.');
 instruction(16,3,'Fai due passi indietro','Take two steps back','Tocca le pietre libere a sinistra di Lucius, vicino ai tuoi piedi.','Touch the clear stones to the left of Lucius near your feet.');
 instruction(16,4,'Scendi al pozzo','Go down to the well','Tocca il passaggio coperto a sinistra. Puoi fermarti con Lucius o scendere subito.','Touch the covered passage on the left. Stay with Lucius or go down now.');
 instruction(19,2,'Prendi l’ago al secondo porto','Take the needle at the second port','Cerca il filo azzurro sul molo, a sinistra della sacca.','Look for the blue thread on the quay, left of the bag.');
 var priorIcon=icon;
 function cloth(x,y,w){draw('img','oggetti',x-w/2,y-w/2,w,w,365,16,360,360);}
 function buckle(x,y,w){draw('img','oggetti',x-w/2,y-w*.44,w,w*.88,737,751,338,296);}
 function tablet(x,y,w){draw('img','oggetti',x-w/2,y-w*.405,w,w*.81,720,398,360,291);}
 function knot(x,y,w){draw('img','oggetti',x-w/2,y-w*.41,w,w*.82,361,392,355,292);}
 function pebble(x,y,w,i){
   var p=i%2?[550,80,427,361]:[1045,111,477,298];
   draw('img','fidchell74',x-w/2,y-w*p[3]/p[2]/2,w,w*p[3]/p[2],p[0],p[1],p[2],p[3]);
 }
 function piece(x,y,w){draw('img','oggetti',x-w*.4,y-w*.49,w*.8,w,32,14,280,350);}
 icon=function(id,x,y,w){
   if(id==='itemc14s1'){
     pebble(x-.25*w,y+.09*w,.44*w,0);pebble(x+.25*w,y+.09*w,.43*w,1);pebble(x,y-.15*w,.36*w,0);return;
   }
   if(id==='itemc18s1')return cloth(x,y,w);
   if(id==='itemc18s2'){
     cloth(x,y,w);knot(x,y+.05*w,w*.87);return;
   }
   if(id==='itemc19s0'){
     piece(x-.2*w,y,w*.66);piece(x+.19*w,y+.11*w,w*.61);return;
   }
   return priorIcon(id,x,y,w);
 };
 var originalGlyph=trialGlyph6;
 trialGlyph6=function(name,x,y,r,stroke){
  if(U.trial6==='c15s1'&&name==='light')return icon('fuoco',x,y,r*1.63);
  if(U.trial6==='c15s1'&&name==='lama')return icon('lama',x,y,r*1.9);
  return originalGlyph(name,x,y,r,stroke);
 };
 function spread(o){
   knot(734,802,157);
   for(var j=0;j<(o.c17s4?5:4);j++)icon('bastone',596+j*69+(j===4?86:0),874,45);
 }
 function belongings(c,o){
  if(c===13&&!o.c13s2){
    icon('carta',732,421,109);icon('sigillo',730,431,51);icon('sigillo',815,425,38);
  }
  if(c===14&&o.c14s2){
    for(var i=0;i<(o.c14s4?4:3);i++)pebble(653+i*65,617,50,i);
  }
  if(c===15){
    if(!o.c15s0)tablet(702,422,105);
    if(!o.c15s1){cloth(813,430,103);icon('lama',815,429,122);}
    if(o.c15s3&&!o.c15s4)icon('carta',738,421,105);
  }
  if(c===16&&!o.c16s0){
    cloth(736,425,113);buckle(734,421,65);icon('bastone',1073,496,126);
  }else if(c===16&&o.c16s1&&!o.c16s3)icon('chiave',1000,632,80);
  if(c===17&&o.c17s3)spread(o);
  if(c===18&&!o.c18s3){icon('sacca',632,793,106);icon('sacca',755,793,106);}
  if(c===19&&o.c19s1&&!o.c19s3)icon('sacca',1250,737,146);
 }
 var oldRoom=drawRoom;
 drawRoom=function(id,ch,flags){
   var live=ch===undefined,c=live?page().ch:ch,o=live?S.flags:(flags||{});
   if(c<13||c>19||!storyData[c]||id!==storyData[c].room)return oldRoom(id,ch,flags);
   if(c===16)oldRoom(o.c16s0?'luogo6d':'archivio',ch,flags);
   else if(c===17&&o.c17s3)oldRoom('archivio',ch,flags);
   else if(c===18&&o.c18s4)oldRoom('cortile',ch,flags);
   else if(c===18&&o.c18s3)oldRoom('luogo6d',ch,flags);
   else if(c===19&&o.c19s3)draw('img','luoghi742',0,0,1500,1000,768,512,768,512);
   else if(c===19&&o.c19s1)oldRoom('porto',ch,flags);
   else oldRoom(id,ch,flags);
   belongings(c,o);
 };
 var stage=scenery;
 scenery=function(){
  if(S.id!=='c19'||!f('c19s3'))return stage();
  drawRoom('ovest');
  if(S.assist!=='classic'&&!U.talk&&!U.choices)star(1117,626,10+Math.sin((U.perform||0)*.004)*3,cream);
 };
 // Avoid disclosing the name on the first pier before the captain asks.
 var originalHud=hud;
 hud=function(){
  if(S.id!=='c19'||f('c19s1'))return originalHud();
  var saved=names.anna;
  try{names.anna=L('Viaggiatrice','Traveller');originalHud();}finally{names.anna=saved;}
 };
 // A single node for each live setting. A previous visit stays available
 // until the plot actually moves the group to a different location.
 var wall=expeditions6.areas.find(function(a){return a.id==='vallo';});
 var open=exploreOpen6,oldStart=wall.start,desc=wall.description7,returned=wall.returned,paint=wall.paint;
 function site(c){
   if(c===9)return f('c09s1')?1:f('c09s0')?0:3;
   if(c===13)return f('c13s2')&&!f('c13s4')?6:7;
   if(c===16)return f('c16s0')?8:7;
   if(c===17)return f('c17s3')?7:4;
   if(c===18)return f('c18s4')?4:f('c18s3')?8:7;
   return oldStart(c);
 }
 wall.start=site;
 exploreOpen6=function(){
   if(!open())return false;
   var c=page().ch;
   if(c>=8&&c<=18){
    var a=walkingAtlas6.area();
    var d=S.explore6.paths[a.id],j=a.start(c),here=S.id+'-'+j;
    if(c===10&&f('c10s3'))here+='-yard';
    if(c===11&&f('c11s0'))here+=f('c11s5')?'-dry':'-wet';
    if(d.site742!==here){
      var lane=expeditions6.views[a.sites[j][1]];
      d.site742=here;d.at=j;d.map=false;d.x=lane?lane[0]:203;
      if(!d.visited.includes(j))d.visited.push(j);
      save();
    }
   }
   return true;
 };
 function detail(i,c){
   if(i===6&&c>=16)return !f('c16s4')?'Due posti asciutti vicino al secchio.~Two dry places beside the bucket.':
     c===16?'Qui ho detto a Einar che c’è una cosa che non gli racconto.~Here I told Einar there is something I won’t tell him.':
     c===18?'Qui Sigurd ha deciso di non dirmi tutto.~Here Sigurd decided not to tell me everything.':
     'Sigurd ed Einar hanno parlato qui. Nessuno dei due ne ha fatto parola.~Sigurd and Einar spoke here. Neither has said a word about it.';
   if(i===7&&c===17&&f('c17s3'))return 'Un nodo per anno. Solo la piena ha due testimoni.~One knot per year. Only the flood has two witnesses.';
   if(i===6&&c===13&&f('c13s2')&&!f('c13s3'))return 'Mara ha lasciato il panno accanto al secchio. Torna alla storia per raccoglierlo.~Mara left the cloth beside the bucket. Return to the story to take it.';
 }
 wall.description7=function(i,c,d){return detail(i,c)||desc&&desc(i,c,d);};
 wall.returned=function(i,c,d){return detail(i,c)||returned&&returned(i,c,d);};
 wall.paint=function(i,c,d){
   if(i===7&&c>=13&&c<=18)oldRoom('archivio');
   else paint(i,c,d);
   if(c>=13&&c<=18&&i===site(c)){
     belongings(c,S.flags);
     episode().steps.forEach(function(a){var p=points[a.flag];if(p&&a.take&&available(a))icon(a.take,p[0],p[1],80);});
   }
 };

 // Switch speakers when the party goes inside. Maintain the old object
 // identity for an approach saved at the previous build’s courtyard.
 var direct=directPlaces;
 directPlaces=function(group){
   direct(group);
   if(S.id==='c17'&&f('c17s3')){
     var guest=group.find(function(q){return q.actor==='aldred';});
     if(guest){guest.actor='einar';guest.title=names.einar;guest.action=interactable(names.einar,null,false);blockActor(guest);}
   }
 };
 // Pull the camera back for the moments that require more people than the
 // regular walkable room can show. A caption, never a timer, advances a shot.
 function board(image,actors,items){
   box(0,0,1500,1000,0,'#071926');
   draw('save');draw('clip',0,0,1500,750,0);draw('move',0,-175);
   if(image==='archive')scenePic('archivio');
   else scenePic(image);
   if(items)items();
   actors.forEach(function(a){
     actBody(a[0],a[1],a[2],a[3],a[4],0,false,voice()===a[0],actorSeed(a[0]),!!a[5]);
   });
   draw('restore');box(0,750,1500,3,0,gold);return true;
 }
 function pageArt(right){
   box(0,0,1500,1000,0,'#071926');
   draw('img','luoghi742',0,0,1500,750,right?768:0,570,768,384);
   box(0,750,1500,3,0,gold);return true;
 }
 function archive(people,props){return board('archive',people,props);}
 var story=storyDraw6;
 storyDraw6=function(){
   var d=U.talk;if(!d)return story();
   var k=d.step74||d.storyKey6,j=d.index;
   if(k==='c13s0')return archive([['sigurd',440,838,369,1],['aila',996,814,337,-1,true]],function(){
     [650,737,814].forEach(function(x){icon('carta',x,426,93);icon('sigillo',x,438,40);});
   });
   if(k==='c13s5'){
     return archive(j<3?[['einar',308,805,323,1],['sigurd',525,858,361,1],['aila',994,804,327,-1,true]]:[['sigurd',577,825,363,1,j===3]],function(){
       icon('carta',728,418,112);if(j<3)icon('carta',817,421,91);
       else icon('fuoco',1297,516,91);
     });
   }
   if(k==='c14s4'&&j===2)return pageArt(false);
   if((S.id==='c15'&&!k&&d.lines[0].join('>')===storyData[15].intro.split('|')[0])||k==='c15s0'||k==='c15s2'){
     return archive([['lucius',262,787,371,1],['yrsa',1182,803,319,-1],['aila',962,835,345,-1,true],
       ['sigurd',407,851,367,1],['einar',611,874,353,1]],function(){cloth(739,421,108);icon('lama',742,421,119);});
   }
   if(k==='c15s5'&&j>0)return board('cortile',[['einar',586,828,333,1],['yrsa',873,850,349,-1]]);
   if(k==='c16s0'&&!j)return archive([['lucius',482,805,389,1,true],['einar',976,829,343,-1]],function(){cloth(737,424,108);});
   if(k==='c16x0')return board('luogo6d',[['sigurd',430,850,368,1],['lucius',822,822,374,-1]]);
   if(k==='c16s4')return board('stalle',[['einar',682,828,344,1],['sigurd',1044,839,367,-1]]);
   if(k==='c17s2'||(k==='c17s3'&&j<6)){
     var people=[['aldred',266,791,374,1,k==='c17s2'],['svan',1211,806,391,-1],['fionn',493,832,343,1]];
     if(k==='c17s3'&&j===2)people.push(['lucius',749,864,407,-1]);
     else if(j||k==='c17s3')people.push(['sigurd',981,847,371,-1],['einar',802,879,358,-1]);
     return board('cortile',people);
   }
   if((k==='c17s3'&&j===6)||k==='c17s4'||(k==='c17s5'&&j<4)){
     return archive([['einar',296,800,312,1],['aila',1114,801,310,-1,true],['svan',1313,846,391,-1],['fionn',482,854,346,1]],function(){spread(S.flags);});
   }
   if(k==='c17s5'&&j>=4)return board('luogo6d',[['fionn',494,853,352,1],['yrsa',871,862,351,-1]]);
   if(k==='c18s3'&&j>=2&&j<6)return archive([['yrsa',562,822,341,1,true],['einar',961,847,358,-1]],function(){
     [668,733,798].forEach(function(x){icon('carta',x,422,100);});
   });
   if((k==='c18s3'&&j===6)||(k==='c18s4'&&j<6))return board('luogo6d',[['einar',558,839,349,1],['lucius',911,834,391,-1]]);
   if(k==='c18s4'&&j>=6)return board('cortile',[['einar',470,829,349,1],['mara',825,847,389,-1,true],['svan',1213,854,413,-1]],function(){icon('itemc18s4',657,639,96);});
   if(k==='c18s5'){
     if(!j)return board('cortile',[['sigurd',561,825,359,1,true],['lucius',830,836,404,-1,true]]);
     return board('focolare',[['svan',1310,795,378,-1],['fionn',228,805,330,1],['aila',1107,832,334,-1],
       ['sigurd',418,849,373,1],['yrsa',889,871,355,-1],['einar',638,892,363,1]],function(){
       [627,749,859].forEach(function(x){icon('sacca',x,723,91);});
     });
   }
   if(k==='c19s1'){
     if(j<2)return board('ovest',[['anna',830,858,394,-1]]);
     if(j===2)return board('nave',[['anna',795,835,382,-1]]);
     if(j===3||j===4)return pageArt(true);
   }
   if(k==='c19s3'||(k==='c19s4'&&j<2))return pageArt(true);
   if(k==='c19s4')return board('nave',[['anna',828,855,404,1]]);
   return story();
 };
})();
