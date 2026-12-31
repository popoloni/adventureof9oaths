// A line can describe a different time and place from the next interactive
// step. Keep direction indexed by the saved utterance, not by the next flag.
;(function(){
  var original=storyDraw6;
  function actor(a){
    actBody(a[0],a[1],a[2],a[3],a[4]||1,0,false,voice()===a[0],actorSeed(a[0]),!!a[5]);
  }
  function show(place,people,paint,offset){
    box(0,0,1500,1000,0,'#071926');
    draw('save');draw('clip',0,0,1500,750,0);draw('move',0,-(offset===undefined?183:offset));
    scenePic(place==='reliquie'?'reliquie745':place+'744');
    if(paint)paint();
    (people||[]).forEach(actor);
    draw('restore');box(0,750,1500,3,0,gold);return true;
  }
  function dark(){box(0,0,1500,1000,0,'#0514266e');}
  function chart(){return show('carta',[],null,94);}
  function family(people){return show('sigilli',people);}
  function knife(){
    return show('reliquie',[
      ['lucius',172,859,481,1],['aila',386,912,459,1],
      ['yrsa',1349,854,431,-1],['sigurd',1111,894,453,-1],['einar',946,928,505,-1]]);
  }
  function watch(){return show('torre',[['einar',543,897,451,1],['lucius',937,879,484,-1]]);}
  function archive(){return show('archivio',[['lucius',375,856,455,1],['einar',646,904,441,1],['aila',930,893,448,-1]]);}
  function departure(j){
    if(j===10)return show('salpa',[['ketil',484,911,621,1,true],['sigurd',935,915,568,-1]]);
    return show('salpa',[
      ['svan',245,759,414,1],['ketil',1138,769,405,-1],
      ['aila',451,835,386,1],['yrsa',928,825,387,-1],
      ['fionn',659,874,398,1],['einar',358,943,404,1],['sigurd',1040,940,416,-1]],null,210);
  }
  function shelter(){return show('rifugio',[
    ['svan',254,850,481,1],['sigurd',502,887,439,1],['yrsa',966,912,433,-1],['aila',1200,891,431,-1,true]]);}
  storyDraw6=function(){
    var d=U.talk;
    if(!d)return original();
    var k=d.step74||d.storyKey6,j=d.index;
    if((!k||k===S.id)&&d.lines[0].join('>')===episode().intro.split('|')[0])k=S.id;
    switch(k){
      case 'c01s3':
        if(j===1)return show('sbarco',[['runa',1294,882,523,-1],['sigurd',195,933,464,1]],null,102);
        break;
      case 'c03':
        if(j===3)return show('rimessa',[['einar',449,865,425,1],['sigurd',857,907,446,-1]]);
        break;
      case 'c03s3':
        if(j<4)return show('tavolo',[],function(){
          icon('sasso',496,646,102);icon('sasso',j?868:990,697,101);
          if(j>=2)icon('legno',689,681,86);
        },193);
        return show('rimessa',[['sigurd',350,865,418,1],['einar',632,928,465,1],['svan',965,890,483,-1]]);
      case 'c04s3':if(j>=9)return departure(j);break;
      case 'c07x0':
      case 'c07':
        if(k==='c07x0'||!j)return show('stalla',[['ketil',480,898,514,1],['yrsa',831,916,466,-1]]);
        return show('locanda',j===1?[['fionn',623,914,490,-1]]:
          [['fionn',657,915,486,1],[j===2?'aila':'einar',1044,906,460,-1]]);
      case 'c07s0':return j?show('stalla',[['fionn',725,916,515,-1,true]]):show('oste',[],null,113);
      case 'c08s0':
        if(!j)return show('bivio',[['ketil',783,858,460,-1,true],['einar',478,900,453,1],['yrsa',1106,917,431,-1]]);
        break;
      case 'c08s4':if(j===5)return shelter();break;
      case 'c09':
        if(!j)return show('rovine',[['yrsa',492,897,416,1],['aila',799,905,404,-1],['einar',1171,858,395,-1]]);
        if(j===2)return show('cenere',[['einar',472,895,465,1]]);
        break;
      case 'c09x0':return show('rovine',[['yrsa',540,887,462,1],['fionn',896,897,448,-1,j===1]]);
      case 'c09s3':return show('angolo',[['sigurd',350,864,464,1],['einar',1035,914,490,-1,true]]);
      case 'c09s5':
        if(j>=2)return show('cenere',[['einar',267,905,451,1],['sigurd',523,872,430,1],
          ['aila',1062,863,416,-1],['svan',1296,927,456,-1]],function(){
          dark();if(j>=4)dark();else icon('fuoco',802,620,114);
        });
        break;
      case 'c10s3':
        if(j<6)return show('presidio',[['lucius',555,847,471,1,true],['einar',879,903,468,-1,true],['aila',1260,918,442,-1]],function(){icon('carta',710,624,104);});
        return show('corte',[['einar',435,884,434,1],['lucius',754,891,495,-1]],function(){secchio744({});});
      case 'c11':
        if(!j)return show('magazzino',[['mara',395,910,467,1],['lucius',676,895,471,1,true]]);
        return j===1?archive():show('canale',[],null,152);
      case 'c11s0':if(j<2)return archive();break;
      case 'c11s5':
        if(j<2)return show(j?'deflusso':'grata',[],null,180);
        return show('archivio',[['lucius',365,862,461,1,true],['aila',605,912,434,-1,true],['fionn',934,893,441,-1]]);
      case 'c12s4':
        if(j>=5)return show('canale',[['sigurd',425,874,438,1],['einar',804,902,461,-1]]);
        break;
      case 'c13':return show('cere',[],null,181);
      case 'c13x0':return show('impronta',[],null,196);
      case 'c13s0':return j?show('cere',[],null,181):show('impronta',[],null,196);
      case 'c13s2':
        if(j<3)return family([['sigurd',490,896,481,1],['einar',899,912,493,-1],['aila',1291,869,415,-1]]);
        if(j===5)return show('pozzo',[['sigurd',289,862,449,1],['einar',593,919,461,-1],['mara',1002,898,486,-1]]);
        break;
      case 'c13s5':
        if(j>=3)return show('appunti',[['sigurd',622,912,495,1,true]],function(){dark();icon('carta',820,550,138);});
        return family([['sigurd',321,901,461,1],['aila',588,914,474,1,true],['einar',1141,888,442,-1]]);
      case 'c15':case 'c15s0':case 'c15s2':return knife();
      case 'c15s1':return show('manico',[],null,108);
      case 'c15s5':
        if(j)return show('corte',[['einar',523,904,458,1],['yrsa',927,908,445,-1]]);
        break;
      case 'c16':
        return show('archivio',[['lucius',451,862,461,1,true],['sigurd',212,906,451,1],['einar',846,906,448,-1]],
          function(){icon('panno',1155,618,122);icon('anello',1154,598,94);});
      case 'c16s2':if(!j)return show('offerta',[],null,83);break;
      case 'c16s0':
        if(!j)return show('archivio',[['lucius',958,918,493,1,true],['einar',541,907,456,1]],function(){icon('panno',1155,618,122);});
        break;
      case 'c16x0':return show('torre',[['sigurd',475,891,452,1],['lucius',891,866,467,-1]]);
      case 'c16s4':return show('pozzo',[['einar',379,898,449,1],['sigurd',744,917,471,-1]]);
      case 'c17s2':case 'c17s3':
        if(k==='c17s2'?j===3:j===0)return show('spilla',[],null,108);
        if(k==='c17s3'&&j===6)return show('nodi',[],null,146);
        return show('aldred',[['aldred',335,863,468,1],['svan',1169,904,474,-1],
          ['fionn',568,922,445,1],['einar',921,928,459,-1]]);
      case 'c17s4':return show('nodi',[],null,146);
      case 'c17s5':
        if(j>=4)return show('torre',[['fionn',511,902,446,1],['yrsa',880,915,454,-1]]);
        return show('archivio',[['svan',405,867,460,1],['einar',673,914,454,1],['aila',955,892,426,-1]]);
      case 'c18s3':
        if(j===6)return watch();
        return show('magazzino',[[j<2?'aila':'yrsa',478,908,476,1,true],['einar',845,921,463,-1]],function(){icon('carta',626,609,92);});
      case 'c18s4':
        if(j<6)return watch();
        return show('corte',[['einar',461,914,457,1],['mara',794,906,494,-1,true],['svan',1137,866,476,-1]],function(){icon('panno',635,648,86);});
      case 'c18s5':
        if(!j)return show('corte',[['sigurd',537,903,459,1,true],['lucius',886,899,493,-1,true]]);
        if(j>=4)return show('campo',[['svan',246,853,412,1],['fionn',1264,835,390,-1],
          ['aila',444,889,395,1,true],['sigurd',1063,904,417,-1],['einar',604,935,403,1],['yrsa',878,941,411,-1]],null,200);
        break;
      case 'c19s1':
        if(!j)return show('rosso',[['anna',958,934,514,-1]],null,194);
        if(j===1)return show('consegna',[['anna',632,868,647,1,true]],null,118);
        if(j===2)return show('levante',[['anna',787,907,465,-1]]);
        if(j<5)return chart();
        return show('scalo',[['anna',688,913,459,1]]);
      case 'c19x0':return show('scalo',[['anna',669,894,449,1]],null,44);
      case 'c19s3':if(j)return chart();break;
      case 'c19s4':return j<2?chart():show('levante',[['anna',827,857,414,1]]);
    }
    return original();
  };
})();
