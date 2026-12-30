// Fixed drawings are derived from story flags. Resuming a question or skipping
// speech must never spend a second pledge or close the passage again.
Object.assign(directionData,{
 rientro14:{stage:'council',mood:'uneasy',cast:{sigurd:'grief',haldor:'firm'}},
 cortile14:{stage:'open',mood:'grief'},muro14:{stage:'near',mood:'grief'},
 cucina15:{stage:'near',mood:'uneasy'},consiglio15:directionData.pace,
 udienza15:{stage:'close',mood:'uneasy',cast:{haldor:'firm'}},
 sigurd15:{stage:'close',mood:'grief'},
 prima16:{stage:'open',mood:'alert'},infermeria16:{stage:'close',mood:'uneasy',after:{p16Scuse:'warm'}},
 parapetto16:{stage:'near',mood:'warm'},notte17:{stage:'near',mood:'uneasy'},
 fratelli17:{stage:'close',mood:'grief',after:{p17Custode:'warm'}},
 uscita18:{stage:'near',mood:'intent',after:{p18Pallore:'dread'}},
 conti18:{stage:'close',mood:'uneasy'}
});
// On the first two lines only Sigurd has crossed. Before the start there
// are no wet tracks. Keep the rope in place through all three close-ups.
// Use older timber from the next segment, not the new boards seen later.
function intactSpan72(crossed){
 if(!crossed)draw('img','pontile72',490,419,167,47,502,431,171,47);
 draw('img','pontile72',728,484,150,40,746,501,154,41);
 draw('img','passerella',734,419,162,76,1013,429,166,78);
}
// Rocks, bow, trail. The same three points are used by the paper and
// the line from the selected witness, so the drawings match the evidence.
var inletPoints72=[[680,440],[720,407],[790,439]];
function deckPosts72(){
 [663,907].forEach(function(px){
   oval(px,449,21,6,'#25160e99');
   draw('img','pontile72',px-10,307,22,143,307,227,21,142);
   line([px-11,450,px-11,307,px+12,307,px+12,450],'#372112',2);
 });
}
function cordon72(){
 deckPosts72();
 function height(x){return 328+21*(1-Math.pow((x-785)/122,2));}
 var curve=[];
 for(var x=663;x<907;x+=4)curve.push(x,height(x));
 curve.push(907,328);
 line(curve,'#321b12',13);line(curve,'#8e653c',10);
 for(var x=663;x<907;x+=5){
   var y=height(x);
   line([x-2,y+2,x+2,y-3],'#dec086',3);
 }
 [663,907].forEach(function(px){
   for(var j=-1;j<2;j++){
    var y=328+j*6;
    line([px-13,y-2,px+13,y+1],'#492b1c',7);
    line([px-13,y-3,px+13,y],'#d3a66d',3);
   }
 });
}
function pact6Paint(){
 if(page().ch<14||S.walk6)return;
 var id=S.id,t=U.perform||0;
 if(id==='rientro14'&&U.talk&&U.talk.p14Arm){
  // The father's hand comes to rest before Sigurd leaves.
   var reach=S.still6?1:cueEase(t-U.talk.p14Arm.at,0,620);
   line([1340,514,1295,557-54*reach,1284-57*reach,622-105*reach],'#332629',37);
   line([1340,511,1295,554-54*reach,1284-57*reach,619-105*reach],'#614636',27);
   oval(1284-57*reach,621-105*reach,22,12,'#cf9664','#573326',3);
 }
 if(id==='cucina15')icon('filo',1012,489,76);
 if((id==='pace'||id==='consiglio15')&&f('mandato')){
  // The papers rest on the table already painted beside the hearth.
  oval(602,506,46,6,'#2813059c');
  icon('rapporto',602,475,88);
 }
 if(id==='deposizioni15'){
  // The unmarked section of the letter supplies the parchment grain.
  poly([648,385,812,393,827,455,634,461],'#af7840','#634022',3);
  for(var j=0;j<10;j++)draw('img','oggetti',649-j*1.35,390+j*6.6,161+j*2.7,7.3,1190,451+j*4,160,4.35);
  line([651,453,664,445,670,434,680,431,681,422,697,418,711,400,733,401,755,417,767,416,780,425,807,421],'#385e66',3);
  line([710,408,718,414,727,410,730,404],'#583a24',2);
  line([771,438,781,443,790,438,807,441],'#805336',2);
  [[720,416],[707,438],[738,427],[755,440]].forEach(function(v,i){
   oval(v[0],v[1],4,4,i===2?'#923924':'#34455c');
  });
  if(f('p15Vista'))line([709,439,720,416,745,428],'#6b3328',3);
 }
 if(id==='prima16')intactSpan72(false);
 if(id==='parapetto16'&&f('p16Asse')){
  // The posts belong to the repaired deck. Sample the wood itself rather
  // than drawing another horizontal floor over the replacement boards.
  deckPosts72();
  box(637,336,297,44,2,'#302015');
  draw('img','archivio',637,333,297,42,686,397,183,38);
  line([637,335,934,335],'#f6d29d',2);
  if(f('ripara'))[663,907].forEach(function(px){
   oval(px,354,7,7,'#322727','#cfb392',1.5);
   oval(px-2,352,2,2,'#ebd3a9');
  });
 }
 if(id==='corsa'){
  // The older tracks are painted into the wood. Lay the smaller wet
  // print across the first heel, using a close crop of the same imprint.
  draw('save');draw('move',526,450);draw('turn',.63);
  draw('clip',-15,-7,30,14,7);
  draw('img','passerella',-15,-7,30,14,529,451,45,19);
  draw('restore');
 }
 if(id==='notte17')icon('fardello',1092,385,78);
 if(id==='patto'){
  // Reuse the four actual tokens from the oath illustration. The next
  // frame shows these very same details as Einar places the fifth token.
  var pledges=[
    ['p17Dado',620,499,661,820,38,38,42],
    ['p17Spilla',693,499,687,855,76,55,61],
    ['p17Carbone',769,499,870,841,64,43,59],
    ['p17Moneta',841,499,817,865,60,37,48]
  ];
  pledges.forEach(function(a){
    if(!f(a[0]))return;
    var w=a[7],h=w*a[6]/a[5],x=a[1]-w/2,y=a[2]-h/2;
    oval(a[1],a[2]+h*.32,w*.55,h*.29,'#34120f77');
    draw('save');draw('clip',x,y,w,h,Math.min(w,h)*.42);
    draw('img','giuramento',x,y,w,h,a[3],a[4],a[5],a[6]);
    draw('restore');
  });
 }
 if(id==='fratelli17'){
  if(!f('p17Custode'))icon('fardello',764,492,77);
  else icon('sasso',761,492,61);
 }
 if(id==='giunto'&&f('ascolto')){
  line([890,625,909,623,920,636,917,652],'#e5d4ad',4);
  for(var i=0;i<4;i++)line([886+7*i,629,883+7*i,612-i*2],'#dac49abc',3);
 }
 if(id==='leva18'&&f('p18Leva')){
  line([765,471,808,454,820,419,837,408,844,386],'#2a1812',4);
  line([766,473,810,456,822,421,839,410,846,388],'#eacda4',1.8);
  if(f('p18Scheggia')&&!f('p18Ciotola')){
   for(var j=0;j<7;j++){
    var u=681+(47*j)%182,v=834+13*(j%3);
    poly([u,v,u+7,v-13,u+20,v-12,u+30,v+4,u+14,v+7],j%2?'#a48160':'#73604c','#2b1f1b',2);
    line([u,v,u+7,v-13,u+21,v-12],'#f5d9a8',2);
   }
  }
 }
 if(id==='crollo18'){
  // The camera holds on the arch. Falling dust runs once, on a saveable
  // performance clock, then the open passage remains available to inspect.
  if(t<3500){
   draw('save');draw('alpha',1-cueEase(t,1400,3500));
   for(var p=0;p<55;p++){
    var sec=Math.max(0,t-(61*p)%760)/1000;
    var dx=634+((p*73)%321)-sec*(41+p%30),dy=201+(p*159)%401+193*sec*sec;
    if(dy<864)oval(dx,dy,2+p%4,2+p%3,p%3?'#ffe5b6b0':'#b99b6fbe');
   }
   draw('restore');
  }
  if(f('p18Luce'))poly([1033,821,651,602,822,563],'#ffc77023');
 }
 if(id==='eco18'){
  box(0,0,1500,1000,0,'#1b26403b');
  if(f('p18Dolore'))box(0,0,1500,1000,0,'#611d1c37');
 }
 if(id==='nome'){
  // The four upright shadows are joined by a shorter one, Einar seated.
  [361,517,691,874,1021].forEach(function(x,j){
   var y=j===2?461:274+26*Math.sin(j),w=j===2?88:68;
   oval(x,y,38,47,'#1817255e');
   poly([x-32,y+39,x-65,y+57,x-w,619,x+w,619,x+54,y+57,x+32,y+39],'#1817255e');
  });
 }
 if(id==='uscita18'){
  poly([493,675,499,408,509,347,537,297,577,247,632,217,698,197,753,193,835,209,883,239,911,284,932,355,941,428,942,675],'#0b1118','#141113',8);
  // Window into the same stairwell as the collapse, without the falling
  // stones. Narrow bands follow the keystone and the shoulder of the arch.
  for(var s=0;s<18;s++){
   var y0=198+12*s;
   var half=Math.floor(212*Math.sqrt(1-Math.pow((17.5-s)/18,2)));
   var span=Math.floor(half*166/424);
   draw('img','crollo',718-half,y0,2*half,13,397-span,80+s*6,2*span,6);
  }
  draw('img','crollo',506,414,424,241,314,188,166,118);
  draw('img','crollo',506,655,424,71,314,384,166,58);
  box(506,416,424,310,0,'#05132451');
  for(var j0=0;j0<5;j0++)line([509+j0*3,415,509+j0*3,723-j0*3],'#0b111859',5);
  for(var k0=0;k0<5;k0++)line([928-k0*3,415,928-k0*3,723-k0*3],'#0b111859',5);
 }
 if(id==='conti18')icon('rapporto',751,431,119);
 if(id==='scrivano'&&!f('cancella')){
  if(f('p19Sigurd'))line([727,436,792,430],'#552f24',3);
  if(f('p19Metallo'))line([723,451,788,446],'#552f24',f('p19Omette')?10:3);
 }
}
