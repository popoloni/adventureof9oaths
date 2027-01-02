// Per-volume notes live outside of S, autosaves and chapter snapshots.
// The host supplies private, offline storage and a real keyboard editor.
var reviewDiary73=(function(){
  function read(){
    try{
      var raw=reviewRead73();
      if(raw==='')return {schema:1,book:book.id,notes:[]};
      var d=JSON.parse(raw);
      if(d.schema===1&&d.book===book.id&&Array.isArray(d.notes)&&d.notes.every(function(n){
        return n&&typeof n.text==='string'&&typeof n.context==='string'&&typeof n.when==='string';
      }))return d;
    }catch(e){}
    return null; // Never replace an unreadable journal with an empty one.
  }
  function count(){
    var d=read();
    return d?d.notes.length:-1;
  }
  function append(context,text){
    if(typeof text!=='string'||!text.trim()||text.length>5000)return false;
    var d=read();
    if(!d)return false;
    d.notes.push({context:context,text:text.trim(),when:new Date().toISOString()});
    try{return reviewWrite73(JSON.stringify(d))===true;}catch(e){return false;}
  }
  function download(){
    var d=read(),now=new Date().toISOString();
    if(!d||!d.notes.length)return false;
    var name='Giuramenti_'+('0'+book.volume).slice(-2)+'_Beta__REVISION_TAG___'+now.slice(0,19).replace(/[-:]/g,'').replace('T','_')+'.txt';
    var rows=['I NOVE GIURAMENTI   /   THE NINE OATHS     ·     Beta '+book.revision,
      'Volume '+book.volume+'   ·   '+book.name+'   /   '+book.edition,book.id,
      'Commenti / Comments   '+d.notes.length+'     ·     '+now,
      '1500 × 1000 px   ·   origine in alto a sinistra / origin at top left'];
    d.notes.forEach(function(n,i){
      rows.push('','────────────────────────────────────────────────────────────',
        '#'+(i+1)+'   ·   '+n.when,n.context,'',n.text,'');
    });
    try{return reviewExport73(name,rows.join('\n'),S.lang)===true;}catch(e){return false;}
  }
  function context(pin,display){
    var ch=page().ch,k=task(),who=heroId(),d=U.talk&&U.talk.lines[U.talk.index],exp=S.explore6,
      trail=exp&&exp.active&&exp.paths[exp.active],trial=U.trial6&&S.trials6&&S.trials6[U.trial6],
      title=tr(titles[ch][0])+'   ·   '+tr(titles[ch][1]),
      panel=U.panel||(U.mode==='end'?'end':d?'dialogue':U.choices?'choice':activeShot()||'play'),
      detail=[S.id,S.room,panel].join('   /   ');
    var out=[title,detail+'   ·   '+S.lang.toUpperCase()+'   ·   '+(names[who]||who)];
    if(book.beta===8){
      if(typeof world8!=='undefined')out.push.apply(out,world8.context());
      else out.push([S.id,S.room,S.stage||0,U.selected||'—',Object.keys(S.flags).slice(-1)[0]||'—'].join(' · '));
    }
    if(pin)out.push(caseL('Punto','Point')+'   x='+pin.x+', y='+pin.y+
      '   ('+(pin.x/15).toFixed(1)+'%, '+(pin.y/10).toFixed(1)+'%)');
    if(k)out.push(caseL('Obiettivo','Objective')+'   ['+k[0]+']   '+tr(k[1]));
    if(d)out.push(caseL('Battuta','Line')+' '+(U.talk.index+1)+'/'+U.talk.lines.length+'   '+(names[d[0]]||d[0])+'   «'+tr(d[1])+'»');
    if(U.choices)out.push(caseL('Scelta','Choice')+'   '+tr(U.choices.title));
    if(U.puzzle)out.push(caseL('Enigma','Puzzle')+'   '+U.puzzle);
    if(trial)out.push(caseL('Prova','Trial')+'   '+U.trial6+'   '+JSON.stringify(trial));
    if(trail)out.push(caseL('Esplora','Explore')+'   '+exp.active+'   #'+trail.at+(trail.map?'   [map]':''));
    if(U.panel)out.push(caseL('Pagina','Page')+'   '+(1+(U.panel==='log'?U.logPage:U.page||0)));
    if(S.inquiry&&S.inquiry.site)out.push(caseL('Luogo','Site')+'   '+JSON.stringify(S.inquiry.site));
    var strings=[],images=[];
    display.forEach(function(c){
      if(c[0]==='txt'&&typeof c[1]==='string'&&c[1].trim()&&!strings.includes(c[1]))strings.push(c[1]);
      if(c[0]==='img'&&!images.includes(c[1]))images.push(c[1]);
    });
    if(strings.length)out.push(caseL('Sullo schermo','On screen')+'   '+strings.join('  /  '));
    if(images.length)out.push(caseL('Tavole','Artwork')+'   '+images.join(', '));
    if(U.selected)out.push(caseL('Oggetto','Selected')+'   '+U.selected);
    return {title:title,pin:pin,subtitle:(k?tr(k[1]):detail)+(pin?'   ·   x='+pin.x+', y='+pin.y:''),body:out.join('\n')};
  }
  return {count:count,append:append,download:download,context:context};
})();
