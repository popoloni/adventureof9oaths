// House paths are sublocations of the active chapter. The main interaction,
// its position and unattended gear are restored on returning to that location.
var house6={
 porto:['pontile','Porto','Harbour',1080,730],
 salita:['salitacasa','Salita','Slope',830,618],
 rimessa:['porto','Rimessa','Boathouse',1080,535],
 deposito:['deposito','Magazzino','Storehouse',1080,341],
 cortile:['cortile','Cortile','Yard',780,423],
 stalle:['stalle','Stalle','Stables',785,235],
 sala:['sala','Sala','Hall',529,523],
 cucine:['focolare','Cucine','Kitchens',531,727],
 ala:['ala','Ala ovest','West wing',291,524],
 corridoio:['corridoio','Corridoio','Passage',291,325],
 archivio:['archivio','Archivio','Archive',531,325],
 muro:['muro','Muro sul mare','Sea wall',831,793],
 baie:['riparo','Tre baie','Three bays',1077,191],
 nord:['pozze','Pozze di marea','Rock pools',294,727]
};
var paths6=['porto salita rimessa porto','rimessa deposito cortile salita','cortile stalle baie','cortile sala cucine salita','cortile ala corridoio archivio cortile','ala sala','porto muro','ala nord cucine'];
var entrances6={sbarco:'porto',cena6:'sala',vela:'rimessa',scorte:'porto',candela:'archivio',chiave:'cortile',orzo:'deposito',domanda:'archivio',canto:'sala',riparazione:'rimessa',carte:'archivio',ostaggio:'sala',lutto:'stalle',cortile14:'cortile',pace:'sala',cucina15:'cucine',corsa:'rimessa',prima16:'deposito',parapetto16:'rimessa',notte17:'ala',patto:'muro',uscita18:'cortile'};
function here6(){return S.walk6?S.walk6.where:entrances6[S.id];}
function open6(k,ch){return k==='archivio'?ch>=3:k==='baie'||k==='nord'?ch>=16:true;}
function place6(k){var a=house6[k];return caseL(a[1],a[2]);}
function pathsFrom6(key){
 var list=[];
 paths6.forEach(function(chain){
  var a=chain.split(' ');
  for(var i=1;i<a.length;i++){
   var k=a[i]===key?a[i-1]:a[i-1]===key?a[i]:'';
   if(k&&open6(k,page().ch)&&list.indexOf(k)<0)list.push(k);
  }
 });return list;
}
function touring6(){return !!S.walk6||S.id==='sbarco';}
function visit6(k){
 var home=entrances6[S.id],old=here6(),p=S.walk6;
 if(!home||!house6[k]||!open6(k,page().ch))return;
 if(k!==home&&k!==old&&!f('vista6_'+k)&&!pathsFrom6(old).includes(k))return;
 panel('');if(k===old)return;
 mark('vista6_'+old);mark('vista6_'+k);
 var data=p||{where:home,stored:{},id:S.id};
 data.stored[old]={x:S.x,y:S.y,facing:S.facing,loose:S.loose||[]};
 var loc=data.stored[k];delete data.stored[k];
 if(k===home){
   delete S.walk6;S.room=page().room;
   // The main scene can lead straight into a new chapter. Reclaim any gear
   // left on detours so the next puzzle can always be played.
   Object.keys(data.stored).forEach(function(room){
    data.stored[room].loose.forEach(function(item){if(!has(item.key))S.bag.push(item.key);});
   });
 }else{data.where=k;S.walk6=data;S.room=house6[k][0];}
 S.x=loc?loc.x:k==='ala'&&S.id==='sbarco'?246:490;S.y=loc?loc.y:840;S.facing=loc?loc.facing:1;S.loose=loc?loc.loose:[];
 if(S.room==='ala')settleFeet(false);
 U.walk=U.reach=U.context=null;U.until=U.reveal=U.stage=U.perform=U.distance=0;U.entered=T;U.selected='';
 if(k==='salita'&&S.id==='sbarco'&&!f('salita6')){
  mark('salita6');say('runa>In cortile trovi la sala. Per dormire, cerca la porta a ovest.|E per mangiare?|runa>Cerca il rumore.');
 }else if(k==='baie'&&!f('baie6')&&S.id!=='cortile14'&&!awaiting75().includes('sigurd')){
  mark('baie6','Dall’alto le due punte di roccia sono unite. Dal mare sembravano due isole.');
  say('sigurd>Bruni conosce questa strada meglio di me.|Da qui vedo tre baie. Credevo fossero due isole.|sigurd>Se divento jarl vedrò ogni barca partire. Ma come faccio a salirci?');
 }else save();
}
function houseGoals6(){
 if(S.id==='sbarco'){
  if(!f('accolto6'))return ['','Chi ci aspetta allo sbarco?','Parla con Runa sul pontile.'];
  if(!f('letto6'))return ['','Dove dormirò stanotte?',chestAt6()==='mano'?'Dal cortile entra nell’ala ovest. Seleziona la cassa nella borsa e tocca il letto con la coperta rossa.':caseL('Riprendi la cassa qui: ','Pick up the chest here: ')+place6(chestAt6())];
  return ['','Il primo pasto alla Casa','Entra in sala e parla con Runa. Puoi ancora esplorare i dintorni.'];
 }
 return ['',place6(here6()),caseL('Per proseguire torna qui: ','To continue return here: ')+place6(entrances6[S.id])];
}
function way6(list,i){
 var left=U.selected==='cassa6'?609:172,span=(1482-left)/list.length;
 return [left+(i+.5)*span,Math.min(293,span-10)];
}
function houseSigns6(){
 if(!touring6()||U.talk||U.panel||U.choices||U.selected&&U.selected!=='cassa6')return;
 if(S.id==='sbarco'&&has('cassa6')){
   if(here6()!=='ala')badge(1248,207,'Posa la cassa',331);
 }
 var list=pathsFrom6(here6());
 list.forEach(function(k,i){
   var pos=way6(list,i),x=pos[0],w=pos[1],home=k===entrances6[S.id];
   box(x-w/2,877,w,84,14,shade,home?gold:'#c9b48699',2);
   txt(place6(k),x-9,919,29,home?gold:cream,'book','center',w-57);
   line([x+w/2-30,909,x+w/2-20,919,x+w/2-30,929],gold,3);
 });
}
// The painted door and its large navigation label use the same route.
// These are centres in scene coordinates, clear of the cargo and the bed.
var doors8={
 porto:[['salita',790,321,190,130]],
 salita:[['cortile',1050,272,195,131]],
 cortile:[['sala',750,491,172,174],['ala',1200,381,172,130],['salita',192,489,168,173]],
 sala:[['cortile',140,470,140,237]],
 ala:[['corridoio',145,420,145,243]],
 corridoio:[['ala',438,461,162,183]]
};
function thresholds8(key){
 if(U.selected&&U.selected!=='cassa6')return;
 var list=pathsFrom6(key);
 (doors8[key]||[]).forEach(function(d){
   var k=d[0];
   if(list.includes(k))h('soglia8_'+k,place6(k),d[1],d[2],d[3],d[4],
     function(){visit6(k);},has('cassa6')?'cassa6':'');
 });
}
function homeData6(){
 var key=here6(),ch=page().ch,late=ch>=14,first=S.id==='sbarco',hold=chestAt6()==='mano';
 var list=pathsFrom6(key);
 if(!U.selected||U.selected==='cassa6')list.forEach(function(k,i){
  var pos=way6(list,i);
  h('vai_'+k,place6(k),pos[0],919,pos[1],88,function(){visit6(k);},hold?'cassa6':'');
 });
 if(first&&!f('letto6'))chestTarget6(key,hold);
 thresholds8(key);
 if(key==='porto'){
  if(first)n('runa',805,753,function(){
   if(!f('accolto6')){
    mark('accolto6');return say('runa>Einar, figlio di Astrid. Prendi la cassa. Ala ovest.|Come mi hai riconosciuto?|runa>Hai guardato tutte le donne che scendevano dalla nave prima di guardare me.');
   }
   if(!hold&&!f('letto6')&&chestAt6()!=='porto'){chestMove6('porto');return say('runa>Il facchino l’ha riportata qui. Questa volta te la porti tu.');}
   say('runa>Per il cortile prendi la salita. Se piove, passa dalla rimessa e dal magazzino.');
  });
  n('aila',315,754,function(){
    if(late)return say('aila>Il mantello era qui, sulle assi. La coperta si è asciugata. Il sale è rimasto.');
    mark('inciso6','Aila ha copiato un arco interrotto sulla pietra del molo, verso il mare.');
    say('aila>La pietra del molo è più vecchia della Casa. Guarda il taglio.|Una lettera?|aila>Ho disegnato quello che c’è. Al nome pensiamo dopo.');
  });
  if(first)n('fionn',1331,763,'fionn>Con una cassa così grande puoi fare a meno del letto.');
 }else if(key==='sala'){
  n('runa',908,754,function(){
    if(!first)return say('runa>Se cerchi qualcuno, guarda chi ha lasciato la scodella piena.');
    if(!f('letto6'))return say('runa>Hai trovato il tuo letto? Prima sistema la cassa, poi vieni a sederti.');
    ask(f('inciso6')?'Ti siedi a cena?':'Aila ha ancora il disegno al porto. Resti?',[
     ['Siedo accanto a Sigurd.',function(){packForExit();enter('cena6');}],
     ['Esco ancora un momento.',null]]);
  });
  if(ch<17)n('haldor',558,724,'haldor>Chi vuole qualcosa da me sceglie sempre l’ora in cui ho il pane in mano.');
 }else if(key==='ala'){
  if(S.id!=='cortile14')n('sigurd',949,790,late?'sigurd>A volte mi manca addirittura il rumore che fai salendo a letto.':'sigurd>La cassa va ai piedi del letto. Attento alla trave, qui sotto è bassa.');
  var bed=bedBounds74;
  h('lettoOvest','Giaciglio',bed.x+bed.w/2,bed.y+bed.h/2,bed.w,bed.h,function(k){
   if(first&&hold){
    if(k!=='cassa6')return say('La cassa è nella borsa. Posso trascinarla su questo letto.');
    return chestSet6(null,true);
   }
   say(f('letto6')?'La mia coperta. Finalmente qualcosa che ha l’odore di casa.':'Qui manca una cassa.');
  },first&&hold?'cassa6':'');
 }else if(key==='deposito'){
   h('carico','Conto di carico',1230,470,285,245,function(){
    if(ch===2){mark('registro6');say('Sei sacchi sul ponte. Due sotto il banco di prua, già caricati. Altri quattro rimangono a terra.');}
    else say(late?'Sull’ultima riga, cinque coperte e un secchio. Accanto, una macchia d’acqua salata.':'I sacchi col segno nero sono già a bordo. Gli altri restano alla Casa.');
   });
 }else if(key==='cortile'){
   n('torsten',460,748,late?'torsten>Sigurd? Quando non vuole farsi trovare va a strigliare Bruni.':'torsten>Il cortile ha sette uscite. Quando ti chiamo ne hai una sola.');
 }else if(key==='cucine'){
   n('lifolf',751,777,late?'lifolf>Ho lasciato il pane per cinque. Se tornano in quattro aspetto il quinto.':'lifolf>Un pesce per due. E se siete dispari, io sono il sesto.');
 }else if(key==='stalle'||key==='baie'){
   if(S.id==='cortile14'){
    if(key==='stalle')n('sigurd',811,761,function(){enter('lutto');});
   }else n('sigurd',950,746,f('baie6')?'sigurd>Immagina che io parta. Al ritorno, chi mi chiederà di raccontare la verità?':'sigurd>Da qui si può salire alle tre baie quando Torsten ci lascia liberi.');
 }else if(key==='nord'){
   h('vetri','Vetri di mare',492,791,421,138,earn('vetro6','Da piccolo credevo che il vetro crescesse fra le alghe.|yrsa>Mio padre diceva che erano pezzi di cielo. Preferisco la sua versione.'));
   n('yrsa',995,727,'yrsa>Se ascolti la risacca da qui sembra che canti sempre la seconda strofa.');
   n('fionn',1295,770,'fionn>Da bambino aspettavo mia madre fra queste pozze. Non queste. Erano uguali.');
   n('aila',294,724,'aila>Una conchiglia rotta. Oggi la tengo senza disegnarla.');
 }else if(key==='archivio'||key==='corridoio'){
   if(key==='corridoio'&&f('luce'))doorLight8(true);
   h('archi6','Lato della porta',1068,492,293,505,function(){
    if(f('paura'))mark('misura6');
    say(f('paura')?'Misuro fino al fianco della porta. Questa misura esterna è più lunga di tre passi.':'Su questo lato le dita di molti hanno lucidato la pietra.');
   });
 }else if(key==='muro'){
   if(S.id==='cortile14')h('coperta','Coperta',720,591,425,252,'Sabbia e paglia. Ha cercato un po’ di acqua pulita.');
   h('orizzonte','Orizzonte',856,371,842,169,late?'Dove prima cercavo un segno ora conto gli amici.':'Cinque posti e una sola vista sul mare.');
 }else if(key==='rimessa'){
   n('leif',755,759,late?'leif>La barca ha ancora acqua sul fondo. Avete portato a casa mezzo mare.':'leif>Tieni d’occhio la costa anche quando pensi di conoscerla.');
 }else if(key==='salita')h('promontorio','Promontorio',517,321,353,226,'Dalla salita la baia ha un profilo diverso.');
}
function map6(){
 paper();
 var active=here6(),home=entrances6[S.id],ch=page().ch;
 txt(caseL('La Casa','The House')+'   ·   '+place6(active),700,158,42,ink,'book','center',780);
 var edges={};
 Object.keys(house6).forEach(function(k){
   var a=house6[k];if(!open6(k,ch))return;
   pathsFrom6(k).forEach(function(b){
    if(edges[b+k])return;edges[k+b]=true;
    line([a[3],a[4],house6[b][3],house6[b][4]],'#84634b91',4);
   });
 });
 Object.keys(house6).forEach(function(k){
   var a=house6[k],x=a[3],y=a[4];
   if(!open6(k,ch))return;
   var on=k===active,can=k===home||on||f('vista6_'+k)||pathsFrom6(active).includes(k);
   box(x-100,y-35,200,70,12,on?'#206258':can?ink:'#e3cda4','#9d784d',2);
   txt(place6(k),x,y,26,can?(home===k?gold:cream):'#67412f','book','center',187);
   if(can)zone('viaggio6:'+k,x-101,y-40,202,80);
   if(ch===1&&chestAt6()===k&&!f('letto6'))star(x+86,y-25,18,gold);
 });
 txt(caseL('Vie vicine o già percorse. In oro, la meta da cui sei partito.','Connections and known paths. Gold marks your starting point.'),720,862,25,ink,'italic','center',1040);
}
var originalHouse6={places:casePlaces,valid:caseValid,task:task,hud:caseHUD,panel:casePanel,click:caseClick,enter:enter,objective:objective};
// Whoever belongs to the scene Einar has just left is still there. Register
// that scene on an empty stage to read its cast, then leave those people out
// of the room on the way. Setups only describe targets and have no effects.
function awaiting75(){
 if(!S.walk6||S.id==='sbarco')return [];
 var visible=building,walk=S.walk6,room=S.room;
 building=[];
 try{
  delete S.walk6;S.room=page().room;page().setup();
  return building.filter(function(q){return q.actor;}).map(function(q){return q.actor;});
 }finally{S.walk6=walk;S.room=room;building=visible;}
}
casePlaces=function(){
 if(!touring6())return originalHouse6.places();
 homeData6();
 var busy=awaiting75();
 if(busy.length)building=building.filter(function(q){return !busy.includes(q.actor);});
 return true;
};
caseValid=function(q){
 if(!chestValid6(q))return false;
 if(!q.walk6)return originalHouse6.valid(q);
 var w=q.walk6,k=w.where,home=entrances6[q.id],bag=q.bag;
 if(!home||w.id!==q.id||!caseOwn(house6,k)||q.room!==house6[k][0]||!open6(k,scenes[q.id].ch)||!caseDict(w.stored)||!w.stored[home]||w.stored[k]||!Array.isArray(bag))return false;
 var occupied=bag.concat((q.loose||[]).map(function(a){return a.key;}));
 return Object.keys(w.stored).every(function(room){
   var p=w.stored[room];
   if(!caseOwn(house6,room)||!p||!caseInt(Math.floor(p.x),108,1401)||!caseInt(Math.floor(p.y),500,940)||![1,-1].includes(p.facing)||!Array.isArray(p.loose)||!validInventory({bag:occupied,loose:p.loose}))return false;
   if(p.loose.some(function(a){return a.key==='cassa6';}))return false;
   p.loose.forEach(function(a){occupied.push(a.key);});return true;
 });
};
enter=function(id){
 if(S.walk6){
  Object.values(S.walk6.stored).forEach(function(p){p.loose.forEach(function(a){if(!has(a.key))S.bag.push(a.key);});});
  delete S.walk6;
 }
 originalHouse6.enter(id);
};
var noHouseRewind6=rewind;
rewind=function(ch){delete S.walk6;noHouseRewind6(ch);};
task=function(){return touring6()?houseGoals6():originalHouse6.task();};
objective=function(){return touring6()&&S.assist!=='classic'?tr(task()[1]):originalHouse6.objective();};
// Old saves already on a detour must always be able to return.
function stay8(){return !S.walk6&&(S.id==='lutto'&&f('vicino')||S.id==='patto'&&f('regola'));}
caseHUD=function(){
 if(stay8())return;
 if(!entrances6[S.id]||book.closeups.includes(S.room))return originalHouse6.hud();
 if(U.walk||U.reach)return;
 ribbon('casa6',caseL('Mappa','Map')+' · '+place6(here6()),1151,74,367,79,false);
 if(S.walk6)ribbon('viaggio6:'+entrances6[S.id],caseL('Rientra','Return'),854,74,184,79);
};
casePanel=function(){if(U.caseView==='mappa6')return map6();originalHouse6.panel();};
caseClick=function(id){
 if(stay8()&&id&&(id==='casa6'||id.indexOf('viaggio6:')===0))return true;
 if(id==='casa6'){caseOpen();U.caseView='mappa6';return true;}
 if(id&&id.indexOf('viaggio6:')===0){visit6(id.slice(9));return true;}
 return originalHouse6.click(id);
};
scene('sbarco',1,'pontile',496,
 'runa>In fila. Yrsa, giù dalla cima. Sigurd, aiuta i marinai.|fionn>Io?|runa>Tu non aiutare nessuno. Hanno già abbastanza lavoro.',
 [['letto6','Ala ovest','Cassa']],homeData6);
scene('cena6',1,'sala',506,
 'n>Una scodella per ciascuno. Nessuno si sedette.|sigurd>Aspetta.|runa>Io no. La zuppa si fredda.',
 [['cenno6','Chi può sedersi?','Osserva Haldor sul seggio. Poi parla con Sigurd.'],
  ['','Il posto di Sigurd','Tocca Sigurd a destra.']],function(){
 n('runa',307,753,'runa>In questa Casa mangerete lo stesso pane, farete gli stessi turni e verrete puniti per le stesse stupidaggini.');
 n('haldor',765,716,earn('cenno6','haldor>Fate posto al figlio di Astrid.|n>Solo allora Sigurd si sedette.'));
 thresholds8('sala');
 n('sigurd',1075,746,function(){
  if(!f('cenno6'))return say('sigurd>Aspetta che ci guardi.');
  say('Mangiate sempre quando ve lo dice lui?|sigurd>Io sempre.|runa>Einar, domani dopo il remo vieni a trovarmi. Si tratta di tua madre.','vela');
 });
 n('yrsa',1302,756,'yrsa>Se provi a contare i posti mentre mangiamo finisci sempre col perdere il tuo.');
});
