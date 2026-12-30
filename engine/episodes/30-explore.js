// Side walks are local to each book. An inspection never sets a story flag,
// gives an inventory item or advances time in the underlying chapter.
// Only "Follow up" can hand control to an already available authored action.
function exploreAvailable6(){return !!walkingAtlas6.area();}
function exploreOpen6(){return walkingAtlas6.open(false);}
function exploreResume6(){return walkingAtlas6.open(true);}
function exploreDraw6(){return walkingAtlas6.paint();}
function exploreTap6(key,x,y){return walkingAtlas6.tap(key,x,y);}
function exploreNotes6(){return walkingAtlas6.notes();}
function exploreGoal6(){return walkingAtlas6.goal();}
function exploreAdvantage6(){return walkingAtlas6.advantage();}
function validExplore6(q){return walkingAtlas6.valid(q);}
var walkingAtlas6=(function(){
  // On each painted floor these are the two end points of a continuous
  // walking lane, its depth and a useful visual anchor for close inspection.
  // Optional entries address existing views in the same book's world sheets.
  var floors={
    archivio:[186,1000,808,786,563],camera:[155,1115,817,519,648],
    cortile:[154,1349,798,788,533],focolare:[143,1302,798,821,614],
    marea:[169,1267,818,298,472],muro:[152,1331,822,1077,422],
    nave:[195,1261,806,956,382],ovest:[163,1307,815,862,542],
    passerella:[204,1284,820,737,442],pietre:[242,1048,816,1071,549],
    porto:[157,1321,824,790,493],sala:[140,1366,800,837,498],
    stalle:[175,1305,816,498,589],stanza:[183,1028,812,1129,518],
    vecchia:[222,1269,815,699,474],
    bosco:[527,842,812,1006,606,4,0],rovine:[383,1056,817,1102,532,0,3],
    strada:[680,975,801,1031,539,0,1],vallo:[460,1050,806,864,436,0,0],
    assedio:[535,1200,824,485,568,2,1],consiglio:[395,1263,851,994,552,3,1],
    mercato:[550,995,805,707,443,1,2],costantinopoli:[562,1261,834,887,493,1,0],
    bottega:[350,1058,853,1065,441,1,3],chiesa:[285,1194,798,974,392,0,2],
    cattedrale:[425,942,846,758,507,3,0],riva:[433,1185,817,793,399,2,2],
    campo:[474,1014,817,742,564,2,0],scogliera:[422,1080,818,905,461,2,3],
    chiostro:[705,1232,814,783,424,3,2],tenda:[422,1254,811,806,474,4,1],
    caveau:[348,929,830,867,473,4,2],fiamme:[649,1107,830,636,441,4,3]
  };
  function L(t){return t?t.split('~')[S.lang==='en'?1:0]:'';}
  function area(){
    if(typeof expeditions6==='undefined'||!S||!page())return null;
    return expeditions6.areas.find(function(a){return a.on(page().ch);})||null;
  }
  // Observations survive between chapters. An interpretation may depend
  // on a later event, even if a Beta 6 save already contains its answer.
  function unlocked(a){return !a.fromChapter7||page().ch>=a.fromChapter7;}
  function description(a,j){
    return L((a.description7&&a.description7(j,page().ch))||a.sites[j][3]);
  }
  function goal(){
    if(typeof expeditions6==='undefined'||!S||!page())return '';
    var a=area(),who=heroId();
    if(a&&!unlocked(a)&&a.earlyWants7&&a.earlyWants7[who])return L(a.earlyWants7[who]);
    return L(a&&a.wants&&a.wants[who]||expeditions6.people[who]);
  }
  function snapshot(a){return S.explore6&&S.explore6.paths[a.id];}
  function valid(q){
    if(q.explore6===undefined)return true;
    var e=q.explore6;
    if(!caseDict(e)||!caseDict(e.paths)||!['',q.id].includes(e.active))return false;
    return Object.keys(e.paths).every(function(k){
      var a=expeditions6.areas.find(function(x){return x.id===k;}),d=e.paths[k];
      if(!a||!caseDict(d)||typeof d.solved!=='boolean'||typeof d.map!=='boolean')return false;
      function validNo(n){return Number.isInteger(n)&&n>=0&&n<a.sites.length;}
      function uniqueSites(arr){return Array.isArray(arr)&&arr.length<=a.sites.length&&arr.every(function(i,j){return validNo(i)&&arr.indexOf(i)===j;});}
      if(d.authors!==undefined&&(!caseDict(d.authors)||!Object.keys(d.authors).every(function(i){
        return validNo(Number(i))&&caseOwn(cast,d.authors[i]);
      })))return false;
      return validNo(d.at)&&uniqueSites(d.visited)&&d.visited.includes(d.at)&&
        uniqueSites(d.seen)&&d.seen.every(function(i){return d.visited.includes(i);})&&
        (!d.solved||a.proof.every(function(i){return d.seen.includes(i);}))&&
        Number.isFinite(d.x)&&d.x>=0&&d.x<=1500&&caseOwn(scenes,d.when);
    });
  }
  function advantage(){
    var a=area(),d=a&&snapshot(a);
    return d&&d.solved&&unlocked(a)?L(a.result):'';
  }
  function notes(){
    var out=[];
    if(typeof expeditions6==='undefined'||!S.explore6)return out;
    expeditions6.areas.forEach(function(a){
      var d=snapshot(a);if(!d)return;
      d.seen.forEach(function(j){
        var n=a.sites[j],author=d.authors&&d.authors[j];
        out.push({title:L(n[0])+(author?' · '+names[author]:''),body:description(a,j)});
      });
      if(d.solved&&unlocked(a))out.push({title:L(a.name),body:L(a.result)});
    });
    return out;
  }
  function paintRoom(key){
    var r=expeditions6.views[key]||floors[key];
    if(r.length===5){scenePic(key);return;}
    draw('img','world'+r[5],0,0,1500,1000,4+(r[6]%2)*768,4+Math.floor(r[6]/2)*512,760,504);
  }
  function node(a,d){
    var n=a.sites[d.at],room=(a.room&&a.room(d.at,page().ch,d))||n[1],lane=expeditions6.views[room]||floors[room];
    return {key:room,floor:lane,name:L(n[0]),item:(a.icon7&&a.icon7(d.at))||n[2],about:description(a,d.at),
      x:n[4]||lane[3],y:n[5]||lane[4]};
  }
  function visit(a,d,j){
    var first=!d.visited.includes(j);
    d.at=j;
    if(first)d.visited.push(j);
    var n=node(a,d),lane=n.floor;
    d.x=n.x<750?lane[1]:lane[0];
    U.explore6={arrived:T,revisit:!first};
    save();
  }
  function open(resume){
    if(resume&&(!S.explore6||S.explore6.active!==S.id))return false;
    var a=area();
    if(!a||U.talk||U.choices||U.walk||U.reach||U.mode!=='play')return false;
    var e=S.explore6||(S.explore6={active:'',paths:{}}),d=e.paths[a.id];
    if(!d)d=e.paths[a.id]={at:0,when:'',x:0,visited:[],seen:[],map:false,solved:false};
    U.selected='';U.reveal=0;U.until=0;U.context=null;
    panel('explore6');e.active=S.id;
    U.explore6={arrived:T};
    // A story event can cut off the last vantage point within one chapter,
    // e.g. the fire at the store or the fighting at the harbour chain.
    if(d.when!==S.id||!connections(a,d).some(function(e){return e.to>=0&&!e.why;})){
      d.when=S.id;d.map=false;
      visit(a,d,typeof a.start==='function'?a.start(page().ch):a.start||0);
    }else{
      var lane=node(a,d).floor;
      d.x=clamp(d.x,lane[0],lane[1]);save();
    }
    return true;
  }
  function close(){
    S.explore6.active='';U.explore6=null;panel('');save();
  }
  function connections(a,d){
    return a.edges.split(' ').map(function(edge){
      var j=Number(edge[0]),k=Number(edge[1]);
      return {j:j,k:k,to:j===d.at?k:k===d.at?j:-1,why:L(a.lock&&a.lock(edge,page().ch,d))};
    });
  }
  // Only previously walked streets can be used as shortcuts. A closed
  // crossing is excluded even when the player knew it before the event.
  function reachable(a,d){
    var edges=connections(a,d),known=[d.at];
    for(var i=0;i<known.length;i++){
      var cur=known[i];
      edges.forEach(function(e){
        if(e.why)return;
        var j=e.j===cur?e.k:e.k===cur?e.j:-1;
        if(d.visited.includes(j)&&!known.includes(j))known.push(j);
      });
    }
    return known;
  }
  function followUp(a,d){
    if(!d.solved||!unlocked(a)||!a.actions)return null;
    var step=episode().steps.find(function(s){return a.actions.includes(s.flag)&&!s.need&&!s.pair&&available(s);});
    if(!step)return null;
    return places().find(function(q){return q.entry===step||q.dialogue===step;});
  }
  function ready(a,d){return !d.solved&&unlocked(a)&&a.proof.every(function(i){return d.seen.includes(i);});}
  function inspectNode(a,d){
    var j=d.at,n=node(a,d),u=U.explore6,already=d.seen.includes(j);
    if(!already){
      d.seen.push(j);
      if(!d.authors)d.authors={};
      d.authors[j]=heroId();
    }
    u.say=n.about;
    if(already&&a.returned)u.say=L(a.returned(j,page().ch,d))||u.say;
    u.head=n.name;u.icon=n.item;
    if(ready(a,d)&&j===a.here)u.question=true;
    save();
  }
  function walk(a,d,x){
    var u=U.explore6,range=node(a,d).floor;
    u.from=heroX(d);u.step=T;d.x=clamp(x,range[0],range[1]);
    if(Math.abs(d.x-u.from)>45)soundCue('step');
    save();
  }
  function heroX(d){
    var u=U.explore6;
    if(S.still6||!Number.isFinite(u.step))return d.x;
    var r=Math.max(0,T-u.step)*(S.fast?1.32:.78);
    // BEGIN stride
    r=stride74.travel(T-u.step,Math.abs(d.x-u.from));
    // END stride
    return u.from+clamp(d.x-u.from,-r,r);
  }
  function tap(id,x,y){
    if(!U.explore6||U.panel!=='explore6')return false;
    var a=area(),d=snapshot(a),u=U.explore6;
    if(id==='x6exit'){close();return true;}
    if(id==='x6map'){
      d.map=!d.map;u.say='';u.question=false;save();return true;
    }
    if(id==='x6track'){
      var target=followUp(a,d);
      if(target){close();go(target);}
      return true;
    }
    if(d.map){
      var revisit=Number(id.slice(8));
      if(id.indexOf('x6again:')===0&&reachable(a,d).includes(revisit)){
        d.map=false;visit(a,d,revisit);
      }
      return true;
    }
    if(id==='x6dismiss'){u.say='';u.question=false;return true;}
    if(u.question){
      if(id==='x6yes'||id==='x6no'){
        var correct=(id==='x6yes')===a.right;
        if(correct)d.solved=true;
        u.question=false;u.icon=correct?'mappa':'penna';
        u.head=correct?caseL('Pista verificata','Lead confirmed'):caseL('C’è un dubbio','One doubt remains');
        u.say=L(correct?a.result:a.retry);
        save();
      }
      return true;
    }
    if(id==='x6find'){
      var n=node(a,d);walk(a,d,n.x+(n.x>750?-155:155));inspectNode(a,d);
    }else if(id.indexOf('x6to:')===0){
      var dest=Number(id.slice(5)),conn=connections(a,d).find(function(e){return e.to===dest;});
      if(conn&&conn.why){
        u.say=conn.why;u.head=L(a.sites[dest][0]);u.icon='chiave';
      }else if(conn&&dest>=0)visit(a,d,dest);
    }else if(id==='x6ground'&&y>500){
      u.say='';walk(a,d,x);
    }else if(u.say)u.say='';
    return true;
  }
  function taskText(a,d){
    if(!unlocked(a))return L(a.earlyQuest7);
    if(d.solved)return L(a.result);
    var missing=a.proof.filter(function(i){return !d.seen.includes(i);});
    if(!missing.length)return caseL('Verifica la pista qui','Test the lead here')+' · '+L(a.sites[a.here][0]);
    return L(a.quest);
  }
  function overview(a,d){
    box(0,130,1500,870,0,'#051527ca');
    box(34,136,1432,822,20,shade,gold,2.4);
    txt(L(a.name),86,196,40,cream,'book','left',720);
    txt(caseL('La mia pista','My lead'),979,194,33,gold,'book','left',424);
    var span=a.sites.length>6?235:320,top=a.sites.length>6?319:378;
    function center(i){return [218+i%3*284,top+Math.floor(i/3)*span];}
    connections(a,d).forEach(function(e){
      var p=center(e.j),q=center(e.k),coords=p.concat(q);
      if(e.k-e.j===6)coords=p.concat([941,p[1],941,q[1]],q);
      if(e.k-e.j===2)coords=p.concat([p[0],894,q[0],894],q);
      line(coords,e.why?'#995039':'#87adab',6);
      if(e.why){
        var x=(p[0]+q[0])/2,y=(p[1]+q[1])/2;
        if(e.k-e.j===6)x=941;
        if(e.k-e.j===2)y=894;
        oval(x,y,16,16,'#7c3121','#fac896',2);
        line([x-9,y,x+9,y],cream,4);
      }
    });
    var routes=reachable(a,d);
    a.sites.forEach(function(n,j){
      var p=center(j),current=j===d.at,was=d.visited.includes(j);
      box(p[0]-121,p[1]-56,242,112,12,current?gold:was?'#234b55':'#102636',was?gold:'#668683',2);
      var title=a.unmapped===j&&!was?caseL('Fuori carta','Unmapped'):L(n[0]);
      txt(title,p[0],p[1]-4,28,current?ink:cream,'book','center',218);
      if(!current&&routes.includes(j)){
        zone('x6again:'+j,p[0]-121,p[1]-56,242,112);
        line([p[0]-102,p[1]+24,p[0]-88,p[1]+35,p[0]-68,p[1]+18],gold,4);
      }
      if(d.seen.includes(j))star(p[0],p[1]+32,13,current?ink:gold);
      else if(current)oval(p[0],p[1]+32,6,6,ink);
    });
    var lines=wrap(taskText(a,d),27);
    lines.forEach(function(s,i){txt(s,979,248+i*34,29,cream,'normal','left',423);});
    var list=unlocked(a)?a.proof.concat([a.here]):[];
    list.forEach(function(k,index){
      var n=a.sites[k],y=441+index*124,seen=d.seen.includes(k);
      txt(L(n[0]),981,y,26,gold,'bold','left',408);
      var desc=index===2?(d.solved?L(a.result):caseL('Qui puoi unire i due indizi.','Put both clues together here.')):
        seen?description(a,k):caseL('Cerca il bagliore.','Look for a glint.');
      var rows=wrap(desc,37);rows.forEach(function(row,i){txt(row,981,y+32+i*26,23,cream,'normal','left',427);});
    });
    ribbon('x6map',caseL('Torna sul posto','Back to the scene'),1196,884,421,85,true);
    txt(caseL('Tocca un luogo con la spunta per tornare. Rosso · via chiusa','Tap a checked place to return. Red · closed route'),486,928,24,cream,'normal','center',812);
  }
  function paint(){
    if(!U.explore6||U.panel!=='explore6')return false;
    var a=area(),d=snapshot(a),u=U.explore6,n=node(a,d),x=heroX(d),j=d.at;
    var primary=d.seen.includes(j),light=ready(a,d)&&j===a.here;
    zone('x6ground',0,0,1500,1000);
    paintRoom(n.key);
    if(a.paint)a.paint(j,page().ch,d);
    var walkNow=Math.abs(d.x-x)>1,ht=actorHeight(heroId(),n.floor[2],n.key);
    var reconstruction=a.reconstruction&&a.reconstruction(page().ch);
    if(reconstruction){
      box(0,0,1500,1000,0,'#805e392d');
      badge(750,801,L(reconstruction),1100);
    }else actBody(heroId(),x,n.floor[2],ht,(walkNow?d.x:n.x)<x?-1:1,walkNow?Math.abs(x-u.from)/49:0,walkNow,false,actorSeed(heroId()),false);
    if(!d.map){
      var px=n.x,py=n.y;
      oval(px,py,33,33,'#08182bce',primary&&!light?'#92bead':gold,3);
      if(primary&&!light)icon(n.item,px,py,47);else star(px,py,22,cream);
      zone('x6find',px-64,py-64,128,128);
      if(!u.say&&(!primary||light)){
        var label=light?caseL('Collega gli indizi','Connect the clues'):caseL('Osserva','Inspect');
        badge(px,py-78,label,378);zone('x6find',px-151,py-116,302,83);
      }
    }
    box(22,20,958,102,12,shade,'#d7b477b3',2);
    txt(n.name,54,53,32,gold,'book','left',538);
    txt(names[heroId()],949,53,24,cream,'bold','right',311);
    txt(goal()||L(a.name),54,94,27,cream,'normal','left',886);
    ribbon('x6map',d.map?caseL('Chiudi pianta','Close map'):caseL('Pianta','Map'),1106,70,211,85);
    ribbon('x6exit',caseL('Alla storia','Story'),1352,70,241,85);
    if(d.map){overview(a,d);return true;}
    if(u.question){
      box(0,130,1500,870,0,'#0515279c');
      box(93,220,1314,565,18,shade,gold,3);
      txt(n.name,750,282,37,gold,'book');
      wrap(L(a.ask),62).forEach(function(l,i){txt(l,750,355+i*42,36,cream,'book','center',1160);});
      ribbon('x6yes',L(a.answers[0]),750,510,1182,95);
      ribbon('x6no',L(a.answers[1]),750,627,1182,95);
      ribbon('x6dismiss',caseL('Ricontrolla','Check again'),750,732,400,73);
      return true;
    }
    if(u.say){
      var msg=wrap(u.say,66),h=104+msg.length*36;
      box(70,143,1360,h,15,shade,gold,2);icon(u.icon,161,143+h/2,112);
      txt(u.head,250,184,31,gold,'book','left',983);
      msg.forEach(function(row,i){txt(row,250,233+36*i,30,cream,'normal','left',1085);});
      txt('×',1369,189,42,cream);zone('x6dismiss',70,143,1360,h);
    }else{
      var task=taskText(a,d),done=d.solved&&unlocked(a);
      box(32,146,Math.min(1409,task.length*14+85),65,12,shade);
      txt(task,55,179,25,done?'#aff1d5':cream,'normal','left',1335);
    }
    if(d.solved&&followUp(a,d))ribbon('x6track',caseL('Segui la pista','Follow up'),1238,757,398,81,true);
    var exits=connections(a,d).filter(function(e){return e.to>=0;}),w=1444/exits.length;
    box(0,867,1500,133,0,'#081726e6');
    exits.forEach(function(e,i){
      var cx=28+(i+.5)*w;
      ribbon('x6to:'+e.to,L(a.sites[e.to][0]),cx,935,w-17,87);
      if(e.why){icon('chiave',cx,888,49);}
      else if(!d.visited.includes(e.to))star(cx,890,11,gold);
    });
    return true;
  }
  return {floors:floors,paintRoom:paintRoom,area:area,open:open,paint:paint,tap:tap,valid:valid,notes:notes,goal:goal,advantage:advantage};
})();
