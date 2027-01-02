// I gesti hanno un'unica arbitratura. Il secondo dito annulla l'azione a un dito.
function at(x,y){
  for(var i=targets.length-1;i>=0;i--)if(inside(targets[i],x,y))return targets[i].id;
  return '';
}
function panel(name,back){
  U.panel=name;U.back=back||'';U.page=0;U.hint=false;U.hintLevel=0;
  if(name==='book'){learned('book');if(guided())save();}
  if(name==='log')U.logPage=Math.max(0,Math.ceil(S.log.length/5)-1);
}
function back(){
  var returnTo=U.back;
  if(!returnTo&&U.panel==='menu'&&openPuzzle())returnTo='puzzle';
  if(U.panel==='bag'){S.newItems=[];save();}
  if(U.panel==='checkSlot'){U.panel='saves';U.back=U.slotBack;return;}
  if(U.panel==='rewind'){panel('chapters',U.fromMenu);U.page=Math.floor(U.chapter/5);return;}
  panel(returnTo);
}
function turnPage(dir){
  learned('pages');if(guided())save();
  if(U.panel==='log')U.logPage=clamp(U.logPage+dir,0,Math.max(0,Math.ceil(S.log.length/5)-1));
  if(U.panel==='book'||U.panel==='help'||U.panel==='chapters')U.page=clamp(U.page+dir,0,U.panel==='book'?bookCount()-1:U.panel==='chapters'?Math.ceil(titles.length/5)-1:1);
}
function play(){
  var talk=S.talk;U=session();U.mode=S.won?'end':'play';U.entered=T;
  if(!S.started)enter(book.opening);
  else {restoreSession();restorePuzzle();if(book.series)expansionResume6();}
}
function selectItem(key){
  if(key==='diario'){panel('book','bag');return;}
  if(goods().indexOf(key)<0)return;
  S.newItems=[];
  if(U.selected&&U.selected!==key){combine(U.selected,key);return;}
  U.selected=U.selected===key?'':key;save();
  if(keepBagOpen())return;
  panel('');
  if(U.selected&&!guided())note(tr('Tocca un bersaglio per usarlo o il terreno libero per posarlo.'),2400);
}
function click(id,x,y){
  if(book.series&&expansionTap6(id,x,y))return;
  if(id==='wait')return;
  if(id==='skipShot'){skipShot();return;}
  if(id.startsWith('verb:')){performVerb(Number(id.slice(5)));return;}
  if(mixControl(id))return;
  if(caseClick(id))return;
  if(U.panel==='puzzle'){puzzleClick(id);return;}
  if(id==='saves'||id==='doSave'||id==='doLoad'||/^(save|load):[1-3]$/.test(id)){slotAction(id);return;}
  if(id.indexOf('pick:')===0){decision(id.slice(5));return;}
  if(id.indexOf('item:')===0){selectItem(id.slice(5));return;}
  if(id.indexOf('ch:')===0){U.chapter=Number(id.slice(3));U.fromMenu=U.back;panel('rewind','chapters');return;}
  if(locales().indexOf(id)>=0){S.lang=id;U.until=0;save();return;}
  switch(id){
    case 'guide':S.guida=S.guida===false;save();break;
    case 'music':S.music=!S.music;save();break;
    case 'chapters':panel('chapters',U.panel);U.page=Math.floor(page().ch/5);break;
    case 'rewind':rewind(U.chapter);break;
    case 'play':play();break;
    case 'fresh':var assist=S.assist,mix=S.mix,lang=S.lang,music=S.music,guida=S.guida;S=defaults();S.mix=mix;S.assist=assist;S.lang=lang;S.music=music;S.guida=guida;play();break;
    case 'reset':panel('reset');break;
    case 'home':save();U=session();U.talk=S.talk;U.light=S.light||0;break;
    
    case 'help':panel('help',U.panel);break;
    case 'menu':save();panel('menu');break;
    case 'bag':U.walk=null;U.reach=null;panel('bag');save();break;
    case 'back':back();break;
    case 'actions':panel('actions');break;
    case 'hint':U.hint=true;U.hintLevel=S.assist==='story'?3:Math.min(3,(U.hintLevel||0)+1);break;
    case 'hideHint':U.hint=false;U.hintLevel=0;break;
    case 'assist':S.assist={classic:'story',story:'adventure',adventure:'classic'}[S.assist];U.hint=false;U.hintLevel=0;save();break;
    case 'book':panel('book',U.panel);break;
    case 'log':panel('log',U.panel);break;
    case 'speed':S.fast=!S.fast;save();break;
    case 'nextPage':turnPage(1);break;
    case 'prev':turnPage(-1);break;
    case 'clear':
      if(U.walk&&U.walk.obj&&U.walk.obj.placing)U.walk=null;
      if(U.reach&&U.reach.obj.placing)U.reach=null;
      U.selected='';U.until=0;save();break;
    case 'skip':advance(true);break;
    case 'next':advance(false);break;
    default:
      if(U.panel==='bag'){if(x>615||y>845)back();}
      else if(!U.panel&&U.mode==='play'&&!U.talk&&!U.choices)inspect(x,y);
  }
}
function recognize(){
  var h=hand;
  if(!h||h.done||h.held||U.mode!=='play')return;
  if(h.multi){
    if(h.panel)return;
    var pts=Object.keys(h.points).map(function(id){return h.points[id];});
    if(pts.length!==2)return;
    var bothDown=pts.every(function(p){return p.y-p.y0>80&&p.y-p.y0>Math.abs(p.x-p.x0)*1.13;});
    if(bothDown){
      h.done=true;if(activeShot())skipShot();else if(U.talk)advance(true);return;
    }
    if(T-h.since>=475&&pts.every(function(p){return p.max<27;})){
      h.done=true;learned('log');panel('log');save();
    }
  }else if(!h.moved&&!h.panel&&!h.start&&!U.talk&&!U.choices&&T-h.since>=460){
    h.held=true;learned('hold');save();U.until=0;U.reveal=T+2800;
  }
}
function event(type,id,x,y,ms){
  tick(ms);
  if(type==='down'){
    if(!hand){
      paint();
      var key=at(x,y);
      hand={primary:id,since:T,x0:x,y0:y,x:x,y:y,start:key,panel:U.panel,
        mode:U.mode,points:{},moved:false,held:false,multi:false,done:false,
        item:key.indexOf('item:')===0&&key!=='item:diario'?key.slice(5):''};
    }else{
      hand.multi=true;hand.held=false;hand.since=T;hand.item='';U.reveal=0;
      if(Object.keys(hand.points).length>1)hand.done=true;
      Object.keys(hand.points).forEach(function(k){var p=hand.points[k];p.x0=p.x;p.y0=p.y;p.max=0;});
    }
    hand.points[id]={x0:x,y0:y,x:x,y:y,max:0};return;
  }
  var h=hand;
  if(!h||!h.points[id])return;
  var pt=h.points[id];pt.x=x;pt.y=y;
  pt.max=Math.max(pt.max,Math.hypot(x-pt.x0,y-pt.y0));
  if(id===h.primary){h.x=x;h.y=y;if(pt.max>18)h.moved=true;}
  if(type==='move'&&!h.multi&&h.moved&&!h.held)onDrag(h,x,y);
  if(type==='cancel')h.done=true;
  else recognize();
  if(type!=='up'&&type!=='cancel')return;
  delete h.points[id];
  if(Object.keys(h.points).length)return;
  hand=null;
  if(h.done||h.multi||h.mode!==U.mode||h.panel!==U.panel)return;
  if(h.held){U.reveal=T+2300;focusActions(h.x,h.y);return;}
  paint();
  var target=at(x,y),dx=x-h.x0,dy=y-h.y0;
  if(h.moved&&h.panel==='work801'&&h.start==='o801:take'){
    if(target==='o801:to'){click(h.start,x,y);click(target,x,y);}
    return;
  }
  if(h.moved&&h.panel==='inquiry'){caseDrag(h,x,y);return;}
  if(h.moved&&!U.panel&&activeShot())return;
  if(h.moved&&U.panel==='puzzle'){puzzleDrag(h.start,target,h);return;}
  if(h.moved&&(h.panel==='book'||h.panel==='chapters'||h.panel==='help'||h.panel==='log')){
    var dist=Math.abs(dx)>Math.abs(dy)?dx:dy;
    if(Math.abs(dist)>62)turnPage(dist<0?1:-1);
    return;
  }
  if(h.item&&h.moved&&U.panel==='bag'){
    var b=target.indexOf('item:')===0?target.slice(5):'';
    if(b&&b!==h.item&&b!=='diario'){combine(h.item,b);return;}
    if(overStage(x,y)&&x>0&&x<1500&&y>=0&&y<=1000&&(hits(x,y).length||canLeave(x,y))){
      U.selected=h.item;S.newItems=[];save();panel('');inspect(x,y);
    }
    return;
  }
  if(h.moved){
    if(!h.panel&&!h.start&&U.mode==='play'&&!U.talk&&!U.choices && hits(x,y).length)inspect(x,y);
    return;
  }
  if(target===h.start)click(target,x,y);
}
