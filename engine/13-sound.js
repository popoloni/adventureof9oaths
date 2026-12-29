// The adapters own players. Only changed loop levels cross the JS/native
// boundary. A one-shot is an event, never part of a save or a paint operation.
var loops={},duckUntil=0,mutedScene=false;
function emitSound(name,v){
  if(typeof audioBus==='function')audioBus(name,v);
}
function soundCue(name){
  if(restoringChoice||!S||!U||U.mode!=='play')return;
  var event=name==='echo';
  if(event)duckUntil=T+1580;
  var level=S.mix[event?3:2]/100;
  if(level>0)emitSound(name,level*(name==='step'?.30:.8));
}
function syncSound(){
  var mute=!!U.panel&&U.panel!=='puzzle'&&U.panel!=='inquiry'&&U.panel!=='explore6'&&U.panel!=='trial6'&&U.panel!=='field6';
  var sea=['tempesta','nave','marea','riva','porto','scogli','isola','passerella','ovest'].includes(S.room);
  var storm=S.room==='tempesta',quiet=U.choices||activeShot()||U.talk;
  var duck=T<duckUntil?.16:1,play=U.mode==='play';
  var levels={music:S.music&&!mute?S.mix[0]*.006*duck*(quiet?.46:1):0,
    wind:!mute&&play?S.mix[1]*.01*duck*(storm?.85:sea?.35:['vallo','cortile','strada','bosco','campo'].includes(S.room)?.21:0):0,
    sea:!mute&&play&&sea?S.mix[1]*.01*duck*(storm?.82:.48):0};
  if(mute&&!mutedScene)emitSound('stopEffects',0);
  mutedScene=mute;
  Object.keys(levels).forEach(function(k){
    if(loops[k]!==levels[k]){loops[k]=levels[k];emitSound(k,levels[k]);}
  });
}
function mixPage(){
  paper();txt('Audio',750,164,50,ink,'book');
  var labels=['Musica','Ambiente','Azioni','Eventi'];
  labels.forEach(function(label,i){
    var y=301+124*i;
    txt(label,241,y,35,ink,'book','left',232);
    ribbon('quieter:'+i,'−',542,y,116,76);
    box(626,y-10,359,20,10,'#b39870');
    if(S.mix[i])box(626,y-10,359*S.mix[i]/100,20,10,'#215f60');
    ribbon('louder:'+i,'+',1068,y,116,76);
    txt(S.mix[i]+'%',1207,y,31,ink);
  });
  ribbon('silence','Silenzio',508,811,362,81);
  ribbon('defaultsMix','Ripristina',970,811,362,81);
}
function mixControl(id){
  if(id==='audio'){panel('mix','menu');return true;}
  if(U.panel!=='mix')return false;
  if(id==='silence')S.mix=[0,0,0,0];
  else if(id==='defaultsMix'){S.mix=[65,45,75,90];S.music=true;}
  else if(/^(louder|quieter):[0-3]$/.test(id)){
    var i=Number(id.slice(-1));S.mix[i]=clamp(S.mix[i]+(id[0]==='l'?10:-10),0,100);
    if(!i)S.music=S.mix[0]>0;
  }else return false;
  save();return true;
}
