// A small set of stage directions for interactive cutaways. All controls use
// trialBench6; changing language, pausing and restoring need no separate UI.
installMotionPreference();
var scenes7=(function(){
 function t(it,en){return [it,en];}
 function register(flag,title,page,finish){
   trialDefine6(flag,{title:title,pages:Array.isArray(page)?page:[page],finish:finish});
 }
 function view(room,actors){
   draw('save');draw('clip',52,252,853,407,15);
   draw('move',52,127);draw('scale',.569,.569);
   walkingAtlas6.paintRoom(room);
   actors.forEach(function(a){actBody(a[0],a[1],a[2],a[3]||445,a[4]||1,0,false,false,actorSeed(a[0]),!!a[5]);});
   draw('restore');box(52,252,853,407,15,null,gold,2);
 }
 function caption(text,x,y,w,c){
   box(x-w/2,y-23,w,46,9,'#061b27ed',c||gold,1.5);
   txt(trialText6(text),x,y,26,c||cream,'bold','center',w-19);
 }
 function list(button,items){
   var d=Math.min(123,410/items.length);
   items.forEach(function(row,i){button(row[0],row[1],1184,455+(i-(items.length-1)/2)*d,474,row[2]);});
 }
 function timber(x,y,w,h){
   box(x,y,w,h,4,'#784723','#331c0f',4);
   for(var i=1;i<4;i++)line([x+4,y+h*i/4,x+w*.58,y+h*i/4-3,x+w-5,y+h*i/4+1],'#b37641',2);
   [x+9,x+w-9].forEach(function(px){oval(px,y+h/2,4,4,'#d7c6a9','#271b10',2);});
 }
 function chest(x,y,label,width){
   var w=width||125,h=w*371/550;
   oval(x,y-3,w*.42,h*.072,'#150c0b80');
   draw('img','cofano72',x-w/2,y-h,w,h);
   if(label){
     // A small waxed inventory tag leaves the grain, iron bands and lock visible.
     box(x+w*.052,y-h*.51,w*.219,h*.33,3,'#efca8f','#5b3820',1.5);
     txt(label,x+w*.16,y-h*.34,Math.round(h*.25),'#4d2717','book','center',w*.17);
   }
 }
 function card(x,y,w,h){
   box(x+6,y+7,w,h,11,'#08151aa8');box(x,y,w,h,10,'#e6cc98','#986c44',3);
   line([x+19,y+13,x+19,y+h-14],'#a77051',2);
 }
 function markers(area,path,seen){
   var e=S.explore6||(S.explore6={active:'',paths:{}}),k=area.id;
   var d=e.paths[k]||(e.paths[k]={visited:[],seen:[],when:S.id,x:700,at:path[0],map:false,solved:false});
   path.forEach(function(n){if(!d.visited.includes(n))d.visited.push(n);});
   seen.forEach(function(n){if(d.visited.includes(n)&&!d.seen.includes(n))d.seen.push(n);});
   d.when=S.id;d.at=path[path.length-1];d.map=false;
   var room=area.sites[d.at][1],lane=expeditions6.views[room]||walkingAtlas6.floors[room];
   d.x=Math.round((lane[0]+lane[1])/2);
 }
 // The trial validator already bounds numbers. An authored state machine
 // can also reject combinations that no sequence of touches could produce.
 var base=trialCursorValid6;
 trialCursorValid6=function(p,page){return base(p,page)&&(!page.valid7||page.valid7(p));};
 function hints(a,b,c){return [a,b,c];}
 return {t:t,add:register,view:view,caption:caption,list:list,timber:timber,chest:chest,card:card,mark:markers,hints:hints};
})();
