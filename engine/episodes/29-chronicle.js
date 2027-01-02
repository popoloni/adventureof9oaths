// The cutaways ride the original speech cursor. A loaded game therefore opens
// on the same line, even in the middle of a sequence or after a language change.
function storyboard6(talk,flag){
 // The next objective can already be visible when the previous line plays.
 // Keep the source step independently of the album and the display language.
 if(flag)talk.step74=flag;
 if(typeof plates6==='undefined')return;
 var k=flag||S.id;
 if(!flag&&episode().intro!==talk.lines.map(function(l){return l.join('>');}).join('|'))return;
 if(plates6.some(function(p){return p.at.indexOf(k)>=0;})){
   talk.storyKey6=k;
   rememberPlate6(talk);
 }
}
function currentPlate6(talk){
 if(!talk||!talk.storyKey6||typeof plates6==='undefined')return -1;
 return plates6.findIndex(function(p){
   return p.at.includes(talk.storyKey6)&&talk.index>=(p.from||0)&&talk.index<=(p.to===undefined?999:p.to);
 });
}
function rememberPlate6(talk){
 var j=currentPlate6(talk);if(j<0)return;
 var album=S.album6||(S.album6=[]);if(!album.includes(j))album.push(j);
}
function showPlate6(index){
 var p=plates6[index];
 box(0,0,1500,1000,0,'#071926');
 draw('img','scena6_'+index,0,0,1500,750);
 box(0,750,1500,3,0,gold);
}
function storyDraw6(){
 var i=currentPlate6(U.talk);
 if(i<0)return false;
 showPlate6(i);
 return true;
}
// A plate can also be chosen dynamically by a book, outside plates6.
// Identify this paint pass without adding anything to a save.
var captionFrame6=null;
function storySpeech6(){
 captionFrame6=commands;
 var d=U.talk,ln=d.lines[d.index],id=ln[0];
 var body=wrap(tr(ln[1]),71),label=id==='n'?tr(titles[page().ch][1]):names[id];
 txt(label,68,797,29,gold,'book','left',1195);
 var step=Math.min(41,143/body.length);
 body.forEach(function(a,i){txt(a,68,831+step*(.5+i),Math.min(35,step*.92),cream,id==='n'?'italic':'normal','left',1296);});
 poly([1400,907,1427,932,1400,957],gold);
 zone('next',0,0,1500,1000);
}
function intention6(){
 return typeof wishes6==='undefined'?'':caseValue(wishes6[page().ch]);
}
function fieldButton6(){
 // Keep the existing objective action, help button and list of witnesses.
 if(!U.hintLevel)txt(intention6(),750,491,26,'#713726','italic','center',1032);
 ribbon('field6',caseL('Piste e ricordi','Trails & memories'),1083,698,246,79);
}
function fieldNotes6(){
 var notes=typeof exploreNotes6==='function'?exploreNotes6().slice().reverse():[];
 var lead=typeof exploreAdvantage6==='function'?exploreAdvantage6():'';
 if(lead)notes.unshift({title:caseL('La pista del luogo','Local lead'),body:lead});
 return notes;
}
function fieldDraw6(){
 if(U.fieldSlide6>=0){
  var j=U.fieldSlide6,p=plates6[j];
  showPlate6(j);
  txt(caseValue(p.title),60,806,39,gold,'book','left',1020);
  wrap(caseValue(p.note),63).forEach(function(s,k){txt(s,60,875+40*k,32,cream,'normal','left',1045);});
  ribbon('return6',caseL('Taccuino','Journal'),1290,880,301,88);return;
 }
 box(0,0,1500,1000,0,'#091d2b');
 var notes=fieldNotes6(),pos=U.fieldIndex6||0,album=S.album6||[];
 txt(caseL('Piste e ricordi','Trails & memories'),70,78,52,gold,'book','left',1050);
 ribbon('back',caseL('Indietro','Back'),1300,81,270,82);
 cameo(heroId(),133,220,130);
 txt(names[heroId()],235,180,31,gold,'book','left');
 wrap(intention6(),66).forEach(function(l,j){txt(l,235,227+j*39,34,cream,'italic','left',1170);});
 line([70,312,1430,312],'#ac8954',2);
 var placesGoal=typeof exploreGoal6==='function'?exploreGoal6():'';
 if(!notes.length)notes=[{title:caseL('Primi passi','First steps'),body:placesGoal||caseL('Qui ritroverò gli indizi raccolti sul posto. Le scene illustrate si aggiungono quando le vivo.','Here I will find clues from the places I visit. Illustrated memories appear as I live through them.')}];
 notes.slice(pos,pos+2).forEach(function(q,i){
   var y=373+151*i;
   txt(q.title,80,y,30,gold,'book','left',1050);
   wrap(q.body,72).slice(0,3).forEach(function(l,k){txt(l,80,y+39+k*32,29,cream,'normal','left',1090);});
 });
 if(pos>0)ribbon('earlier6',caseL('Precedenti','Previous'),1305,412,252,81);
 if(pos+2<notes.length)ribbon('later6',caseL('Altre piste','More leads'),1305,556,252,81);
 line([70,671,1430,671],'#ac8954',2);
 txt(caseL('Immagini di viaggio','Scenes from the journey'),70,724,31,gold,'book','left');
 if(!album.length)txt(caseL('Nessuna scena ancora.','No scenes yet.'),70,822,31,cream,'italic','left');
 album.slice(-5).forEach(function(j,i){
  var x=70+i*276;
  box(x-2,775,260,132,2,gold);
  draw('img','scena6_'+j,x,777,256,128);txt(caseValue(plates6[j].title),x+128,941,24,cream,'book','center',254);
  zone('view6:'+j,x-2,775,260,191);
 });
}
function fieldTap6(id){
 if(id==='back'){panel('book',U.fieldBack6);return;}
 if(id==='return6')U.fieldSlide6=-1;
 if(id==='earlier6')U.fieldIndex6=Math.max(0,U.fieldIndex6-2);
 if(id==='later6')U.fieldIndex6+=2;
 if(id.startsWith('view6:')&&(S.album6||[]).includes(Number(id.slice(6))))U.fieldSlide6=Number(id.slice(6));
}
