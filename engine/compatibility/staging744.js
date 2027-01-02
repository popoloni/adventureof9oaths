var fixedShot744,stageName744,stagePlan801;
// The same direction sheet is used by story, thumbnails and chapter review.
// A cut changes the painting, not the room key stored in an older save.
function staging744(plan){
  var L=caseL,P=casePhrase;
  function shot(){return plan.view(page().ch,S.flags);}
  function set(){return plan.cast[shot()]||[];}
  // Story shots, thumbnails and return visits all consult this one plan.
  stagePlan801=plan;
  function close(){return plan.details.includes(shot())||!!(plan.focus&&plan.focus(shot(),S.flags));}
  fixedShot744=close;stageName744=function(){return shot()&&asset(shot());};
  function asset(v){return /[0-9]$/.test(v)||plan.shared.includes(v)?v:v+'744';}
  function pending(a){
    var r=S.resume||{},m=r.choice;
    return [r.walk,r.reach].some(function(w){return w&&w.id===a.id;})||
      m&&m.source&&m.source.kind==='objects'&&Array.isArray(m.options)&&
        m.options.some(function(row){return Array.isArray(row)&&row[0]===a.label;});
  }
  // Rebuild overlapping touch menus on the current stage first. Only retry
  // the pre-7.4.4 layout if the complete set of saved labels did not match.
  var oldLayout=false,restore=restoreChoice;
  restoreChoice=function(c){
    restore(c);
    if(U.choices||!c.source||c.source.kind!=='objects')return;
    oldLayout=true;
    try{restore(c);}finally{oldLayout=false;}
  };
  var oldPoint=objectPoint,oldPlace=placeObject,oldCast=directPlaces;
  function coordinates(a){
    var p=plan.points[a.flag];
    return plan.detailPoint&&plan.detailPoint(a.flag,shot())||p;
  }
  objectPoint=function(a){
    var p=coordinates(a);
    return p&&!oldLayout?p.slice(0,2):oldPoint(a);
  };
  placeObject=function(a,live){
    var p=coordinates(a),optional=a.kind==='*';
    if(!p||oldLayout)return oldPlace(a,live);
    if(!live&&!(plan.inspectable&&plan.inspectable(a.flag))&&!pending(a)&&!(optional&&plan.visible(a.flag,shot())))return;
    h(a.id,a.label,p[0],p[1],p[2],p[3],interactable(a.label,a,live||optional),live?a.need:'');
    var q=building[building.length-1];q.entry=a;
    if(close()||p[4]===0)q.overlay72=true;
    else{
      q.py=907;
      if(plan.approach&&plan.approach[a.flag])q.stance72=[plan.approach[a.flag],907];
    }
  };
  directPlaces=function(group){
    oldCast(group);
    if(plan.adjust&&!oldLayout)plan.adjust(group);
    if(!shot()||oldLayout)return;
    var c=episode(),positions=set();
    for(var i=group.length-1;i>=0;i--){
      var q=group[i];if(!q.actor)continue;
      if(plan.talkAt&&plan.talkAt[S.id+'_'+q.actor])q.stance72=[plan.talkAt[S.id+'_'+q.actor],901];
      if(close()&&plan.touchInFrame&&plan.touchInFrame(q))continue;
      var part=c.npc.indexOf(q.actor),pos=positions[1+part];
      if((close()||pos===0)&&!pending(q)&&!(q.dialogue&&c.steps.includes(q.dialogue)&&available(q.dialogue))){
        group.splice(i,1);continue;
      }
      // Someone the scene itself brings in has already been given a place.
      if(!pos||part<0)continue;
      q.mx=Array.isArray(pos)?pos[0]:pos;
      q.foot=Array.isArray(pos)?pos[1]:846+((i%2)*27);
      q.px=q.mx+(q.mx>750?-200:200);q.py=907;
      blockActor(q);
    }
  };
  // Desk positions are local to the new paintings. The inherited archive
  // rule reserved the middle of every room, even beside a side lectern.
  var previousApproach=floorApproach;
  floorApproach=function(areas,w){
    if(w.obj&&w.obj.stance72&&!oldLayout){
      var dest=navClosest(areas,w);
      if(places().every(function(q){return !q.actor||Math.abs(q.mx-dest.x)>=speakGap(dest.y)*.925;}))return dest;
    }
    return previousApproach(areas,w);
  };
  var mesh=navigationMesh,stand=settleFeet,record=mark,scale=actorHeight;
  navigationMesh=function(){
    if(!S||!page()||!shot())return mesh();
    var areas=[navRect(108,846,1394,940)];
    // Most tables and counters occupy the rear lane. Open ground
    // remains accessible downstage and through the centre of the room.
    if(shot()==='coro')areas.push(navRect(397,732,917,850));
    else if(['tomba','mercato','campo','via','otryg','lingua','piazza','vicolo'].includes(shot()))
      areas.push(navRect(423,777,881,852));
    else areas.push(navRect(481,815,815,853));
    return {areas:areas,blocked:[],masks:[]};
  };
  actorHeight=function(id,y,room){
    if(oldLayout||room||!S||!page()||S.room!==episode().room||!shot())return scale(id,y,room);
    var size=id==='ragazzo'?266:id==='sigurd'?386:366;
    return size*(plan.scales[shot()]||1)*(1+(y-821)*.00114);
  };
  function position(){
    var x=set()[0]||625;
    S.x=x;S.y=905;S.facing=x>752?-1:1;
  }
  settleFeet=function(spawn){stand(spawn);if(spawn&&shot())position();};
  mark=function(flag,note){
    var was=shot();record(flag,note);
    if(was!==shot()){position();settleFeet(false);}
  };
  // Keep the weather tied to the physical set. A fire lit in one room
  // must not flicker on the next exterior merely because both save IDs match.
  var oldAir=atmosphere;
  var water={poppa:[737,424,408],via:[175,514,294],approdo:[281,511,251],
    imbarco:[1110,724,542],pali:[590,453,168],salpare:[1064,676,219],
    lingua:[265,530,304],merluzzo:[581,444,382],peso:[595,392,384],pozza:[299,847,271],
    otryg:[779,359,921],kirkwall:[91,714,110],grano:[420,628,435]};
  var lights={cucina:[766,553],razioni:[678,392],offerte:[1092,501],stanza:[703,513],
    turni:[431,377],sedie:[1384,554],corrieri:[1388,387],sigillaio:[166,341],
    fumo:[341,457],alba:[703,523]};
  atmosphere=function(front){
    if(!S||!page())return oldAir(front);
    var v=shot();if(!v||v==='otryg'&&f('c19s4'))return oldAir(front);
    if(S.still6)return;
    var t=(U.perform||0)*.001,w=water[v],a=lights[v],i,u;
    if(v==='imposta'&&!front){
      for(var j=0;j<3;j++){
        draw('save');draw('clip',175+j*105,193,106,337,0);
        for(i=0;i<8;i++){
          u=(t*1.6+i*.124+j*.19)%1;
          oval(182+j*105+(i*53+j*73)%91-u*12,183+363*u,1,7,'#c7e9fd82');
        }
        draw('restore');
      }
    }else if(!front&&w){
      for(i=0;i<9;i++){
        u=t*(1+i%3*.22)+i*4.68;
        oval(w[0]+((i*37%11)/11-.5)*w[2]+7*Math.sin(u),w[1]+(i*16%27),9+5*Math.cos(u),1.25,'#efffff62');
      }
    }else if(!front&&a){
      var radius=74+7*Math.sin(6.23*t)+4*Math.cos(9.71*t);
      oval(a[0],a[1],radius,radius*.92,'#ffb24c1d');
      oval(a[0],a[1],radius*.57,radius*.65,'#ffcd8630');
    }else if(!front&&v==='tomba'&&f('c10s1')&&!f('c10s3')){
      oval(831,510,62+5*Math.sin(t*2),81,'#f8eab728');
    }else if(front&&!w){
      var ash=v==='fumo'||v==='varco';
      for(i=0;i<(ash&&f('c13s2')?15:7);i++){
        u=(i*.217+t*(ash?.13:.027))%1;
        oval(399+(i*193)%715+18*Math.sin(t*.63+i),704-u*521,1.7,1.9,ash?'#f68d4f94':'#ffedbc3b');
      }
    }
  };
  atmosphere.cueFor=oldAir.cueFor;
  var oldRoom=drawRoom,oldStage=scenery,oldInspect=inspect;
  drawRoom=function(id,ch,flags){
    var live=ch===undefined,c=live?page().ch:ch,o=live?S.flags:(flags||{}),v=plan.view(c,o);
    if(!v||!storyData[c]||storyData[c].room!==id)return oldRoom(id,ch,flags);
    scenePic(asset(v));plan.paint(v,o,c);
  };
  inspect=function(x,y){
    if(close()&&!hits(x,y).length&&!U.selected){note(tr(task()[1]),1900);return;}
    oldInspect(x,y);
  };
  scenery=function(){
    var v=shot();if(!v)return oldStage();
    drawRoom(S.room);atmosphere(false);
    var group=places(),s=currentStep();
    if(!close()){
      if(U.walk)oval(U.walk.x,U.walk.y,21,10,null,'#ffecbbb3',3);
      var list=group.filter(function(q){return q.actor;});
      list.push({foot:S.y});orientCast(list);maskFurniture(list);
    }
    atmosphere(true);
    var q=group.find(function(p){return p.entry===s;});
    if(!q||S.assist==='classic'||U.talk||U.panel||U.choices)return;
    var t=S.still6?520:(U.perform||0)%3900;
    if(t<1120)star(q.mx,q.my,14*Math.sin(Math.PI*t/1120),'#fff2bb');
  };
  storyData.forEach(function(c,index){
    c.steps.forEach(function(a,i){
      var k=a.flag,hint=plan.hints[k];
      if(hint)a.hint=scenes[c.id].tasks[i][2]=P(hint[0],hint[1]);
      var b=plan.bridges[k];
      if(b)a.after+='|n>'+P(b[0],b[1]);
    });
  });
  // An illustrated beat can be tied to a single line, including an old
  // dialogue cursor. No timers and no new gate in the route.
  var previous=storyDraw6;
  storyDraw6=function(){
    var d=U.talk;if(!d)return previous();
    var k=d.step74||d.storyKey6||'',line=d.lines[d.index],b=plan.bridges[k];
    var v=b&&line&&line[1]===b[0]?b[2]:plan.still(k,d.index,d);
    if(!v)return previous();
    draw('save');draw('clip',0,0,1500,750);draw('move',0,v==='ritiro'?0:-110);scenePic(asset(v));
    if(plan.caption)plan.caption(v);
    draw('restore');
    box(0,750,1500,250,0,'#071926');box(0,750,1500,3,0,gold);return true;
  };
  plan.items.forEach(function(flag,i){
    var key='item'+flag,region=plan.regions[i];
    props[key]=['reperti744'].concat(region);storyIcons[key]=key;
  });
  expeditions6.areas.forEach(function(a){
    var view=plan.walk[a.id];if(!view)return;
    var prev=a.room;
    a.room=function(i,c,d){
      var r=view[i];return r?asset(r[0]):prev&&prev(i,c,d);
    };
    view.forEach(function(r,i){
      if(!r)return;
      var v=asset(r[0]);
      expeditions6.views[v]=[174,1322,r[3]||882,r[1],r[2]];
      a.sites[i][4]=r[1];a.sites[i][5]=r[2];
    });
    var paint=a.paint;
    a.paint=function(i,c,d){
      if(!view[i]){if(paint)paint(i,c,d);return;}
      plan.walkPaint(a.id,i,c,d);
    };
  });
}
