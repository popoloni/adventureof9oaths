// A change of set inside a chapter can change the walkable ground.
// mark runs after the action, before say persists the first line. It is
// shared by ordinary events, confirmed trials and accepted replies.
;(function(){
  var record=mark;
  mark=function(flag,memo){
    // Earlier scenes already choreograph their own changes of location.
    var before=page().ch>=7&&!f(flag)&&navigationMesh().areas;
    record(flag,memo);
    if(!before)return;
    var after=navigationMesh().areas;
    if(before.length!==after.length||before.some(function(a,i){
      var b=after[i];
      return a.x!==b.x||a.y!==b.y||a.w!==b.w||a.h!==b.h;
    }))settleFeet(false);
  };
})();
