// The courtyard is a junction within the existing chapter. S.room determines
// the picture, walkable area, stage and targets. Only away rooms keep a cache.
var caseRoomNames=['cortile','archivio','porto'];
function caseHub(){return book.volume===1&&S.id==='fuori';}
function caseWeather(id){
 if(!caseHub())return id;
 return S.room==='archivio'?'carte':S.room==='porto'?'riparazione':id;
}
function caseSite(){
 var d=caseData();
 if(!d.site)d.site={turn:0,rooms:{},route:0};
 return d.site;
}
function caseSiteValid(q,m){
 if(book.volume!==1||q.id!=='fuori'||!caseDict(m)||!caseDict(m.rooms)||
    !caseInt(m.turn,0,10000000)||!caseInt(m.route,0,4)||!Array.isArray(q.bag))return false;
 var occupied=q.bag.slice(),active=q.room||'cortile';
 if(!Array.isArray(q.loose||[]))return false;
 for(var p of q.loose||[]){if(!p)return false;occupied.push(p.key);}
 return Object.keys(m.rooms).every(function(room){
   var s=m.rooms[room];
   if(room===active||!caseRoomNames.includes(room)||!s||!Array.isArray(s.loose)||
     !Number.isFinite(s.x)||!Number.isFinite(s.y)||s.x<108||s.x>1401||s.y<500||s.y>940||
     ![1,-1].includes(s.facing)||!Number.isFinite(s.stage)||!Number.isFinite(s.perform)||
     !validInventory({bag:occupied,loose:s.loose}))return false;
   s.loose.forEach(function(a){occupied.push(a.key);});
   return true;
 });
}
function caseLeave(){
 var d=S.inquiry,m=d&&d.site;
 if(!m)return;
 // On an irreversible exit the main story reclaims unattended gear first.
 Object.keys(m.rooms).forEach(function(room){
   m.rooms[room].loose.forEach(function(p){if(!has(p.key))S.bag.push(p.key);});
 });
 d.topics.route=m.route;delete d.site;
}
function caseStashed(key){
 var m=S.inquiry&&S.inquiry.site;
 return m&&Object.keys(m.rooms).find(function(room){
   return m.rooms[room].loose.some(function(p){return p.key===key;});
 });
}
function casePlaceName(r){
 return {cortile:caseL('Cortile','Courtyard'),archivio:caseL('Archivio','Archive'),porto:caseL('Porto','Harbour')}[r];
}
function caseTransit(room,route){
 if(!caseHub()||!caseRoomNames.includes(room)||S.room===room)return;
 var m=caseSite(),t=S.inquiry.topics;
 if(room==='archivio'&&!m.route){
   if(!caseInt(route,1,4)||route===4&&m.turn%4!==2)return;
   m.route=route;
   // Only the keyholder or the keeper actually saw the visitor enter.
   t.registered=route===1;t.favour=route===2;t.tracks=route===3;t.missed=route===4;
 }
 var pos=m.rooms[room],first=!pos;
 m.rooms[S.room]={x:S.x,y:S.y,facing:S.facing,loose:S.loose||[],stage:U.stage||0,perform:U.perform||0};
 delete m.rooms[room];
 m.turn++;S.room=room;
 S.x=pos?pos.x:419;S.y=pos?pos.y:828;S.facing=pos?pos.facing:1;S.loose=pos?pos.loose:[];
 U.stage=pos?pos.stage:0;U.perform=pos?pos.perform:0;
 U.walk=U.reach=null;U.selected='';U.reveal=U.until=0;U.entered=T;U.distance=0;
 panel('');
 if(room==='archivio'&&first){
   say('n>'+caseRoomText.route[route]);return;
 }
 if(room==='porto'&&first){say('n>'+caseRoomText.port);return;}
 if(room==='cortile'&&m.route&&!t.follow){
   t.follow=true;say('n>'+caseRoomText.returned[m.route]);return;
 }
 if(room==='porto'&&t.harbour&&!t.courier){
   t.courier=true;say('n>'+caseRoomText.courier);return;
 }
 save();
}
function caseWait(){
 if(!caseHub())return;
 // Explicitly advance to the next visible change. Reading costs no time.
 var m=caseSite(),phase=m.turn%4;
 m.turn+=phase===0?2:1;
 if(m.turn>=10000000)m.turn%=4;
 save();
}
var caseRoomText={
 route:['',
 casePhrase('Runa mi consegna la chiave e scrive il mio nome nel registro. Sul tavolo c’è una carta macchiata.','Runa lends me a key and enters my name in the ledger. A stained chart lies on the table.'),
 casePhrase('Il custode apre. «Domani mi aiuti con le casse». Prometto. Sul tavolo c’è una carta macchiata.','The keeper lets me in. “Help with the crates tomorrow.” I promise. A stained chart lies on the table.'),
 casePhrase('Nessuno mi ha visto. Gli stivali bagnati lasciano una traccia fino alla carta.','Nobody saw me. My wet boots leave a trail to the chart.'),
 casePhrase('La guardia si allontana. Il vecchio barcaiolo è già partito, ma la sua carta è ancora qui.','The guard steps away. The old ferryman has left, but his chart is still here.')],
 returned:['',
 casePhrase('Runa richiude il registro. «Einar, la prossima volta rimetti la chiave al suo posto».','Runa closes the register. “Einar, put the key back next time.”'),
 casePhrase('Il custode mi indica una fila di casse. La mia promessa ha un peso preciso.','The keeper points to a row of crates. My promise has a very definite weight.'),
 casePhrase('«Qualcuno è entrato», dice il custode. Indica le impronte. Non sa di chi siano.','“Someone got in,” the keeper says. He points at the prints. He cannot tell whose.'),
 casePhrase('La guardia ha ripreso il suo giro. La barca del vecchio è un punto sull’acqua.','The guard is back on watch. The ferryman’s boat is a dot on the water.')],
 port:casePhrase('Un segno inciso spicca sul palo d’ormeggio. Fionn aspetta accanto alle cime.','A carved mark stands out on the mooring post. Fionn waits beside the ropes.'),
 courier:casePhrase('Un messo chiede dove sbarcare le casse. Indico la baia segnata sulla carta.','A messenger asks where to land the crates. I point to the bay on the chart.'),
 chart:casePhrase('Carta macchiata','Stained chart'),
 pole:casePhrase('Palo d’ormeggio','Mooring post'),
 stain:casePhrase('Sale secco. Sotto la macchia vedo due tacche e un cerchio. Al porto qualcuno saprà leggerli.','Dried salt. Under the stain I see two notches and a circle. Someone at the harbour will know them.'),
 sign:casePhrase('Due tacche e un cerchio. I barcaioli segnano così i punti in cui accostare.','Two notches and a circle. That is how the ferrymen mark safe landings.'),
 match:casePhrase('Eccolo. È il segno dei barcaioli. Si sbarcava nella baia, sotto la Casa.','There it is. The ferrymen’s mark. They used to land in the bay below the House.'),
 read:casePhrase('Il punto è cerchiato. Non sappiamo chi sia sceso dalla barca.','The spot is circled. We still don’t know who got off the boat.'),
 bonus:casePhrase('Il vecchio barcaiolo ha lasciato una cima annodata per me. «Non fidarti della marea quando cala la nebbia».','The old ferryman left me a knotted rope. “Never trust the tide when the mist rolls in.”'),
 missing:casePhrase('Il vecchio è già partito. Per fortuna ha inciso il segno sul palo.','The old man has already left. Luckily he carved the mark on the post.'),
 confidence:casePhrase('Ti devo dire una cosa, da soli. Ecco Sigurd. Aspettiamo che passi la ronda.','I need to tell you something in private. Here comes Sigurd. Let’s wait until the patrol passes.'),
 silence:casePhrase('Non qui. Aspetta il cambio della guardia.','Not here. Wait for the change of guard.'),
 private:casePhrase('Ho ricopiato il nome della baia per mia madre. Non l’ho detto a Sigurd.','I copied the name of the bay for my mother. I haven’t told Sigurd.'),
 reminder:casePhrase('Quello che ti ho confidato resta fra noi.','What I told you stays between us.'),
 ignorant:casePhrase('Di che cosa parlavate? Ho sentito soltanto il vento.','What were you talking about? All I heard was the wind.')
};
function caseChart(){
 var t=caseData().topics;t.chart=true;
 if(t.harbour)return say('n>'+caseRoomText.read);
 if(!t.sign)return say('n>'+caseRoomText.stain);
 t.harbour=true;caseRecord('landing');say('n>'+caseRoomText.match);
}
function casePole(){
 var t=caseData().topics;t.sign=true;
 if(t.confidence&&!t.anecdote){
   t.anecdote=true;say('n>'+(t.missed?caseRoomText.missing:caseRoomText.bonus)+'|n>'+caseRoomText.sign);
 }else say('n>'+caseRoomText.sign);
}
function caseConfide(){
 var t=caseData().topics;
 if(t.confidence)return say('fionn>'+caseRoomText.reminder);
 if(!t.pending){
   t.pending=true;t.interrupt=caseSite().turn%4;
   return say('fionn>'+caseRoomText.confidence);
 }
 if(t.interrupt===caseSite().turn%4)return say('fionn>'+caseRoomText.silence);
 t.pending=false;t.confidence=true;
 say('fionn>'+caseRoomText.private);
}
function casePlaces(){
 if(!caseHub()||S.room==='cortile')return false;
 if(S.room==='archivio')h('caseChart',caseRoomText.chart,896,518,210,157,caseChart);
 if(S.room==='porto'){
   var d=S.inquiry;
   h('casePole',caseRoomText.pole,724,522,185,208,casePole);
   n('fionn',1080,795,caseConfide);
   if(d.topics.pending&&d.topics.interrupt===d.site.turn%4)n('sigurd',245,756,'sigurd>'+caseRoomText.ignorant);
 }
 return true;
}
function caseDirections(){
 if(!caseHub()||S.room==='cortile')return;
 if(S.room==='archivio'){
   icon('schizzo',896,518,132);
   oval(917,546,20,13,'#85482f65');
   line([907,542,911,552,918,542,921,554],ink,3);oval(931,549,6,6,null,ink,3);
 }else{
   box(693,428,66,249,12,'#593e2c','#362332',5);
   line([700,487,716,512,726,489,735,515],'#ead59d',5);
   oval(725,548,15,16,null,'#ead59d',5);
 }
}
