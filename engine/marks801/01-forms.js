// All geometry uses the same 100 unit square, both on the stones and on the page.
// Keep the copyists' mistakes separate from the nine forms. Never use a tally.
var marks801=(function(){
var MARKS = {
  1: [[20,84,40,16],[40,84,60,16],[60,84,80,16]],        // three lines
  2: [{arc:[50,50,34,-20,280]}],                          // broken circle
  3: [[12,78,88,78],[36,78,78,16,62,78]],                 // thorn
  4: [[12,30,38,30,38,74],[88,30,62,30,62,74]],           // door from above
  5: [[12,40,88,40],[12,62,88,62]],                       // double line
  6: [[18,78,48,20,84,78]],                               // angle
  7: [[50,88,50,48],[22,14,50,48,78,14]],                 // fork
  8: [{arc:[50,62,36,190,350]},{dot:[50,66]}],            // curve and point
  9: [[50,10,80,50,50,90,20,50,50,10]]                    // closed stroke
};
var MARK_VARIANTS = {
  worn:   {1: [[40,84,60,16],[60,84,80,16]]},             // the first line is gone
  turned: 180,                                            // rotate the whole stone
  added:  {3: [[12,78,88,78],[36,78,70,28],{arc:[80,35,12,215,425]}]}, // the hook
  drawn:  {4: [[4,30,20,30,20,62],[96,30,80,30,80,62]]},  // too wide
  tidied: {2: [{arc:[50,50,34,0,360]}]}                   // the gap closed
};

var other={
  short:{1:[[29,54,40,16],[40,84,60,16],[60,84,80,16]]},
  plank:{8:[{arc:[50,62,36,190,295]}]},
  chip:{5:[[12,40,88,40],[12,62,29,62]]},
  // Uncatalogued drawings, never assigned numbers on the notebook page.
  slant:[[16,83,27,24,85,13,72,72,16,83]],
  ladder:[[32,16,32,85],[68,16,68,85],[32,33,68,33],[32,53,68,53],[32,73,68,73]],
  wave:[[10,67,30,39,50,67,70,39,90,67]],
  comb:[[10,31,90,31],[29,31,29,78],[50,31,50,78],[71,31,71,78]]
};
function glyph(n,x,y,d,c,w,v){
 var mod=MARK_VARIANTS[v]||other[v],parts=mod&&mod[n]||MARKS[n]||other[n];
 if(!parts)return;
 c=c||'#31241c';w=w||d*.068;
 function point(a,b){
  a=(a-50)*d/100;b=(b-50)*d/100;
  if(v==='turned'){a=-a;b=-b;}
  if(v==='mirror')a=-a;
  if(v==='east'){var old=a;a=-b;b=old;}
  if(v==='west'){var oldB=b;b=-a;a=oldB;}
  return [x+a,y+b];
 }
 parts.forEach(function(s){
  if(s.dot){var p=point(s.dot[0],s.dot[1]);oval(p[0],p[1],w*.81,w*.81,c);return;}
  var pts=[],i;
  if(s.arc){
    var a=s.arc,count=Math.max(9,Math.ceil((a[4]-a[3])/12));
    for(i=0;i<=count;i++){
     var angle=(a[3]+(a[4]-a[3])*i/count)*Math.PI/180;
     pts.push.apply(pts,point(a[0]+a[2]*Math.cos(angle),a[1]+a[2]*Math.sin(angle)));
    }
  }else for(i=0;i<s.length;i+=2)pts.push.apply(pts,point(s[i],s[i+1]));
  line(pts,c,w);
 });
}
function row(x,y,d,c,kind){
 for(var i=1;i<=9;i++){
   var pos=kind==='lintel'?10-i:i,px=x+(pos-5)*d,v='',color=c||'#38251c',w=d*.062;
   if(kind==='faint'&&i===1)v='worn';
   if(kind==='lintel')v='turned';
   if(kind==='small'&&i===4)v='drawn';
   if(kind==='fort'&&i===7)v='turned';
   if(kind==='slab'&&i===9){color='#f6d79e';w*=.57;}
   if(kind==='stone'||kind==='slab'){
    w*=[1,1.18,.74,1.2,.69,1.18,.92,.72,1.11,1][i];
    glyph(i,px+1,y+d*.026,d*.89,'#ffdea484',w*1.14,v);
   }
   glyph(i,px,y,d*.89,color,w,v);
 }
}
var lin=[1,3,4,6,7,'slant','ladder','wave','comb'];
function scroll(x,y,d,c){
 lin.forEach(function(n,i){
   glyph(n,x+i%5*d,y+Math.floor(i/5)*d,d*.88,c||'#9b361c',d*.061,['','added','','east','turned'][i]);
 });
}
return {glyph:glyph,row:row,scroll:scroll,lin:lin};
})();
