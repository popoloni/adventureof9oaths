// III, 7.5. Keep the same character sheet in play, the dialogue medallion
// and the cast directory. The atlas is a single 512 px cell.
;(function(){
  var merchant=['niall75',125,4,236,506],face=['niall75',214,2,100];
  cast.niall=merchant;
  players.niall={still:merchant,steady:face,sad:face,warm:face};
  faces.niall=face.slice(1);
  orientation.niall=1;
  walkAtlas74.niall={sheet:'niall75',col:0,row:0,height:506,hip:[260,297],lean:.013,
    body:[115,0,380,0,380,358,308,361,255,366,206,363,185,413,152,434,117,385]};

  // The old c05 review seed and saves from that entry put Fionn at 452.
  // Move that exact mark out of Niall's cloak, preserving freely chosen feet.
  var settle=settleFeet;
  settleFeet=function(spawn){
    settle(spawn);
    if(!spawn&&S.id==='c05'&&S.x===452&&S.y===915)S.x=651;
  };

  // The deck in the foreground has its own vanishing point. Leave the
  // second boat (including Sigurd) at the scale painted into the backdrop.
  var height=actorHeight;
  actorHeight=function(id,y,room){
    if(!room&&S&&S.id==='c01'){
      if(id==='einar')return 530+(y-817)*.66;
      if(id==='halli')return 419+(y-841)*.65;
    }
    if(room==='chiusa744'&&S&&S.id==='c03'&&id==='sigurd')return 548+(y-820)*.66;
    return height(id,y,room);
  };

  // The action is committed before the line is spoken. Wait for Lucius
  // to finish, including on Skip. U.perform is a pausable, saved clock.
  var next=advance;
  advance=function(skip){
    var d=U.talk;
    if(S.id==='c00'&&d&&d.step74==='c00s0'&&(skip||d.index===d.lines.length-1))
      S.edwinStart75=U.perform||0;
    next(skip);
  };
  function edwin(){
    var h=actorHeight('edwin',898);
    if(U.talk&&U.talk.step74==='c00s0'){
      actBody('edwin',355,898,h,1,0,false,false,actorSeed('edwin'),false);
      return;
    }
    var t=(U.perform||0)-S.edwinStart75;
    if(!Number.isFinite(t)||S.still6||t<0||t>=1830)return;
    // Run behind Lucius, cross the sill, turn right behind the doorpost.
    var u=Math.min(1,t/880),v=Math.max(0,(t-880)/950);
    var x=355+352*u+100*v+186*v*v*v,y=898-230*u-117*v;
    h-=(h-127)*(898-y)/347;
    draw('save');draw('clip',0,0,937,1000,0);
    actBody('edwin',x,y,h,1,(466*u+471*v)/49,true,false,actorSeed('edwin'),false);
    draw('restore');
  }
  var light=atmosphere;
  atmosphere=function(front){
    light(front);
    if(front)return;
    if(S.id==='c04')actBody('yrsa',423,625,288,1,0,false,false,actorSeed('yrsa'),false);
    if(S.id==='c00'&&f('c00s0'))edwin();
  };
  atmosphere.cueFor=light.cueFor;
})();
