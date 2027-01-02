// III, chapters 13–18. Camera, costume and actor sizes follow story state.
// 7.4.4 saves retain their old line instead of repeating the opening.
;(function(){
  var t=casePhrase,c=storyData[14];
  var previousIntro=c.intro;
  scenes.c14.intro=c.intro='n>'+t(
    'Una mucca ci taglia la strada. Dietro di lei, a est, brucia la tettoia. Corro a prendere un secchio. Runa mi afferra per il mantello.',
    'A cow bolts across our path. Behind her, the shed to the east is ablaze. I run for a bucket. Runa grabs my cloak.')+
    '|n>'+t('Nella baia conto tre navi. Una fila di scudi risale il pendio. Fionn ci aveva avvertiti. Cercano le carte contro Haldor.',
    'I count three ships in the bay. A line of shields moves up the slope. Fionn warned us. They want the papers they can use against Haldor.')+
    '|runa>'+t('Vogliono che corriamo tutti al fuoco. Sigurd, chi mandi al cancello? Einar, come portiamo fuori i bambini?',
    'They want us all running to the fire. Sigurd, who will hold the gate? Einar, how do we get the children out?');

  var previousShot=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;
    if(d&&d.step74==='c13s3'&&d.index===1){
      // A 3:2 inset retains both the face and the winding strip of linen.
      box(0,0,1500,1000,0,'#071926');
      draw('img','fascia75',187.5,0,1125,750);
      box(0,750,1500,3,0,gold);return true;
    }
    if(d&&S.id==='c14'&&d.lines.length===1&&'n>'+d.lines[0][1]===previousIntro){
      box(0,0,1500,1000,0,'#071926');
      draw('img','incendio744',0,0,1500,750,0,23,900,450);
      box(0,750,1500,3,0,gold);return true;
    }
    return previousShot();
  };

  var height=actorHeight;
  actorHeight=function(id,y,room){
    var size=height(id,y,room);
    if(!S)return size;
    if(S.id==='c14'&&(room==='chiusa744'||room==='libera744'||!room&&f('c14s2')&&!f('c14s4')))
      return size*1.40;
    if(S.id==='c14'&&(room==='porta74'||!room&&f('c14s4'))||
       S.id==='c15'&&(room==='lembo74'||!room&&f('c15s2')&&!f('c15s3')))return size*1.13;
    return size;
  };
  // The floor visible beneath the stairs begins below the last riser.
  expeditions6.views.porta74[2]=922;
  expeditions6.views.lembo74[2]=922;

  // Copy the linen texture from the harbour illustration onto the same
  // forearm, inside its local transform. On a moving frame the arm cutout
  // already rotates with the stride, including walks resumed from disk.
  var drawHero=hero,explore=exploreDraw6;
  function sleeve(start){
    var p=walkAtlas74.fionn;
    for(var i=start;i<commands.length;i++){
      var cmd=commands[i],prev=commands[i-1];
      if(cmd[0]!=='img')continue;
      var x,y,w,h,angle;
      if(cmd[1]==='act3'&&cmd[6]===628&&cmd[7]===526){
        x=cmd[2]+cmd[4]*.66;y=cmd[3]+cmd[5]*.342;
        w=cmd[4]*.215;h=cmd[5]*.069;angle=-.11;
      }else if(cmd[1]==='age3'&&prev&&prev[0]==='cut'&&prev[1]===p.arm){
        x=183;y=257;w=42;h=39;angle=1.69;
      }else if(cmd[1]==='age3'&&cmd[6]===610&&cmd[7]===538){
        x=cmd[2]+cmd[4]*.28;y=cmd[3]+cmd[5]*.49;
        w=cmd[4]*.15;h=cmd[5]*.083;angle=1.69;
      }else continue;
      commands.splice(i+1,0,['save'],['move',x,y],['turn',angle],
        ['cut',[-.42*w,-h/2,.45*w,-.47*h,.39*w,-.08*h,.49*w,.41*h,-.41*w,.5*h,-.5*w,.09*h]],
        ['img','fascia75',-w/2,-h/2,w,h,414,612,126,70],['restore']);
      return;
    }
  }
  expeditions6.areas[2].wrap8=sleeve;
  hero=function(points){
    var start=commands.length;drawHero(points);
    if(S.id==='c13'&&f('c13s3'))sleeve(start);
  };
  exploreDraw6=function(){
    var start=commands.length,res=explore();
    if(res&&S.id==='c13'&&f('c13s3'))sleeve(start);
    return res;
  };
})();
