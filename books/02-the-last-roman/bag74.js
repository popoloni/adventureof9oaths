// Exploration records observations. The bag button always opens the real
// inventory in the story, so a selected item can be used immediately.
;(function(){
  var baseDraw=exploreDraw6,baseTap=exploreTap6,open=expansionTap6,resume=expansionResume6;
  function keep(item){
    if(item&&U.panel==='explore6'&&has(item)){U.selected=item;save();}
  }
  expansionTap6=function(id,x,y){
    var item=id==='explore6'?U.selected:'',handled=open(id,x,y);
    if(handled)keep(item);
    return handled;
  };
  expansionResume6=function(){
    var item=U.selected;
    resume();
    keep(item);
  };
  exploreDraw6=function(){
    if(!baseDraw())return false;
    var u=U.explore6,d=S.explore6.paths[walkingAtlas6.area().id];
    if(!u.question&&!d.map){
      var near=targets.some(function(q){
        return q.id==='x6find'&&q.x<345&&q.y+q.h>740;
      });
      var x=near?537:185;
      ribbon('x6bag74',caseL('Borsa · Storia','Bag · Story'),x,796,310,82);
    }
    return true;
  };
  exploreTap6=function(id,x,y){
    if(id==='x6bag74'){
      baseTap('x6exit',x,y);
      click('bag');
      return true;
    }
    // A follow-up starts its own action. An unrelated tool must not be used.
    if(id==='x6track')U.selected='';
    return baseTap(id,x,y);
  };
})();
