// Stable illustrated poses for chapters 14–19. The saved line and story flags
// determine the pose even after a skip, an interruption or a direct review start.
Object.assign(translations.en,{
 'Confronta le deposizioni':'Compare the accounts',
 'Runa · Yrsa ha visto la lama in alto, Fionn in basso. Dove si trovava ciascuno?':'Runa · Yrsa saw the blade high, Fionn low. Where was each of them?',
 'Vai in archivio a cercare la pianta della cala.':'Go to the archive for the map of the cove.',
 'Portiamo i verbali. Aila, mi mostri la cala sulla pianta?':'Bring the accounts. Aila, can you show me the cove on the map?',
 'Resta al consiglio.':'Stay with the council.',
 'Lascia qui i verbali. Li riprenderemo insieme.':'Leave the accounts here. We’ll go over them together.',
 'Giorni dopo, nel cortile, Sigurd finì di raccontare. Einar rimase accanto a lui, senza fare domande.':'Days later, in the courtyard, Sigurd finished his story. Einar stayed by his side without asking a question.',
 'Che cosa vuole dimostrare Sigurd?':'What is Sigurd trying to prove?',
 'Osserva chi lo guarda. Tocca Sigurd per seguirlo.':'See who is watching. Tap Sigurd to follow him.',
 'Haldor posò la cassa. Guardava suo figlio.':'Haldor put the crate down. He was watching his son.',
 'Chiedilo a Halli, seduto sul letto.':'Ask Halli, sitting on the bed.',
 'La mattina della gara':'The morning of the contest',
 'Nel ricordo di Sigurd':'As Sigurd remembers it'
});
function firstLine74(){return U.talk&&U.talk.lines[0][1]||'';}
function confiding74(){
 return S.id==='lutto'&&f('grazie')&&!!U.talk&&U.talk.lines.some(function(l){return l[1]==='Che mi è dispiaciuto.';});
}
function seated74(){
 return S.id==='lutto'&&f('vicino')&&!(firstLine74()==='Sto bene.'&&U.talk.index<3)&&!(U.talk&&U.talk.next==='cucina15');
}
function tableau74(){
 var d=U.talk;
 if(!d)return false;
 if(S.id==='lutto'&&d.next==='cucina15'&&d.index>=4){
   scenePic('focolare');
   ['fionn','yrsa','aila','einar','sigurd'].forEach(function(who,j){
     actBody(who,[155,395,970,1166,1371][j],773+(j%2)*37,345,j<2?1:-1,0,false,false,actorSeed(who),false);
   });
   icon('filo',1056,482,64);
   return true;
 }
 if(S.id==='sigurd15'&&d.next==='prima16'&&d.index>=2&&d.index<=12){
   scenePic('private74');badge(750,890,'Nel ricordo di Sigurd',494);return true;
 }
 if(S.id==='occidente'&&d.next==='fin'){
   scenePic(d.index<2?'red74':'sailed74');
   actBody('fionn',753,816,369,d.index<2?-1:1,0,false,false,0,false);
   return true;
 }
 return false;
}
// Rectangles are in original sheet pixels, positions in 1500 x 1000 stage units.
var illustrations74={
 hand:['actors74',174,0,500,531],
 together:['actors74',800,110,670,418],
 blanket:['actors74',0,533,807,490],
 fallen:['actors74',958,568,432,442],
 bed:['clinic74',49,24,683,464],
 bedside:['clinic74',788,15,719,471],
 mantle:['clinic74',54,633,655,375],
 carry:['clinic74',912,489,501,532],
 niallMan:['merchants74',84,0,592,724],
 trader:['merchants74',681,0,650,724],
 crates:['merchants74',1395,243,700,460]
};
function group74(key,x,base,height){
 var a=illustrations74[key],width=height*a[3]/a[4];
 oval(x,base-8,width*.42,height*.036,'#150c1142');
 draw('img',a[0],x-width/2,base-height,width,height,a[1],a[2],a[3],a[4]);
}
// Five steps on the intact walkway. The foot on the planks stays at a
// fixed world coordinate while the other clears them and swings forward.
// The clock is the one saved with the shot, so pausing never skips a step.
function crossSpan752(elapsed){
 var t=clamp(elapsed/1600,0,1),step=5*(t-Math.sin(2*Math.PI*t)*.028);
 var k=225/500,pitch=491/(5*k),x=602+step*pitch*k;
 var hip=-211+9*Math.sin(Math.PI*step)*Math.sin(Math.PI*step);
 function leg(offset){
   var phase=(step+offset+.5)%2;
   var u=Math.max(0,phase-1),lift=Math.sin(Math.PI*u);
   var stride=phase<1?.5-phase:u-.5-Math.sin(2*Math.PI*u)/Math.PI;
   var dx=pitch*stride,dy=-30-35*lift*lift;
   var roll=.27*Math.sin(2*Math.PI*u)*lift;
   // The knee is the forward intersection of the hip and ankle circles.
   var rise=dy-hip,r=Math.hypot(dx,rise);
   var along=(r*r+112*112-96*96)/(2*r),bend=Math.sqrt(Math.max(0,112*112-along*along));
   var kneeX=(dx*along+rise*bend)/r,kneeY=hip+(rise*along-dx*bend)/r;
   draw('save');draw('move',kneeX,kneeY);
   draw('turn',-Math.atan2(kneeX,kneeY-hip));
   draw('img','giovani',-31,-109,62,119,759,353,62,51);
   draw('restore');
   draw('save');draw('move',kneeX,kneeY);
   draw('turn',.085-Math.atan2(dx-kneeX,dy-kneeY));
   draw('img','giovani',-24,-5,57,108,763,389,57,89);
   draw('restore');
   draw('save');draw('move',dx,dy);draw('turn',roll);
   draw('img','giovani',-21,-11,93,41,774,463,93,41);
   draw('restore');
 }
 footShade72(x,449,105,225,false);
 draw('save');draw('move',x,449);draw('scale',k,k);
 leg(1);leg(0);
 draw('move',0,hip);draw('turn',.044+.018*Math.sin(Math.PI*step));
 draw('scale',-1,1);
 // Follow the sloping gold hem without importing the upright trousers.
 draw('img','giovani',-113,-290,228,337,637,0,228,337);
 draw('img','giovani',-16,46,99,14,734,336,99,14);
 draw('restore');
}
function drawPactProps74(){
 var d=U.talk;
 if(S.id==='cucina15'&&(!d||d.index===d.lines.length-1||!d.lines.some(function(l){return l[1]==='Runa stese sulla panca un mantello del medesimo colore.';}))){
   group74('mantle',840,707,211);
   if(U.selected==='filo'||f('i_confronto'))icon('filo',827,581,62);
 }
 if(S.id==='fratelli17'&&f('p17Scuse'))icon('sasso',877,499,52);
 if(S.id==='prima16'&&f('p16Sguardo'))group74('crates',977,803,155);
 if(S.id==='occidente'){
   group74('niallMan',324,714,308);
   group74('trader',1157,717,309);
 }
}
function stagePact74(list){
 var d=U.talk;
 if(S.id==='nome'){
   // The pair is one painting. Do not draw their standing sprites on
   // top of it while choosing an account or replaying a line.
   group74('together',562,902,272);
   return list.filter(function(q){return q.actor&&q.actor!=='sigurd';});
 }
 if(S.id==='rientro14'&&d&&d.p14Arm){
   group74('hand',1274,791,412);
   return list.filter(function(q){return q.actor!=='sigurd'&&q.actor!=='haldor';});
 }
 if(seated74()){
   group74(f('i_zio')?'blanket':'together',f('i_zio')?784:661,800,285);
   return list.filter(function(q){return q.actor==='leif'&&!f('i_zio');});
 }
 if(S.id==='infermeria16'&&f('p16Scuse'))
   return list.filter(function(q){return q.actor!=='sigurd';});
 return list;
}
(function(){
 var block=blockActor,normal=performDirectedNPC,standing=actorHeight;
 var leave=depart;
 depart=function(x,y,obj,item){
   if(S.id==='nome'&&!obj)return;
   leave(x,y,obj,item);
 };
 // Custom seated silhouettes use the same perspective and floor sorting
 // as all other actors. A paired shot replaces the second actor only on cue.
 actorHeight=function(who,y){
   var h=standing(who,y);
   if(who==='halli'&&!S.walk6&&S.id==='corsa')return h*.79;
   return h;
 };
 performDirectedNPC=function(q){
   if(S.walk6)return normal(q);
   var key,x,y,h;
   if(S.id==='prima16'&&q.actor==='haldor'&&!f('p16Sguardo')){
     key='carry';x=1196;y=791;h=405;
   }else if(S.id==='corsa'&&q.actor==='halli'){
     key='fallen';x=795;y=802;h=231;
   }else if(S.id==='infermeria16'&&q.actor==='halli'){
     key=f('p16Scuse')?'bedside':'bed';x=583;y=719;h=334;
   }else return normal(q);
   footShade72(q.mx,q.foot,200,q.ht,false);
   draw('save');draw('move',q.mx,q.foot);
   group74(key,x-q.mx,y-q.foot,h);
   draw('restore');
 };
 blockActor=function(q){
   block(q);
   if(S.walk6)return;
   function pose(x,base,width,height){
     q.mx=q.baseX=x;q.foot=q.baseY=base;q.ht=height;
     q.w=width;q.h=height;q.x=x-width/2;q.my=base-height*.52;q.y=base-height;
     q.px=x>740?x-184:x+184;q.py=805;
   }
   if(seated74()){
     if(q.actor==='sigurd')pose(f('i_zio')?773:777,793,172,251);
     if(q.actor==='leif'&&f('i_zio'))pose(945,795,163,275);
     q.overlay72=true;
   }
   if(S.id==='nome'&&q.actor==='sigurd')pose(662,884,150,223);
   if(S.id==='corsa'&&q.actor==='halli'){pose(794,789,190,actorHeight(q.actor,789));q.stance72=[614,832];}
   if(S.id==='infermeria16'){
     if(q.actor==='halli'){pose(510,691,157,actorHeight(q.actor,691));q.stance72=[887,786];}
     if(q.actor==='sigurd'){if(f('p16Scuse'))pose(702,699,172,302);q.stance72=[969,835];}
   }
   if(S.id==='cucina15'&&q.actor==='runa')q.stance72=[1177,869];
 };
})();
