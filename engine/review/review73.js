// The reviewer is armed only by a long press on the cover medallion and
// explicit confirmation. No preference, flag or entry point in a save file.
var reviewControls73=(function(){
  var originalEvent=event,originalFrame=frame,L=caseL,sessionDown=null,hold=null,confirming=false;
  var scale=.906,left=750*(1-scale),display=[],displayTargets=[],ids=Object.keys(reviewSeeds73);
  function message(text){
    reviewSession73.message=text;
    reviewSession73.until=T+3200;
  }
  function enable(){
    confirming=false;
    reviewSession73={normal:{s:S,u:U,failed:autoFailed,protected:protectedSave,
      reason:protectedReason,issue:loadIssue,duck:duckUntil},slots:{},notes:reviewDiary73.count(),
      chapter:null,pin:false,draft:null,last:null};
    S=JSON.parse(JSON.stringify(S));U=session();hand=null;
    autoFailed=protectedSave=false;protectedReason=loadIssue='';duckUntil=0;
  }
  function disable(){
    var normal=reviewSession73.normal;
    S=normal.s;U=normal.u;autoFailed=normal.failed;protectedSave=normal.protected;
    protectedReason=normal.reason;loadIssue=normal.issue;duckUntil=normal.duck;
    hand=reviewSession73=null;display=[];displayTargets=[];
  }
  function jump(id){
    var q=reviewStart73(id);
    if(!q||!validStory(q)){message(L('Scena non disponibile','Scene unavailable'));return;}
    ['lang','fast','music','mix','assist','still6','guida'].forEach(function(k){q[k]=S[k];});
    S=q;hand=null;duckUntil=0;
    reviewSession73.chapter=null;reviewSession73.until=0;
    play();
  }
  function edit(pin){
    var r=reviewSession73,c=reviewDiary73.context(pin,display);
    r.draft=c;r.pin=false;
    try{if(reviewEditor73(c.title,c.subtitle,'',S.lang)===true)return;}catch(e){}
    r.draft=null;message(L('Editor non disponibile','Editor unavailable'));
  }
  function submit(text){
    var r=reviewSession73;
    if(!r||!r.draft||!reviewDiary73.append(r.draft.body,text))return false;
    r.draft=null;r.notes=reviewDiary73.count();
    message(L('Commento salvato','Comment saved')+'   ·   '+r.notes);
    return true;
  }
  function emit(action){
    if(confirming){
      if(action==='enable')enable();else confirming=false;
      return;
    }
    var r=reviewSession73;
    if(!r)return;
    if(action.startsWith('ch-')){
      var ch=Number(action.slice(3)),list=ids.filter(function(id){return scenes[id].ch===ch;});
      if(list.length===1)jump(list[0]);else r.chapter=ch;
    }else if(action.startsWith('scene-'))jump(action.slice(6));
    else if(action==='back')r.chapter=null;
    else if(action==='continue'){r.until=0;play();}
    else if(action==='note')edit(null);
    else if(action==='pin'){r.pin=true;r.until=0;}
    else if(action==='unpin')r.pin=false;
    else if(action==='home'){
      save();hand=null;U=session();r.chapter=null;r.until=0;r.notes=reviewDiary73.count();
    }else if(action==='off')disable();
    else if(action==='export'){
      r.notes=reviewDiary73.count();
      if(!r.notes)message(L('Nessun commento','No comments yet'));
      else if(!reviewDiary73.download())message(L('Esportazione non riuscita','Export failed'));
    }
  }
  function button(id,label,x,y,w,h,active){
    ribbon('r73-'+id,label,x,y,w,h,active);
  }
  function confirm(){
    targets=[];
    box(0,0,1500,1000,0,'#03111aca');
    box(215,217,1070,566,24,'#0b2132',gold,2);
    emblem(750,271,122);
    txt(L('Attivare la revisione?','Enable review mode?'),750,390,56,cream,'book');
    txt(L('Puoi aprire tutti i capitoli e commentare le scene.','Open any chapter and comment on scenes.'),750,478,31,cream,'normal');
    txt(L('La partita rimane intatta. I commenti restano sul dispositivo.','Your game is safe. Comments stay on this device.'),750,533,30,'#a8d7ce','normal');
    button('cancel',L('Annulla','Cancel'),518,668,375,90);
    button('enable',L('Attiva debug','Enable debug'),965,668,389,90,true);
  }
  function index(r){
    commands=[];targets=[];
    scenePic(book.volume===1?'titolo':'titolo'+book.volume);
    box(0,0,1500,1000,0,'#051924bd');
    box(430,24,1046,952,19,'#081d2df5','#ad8a55',2);
    emblem(218,136,157);
    txt('DEBUG   ·   BETA __REVISION__',218,262,25,gold,'bold');
    txt(L('Revisione','Review'),218,333,58,cream,'book');
    txt(S.lang==='en'?book.edition:book.name,218,402,30,cream,'italic','center',380);
    line([74,466,362,466],'#c6a066',2);
    if(r.chapter!==null){
      var c=r.chapter;
      txt(tr(titles[c][0])+'   ·   '+tr(titles[c][1]),476,87,42,cream,'book','left',945);
      ids.filter(function(id){return scenes[id].ch===c;}).forEach(function(id,i){
        var y=154+i*79,p=scenes[id];
        box(465,y,976,70,9,'#133447','#436075',1.5);
        txt(('0'+(i+1)).slice(-2),496,y+35,28,gold,'bold','left',56);
        txt(p.tasks[0][1],560,y+35,29,cream,'book','left',622);
        txt(id,1398,y+35,24,'#abd9d1','normal','right',196);
        zone('r73-scene-'+id,465,y,976,70);
      });
      txt(L('Scegli una scena','Choose a scene'),218,548,30,cream,'book');
      button('back',L('Capitoli','Chapters'),218,699,345,84,true);
      return;
    }
    txt(L('Capitoli','Chapters'),472,89,46,cream,'book','left',400);
    txt(book.volume===1?L('Scegli un capitolo, poi la scena','Choose a chapter, then a scene'):
      L('Scegli dove iniziare','Choose where to start'),1436,92,27,'#abd9d1','normal','right',654);
    titles.forEach(function(a,ch){
      var col=ch<10?0:1,x=462+col*496,y=154+ch%10*79;
      box(x,y,482,70,9,'#133447','#436075',1.5);
      var edge=ch===0||ch===19;
      txt(edge?tr(a[0]):('0'+ch).slice(-2),x+18,y+35,edge?23:27,gold,'bold','left',edge?93:48);
      txt(a[1],x+(edge?123:72),y+35,28,cream,'book','left',edge?342:393);
      zone('r73-ch-'+ch,x,y,482,70);
    });
    txt(r.notes<0?L('Registro non leggibile','Diary unavailable'):L('Commenti','Comments')+'   ·   '+r.notes,
      218,536,32,'#b1e2d6','bold','center',377);
    button('export',L('Esporta log','Export log'),218,625,354,84,r.notes>0);
    button('continue',S.started?L('Riprendi','Resume'):L('Inizia','Start'),218,739,354,84);
    button('off',L('Disattiva','Disable'),218,853,354,84);
    txt(r.until>T?r.message:L('Partita di prova separata','Separate test session'),218,938,25,gold,'normal','center',392);
  }
  function scene(r){
    commands=[];targets=[];
    box(0,0,1500,1000,0,'#051421');
    draw('save');draw('move',left,0);draw('scale',scale,scale);
    draw('clip',0,0,1500,1000,0);
    Array.prototype.push.apply(commands,display);
    if(r.draft&&r.draft.pin){
      var point=r.draft.pin;
      oval(point.x,point.y,22,22,'#0615239e',gold,4);
      oval(point.x,point.y,5,5,cream);
    }
    draw('restore');
    line([0,907,1500,907],'#ae8b56',2);
    if(r.pin){
      txt(L('Tocca il dettaglio da commentare','Tap the detail you want to comment on'),54,953,34,gold,'book','left',1115);
      button('unpin',L('Annulla','Cancel'),1358,954,224,70);
      return;
    }
    displayTargets.forEach(function(t){zone(t.id,left+t.x*scale,t.y*scale,t.w*scale,t.h*scale);});
    txt('DEBUG   ·   '+tr(titles[page().ch][0]).toUpperCase(),38,940,23,gold,'bold','left',537);
    txt(r.until>T?r.message:S.id+'   /   '+(U.panel||S.room),38,973,25,'#b2e2da','normal','left',548);
    button('pin',L('Indica punto','Mark a spot'),759,954,305,70);
    button('note',L('Commenta','Comment'),1080,954,284,70,true);
    button('home',L('Titolo','Title'),1362,954,225,70);
  }
  // Review uses its own clock. Editing or choosing a point stops even a
  // timed close-up, a pending walk and speech. Leave the live clock alone.
  function clock(r,ms){
    if(r.last===null)r.time=T;
    else if(!r.draft&&!r.pin)r.time+=Math.max(0,ms-r.last);
    r.last=ms;return r.time;
  }
  var controls=[];
  frame=function(ms){
    var r=reviewSession73;
    if(!r){
      var raw=originalFrame(ms);
      if(!confirming&&!hold)return raw;
      if(confirming)confirm();
      else if(ms-hold.since>200){
        var progress=clamp((ms-hold.since)/2000,0,1);
        box(476,80,548,112,16,shade,gold,2);
        txt(progress===1?L('Rilascia per continuare','Release to continue'):L('Tieni premuto per il debug','Hold for debug'),
          750,125,30,cream,'book');
        box(511,157,478*progress,7,3,gold);
      }
    }else{
      var t=clock(r,ms);
      if(U.mode==='title'){
        tick(t);syncSound();index(r);
      }else{
        if(!r.draft&&!r.pin){
          tick(t);syncSound();paint();display=commands;displayTargets=targets;
        }
        scene(r);
      }
    }
    controls=targets.filter(function(q){return q.id.indexOf('r73-')===0;});
    return JSON.stringify(commands);
  };
  function buttonAt(x,y){
    var q=controls.find(function(target){return inside(target,x,y);});
    return q?q.id.slice(4):'';
  }
  function inScene(x,y){return x>=left&&x<=1500-left&&y>=0&&y<scale*1000;}
  event=function(type,id,x,y,ms){
    var r=reviewSession73;
    if(hold){
      if(type==='down'||type==='cancel'||Math.hypot(x-hold.x,y-hold.y)>40)hold=null;
      else if(type==='up'&&id===hold.id){
        confirming=ms-hold.since>=2000;hold=null;controls=[];
      }
      return;
    }
    if(!r&&!confirming){
      if(type==='down'&&U.mode==='title'&&!U.panel&&!hand&&
         Math.hypot(x-(book.volume===1?326:360),y-170)<88){
        hold={id:id,since:ms,x:x,y:y};return;
      }
      return originalEvent(type,id,x,y,ms);
    }
    var t=r?clock(r,ms):ms;
    if(r&&r.draft)return;
    if(sessionDown){
      var key=sessionDown.key;
      if(type==='down')sessionDown.cancelled=true;
      if(id!==sessionDown.id)return;
      if(type==='up'||type==='cancel'){
        var tap=type==='up'&&!sessionDown.cancelled&&Math.hypot(x-sessionDown.x,y-sessionDown.y)<38;
        sessionDown=null;
        if(tap&&key==='mark'&&r&&r.pin&&inScene(x,y))
          edit({x:Math.round((x-left)/scale),y:Math.round(y/scale)});
        else if(tap&&key&&key===buttonAt(x,y)){controls=[];emit(key);}
      }
      return;
    }
    if(type==='down'&&!hand){
      var action=buttonAt(x,y);
      if(action||confirming||r.pin||U.mode==='title'||!inScene(x,y)){
        sessionDown={id:id,x:x,y:y,key:r&&r.pin&&inScene(x,y)?'mark':action};
        return;
      }
    }
    if(!r||U.mode==='title'||r.pin)return;
    originalEvent(type,id,(x-left)/scale,y/scale,t);
    if(U.mode==='title'){r.notes=reviewDiary73.count();r.chapter=null;r.until=0;}
  };
  return {submit:submit};
})();
function reviewSubmit73(text){return reviewControls73.submit(text);}
function reviewCancel73(){if(reviewSession73)reviewSession73.draft=null;}
