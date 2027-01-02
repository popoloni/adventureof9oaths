// The comparisons share drawing tools, not an inventory or chapter lock.
// Their cursor is a plain record held by the same save as the active story.
;(function(M){
 var L=caseL,works={},rust='#89391e',dark='#36251b',light='#ecd3a6';
 M.events={};
 function define(step,id,title,drawView,choose){
   if(step)M.events[step]=id;
   works[id]={title:title,render:drawView,tap:choose};
 }
 function local(pair){var p=pair.split('|');return L(p[0],p[1]||p[0]);}
 function caption(label){
   txt(local(label),750,182,32,cream,'normal','center',1330);
 }
 function feedback(label,dim){
   var lines=wrap(local(label),79);
   lines.forEach(function(s,i){txt(s,750,753+39*(i-(lines.length-1)*.5),30,dim?cream:gold,'book','center',1300);});
 }
 function button(id,label,x,y,w,on){ribbon('m801:'+id,local(label),x,y,w,82,!!on);}
 function hit(id,x,y,w,h){zone('m801:'+id,x-w*.5,y-h*.5,w,h);}
 function piece(id,n,x,y,d,v,selected,c){
   box(x-d*.48,y-d*.48,d*.96,d*.96,9,selected?'#ca9153':'#f1deb8',selected?rust:'#c7a576',selected?4:1.6);
   M.glyph(n,x,y,d*.8,c||dark,d*.059,v);hit(id,x,y,d,d);
 }
 function paper(x,y,w,h){
   box(x+5,y+7,w,h,7,'#020a1290');box(x,y,w,h,7,light,'#b08756',2);
   box(x+9,y+8,w-18,h-16,3,'#f9edce60','#a8804b86',1.5);
 }
 function inSet(bits,i){return ((bits||0)&(1<<i))!==0;}
 function count(bits){var n=0;for(var i=0;i<11;i++)if(inSet(bits,i))n++;return n;}
 function flip(s,i){s.bits=(s.bits||0)^(1<<i);}
 M.define=define;
 M.desk={title:caption,text:feedback,button:button,hit:hit,piece:piece,paper:paper,
   chosen:inSet,count:count,flip:flip,local:local,rust:rust,ink:dark};
 M.yueSheet=function(x,y,d){
   var D=M.desk;
   draw('save');draw('move',x,y);draw('scale',d/840,d/840);
   poly([-421,-208,420,-208,420,148,342,172,278,149,191,202,99,174,3,200,-73,155,-151,193,-293,179,-420,209],'#e8cda3','#845b3b',3);
   M.glyph(3,-290,-31,176,D.ink,13);
   txt(L('Data della copia','Date of the copy'),-151,-113,36,D.ink,'book','left',430);
   line([-148,-47,205,-47],'#816348',5);
   for(var j=-147;j<202;j+=29)line([j,-29,j+14,-29],D.rust,4);
   txt('?',280,-52,92,D.rust,'book');
   line([-151,38,306,38],'#96734c',5);line([-151,103,103,103],'#96734c',5);
   draw('restore');
 };
 M.drawActivity=function(id,state){
   var a=works[id];if(!a)return false;
   box(0,0,1500,1000,0,'#061a28fa');
   txt(L('TACCUINO   /   I MARCHI','NOTEBOOK   /   THE MARKS'),88,93,26,gold,'bold','left',465);
   txt(local(a.title),1412,93,43,cream,'book','right',852);
   line([85,134,1415,134],gold,2);
   line([85,690,1415,690],'#caa467',2);
   a.render(state);
   if(state.done)button('continue','Prosegui|Continue',750,871,402,true);
   return true;
 };
 M.tapActivity=function(id,state,key){
   var a=works[id];if(!a||!/^m801:/.test(key))return false;
   if(state.done)return key==='m801:continue';
   a.tap(state,key.slice(5));
   return false;
 };
})(marks801);
