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
