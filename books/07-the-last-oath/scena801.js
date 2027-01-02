// The archive is a reading surface. The rain, fire and mill scenes have
// their own floor scale, measured from the arch, the crates and the stool.
;(function(){
  var p=stagePlan801;
  Object.assign(p.scales,{corrieri:1.79,pietruzze:1.67,sigillaio:1.75,fumo:1.59,forte:1.31,
    gelate:1.25,varco:1.54,mugnaio:1.69,salve:1.57,mercato:1.14});
  Object.assign(p.cast,{corrieri:[1200],pietruzze:[734,1032,1321,[367,939]],sigillaio:[948,182,460,1305],
    fumo:[465,858,1172,1395],forte:[505,814,1279,176],mugnaio:[739,439,993,172],mantello:[697],
    mercato:[351,[1100,939],[847,913]]});
  function beat(o){return o===S.flags&&U.talk&&U.talk.step74;}
  function couriers(o){return beat(o)==='c00s0'||beat(o)==='c00s1';}
  p.focus=function(v,o){
    return v==='corrieri'&&o.c00s0&&!couriers(o)||v==='pietruzze'&&(o.c02s0&&!o.c02s1||o.c02s2&&!o.c02s3)||
      v==='sigillaio'&&o.c07s0&&!o.c07s3||v==='fumo'&&o.c13s0||v==='salve';
  };
  // Keep the witness with the person asking, including on a resumed line.
  // Each position is measured on its own painting, in floor coordinates.
  var propsFor=p.paint,caption=p.caption,still=p.still;
  p.paint=function(v,o,c){
    var k=beat(o);
    if(v!=='corrieri'||!couriers(o))propsFor(v,o,c);
    if(v==='corrieri'&&(!o.c00s0||couriers(o)))guest801('tomas',272,955,675);
    if(v==='coro'&&k==='c01s2')guest801('seconda_vedova',1113,842,339,-1);
    if(v==='coro'&&k==='c01s3')guest801('donnchad',524,861,361);
    if(v==='peso'&&o===S.flags&&U.talk&&U.talk.lines.some(function(l){return l[0]==='facchino';}))
      guest801('porter',k==='c03s3'?1225:417,925,388,k==='c03s3'?-1:1);
    if(v==='consiglio'&&k==='c08s3')guest801('elin',862,848,377,-1);
    if(v==='mercato'&&k==='c09s3')guest801('sigrid',256,919,458);
    if(v==='gelate'&&k==='c13s5')guest801('mara',1053,835,455,-1);
  };
  // Keep the whole party in the reverse shot for Lucius's reply.
  p.still=function(k,i,d){
    if(k==='c13s5')return;
    if(k==='c18s3'&&i>0)return 'cortile';
    return still(k,i,d);
  };
  p.caption=function(v){
    caption(v);
    if(v==='casse'&&beat(S.flags)==='c13s0')guest801('mara',824,833,539);
    if(v==='cortile'&&beat(S.flags)==='c18s3'){
      // Pull back from the singing children when Yrsa addresses Tomas.
      propsFor(v,S.flags,18);
      guest801('tomas',377,839,428);
      actBody('yrsa',1120,839,423,-1,0,false,voice()==='yrsa',actorSeed('yrsa'),false);
    }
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
  // From the south door the opening is immediately to the left of IV.
  // In the lower room use the lintel above Edric, clear of the hinge.
  var wall=world8.sites.vallo;
  wall.exits['12']=[765,441];
  wall.exits['52']=[1225,198];
  wall.homeExits=function(j,i){
    if(j===1&&i===2)return [663,582];
    if(j===5&&i===2)return wall.exits['52'];
  };
})();
