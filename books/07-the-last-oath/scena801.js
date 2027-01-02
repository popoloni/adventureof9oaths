// The archive is a reading surface. The rain, fire and mill scenes have
// their own floor scale, measured from the arch, the crates and the stool.
;(function(){
  var p=stagePlan801;
  Object.assign(p.scales,{corrieri:1.79,pietruzze:1.67,sigillaio:1.75,fumo:1.59,forte:1.31,
    gelate:1.25,varco:1.54,mugnaio:1.69,salve:1.57});
  Object.assign(p.cast,{corrieri:[1200],pietruzze:[734,1032,1321,[367,939]],sigillaio:[948,182,460,1305],
    fumo:[589,875,1305,280],forte:[505,814,1279,176],mugnaio:[739,439,993,172],mantello:[697]});
  p.focus=function(v,o){
    return v==='corrieri'&&o.c00s0||v==='pietruzze'&&(o.c02s0&&!o.c02s1||o.c02s2&&!o.c02s3)||
      v==='sigillaio'&&o.c07s0&&!o.c07s3||v==='fumo'&&o.c13s0||v==='salve';
  };
  var height=actorHeight;
  actorHeight=function(who,y,key){
    var scale=key&&p.scales[key.replace(/744$/,'')];
    if(scale&&scale>1.2)return (who==='sigurd'?386:366)*scale*(1+(y-821)*.00114);
    return height(who,y,key);
  };

  // Blend the uncut granite of the mill with the wet quay. The incised
  // double line is seen in perspective, with a spall at the lower right.
  function stone(x,y,w,h,angle,wet){
    draw('save');draw('move',x,y);draw('turn',angle);draw('scale',w/1000,h/600);
    draw('cut',[23,48,184,19,550,9,928,24,981,79,998,518,897,587,90,598,4,527]);
    draw('img','peso744',0,0,1000,600,28,472,405,126);
    draw('save');draw('alpha',.78);
    for(var i=0;i<5;i++){
      draw('save');draw('move',0,120*(i+i%2));draw('scale',1,i%2?-1:1);
      draw('img','macina744',0,0,1000,120,216,321,389,45);draw('restore');
    }
    draw('restore');
    box(0,0,1000,600,0,wet?'#14212a48':'#24170624');
    draw('move',485,304);draw('scale',1,.70);
    if(typeof marks801!=='undefined'){
      marks801.glyph(5,2,9,530,'#ebd1acbd',30);
      marks801.glyph(5,0,0,530,wet?'#201e1c':'#3e342b',27);
    }
    draw('cut',[54,116,68,49,108,61,137,19,188,42,235,27,287,125,201,216,116,181]);
    draw('img','macina744',51,12,249,229,323,454,129,46);
    line([54,116,68,49,108,61,137,19,188,42,235,27,287,125],'#2d221b9c',12);
    draw('restore');
  }
  var pic=scenePic;
  scenePic=function(key){
    pic(key);
    if(key==='bordo744')stone(332,363,705,555,-.023,true);
    if(key==='peso744')stone(859,673,574,142,-.114,false);
    if(key==='merluzzo744'){
      draw('save');
      draw('cut',[694,794,961,547,1244,553,1286,767,1499,781,1499,932]);
      stone(712,530,821,359,.029,false);
      draw('restore');
    }
  };
  world8.sites.mulino.homeExits=function(j,i){
    if(j===5&&i===2)return [247,333];
  };
})();
