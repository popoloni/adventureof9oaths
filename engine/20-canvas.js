var ink='#16253a',cream='#fff0d4',gold='#efc57b',red='#ad5032',ocean='#0e2d3e',shade='#081725ed';
function tr(s){var map=translations[S.lang];return map&&map[s]||s;}
function locales(){return ['it'].concat(Object.keys(translations));}
function clamp(n,a,b){return Math.min(b,Math.max(a,n));}
function inside(q,x,y){return x>=q.x&&y>=q.y&&x<=q.x+q.w&&y<=q.y+q.h;}
function draw(){commands.push(Array.prototype.slice.call(arguments));}
function box(x,y,w,h,r,c,s,l){draw('box',x,y,w,h,r,c,s||null,l||0);}
function oval(x,y,w,h,c,s,l){draw('oval',x,y,w,h,c,s||null,l||0);}
function poly(a,c,s,l){draw('poly',a,c,s||null,l||0,true);}
function line(a,c,l){draw('poly',a,null,c,l,false);}
// Pass UTF-16 offsets to both renderers, including the second finché on
// the same line. Layout, hit targets and transcript text remain unchanged.
function txt(s,x,y,size,c,style,align,max){
 var text=tr(s),color=c||ink;
 draw('txt',text,x,y,size,color,style||'bold',align||'center',max||1400);
 if(!/finché|until/i.test(text))return;
 var re=/(?:^|[^a-zà-ÿ])(finché|until)(?![a-zà-ÿ])/ig,match,spans=[];
 while((match=re.exec(text)))spans.push([re.lastIndex-match[1].length,match[1].length]);
 if(spans.length){
   var light=parseInt(color.slice(1,3),16)+parseInt(color.slice(3,5),16)>300;
   commands[commands.length-1].push(light?'#93ebdb':'#006765',spans);
 }
}
function zone(id,x,y,w,h){targets.push({id:id,x:x,y:y,w:w,h:h});}
// The race in book I is the only time the split board and pennant exist.
function raceDeck72(){
 return book.volume===1 && (S.id==='prima16'||S.id==='corsa'||(S.id==='parapetto16'&&!f('ripara')));
}
function scenePic(name){
 if(name==='passerella'&&!raceDeck72())name='pontile72';
 draw('img',name,0,0,1500,1000);
}
function star(x,y,r,c){
  poly([x,y-r,x+r*.23,y-r*.22,x+r*.8,y,x+r*.2,y+r*.25,x,y+r,x-r*.21,y+r*.2,x-r*.8,y,x-r*.2,y-r*.22],c);
}
function wrap(text,n){
  var lines=[],a='';
  text.split(' ').forEach(function(word){
    if(a.length+word.length>n&&a){lines.push(a);a='';}
    a+=(a?' ':'')+word;
  });if(a)lines.push(a);return lines;
}
function closeButton(x,y){
  oval(x,y,34,34,'#13293c','#ebba65',3);
  line([x-11,y-11,x+11,y+11],cream,5);line([x+11,y-11,x-11,y+11],cream,5);zone('back',x-46,y-46,92,92);
}
function journalIcon(x,y,w){
  draw('save');draw('move',x,y);draw('scale',w/100,w/100);draw('turn',-.14);
  box(-38,-40,81,91,5,'#692d23','#3a1821',4);
  box(-37,-44,74,86,4,'#ffdf95','#b36a2d',3);
  line([-24,-43,-24,42],'#a96235',3);
  for(var i=0;i<4;i++){var y0=-26+i*16;line([-14,y0,22,y0],'#bb7749',3);}
  line([-15,1,-1,18,28,-19],'#aa301c',7);
  draw('restore');
}
function seal(x,y,label){
  oval(x,y,19,19,'#b63322','#ffe28c',3);txt(label,x,y,25,cream);
}
function badge(x,y,label,maxWidth){
  var w=Math.min(maxWidth||600,68+tr(label).length*16);
  x=clamp(x,w/2+12,1488-w/2);y=clamp(y,42,958);
  box(x-w/2,y-31,w,62,18,shade,'#ffd88d9c',2);
  txt(label,x,y,31,cream,'bold','center',w-28);
}
function marks(){
  places().forEach(function(h){
    var x=h.mx,y=h.my;
    oval(x,y,23,23,'#1f1426c7','#fff2c2',3);oval(x,y,9,9,gold);star(x,y,13,'#fffaf0');
  });
}
function hover(x,y,selected){
  var a=hits(x,y);
  if(a.length){
    a.forEach(function(h){oval(h.mx,h.my,27,27,'#29142a8c',gold,4);star(h.mx,h.my,17,cream);});
    var s=a.map(function(h){return tr(h.title);}).join('  ·  ');
    if(selected)s=tr('Usa ')+tr(items[selected][1])+tr(' con ')+s;
    badge(x,y>165?y-114:y+113,s,880);
  }
}
function cameo(id,x,y,w){
 var expression=faceState(id);
 id=sprite(id);
 var q=faces[id];oval(x,y,w*.5,w*.5,'#284455',gold,2);
 if(q||expression){
   draw('save');draw('clip',x-w/2,y-w/2,w,w,w/2);
   if(expression)draw('img',expression[0],x-w/2,y-w/2,w,w,expression[1],expression[2],expression[3],expression[3]);
   else draw('img',portraitSheet(id),x-w/2,y-w/2,w,w,q[0],q[1],q[2],q[2]);
   draw('restore');
 }
 else sigil(x,y,w*.35);
 oval(x,y,w*.5,w*.5,null,gold,2.4);
}
function ribbon(id,label,x,y,w,h,active){
 var a=w/2,b=h/2,p=[x-a+17,y-b,x+a-17,y-b,x+a,y,x+a-17,y+b,x-a+17,y+b,x-a,y];
 draw('save');draw('move',2,5);poly(p,'#0210207a');draw('restore');
 poly(p,active?'#eec582':'#0b2436f5',active?'#ffe9b1':'#c3a36a',2.2);
 if(active){line([x-a+24,y-b+6,x+a-24,y-b+6],'#fff4bfaa',2);line([x-a+24,y+b-6,x+a-24,y+b-6],'#95583577',2);}
 txt(label,x,y+1,Math.min(39,h*.445),active?'#102134':cream,'book','center',w-51);
 zone(id,x-a,y-b,w,h);
}
// This tile is the volume's own medallion extracted from its KDP jacket.
function emblem(x,y,d){
 draw('save');draw('clip',x-d/2,y-d/2,d,d,d/2);
 draw('img','emblema',x-d/2,y-d/2,d,d);draw('restore');
}
function sigil(x,y,w){emblem(x,y,w*2.35);}
function rain(n,velocity){
 for(var j=0;j<n;j++){
  var x=(j*387.25+3350-(T*velocity*(.29+(j%3)*.06))%1660)%1660;
  var y=(T*velocity*(.77+(j%3)*.16)+j*79.312)%1040;
  line([x,y-24,x-10,y],'#b3d2ee42',1.45);
 }
}
function languages(x,y){
 var codes=locales(),w=Math.min(120,617/codes.length),total=codes.length*w;
 x=Math.min(x,1450-total/2);
 box(x-total/2-5,y-33,total+10,66,33,'#051728e6','#e7c186bb',2);
 codes.forEach(function(k,i){
  var xx=x-total/2+w*(i+.5);
  if(S.lang===k)box(xx-w/2+1,y-28,w-2,56,28,gold);
  txt(k.toUpperCase(),xx,y,28,S.lang===k?ink:cream);zone(k,xx-w/2,y-44,w,88);
 });
}
function hud(){
 var x=1428,y=71,c=page().ch;
 oval(x,y,45,45,shade,gold,2.2);
 for(var i=-1;i<=1;i++)line([x-17,y+i*12,x+17,y+i*12],cream,4);
 zone('menu',1364,10,128,121);
 var shot=book.closeups.indexOf(S.room)>=0;
 if(!shot){
 oval(88,910,60,58,shade,'#d7b477',2.5);icon('sacca',87,908,100);zone('bag',7,831,151,157);
 if(S.newItems.length)seal(132,867,'!');
 if(U.selected){
  box(165,855,427,107,17,shade,gold,2);icon(U.selected,223,907,87);
  txt(tr('Usa'),282,885,22,gold,'bold','left');txt(labels[U.selected],282,923,28,cream,'bold','left',232);
  line([534,895,555,916],cream,4);line([534,916,555,895],cream,4);zone('clear',160,837,440,140);
 }}
 var w=Math.min(726,Math.max(335,objective().length*16+82));
 box(26,27,w,103,10,shade,'#d8b5768d',1.8);
 txt(tr(titles[c][0]).toUpperCase()+'   ·   '+names[heroId()].toUpperCase(),56,59,22,gold,'bold','left',w-93);
 txt(objective(),56,99,31,cream,'book','left',w-63);
 zone('book',26,27,w,104);

}
function speech(){
 var d=U.talk,ln=d.lines[d.index],id=ln[0],a=wrap(tr(ln[1]),55),p=id!=='n';
 var h=Math.max(164,76+a.length*43),x=54,y=book.bottomDialogue.indexOf(S.room)>=0?965-h:33,w=1313,dx=x+(p?191:44);
 box(x+3,y+5,w,h,18,'#040c1670');box(x,y,w,h,18,'#071623eb','#e4c185bc',2);
 if(p)cameo(id,x+93,y+h*.5,126);
 txt(p?names[id]:tr(titles[page().ch][0])+'   ·   '+tr(titles[page().ch][1]),dx,y+37,28,gold,'book','left',1060);
 a.forEach(function(s,i){txt(s,dx,y+89+43*i,36,cream,p?'normal':'italic','left',x+w-dx-64);});
 var yy=y+h-24+3*Math.sin(T*.006);
 poly([x+w-48,yy-5,x+w-24,yy-5,x+w-36,yy+7],gold);zone('next',0,0,1500,1000);
}
function options(){
 var c=U.choices,o=c.options,n=o.length;
 var ax=c.anchor[0],ay=c.anchor[1],left=ax>750;
 var width=816,x=left?63:620,cy=clamp(ay-47*n,167,908-102*n);
 var px=left?x+width:x;
 if(ax<x||ax>x+width){line([ax,ay,px,cy+43],'#25142399',6);line([ax,ay,px,cy+43],cream,3);oval(ax,ay,7,7,cream);}
 box(x,cy-72,width,61,12,shade);
 txt(c.title,x+27,cy-41,30,gold,'book','left',width-58);
 o.forEach(function(q,i){
   var y=cy+102*i,a=wrap(tr(q[0]),44);
   box(x,y,width,90,13,shade,'#fde3aab3',2);star(x+39,y+44,12,gold);
   a.forEach(function(l,j){txt(l,x+72,y+45+(j-(a.length-1)/2)*33,a.length>1?29:32,cream,'normal','left',width-93);});
   zone('pick:'+q[1],x,y,width,90);
 });
}
