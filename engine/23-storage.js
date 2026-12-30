// Three independent manual slots. The automatic copy is kept separately.
// Storage is read only on opening the list or committing an action.
function checkpoint(){if(S&&U&&S.started&&U.mode!=='title')save();}
function slotRead(i){
  try{
    if(!reviewSession73&&typeof readSlot!=='function')return {failed:true};
    var raw=reviewSession73?reviewSession73.slots[i]:readSlot(i);
    if(!raw)return null;
    var state=decodeSave(raw);
    if(!state||!state.started)return {failed:true,issue:loadIssue};
    return {raw:raw,room:state.room,chapter:scenes[state.id].ch,flags:state.flags,when:state.savedAt,won:state.won};
  }catch(e){return {failed:true};}
}
function slotsOpen(origin,status){
  U.slotBack=origin;panel('saves',origin);
  U.records=[null,slotRead(1),slotRead(2),slotRead(3)];
  U.status=status||'';
}
function slotAction(id){
  if(id==='saves'){checkpoint();slotsOpen(U.panel);return;}
  if(id.indexOf(':')>0){
    U.slot=Number(id.slice(-1));U.loading=id.indexOf('load:')===0;
    if(U.loading||U.records[U.slot]){U.panel='checkSlot';return;}
    id='doSave';
  }
  var i=U.slot,origin=U.slotBack;
  if(id==='doSave'){
    if(!S.started||U.mode!=='play')return;
    var ok=false;
    try{
      var copy=JSON.parse(save());copy.savedAt=Date.now();
      if(reviewSession73){reviewSession73.slots[i]=JSON.stringify(copy);ok=true;}
      else ok=writeSlot(i,JSON.stringify(copy))===true;
    }catch(e){}
    slotsOpen(origin,ok?'Partita salvata.':'Salvataggio non riuscito. Controlla lo spazio disponibile.');
  }else if(id==='doLoad'){
    var slot=slotRead(i),prefs={lang:S.lang,music:S.music,fast:S.fast,still6:S.still6,guida:S.guida,assist:S.assist,mix:S.mix};
    if(!slot||slot.failed||!boot(slot.raw)){
      slotsOpen(origin,'Impossibile leggere la partita.');return;
    }
    Object.keys(prefs).forEach(function(k){S[k]=prefs[k];});
    delete S.savedAt;
    play();save();
  }
}
function slotDate(ms){
  if(!ms)return '';
  var d=new Date(ms);
  function pad(n){return ('0'+n).slice(-2);}
  return pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear()+'   '+pad(d.getHours())+':'+pad(d.getMinutes());
}
function slotPage(){
  paper();
  txt('Salvataggi',750,160,52,ink,'book');
  var ok=S.started&&U.mode==='play';
  var info=autoFailed?'Salvataggio automatico non disponibile.':S.started?'Continua riprende dalla copia automatica.':'Scegli una partita salvata.';
  txt(info,750,223,30,autoFailed?'#8f2121':'#653c22','normal','center',1060);
  for(var i=1;i<=3;i++){
    var s=U.records[i],y=346+(i-1)*164;
    line([198,y-81,1301,y-81],'#874e305c',2);
    if(s&&!s.failed)slotPicture(s.room,191,y-48,s.chapter,s.flags);
    var cx=s&&!s.failed?212:258,cy=s&&!s.failed?y+29:y;
    oval(cx,cy,26,26,ink);txt(String(i),cx,cy,27,cream,'book');
    var title=!s?'Spazio libero':s.failed?s.issue||'Partita non leggibile':titles[s.chapter][1];
    txt(title,355,y-(s&&!s.failed?21:0),35,ink,'book','left',462);
    if(s&&!s.failed)txt(tr(titles[s.chapter][0])+'   ·   '+slotDate(s.when),355,y+31,26,'#723b1f','normal','left',462);
    if(ok)ribbon('save:'+i,'Salva',938,y,189,76);
    if(s&&!s.failed)ribbon('load:'+i,'Carica',1171,y,215,76,true);
  }
  if(U.status)txt(U.status,750,817,31,U.status==='Partita salvata.'?'#215745':'#8c201e','book','center',1030);
  else if(reviewSession73)txt(caseL('Debug · Queste copie si cancellano uscendo dalla revisione.','Debug · These slots disappear when you leave review.'),750,817,29,'#673b22','italic','center',1048);
  else txt('Le copie manuali restano anche se ricominci.',750,817,29,'#673b22','italic','center',1048);
}
function slotQuestion(){
  box(0,0,1500,1000,0,'#06162bca');box(227,247,1046,504,20,ocean,gold,3);
  txt(U.loading?'Caricare questa partita?':'Sovrascrivere la copia?',750,340,50,cream,'book','center',940);
  var s=U.records[U.slot];
  txt(tr('Spazio ')+U.slot+(s&&!s.failed?'   ·   '+tr(titles[s.chapter][1]):''),750,429,35,gold,'book','center',928);
  txt(U.loading?'Sostituirai la partita automatica in corso.':'La copia precedente in questo spazio verrà sostituita.',750,512,32,cream,'normal','center',922);
  ribbon('back','Annulla',529,627,344,84);
  ribbon(U.loading?'doLoad':'doSave',U.loading?'Carica':'Salva',970,627,345,84,true);
}
