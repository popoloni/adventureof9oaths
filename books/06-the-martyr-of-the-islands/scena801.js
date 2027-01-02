// Shots that need a person use the door jamb or the seat of the stool as
// the scale reference. During an insert the player's eye is the camera.
;(function(){
  var p=stagePlan801,paintProps=p.paint,still=p.still;
  Object.assign(p.scales,{
    quote:1.66,stanza:1.76,alba:1.77,cucina:1.68,offerte:1.72,
    wick:1.65,hallvard:1.62,rimessa:1.68,imposta:1.47,deposizioni:1.36,
    razioni:1.62,firma:1.15,sagrato:1.11
  });
  Object.assign(p.cast,{
    quote:[551,1325,862,187],stanza:[678,392,969],alba:[768,465,1055],
    cucina:[789,1084],offerte:[716,151,998],wick:[477],hallvard:[538],
    rimessa:[753,421],imposta:[747,472,1016],deposizioni:[530,195,1238],
    razioni:[561,215],firma:[563,234],consiglio:[820,1020,1316,188],
    sagrato:[583,[170,907],[816,930],[1324,929]]
  });
  // The donor in the chapel and Vestar in the hall belong to the painting.
  // The distance kept between actors cannot see them, so leave them room.
  p.talkAt={c11_sigurd:700};
  // In the store the chair is in the way: read the ledger from its left.
  Object.assign(p.approach,{c13s0:540,c13x0:540});
  p.points.c15s4=[600,667,182,412];
  // After the blow Aila stands beyond the cook, not behind him.
  p.adjust=function(group){
    if(S.id!=='c06')return;
    group.forEach(function(q){if(q.actor==='aila'){q.mx=1290;blockActor(q);}});
  };
  p.details.push('ferito');
  // Return from the wax tablet to the three people in the records room
  // for the offer to sign. The next action is still on the same table.
  var view=p.view;
  p.view=function(c,o){
    if(c===13&&o===S.flags&&U.talk&&U.talk.step74==='c13s2')return 'firma';
    return view(c,o);
  };
  p.focus=function(v,o){
    return v==='quote'&&o.c02s0&&!o.c02s2||
      v==='cucina'&&o.c07s0&&!o.c07s1||
      v==='offerte'&&o.c11s1&&!o.c11s2||
      v==='wick'&&!o.c14s1||v==='hallvard';
  };
  // Only Aila's hands are in the frame. The item still goes to Aila,
  // preserving the action, its save key and the inventory requirement.
  p.touchInFrame=function(q){
    if(q.actor!=='aila'||S.id!=='c03'||!f('c03s1')||f('c03s2'))return false;
    delete q.actor;
    Object.assign(q,{x:686,y:590,mx:893,my:749,w:414,h:318,overlay72:true,entry:q.dialogue});
    return true;
  };
  p.still=function(k,i,d){
    if(k==='c03s2')return 'ferito';
    return still(k,i,d);
  };
  // The actual painted linen, rather than a second floating inventory icon,
  // is the touch target. Do not cut to the empty spring before the prayer.
  p.points.c03s1=[1303,549,330,308];
  var step=storyData[3].steps[2];
  step.hint=casePhrase('Porta il telo alle mani di Aila sul fianco di Hrafn.',
    'Bring the cloth to Aila’s hands at Hrafn’s side.');
  scenes.c03.tasks[2]=[step.flag,step.goal,step.hint];
  function visitor(j,x,y,h){
    var sx=[0,342,625,892,1200],w=h*(sx[j+1]-sx[j])/770;
    oval(x,y,w*.35,h*.028,'#160d085a');
    draw('img','ospiti744',x-w/2,y-h,w,h,sx[j],16,sx[j+1]-sx[j],770);
  }
  p.paint=function(v,o,c){
    if(v==='ferito'||v==='hallvard')return;
    if(v==='offerte'){
      if(!p.focus(v,o))visitor(3,405,868,641);
      icon('carta',1050,689,142);return;
    }
    if(v==='wick'){if(!p.focus(v,o))visitor(0,926,885,632);return;}
    if(v==='consiglio'){
      // Vestar leaves the hall after his answer, not before it.
      var d=o===S.flags&&U.talk;
      if(c===15&&o.c15s2&&(!o.c15s4||d&&d.step74==='c15s4'))visitor(3,600,894,395);
      return;
    }
    if(v==='cucina'){
      if(o.c07s2)visitor(3,192,857,638);
      icon('panno',476,613,91);return;
    }
    // Vestar carries the banner. He is there to say how it looks.
    if(v==='approdo'&&o===S.flags&&U.talk&&U.talk.lines[0][0]==='vestar')visitor(3,600,868,372);
    if(o===S.flags&&U.talk){
      if(v==='sagrato'&&U.talk.step74==='c01s3')guest801('torstein',1068,925,442,-1);
      if(v==='tomba'&&U.talk.step74==='c10s4')guest801('bjarni',144,909,324);
    }
    paintProps(v,o,c);
  };
  p.points.c11s1=[405,542,193,613];
  p.points.c14s2=[926,549,253,608];
  // A return through the map must keep the perspective of the same room.
  var height=actorHeight;
  actorHeight=function(who,y,key){
    var scale=key&&p.scales[key.replace(/744$/,'')];
    if(scale&&scale>1.3)return (who==='sigurd'?386:366)*scale*(1+(y-821)*.00114);
    return height(who,y,key);
  };
  world8.sites.custodia.homeExits=function(j,i){
    if(fixedShot744())return;
    return [[941,352],null,[304,404],[1340,529],[1111,703],[474,407]][i];
  };
  world8.sites.egilsay.homeExits=function(j,i){
    if(j===1&&i===0)return [294,513];
    if(j===7&&i===8)return [182,506];
    if(j===4&&S.id==='c08'&&i===3)return [137,491];
  };
  world8.sites.birsay.homeExits=function(j,i){
    if(S.id==='c11'&&i===0)return [743,426];
  };
  world8.sites.cantiere.homeExits=function(j,i){
    if(j===2&&i===5)return [1018,344];
  };
})();
