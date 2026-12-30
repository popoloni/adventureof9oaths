// Coordinates use a 1500 by 1000 stage. Actor lanes leave space for the
// player. The item bounds and artwork share coordinates at every scale.
function castPoints(n){
 var slots=episodeFloors[S.room].slots;
 return [[],[slots[2]],[slots[0],slots[3]],[slots[0],slots[2],slots[3]]][n];
}
function objectPoint(a){
 var c=episode(),i=a.pos,room=c.room;
 var high=room==='nave'||room==='riva'||room==='isola'||room==='strada'||room==='marea'||room==='porto'||room==='vallo'||room==='bosco'||room==='rovine'||room==='scogli';
 var lineup=high?[[688,715],[1387,602],[94,559],[1081,861],[688,876],[424,351],[1168,335]]:
  [[713,623],[139,376],[1347,363],[688,876],[1123,883],[511,301],[956,317]];
 // Objects that can be picked up need a resting place on the ground.
 if(room==='focolare'&&a.take)return [1138,487];
 if(room==='cattedrale'&&a.take)return [1280,920];
 if(a.take)lineup=[[c.npc.length===2?496:c.npc.length===0?552:668,754],[1385,784],[96,751],[1081,882],[734,905],[417,766],[1245,744]];
 // Different corners come into play on revisiting the same setting.
 var shift=page().ch%3;
 return lineup[i<3?(shift+i)%3:i];
}
function icon(k,x,y,w){
 var a=props[storyIcons[k]||k];if(!a)return;
 var p=w/Math.max(a[3],a[4]);
 draw('img',a[0],x-a[3]*p*.5,y-a[4]*p*.5,a[3]*p,a[4]*p,a[1],a[2],a[3],a[4]);
}
// An episode can change the painting without changing its floor, saved
// room ID or travel links. A slot preview uses the saved chapter, including
// when several chapters share the same room.
function drawRoom(room,chapter,flags){
 var live=chapter===undefined,c=live?S&&page()&&episode():storyData[chapter];
 if(c&&c.room===room&&c.backdrop){
   room=typeof c.backdrop==='function'?c.backdrop(live?S.flags:flags||{}):c.backdrop;
 }
 var src=roomAtlas[room];
 if(src)draw('img',src[0],0,0,1500,1000,src[1],src[2],src[3],src[4]);
 else scenePic(room);
}
function hero(points){
 var id=heroId(),ht=actorHeight(id,S.y),speak=U.talk&&U.talk.lines[U.talk.index][0]===id;
 var bend=activeShot()==='lamp'?cueEase(shotProgress(),0,.22)*.16:0;
 actBody(id,S.x,S.y,ht*(1-bend),sceneCue()==='line'?-1:faceSpeaker(points),U.distance/49,!!U.walk,speak,actorSeed(id),
         sceneCue()==='line'||!!U.reach&&(!activeShot()||activeShot()==='lamp'));
}
function scenery(){
 var c=episode(),p=places(),s=currentStep(),time=U.perform||0;
 drawRoom(c.room);
 atmosphere(false);
 directedBackground();
 p.forEach(function(q){
   var a=q.entry;if(!a||activeShot()==='line'&&a.flag==='c00s4')return;
   if(a.take){oval(q.mx,q.my+24,46,12,'#150c0859');icon(a.take,q.mx,q.my,80);}
   // A glint rather than a permanent label. Long-press reveals all targets.
   if(S.assist!=='classic'&&!U.talk&&!U.choices&&a.kind!=='*'){
    var t=(time+1030*a.pos)%4150;
    if(t<1040)star(q.mx+(a.take?27:0),q.my-(a.take?28:0),Math.sin(t*.003)*12,'#ffe9a7');
   }
 });
 if(U.walk){oval(U.walk.x,U.walk.y,21,10,null,'#ffecbbb3',3);oval(U.walk.x,U.walk.y,4,3,gold);}
 var list=p.filter(function(q){return q.actor;});list.push({foot:S.y});
 orientCast(list);
 maskFurniture(list);
 atmosphere(true);
 directedForeground(list);
}
function cover(){
 scenePic('titolo'+book.volume);
 for(var i=0;i<24;i++)box(0,0,228+i*29,1000,0,'#0619290a');
 var x=360;
 txt('I   N O V E   G I U R A M E N T I',x,70,23,gold,'book','center',559);
 emblem(x,171,126);line([150,171,268,171],gold,1.5);line([452,171,570,171],gold,1.5);
 var title=S.lang==='en'?book.englishCover:book.cover;
 title.forEach(function(s,i){
  var y=304+88*i,size=i?81:87;
  txt(s,x+3,y+4,size,ink,'book','center',634);txt(s,x,y,size,i?gold:cream,'book','center',634);
 });
 txt('Enrico Papalini',x,482,37,cream,'italic');
 txt('B E T A   '+book.revision.split('').join(' '),x,528,21,gold,'bold');
 ribbon('play',S.won?'Rivedi il finale':S.started?'Continua':'Inizia',x,617,402,90,true);
 if(S.started){
  ribbon('chapters','Capitoli',x,724,397,76);ribbon('help','Comandi',x-115,830,214,77);
  ribbon('reset','Ricomincia',x+115,830,211,77);
 }else{
  ribbon('help','Comandi',x,730,331,76);guideSwitch(x,842);
 }
 ribbon('saves','Salvataggi',1276,799,337,78);
 languages(1326,922);
}
function finale(){
 scenePic('titolo'+book.volume);box(0,0,1500,1000,0,'#06162b6d');
 box(163,523,1174,400,17,shade,gold,2);emblem(750,530,133);
 txt('Fine del volume',750,656,56,gold,'book','center',995);
 txt(S.lang==='en'?book.edition:book.name,750,734,42,cream,'italic','center',1030);
 ribbon('chapters','Capitoli',524,838,375,84);ribbon('home','Titolo',975,838,375,84,true);
}
