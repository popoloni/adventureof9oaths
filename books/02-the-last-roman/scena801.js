// Four witnesses. The northern chart on the wall is Lucius's working sheet.
// The third copy from the Wall alone has the seventh Mark turned over.
;(function(){
  // The sewn chart ends before the separate slip. Its rhombus is a
  // relative of the ninth Mark, never a tenth member of the sequence.
  function anna(){
    var ink='#412312';
    [[365,202],[283,349],[363,486],     // Along the river.
     [678,423],[831,423],              // At the ruined fort.
     [551,673],[688,673],[825,673],[962,673]].forEach(function(at,i){
      marks801.glyph(i+1,at[0],at[1],116,ink,8);
    });
    txt(caseL('Documento','Document')+'  ?',753,568,42,'#752d1a','book','center',468);
    marks801.glyph('slant',1303,496,163,'#812f1c',11);
  }
  var background=scenePic;
  scenePic=function(key){
    // Other chapters still need the old sealed arch at the House.
    if(key==='stanza'&&S&&S.id==='c02')key='cappella801';
    background(key);
    if(key==='carta744')return anna();
    if(key!=='appunti744')return;
    draw('save');
    draw('cut',[907,132,1385,99,1390,439,1380,439,1368,382,1314,382,1303,453,911,455]);
    draw('img','carta744',903,87,497,381,277,253,279,214);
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
