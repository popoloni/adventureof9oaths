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
  // The deposition table sits in the gap between Svan and Aila.
  box(622,536,17,159,3,'#402418','#291916',3);
  box(734,536,17,159,3,'#402418','#291916',3);
  poly([587,528,609,465,754,465,780,528,780,542,587,542],'#9c6336','#352319',4);
  line([587,530,779,530],'#563420',5);
  line([601,514,774,514],'#6c432b',2);
  icon('rapporto',683,489,96);
 }
 if(id==='deposizioni15'){
  icon('rapporto',485,392,115);icon('lettera',1364,478,116);
  poly([648,385,812,393,827,455,634,461],'#e9c182','#634022',3);
  line([651,453,671,437,673,423,708,400,731,400,764,421,808,425],'#467687',5);
  [[720,416],[707,438],[738,427],[755,440]].forEach(function(v,i){
   oval(v[0],v[1],5,5,i===2?'#923924':'#34455c');
  });
  if(f('p15Vista'))line([709,439,720,416,745,428],'#6b3328',3);
 }
 if(id==='prima16'||id==='parapetto16'){
  // Cover the break until Halli steps onto it, then use a cross-board.
  var x=724,y=431;
  poly([x,y,x+161,y-8,x+168,y+14,x,y+21],'#734722','#302519',3);
  line([x+3,y+3,x+159,y-5],'#dfb16e',4);
  if(f('p16Asse')){
   [x-61,x+185].forEach(function(u){line([u,y+20,u,y-118],'#36241e',24);line([u-3,y+20,u-3,y-118],'#9c7248',14);});
   box(x-81,y-103,284,42,2,'#986637','#412716',3);
   line([x-77,y-100,x+198,y-100],'#efc985',4);
   line([x-64,y-76,x+70,y-83,x+177,y-78],'#74441e',3);
   if(f('ripara'))[x-62,x+186].forEach(function(u){oval(u,y-81,6,6,'#392b28','#d0b38b',1.8);});
  }
 }
 if(id==='corsa'){
  // Two wet soles overlap. The shorter one interrupts the heel beneath.
  function sole(x,y,k,tilt,fill){
   draw('save');draw('move',x,y);draw('turn',tilt);draw('scale',k,k);
   oval(13,0,31,16,fill,'#d2d3b2cc',2.4);oval(-29,0,13,13,fill,'#d2d3b2cc',2.4);
   draw('restore');
  }
  sole(540,436,1.3,-.13,'#192e33');
  sole(517,424,.92,.6,'#4e737e');
  sole(610,443,.92,-.2,'#4e737e');
 }
 if(id==='notte17')icon('fardello',1092,385,78);
 if(id==='patto'){
  if(f('p17Dado')){
   oval(595,508,28,8,'#3b1516a0');
   box(572,469,39,39,6,'#e7c181','#3e2315',3);
   poly([573,474,585,462,618,464,610,475],'#fff4c9','#51301b',2);
   poly([611,475,618,464,620,496,610,506],'#ba8951','#51301b',2);
   [[581,482],[592,490],[601,498],[594,468]].forEach(function(p){oval(p[0],p[1],3,3,'#39241c');});
  }
  if(f('p17Spilla')){
   oval(680,499,29,17,'#50251c','#472618',6);
   oval(680,497,27,15,null,'#efbf5e',6);
   line([644,515,707,480],'#6e391c',7);line([644,513,707,478],'#f4cc84',4);
  }
  if(f('p17Carbone')){
   line([728,487,779,506],'#371617',16);line([728,484,779,503],'#16151a',14);line([730,480,778,498],'#625351',4);
  }
  if(f('p17Moneta')){
   oval(855,498,25,14,'#968c74','#432b1d',3);
   oval(855,494,25,14,'#c7c5b7','#ece6c5',3);oval(855,494,18,8,null,'#827664',2);
   line([849,496,855,490,861,496],'#817363',3);
  }
  if(f('pegno'))icon('sasso',916,498,51);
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
