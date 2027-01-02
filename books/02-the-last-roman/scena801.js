// Four witnesses. The northern chart on the wall is Lucius's working sheet.
// The third copy from the Wall alone has the seventh Mark turned over.
;(function(){
  var background=scenePic;
  scenePic=function(key){
    background(key);
    if(key!=='appunti744')return;
    draw('save');
    draw('cut',[907,132,1385,99,1390,439,1380,439,1368,382,1314,382,1303,453,911,455]);
    draw('img','carta744',903,87,497,381,558,228,103,92);
    var names=[caseL('Orcadi','Orkney'),'Caithness',caseL('Vallo','Wall'),'?'];
    draw('turn',-.041);
    for(var i=0;i<4;i++){
      var y=228+72*i;
      txt(names[i],960,y,21,'#36261c','book','center',103);
      marks801.row(1181,y,35,'#382116',i===2?'fort':'');
    }
    draw('restore');
  };
})();
