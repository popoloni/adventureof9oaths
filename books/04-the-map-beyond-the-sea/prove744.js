// The Echo uses real details from the plaster, thumb, stone passage and
// marked buckle. Only the nine strokes and the whistle are abstract marks:
// their exact number, duration and order carry evidence in the next trial.
(function(){
 var hand=trialsByStep6.c07s1.pages[1],metal=trialsByStep6.c09s0.pages[0];
 var glyph=trialGlyph6,detail={
  limeIV:['echi_2_744',642,127,183],
  thumbIV:['echi_2_744',424,221,238],
  roomIV:['mercanti_0_744',682,39,182],
  waterIV:['echi_3_744',194,302,223],
  passageIV:['echi_3_744',259,37,242],
  buckleIV:['echi_3_744',495,238,245]
 };
 hand.room='echi_2_744';metal.room='echi_3_744';
 hand.points.forEach(function(q,i){q[2]=['limeIV','thumbIV','roomIV'][i];});
 metal.points.forEach(function(q,i){q[2]=['waterIV','passageIV','buckleIV'][i];});
 trialGlyph6=function(name,x,y,r,stroke){
   var d=detail[name];if(!d)return glyph(name,x,y,r,stroke);
   draw('save');draw('clip',x-r,y-r,2*r,2*r,r);
   draw('img',d[0],x-r,y-r,2*r,2*r,d[1],d[2],d[3],d[3]);draw('restore');
 };
})();
// The shared measuring puzzle also draws a free spoon during a drag.
// Substitute the two decorative layers in this book only. Keep the town
// controls, true distance, selection outline and drop preview unchanged.
(function(){
 var field=paintPuzzle;
 function spoon(x,y){
   oval(x,y,21,30,'#341d0c55');
   draw('save');draw('move',x,y);
   draw('cut',[-18,1,-17,-15,-9,-25,0,-28,11,-22,17,-11,18,3,11,17,7,23,9,97,5,109,-4,109,-8,104,-6,25,-17,9]);
   draw('img','oggetti_0_744',-19,-29,38,141,627,74,115,429);
   draw('restore');
 }
 paintPuzzle=function(){
   if(U.puzzle!=='maps')return field();
   var start=commands.length;field();
   commands.splice(start).forEach(function(op){
     if(op[0]==='box'&&op[6]==='#e2cb94'&&op[3]===509){
       commands.push(op);
       var x=op[1],first=x<750;
       draw('save');draw('clip',x+2,293,505,252,9);
       draw('img','carte_1_744',x,291,509,256,first?148:112,first?54:15,first?200:309,first?100:155);
       draw('restore');return;
     }
     if(op[0]==='poly'&&(op[2]==='#86babc'||['#92795e','#55341e','#c4853a'].includes(op[3])))return;
     if(op[0]==='oval'&&op[5]==='#d7a364'){spoon(op[1],op[2]);return;}
     if(op[0]==='oval'&&op[5]==='#955626')return;
     commands.push(op);
   });
 };
})();
