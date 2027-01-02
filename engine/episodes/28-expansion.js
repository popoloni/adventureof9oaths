// Every episode carries only its own maps, dialogue cues and puzzles.
function validExpansion6(state){
 if(typeof validExplore6==='function'&&!validExplore6(state))return false;
 if(typeof trialValid6==='function'&&!trialValid6(state))return false;
 var a=state.album6;
 return a===undefined||Array.isArray(a)&&a.length<=20&&a.every(function(i){return Number.isInteger(i)&&i>=0&&typeof plates6!=='undefined'&&i<plates6.length;});
}
function expansionResume6(){
 if(U.talk||U.panel||U.choices)return;
 if(typeof trialResume6==='function')trialResume6();
 if(!U.panel&&typeof exploreResume6==='function')exploreResume6();
}
function expansionHUD6(){}
function expansionDraw6(){
 if(U.mode!=='play')return false;
 if(U.panel==='field6'){fieldDraw6();return true;}
 if(U.panel==='trial6'&&typeof trialDraw6==='function'){trialDraw6();return true;}
 return false;
}
function expansionTap6(id,x,y){
 if(U.mode!=='play')return false;
 if(U.panel==='trial6'){trialTap6(id,x,y);return true;}
 if(U.panel==='field6'){fieldTap6(id);return true;}
 if(id==='field6'&&U.panel==='book'){
  U.fieldBack6=U.back;U.fieldIndex6=0;U.fieldSlide6=-1;panel('field6');return true;
 }
 return false;
}
