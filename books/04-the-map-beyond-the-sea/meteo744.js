// Atmosphere is keyed to the actual camera, independently of saved room
// names. The clock stops in a panel. Reduced motion keeps a single frame.
(function(){
 var cue=atmosphere.cueFor;
 atmosphere=function(front){
   var v=mapIV744.stage(),t=(S.still6?3200:U.perform||0)/1000;
   var c=cue(S.id),i;
   function light(x,y,w){
     oval(x,y,w+Math.sin(7*t)*4,w*.88+Math.cos(6*t)*3,'#ffb83516');
     oval(x,y,w*.55,w*.43+Math.sin(13*t)*6,'#ffe07417');
   }
   function motes(x,y,w,h,n){
     for(i=0;i<n;i++){
       var a=i*3.4+t*(.24+i*.008);
       oval(x+w*(.5+.47*Math.cos(a)),y+h*(1-(a*.19)%1),1.45,1.8,'#fff0c469');
     }
   }
   function water(x,y,w,h,n){
     for(i=0;i<n;i++){
       var a=x+(w-27)*((i*.63+t*(.044+i*.003))%1),b=y+h*((i*.73)%1)+1.4*Math.cos(i+t*2);
       line([a,b,a+8,b-1.6,a+19+7*Math.sin(t+i),b],'#d2f3ff69',1.8);
     }
   }
   if(front){
     if(v==='lotta_1')motes(673,505,465,337,6);
     if(v==='inizio_0'&&!f('c00s0'))motes(90,312,157,187,4);
     return;
   }
   switch(v){
    case 'inizio_0':
     if(!f('c00s0'))light(176,560,114);
     else if(!f('c00s2'))motes(714,308,232,133,4);
     else motes(117,84,321,471,6);
     break;
    case 'inizio_1':water(136,302,327,76,c.sea*3);break;
    case 'inizio_2':water(607,513,131,57,4);break;
    case 'inizio_3':water(745,483,193,51,4);break;
    case 'svolte_0':water(682,535,219,55,5);break;
    case 'svolte_1':motes(234,364,264,218,6);break;
    case 'svolte_3':water(91,512,247,78,6);break;
    case 'mercanti_1':light(831,174,90);break;
    case 'mercanti_2':motes(237,467,501,288,7);break;
    case 'mercanti_3':motes(655,108,322,386,5);break;
    case 'studio_0':
      motes(605,206,293,276,6);
      if(c.echo&&!f('c07s4'))oval(1267,361,144+11*Math.sin(2*t),211,'#87ccff1c');
      break;
    case 'studio_1':water(551,502,259,49,6);break;
    case 'studio_2':motes(84,193,276,396,6);break;
    case 'studio_3':water(48,426,262,44,4);break;
    case 'ritorno_0':water(845,414,226,49,5);break;
    case 'ritorno_1':water(399,329,459,139,8);break;
    case 'ritorno_2':motes(197,347,274,298,8);break;
    case 'ritorno_3':light(256,169,116);break;
    case 'lotta_0':motes(188,397,202,304,6);break;
    case 'lotta_1':motes(291,292,184,356,6);break;
    case 'lotta_2':motes(1157,503,181,137,6);break;
    case 'lotta_3':motes(1071,195,222,357,8);break;
    case 'prove_0':light(100,508,76);break;
    case 'prove_1':motes(523,201,246,287,8);break;
    case 'adunanza_0':light(1277,130,67);break;
    case 'prove_3':water(491,383,288,195,c.sea*5);break;
    case 'viaggio_1':water(218,418,265,50,c.sea*4);break;
    case 'adunanza_1':case 'adunanza_2':water(1178,278,207,54,5);break;
    case 'thing_3':light(1232,388,101);break;
   }
 };
 atmosphere.cueFor=cue;
})();
