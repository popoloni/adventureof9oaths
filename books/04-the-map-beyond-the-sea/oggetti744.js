// All crops below come from the four painted object sheets. Local outlines
// remove the table around a small object when displayed over another surface.
// Leave storyIcons intact: it also identifies an item's use in the notebook.
(function(){
 var oldIcon=icon,room=drawRoom,oldStage=scenery;
 var inventory={};
 function prop(id,i,xy){
   var xs=[],ys=[];
   xy.forEach(function(a,j){(j%2?ys:xs).push(a);});
   var l=Math.min.apply(null,xs),t=Math.min.apply(null,ys),w=Math.max.apply(null,xs)-l,h=Math.max.apply(null,ys)-t;
   var r=['oggetti_'+i+'_744',(l-2.6)*2.28,(t-2.6)*2.295,w*2.28,h*2.295];
   props[id]=r;
   inventory[id]={points:xy.map(function(v,j){return (v-(j%2?t+h/2:l+w/2))/Math.max(w,h);}),crop:r};
 }
 prop('carboneIV',0,[21,151,35,135,110,86,119,90,121,110,54,176,35,183,25,177]);
 prop('pesoIV',0,[148,113,155,96,178,81,186,72,206,70,220,83,234,91,251,109,245,162,232,178,203,186,177,181,155,170]);
 prop('cucchiaiIV',0,[278,68,281,49,294,37,310,36,322,46,325,76,315,95,314,178,332,105,334,70,346,56,362,54,373,66,375,84,352,121,345,203,338,217,329,218,324,213,322,188,317,211,307,218,299,214,297,120,278,85]);
 prop('martelloIV',1,[50,68,62,41,115,58,125,75,116,102,92,95,49,212,37,222,16,217,13,207,67,86,50,78]);
 prop('tavolettaIV',1,[137,61,208,60,277,56,284,72,288,191,281,202,213,205,130,198]);
 prop('stiloIV',1,[299,209,363,61,375,46,384,49,381,67,314,190]);
 prop('letteraIV',2,[11,75,134,68,144,186,10,191,9,114]);
 prop('fibbiaIV',2,[160,86,172,73,246,74,261,87,262,167,248,181,170,182,159,168,169,156,247,153,243,87,207,86,207,132,195,132,196,86,175,88,174,155,159,168]);
 prop('filoIV',2,[287,151,291,127,302,98,296,73,298,64,331,54,358,58,362,66,356,88,369,141,365,160,346,169,328,171,345,203,339,218,295,212,334,212,341,201,304,168,291,163]);
 prop('custodiaIV',3,[9,177,64,51,79,36,106,38,124,55,96,138,117,220,108,236,96,236,84,220,93,163,83,172,91,218,99,227,111,225,96,158,73,162,54,207,30,209,11,196]);
 prop('cartaIV',3,[131,211,139,56,197,56,236,20,256,11,267,13,243,57,256,57,265,215]);
 prop('telaIV',3,[282,55,368,52,393,182,378,201,285,203,277,190]);
 var ids={
    itemc01s1:'telaIV',itemc01s2:'telaIV',itemc03s3:'carboneIV',itemc04s1:'pesoIV',
    itemc08s2:'cucchiaiIV',itemc10s1:'letteraIV',itemc11s0:'tavolettaIV',itemc11s1:'stiloIV',itemc11s2:'tavolettaIV',
    itemc13s3:'martelloIV',itemc15s0:'filoIV',itemc16s0:'letteraIV',itemc18s1:'cartaIV'
 };
 icon=function(k,x,y,w){
   var a=inventory[ids[k]||k];if(!a)return oldIcon(k,x,y,w);
   draw('save');draw('cut',a.points.map(function(v,j){return (j%2?y:x)+v*w;}));
   var r=a.crop,s=w/Math.max(r[3],r[4]);
   draw('img',r[0],x-r[3]*s/2,y-r[4]*s/2,r[3]*s,r[4]*s,r[1],r[2],r[3],r[4]);
   draw('restore');
 };
 function sheets(bg,o){
   var src=bg+'_744';
   function patch(shape,x,y,w,h,dx,dy,dw,dh){
     draw('save');draw('cut',shape);draw('img',src,dx,dy,dw,dh,x,y,w,h);draw('restore');
   }
   function wood(shape,x,y,w,h){
     draw('save');draw('cut',shape);
     draw('img','adunanza_3_744',x,y,w,h,4,29,846,367);draw('restore');
   }
   function loose(k,w){
     var a=mapIV744.targets[k];if(!o[k])icon('item'+k,a[0],a[1],w);
   }
   switch(bg){
    case 'inizio_1':
     // The sea chest has a single lid. Reveal it in two halves.
     if(o.c01s0)wood([0,660,54,512,344,513,347,657],0,500,351,168);
     if(o.c01s1)wood([343,657,339,511,534,511,617,651],333,505,289,155);
     break;
    case 'svolte_0':
     if(o.c03s3)patch([907,664,1057,654,1062,703,912,704],488,395,76,23,899,647,172,66);
     break;
    case 'mercanti_1':
     if(o.c04s1)patch([798,628,807,550,902,546,918,627],568,346,67,34,791,542,131,89);
     if(o.c04s2)icon('pesoIV',1383,570,88);
     break;
    case 'mercanti_2':
     if(o.c05s1){icon('sasso',781,654,72);icon('sasso',857,721,62);}
     if(o.c05s2)patch([1354,766,1443,239,1497,238,1419,772],810,126,21,286,1352,237,150,539);
     break;
    case 'mercanti_3':
     // The observed shape is copied, the source stays on the lectern.
     if(o.c06s1)draw('img','carte_2_744',640,543,251,125,71,83,731,339);
     if(o.c06s2)draw('img','carte_0_744',919,534,400,151,52,46,791,466);
     break;
    case 'studio_0':
     // Two level nails and a third, higher one match the measured detail.
     draw('save');draw('clip',1103,155,295,127,5);
     draw('img','indizi74',1103,155,295,129,4,3,760,333);draw('restore');
     if(o.c07s4)icon('carta',1266,415,86);
     loose('c07s3',135);
     break;
    case 'studio_1':
     loose('c08s0',104);loose('c08s2',111);
     if(o.c08s1)icon('lama',1399,415,94);
     if(o.c08s3)icon('cucchiaiIV',1111,491,113);
     break;
    case 'studio_2':
     icon('fibbiaIV',1085,511,90);loose('c09s1',114);
     if(o.c09s1)icon('libro',1249,512,135);
     break;
    case 'lotta_0':
     if(!o.c13s0){
       draw('save');draw('clip',1117,308,366,321,11);
       draw('img','mani_0_744',1117,308,366,321,68,124,489,429);draw('restore');
       box(1117,308,366,321,11,null,gold,2);
     }
     break;
    case 'ritorno_0':
     loose('c11s0',121);
     break;
    case 'ritorno_1':
     loose('c11s1',143);
     break;
    case 'prove_0':
     // Only a length of thread is taken, the spool stays on the desk.
     if(o.c15s1)draw('img','carte_3_744',1091,253,343,236,143,29,701,475);
     break;
    case 'prove_1':
     if(o.c16s0)icon(o.c16s1?'cartaIV':'letteraIV',246,504,135);
     break;
    case 'adunanza_0':
     if(o.c17s3)icon('carta',1426,503,107);
     break;
    case 'prove_3':
     if(o.c18s0)wood([0,591,0,467,305,470,256,591],0,446,306,150);
     if(!o.c18s1)icon('cartaIV',376,491,105);
     else wood([255,556,298,472,433,467,469,543],252,455,231,109);
     break;
    case 'adunanza_1':case 'adunanza_2':
     icon('tavolettaIV',1231,407,74);break;
   }
 }
 drawRoom=function(id,ch,flags){
   var live=ch===undefined,index=live?page().ch:ch,o=live?S.flags:(flags||{}),v=mapIV744.view(index,o);
   if(!v||!storyData[index]||storyData[index].room!==id)return room(id,ch,flags);
   if(index===13&&o.c13s2&&!o.c13s3){scenePic('passi_2_744');return;}
   if(index===10&&o.c10s0&&!o.c10s1){scenePic('mani_3_744');return;}
   if(index===0&&o.c00s2){
     // Three days later: just the writing corner, with no second fire.
     draw('img','inizio_0_744',0,0,1500,1000,201,102,697,465);
     return;
   }
   if(v==='mercanti_3'){
     draw('save');draw('scale',1,.916);
     scenePic('mercanti_3_744');draw('restore');
     draw('img','mercanti_3_744',0,916,1500,84,0,570,900,30);
   }else scenePic(v+'_744');
   sheets(v,o);
 };
 function orm(x,y,height){
   peopleSprite(['roles4',598,1,346,510],x,y,height,x>770?-1:1,0,false,false,0,false,'listen');
 }
 mapIV744.orm=orm;
 scenery=function(){
   if(S.id==='c00'&&f('c00s0')&&!f('c00s2'))return oldStage();
   var v=mapIV744.stage(),group=places(),s=currentStep(),cue=activeShot();
   drawRoom(S.room);atmosphere(false);
   if(S.id==='c13'&&f('c13s2')&&!f('c13s3')||S.id==='c10'&&f('c10s0')&&!f('c10s1')){
     var spot=group.find(function(p){return p.entry===s;});
     if(spot&&!U.talk&&S.assist!=='classic')star(spot.mx,spot.my,13,cream);
     return;
   }
   if(v==='inizio_3')orm(452,847,353);
   if(v==='svolte_1')orm(399,841,363);
   if(v==='ritorno_3'&&!f('c14s3'))orm(452,916,381);
   if(v==='adunanza_0')orm(416,831,382);
   if(v==='lotta_3')actBody('yrsa',171,853,405,1,0,false,false,actorSeed('yrsa'),false);
   if(U.walk)oval(U.walk.x,U.walk.y,21,10,null,'#ffecbbb3',3);
   var list=group.filter(function(q){return q.actor;});
   list.push({foot:S.y});orientCast(list);maskFurniture(list);atmosphere(true);
   if(cue==='refused'||cue==='admitted'){scenePic(cue==='refused'?'echi_0_744':'echi_1_744');return;}
   if(S.assist==='classic'||U.talk||U.panel||U.choices)return;
   var q=group.find(function(p){return p.entry===s;});if(!q)return;
   var t=S.still6?520:(U.perform||0)%3900;
   if(t<1120)star(q.mx,q.my,14*Math.sin(Math.PI*t/1120),'#fff2bb');
 };
})();
