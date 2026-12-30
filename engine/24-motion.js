// The preference belongs to this playthrough. Keep the same arrival,
// pickup, dialogue and puzzle handlers in both modes.
function installMotionPreference(){
 var baseMenu=menu,baseClick=click,baseStage=stageTime,drawScene=scenery;
 menu=function(){
  baseMenu();
  ribbon('motion6',S.still6?caseL('Moto ridotto','Less motion'):caseL('Movimento','Motion'),501,125,216,66,!!S.still6);
 };
 click=function(id,x,y){
  if(id==='motion6'&&U.panel==='menu'){S.still6=!S.still6;save();return;}
  var held=!!S.still6;
  baseClick(id,x,y);
  if((id==='fresh'||id==='rewind')&&!!S.still6!==held){S.still6=held;save();}
 };
 stageTime=function(dt){
  baseStage(dt);
  if(!S.still6||U.mode!=='play'||U.panel)return;
  var w=U.walk;
  if(w){
   if(Math.abs(w.x-S.x)>3)S.facing=w.x<S.x?-1:1;
   S.x=w.x;S.y=w.y;w.via=null;
  }
  U.entered=Math.min(U.entered,T-211);
 };
 scenery=function(){
  if(!S.still6)return drawScene();
  // Hold a stable view of mist, flags, spray and dust. All state-driven
  // close-ups and clues still render. Never change the saved scene clock.
  var clock=U.perform;
  try{U.perform=U.talk&&U.talk.cue?U.talk.cue.start+4000:4000;drawScene();}finally{U.perform=clock;}
 };
}
