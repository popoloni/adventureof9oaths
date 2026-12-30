// Corone del mare freddo · Six illustrations with a shared crop for the
// dialogue, the investigation, and the walk through the breach at Birsay.
function plateV74(i,x,y,w,h){
 var sw=Math.min(760,333*w/h),sh=Math.min(333,760*h/w);
 draw('img','birsay74',x,y,w,h,4+(i%2)*768+(760-sw)/2,4+Math.floor(i/2)*341+(333-sh)/2,sw,sh);
}
(function(){
 var sceneDraw=storyDraw6,point=objectPoint,room=scenery,art=icon,notes=fieldNotes6;
 // The painted plank on the writing desk has room for two independent taps.
 objectPoint=function(a){
   if(a.flag==='c02s0'||a.flag==='c02s1'&&f('c02s0'))return [695,430];
   if(a.flag==='c02x0')return [811,430];
   return point(a);
 };
 var populateDesk=scenes.c02.setup;
 scenes.c02.setup=function(){
   populateDesk();
   building.forEach(function(q){
     if(q.actor==='einar'){q.mx+=102;q.x+=102;q.px+=102;}
     if(q.entry&&['c02s0','c02s1','c02x0'].includes(q.entry.flag)){
       q.w=112;q.x=q.mx-56;
     }
   });
 };
 function counter(x,y,w,notched,turn){
   draw('save');draw('move',x,y);draw('turn',turn);
   art('legno',0,0,w);
   if(notched){
     line([-w*.15,-w*.086,-w*.098,w*.03,-w*.077,-w*.136],'#462417',Math.max(1,w*.052));
     line([-w*.066,-w*.14,-w*.086,w*.016],'#f6d69d',Math.max(1,w*.014));
   }
   draw('restore');
 }
 function stack(x,y,w,count){
   var cols=count===8?4:6,size=w/cols;
   for(var i=0;i<count;i++){
     var dx=(i%cols-(cols-1)/2)*size,dy=(Math.floor(i/cols)-(count===8 ? .5 : 1))*size*.76;
     counter(x+dx,y+dy,size*1.08,count===17,count===8?Math.PI:0);
   }
 }
 icon=function(k,x,y,w){
   if(k==='itemc02s0')stack(x,y,w*1.12,17);
   else art(k,x,y,w);
 };
 scenery=function(){
   room();
   if(S.id!=='c02')return;
   stack(811,430,78,8);
   if(f('c02s0')){
     art('carta',695,425,98);
     if(f('c02s1'))stack(695,427,77,17);
   }
 };
 // Turn only the eight that have not been delivered. The other group moves
 // to the crew list on use, regardless of when the optional question is asked.
 function stores(k,i){
   var used=f('c02s1'),flip=k==='c02x0'&&i>0;
   draw('img','luogo6d',0,0,1500,750,7,312,754,197);
   if(used)art('carta',423,409,741);
   var right=used?184:104,top=used?261:217,dx=used?96:116,dy=used?135:162;
   for(var j=0;j<17;j++)counter(right+j%6*dx,top+Math.floor(j/6)*dy,dx,true,.10-j%3*.09);
   for(var n=0;n<8;n++)counter(937+n%4*131,308+Math.floor(n/4)*166,118,false,flip ? .19 : Math.PI);
   scenes7.caption(caseL('17 sacchi in magazzino','17 sacks in store'),403,89,453);
   scenes7.caption(caseL('8 in attesa','8 still due'),1135,89,342);
 }
 // Twenty-six people, including both hands assigned to the sails. These
 // marks are a tally, not a second set of sails to count in the epilogue.
 function roll(){
   draw('img','luogo6d',0,0,1500,750,7,312,754,197);
   art('carta',750,374,946);
   txt(caseL('Seconda nave   ·   26','Second ship   ·   26'),750,162,43,ink,'book');
   for(var j=0;j<26;j++){
     var x=493+j%13*42,y=274+Math.floor(j/13)*122;
     line([x-4,y+29,x+4,y-27],'#46301d',6);
     if(j>=24)line([x-12,y+49,x-3,y+59,x+17,y+40],'#972b12',7);
   }
   txt(caseL('2 alle vele','2 on sail duty'),945,519,36,'#872616','book');
   txt(caseL('2 rimasti a terra','2 left ashore'),750,628,35,ink,'italic');
 }
 // Older saves predate step74. They retain the original Italian lines.
 function key(d){
   if(d.step74||d.storyKey6)return d.step74||d.storyKey6;
   var c=episode(),first=d.lines[0].join('>');
   var s=c.steps.concat(c.extras).find(function(a){return a.after.split('|')[0]===first;});
   return s&&s.flag;
 }
 storyDraw6=function(){
   if(!U.talk)return sceneDraw();
   var d=U.talk,i=d.index,k=key(d),plate=-1;
   if(k==='c04s4')plate=5;
   if(k==='c09s3')plate=i>0?1:0;
   if(k==='c10s3'&&i>0)plate=2;
   if(k==='c15s4'&&d.lines.length>=4&&i===1)plate=3;
   if(k==='c18s0'&&i===1)plate=4;
   if(plate>=0)plateV74(plate,0,0,1500,750);
   else if(k==='c02s0'||k==='c02x0'||k==='c02s1')stores(k,i);
   else if(k==='c18s0'&&i>1)roll();
   else return sceneDraw();
   box(0,750,1500,250,0,'#071926');
   box(0,750,1500,3,0,gold);
   return true;
 };
 fieldNotes6=function(){
   var rows=notes();
   if(f('c18s0'))rows.unshift({
     title:caseL('Seconda nave · Prima dell’ordine','Second ship · Before the order'),
     body:caseL('Ventotto sacchi, ventisei iscritti. Sigurd ha fatto sbarcare i due ragazzi. I due alle vele erano già sul ruolo.',
       'Twenty-eight bags, twenty-six names. Sigurd sent the two lads ashore. Both men on the sails were already listed.')
   });
   return rows;
 };
})();
