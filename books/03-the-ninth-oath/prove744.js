// III · The player examines the same groove, threshold and two windows in
// the puzzles and in the rooms. Preserve the trial ids and saved cursors.
;(function(){
  var L=caseL,prior=trialGlyph6;
  function sheet(key){return trialsByStep6[key].pages[0];}
  function ninth(x,y,d,fine,wet){
    marks801.glyph(9,x+2,y+4,d,fine?'#efc892':'#9d744f',d*(fine?.048:.105));
    marks801.glyph(9,x,y,d,fine?'#593d29':'#150e0b',d*(fine?.037:.096));
    if(wet)marks801.glyph(9,x,y,d,fine?'#8eb6bf':'#35647a',d*(fine?.016:.068));
  }
  function stoneField(x,y,w,h){
    // Crop the clear stone above the tool to the viewport's aspect ratio.
    var sw=Math.min(900,441*w/h),sh=sw*h/w;
    draw('img','incisioni744',x,y,w,h,(900-sw)/2,(441-sh)/2,sw,sh);
  }
  function art(name,x,y,w,h,top){
    draw('save');draw('clip',x,y,w,h,12);
    var sw=Math.min(900,600*w/h),sh=sw*h/w;
    if(name==='incisioni'){
      // Retain the actual tool in both views without stretching it to
      // match the frame. The two cuts stay on the stone above its edge.
      draw('img','incisioni744',x,y,w,h,(900-sw)/2,600-sh,sw,sh);
      var centre=sh>400?.435:.331;
      ninth(x+.23*w,y+centre*h,h*.55,false);
      ninth(x+.76*w,y+centre*h,h*.55,true);
    }else draw('img',name+'744',x,y,w,h,(900-sw)/2,Math.min(top,600-sh),sw,sh);
    draw('restore');box(x,y,w,h,12,null,gold,2);
  }
  function echo(key,name,coords,top){
    var p=sheet(key);
    p.art=function(){art(name,42,247,1416,422,top);};
    p.points.forEach(function(q,i){
      q[0]=coords[i][0];q[1]=coords[i][1];q[2]='lensIII'+i;q[5]=77;
    });
  }
  echo('c02s2','incisioni',[[368,387],[752,415],[1118,387]],88);
  echo('c10s3','ecorosso',[[254,478],[751,409],[1287,506]],169);
  trialGlyph6=function(name,x,y,r,stroke){
    if(name.indexOf('lensIII')!==0)return prior(name,x,y,r,stroke);
    var i=Number(name.slice(-1)),stone=U.trial6==='c02s2',cx=(stone?[206,451,702]:[109,356,813])[i];
    draw('save');draw('clip',x-r,y-r,2*r,2*r,r);
    if(stone){
      stoneField(x-r,y-r,2*r,2*r);
      if(i!==1)ninth(x,y,r*1.94,i===2);
      else draw('img','incisioni744',x-r,y-r*.56,2*r,1.12*r,263,446,202,116);
    }else draw('img','ecorosso744',x-r,y-r,2*r,2*r,cx-71,230+i*34,142,142);
    draw('restore');
  };
  function choice(b,k,it,en,line,state){b(k,[it,en],1183,312+141*line,473,state);}
  sheet('c02s4').draw=function(p,b){
    box(56,250,860,412,12,ink);
    draw('save');draw('clip',56,250,860,412,12);
    draw('img','protocollo744',56,250,860,412,0,120,900,431);
    actBody('otryg',222,650,365,1,0,false,false,actorSeed('otryg'),true);
    draw('restore');
    art('incisioni',373,269,527,376,p.focus===1?150:0);
    if(p.seen){
      box(373,269,527,376,12,'#17445742');
      draw('save');draw('clip',611,343,262,183,12);
      stoneField(611,343,262,183);
      ninth(742,434,156,p.focus===1,true);
      draw('restore');
      box(611,343,262,183,12,null,gold,2);
      box(417,277,451,52,9,ink);
      txt(p.focus===1?L('Un ferro più sottile','A finer tip'):L('I solchi bagnati','The wet grooves'),641,303,25,cream,'bold','center',418);
    }
    choice(b,'water','Bagna la lastra','Wet the slab',0,!!p.seen);
    choice(b,'two','Due incisori','Two carvers',1,p.focus===0);
    choice(b,'recut','Prova il ripasso','Try recutting',2,p.focus===1);
  };
  sheet('c10s5').draw=function(p,b){
    art('ecorosso',60,250,854,411,119);
    if(p.focus>=0){
      draw('img','nicchia744',439,304,432,302,646,145,250,175);
      box(439,304,432,302,12,null,gold,2);
      if(p.focus===2)icon('itemc10s4',656,450,276);
    }
    box(75,265,341,54,9,ink);
    txt(L('Yrsa · 45 respiri','Yrsa · 45 breaths'),246,292,26,cream,'bold','center',323);
    choice(b,'trace','Segui la fessura','Follow the crack',0,p.focus>=0);
    choice(b,'unfold','Apri la piega','Open the fold',1,p.focus===1);
    choice(b,'cover','Avvolgi le tavolette','Wrap the boards',2,p.focus===2);
  };
  var plan=sheet('c18s1'),previousPlan=plan.draw;
  plan.draw=function(p,b){
    if(p.focus>=0)return previousPlan(p,b);
    art('aperture',57,255,930,402,93);
    for(var i=0;i<2;i++){
      var x=i?739:338,k=i?'east':'west',s=p.seen&(1<<i);
      box(x-110,304,220,183,4,null,s?gold:'#a9e3da',3);
      box(x-99,494,198,48,9,s?gold:ink);
      txt(i?L('Est','East'):L('Ovest','West'),x,518,26,s?ink:gold,'bold','center',161);
      zone('t6:'+k,x-110,304,220,235);
    }
    b('west',['Finestra ovest','West window'],1223,311,427,!!(p.seen&1));
    b('east',['Finestra est','East window'],1223,450,427,!!(p.seen&2));
    b('mark',['Gesso di Halli','Halli’s chalk'],1223,594,427,p.seen===3);
  };
})();
