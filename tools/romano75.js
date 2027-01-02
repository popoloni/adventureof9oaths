#!/usr/bin/env node
// Volume II · 7.5 and 8.0. Who tells the story, what the notebook says, where each
// hint points, which light a place has, and how an open 7.4 dialogue goes on.
// node tools/romano75.js [dist or unpacked ZIP directory]
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const dist=process.argv[2]||path.resolve(__dirname,'../dist');
const script=new vm.Script(fs.readFileSync(path.join(dist,'UltimoRomano.swiftpm/Resources/gioco.js'),'utf8'));
const json=JSON.stringify,own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const named={lucio:'Lucius',einar:'Einar',sigurd:'Sigurd',aila:'Aila',fionn:'Fionn',anna:'Anna'};
// Words between quotation marks belong to whoever says them.
const unquoted=s=>s.replace(/«[^»]*»|“[^”]*”/g,'');
const has=(s,w)=>new RegExp('(?<!\\p{L})'+w+'(?!\\p{L})','u').test(s);

for(const lang of ['it','en']){
  const g=vm.createContext({persist:()=>true});script.runInContext(g);g.boot('');
  assert(['7.5','8.0','8.0.1','8.0.2'].includes(g.book.revision),g.book.revision);assert.equal(g.book.volume,2);
  const english=g.translations.en,count={voice:0,explore:0,signed:0,notes:0,hints:0,places:0,resumed:0};
  const shown=s=>{
    if(lang==='it')return s;
    assert(own(english,s),'no English: '+s);return english[s];
  };
  const scene=c=>'c'+String(c).padStart(2,'0');
  const load=q=>{assert(g.boot(typeof q==='string'?q:json(q)),g.loadIssue);g.play();g.frame(900);};
  function begin(c){const q=g.reviewStart73(scene(c));q.lang=lang;load(q);assert.equal(g.S.id,scene(c));}
  const drain=()=>{for(let i=0;g.U.talk;i++){assert(i<90);g.advance(true);}};
  const rows=text=>(text||'').split('|').filter(Boolean).map(l=>{
    const m=/^([a-z0-9]+)>(.*)$/.exec(l);return m?[m[1],m[2]]:[null,l];});

  // 1 · From I to XVIII the hero tells the story. Nobody tells it about
  // himself by name: not in the scenes, the trials, Explore or the clues.
  for(let c=1;c<19;c++){
    begin(c);const who=named[g.heroId()],chapter=g.storyData[c];
    const own_=(s,where)=>{count.voice++;assert(!has(unquoted(s),who),where+' · '+who+' tells this about himself: '+s);};
    for(const [id,text] of rows(chapter.intro))if(id==='n')own_(shown(text),chapter.id);
    for(const a of [...chapter.steps,...chapter.extras])
      for(const [id,text] of [...rows(a.after),...rows(a.wrong)])if(id==='n')own_(shown(text),a.flag);
    for(const a of chapter.steps)for(const p of g.trialsByStep6[a.flag]?.pages||[])
      if(Array.isArray(p.question)&&g.trialsByStep6[a.flag].title&&a.flag!=='c09s0')own_(p.question[lang==='it'?0:1],a.flag+' trial');
    for(const note of g.fieldNotes6()){
      // A testimony carries the name of its witness, who may name the hero.
      const by=/ · (\p{L}+)$/u.exec(note.title)||/^(\p{Lu}\p{L}+) • /u.exec(note.body);
      if(by&&Object.values(named).includes(by[1])&&by[1]!==who)count.signed++;
      else own_(note.body.replace(/^\p{Lu}\p{L}+ • /u,''),chapter.id+' clue');
      // In IV Sigurd holds the notebook, and the yard was seen by Einar.
      if(c===4&&/^(Cortile|Yard) · Einar$/.test(note.title))assert.match(note.body,/Sigurd ha lasciato|Sigurd let/);
    }
    const area=g.expeditions6.areas.find(a=>a.on(c));
    if(!area)continue;
    const all=area.sites.map((_,i)=>i),d={at:0,when:g.S.id,x:0,visited:all,seen:all,map:false,solved:true};
    const say=(t,where)=>{if(t){count.explore++;own_(String(t).split('~')[lang==='it'?0:1],chapter.id+' Explore '+where);}};
    area.sites.forEach((site,i)=>{
      d.at=i;say(area.description7?.(i,c,d)||site[3],'site '+i);say(area.returned?.(i,c,d),'again '+i);});
    for(const key of ['quest','ask','retry','result'])say(area[key],key);
    for(const t of area.answers||[])say(t,'answer');
    for(const edge of area.edges.split(' '))for(const solved of [true,false])say(area.lock?.(edge,c,{...d,solved}),'lock '+edge);
  }

  // 2 · “What we know” used to repeat the last words of a scene, unsigned.
  // Now each note stands alone, and a secret stays with those who know it.
  const closing=new Set(),wraps=[],wrap=g.wrap;
  for(const c of g.storyData)c.steps.forEach((a,i)=>{
    if(a.kind==='='||i===c.steps.length-1)closing.add(rows(a.after).pop()[1]);});
  assert.equal(closing.size,23);
  g.wrap=(text,n)=>{wraps.push(text);return wrap(text,n);};
  function notebook(){
    const faces=[],notes=[];g.U.panel='book';
    for(let p=1;p<g.bookCount();p++){
      g.U.page=p;wraps.length=0;g.paint();
      const words=g.commands.filter(o=>o[0]==='txt').map(o=>o[1]);
      if(words.includes(g.tr('Quello che sappiamo')))notes.push(...wraps.slice(-g.S.notes.slice(notes.length,notes.length+5).length));
      else for(const k of Object.keys(g.names))if(words.includes(g.names[k]))faces.push(k);
    }
    g.U.panel='';g.U.page=0;return {faces,notes};
  }
  const secrets={
    it:{letters:/rapporti a Niall/,piece:/bruciato il foglietto/,key:/portassi il suo nome/},
    en:{letters:/reports/,piece:/burned the note/,key:/bear his name/}
  }[lang];
  for(let c=1;c<20;c++){
    begin(c);const hero=g.heroId(),{faces,notes}=notebook();
    if(['8.0.1','8.0.2'].includes(g.book.revision)){
      const discoveries=Array.from(g.storyData.slice(0,c).flatMap(ch=>ch.steps.filter(a=>a.memo).map(a=>a.memo)));
      assert.equal(discoveries.length,c*2,scene(c)+' two discoveries per preceding chapter');
      assert.deepEqual(Array.from(g.S.notes),discoveries,scene(c)+' stale or missing checkpoint notes');
    }
    assert.equal(notes.length,g.S.notes.length,scene(c));
    for(const note of notes){
      count.notes++;assert(note.length>40&&/[.”»]$/.test(note),scene(c)+' '+note);
      assert(!closing.has(note)&&![...closing].some(l=>english[l]===note),scene(c)+' still quotes a scene: '+note);
      if(c<19)assert(!has(unquoted(note),named[hero]),scene(c)+' '+hero+' reads about himself: '+note);
    }
    const reads=re=>notes.some(s=>re.test(s));
    assert.equal(reads(secrets.letters),c>14&&['fionn','aila'].includes(hero),scene(c)+' the reports');
    assert.equal(reads(secrets.piece),c>7&&(hero==='fionn'||hero==='aila'&&g.f('c14s4')),scene(c)+' the piece');
    assert.equal(reads(secrets.key),c>16&&hero==='sigurd',scene(c)+' the key');
    // Lucius is listed once the door opens, in X.
    assert.equal(faces.includes('lucius'),c>9,scene(c)+' faces '+faces);
  }
  // The dialogue log keeps the same secret with a single signed entry.
  for(const [c,entries] of [[17,1],[18,1]]){
    begin(c);g.U.panel='log';const seen=[];
    const pages=Math.ceil(g.S.log.length/5);
    for(let p=0;p<pages;p++){
      g.U.logPage=p;wraps.length=0;g.paint();
      if(g.U.logPage<p)break;
      seen.push(...wraps.filter(s=>/da soli sul Vallo|talked alone on the Wall/.test(s)));
      assert(!g.commands.some(o=>o[0]==='txt'&&o[1]==='n'),scene(c)+' unsigned entry');
    }
    assert.equal(seen.length,entries,scene(c)+' log');
  }
  g.wrap=wrap;

  // 3 · A hint says where to go. None only asks to look for a name.
  const hints=new Set();
  for(const c of g.storyData)for(const a of c.steps){
    const goal=shown(a.goal),hint=shown(a.hint),row=g.scenes[c.id].tasks.find(t=>t[0]===a.flag);
    assert(!/^Cerca «|^Find “|interactive points/.test(a.hint+hint),a.flag+' '+hint);
    assert(!/^Usa |^Use /.test(goal),a.flag+' '+goal);assert(goal.length<47,a.flag+' '+goal);
    assert(hint.length>20&&!hints.has(hint),a.flag+' '+hint);hints.add(hint);
    assert.equal(row[1],a.goal);assert.equal(row[2],a.hint);count.hints++;
  }

  // 4 · One moment has one light, in the scene, its close-ups and Explore.
  const light={
    2:{rimessa744:'rimessa75',porta744:'porta75'},3:{rimessa744:'rimessa744'},
    4:{rimessa744:'rimessa75',porta744:'porta75',camera744:'camera75',partenza_v745:'partenza75'},
    10:{corte744:'cortesera75'},11:{pozzo744:'pozzo744',corte744:'corte744'},13:{pozzo744:'pozzo75'},
    16:{pozzo744:'pozzosera75',torre744:'torre744'},18:{pozzo744:'pozzo75',torre744:'torrealba75'}
  };
  for(const c of Object.keys(light))for(const [asked,drawn] of Object.entries(light[c])){
    begin(Number(c));g.commands=[];g.draw('img',asked,0,0,1500,1000);
    assert.equal(g.commands[0][1],drawn,scene(c)+' '+asked);count.places++;
  }

  // 5 · A dialogue saved in 7.4.6 goes on with the lines added since. One
  // saved past the line that changed keeps its own ending.
  const before={
    c04s3:{c:4,keep:9,rest:['n>Fionn si alza dalla botte. Noi cinque salpiamo con Svan, Ketil e l’equipaggio.','ketil>La tua casa non scappa, Sigurd. Tieni la cima!']},
    c08s4:{c:8,keep:6,rest:['n>Fionn gira la pedina che nascondeva il messaggio. Tre tagli come sulla guaina. La rimette in tasca.']}
  };
  for(const [flag,{c,keep,rest}] of Object.entries(before)){
    const step=g.storyData[c].steps.find(a=>a.flag===flag),fresh=rows(step.after);
    const old=[...fresh.slice(0,keep),...rows(rest.join('|'))].map(([id,t])=>[id||g.storyData[c].hero,t]);
    for(let index=0;index<old.length;index++){
      begin(c);const q=JSON.parse(g.save());
      for(const a of g.storyData[c].steps)q.flags[a.flag]=true;
      q.talk={lines:old,index,next:null,step74:flag};q.log.push([g.names[old[index][0]],old[index][1]]);
      load(q);
      const lines=JSON.parse(json(g.U.talk.lines));
      assert.equal(g.U.talk.index,index,flag+' moved');
      assert.equal(lines.length,index<=keep?fresh.length:old.length,flag+' '+index);
      for(const [,text] of lines)shown(text);
      if(index===keep)assert.equal(g.S.log.at(-1)[1],lines[keep][1],flag+' log');
      count.resumed++;
    }
  }
  // Sentences reworded since 7.4.6 change in the log as well, once.
  for(const [old,now] of Object.entries(g.reworded75)){
    assert.notEqual(old,now);assert.equal(english[old],english[now]);
    begin(18);const q=JSON.parse(g.save());q.log.push([g.names.n,old]);load(q);
    assert.equal(g.S.log.at(-1)[1],now);
  }
  console.log('PASS II',g.book.revision,lang,count);
}
