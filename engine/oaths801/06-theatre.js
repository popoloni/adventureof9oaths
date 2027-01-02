// Spoken lines stay in the rooms. Keep a single composition through a
// conversation, including a change of speaker or a saved choice.
;(function(A,L){
 var T=A.t;
 var plates={
  jetty:['porto','einar 470 828 440,svan 1250 777 410,sigurd 935 834 455'],
  chest:['camera75','sigurd 500 840 483,runa 1040 830 465'],
  garden:['banco744','aila 222 851 480,fionn 400 850 478,yrsa 1055 826 473,svan 1300 804 455'],
  copies:['archivio','fionn 220 835 476,einar 530 835 472,aila 948 818 454,sigurd 1220 851 498'],
  pledge:['conti744','fionn 447 851 482,aila 927 829 460'],
  archive:['adunanza_0_744','einar 1111 861 518'],
  quay:['porto','einar 595 827 472,sigurd 963 835 489'],
  greetings:['seggio744','fionn 243 834 502,sigurd 1237 840 523'],
  council:['consiglio744','aila 140 869 467,runa 365 876 489,fionn 604 902 489,armod 1047 880 483,sigurd 1310 851 499'],
  grave:['tomba744','sigurd 374 826 482,axeman 1210 848 473'],
  stone:['progetti744','fionn 410 862 502,sigurd 1048 847 520'],
  table:['tavolo744','lifolf 365 838 452,einar 635 867 483,yrsa 918 848 452,fionn 1180 861 472'],
  thing:['assemblea744','armod 228 839 475,edric 500 854 468,runa 950 833 457,einar 1224 854 480'],
  kitchen:['cucina744',''],ring:['ritiro744','']
 };
 function dialogue(w,p){
   var s=w.state,a=plates[p.scene],words=T((p.read?p.read():p.body)[0]).split(' · '),
       speaker=words.length>1?words.shift():'',text=words.join(' · ');
   scenePic(a[0]);
   if(p.scene==='grave')box(0,0,1500,1000,0,'#1c1c462f');
   if(a[1])a[1].split(',').forEach(function(person){
     var info=person.split(' '),id=info[0],x=+info[1],y=+info[2],h=+info[3];
     if(id==='fionn'&&p.scene==='garden')x=w.step==='c14s5'||w.index===6?499:Math.min(800,518+141*w.index);
     var dir=x<750?1:-1;
     if(p.scene==='garden'&&id==='fionn')dir=x===499?-1:1;
     if(id==='armod'||id==='axeman')guest801(id,x,y,h,dir);
     else actBody(id,x,y,h,dir,0,false,speaker.toLowerCase()===id,actorSeed(id),id==='lifolf'&&w.index===4?1:0);
   });
   if(p.scene==='table'&&w.index>=4&&w.index<=8){
     A.ink.paper(225,593,1050,124);
     if(w.index===8)txt(T(L.gloss),750,655,34,ink,'book','center',998);
     else{
       txt(T('Provenienza: ____~Provenance: ____'),785,655,40,ink,'book','center',812);
       if(w.index===4)draw('img','indice801',0,563,576,286);
     }
   }
   if(p.labels){
     box(30,726,1440,253,23,'#061b2af7','#aa8558',2);
     txt(s.error?T(p.why):(speaker?speaker+' · ':'')+text,750,771,32,s.error?'#ffcd95':gold,'book','center',1340);
     txt(T(p.prompt),750,826,32,cream,'bold','center',1350);
     var width=1392/p.labels.length;
     p.labels.forEach(function(label,i){
       var cx=54+(i+.5)*width;
       box(cx-width/2+8,866,width-16,92,16,'#143347',gold,2);
       var lines=wrap(T(label),Math.floor((width-56)/16));
       lines.forEach(function(l,j){txt(l,cx,912+(j-(lines.length-1)/2)*33,30,cream,'book','center',width-46);});
       zone('o801:pick'+i,cx-width/2+8,866,width-16,92);
     });
   }else{
     var lines=wrap(text,67),top=957-lines.length*44-(speaker?47:0);
     box(52,top,1396,978-top,19,'#061a28f2','#c5955f',2);
     if(speaker)txt(speaker,102,top+38,32,gold,'bold','left',1100);
     lines.forEach(function(l,i){txt(l,102,940-(lines.length-1-i)*44,36,cream,speaker?'book':'italic','left',1257);});
     line([1385,922,1400,937,1385,952],gold,4);
     zone('o801:go',0,0,1500,1000);
   }
 }
 function oath(){
   box(0,0,1500,1000,0,'#081d2c');A.ink.paper(68,37,1364,805);
   txt(T(A.last),750,121,60,ink,'book');line([210,182,1290,182],'#b79157',2);
   var y=255;
   L.final.forEach(function(s){y=A.ink.block(s,162,y,1176,39,ink,'book')+36;});
   line([170,700,1330,700],'#b79157',2);
   var names=A.chosen('edric')===1?['Runa','Aila','Einar','Edric']:['Edric','Runa','Aila','Einar'];
   names.forEach(function(n,i){txt(n,296+i*302,763,50,'#503425','italic','center',269);});
   ribbon('o801:go',T('Consegna le copie~Send the copies'),750,916,579,82,true);
 }
 // The three distant sails on the right of the plate emerge from behind
 // the headland. Magnify that part to keep each target finger-sized.
 function sails(s){
   var n=s.count||0;
   draw('img','scena6_4',-3420,-827,5280,2640);
   box(0,0,1500,143,0,'#061a28e6');
   txt(T('Leif · Conta le vele che doppiano il promontorio.~Leif · Count the sails rounding the headland.'),70,71,35,cream,'book','left',1120);
   txt(String(5+n),1315,72,65,gold,'book');
   [[670,423],[878,388],[1060,335]].forEach(function(a,i){
     if(i<n)txt(String(6+i),a[0],a[1]-141,48,gold,'book');
     else zone('o801:sail'+i,a[0]-91,a[1]-98,182,208);
   });
   box(0,818,1500,182,0,shade);
   if(n<3)txt(T(s.error?'Segui la fila dalla nave più vicina.~Follow the line from the nearest ship.':['Sigurd ne segnala cinque. Guarda oltre la sua nave.~Sigurd signals five. Look beyond his ship.','Sei. La costa ne nasconde ancora.~Six. The coast still hides more.','Sette. L’ultima cambia angolo.~Seven. The last one changes tack.'][n]),750,902,36,cream,'book','center',1390);
   else ribbon('o801:go',T('Otto vele~Eight sails'),750,904,530,88,true);
 }
 var drawPage=A.draw,tapPage=A.tap;
 A.draw=function(w){
   var p=A.works[w.step][w.index];
   if(p.scene)dialogue(w,p);
   else if(p.signed)oath();
   else if(p.sails)sails(w.state);
   else if(p.use!==undefined)A.drawUse(p,w.state);
   else drawPage(w);
 };
 A.tap=function(w,key){
   var p=A.works[w.step][w.index],s=w.state,n=s.count||0;
   if(p.use!==undefined)return A.tapUse(p,s,key);
   if(p.sails){
     if(n===3)return key==='o801:go';
     s.error=key!=='o801:sail'+n;if(!s.error)s.count=n+1;
     return false;
   }
   return tapPage(w,key);
 };
})(scribe801,leaves801);
