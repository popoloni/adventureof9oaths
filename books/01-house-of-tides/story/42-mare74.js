// Volume I · 7.4. The coast, the actors and the papers share the same story
// state in both players. No progress or inventory changes during drawing.
Object.assign(translations.en,{
 'L’incisione è più antica del muro.':'The carving is older than the wall.',
 'Al varo terrò il remo. Tu guarda da che parte pende lo scafo.':'I’ll take the oar at launch. Watch which way the hull leans.'
});
function mare74BayCamera(){
 draw('move',-690,-125);draw('scale',1.47,1.47);
}
function mare74Marker(){
 oval(728,687,106,14,'#29170c68');
 draw('img','mare74Pose',610,493,235,209,1040,88,436,385);
 // Short, irregular incisions in the light face of the slate. The fresh
 // cut is lower, just as Aila describes it on the return visit.
 var cuts=[[710,588],[730,585],[750,582],[768,603]];
 for(var i=0;i<(f('v6Mark')?4:3);i++){
  var x=cuts[i][0],y=cuts[i][1];
  line([x+2,y,x-5,y+14,x-9,y+29],'#fbf2df',5);
  line([x,y-1,x-7,y+14,x-12,y+28],'#533c2a',4);
  line([x,y,x-6,y+14],'#2d211b',2);
 }
}
function mare74Return(phase){
 // 2172 × 724, pennant at x=1068. Even at the extremes the panorama
 // covers the full width, with no change of scale between the three steps.
 var roof=750+(phase-1)*222;
 draw('save');draw('clip',0,0,1500,536,0);
 draw('img','mare74Porto',roof-1068,-36,2172,724);
 draw('img','mare74Segni',646,319,197,158,1005,545,531,430);
 draw('restore');
 // Preserve the actual wooden stem and rope in front of the water.
 [[720,421,60,67],[713,488,75,31],[702,519,97,9],[696,528,108,8]].forEach(function(r){
  draw('save');draw('clip',r[0],r[1],r[2],r[3],0);scenePic('ponte');draw('restore');
 });
}
function mare74Packet(x){
 oval(x,610,59,9,'#30160645');
 draw('img','mare74Pose',x-62,563,124,62,1037,610,465,286);
}
function mare74Letters(){
 // The lamp, red seal and sacrificial draft each fit in one bay of the
 // large trunk. The new sheet appears with line 2. Skipping leaves no fire.
 var burned=f('v10Burn'),d=U.talk;
 var fresh=burned&&d&&d.next==='partenza'&&d.index>=1;
 oval(1120,673,30,6,'#160d0a91');
 oval(1244,679,45,7,'#160d0a95');
 icon('lume',1119,651,66);
 draw('img','mare74Segni',1199,641,89,43,26,145,455,240);
 if(burned){
  oval(1170,684,30,7,'#180b0788');
  if(fresh)draw('img','mare74Segni',1140,646,63,42,533,699,451,266);
  else draw('img','mare74Segni',1140,624,63,64,29,519,453,450);
 }
 if(!burned||fresh){
  oval(1346,686,46,8,'#160d0a97');
  draw('img','mare74Segni',1296,642,99,51,fresh?1027:515,102,478,324);
 }
}
// Restrict stage adjustments to these specific views. Existing saves
// elsewhere continue to use their normal floor and camera.
(function(){
 var height=actorHeight,shade=footShade72,block=blockActor,perform=performNPC;
 var walk=hero,settle=settleFeet,ground=floorY,areas=navigationMesh,approach=depart;
 function deck(){
  return ['v6capo','v6bianco','v6parete','v6ritorno','i_imbarco','i_mare'].includes(S.id);
 }
 // All five friends aboard, without Magnus at the helm.
 function five(){return S.id==='i_imbarco'||S.id==='i_mare';}
 function chair(id){
  if(S.id==='canto'){
   if(id==='haldor')return [78,16,399,493];
   if(id==='sigurd')return [596,46,334,462];
  }
  if(S.id==='v10dietro'){
   if(id==='fionn')return [589,533,370,480];
   if(id==='einar'&&f('p10patto')&&Math.abs(S.x-704)<3&&Math.abs(S.y-775)<3)return [85,523,363,491];
  }
 }
 actorHeight=function(id,y){
  var h=height(id,y);
  if(S.id==='v6riva')return (id==='sigurd'?323:311)+.37*(y-530);
  if(S.id==='v6pietra')return 386+.62*(y-743);
  if(deck())return (id==='magnus'?442:id==='sigurd'?411:399)+.84*(y-860);
  if(chair(id))return h*.79;
  return h;
 };
 floorY=function(x){
  if(S.id==='v6riva')return 521;
  if(deck())return 843;
  return ground(x);
 };
 navigationMesh=function(){
  if(S.id!=='v6riva')return areas();
  // Walk round the bow instead of walking through it. Keep the rear
  // strip wide enough for a second approach to Sigurd after the pickup.
  return {areas:[navRect(774,521,1374,552),navRect(736,521,797,920),navRect(110,762,1401,937)],
          blocked:[navRect(849,560,1401,753)],masks:[]};
 };
 settleFeet=function(spawn){
  settle(spawn);
  // A 7.3 save may have feet or a dropped object under the new bow.
  // Project once on resume, without replaying the entrance.
  if(!spawn&&(deck()||S.id==='v6riva')){
   var cells=navigationMesh().areas;
   function project(p){
    var q=navClosest(cells,p);
    p.x=q.x;p.y=q.y;
   }
   project(S);(S.loose||[]).forEach(function(item){
    if(deck())project(item);
    else {var pt=depositSite(item.x,item.y);item.x=pt.x;item.y=pt.y;}
   });
  }
  if(spawn&&S.id==='v6riva'){S.y=539;S.facing=1;}
  if(spawn&&deck()){
   S.x=five()?691:573;
   S.y=869;
  }
 };
 // Nobody pushes past the others in a small boat. Einar talks and looks out
 // from the free planks amidships, clear of the coiled rope and the gunwale.
 depart=function(x,y,obj,item){
  if(deck()){
   if(!obj||obj.placing||obj.loose)x=clamp(x,330,1105);
   else x=five()?clamp(x,671,723):clamp(x,515,697);
  }
  approach(x,y,obj,item);
 };
 blockActor=function(q){
  if(deck()){
   // Feet belong on the planks in front of the rowing bench. The
   // helmsman and the bow stay clear of both crew formations.
   var row=five()?{yrsa:328,fionn:508,aila:888,sigurd:1072}:
    {magnus:353,sigurd:858,aila:1052};
   if(row[q.actor]){
    q.mx=row[q.actor];
    q.foot=856;q.px=q.mx+(q.mx>710?-189:189);q.py=871;
   }
  }
  block(q);
  var crop=chair(q.actor);
  if(crop){
   q.w=q.ht*crop[2]/crop[3]*.89;q.x=q.mx-q.w/2;
  }
  if(S.id==='v8via'&&q.actor==='leif'&&U.talk&&U.talk.index===2){
   q.direction=1;q.walking=!S.still6;q.gait=.72;
  }
 };
 function seated(crop,x,y,ht){
  var width=crop[2]*ht/crop[3];
  oval(x,y-4,width*.45,ht*.036,'#2c190f53');
  shade(x,y,width,ht,false);
  draw('save');draw('move',x,y);
  draw('img','mare74Pose',-width/2,-ht,width,ht,crop[0],crop[1],crop[2],crop[3]);
  draw('restore');
 }
 // The far shore is behind the gunwale. Repaint only the part that
 // actually obscures legs, using the very same camera as the background.
 function bow(){
  [[985,382,17],[1002,423,25],[1027,435,35],[1062,438,116],[1178,434,62],[1240,429,44],[1284,424,32],[1316,419,18],[1334,415,19],[1353,411,21],[1374,405,12],[1386,401,14],[1400,398,21],[1421,390,21],[1442,387,58]].forEach(function(r){
   draw('save');draw('clip',r[0],r[1],r[2],682-r[1],0);
   mare74BayCamera();scenePic('baia');draw('restore');
  });
 }
 performNPC=function(q){
  var crop=chair(q.actor);
  if(crop)return seated(crop,q.mx,q.foot,q.ht);
  perform(q);
  if(S.id==='v6riva'&&(S.y<=q.foot||S.y>=600))bow();
 };
 hero=function(people){
  var crop=chair('einar');
  if(crop)return seated(crop,S.x,S.y,actorHeight('einar',S.y));
  walk(people);
  if(S.id==='v6riva'&&S.y<600&&S.y>537)bow();
 };
})();

// Translate only the renamed 7.3 reply and the 7.4 title that showed its
// speaker tag. Keep the engine's exact check of the full question, source,
// answer order and all remaining labels.
(function(previous){
 restoreChoice=function(c){
  if(S.id==='i_riparo'&&c&&c.title==='fionn>Fra i massi ci vedrà solo se si gira.'){
   c=JSON.parse(JSON.stringify(c));
   c.title='Fra i massi ci vedrà solo se si gira.';
  }
  if(S.id==='ostaggio'&&c&&c.source&&c.source.id==='fionn'&&
    c.title==='Fionn nasconde il foglio sotto il pane.'&&Array.isArray(c.options)&&
    Array.isArray(c.options[0])&&c.options[0][0]==='Hai il plico a tre pieghe?'){
   c=JSON.parse(JSON.stringify(c));
   c.options[0][0]='Hai il plico piegato in tre?';
  }
  previous(c);
 };
})(restoreChoice);
