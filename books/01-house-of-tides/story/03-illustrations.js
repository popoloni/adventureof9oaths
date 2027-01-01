function portraitSheet(id){return id==='einar'?'einar':cast[id][0];}
function icon(k,x,y,w){
 if(k==='cassa6'){var h=w*371/550;return draw('img','cassa6',x-w/2,y-h/2,w,h);}
 if(k==='lume'&&(S.id==='sveglia'||S.id==='salita'))return unlitLamp(x,y,w);
 var aliases={zavorra:'sasso',fardello:'lana',esca:'lana',pezza:'lana',pietra:'sasso',calco:'cera',misura:'corda',straccio:'lana',schizzo:'cera',foglio:'lettera'};
 var q=props[aliases[k]||k],p=w/Math.max(q[3],q[4]);
 draw('img',q[0],x-q[3]*p/2,y-q[4]*p/2,q[3]*p,q[4]*p,q[1],q[2],q[3],q[4]);
 if(k==='fardello'||k==='esca')icon(k==='esca'?'sasso':'disco',x+w*.15,y+w*.13,w*.53);
 if(k==='schizzo'||k==='calco')icon('disco',x,y,w*.55);
 if(k==='misura')line([x-w*.25,y-w*.28,x-w*.06,y+w*.32],red,6);
}
var faces={cicatrice:[112,10,218],halli:[665,44,194],sigurdfermo:[98,755,208],pane:[620,740,200],einar:[201,0,151],astrid:[198,0,145],sigurd:[682,0,141],yrsa:[1178,0,160],aila:[194,512,142],fionn:[678,512,142],runa:[1179,512,138],leif:[211,0,158],haldor:[685,0,159],svan:[1165,0,155],lifolf:[216,512,153],otryg:[677,519,152],torsten:[1171,512,153]};
function sprite(id){
 if(id==='sigurd'&&(S.id==='lutto'||S.id==='pace'||(S.id==='tempesta'&&f('i_lancio'))))return 'sigurdfermo';
 if(id==='lifolf'&&S.id==='pace')return 'pane';

 return id;
}
function cover(){
 scenePic('titolo');rain(45,.44);
 for(var i=0;i<16;i++)box(0,0,333+i*33,1000,0,'#02122509');
 var x=326;
 txt('I   N O V E   G I U R A M E N T I',x,76,24,gold,'book','center',496);
 line([112,168,250,168],'#dab572',2);line([402,168,540,168],'#dab572',2);emblem(x,168,112);
 var title=['LA CASA','DELLE MAREE'];
 title.forEach(function(a,j){var size=j?82:104,yy=279+95*j;txt(a,x+3,yy+4,size,'#0a1c30','book','center',565);txt(a,x,yy,size,j?gold:cream,'book','center',565);});
 txt('Enrico Papalini',x,464,38,cream,'italic');
 txt('V O L .   I     /     B E T A   '+book.revision.split('').join(' '),x,525,21,gold,'bold');
 ribbon('play',S.won?tr('Rivedi il finale'):S.started?tr('Continua'):tr('Inizia'),x,616,402,90,true);
 if(S.started){ribbon('chapters',tr('Capitoli'),x,723,397,76);ribbon('help',tr('Comandi'),x-103,825,195,72);ribbon('reset',tr('Ricomincia'),x+103,825,195,72);}
 else ribbon('help',tr('Comandi'),x,730,331,76);
 if(!S.started)guideSwitch(326,842);
 ribbon('saves','Salvataggi',1276,799,337,78);
 languages(1326,922);
}
function hero(points){
 var id=heroId(),f=U.reach?5:U.walk?1+(Math.floor(U.distance/76)%4):0;
 var height=actorHeight(id,S.y),dir=faceSpeaker(points);
 if(!f&&(U.talk||U.choices||emotion(id)==='dread'||emotion(id)==='grief')&&players[id]&&players[id].still&&poseFor(id,false,voice()===id,false)!=='relax'){
   actBody(id,S.x,S.y,height,dir,0,false,voice()===id,actorSeed(id),false);
   return;
 }
 var p=id==='einar'?[[276,479],[257,475],[239,476],[271,490],[240,490],[242,493]][f]:[[275,491],[256,487],[239,489],[265,491],[240,493],[241,496]][f];
 var k=height/(id==='einar'?479:491);
 footShade72(S.x,S.y,207*k,height,true);
 draw('save');draw('move',S.x,S.y);draw('scale',dir*k,k);
 draw('img',id==='einar'?'einar':'cammino',-p[0],-p[1],512,512,(f%3)*512,Math.floor(f/3)*512,512,512);
 if(S.id==='cortile2'&&f)walkingSword74(f,p);
 draw('restore');
}
function facesRight(id){
 return {sigurd:-1,astrid:-1,aila:-1,fionn:-1,runa:-1,yrsa:-1,halli:-1,leif:-1,haldor:-1,svan:-1,otryg:-1,lifolf:-1,torsten:-1}[id]||-1;
}
function npc(q){performNPC(q);}
function inscription(){
 var all=f('latino')||S.id==='nome';
 for(var j=0;j<3;j++){
   var lit=all||((U.light>>j)&1);
   draw('save');draw('clip',369+j*291,210,292,358,0);
   draw('alpha',lit?1:.28);
   ['ROMA NON REDIBIT.','NOS MANEBIMUS.'].forEach(function(phrase,i){
    var y=301+95*i;txt(phrase,809,y+3,73,'#ffd598c5','book','center',819);
    txt(phrase,808,y,73,'#281908','book','center',819);
   });
   for(var k=0;k<9;k++){var x=550+65*k,y=497+k%3*3;
    line([x+3,y,x-5,y+47],'#d2af79',6);line([x,y,x-8,y+46],'#211514',6-k%3);if(k%2===0)line([x-9,y+8,x+4,y+19],'#442612',4);}
   draw('restore');
 }
 if(hand&&U.selected==='lume'&&!U.panel&&!all)oval(hand.x,hand.y,111,127,'#ffc07533');
}
function scenery(){
 if(!S.walk6&&page().ch>=14&&tableau74())return;
 scenePic(casaBackdrop74(S.room));
 if(S.walk6){
   if(S.id==='sbarco')sceneItems();
   casaPaint6();
   var guests=places().filter(function(q){return q.actor;});
   guests.push({foot:S.y});orientCast(guests);maskFurniture(guests);
   houseSigns6();return;
 }
 if(typeof islandBefore6==='function')islandBefore6();
 if(typeof seaBefore6==='function')seaBefore6();
 atmosphere(false);
 sceneItems();
 caseDirections();
 if(S.room==='camera')inscription();
 if(S.id==='riparazione'&&f('p8asse'))line([1157,555,1160,533,1170,524,1187,519],'#d2af77',4);
 // The tutorial pulse in 19-guida.js is the only marker for the loose stone.
 if(S.id==='domanda'||S.id==='confronto5')table74();
 if(S.id==='assenza')box(0,0,1500,1000,0,'#0e273960');
 if(typeof pact6Paint==='function')pact6Paint();
 if(typeof casaPaint6==='function')casaPaint6();
 if(S.id==='reperti5'||book.closeups.indexOf(S.room)>=0){finishView6();return;}
 if(U.walk){var a=U.walk;oval(a.x,a.y,22,10,null,'#ffecbbb3',3);oval(a.x,a.y,4,3,gold);}
 var list=places().filter(function(q){return q.actor;});list.push({foot:S.y});
 if(page().ch>=14)list=stagePact74(list);
 orientCast(list);
 maskFurniture(list);
 atmosphere(true);
 finishView6();
 if(U.talk&&U.talk.lines[U.talk.index][0]==='eco')box(0,0,1500,1000,0,'#62232755');
}
function finale(){
 scenePic('sailed74');box(0,0,1500,1000,0,'#06162b66');
 box(198,575,1104,371,15,shade,gold,2);
 txt(tr('Fine del primo volume'),750,653,59,gold,'book');
 txt(tr('Una cosa vera non diventa innocua perché è vera.'),750,745,37,cream,'italic','center',1021);
 ribbon('chapters',tr('Capitoli'),518,857,382,84);ribbon('home',tr('Titolo'),971,857,382,84,true);
}


function finishView6(){
 if(typeof seaAfter6==='function')seaAfter6();
 if(typeof islandAfter6==='function')islandAfter6();
 if(typeof houseSigns6==='function')houseSigns6();
}
