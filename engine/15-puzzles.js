// Fieldwork callbacks; each board registers its scene, constraints and controls.
var puzzleBoards={};
function openPuzzle(){
  var p=S.puzzles&&S.puzzles[U.puzzle];
  return p&&p.open&&p.scene===S.id?p:null;
}
function puzzleStart(q,k){
  if(!q||U.talk||U.choices||U.panel||U.mode!=='play')return false;
  var key=Object.keys(puzzleBoards).find(function(name){
    var board=puzzleBoards[name];
    return book.volume===board.volume&&board.scene===S.id&&board.canStart(q,k||'');
  });
  if(!key)return false;
  if(!S.puzzles)S.puzzles={};
  var p=S.puzzles[key];
  if(p&&p.done)return false;
  if(!p)p=S.puzzles[key]={scene:S.id,spot:q.id,item:k||'',data:{},open:false,done:false};
  U.puzzle=key;p.open=true;
  panel('puzzle');save();
  return true;
}
function restorePuzzle(){
  if(!S.puzzles||U.mode!=='play')return;
  var key=Object.keys(S.puzzles).find(function(name){return S.puzzles[name].open;});
  if(key){U.puzzle=key;panel('puzzle');}
}
function validPuzzles(q){
  var boards=q.puzzles,active=0;
  if(!boards||typeof boards!=='object'||Array.isArray(boards))return false;
  return Object.keys(boards).every(function(key){
    if(!Object.prototype.hasOwnProperty.call(puzzleBoards,key))return false;
    var b=puzzleBoards[key],p=boards[key];
    return b.volume===book.volume&&p&&p.scene===b.scene&&p.spot===b.spot&&
      typeof p.item==='string'&&typeof p.done==='boolean'&&typeof p.open==='boolean'&&
      p.data&&typeof p.data==='object'&&!Array.isArray(p.data)&&
      (!p.open||(!p.done&&++active===1&&q.id===p.scene&&!q.talk&&!q.won))&&b.valid(p.data);
  });
}
function paintPuzzle(){fieldwork.paint();}
function puzzleClick(id){fieldwork.tap(id);}
function puzzleDrag(from,to,gesture){fieldwork.drag(from,to,gesture);}

var fieldwork=(function(){
  var sea='#164553',pale='#fff3d4',rust='#94391e',green='#125447',water='#86babc';
  var controls={},P,D,board;
  var towns=[330,613,877,1060],spoonSpan=towns[1]-towns[0];
  function l(it,en){return S.lang==='en'?en:it;}
  function register(key,volume,scene,spot,title,drawBoard,allowed,rule){
    puzzleBoards[key]={
      scene:scene,spot:spot,volume:volume,title:title,draw:drawBoard,
      canStart:function(q,k){
        if(q.id!==spot||k!==(q.need||'')||(k&&!has(k)))return false;
        if(volume===1)return rule(k);
        var step=currentStep();
        return step&&step.id===q.id&&!f(step.flag)&&(step.need||'')===k;
      },
      valid:function(d){
        return Object.keys(d).every(function(k){
          var v=d[k];
          if(k==='hold')return typeof v==='string'&&/^[a-z0-9]{0,15}$/.test(v);
          return Object.prototype.hasOwnProperty.call(allowed,k)&&Number.isInteger(v)&&v>=0&&v<=allowed[k];
        });
      }
    };
  }
  function feedback(it,en){U.pzFeedback=[it,en];}
  function caption(it,en){txt(en?l(it,en):it,750,220,30,ink,'book','center',1098);}
  function tag(label,x,y,w,c){txt(label,x,y,28,c||ink,'bold','center',w);}
  function control(id,x,y,w,h,fn,kind,label){
    zone('pz:'+id,x-w/2,y-h/2,w,h);
    controls['pz:'+id]={run:fn,kind:kind,label:label,cx:x,cy:y};
  }
  function button(id,label,x,y,w,fn,hot){
    ribbon('pz:'+id,label,x,y,w,72,!!hot);
    controls['pz:'+id]={run:fn};
  }
  function source(id,label,x,y,w,h){
    control(id,x,y,w,h,function(){D.hold=D.hold===id?'':id;},'source',label);
    if(D.hold===id||hand&&hand.start==='pz:'+id&&!hand.multi)
      box(x-w/2,y-h/2,w,h,15,'#ffec913a','#e2a62c',5);
  }
  function sink(id,x,y,w,h,fn){
    control(id,x,y,w,h,function(){
      if(!D.hold||!controls['pz:'+D.hold]||controls['pz:'+D.hold].kind!=='source'){D.hold='';feedback('Scegli prima un oggetto, poi il punto in cui posarlo.','Choose an object first, then its destination.');return;}
      fn(D.hold);D.hold='';
    },'sink');
  }
  function bind(){
    P=openPuzzle();
    if(!P)return false;
    D=P.data;board=puzzleBoards[U.puzzle];return true;
  }
  function close(){
    P.open=false;U.pzFeedback=null;U.puzzle='';
    panel('');
  }
  function complete(){
    var target=resumeSpot(P.spot),item=P.item;
    if(!target||!board.canStart(target,item)){close();save();return;}
    P.done=true;close();act(target,item);
  }
  // A pair can be lifted by either handle or in the middle. Honour both the
  // fingertip and the actual left spoon at release, exactly as in the preview.
  function pairPosition(h,underFinger){
    var left=towns[0]+h.x-h.x0,top=399+h.y-h.y0;
    var aligned=underFinger==='pz:town2'||at(left,top)==='pz:town2';
    return aligned?{x:towns[2],y:399,snap:true}:{x:left,y:top,snap:false};
  }
  function paint(){
    if(!bind())return;
    controls={};
    paper();
    txt(l.apply(null,board.title),750,158,43,rust,'italic','center',930);
    box(186,261,1128,435,16,'#f3e7c9','#ad844e',3);
    var result=board.draw();
    var msg=U.pzFeedback?l.apply(null,U.pzFeedback):result[1];
    wrap(msg,73).slice(0,2).forEach(function(t,j){
      txt(t,750,722+j*31,27,U.pzFeedback?rust:green,'bold','center',1110);
    });
    button('reset',l('Riprova','Reset'),349,821,284,function(){
      P.data={};
    });
    button('pause',l('Pausa','Pause'),751,821,278,function(){panel('menu','puzzle');});
    if(result[0])button('continue',l('Continua','Continue'),1149,821,300,complete,true);
    else tag(l('In corso','In progress'),1149,821,280,'#705335');
    if(hand&&hand.moved&&!hand.multi){
      var c=controls[hand.start];
      if(c&&c.kind==='source'){
        if(hand.start==='pz:pair'){
          var pair=pairPosition(hand,at(hand.x,hand.y)),left=pair.x,top=pair.y;
          spoon(left,top);spoon(left+spoonSpan,top);
          line([left,top+92,left+spoonSpan,top+92],ink,5);
          return;
        }
        if(/^pz:spoon/.test(hand.start)){spoon(hand.x,hand.y);return;}
        if(hand.start==='pz:boat'){boat(hand.x,hand.y);return;}
        if(hand.start==='pz:copy'){impression(hand.x,hand.y,true,true);return;}
        line([c.cx,c.cy,hand.x,hand.y],'#6b4525a1',4);
        oval(hand.x,hand.y,25,25,'#f7ca6a',ink,3);
        badge(hand.x,hand.y-71,c.label,480);
      }
    }
  }
  function tap(id){
    if(!bind())return;
    U.pzFeedback=null;
    if(id==='back')close();
    else if(controls[id])controls[id].run();
    else return;
    if(U.panel==='puzzle'||id==='back'||id==='pz:pause')save();
  }
  function drag(from,to,gesture){
    if(!bind())return;
    if(from==='pz:pair'&&gesture&&pairPosition(gesture,to).snap)to='pz:town2';
    var a=controls[from],b=controls[to];
    if(!a||a.kind!=='source')return;
    if(!b||b.kind!=='sink'){
      feedback('Posa l’oggetto sul segno. Puoi usare due tocchi.','Place the object on a marker. Two taps work too.');return;
    }
    D.hold=from.slice(3);tap(to);
  }
  function boat(x,y){
    poly([x-47,y+5,x-30,y+27,x+32,y+27,x+48,y+5],'#a45131',pale,3);
    line([x,y-50,x,y+5],gold,5);
    poly([x+3,y-51,x+32,y-4,x+3,y-4],pale);
  }
  function rock(x,y){
    poly([x-48,y,x-30,y-31,x-8,y-57,x+21,y-40,x+37,y-15,x+45,y],'#5a5548','#cebea0',3);
    line([x-50,y+7,x-32,y+12,x+11,y+9,x+42,y+12],pale,3);
  }
  function foam(x,y,drift){
    for(var i=0;i<5;i++){
      var a=x+(i*58+T*.046*drift)%290;
      line([a,y,a+7,y-5,a+17,y,a+28,y-4],pale,4);
    }
    line([x-10,y+30,x+drift*62+38,y+30],water,4);
    if(drift)poly([x+drift*62+50,y+30,x+drift*62+32,y+19,x+drift*62+32,y+41],water);
  }
  function tide(){
    caption('Dalla barca traccia la rotta verso una delle tre direzioni.','Plot a course from the boat to one of the three headings.');
    var offsets=[-1,0,1],current=1,target=750;
    box(208,278,1084,398,13,sea);
    rock(652,432);rock(843,433);
    tag(l('Baia','Bay'),750,412,109,pale);
    ['west','north','east'].forEach(function(id,i){
      var x=target+offsets[i]*230;
      box(x-94,294,188,75,18,D.trial===i?gold:'#103142',pale,2);
      tag([l('Nord-ovest','Northwest'),l('Nord','North'),l('Nord-est','Northeast')][i],x,331,178,D.trial===i?ink:pale);
      sink(id,x,332,210,106,function(){D.trial=i;});
    });
    var answer=D.trial!==undefined,landing=answer?target+(offsets[D.trial]+current)*230:null,ok=landing===target;
    if(answer){
      line([750,586,750+offsets[D.trial]*110,488,landing,428],ok?'#94efb9':gold,5);
      oval(landing,428,12,12,ok?'#94efb9':gold);
    }
    oval(305,516,14,17,'#dd654b',pale,3);line([305,514,305,469],pale,4);
    poly([305,468,354,475,305,487],'#fa734d');
    foam(330,521,current);
    tag(l('Boa fissa','Fixed buoy'),307,579,175,pale);
    boat(750,601);source('boat',l('Barca','Boat'),750,601,156,132);
    tag(l('Schiuma verso est','Foam moves east'),1085,605,352,pale);
    return [ok,ok?l('La deriva riporta la prua fra gli scogli. Avvisa Aila.','The drift brings the bow between the rocks. Tell Aila.'):
      answer?l('Il punto d’arrivo cade a est della baia. Prova un’altra rotta.','You land east of the bay. Try a different course.'):
      l('La baia è a nord. La schiuma passa accanto alla boa e corre a est.','The bay lies north. Foam flows east past the buoy.')];
  }
  register('drift',1,'prova','remo',['La prova delle maree','The tide trial'],tide,{trial:2},
    function(){return f('p6costa')&&f('p6acqua')&&f('p6varo')&&!f('p6rotta');});
  function wall(interior){
    var length=interior?5:8,x=296,step=95,y=484;
    caption('Tendi la corda dal perno al punto in cui finisce il muro.','Stretch the rope from the peg to the end of the wall.');
    tag(interior?l('Dentro','Inside'):l('Fuori','Outside'),400,315,265,rust);
    if(interior)tag(l('Filo rosso al nodo esterno','Red thread at the outside knot'),1002,315,551,rust);
    for(var i=0;i<length;i++){
      for(var j=0;j<2;j++){
        box(x+i*step,361+j*53,step-1,52,5,(i+j)%3?'#ae9b7e':'#c3af8b','#806e54',2);
        line([x+i*step+20,379+j*53,x+i*step+48,373+j*53],'#ffffff50',3);
      }
    }
    line([x+length*step,350,x+length*step,476],rust,5);
    var width=step*(D.knot||0);
    line([x,y,x+step*9,y],'#96784f',3);
    line([x,y,x+width,y],rust,8);
    for(var k=1;k<=9;k++){
      var xx=x+k*step;
      oval(xx,y,11,12,D.knot===k?rust:'#c79341',ink,2);
      if(interior&&k===8)line([xx-9,467,xx+9,504,xx+22,521],'#c43e29',6);
      tag(String(k),xx,551,55);
      sink('k'+k,xx,518,94,134,function(n){return function(){D.knot=n;};}(k));
    }
    for(var a=0;a<3;a++)oval(x,y+5,35-a*7,41-a*8,null,'#754621',5);
    source('rope',l('Corda','Rope'),x,y,93,136);
    tag(l('Perno','Peg'),x,608,152,rust);
    if(D.knot)tag(l('Nodi misurati','Knots measured')+'   '+D.knot,750,620,592,green);
    var ok=D.knot===length;
    return [ok,!D.knot?l('Trascina la corda oppure tocca il perno e poi il nodo.','Drag the rope or tap the peg, then a knot.'):
      ok?(interior?l('Il filo rosso supera il bordo di tre nodi.','The red thread falls three knots beyond the edge.'):l('Fissa un filo sull’ultimo nodo.','Tie a thread to the last knot.')):
      D.knot<length?l('Ci sono ancora pietre oltre il nodo.','There is still masonry past the knot.'):l('Il nodo supera il bordo del muro.','The knot is past the end of the wall.')];
  }
  register('outer',1,'fuori','ovest',['La corda di Otryg','Otryg’s rope'],function(){return wall(false);},{knot:9},
    function(k){return k==='corda'&&!f('esterno');});
  register('inner',1,'giunto','arco',['La misura interna','The inner wall'],function(){return wall(true);},{knot:9},
    function(k){return k==='misura'&&!f('spessore');});
  function stone(){
    caption('Batti su due pietre o più. Indica dove senti il vuoto.','Knock on at least two stones. Mark the hollow one.');
    var hollow=7,heard=D.heard||0,compared=!!(heard&(heard-1));
    for(var i=0;i<8;i++){
      var x=372+i%4*252,y=i<4?368:503,tested=heard&(1<<i);
      box(x-121,y-60,242,121,15,i%3?'#968870':'#a89675',D.last===i?rust:'#665b4b',D.last===i?6:3);
      if(tested){
        var rings=i===hollow?3:1;
        for(var r=1;r<=rings;r++)oval(x,y-13,r*21,r*10,null,pale,3);
        tag(rings===3?l('Lunga eco','Long echo'):l('Secco','Short knock'),x,y+34,215,pale);
      }else{
        line([x-91,y-28,x-59,y-35,x-24,y-25],'#d2be9c',4);
        tag(String(i+1),x,y+5,88,ink);
      }
      control('cell'+i,x,y,242,121,function(n){return function(){
        D.heard=(D.heard||0)|(1<<n);D.last=n;delete D.choice;
        if(typeof soundCue==='function')soundCue(n===hollow?'hollow':'stone');
      };}(i));
    }
    if(compared)button('mark',l('Indica questa pietra','Mark this stone'),750,628,491,function(){D.choice=D.last;});
    var ok=compared&&D.choice===hollow;
    return [ok,ok?l('Le onde si allargano dietro la pietra. Qui c’è spazio.','The vibrations spread behind the stone. There is a gap here.'):
      D.choice!==undefined?l('Un colpo breve. Confronta gli anelli su un’altra pietra.','A short knock. Compare the rings on another stone.'):
      l('Ogni anello segna un ritorno del suono. Resta visibile anche senza audio.','Each ring marks a returning echo. The marks remain visible without sound.')];
  }
  register('stone',1,'giunto','yrsa',['Dietro le pietre','Behind the stones'],stone,{heard:255,last:7,choice:7},
    function(){return f('spessore')&&!f('ascolto');});
  function race(){
    var phase=D.phase||0,drift=[2,1,0][phase],arrival=766+drift*147;
    caption('Ogni attesa avanza di una fase. Vira quando vuoi.','Each wait advances one phase. Choose when to turn.');
    box(210,282,1080,299,14,sea);
    tag([l('1   Cresta','1   Crest'),l('2   Discesa','2   Falling'),l('3   Cavo','3   Trough')][phase],415,331,347,pale);
    rock(464,472);foam(522,430,drift);
    var level=508-26*drift;
    line([325,level,382,level-7,451,level+4,518,level,569,level+5],water,3);
    line([816,329,816,405],gold,9);
    poly([816,327,876,342,816,356],'#d8633d');
    tag(l('Palo','Post'),928,332,108,pale);
    if(D.turn){
      line([766,512,766+drift*15,460,arrival,387],drift?gold:'#a9f3c7',6);
      boat(arrival,389);
    }else boat(766,529);
    tag([l('Forte spinta a est','Strong eastward push'),l('Spinta più lieve','Weaker push'),l('Schiuma ferma','Foam stands still')][phase],1072,513,358,pale);
    button('wait',l('Aspetta','Wait'),544,635,320,function(){D.phase=(phase+1)%3;delete D.turn;});
    button('turn',l('Vira','Turn'),956,635,320,function(){D.turn=1;});
    return [D.turn&&!drift,D.turn?(drift?l('La barca ha superato il palo. Attendi e riprova.','The boat overshot the post. Wait and try again.'):l('La prua passa a filo del palo. Dai il segnale a Sigurd.','The bow clears the post. Signal Sigurd.')):
      l('La schiuma si sposta verso est, poi si ferma. Puoi rivedere il ciclo.','The foam drifts east and then stops. You can repeat the cycle.')];
  }
  register('race',2,'c01','c01s1',['La regata','The race'],race,{phase:2,turn:1});
  function cipher(){
    var ok=D.site===1;
    if(!D.north){
      caption('Conta le parole fra i due porti, poi segui la rotta di Astrid.','Count the words between ports, then follow Astrid’s course.');
      var words=l('vela|alta|M.|tre|giorni|a|M.','sail|high|M.|three|days|to|M.').split('|');
      words.forEach(function(word,i){
        var x=300+i*150,port=word==='M.';
        box(x-62,300,124,80,11,port?rust:pale,'#b49956',2);
        tag(word,x,340,110,port?pale:ink);
      });
      if(!D.count){
        tag(l('Quante fra le due M?','How many between the two Ms?'),750,443,900);
        [2,3,4].forEach(function(n,i){
          button('n'+n,String(n),480+i*270,537,216,function(){
            if(n===words.lastIndexOf('M.')-words.indexOf('M.')-1)D.count=n;
            else feedback('Non contare le due M.','Leave out the two Ms.');
          });
        });
        tag(l('Il carbone segna la rotta verso la stella polare.','The charcoal marks a course towards the North Star.'),750,640,1030,rust);
      }else{
        tag(l('Tre parole. Quale riga segue la stella polare?','Three words. Which row follows the North Star?'),750,437,1020);
        button('south',l('Sud','South')+'    3  →  S',499,555,399,function(){
          feedback('La stella polare rimarrebbe a poppa.','The North Star would be astern.');
        });
        button('north',l('Nord','North')+'    3  →  N',994,555,399,function(){D.north=1;});
      }
    }else{
      caption('«Tre strade morte. Acqua che non arriva al mare». Segna il tumulo.','“Three dead roads. Water that never reaches the sea.” Mark the mound.');
      [0,1].forEach(function(i){
        var x=391+i*720;
        box(x-151,306,302,320,18,'#d7cba3','#996c3c',3);
        box(x-147,554,294,68,12,sea);
        for(var j=-1;j<2;j++)line([x+j*113,342,x,435],'#8c5734',5);
        oval(x,435,31,24,'#837449',rust,3);
        line([x,446,x+51,467,x-6,489,x+12,i===0?594:514],'#1b7484',10);
        tag(i?l('Calcare','Limestone'):l('Foce','Mouth'),x,596,202,pale);
        if(D.site===i)star(x,405,30,rust);
        sink(i?'lime':'mouth',x,466,312,326,function(){D.site=i;});
      });
      star(750,430,45,rust);
      tag(l('Segno','Marker'),750,510,232);
      source('pin',l('Segno','Marker'),750,461,190,154);
    }
    return [ok,ok?l('Nel calcare il ruscello sparisce prima della costa.','The stream sinks into limestone before the coast.'):
      D.site===0?l('Qui il ruscello raggiunge la baia. Cerca l’altra traccia.','Here the brook enters the bay. Check the other trail.'):
      D.north?l('A sinistra il ruscello entra nella baia. A destra si interrompe nel calcare.','The left brook enters the bay. The right one stops in limestone.'):
      l('Due M segnano i porti. Il tratto di carbone va verso la stella polare.','The two Ms mark ports. The charcoal line points towards the North Star.')];
  }
  register('cipher',3,'c09','c09s3',['Il cifrario di Astrid','Astrid’s cipher'],cipher,{count:3,north:1,site:1});
  function spoon(x,y){
    line([x+3,y+8,x+3,y+102],'#55341e',13);
    line([x,y+8,x,y+98],'#c4853a',11);
    oval(x,y,21,30,'#d7a364','#6c4026',3);
    oval(x,y-2,14,20,'#955626','#eabc85',2);
  }
  function maps(){
    var cities=towns,full=D.a!==undefined&&D.b!==undefined;
    var span=spoonSpan,distance=cities[3]-cities[2];
    caption(!full?l('Posa un cucchiaio su ciascuna città della prima carta.','Put a spoon on each town on the first map.'):
      D.transfer?l('Guarda dove cade il secondo cucchiaio. Che cosa cambia?','Look where the second spoon falls. What has changed?'):
      l('Sposta la coppia sulla città A del secondo foglio.','Move the pair onto town A on the second sheet.'),'');
    for(var i=0;i<2;i++){
      var x=i?778:213;
      box(x,291,509,256,11,'#e2cb94','#80522f',3);
      poly([x+3,463,x+60,491,x+114,478,x+202,516,x+315,508,x+372,493,x+422,452,x+454,483,x+505,435,x+505,542,x+3,542],water);
      for(var j=0;j<4;j++){
        var peak=x+232+j*39;
        line([peak-21,335,peak,312-j%2*14,peak+23,335],'#92795e',4);
      }
      tag(i?'II':'I',x+44,326,68,rust);
      line([cities[i*2],399,cities[i*2+1],399],'#864529',5);
      [0,1].forEach(function(n){
        var idx=i*2+n,at=cities[idx];
        oval(at,399,20,20,rust,pale,3);
        tag(n?'B':'A',at,346,75);
        sink('town'+idx,at,405,150,155,function(id){
          if(full){
            if(id!=='pair'||idx!==2){feedback('Al primo segno deve corrispondere la stessa città.','Match the first marker to the same town.');return;}
            D.transfer=1;return;
          }
          if(idx>1){feedback('Prima prendi la misura sul foglio I.','Measure sheet I first.');return;}
          if(idx===D.a||idx===D.b){feedback('Una città per cucchiaio.','One town per spoon.');return;}
          if(id==='spoon0')D.a=idx;
          else if(id==='spoon1')D.b=idx;
        });
      });
    }
    if(!full){
      [D.a,D.b].forEach(function(at,j){
        if(at===undefined){
          var start=470+j*558;
          spoon(start,585);source('spoon'+j,l('Cucchiaio','Spoon'),start,615,155,140);
        }else spoon(cities[at],399);
      });
      tag(l('Trascina o usa due tocchi','Drag or use two taps'),750,613,365,green);
    }else{
      var left=cities[D.transfer?2:0];
      spoon(left,399);spoon(left+span,399);
      line([left,491,left+span,491],ink,4);
      if(!D.transfer){
        source('pair',l('Coppia','Pair'),left+span/2,448,span+116,143);
        tag(l('La distanza fra i cucchiai resta fissa.','The distance between the spoons stays fixed.'),750,618,860,green);
      }else{
        line([cities[3],467,left+span,467],rust,7);
        button('same',l('Stessa scala','Same scale'),512,616,412,function(){D.choice=0;});
        button('scale',l('Scala diversa','Different scale'),989,616,412,function(){D.choice=1;},D.choice===1);
      }
    }
    var ok=D.transfer&&D.choice===Number(span!==distance);
    return [ok,ok?l('Le città sono le stesse. Cambia la distanza sulla carta.','Same towns, different distances on paper.'):
      D.choice===0?l('Se fosse la stessa, anche la seconda punta coinciderebbe.','If the scale matched, the other tip would line up too.'):
      D.transfer?l('La prima punta coincide con A. La seconda supera B.','The first tip lines up with A. The other reaches past B.'):
      l('Due città su entrambi i fogli. La strada unisce A e B.','Both sheets show the same towns. The road links A and B.')];
  }
  register('maps',4,'c08','c08s3',['Le due carte di Yue','Yue’s two maps'],maps,{a:1,b:1,transfer:1,choice:1});
  function verse(){
    caption('Confronta le strofe. Porta le parole perdute sul tratto vuoto.','Compare the verses. Fit the missing words into the gap.');
    var phrases=[l('Sigurd conosce','Sigurd knows'),l('il prezzo','the cost'),l('del giorno dopo','of the next day')];
    tag(l('Yrsa','Yrsa'),351,317,251,rust);
    phrases.forEach(function(t,i){
      var x=405+i*347;
      box(x-159,354,319,87,9,sea);
      tag(t,x,397,291,pale);
      source('phrase'+i,t,x,397,319,89);
    });
    tag(l('Nel cortile','In the yard'),367,504,274,rust);
    box(244,544,1012,99,13,'#dac398');
    txt(l('«E Sigurd il prezzo','“And Sigurd the cost'),569,593,37,ink,'italic','center',545);
    box(878,552,354,84,11,D.phrase===2?green:pale,'#88602c',3);
    tag(D.phrase===undefined?'…':phrases[D.phrase],1055,593,321,D.phrase===2?pale:ink);
    tag(l('»','”'),1254,593,57);
    sink('gap',1055,593,370,116,function(id){D.phrase=Number(id.slice(-1));});
    return [D.phrase===2,D.phrase===2?l('Senza il domani, il peso di una decisione diventa un semplice conto.','Without tomorrow, the weight of a decision becomes a mere bill.'):
      D.phrase!==undefined?l('Queste parole sono ancora nella versione del cortile.','These words are still in the courtyard version.'):
      l('Nel cortile è rimasto il prezzo. Quale pensiero ha perso Sigurd?','The courtyard still sings of cost. What thought has Sigurd lost?')];
  }
  register('verse',5,'c05','c05s4',['La canzone di Yrsa','Yrsa’s song'],verse,{phrase:2});
  function council(){
    caption('Riserva un sasso per nave, uno per equipaggio da pagare e farina per oggi.','Reserve a stone per ship, one per unpaid crew and flour for today.');
    var bins=[0,0,0],placed=[];
    var labels=[l('Scorte','Supplies'),l('Paghe','Wages'),l('Famiglie','Households')];
    var needs=[l('Tre navi','Three ships'),l('Due equipaggi','Two crews'),l('Farina per oggi','Flour today')];
    ['ships','crew','homes'].forEach(function(id,i){
      var x=399+i*351;
      box(x-154,287,308,242,22,'#ddc798','#947343',3);
      tag(labels[i],x,332,292,rust);
      tag(needs[i],x,380,286);
      sink(id,x,410,323,259,function(rock){
        D[rock]=i+1;delete D.counted;
      });
    });
    for(var j=0;j<6;j++){
      var r='rock'+j,k=D[r],cx=316+j*174,cy=614;
      if(k){
        var col=k-1,t=bins[col]++;
        cx=399+col*351+(t%3-1)*88;cy=432+Math.floor(t/3)*67;
      }
      placed.push([r,cx,cy,j]);
    }
    placed.forEach(function(a){
      var x=a[1],y=a[2];
      oval(x,y+5,35,24,'#3a241985');oval(x,y,35,24,'#758485','#344047',3);
      tag(String(a[3]+1),x,y,58,pale);
      if(y===614)source(a[0],l('Sasso','Pebble'),x,y,129,109);
    });
    var total=bins.reduce(function(a,b){return a+b;},0),ok=bins[0]===3&&bins[1]===2&&bins[2]===1;
    if(total===6)button('count',l('Controlla','Check'),750,615,360,function(){D.counted=1;});
    return [ok&&D.counted,D.counted?(ok?l('Le tre navi possono partire. Le famiglie avranno farina oggi.','All three ships can sail. There will be flour today.'):
      l('Riprova. Conta le navi e gli equipaggi prima di fissare la quota.','Reset. Count the ships and crews before setting the share.')):
      l('Segna le necessità con i sei sassolini. Usa Riprova per ridistribuirli.','Use six pebbles to mark needs. Reset to redistribute.')];
  }
  register('council',5,'c08','c08s1',['Il consiglio sul grano','The grain council'],council,
    {rock0:3,rock1:3,rock2:3,rock3:3,rock4:3,rock5:3,counted:1});
  function impression(x,y,chip,translucent){
    draw('save');draw('move',x,y);
    var pts=[];
    for(var i=0;i<48;i++){
      var angle=(i-6)*Math.PI/24,r=chip&&i===0?85:121;
      pts.push(r*Math.cos(angle),r*Math.sin(angle));
    }
    poly(pts,translucent?'#aa513777':'#a34e34',translucent?sea:'#632e22',5);
    oval(0,0,89,89,null,translucent?sea:'#f1ba6b',4);
    poly([-48,-45,-11,15,0,-13,15,16,48,-45,28,44,-26,44],null,translucent?sea:'#f3bf85',7);
    star(0,-46,16,gold);
    draw('restore');
  }
  function wax(){
    caption(!D.overlay?l('Sovrapponi l’impronta della risposta a quella dell’atto.','Lay the reply’s impression over the one from the deed.'):
      l('Tocca il tratto in cui i bordi non coincidono.','Touch the point where the rims differ.'),'');
    if(!D.overlay){
      impression(490,456,true,false);impression(1002,456,false,false);
      tag(l('Risposta','Reply'),490,627,416,rust);tag(l('Atto datato','Dated deed'),1002,627,410,rust);
      source('copy',l('Impronta','Impression'),490,457,303,300);
      sink('die',1002,457,303,300,function(){D.overlay=1;});
    }else{
      impression(750,468,false,false);impression(750,468,true,true);
      for(var i=0;i<4;i++){
        var a=(i-1)*Math.PI/2-Math.PI/4,x=750+172*Math.cos(a),y=468+172*Math.sin(a);
        oval(x,y,28,28,D.edge===i?rust:sea);
        tag(String(i+1),x,y,62,pale);
        control('edge'+i,750+131*Math.cos(a),468+131*Math.sin(a),169,158,
          function(n){return function(){D.edge=n;};}(i));
      }
    }
    return [D.edge===1,D.edge===1?l('La cera ha un taglio. Chiedi al sigillaio da quando compare.','The wax has a notch. Ask the seal maker when it appeared.'):
      D.edge!==undefined?l('Qui il bordo è continuo. Cerca la tacca nella cera.','Here the rim is continuous. Find the notch in the wax.'):
      D.overlay?l('Il bordo della risposta rientra tra l’una e le due. Gli altri archi coincidono.','The reply’s edge dips between one and two o’clock. Other arcs match.'):
      l('Il disegno centrale è identico. Confronta anche i bordi.','The central emblem is the same. Compare the rims too.')];
  }
  register('wax',7,'c07','c07s3',['Impronte nella cera','Wax impressions'],wax,{overlay:1,edge:3});
  function date(){
    caption('Quale fonte può confermare la data senza dipendere dal sigillo?','Which source can date the letter independently of its seal?');
    impression(433,470,true,false);
    ['matrix','register','copy'].forEach(function(name,i){
      var labels=[l('La stessa matrice','The same die'),l('Il registro portuale','The port register'),l('Un secondo calco','Another casting')];
      button(name,labels[i],946,365+i*112,607,function(){D.choice=i;},D.choice===i);
    });
    return [D.choice===1,D.choice===1?l('Le date dei passaggi in porto si possono verificare a parte.','The dates of port calls can be checked separately.'):
      D.choice!==undefined?l('Anche questo dipende dalla stessa matrice.','This also depends on the same die.'):
      l('Torsten ricorda la grande gelata. La cera potrebbe essere stata aggiunta dopo.','Torsten recalls the great freeze. The wax could have been added later.')];
  }
  register('date',7,'c07','astrid',['La seconda fonte','A second source'],date,{choice:2});
  return {paint:paint,tap:tap,drag:drag};
})();

// Called only when a player asks for help in the journal during a board.
// The gestures are always available, regardless of help setting.
function puzzleAdvice(level){
  var clues={
    drift:[
      ['Che cosa si sposta rispetto alla boa?','What moves past the buoy?'],
      ['La baia è a nord, la deriva è verso est. Punta dal lato opposto.','The bay is north and the drift is east. Aim against it.'],
      ['Tocca la barca e poi Nord-ovest. Continua e conferma la rotta ad Aila.','Tap the boat, then Northwest. Continue and confirm the heading to Aila.']
    ],
    outer:[
      ['Cerca il limite della muratura.','Find the edge of the masonry.'],
      ['Segui il bordo rosso fino alla corda. Quale nodo gli sta sotto?','Follow the red edge down to the rope. Which knot lies underneath?'],
      ['Tocca il perno e poi il nodo 8.','Tap the peg and then knot 8.']
    ],
    inner:[
      ['Il filo rosso conserva la misura esterna.','The red thread records the outside measurement.'],
      ['Qui il muro termina prima del filo. Cerca il nodo sotto il bordo.','This wall ends short of the thread. Find the knot beneath the edge.'],
      ['Tocca il perno e il nodo 5. Mancano tre nodi. Dietro il muro c’è spazio.','Tap the peg and knot 5. Three knots are missing. There is space behind the wall.']
    ],
    stone:[
      ['Una pietra risponde diversamente dalle altre.','One stone responds differently.'],
      ['Batti anche in basso a destra. Dove vedi più anelli?','Knock at the lower right too. Which stone shows more rings?'],
      ['Tocca una pietra, poi l’ultima in basso a destra. Premi «Indica questa pietra».','Tap one stone, then the bottom-right one. Choose “Mark this stone”.']
    ],
    race:[
      ['Osserva la schiuma accanto allo scoglio.','Watch the foam beside the rock.'],
      ['Allontanati dalla cresta. Più la schiuma scorre, più la barca scarroccia.','Move away from the crest. Faster foam means more sideways drift.'],
      ['Aspetta il cavo, fase 3. Vira quando la schiuma è ferma.','Wait for the trough, phase 3. Turn while the foam stands still.']
    ],
    cipher:[
      ['Le due M sono i porti. Conta solo le parole del viaggio.','The two Ms are ports. Count only the words in between.'],
      ['La stella polare indica la direzione. Segui il ruscello su ciascuna carta.','The North Star gives the heading. Follow the brook on each map.'],
      ['Scegli 3, poi Nord. Tocca il segno e il tumulo sul calcare.','Choose 3, then North. Tap the marker and then the mound on limestone.']
    ],
    maps:[
      ['I due cucchiai servono a conservare una distanza.','The two spoons hold a distance.'],
      ['Prendi la misura da A a B sul foglio I. Fai coincidere i due punti A.','Measure A to B on sheet I. Line up the two A marks.'],
      ['Posa i cucchiai su A e B a sinistra. Tocca la coppia e poi A a destra. Scegli «Scala diversa».','Place the spoons on A and B on the left. Tap the pair, then A on the right. Choose “Different scale”.']
    ],
    verse:[
      ['Confronta quello che è rimasto nelle due versioni.','Compare what remains in both versions.'],
      ['Le voci ricordano Sigurd e il prezzo. Quando lo si pagherà?','The voices remember Sigurd and the cost. When is that cost paid?'],
      ['Tocca «del giorno dopo», poi il vuoto nella versione del cortile.','Tap “of the next day”, then the gap in the yard version.']
    ],
    council:[
      ['Conta i bisogni da coprire prima di stabilire la quota.','Count the needs to cover before setting the share.'],
      ['Il numero delle navi è diverso da quello degli equipaggi da pagare.','The number of ships differs from the number of crews owed wages.'],
      ['Metti tre sassi nelle scorte, due nelle paghe, uno nelle famiglie. Premi «Controlla».','Assign three stones to supplies, two to wages and one to households. Press “Check”.']
    ],
    wax:[
      ['I disegni centrali sembrano identici.','The central designs look identical.'],
      ['Sovrapponi le impronte e segui i bordi. Dove rientra il secondo contorno?','Overlay the impressions and follow the rims. Where does the second outline dip?'],
      ['Tocca la risposta e poi l’atto datato. Indica il tratto 2 in alto a destra.','Tap the reply and then the dated deed. Choose segment 2 at the top right.']
    ],
    date:[
      ['Che cosa può essere stato aggiunto in seguito?','What could have been added later?'],
      ['Un altro calco dipende ancora dalla medesima matrice. Cerca una data esterna.','Another cast depends on the same die. Look for an external date.'],
      ['Scegli il registro portuale. Le sue date sono indipendenti dalla cera.','Choose the port register. Its dates are independent of the wax.']
    ]
  };
  return clues[U.puzzle][clamp(level,1,3)-1][S.lang==='en'?1:0];
}
