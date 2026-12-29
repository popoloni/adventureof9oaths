// One record feeds both the evidence columns and the editable source map.
// Text is resolved from the current book, so a save needs only stable IDs,
// witnesses, decisions and the order in which the discoveries were made.
function caseL(it,en){return S.lang==='en'?en:it;}
function caseValue(pair){return caseL(pair[0],pair[1]);}
function caseOwn(obj,key){return Object.prototype.hasOwnProperty.call(obj,key);}
function caseDict(o){return !!o&&typeof o==='object'&&!Array.isArray(o);}
function caseInt(n,lo,hi){return Number.isSafeInteger(n)&&n>=lo&&n<=hi;}
function casePhrase(a,b){translations.en[a]=b;return a;}
var caseWords={
 repeat:casePhrase('Me l’hai già mostrato. Hai trovato una fonte diversa?','You showed me that. Have you found a different source?'),
 shown:casePhrase('Adesso capisco da dove viene. Lo ricorderò.','Now I see where that comes from. I’ll remember it.'),
 shared:casePhrase('Conoscevo il racconto. Non avevo visto come hai ricostruito i passaggi.','I knew the account. I hadn’t seen how you traced its journey.'),
 petition:casePhrase('Questa è la sua richiesta. Con le stesse monete, ora non compra più la farina.','Here is her petition. The same coins no longer buy her flour.'),
 citeEinar:casePhrase('Quindi oggi il prezzo è già troppo alto. Dillo anche a Sigurd.','So the price is already too high today. Tell Sigurd, too.'),
 citeSigurd:casePhrase('Se aspettiamo le navi, lei non mangia. La prima quota deve uscire oggi.','If we wait for the ships she goes hungry. The first share must go out today.'),
 follow:casePhrase('Penso ancora a quella vedova. Aveva ragione a scrivervi.','I’m still thinking about that widow. She was right to write to you.'),
 askEinar:casePhrase('Guarda fra le richieste di ieri. Una vedova ha fatto il conto sul retro.','Look through yesterday’s petitions. A widow did the sums on the back.'),
 advice:casePhrase('Hai trovato la richiesta? Se me la mostri, posso rispondere.','Did you find the petition? Show it to me so I can answer.'),
 pledge:casePhrase('Ho letto la richiesta. Facciamo mandare subito una misura di farina.','I have read the petition. Send a measure of flour at once.'),
 buckle:casePhrase('Allora sulla cassetta scriviamo il nome del donatore, non quello del proprietario.','Then write the donor’s name on the box, not the owner’s.'),
 copies:casePhrase('Una copia con un tramite non vale due testimoni. Lasciamo il nodo visibile.','A copy with a go-between is not two witnesses. Keep the knot visible.'),
 echo:casePhrase('Abbiamo trovato la stessa mano, non una seconda conferma.','We found the same hand, not a second confirmation.'),
 dates:casePhrase('Il porto ha il suo registro. Non dipende dalla data che porta quella lettera.','The harbour keeps its own ledger. It does not depend on the date on that letter.')
};
// Previously read letters remain available after delivery, alongside authored
// analyses. Document labels and evidence come from this book’s bilingual script.
if(typeof storyData!=='undefined'){
 storyData.forEach(function(c){
   c.steps.forEach(function(a){
     if(!a.take||caseOwn(caseFiles,a.flag)||!['lettera','carta','libro','mappa','sigillo'].includes(storyIcons[a.take]))return;
     var ln=a.after.split('|')[0].split('>'),quote=ln[1],who=ln[0];
     var quotePair=[quote,translations.en[quote]||quote].map(function(t){
       return t.length<=110?t:t.slice(0,108).replace(/ [^ ]*$/,'')+'…';
     });
     var objectPair=[a.label,translations.en[a.label]||a.label];
     caseFiles[a.flag]={title:objectPair,source:['Documento · '+(names[who]||names[c.hero]),'Document · '+(names[who]||names[c.hero])],
       columns:[objectPair,quotePair,['Il documento conserva questa versione. Chi può confermarla?','This document preserves one account. Who can confirm it?']]};
   });
 });
}
function caseData(){
 if(!S.inquiry)S.inquiry={records:[],topics:{},boards:{}};
 return S.inquiry;
}
function caseRecords(){return S.inquiry?S.inquiry.records:[];}
function caseEntry(key){return caseRecords().find(function(r){return r.key===key;});}
function caseRecord(k){
 if(book.volume===4&&S.id==='c09'&&(k==='c09s0'||k==='c09s1')){
   if(!f('c09s0')||!f('c09s1'))return;
   k='c09s1';
 }
 if(restoringChoice||!caseOwn(caseFiles,k)||caseEntry(k))return;
 var hero=heroId();
 caseData().records.push({key:k,scene:S.id,room:S.room,author:hero,heard:[hero]});
}
function caseWitness(r,who){
 if(!r.heard.includes(who))r.heard.push(who);
}
function caseLine(step){
 if(book.volume!==5||S.id!=='c08')return step.after;
 var t=caseData().topics,r=caseEntry('c08x1');
 if(step.flag==='c08x0'){
   var asked=t.einar;
   t.einar=true;
   if(r){
     if(r.heard.includes('einar'))return 'einar>'+caseWords.follow;
     if(asked)return 'einar>'+caseWords.advice;
     // Runa chooses to confide in Einar when she already has the paper.
     caseWitness(r,'einar');
     return 'runa>'+caseWords.petition+'|einar>'+caseWords.citeEinar;
   }
   if(asked)return 'einar>'+caseWords.askEinar;
 }
 if(step.flag==='c08s3'&&r&&r.heard.includes('sigurd'))return 'sigurd>'+caseWords.pledge+'|'+step.after;
 return step.after;
}
function caseReview(r){
 var a=S.inquiry.boards[r.key],b=caseFiles[r.key].board;
 return !!(a&&a.checked&&b&&b.solution.every(function(v,i){return a.links[i]===v;}));
}
function caseCite(r,who){
 if(!caseCanTalk()||!caseListeners().includes(who))return;
 var topic='cited.'+r.key+'.'+who;
 var t=caseData().topics,seen=r.heard.includes(who),advanced=caseReview(r);
 var answer=seen?(advanced&&t[topic]!==2?caseWords.shared:caseWords.repeat):caseWords.shown;
 var line='';
 if(!seen&&r.key==='c08x1'&&book.volume===5){
   line='runa>'+caseWords.petition+'|';
   answer=who==='sigurd'?caseWords.citeSigurd:who==='einar'?caseWords.citeEinar:caseWords.shown;
 }
 if(!seen&&r.key==='c07s4'&&book.volume===7)answer=caseWords.dates;
 if(advanced&&t[topic]!==2){
   if(book.volume===3)answer=caseWords.copies;
   if(book.volume===4)answer=caseWords.echo;
   if(book.volume===6)answer=caseWords.buckle;
 }
 t[topic]=advanced?2:1;
 caseWitness(r,who);caseWitness(r,heroId());
 panel('');U.selected='';say(line+who+'>'+answer);
}
function caseCanTalk(){
 return !U.talk&&!U.choices&&!U.walk&&!U.reach&&U.mode==='play'&&(!U.caseParent||U.caseParent==='book'&&!U.caseBack);
}
function caseListeners(){
 return places().filter(function(q){return q.actor;}).map(function(q){return q.actor;});
}
function caseValid(q){
 if(q.inquiry!==undefined&&!caseDict(q.inquiry))return false;
 var site=q.inquiry&&q.inquiry.site;
 if(site)return caseRoomNames.includes(q.room)&&!(q.room==='archivio'&&!site.route);
 return q.room===scenes[q.id].room;
}
function caseStateValid(q){
 var d=q.inquiry;
 if(!caseDict(d)||!Array.isArray(d.records)||!caseDict(d.topics)||!caseDict(d.boards))return false;
 var seen=[];
 if(!d.records.every(function(r){
  if(!r||!caseOwn(caseFiles,r.key)||seen.includes(r.key)||!caseOwn(scenes,r.scene)||
     !caseOwn(names,r.author)||!Array.isArray(r.heard)||!r.heard.includes(r.author)||
     !r.heard.every(function(id,i){return typeof id==='string'&&caseOwn(names,id)&&i===r.heard.indexOf(id);}))return false;
  seen.push(r.key);return true;
 }))return false;
 if(!Object.keys(d.boards).every(function(k){
   var p=d.boards[k],b=seen.includes(k)&&caseFiles[k].board;
   return b&&p&&Array.isArray(p.links)&&p.links.length===b.tokens.length&&
    p.links.every(function(v){return caseInt(v,-1,b.targets.length-1);})&&typeof p.checked==='boolean';
 }))return false;
 if(!Object.keys(d.topics).every(function(k){
   return typeof d.topics[k]==='boolean'||caseInt(d.topics[k],0,4);
 }))return false;
 return !caseOwn(d,'site')||caseSiteValid(q,d.site);
}
// The journal never opens by itself or replaces the player's answer.
function caseNow(){
 var rows=caseRecords();
 for(var i=rows.length-1;i>=0;i--){
   var r=rows[i];
   if(r.scene===S.id&&(caseFiles[r.key].board||book.volume===5&&S.id==='c08'))return r;
 }
 return null;
}
function caseHUD(){
 if(U.walk||U.reach)return;
 if(caseHub()){
   ribbon('case:travel',caseL('Luoghi','Places')+' · '+casePlaceName(S.room),1147,74,360,76,true);
   if(S.room!=='cortile'&&S.assist!=='classic'){
     // In a side room the courtyard task is suspended but remains in the journal.
     var t=S.inquiry.topics;
     var goal=S.room==='porto'?(t.harbour?caseL('Ritorna al cortile','Return to the courtyard'):t.sign?caseL('Rileggi la carta in archivio','Read the chart back in the archive'):caseL('Esamina il palo d’ormeggio','Look at the mooring post')):
       t.harbour?caseL('Ritorna al cortile','Return to the courtyard'):t.chart&&!t.sign?caseL('Cerca il segno al porto','Look for the mark at the harbour'):caseL('Guarda la carta sul tavolo','Look at the chart on the table');
     var tw=targets.find(function(o){return o.id==='book';});
     if(tw){
       box(tw.x+8,78,tw.w-16,46,5,'#081725');
       txt(goal,tw.x+30,100,30,cream,'book','left',tw.w-55);
     }
   }
   return;
 }
 var r=caseNow();
 if(!r)return;
 var board=caseFiles[r.key].board;
 ribbon('case:latest',board?(caseReview(r)?caseL('Rivedi i fili','Review threads'):caseL('Lega le fonti','Link sources')):caseL('Cita una prova','Cite evidence'),1150,73,314,74,!caseReview(r));
}
function caseControls(){
 if(U.page===0)ribbon('case:index',caseL('Prove','Evidence')+' · '+caseRecords().length,750,825,340,76,!!caseRecords().length);
}
function caseLines(pair,x,y,n,size,width,color){
 var lines=wrap(caseValue(pair),n);
 lines.forEach(function(lineText,i){txt(lineText,x,y+(i-(lines.length-1)/2)*(size+4),size,color||ink,'normal','center',width);});
}
function casePanel(){
 var rows=caseRecords();
 paper();
 if(U.caseView==='rooms'&&caseHub()){caseMap();return;}
 if(!rows.length){
   txt(caseL('Le fonti','Sources'),750,199,50,ink,'book');
   caseLines(['Il taccuino conserva le prove anche dopo una consegna. Collega le fonti e chiedi a chi è presente di commentarle.','The journal keeps evidence even after you hand it over. Connect sources and ask those present to comment.'],750,465,52,36,1030);
   ribbon('back',caseL('Torna','Return'),750,811,310,78,true);
   return;
 }
 var r=rows[U.caseIndex],file=caseFiles[r.key],b=file.board;
 txt(caseValue(file.title),750,166,45,'#692d23','book','center',956);
 if(U.caseView==='threads'&&b){
   caseThreads(r,b);return;
 }
 var moment=tr(titles[scenes[r.scene].ch][0])+'   ·   '+names[r.author]+'   ·   '+caseValue(file.source);
 txt(moment,750,229,29,'#673b22','italic','center',1100);
 if(U.caseIndex>0)ribbon('case:older','‹',237,161,100,72);
 if(U.caseIndex<rows.length-1)ribbon('case:newer','›',1126,161,104,72);
 var headings=[caseL('Osservato','Observed'),caseL('Riferito','Reported'),caseL('Dedotto o incerto','Inferred or uncertain')];
 var colors=['#1b6359','#793621','#2c4962'];
 headings.forEach(function(label,i){
    var x=390+i*360;
    box(x-169,285,338,309,15,'#fff5dba5',colors[i],2);
    box(x-169,285,338,68,15,colors[i]);
    txt(label,x,320,29,cream,'book','center',310);
    var phrase=i===2&&caseReview(r)?b.conclusion:file.columns[i];
    var narrow=caseValue(phrase).length>101;
    caseLines(phrase,x,470,narrow?24:21,narrow?24:27,308);
 });
 var people=r.heard.map(function(id){return names[id];}).join(' · ');
 txt(caseL('Al corrente','Informed')+'   ·   '+people,750,634,27,ink,'italic','center',1048);
 var listeners=caseCanTalk()?caseListeners():[];
 if(listeners.length){
   txt(caseL('Cita a','Cite to'),235,711,27,'#633125','book','left',152);
   listeners.forEach(function(id,i){
     var x=388+(i+.5)*(896/listeners.length);
     ribbon('case:tell:'+id,names[id],x,711,Math.min(354,880/listeners.length-12),73,!r.heard.includes(id));
   });
 }
 txt((U.caseIndex+1)+'   /   '+rows.length,335,817,31,'#633125','book');
 if(b)ribbon('case:threads',caseL('I fili di Aila','Aila’s threads'),750,815,360,78,true);
 else if(caseCanTalk()&&caseHub())ribbon('case:travel',caseL('Luoghi','Places'),750,815,345,78);
 ribbon('back',caseL('Torna','Return'),1130,815,268,78);
}
function caseMap(){
 var m=caseSite(),phase=m.turn%4,away=phase===2;
 txt(caseL('La Casa delle Maree','The House of Tides')+' · '+casePlaceName(S.room),750,172,43,'#692d23','book','center',1000);
 var subtitle=caseL('Indagine facoltativa · Ogni spostamento costa un turno','Optional inquiry · Each journey takes one turn');
 txt(subtitle,750,232,28,ink,'italic','center',1086);
 var available=m.route||0;
 caseRoomNames.forEach(function(room,i){
  var x=385+i*365;
  ribbon('case:go:'+room,casePlaceName(room),x,321,320,82,S.room===room);
  var loose=S.room===room?(S.loose||[]):m.rooms[room]?m.rooms[room].loose:[];
  var info=loose.map(function(p){return tr(labels[p.key]);}).join(' · ');
  if(!info&&room==='archivio'&&!available)info=caseL('Scegli un accesso','Choose a way in');
  if(!info&&S.room===room)info=caseL('Sei qui','You are here');
  if(info)txt(info,x,392,25,'#693720','normal','center',339);
 });
 line([219,426,1281,426],'#8a492766',2);
 var namesOfRoutes=[caseL('Chiedi la chiave','Request key'),caseL('Prometti un favore','Promise a favour'),caseL('Ingresso sul retro','Back entrance'),caseL('Entra al cambio','Enter on shift change')];
 if(!available){
  txt(caseL('Entrare in archivio','Enter the archive'),750,467,32,'#692d23','book');
  namesOfRoutes.forEach(function(title,i){
    var x=356+i*265;
    if(i===3&&!away){
      box(x-125,504,250,77,13,'#6d574a25','#824a3066',2);
      txt(title,x,543,27,'#614a36','italic','center',227);
    }else ribbon('case:door:'+(i+1),title,x,543,255,76,i===3);
    txt([caseL('Nome scritto','Name recorded'),caseL('Un debito','Owe a debt'),caseL('Impronte','Tracks'),caseL('Perdi un incontro','Miss an encounter')][i],x,616,24,'#633125','normal','center',248);
  });
 }else{
   txt(caseL('Accesso','Entry')+' · '+namesOfRoutes[available-1],750,484,31,'#692d23','book');
   var t=S.inquiry.topics;
   var msg=t.pending?['Torna da Fionn quando Sigurd si sarà allontanato.','Go back to Fionn when Sigurd has left.']:
     t.harbour?['Hai riconosciuto l’approdo. Rientra al porto o continua dal cortile.','You identified the landing. Return to the harbour or continue from the courtyard.']:
     t.chart&&!t.sign?['Qualcuno al porto deve conoscere quel segno.','Someone at the harbour must know that mark.']:
     ['Leggi la carta in archivio. Per tornare al muro scegli il cortile.','Read the chart in the archive. Return to the courtyard to measure the wall.'];
   caseLines(msg,750,577,60,30,1090);
 }
 line([219,662,1281,662],'#8a492766',2);
 txt(caseL('Ronda','Patrol')+' · '+m.turn,231,724,29,ink,'book','left',181);
 for(var i=0;i<4;i++){
   var xx=465+86*i;
   if(i<3)line([xx,724,xx+86,724],'#87613e',3);
   oval(xx,724,20,20,i===phase?'#962d26':'#e6d1a7',ink,2);
   if(i===2)star(xx,724,13,phase===2?cream:ink);
 }
 txt(away?caseL('Guardia assente','Guard away'):caseL('Cambio tra','Shift change in')+' '+((2-phase+4)%4),504,805,30,'#693720','book','center',526);
 ribbon('case:wait',caseL('Aspetta','Wait')+'  +'+(phase===0?2:1),1088,729,337,76,true);
 txt(caseL('Fino al prossimo cambio','Until the next change'),1088,808,25,'#693720','italic','center',414);
}
var caseColors=['#9d362c','#236051','#70466f','#334873','#955017'];
function caseThreads(r,b){
 var p=S.inquiry.boards[r.key];
 caseLines(b.prompt,750,255,77,27,1054);
 var count=Math.max(b.tokens.length,b.targets.length);
 function cy(i,n){return 503+(i-(n-1)/2)*Math.min(104,405/count);}
 var left=661,right=834;
 p.links.forEach(function(index,i){
   if(index===-1)return;
   var y=cy(i,b.tokens.length),y2=cy(index,b.targets.length),middle=(y+y2)/2,color=caseColors[i];
   var shape=b.styles?b.styles[index]:'line';
   if(shape==='gap'){
     line([left,y,left+50,y+(y2-y)*.29],color,6);line([right-50,y2-(y2-y)*.29,right,y2],color,6);
   }else{
     line([left,y,right,y2],color,6);
     if(shape==='knot'){oval(748,middle,16,16,'#ebdfbf',color,5);oval(748,middle,7,7,color);}
   }
   zone('case:wire:'+i,left+6,y-36,71,72);
 });
 var held=hand&&!hand.multi&&hand.moved&&hand.start.indexOf('case:from:')===0;
 if(held){
   var source=Number(hand.start.split(':')[2]);
   line([left,cy(source,b.tokens.length),hand.x,hand.y],caseColors[source],5);
 }
 b.tokens.forEach(function(pair,i){
   var y=cy(i,b.tokens.length),active=U.casePick===i;
   box(206,y-35,455,70,12,active?'#facf83':'#fff4d8',caseColors[i],active?5:2);
   oval(245,y,20,20,caseColors[i]);txt(String(i+1),245,y,24,cream,'book');
   txt(caseValue(pair),459,y,27,ink,'book','center',371);zone('case:from:'+i,202,y-37,466,74);
 });
 b.targets.forEach(function(pair,i){
   var y=cy(i,b.targets.length);
   box(right,y-35,455,70,12,'#103548','#a57645',2);
   txt(caseValue(pair),1060,y,28,cream,'book','center',412);
   zone('case:to:'+i,right-5,y-37,466,74);
 });
 var msg=caseReview(r)?b.conclusion:p.checked?b.hint:U.casePick===undefined?
   ['Tocca due schede o trascina un filo. Tocca una scheda per correggerla.','Tap two cards or drag a thread. Tap a card to revise the link.']:
   ['Ora scegli una scheda a destra.','Now choose a card on the right.'];
 caseLines(msg,750,749,77,25,1098,caseReview(r)?'#19594b':'#693720');
 ribbon('case:read',caseL('Fonti','Sources'),381,831,314,71);
 ribbon('case:clear',caseL('Sciogli','Untie'),750,831,314,71);
 ribbon('case:verify',caseL('Verifica','Check'),1118,831,314,71,true);
}
function caseOpen(key,view){
 if(U.panel!=='inquiry'){
   U.caseParent=U.panel||'';U.caseBack=U.back||'';U.casePage=U.page;
   panel('inquiry',U.caseParent);
 }
 if(view==='rooms'){caseSite();U.caseView='rooms';save();return;}
 var idx=caseRecords().findIndex(function(r){return r.key===key;});
 U.caseIndex=idx<0?caseRecords().length-1:idx;
 U.caseView='read';U.casePick=undefined;
 if(view==='threads'&&idx>=0&&caseFiles[key].board){
   var a=S.inquiry.boards;
   if(!a[key])a[key]={links:caseFiles[key].board.tokens.map(function(){return -1;}),checked:false};
   U.caseView='threads';save();
 }
}
function caseLink(i,j){
 var r=caseRecords()[U.caseIndex],p=S.inquiry.boards[r.key],b=caseFiles[r.key].board;
 if(!caseInt(i,0,b.tokens.length-1)||!caseInt(j,0,b.targets.length-1))return;
 p.links[i]=j;p.checked=false;U.casePick=undefined;save();
}
function caseDrag(h,x,y){
 if(U.caseView!=='threads')return;
 var id=at(x,y);
 if(h.start.indexOf('case:from:')===0&&id.indexOf('case:to:')===0)
    caseLink(Number(h.start.slice(10)),Number(id.slice(8)));
}
function caseClick(id){
 if(U.panel==='inquiry'&&id==='back'){
   panel(U.caseParent||'',U.caseBack||'');U.page=U.casePage||0;return true;
 }
 if(!id||id.indexOf('case:')!==0)return false;
 var bits=id.split(':'),k=bits[1],v=bits[2],r=caseRecords()[U.caseIndex];
 if(k==='index')caseOpen();
 else if(k==='latest'){
   var current=caseNow();if(current)caseOpen(current.key,'threads');
 }else if(k==='travel'&&caseHub())caseOpen(null,'rooms');
 else if(U.panel!=='inquiry')return true;
 else if(U.caseView==='rooms'&&caseHub()){
   if(k==='wait')caseWait();
   if(k==='door')caseTransit('archivio',Number(v));
   if(k==='go'){
     if(v===S.room)caseClick('back');
     else caseTransit(v);
   }
 }else if(r){
   var p=S.inquiry.boards[r.key];
   if(k==='tell')caseCite(r,v);
   if(k==='newer'||k==='older')caseOpen(caseRecords()[clamp(U.caseIndex+(k==='newer'?1:-1),0,caseRecords().length-1)].key);
   if(k==='threads'||k==='read')caseOpen(r.key,k);
   if(U.caseView==='threads'&&p){
     if(k==='from'||k==='wire')U.casePick=Number(v);
     if(k==='to')caseLink(U.casePick,Number(v));
     if(k==='verify'){p.checked=true;U.casePick=undefined;save();}
     if(k==='clear'){p.checked=false;p.links.fill(-1);U.casePick=undefined;save();}
   }
 }
 return true;
}
