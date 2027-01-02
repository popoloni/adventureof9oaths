'use strict';
// Simulator input only. These helpers never ship in a game or change a save.
module.exports=function(g,id,s){
  function next(){
    if(s.done)return 'continue';
    function missing(n){for(let i=0;i<n;i++)if(!(s.bits&(1<<i)))return i;}
    switch(id){
      case 'cross':return s.at?s.at.slice(0,-1)+(1-Number(s.at[6])):'trace'+missing(4)+'0';
      case 'tomb':return s.bits===511?'same':'find'+missing(9);
      case 'copies':return s.found?'turn':'copy27';
      case 'slab':return 'cut9';
      case 'lintel':return s.turned?'width4':'turn';
      case 'sheet':{
        const i=missing(5);
        if(i===undefined)return 'open';
        if(i<3&&!s.source)return 'source'+[1,3,4][i];
        return 'match'+i;
      }
      case 'roads':{
        const i=missing(4);
        return s.source?'road'+i:'source'+[1,4,5,6][i];
      }
      case 'fords':return s.bits===7?'crossings':'tale'+missing(3);
      case 'date':return 'caution';
      case 'catalogue':return s.bits===511?'enter':'keep'+missing(9);
      case 'strangers':if((s.page||0)<3)return 'count'+[4,6,9][s.page||0];return 'guest'+missing(3);
      default:throw Error('Unknown Marks activity '+id);
    }
  }
  return 'm801:'+next();
};
