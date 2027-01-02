;(function(M){
 var D=M.desk,L=caseL,prior=icon,story=storyDraw6;
 function letter(x,y,w){
   draw('save');draw('move',x,y);draw('turn',-.102);draw('scale',w/600,w/600);
   D.paper(-300,-192,600,384);
   M.glyph(3,-193,-21,150,D.rust,10,'added');
   for(var i=0;i<5;i++){
     var yy=-83+i*39;
     line([-85,yy,11,yy+1,56,yy-2,196+(i*17)%47,yy],'#926f54',5);
   }
   draw('restore');
 }
 icon=function(k,x,y,w){
   if(k==='lettera'&&S.id==='c03'&&x===410&&y===519)return letter(x,y,122);
   return prior(k,x,y,w);
 };
 storyDraw6=function(){
   var d=U.talk,k=d&&(d.step74||d.storyKey6);
   if(S.id!=='c03'||!d||k!=='c03'&&k!=='c03x0')return story();
   scenePic('tutele744');box(0,0,1500,1000,0,'#0513249b');
   letter(750,390,849);
   txt(L('Yue   ·   Un Marchio lungo una rotta?','Yue   ·   A Mark on a route?'),743,555,32,D.ink,'book','center',688);
   box(0,750,1500,250,0,'#071926');line([0,750,1500,750],gold,3);return true;
 };
 var tales=[
   ['Il barcaiolo|The ferryman','Yrsa   ·   Un barcaiolo contò nove segni vicino al guado. Per passare pagò come tutti.|Yrsa   ·   A ferryman counted nine signs by the ford. He paid to cross like everyone else.'],
   ['La famiglia|The family','Yrsa   ·   In Caithness una famiglia mostrava ai figli i segni lungo la strada per il guado.|Yrsa   ·   In Caithness a family showed the children the signs along the road to the ford.'],
   ['Il mercante|The merchant','Yrsa   ·   Il mercante riconobbe i segni. Ricordava anche quanto costava passare.|Yrsa   ·   The merchant knew the signs. He remembered what the crossing cost, too.']
 ];
 M.define('c11s4','fords','I tre racconti di Yrsa|Yrsa’s three tales',function(s){
   D.title('Confronta l’elenco con i tre racconti. Che cosa ricorre?|Compare the list with the three tales. What keeps recurring?');
   D.paper(153,229,609,430);
   txt(L('Elenco dei guadi','List of fords'),458,282,33,D.ink,'book','center',538);
   tales.forEach(function(a,i){
     var y=373+106*i;
     M.glyph(i+1,263,y,97,D.ink,6,i===2?'added':'');
     txt(L('Guado','Ford')+'  '+['I','II','III'][i],353,y-6,29,D.ink,'normal','left',204);
     line([353,y+25,680-i*37,y+25],'#a88659',3);
     D.button('tale'+i,a[0],1078,305+i*137,516,D.chosen(s.bits,i));
   });
   if(s.done)D.text('I nomi cambiano. Resta il passaggio. Sulla lista non c’è un solo giuramento.|The names change. The crossing remains. The list bears no oath at all.');
   else{
     D.text(s.retry?'Aila   ·   Mostrami una sola promessa scritta accanto a quei tre segni.|Aila   ·   Show me one promise written beside those three signs.':
       s.focus!==undefined?tales[s.focus][1]:'Ascolta Yrsa. Dove ha sentito parlare di questi segni?|Listen to Yrsa. Where has she heard about these signs?',!s.retry);
     if(s.bits===7){
       D.button('vows','Una promessa|A promise',436,867,498);
       D.button('crossings','Un passaggio|A crossing',1064,867,498);
     }
   }
 },function(s,k){
   if(/^tale[0-2]$/.test(k)){
     s.focus=Number(k[4]);s.bits=(s.bits||0)|(1<<s.focus);s.retry=false;
   }else if(s.bits===7){if(k==='vows')s.retry=true;if(k==='crossings')s.done=true;}
 });
})(marks801);
