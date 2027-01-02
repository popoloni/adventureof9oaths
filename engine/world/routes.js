// A location is a child of a narrative moment. S.room remains the authored
// stage (and is therefore safe for old checkpoints). d.at is the position
// within its local graph. There is no separate play session for a street.
var world8=(function(){
  'use strict';
  var specs={}, L=caseL, baseScenery=scenery, basePlaces=places, baseMesh=navigationMesh,
      baseFloor=floorY, baseAct=act, baseClick=click, baseSpot=resumeSpot,
      baseGoal=objective, baseCombine=combine, baseInspect=inspect, baseHUD=hud,
      baseDraw=expansionDraw6, baseValid=validExpansion6, baseAdvance=advance,
      basePaint=paint, baseEnter=enter, baseJournal=fieldDraw6, basePlay=play;
  function local(s){
    if(!s)return '';
    var pair=Array.isArray(s)?s:String(s).split('~');
    return S.lang==='en'?pair[1]||tr(pair[0]):pair[0];
  }
  function define(id,c){
    var a=expeditions6.areas.find(function(t){return t.id===id;});
    if(!a||specs[id]||!c.kinds||c.kinds.length!==a.sites.length)throw Error('World definition '+id);
    specs[id]=c;
  }
  function data(id){return S&&S.explore6&&S.explore6.paths[id];}
  function state(){return S.routes8||(S.routes8={extra:{},history:[],last:'',from:''});}
  function extra(){return state().extra;}
  function area(){
    if(!S||!S.started||S.won||!U||U.mode!=='play')return null;
    var a=walkingAtlas6.area(),c=a&&specs[a.id];
    if(!c||c.enabled&&!c.enabled(page().ch,currentStep()))return null;
    return a;
  }
  function atStep(a,c){
    var ch=page().ch,k=c.anchors&&c.anchors[ch],step=currentStep();
    if(typeof k==='function')k=k(ch,step);
    var n=Array.isArray(k)?k[Math.min(k.length-1,episode().steps.indexOf(step))]:k;
    if(n===undefined||n===null)n=typeof a.start==='function'?a.start(ch):a.start||0;
    if(!a.sites[n])throw Error('No location for '+step.flag);
    return n;
  }
  function address(a,i){return a.id+'.'+i;}
  function title(a,i){return local(a.sites[i][0]);}
  function add(xs,v){if(!xs.includes(v))xs.push(v);}
  function view(a,i,d){
    var s=a.sites[i],key=(a.room&&a.room(i,page().ch,d))||s[1];
    return {key:key,floor:expeditions6.views[key]||walkingAtlas6.floors[key]};
  }
  function neighbours(r,i){
    var a=r.a,c=r.c,d=r.d,edges=typeof c.edges==='function'?c.edges(page().ch,d,a):c.edges||a.edges;
    return edges.split(' ').map(function(k){
      if(k.length!==2)return null;
      var to=+k[0]===i?+k[1]:+k[1]===i?+k[0]:-1;
      if(to<0||!a.sites[to])return null;
      var why=c.blocked&&c.blocked(i,to,d,a)||a.lock&&a.lock(k,page().ch,d);
      return {to:to,why:local(why),edge:k};
    }).filter(Boolean);
  }
  function route(r,to,known){
    var paths=[[r.d.at]],seen=[r.d.at];
    for(var h=0;h<paths.length;h++){
      var walk=paths[h],i=walk[walk.length-1];
      if(i===to)return walk;
      neighbours(r,i).forEach(function(e){
        if(!e.why&&!seen.includes(e.to)&&(!known||r.d.visited.includes(e.to))){
          paths.push(walk.concat(e.to));seen.push(e.to);
        }
      });
    }
    return null;
  }
  function current(){
    var a=area(),d=a&&data(a.id);
    if(!a||!d||d.when!==S.id||d.phase8!==S.id)return null;
    var c=specs[a.id],home=atStep(a,c);
    return {a:a,c:c,d:d,home:home,away:!c.unified&&d.at!==home};
  }
  function reading(r){
    return r.a.reconstruction&&r.a.reconstruction(page().ch);
  }
  function avoidActors(r,side){
    var x=side<0?175:1325,y=825;
    if(r.away){
      var floor=view(r.a,r.d.at,r.d).floor;
      S.x=side<0?floor[0]:floor[1];S.y=floor[2];
    }else{
      var areas=baseMesh().areas,p=floorApproach(areas,{x:x,y:y});
      // Arrival at the edge of a stage can put the hero directly in
      // front of the current prop. Keep the nearest clear stance on the
      // same floor. Leave authored interactions and saved walks alone.
      var step=currentStep(),target=places().find(function(q){return q.id===step.id&&!q.actor;});
      function obscures(pos){
        return Math.abs(target.mx-pos.x)<104&&target.my>=pos.y-actorHeight(heroId(),pos.y)-6&&target.my<=pos.y+15;
      }
      if(target&&obscures(p)){
        var nearest=Infinity,origin=p;
        for(var offset=0;offset<=1350;offset+=60){
          var test=floorApproach(areas,{x:clamp(x-side*offset,108,1401),y:y});
          var distance=navLength(origin,test);
          if(distance<nearest&&!obscures(test)){nearest=distance;p=test;}
          if(nearest<offset-180)break;
        }
      }
      S.x=p.x;S.y=p.y;
    }
    S.facing=side<0?1:-1;U.distance=0;
  }
  function sync(){
    if(!S||!U||U.mode!=='play'||S.won||U.talk||U.choices||U.panel||restoringChoice)return;
    var a=area(),old=S.explore6&&S.explore6.active;
    if(old)S.explore6.active='';
    if(!a)return;
    var c=specs[a.id],h=atStep(a,c);
    var e=S.explore6||(S.explore6={paths:{},active:''}),d=data(a.id);
    if(!d)d=e.paths[a.id]={at:h,visited:[],seen:[],authors:{},when:S.id,x:S.x,solved:false,map:false};
    if(!d.authors)d.authors={};
    var first=d.phase8!==S.id||d.when!==S.id;
    if(first){
      var keep=old===S.id&&d.when===S.id;
      if(!keep){
        var start=!S.resume&&c.start&&c.start(page().ch,currentStep());
        d.at=Number.isInteger(start)&&a.sites[start]?start:h;
      }
      else if(c.unified)d.at=h;
      d.phase8=d.when=S.id;d.map=false;d.lastStep8=currentStep().flag;
      add(d.visited,d.at);state().from='';
      if(!c.unified&&d.at!==h){
        var lane=view(a,d.at,d).floor;
        S.x=keep?clamp(d.x,lane[0],lane[1]):lane[0];S.y=lane[2];
      }
      // Never infer a conversation or an author from the visited bit.
      d.seen.forEach(function(i){
        var key=address(a,i);
        if(!state().history.some(function(q){return q.id===key;}))
          record(a,d,i,d.authors[i]||'',-1);
      });
    }
    var r=current();
    if(!r)return;
    if(c.unified)d.at=h;
    if(r.away&&!route(r,h,false)){
      // An irreversible event can isolate the old viewpoint. Only relocate
      // to the current authored stage, never to the far side of the barrier.
      d.at=h;add(d.visited,h);U.walk=U.reach=null;
      settleFeet(true);
      note(L('La strada si è chiusa. Sono qui, a ','The way closed. I am at ')+title(a,h),3500);
    }
    if(d.lastStep8!==currentStep().flag){
      d.lastStep8=currentStep().flag;
      if(current().away){packForExit();avoidActors(current(),S.x<750?-1:1);}
    }
    add(d.visited,d.at);d.x=clamp(S.x,0,1500);
  }
  function canSee(r,i){return !r.c.canInspect||r.c.canInspect(i,r.d,r.a);}
  function describe(a,d,i){
    var c=specs[a.id];
    return c.inspect&&c.inspect(i,d,a)||a.description7&&a.description7(i,page().ch)||a.sites[i][3];
  }
  function record(a,d,i,who,ch){
    var c=specs[a.id],source=c.source&&c.source[i]||'sight';
    state().history.push({id:address(a,i),name:a.sites[i][0],who:who,ch:ch,source:source,
      text:ch<0?"Annotazione di un viaggio precedente.~Note from an earlier journey.":describe(a,d,i)});
  }
  function observe(i){
    var r=current();if(!r||!r.a.sites[i]||!canSee(r,i))return false;
    var a=r.a,d=r.d,c=r.c;
    add(d.visited,i);add(d.seen,i);
    if(!d.authors[i])d.authors[i]=heroId();
    var key=address(a,i),ch=page().ch;
    var prior=state().history.find(function(q){return q.id===key&&q.who===heroId()&&q.ch===ch;});
    if(prior)prior.text=describe(a,d,i);else record(a,d,i,heroId(),ch);
    state().last='look/'+key;
    if(c.after)c.after(i,d,a);
    return true;
  }
  function ready(r){
    return !r.d.solved&&(!r.a.fromChapter7||page().ch>=r.a.fromChapter7)&&
      r.a.proof.every(function(i){return r.d.seen.includes(i);});
  }
  function show(r,i){
    var a=r.a,d=r.d,repeat=d.seen.includes(i);
    if(!observe(i))return;
    var text=local(r.c.inspect&&r.c.inspect(i,d,a)||repeat&&a.returned&&a.returned(i,page().ch,d)||describe(a,d,i));
    U.finding8={title:title(a,i),text:text,i:i};
    if(i===a.here&&ready(r))U.finding8.compare=true;
    U.reveal=U.until=0;
  }
  function notes(){
    var list=[];
    var kind={sight:L('Osservazione','Observation'),voice:L('Testimonianza','Testimony'),
      echo:L('Eco','Echo'),hypothesis:L('Ipotesi','Hypothesis'),report:L('Racconto','Report')};
    (S.routes8&&S.routes8.history||[]).forEach(function(q){
      var p=q.id.split('.'),a=expeditions6.areas.find(function(a){return a.id===p[0];});
      if(!a||!a.sites[+p[1]]||q.who&&q.who!==heroId())return;
      list.push({title:[local(q.name)||title(a,+p[1]),q.who?names[q.who]:L('Archivio','Archive'),q.ch<0?'':L('Cap. ','Ch. ')+q.ch,kind[q.source]||kind.sight].filter(Boolean).join(' · '),
        body:local(q.text),place8:q.id});
    });
    return list;
  }
  function context(){
    var r=current(),v=S.routes8||{},out=[];
    var node=r?address(r.a,r.d.at)+' · '+title(r.a,r.d.at):S.room;
    out.push(L('Posizione','Location')+'   '+node+'   /   '+currentStep().flag+'   ←   '+(v.from||S.id));
    var last=(v.history||[]).filter(function(q){return q.who===heroId();}).pop();
    out.push(L('Ultimo gesto','Last action')+'   '+(v.last||'—')+'   ·   '+L('Indizio','Clue')+'   '+(last?last.id+' / '+last.who:'—'));
    return out;
  }
  function travel(r,to,shortcut){
    var path=route(r,to,shortcut);
    if(!path||path.length<2||!shortcut&&path.length!==2)return;
    var d=r.d,a=r.a,from=d.at;
    packForExit();state().from=address(a,from);state().last='walk/'+address(a,to);
    d.at=to;add(d.visited,to);d.map=false;U.context=null;U.reveal=U.until=0;
    U.entered=T;U.finding8=null;
    var side=path[path.length-2]<to?-1:1;
    var entry=r.c.exits&&r.c.exits[''+to+path[path.length-2]];
    if(entry)side=entry[0]<750?-1:1;
    avoidActors(current(),side);d.x=S.x;
    if(r.c.onArrive)r.c.onArrive(to,d,a);
  }
  function action(id){
    var r=current();if(!r)return null;
    var parts=id.split(':'),type=parts[1],j=+parts[2];
    if(parts[0]!=='w8'||!['go','see'].includes(type)||!r.a.sites[j])return null;
    var from=r.d.at,areaId=r.a.id;
    return {id:id,mx:S.x,my:S.y,world8:true,action:function(){
      var now=current();if(!now||now.a.id!==areaId||now.d.at!==from||U.talk||U.choices)return;
      if(type==='go')travel(now,j,false);
      else if(now.c.unified||j===from)show(now,j);
    }};
  }
  function start(r,type,i,x,y){
    if(type==='go'){
      var e=neighbours(r,r.d.at).find(function(e){return e.to===i;});
      if(!e)return;
      if(e.why){U.finding8={title:title(r.a,i),text:e.why,i:i};return;}
    }
    var q=action('w8:'+type+':'+i);
    if(!q)return;
    q.mx=x;q.my=y;U.finding8=null;
    if(reading(r)||book.closeups.includes(S.room)&&!r.away){q.action();save();return;}
    var stance=type==='see'&&r.c.approach&&r.c.approach(i,r.d,r.a);
    depart(stance||x+(x>750?-80:80),Math.max(floorY(x)+36,Math.min(y+100,852)),q,'');
  }
  // Existing drag/drop, gear, reach animation, navigation and save slots
  // are shared. Route objects are re-resolved by their stable identifier.
  resumeSpot=function(id){return typeof id==='string'&&id.startsWith('w8:')?action(id):baseSpot(id);};
  act=function(q,k){
    if(q.world8){q.action();save();return;}
    if(U.mode==='play')state().last=S.id+'/'+q.id;
    baseAct(q,k);
  };
  combine=function(a,b){
    var r=current();
    if(r&&r.away){panel('');note(L('Serve il piano di lavoro a ','I need the work surface at ')+title(r.a,r.home),3000);return;}
    baseCombine(a,b);
  };
  // A new stage can become the pending destination while the previous
  // dialogue is still on screen. Its physical entrance is used after the cut.
  var marking=false,baseMark=mark;
  mark=function(flag,memo){
    var before=marking;marking=true;
    try{return baseMark(flag,memo);}finally{marking=before;}
  };
  function away(){
    if(marking||!U||U.talk||U.choices||U.panel==='trial6')return null;
    var r=current();return r&&r.away?r:null;
  }
  places=function(){
    if(!away())return basePlaces();
    building=[];looseSpots();return building;
  };
  navigationMesh=function(){
    var r=away();if(!r)return baseMesh();
    var f=view(r.a,r.d.at,r.d).floor;
    return {areas:[navRect(f[0],f[2]-5,f[1],Math.min(929,f[2]+37))],blocked:[],masks:[]};
  };
  floorY=function(x){var r=away();return r?view(r.a,r.d.at,r.d).floor[2]-5:baseFloor(x);};
  inspect=function(x,y){
    var r=away();U.finding8=null;
    if(!r)return baseInspect(x,y);
    var loose=hits(x,y);
    if(loose.length)go(loose[0]);
    else if(reading(r))note(L('Seguo le tracce sulla carta.','I am tracing the route on the chart.'),2000);
    else if(U.selected&&canLeave(x,y))leaveItem(U.selected,x,y);
    else if(y>=floorY(x)-90)depart(x,y);
    else U.reveal=T+1900;
  };
  objective=function(){
    var r=away();
    return r?L('Destinazione · ','Destination · ')+title(r.a,r.home):baseGoal();
  };
  scenery=function(){
    var r=away(),a=r&&r.a;
    if(!r){
      baseScenery();var home=current();
      if(home&&!U.talk&&!U.choices&&home.c.paint)home.c.paint(home.d.at,home.d,home.a,true);
      return;
    }
    var i=r.d.at,n=view(a,i,r.d),readingText=reading(r);
    walkingAtlas6.paintRoom(n.key);
    if(a.paint)a.paint(i,page().ch,r.d);
    if(readingText){
      box(0,0,1500,1000,0,'#805e392d');badge(750,808,local(readingText),1080);
    }else{
      var h=actorHeight(heroId(),S.y,n.key);
      actBody(heroId(),S.x,S.y,h,S.facing,U.distance/49,!!U.walk,false,actorSeed(heroId()),!!U.reach);
    }
    if(r.c.paint)r.c.paint(i,r.d,a,false);
  };
  var entering=false;
  enter=function(id){entering=true;try{baseEnter(id);}finally{entering=false;}sync();};
  advance=function(skip){baseAdvance(skip);sync();if(!U.talk)save();};
  play=function(){basePlay();sync();};
  paint=function(){if(!entering)sync();basePaint();};
  exploreNotes6=notes;
  validExpansion6=function(q){
    if(!baseValid(q))return false;
    if(q.routes8===undefined)return true;
    var s=q.routes8;
    return caseDict(s)&&caseDict(s.extra)&&Array.isArray(s.history)&&s.history.length<=1024&&
      s.history.every(function(n){return n&&typeof n.id==='string'&&Number.isInteger(n.ch)&&
        (!n.who||caseOwn(cast,n.who))&&(typeof n.text==='string'||Array.isArray(n.text)&&n.text.every(function(t){return typeof t==='string';}));});
  };
  function nameOf(r,i){
    return r.a.unmapped===i&&!r.d.visited.includes(i)?L('Fuori carta','Unmapped'):title(r.a,i);
  }
  function intersects(q,p){
    return q.x<p.x+p.w&&q.x+q.w>p.x&&q.y<p.y+p.h&&q.y+q.h>p.y;
  }
  function closeView(r){
    // Leave the island chart, carved slab and other insert shots unobstructed.
    // A movement through the graph always uses the wide shot on the way in.
    // Lifolf is already painted into the exterior wall scene. It is still
    // a wide street the player can cross while following the voices.
    return !r.away&&typeof fixedShot744==='function'&&fixedShot744()&&stageName744()!=='fiato744';
  }
  function makeControls(r){
    // A close-up may still contain evidence under the inspection lens.
    var a=r.a,d=r.d,c=r.c,occupied=targets.slice(),result=[],j=d.at;
    var native=places();
    // Exit labels must not sit across a face. Hero and escort members are
    // drawn by the scene even if they have no ordinary dialogue hotspot.
    var faces=[];
    if(!reading(r)&&!c.unified){
      var height=actorHeight(heroId(),S.y,r.away?view(a,j,d).key:undefined);
      faces.push({x:S.x-89,y:S.y-height-45,w:178,h:height*.63+65});
    }
    native.forEach(function(q){
      if(q.actor)faces.push({x:q.x,y:q.y-18,w:q.w,h:q.h*.45+24});
    });
    if(c.protect)faces=faces.concat(c.protect(j,d,a)||[]);
    function pin(type,i,x,y,w,h){
      var opts=[[0,0],[0,-83],[0,83],[-98,0],[98,0],[-154,-82],[154,-82],[0,-164],[0,164]];
      // A street outside the field of view has a screen-edge tab at floor
      // level. Never guess a door by putting a sign in the sky or the sea.
      if(type==='edge')opts=[];
      if(type!=='see')for(var Y=806;Y>=240;Y-=81){
        opts.push([x<750?w/2-x:1500-w/2-x,Y-y]);
        opts.push([x<750?1500-w/2-x:w/2-x,Y-y]);
      }
      var best=Infinity,chosen;
      opts.forEach(function(dx,n){
        var tab=type==='edge'||type==='go'&&n>=9;
        var cx=clamp(x+dx[0],w/2,1500-w/2),cy=clamp(y+dx[1],198,810);
        var q={x:cx-w/2,y:cy-h/2,w:w,h:h};
        var score=occupied.some(function(z){return intersects(q,z);})?1000000:0;
        native.forEach(function(p){
          if(inside(q,p.mx,p.my))score+=100000;
          else if(intersects(q,p))score+=type==='go'?240:48;
        });
        if(faces.some(function(face){return intersects(q,face);}))score+=8000;
        score+=Math.hypot(cx-x,cy-y)+n+(tab&&cy<500?2200:0);
        if(score<best){best=score;chosen={x:cx,y:cy,rect:q,type:type==='edge'?'go':type,i:i,tab:tab};}
      });
      if(best>=100000&&type==='see')return;
      occupied.push(chosen.rect);result.push(chosen);
    }
    function lens(i){
      if(!canSee(r,i))return;
      var spot=(!r.away&&c.homeSpots||{})[i]||(c.spots||{})[i];
      if(typeof spot==='function')spot=spot(i,d,a);
      var lane=view(a,i,d).floor,s=a.sites[i];
      if(!spot)spot=[s[4]||lane[3],s[5]||lane[4]];
      if(spot)pin('see',i,spot[0],spot[1],86,86);
    }
    if(c.unified)a.sites.forEach(function(_,i){lens(i);});
    else{
      var links=closeView(r)?[]:neighbours(r,j),left=links.filter(function(e){return e.to<j;}).length,l=0,b=0;
      links.forEach(function(e){
        var i=e.to,backwards=i<j,num=backwards?left:links.length-left,index=backwards?l++:b++;
        var p=c.exits&&c.exits[''+j+i];
        if(typeof p==='function')p=p(i,d,a);
        // The same graph can represent several authored stages. A hand-
        // placed door on one painting is not a door on another painting.
        var painted=r.away||c.homeExits&&c.homeExits(j,i,d,a);
        if(!painted)p=null;
        if(Array.isArray(painted))p=painted;
        var x=backwards?106:1394,y=806-index*81;
        pin(p?'go':'edge',i,p?p[0]:x,p?p[1]:y,211,79);
        var hit=result[result.length-1];hit.why=e.why;hit.backwards=hit.x<750;
        if(!hit.tab&&p)hit.anchor=p;
      });
      lens(j);
    }
    return result;
  }
  function controls(r){
    var j=r.d.at, next=route(r,r.home,false);
    if(!closeView(r)){
    var crowded=targets.some(function(q){return q.id==='case:latest';});
    var x=crowded?861:1149,w=crowded?200:366;
    box(x-w/2,31,w,86,17,shade,gold,2);
    icon('mappa',x-w/2+44,73,62);
    txt(crowded?L('Pianta','Map'):nameOf(r,j),x+27,74,29,cream,'book','center',w-94);
    zone('w8:map',x-w/2,27,w,96);
    }
    var all=makeControls(r);
    all.forEach(function(q){
      var i=q.i,p=q.rect,x=q.x,y=q.y,known=r.d.seen.includes(i);
      if(q.type==='go'){
        var lit=next&&i===next[1]&&S.assist!=='classic'&&(S.guida||U.reveal>T||S.assist==='story');
        var edge=q.why?'#d18b67':lit?gold:'#a9c5bf',dir=q.backwards?-1:1;
        if(q.anchor&&!inside(p,q.anchor[0],q.anchor[1])){
          line([x,y,q.anchor[0],q.anchor[1]],edge,2);
          oval(q.anchor[0],q.anchor[1],5,5,edge);
        }
        var over=q.tab?21:0;
        box(p.x-(q.backwards?over:0),p.y+9,p.w+over,p.h-18,22,lit?'#173d43f2':'#071e2adf',edge,lit?3:1.6);
        if(q.why)icon('chiave',x+dir*76,y,38);
        else line([x+dir*70,y-12,x+dir*83,y,x+dir*70,y+12],edge,4);
        txt(nameOf(r,i),x-dir*16,y+1,25,lit?gold:cream,'bold','center',144);
      }else{
        var bright=!known||i===r.a.here&&ready(r);
        oval(x,y,23,23,'#0c2231df',bright?gold:'#98c8ba',2);
        if(bright)star(x,y,14,cream);
        else line([x-9,y,x-2,y+7,x+11,y-8],'#c2eade',3);
        if(U.reveal>T)badge(x,y-63,nameOf(r,i),365);
      }
      zone('w8:'+q.type+':'+i,p.x,p.y,p.w,p.h);
    });
  }
  function compare(r){
    if(!ready(r))return;
    panel('compare8');U.finding8=null;
  }
  function showCompare(r){
    var a=r.a,d=r.d;
    box(0,0,1500,1000,0,'#051728cc');
    box(96,85,1308,830,20,shade,gold,2);
    txt(local(a.name),152,150,39,gold,'book','left',1030);
    ribbon('w8:close',L('Indietro','Back'),1235,148,244,76);
    a.proof.slice(0,2).forEach(function(i,n){
      var x=150+n*606;
      txt(title(a,i),x,256,31,'#abd4c7','bold','left',560);
      wrap(local(describe(a,d,i)),36).slice(0,5).forEach(function(t,k){txt(t,x,304+36*k,28,cream,'normal','left',546);});
    });
    wrap(local(a.ask),65).slice(0,3).forEach(function(t,k){txt(t,750,529+k*38,36,cream,'book','center',1176);});
    a.answers.forEach(function(t,n){ribbon('w8:answer:'+n,local(t),750,700+n*104,1160,87);});
  }
  function map(r){
    var d=r.d,a=r.a,c=r.c;
    box(0,0,1500,1000,0,'#081b29f5');
    var routes=neighbours(r,d.at),stride=a.sites.length>6?224:276;
    txt(local(a.name),65,75,43,cream,'book','left',946);
    ribbon('w8:close',L('Chiudi pianta','Close map'),1260,73,372,81);
    line([63,138,1439,138],gold,1.8);
    function center(i){return [195+i%3*295,(a.sites.length>6?275:323)+Math.floor(i/3)*stride];}
    a.sites.forEach(function(s,i){
      neighbours(r,i).forEach(function(e){
        if(i>=e.to)return;
        var p=center(i),q=center(e.to),linePath=p.concat(q);
        if(e.to-i===6)linePath=p.concat([941,p[1],941,q[1]],q);
        if(e.to-i===2)linePath=p.concat([p[0],880,q[0],880],q);
        line(linePath,e.why?'#bd7753':'#709e9e',5);
      });
    });
    a.sites.forEach(function(s,i){
      var p=center(i),x=p[0],y=p[1],here=i===d.at,known=d.visited.includes(i);
      var reach=known&&route(r,i,true),adj=routes.find(function(e){return e.to===i;});
      var color=here?gold:adj&&adj.why?'#d28a68':reach?'#b8e4d3':'#86a0a9';
      box(x-125,y-84,250,168,12,here?'#214750':'#112e3e',color,here?4:1.5);
      if(known&&(!reading(r)||page().ch!==9)){
        draw('save');draw('clip',x-115,y-73,230,95,6);
        draw('move',x-115,y-102);draw('scale',230/1500,230/1500);
        walkingAtlas6.paintRoom(view(a,i,d).key);draw('restore');
      }else{
        icon(adj&&adj.why?'chiave':known?'mappa':'penna',x,y-25,71);
      }
      if(d.seen.includes(i))star(x+98,y-55,13,gold);
      txt(nameOf(r,i),x,y+53,26,color,'book','center',222);
      if(!here)zone('w8:route:'+i,x-125,y-84,250,168);
    });
    var next=route(r,r.home,false);
    txt(L('Mi trovo qui','You are here'),1000,205,24,'#a8cabc','bold','left',423);
    txt(nameOf(r,d.at),1000,255,36,gold,'book','left',430);
    var hint=U.mapReason8||local(a.wants&&a.wants[heroId()]||expeditions6.people[heroId()])||local(a.quest);
    wrap(hint,30).slice(0,7).forEach(function(t,k){txt(t,1000,326+k*32,28,cream,'normal','left',430);});
    if(r.away&&next&&S.assist!=='classic'){
      txt(L('Primo passaggio','Next passage'),1000,595,25,'#a8cabc','bold','left',433);
      txt(nameOf(r,next[1]),1000,642,34,cream,'book','left',431);
    }
    if(ready(r))ribbon('w8:compare',L('Confronta indizi','Compare clues'),1208,776,438,85,true);
    else if(d.solved)wrap(local(a.result),33).slice(0,5).forEach(function(t,k){txt(t,1000,711+k*31,27,gold,'normal','left',430);});
    txt(L('Tocca un luogo già visitato per tornarci, se la strada è libera.','Tap a visited place to return if the way is still open.'),750,941,28,cream,'normal','center',1350);
  }
  function finding(r,m){
    var rows=wrap(m.text||'',66).slice(0,6),h=104+rows.length*35+(m.compare?93:0);
    box(95,154,1310,h,18,shade,gold,2);
    txt(m.title,152,204,33,gold,'book','left',1128);
    rows.forEach(function(t,k){txt(t,152,257+k*35,30,cream,'normal','left',1185);});
    txt('×',1345,200,42,cream);zone('w8:done',95,154,1310,h);
    if(m.compare)ribbon('w8:compare',L('Confronta indizi','Compare clues'),750,154+h-54,546,77,true);
  }
  expansionHUD6=function(){
    if(U.walk||U.reach||U.panel)return;
    var r=current();if(!r)return;
    controls(r);
    if(U.finding8)finding(r,U.finding8);
  };
  expansionDraw6=function(){
    if(U.mode==='play'&&(U.panel==='map8'||U.panel==='compare8')){
      var r=current();
      if(r){if(U.panel==='map8')map(r);else showCompare(r);return true;}
      panel('');
    }
    return baseDraw();
  };
  fieldDraw6=function(){
    baseJournal();
    var r=current();if(!r||U.fieldSlide6>=0)return;
    if(ready(r))ribbon('w8:compare',L('Confronta','Compare'),991,75,271,75);
    fieldNotes6().slice(U.fieldIndex6||0,(U.fieldIndex6||0)+2).forEach(function(q,k){
      if(!q.place8)return;
      var p=q.place8.split('.'),i=+p[1];
      if(p[0]===r.a.id&&i!==r.d.at&&route(r,i,true)){
        txt('›',1124,375+k*151,37,gold);
        zone('w8:route:'+i,65,344+k*151,1086,126);
      }
    });
  };
  click=function(id,x,y){
    if(U.mode!=='play'||!id.startsWith('w8:')){
      if(U.finding8)U.finding8=null;
      return baseClick(id,x,y);
    }
    var r=current(),p=id.split(':'),i=+p[2];
    if(!r||U.talk||U.choices)return;
    switch(p[1]){
      case 'map':U.mapReason8='';U.finding8=null;panel('map8');break;
      case 'done':U.finding8=null;break;
      case 'close':panel('');break;
      case 'go':case 'see':start(r,p[1],i,x,y);break;
      case 'compare':compare(r);break;
      case 'answer':
        if(U.panel!=='compare8'||!ready(r))break;
        var right=(i===0)===r.a.right;
        if(right)r.d.solved=true;
        state().last='compare/'+r.a.id;panel('');
        U.finding8={title:right?L('Riscontro','Corroborated'):L('Riprova','Try again'),
          text:local(right?(r.c.join&&r.c.join(r.d,r.a)||r.a.result):r.a.retry),compare:!right};
        save();break;
      case 'route':
        if(!r.d.visited.includes(i)){
          U.mapReason8=L('Non ci sono ancora stato. Devo trovare la strada sul posto.','I have not been there yet. I must find the way on foot.');
        }else if(!route(r,i,true)||r.c.noShortcut&&r.c.noShortcut(r.d,r.a)){
          U.mapReason8=L('Da qui la strada non è libera. Provo un altro passaggio.','The way is blocked from here. I will try another passage.');
        }else{panel('');travel(r,i,true);save();}
        break;
    }
  };
  return {define:define,show:function(i){var r=current();if(r)show(r,i);},data:data,extra:extra,observe:observe,current:current,route:route,
    neighbours:neighbours,context:context,sites:specs,controls:makeControls};
})();
