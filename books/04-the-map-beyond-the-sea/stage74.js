// The map beyond the sea · Book IV. All crops refer to this book's paintings.
// Show one receipt at a time as it turns, including in an interrupted inquiry.
props.seme74=['indizi74',132,449,147,107];
props.cera74=['indizi74',475,419,189,170];
function receipts74(seen,interactive){
 var x=interactive?53:115,y=interactive?256:88,w=interactive?850:1270,h=w*.443;
 draw('img','indizi74',x,y,w,h,4,345,760,333);
 [0,1].forEach(function(i){
  var cx=x+w*(i ? .744 : .262),shown=seen&(1<<i);
  if(shown){
   // The plain reverse of the sheet carries the signature. Keep the token
   // against its own document to preserve left/right even on an early reload.
   draw('img','tools',cx-w*.206,y+4,w*.412,h-8,62,28,215,242);
   icon(i?'cera74':'seme74',cx,y+h*.455,w*.136);
   txt('I S A A K',cx,y+h*.728,w*.043,'#6b3017','italic','center',w*.284);
  }
  txt(i?caseL('Foglio','Sheet'):caseL('Fibbia','Buckle'),cx,y+h*.179,w*.035,ink,'book','center',w*.285);
  if(interactive)zone('t6:'+(i?'wax':'seed'),cx-w*.207,y+4,w*.414,h-8);
 });
}
// Draw the same nail positions in the trial, Yue's explanation and the knife cut.
function shelf74(board){
 var x=board?247:0,y=board?247:47,w=board?1006:1500,h=w*.437;
 draw('img','indizi74',x,y,w,h,4,3,760,333);
 var nails=[[.159,.363],[.498,.363],[.876,.088]];
 if(!board||(board.seen&3)===3){
  // Cord tied at the first two nail heads, its free end extends below the third.
  var x0=x+w*.159,x1=x+w*.498,x2=x+w*.952,ny=y+h*.363;
  line([x0,ny+3,x1,ny+3,x2,ny+3],'#47301a',7);
  line([x0,ny,x1,ny,x2,ny],'#efcc86',4);
  for(var q=x0;q<x2-6;q+=11)line([q,ny-2,q+4,ny+2],'#885027',1.6);
 }
 if(board)nails.forEach(function(a,i){
  var tx=x+a[0]*w,ty=y+a[1]*h;
  if((board.seen>>i)&1)oval(tx,ty,46,31,null,cream,3);
  zone('t6:nail'+i,tx-82,Math.max(235,ty-62),164,113);
 });
}
function door74(count){
 // The two close-ups preserve the direction of the light. The pin responds
 // only to a successful blow. No frame counter changes a puzzle variable.
 if(count<3){
  draw('img','lin74',54,251,540,402,798,515,674,505);
  draw('img','indizi74',598,251,306,402,834,688,255,332);
  for(var i=0;i<3;i++){
   var y=373+i*56;
   if(i<count){
    line([720,y+3,772,y-8,750,y+9,765,y+11],'#25201c',5);
    line([722,y,772,y-11,750,y+6,764,y+8],'#f4cb99',2.4);
   }
  }
  zone('t6:pin',657,277,172,301);
 }else{
  // The door detail keeps the same side of the panel as at the first
  // two knocks, leaving all three actors visible in the storehouse.
  scenes7.view('luogo6c',[['yue',187,829,394,1],['einar',503,829,448,1,true],['yrsa',846,829,424,-1,true]]);
  draw('img','scena6_3',650,251,254,402,741,106,253,401);
  line([649,251,649,653],gold,2);
 }
 scenes7.caption(caseL('Ferro','Iron')+'   '+count+' / 3',747,617,264);
}
(function(){
 var oldScenery=scenery,sceneDraw=storyDraw6,pop=scenes.c00.setup,source=caseThreads;
 // The knife can come first. The wall needs a location, either from the
 // measured shelf or the Echo. A previously opened wall stays open in a
 // 7.3 save without inventing a memory or claiming a trial was played.
 var eligible=available,wallSetup=scenes.c07.setup,help=advice;
 available=function(a){
   if(a&&a.flag==='c07s1'&&f('c07s4'))return false;
   return eligible(a);
 };
 var locate=casePhrase('Esamina la mensola. Misura con Yue o cerca un Eco.',
   'Inspect the shelf. Measure with Yue or seek an Echo.');
 scenes.c07.setup=function(){
   wallSetup();
   if(f('c07s1')||f('c07s4'))return;
   building.forEach(function(q){
     if(q.id!=='c07s4')return;
     // Give the same response to a bare tap and a drag from the bag.
     q.need=q.entry.need;
     q.action=function(){note(tr(locate),4200);};
   });
 };
 advice=function(level){
   if(astridRoom()&&level===3&&!f('c07s1')&&!onGround('itemc07s3'))return tr(locate);
   return help(level);
 };
 trialsByStep6.c07s1.alternative='einar>'+casePhrase(
   'Con la corda di Yue vedo che il terzo chiodo è più in alto. Non ho bisogno di un Eco.',
   'Yue’s cord shows me the third nail sits higher. I don’t need an Echo.');
 // The same wax tablet is read on deck at three different points in time.
 // Draw only the lines that have been entered at the saved dialogue cursor.
 storyIcons.itemc11s0=storyIcons.itemc11s2='cera';
 function tablet(rows){
   box(0,0,1500,1000,0,'#071926');
   draw('save');draw('clip',0,0,1500,750);draw('move',0,-105);drawRoom('nave');draw('restore');
   box(0,0,1500,750,0,'#06131e72');
   icon('cera',750,375,956);
   draw('save');draw('move',750,375);draw('turn',-.082);
   var entries=[caseL('Lettera di 46 giorni fa','Letter dated 46 days ago'),
     caseL('Nessuna notizia','No news'),caseL('Vento contrario','Headwind')];
   for(var i=0;i<rows;i++){
     var y=-130+i*124;
     txt(caseL('Giorno ','Day ')+[1,8,17][i],-316,y,40,'#ffde9a','book','left',189);
     txt(entries[i],-94,y,36,cream,'italic','left',413);
   }
   draw('restore');box(0,750,1500,3,0,gold);return true;
 }
 // Close-ups last until the gesture. After the second gesture we return to
 // the desk. A chapter reload restores the exact surface, not a second map.
 function closeup(){return S.id==='c00'&&f('c00s0')&&!f('c00s2');}
 function beside(){return !f('c00s1');}
 function bedside(){draw('img','lin74',0,0,1500,1000,3,3,762,506);}
 function board(){draw('img','addio74',0,0,1500,1000,82,516,758,503);}
 scenes.c00.setup=function(){
  if(!closeup()){
   pop();if(!f('c00s0'))building=building.filter(function(q){return q.actor!=='shen';});
   return;
  }
  var a=storyData[0].steps[beside()?1:2];
  if(beside())h(a.id,a.label,920,850,405,262,interactable(a.label,a,true));
  else h(a.id,a.label,1210,873,426,236,interactable(a.label,a,true));
  var p=building[building.length-1];p.entry=a;p.overlay72=true;
 };
 scenery=function(){
  if(!closeup())return oldScenery();
  if(beside())bedside();else board();
  if(S.assist!=='classic'&&!U.talk){
    var q=places()[0];star(q.mx-43,q.my-41,15,cream);
  }
 };
 // Reopen the original line in older saves where there was no step field.
 function key(d){
  if(d.step74||d.storyKey6)return d.step74||d.storyKey6;
  var first=d.lines[0].join('>'),c=episode();
  if(c.intro.split('|')[0]===first)return S.id;
  var s=c.steps.find(function(row){return row.after.split('|')[0]===first;});
  return s&&s.flag;
 }
 function fill(src,x,y,w,h){
  box(0,0,1500,1000,0,'#071926');
  // Keep the intended aspect ratio. A medium shot gets side margins.
  var width=Math.min(1500,750*w/h),height=Math.min(750,1500*h/w);
  draw('img',src,(1500-width)/2,(750-height)/2,width,height,x,y,w,h);
  box(0,750,1500,3,0,gold);return true;
 }
 storyDraw6=function(){
  if(!U.talk)return sceneDraw();
  var d=U.talk,i=d.index,k=key(d);
  switch(k){
   case 'c00s0': if(i>0||d.lines.length===1)return fill('lin74',3,3,762,506);break;
   case 'c00s1': return fill('addio74',3,i?516:3,1018,505);
   case 'c07s1':
     if(!S.trials6||!S.trials6.c07s1||!S.trials6.c07s1.alt)break;
     box(0,0,1500,1000,0,'#071926');shelf74();return true;
   case 'c07s2':
     box(0,0,1500,1000,0,'#071926');shelf74();return true;
   case 'c07s4': return i?fill('indizi74',4,689,760,332):fill('indizi74',772,3,760,333);
   case 'c09s3':
     box(0,0,1500,1000,0,'#071926');receipts74(0,false);return true;
   case 'c10s3': return fill('lin74',771,3,762,506);
   case 'c11s0': return tablet(1);
   case 'c11s1': return tablet(2);
   case 'c11s2': case 'c11s3': return tablet(3);
   case 'c11s4': if(i>=2)return fill('lin74',3,515,762,506);break;
   case 'c12': if(i===0)return fill('lin74',3,515,762,506);break;
   case 'c13s4': if(i>0)return fill('indizi74',772,345,760,332);break;
  }
  return sceneDraw();
 };
 caseThreads=function(r,b){
  source(r,b);
  if(r.key!=='c09s1')return;
  var dy=Math.min(104,405/Math.max(b.tokens.length,b.targets.length));
  icon('seme74',245,503-dy/2,57);
  icon('cera74',245,503+dy/2,57);
 };
})();
