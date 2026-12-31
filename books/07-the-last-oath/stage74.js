// VII · Reuse the mission state for every view. No new save keys, timers,
// chapter gates or second source of truth for passengers or handed-off items.
function strip74(i,x,y,h){
 var w=h*(i?188:172)/342;
 draw('img','indizi74',x-w/2,y,w,h,i?1058:294,681,i?188:172,342);
}
function guide74(x1,y,x2){
 // Reuse a length of hemp from the illustrated coil. A shallow catenary
 // between the attachments keeps the line off the labels above.
 var n=12,w=(x2-x1)/n;
 for(var i=0;i<n;i++){
   var x=x1+i*w,a=i/n,b=(i+1)/n,depth=w*1.65;
   draw('save');draw('move',x,y+depth*a*(1-a));
   draw('turn',Math.atan(depth*(b*(1-b)-a*(1-a))/w));
   draw('img','tools',0,-w*.086,w+2,w*.178,121,417,52,10);
   draw('restore');
 }
 icon('corda',x2,y,w*1.34);
}
function oath74(i,x,y,w,h){
 var sh=Math.round(474*h/w);
 draw('img','giuramento74',x,y,w,h,4+Math.round(i%3*1448/3),Math.round((Math.floor(i/3)+.5)*1086/4-sh/2),474,sh);
}
function marks74(x,y,w,h){
 var sh=Math.round(764*h/w);
 draw('img','carbone74',x,y,w,h,0,Math.floor((508-sh)/2),764,sh);
 // Pigment stays on the stone to the left of the hand. Two mirror images,
 // one unfamiliar figure. The same marks survive the cut back from the trial.
 draw('save');draw('move',x,y+h/2);draw('scale',w/1242,w/1242);
 for(var i=0;i<9;i++){
   var p=104+96*i,s=i===2||i===6?-1:1;
   draw('save');draw('move',p,((i*5)%9)-4);draw('scale',s,1);
   draw('turn',.027*(i%4-2));
   var strokes=i===7?[[-34,-31,17,46,26,-54],[-28,29,30,-21]]:
     [[-30,51,-13,-52,26,12,-11,27]];
   strokes.forEach(function(a){
     line(a,'#24181199',8);line(a,'#251d1aff',4);
     draw('save');draw('move',2,-3);line(a,'#30231d70',2);draw('restore');
   });
   draw('restore');
 }
 draw('restore');
}
;(function(){
 var l=caseL,dock=expeditions6.areas.find(function(s){return s.id==='evacuazione';});
 var wall=expeditions6.areas.find(function(s){return s.id==='vallo';});
 var oldText=dock.description7,oldIcon=dock.icon7,yard=wall.paint;
 function tied(){return f('c11s4')||page().ch>=12;}
 dock.description7=function(i,c){
   if(i===6&&!tied())return 'La fila potrebbe attraversare i depositi, ma qui al buio si perde la strada.~The queue could pass through the stores, but it’s easy to get lost in the dark.';
   if(i===3&&f('c11s2'))return 'Diciassette bambini da Wyre. Sulla tavoletta, nomi, età, provenienza e chi manca.~Seventeen children from Wyre. The tablet lists names, ages, origins and who is missing.';
   return oldText(i,c);
 };
 dock.icon7=function(i){
   if(i===6&&!tied())return 'legno';
   if(oldIcon)return oldIcon(i);
 };
 wall.paint=function(i,c,d){
   yard(i,c,d);
   if((i===0||i===1)&&f('c13s1'))scenes7.chest(i===0?447:162,883,'IV',195);
 };
 // The existing painting of the south door already has a chest at
 // Edric's feet. Label that chest also when revisiting it in the journal.
 var showPage=showPlate6;
 showPlate6=function(index){
   showPage(index);
   if(index!==2)return;
   draw('save');draw('move',830,641);draw('turn',-.14);
   box(-30,-25,60,50,4,'#efca8f','#5b3820',2);
   txt('IV',0,1,35,'#4d2717','book','center',52);
   draw('restore');
 };
 var originals={},prior=storyDraw6;
 [11,12,13,14,18,19].forEach(function(n){
   storyData[n].steps.forEach(function(s){originals[s.after]=s.flag;});
 });
 originals[trialsByStep6.c19s3.alternative]='c19s3';
 function beat(d){
   if(d.step74||d.storyKey6)return d.step74||d.storyKey6;
   var k=originals[d.lines.map(function(a){return a.join('>');}).join('|')];
   return k&&k.slice(0,3)===S.id?k:'';
 }
 function still(i){oath74(i,0,0,1500,750);}
 function landscape(room){
   draw('save');draw('clip',0,0,1500,750);draw('move',0,-110);drawRoom(room);draw('restore');
 }
 function count(){
   var n=dock.passengerCount();
   return n+' / 64   ·   '+(64-n)+l(' sul pontile',' on the jetty');
 }
 function seated(){draw('img','muretto74',0,0,1500,750,0,0,764,382);}
 function ships(){
   // Same order, distance and colours as the headland in volume VI.
   draw('img','otto74',0,0,1500,750,1,13,474,237);
   for(var i=0;i<8;i++){
     var near=i>=5,w=near?242:185,x=near?736+(i-5)*297:532+i*208,y=near?642:445;
     draw('save');draw('clip',x-w/2,y-w*.533,w,w*.533);
     draw('img','indizi74',x-w/2,y-w*.533,w,w*.542,71,0,627,340);
     draw('restore');
   }
 }
 storyDraw6=function(){
   var d=U.talk;if(!d)return prior();
   var i=d.index,choice=S.trials6&&S.trials6.c19s3;
   switch(beat(d)){
     case 'c11s0':
       landscape('sala');box(0,0,1500,750,0,'#06131e78');
       strip74(0,446,59,506);strip74(1,1054,59,506);
       scenes7.caption(l('Feriti · Una punta','Wounded · One point'),446,639,455);
       scenes7.caption(l('Famiglie · Due code','Families · Two tails'),1054,639,455);
       break;
     case 'c11s1':still(0);break;
     case 'c11s2':
       still(0);
       box(143,638,1214,78,11,shade,gold,1);
       txt(l('Wyre · 17 bambini   /   Nome, età, provenienza, chi manca','Wyre · 17 children   /   Name, age, origin, who is missing'),750,677,34,cream,'book','center',1157);
       break;
     case 'c11s3':still(0);icon('corda',195,628,227);break;
     case 'c11s4':landscape('luogo6a');break;
     case 'c11s5':
       if(i!==d.lines.length-1)return prior();
       dock.paintLoad72();break;
     case 'c12s0':dock.paintLoad72();break;
     case 'c12s1':
       if(i===4)dock.paintLoad72();
       else still(1);
       break;
     case 'c12s2':still(2);break;
     case 'c12s5':
       if(i<3){
         draw('save');draw('move',1500,0);draw('scale',-1,1);still(3);draw('restore');
       }else if(i===3)still(4);
       else return prior();
       break;
     case 'c13s4':still(5);scenes7.chest(153,740,'IV',234);break;
     case 'c14s0':
       landscape('mugnaio744');box(0,0,1500,750,0,'#06131e78');
       draw('img','indizi74',125,35,1250,680,843,345,612,333);
       txt('Lucius XVII',1038,258,54,'#532612','italic','center',361);
       line([823,338,1235,338],'#78593994',2);
       break;
     case 'c14s5':still(8);break;
     case 'c18s3':still(9);break;
     case 'c18s4':
       if(!i)landscape('focolare');else still(10);
       break;
     case 'c18s5':still(11);break;
     case 'c19s0':case 'c19s1':seated();break;
     case 'c19s2':if(!i)ships();else seated();break;
     case 'c19s3':
       if(!i&&choice&&!choice.alt)marks74(0,0,1500,750);
       else seated();
       break;
     case 'c19s4':
       if(!choice||!choice.alt)return prior();
       seated();break;
     default:return prior();
   }
   box(0,750,1500,250,0,'#071926');box(0,750,1500,3,0,gold);
   return true;
 };

 var room=scenery,locate=objectPoint,arrange=directPlaces,direct=directAction;
 function onWall(){return S.id==='c19'&&f('c19s0');}
 objectPoint=function(a){
   // The old chest hotspot was high on the right. Reconstruct only a
   // pending 7.3 overlap menu at its own anchor, then use the new floor
   // position for play. restoreChoice still verifies every original option.
   if(a.flag==='c13s1'){
     if(restoringChoice&&U.anchor&&U.anchor[0]>1000&&U.anchor[1]<600)return locate(a);
     return [447,847];
   }
   if(a.flag==='c19s2')return [943,273];
   if(a.flag==='c19s3')return [677,634];
   if(a.flag==='c19s4')return [838,838];
   return locate(a);
 };
 directPlaces=function(group){
   arrange(group);
   if(!onWall())return;
   group.forEach(function(q){
     if(q.actor!=='ragazzo')return;
     q.mx=1197;q.foot=676;blockActor(q);
     q.x=1036;q.y=110;q.w=334;q.h=540;q.my=380;
   });
 };
 directAction=function(){return onWall()||direct();};
 scenery=function(){
   if(onWall()){
     scenePic('muretto74');
     if(S.assist!=='classic'&&!U.talk&&!U.choices)places().forEach(function(q){
       if(q.entry!==currentStep())return;
       var a=(U.perform||0)%4150;
       if(a<1040)star(q.mx,q.my,Math.sin(a*.003)*12,'#ffe9a7');
     });
     return;
   }
   room();
   if(S.id==='c11'&&f('c11s1')){strip74(0,160,169,223);strip74(1,1320,169,223);}
   if(S.id==='c12'&&!f('c12s3')&&!U.talk)scenes7.caption(count(),750,222,482);
   if(S.id==='c13'&&f('c13s1'))scenes7.chest(447,902,'IV',187);
 };
})();
