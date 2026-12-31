// The Wall in 410. The prologue keeps its original six actions, save IDs,
// inventory and optional family coin. Later visits to the Wall use other art.
;(function(){
 var steps=storyData[0].steps,rope=steps[4].take,lamp=steps[1].take;
 var spots={
   c00s0:[213,593,369,189,731,921],c00s1:[1386,432,185,158,1252,814],
   c00s2:[218,605,286,136,445,827],c00s4:[270,801,168,139,467,902],
   c00s5:[804,600,738,122,387,912],c00x0:[489,650,112,111,809,915]
 };
 // The coin was a gift from Lucius's father. It lies by the scrolls, outside the chest.
 var originalPoint=objectPoint,originalPlace=placeObject;
 objectPoint=function(a){return spots[a.flag]?spots[a.flag].slice(0,2):originalPoint(a);};
 placeObject=function(a,live){
   var p=spots[a.flag];
   if(!p)return originalPlace(a,live);
   var office=!f('c00s0'),repairs=f('c00s3');
   if(a===steps[0]||a.kind==='*'){if(!office)return;}
   else if(a===steps[1]||a===steps[2]){if(office||repairs)return;}
   else if(!repairs)return;
   h(a.id,a.label,p[0],p[1],p[2],p[3],interactable(a.label,a,live||a.kind==='*'),live?a.need:'');
   var q=building[building.length-1];q.entry=a;q.stance72=p.slice(4);
 };
 // The commander's table and door are painted much closer than the
 // storehouse. Apply this perspective to both sprites and touch bounds.
 var originalFloor=episodeFloor,height=actorHeight,settle=settleFeet;
 actorHeight=function(id,y,room){
   var ht=height(id,y,room);
   return S&&S.id==='c00'&&(room||S.room)==='vallo'&&!f('c00s0')?ht*1.235:ht;
 };
 settleFeet=function(spawn){
   // Migrate only the old opening mark. Keep free walks and reaches intact.
   var entry=S.id==='c00'&&!f('c00s0')&&(spawn||(!S.resume&&S.x===651&&S.y===862));
   var oldBeam=S.id==='c00'&&f('c00s3')&&!S.resume&&S.x===879&&S.y===784;
   settle(spawn);
   if(entry){S.x=890;S.y=919;S.facing=-1;}
   if(oldBeam)atBeam();
 };
 function atBeam(){S.x=575;S.y=897;S.facing=1;}
 episodeFloor=function(id){
   if(id!=='vallo'||!S||S.id!=='c00')return originalFloor(id);
   // Keep boots clear of the bench and near table leg, then in front of both trestles.
   var cells=!f('c00s0')?[[730,841,1401,940],[1014,792,1401,940]]:
     f('c00s3')?[[108,897,1401,940]]:
     [[108,781,1401,940],[521,742,1084,940]];
   return {slots:episodeFloors.vallo.slots,areas:cells.map(function(r){return navRect.apply(null,r);})};
 };
 // A room change can put a trestle on the old standing spot. Project
 // before the dialogue is saved so a reload can never move the player.
 var record=mark;
 mark=function(flag,memo){
   record(flag,memo);
   if(S.id!=='c00')return;
   if(flag==='c00s0'){
     // Keep the established blocking in the storehouse after the cutaway.
     S.x=511;S.y=862;S.facing=-1;
   }else if(flag==='c00s3')atBeam();
   else return;
   settleFeet(false);
 };
 // Only actually owning the measuring line prepares the reach. If it has
 // been put down the engine's normal recovery and inventory rules still apply.
 sceneShots['2/c00s5']=sceneShots['2/c00s4'];
 delete sceneShots['2/c00s4'];
 var reach=beginReach;
 beginReach=function(q,item,remaining){
   if(q.entry===steps[5]&&q.need===rope&&!item&&has(rope))item=rope;
   return reach(q,item,remaining);
 };
 var early=earlyResponse;
 earlyResponse=function(a,label){
   if(a===steps[5]&&!f('c00s4'))return caseL('Prima prendo la corda arrotolata a sinistra.','First I need the coil of rope on the left.');
   if(a===steps[2]&&!f('c00s1'))return caseL('È troppo buio. Prendo la lampada sulla mensola.','It’s too dark. I’ll get the lamp from the shelf.');
   return early(a,label);
 };
 var recover=recoverGuide;
 recoverGuide=function(pulse,tip){
   if(recover(pulse,tip))return true;
   if(S.id!=='c00'||U.panel)return false;
   // Leave the enlarged figures' feet clear of the two introductory hints.
   if(!f('c00s0')){
     if(U.talk&&!U.talk.step74&&!(S.gesti&&S.gesti.dialogo)){
       tip('Tocca lo schermo per leggere la battuta successiva.',254);
       return true;
     }
     if(!U.talk&&!U.choices&&!hand&&!(U.until>T&&U.notice)){
       pulse(spots.c00s0[0],spots.c00s0[1],55);
       tip('Tocca il punto nel cerchio. Per vedere gli altri, tieni premuto.',194);
       return true;
     }
   }
   if(U.talk||U.choices||currentStep()!==steps[5]||!has(rope))return false;
   if(!hand){pulse(spots.c00s5[0],spots.c00s5[1],57);tip(steps[5].goal,192);}
   return true;
 };
 // Resume a pre-7.4.1 line without replaying pickup, revisiting decisions
 // or replacing a pending question. The old pickup used to carry the tug.
 var restore=restoreSession;
 restoreSession=function(){
   restore();
   var d=U.talk;
   if(S.id!=='c00'||!d)return;
   if(d.step74==='c00s4'&&d.cue&&d.cue.id==='line')delete d.cue;
   var s=steps.find(function(a){return a.flag===d.step74;});
   if(s&&d.lines[0].join('>')!==s.after.split('|')[0]){
     var updated=lines(s.after);
     if(d.index<updated.length)d.lines=updated;
   }
 };
 var direct=directPlaces;
 directPlaces=function(group){
   if(S.id!=='c00')return direct(group);
   var dec=group.find(function(p){return p.actor==='decimus';});
   if(!dec)return;
   var k=shotProgress(),a=f('c00s2')?1:activeShot()==='lamp'?cueEase(k,.19,.77):0,
       b=f('c00s5')?1:activeShot()==='line'?cueEase(k,.05,.79):0;
   // The support nearest Decimus ends at y=814. Work on the audience
   // side throughout this shot, also on entry, pickup and a restored save.
   var beam=f('c00s3');
   dec.mx=beam?1134+150*b:f('c00s0')?826+214*a:1260;
   dec.foot=beam?897+15*b:f('c00s0')?787-39*a:905;
   dec.px=dec.mx-189;dec.py=dec.foot+36;
   blockActor(dec);
   dec.walking=dec.routine=(a>0&&a<1)||(b>0&&b<1);
   dec.gait=(beam?150*b:214*a)/49;
   if(dec.walking)dec.direction=1;
   else if(b===1)dec.gesture='reach';
   else if(sceneCue()==='lamp'&&a===1)dec.gesture='ponder';
 };
 // Nine incisions, including the reversed pair and the unusual eighth
 // mark seen again in VII. Use the same edges at all three distances.
 // The third groove runs through a chip, the last ends under lime mortar.
 function cuts(x,y,size,tilt,detail){
   draw('save');draw('move',x,y);draw('turn',tilt);draw('scale',size,size);
   for(var i=0;i<9;i++){
     var j=i===2||i===6?-1:1,dy=i===2?-103:i===8?-38:(i*17)%29-12;
     draw('save');draw('move',i*135+(i===8?15:0),dy);draw('scale',j,i===2?1.57:1);draw('turn',.035*(i%4-2));
     var p=i===7?[[-34,-31,17,46,26,-54],[-28,29,30,-21]]:
       [[-30,51,-13,-52,26,12,-11,27]];
     p.forEach(function(a){
       draw('save');draw('move',-3*j,3);line(a,'#ffdea47f',detail?11:13);draw('restore');
       line(a,'#462d1f99',detail?12:15);line(a,'#24190fba',detail?6:9);
       if(detail){draw('save');draw('move',2*j,-1);line(a,'#130d07ad',2.7);draw('restore');}
     });
     draw('restore');
   }
   draw('restore');
 }
 var backdrop=drawRoom,drawIcon=icon;
 function art(key){draw('img','vallo741'+key,0,0,1500,1000);}
 drawRoom=function(room,ch,flags){
   if(room!=='vallo'||(ch===undefined?S.id!=='c00':ch!==0))return backdrop(room,ch,flags);
   var o=ch===undefined?S.flags:(flags||{});
   if(!o.c00s0){art('a');icon('moneta',489,650,46);}
   else if(!o.c00s3){
     art(o.c00s1?'b':'i');
     cuts(123,621,.193,-.065,false);
   }else art('c');
 };
 // Sample the illuminated clay lamp from the shelf for the inventory too.
 icon=function(id,x,y,w){
   if(id!==lamp)return drawIcon(id,x,y,w);
   var h=w*53/71;
   draw('save');draw('move',x-w/2,y-h/2);draw('scale',w/71,w/71);
   // Trace the clay lip and the flame so the shelf never follows the hand.
   draw('cut',[5,34,10,34,10,25,14,9,16,27,15,34,25,33,45,29,60,30,67,35,
               66,42,59,48,53,51,28,51,20,45,10,43,6,40]);
   draw('img','vallo741i',0,0,71,53,668,189,71,53);draw('restore');
 };
 // Outside the office door or beneath the missing tiles. Rain stays off
 // the desk and the covered parts of the storehouse.
 function rain(front){
   draw('save');
   if(!f('c00s0'))draw('clip',920,111,477,611,0);
   else draw('clip',f('c00s3')?403:423,113,283,551,0);
   atmosphere(front);draw('restore');
 }
 var originalScene=scenery,originalHero=hero;
 hero=function(points){
   if(S.id!=='c00')return originalHero(points);
   if(activeShot()==='lamp'){
     // A rigid upper body pivots at the hip. The boots and their contact
     // shadow stay planted at the same scale as in the standing drawing.
     var ht=actorHeight('lucio',S.y),k=ht/497,t=shotProgress();
     var lean=.39*cueEase(t,.025,.46);
     footShade72(S.x,S.y,369*k,ht,false);
     draw('save');draw('move',S.x,S.y);draw('scale',-k,k);draw('move',-257,-504);
     draw('save');draw('clip',64,241,304,271,0);
     draw('img','roles0',0,0,512,512,0,0,512,512);draw('restore');
     draw('move',258,266);draw('turn',lean);draw('move',-258,-266);
     draw('save');draw('cut',[52,0,470,0,470,236,323,236,305,278,229,280,228,319,169,318,163,282,84,290]);
     draw('img','roles0',0,0,512,512,0,0,512,512);draw('restore');
     // Keep the flame upright even while the arm descends.
     draw('move',417,143);draw('turn',-lean);for(var j=1;j<=6;j++)oval(19,-23,10+j*5,12+j*5,'#ffb5370c');
     icon(lamp,0,-14,88);
     draw('restore');return;
   }
   if(activeShot()!=='line')return originalHero(points);
   actBody('lucio',S.x,S.y,actorHeight('lucio',S.y),1,U.distance/49,false,false,actorSeed('lucio'),true);
 };
 scenery=function(){
   if(S.id!=='c00')return originalScene();
   var group=places(),people=group.filter(function(q){return q.actor;});
   drawRoom('vallo');rain(false);
   group.forEach(function(q){
     var a=q.entry;if(!a||a.kind==='*')return;
     if(a.take===rope){
       oval(q.mx,q.my+35,60,15,'#120b0599');icon(rope,q.mx,q.my,136);
     }
     if(a.take===lamp)icon(lamp,1388,428,140);
     if(available(a)&&!U.talk&&!U.choices&&!U.reach&&S.assist!=='classic'){
       var t=((U.perform||0)+1030*a.pos)%4150;
       if(t<1040)star(q.mx+28,q.my-23,Math.sin(t*.003)*12,'#ffe9a7');
     }
   });
   if(U.walk)oval(U.walk.x,U.walk.y,21,10,null,'#ffecbbb3',3);
   people.push({foot:S.y});orientCast(people);maskFurniture(people);rain(true);
   // The transition belongs to the actual reach. Pausing freezes it.
   var cue=activeShot();
   if(cue){
     var progress=shotProgress(),amount=cueEase(progress,.54,.88);
     if(amount>0){
       draw('save');draw('alpha',amount);art(cue==='line'?'g':'f');
       if(cue==='lamp')cuts(255,450,1,-.005,true);
       draw('restore');
     }
   }
 };
 // Keep the entire open chest visible. The others have headroom for a
 // wider cut. Captions, review comments and saves share the speech cursor.
 var story=storyDraw6;
 function cutaway(key,top){
   box(0,0,1500,1000,0,'#071926');
   if(key==='e'){
     draw('img','vallo741e',127,0,1246,750,0,23,760,458);
     line([126,0,126,750],gold,2);line([1374,0,1374,750],gold,2);
   }else draw('img','vallo741'+key,0,0,1500,750,0,top,760,380);
   box(0,750,1500,3,0,gold);return true;
 }
 function inset(key,title){
   cutaway(key,key==='d'?103:19);
   if(key==='d')cuts(514,386,.432,-.085,false);
   if(title){
     box(24,22,484,64,10,shade,gold,1);
     txt(title,266,54,30,gold,'book','center',447);
   }
   return true;
 }
 storyDraw6=function(){
   var d=U.talk;
   if(S.id!=='c00'||!d)return story();
   var n=d.index;
   switch(d.step74){
    case 'c00s0': if(n<3)return cutaway('e');break;
    case 'c00s2':
     art('b');
     // Lucius approaches the block only when the lamp is actually used.
     // Keep the same incisions on the lit brick and in the close-up.
     if(!n){
       draw('img','lampada_i745',0,0,1500,750,0,36,900,450);
       cuts(94,681,.162,-.104,false);
       box(0,750,1500,250,0,'#071926');box(0,750,1500,3,0,gold);return true;
     }
     cutaway('f',58);cuts(255,335,1,-.005,true);return true;
    case 'c00s3':return n?inset('h',caseL('Il patto al tramonto','The pact at dusk')):inset('d');
    case 'c00s5':
     if(n<6)return cutaway('g',9);
     if(n===6)return inset('d',caseL('Intermezzo · La pietra','Interlude · The stone'));
     if(n===7)return inset('h',caseL('Il patto senza nome','The unnamed pact'));
     draw('save');draw('clip',0,0,1500,750,0);backdrop('vallo',0,{});draw('restore');
     box(0,750,1500,250,0,'#071926');box(0,750,1500,3,0,gold);return true;
   }
   return story();
 };
})();
