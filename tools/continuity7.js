#!/usr/bin/env node
// Run after tools/build.py all. Isolated chapter starts; the observations,
// comparisons, interruptions, save/load and replay use the real engine.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const out=path.resolve(__dirname,'../dist');
let checks=0,reloads=0;
for(const folder of fs.readdirSync(out).filter(p=>p.endsWith('.swiftpm'))){
  const res=path.join(out,folder,'Resources');
  const v=JSON.parse(fs.readFileSync(path.join(res,'book.json'),'utf8')).volume;
  if(![5,6,7].includes(v))continue;
  const code=new vm.Script(fs.readFileSync(path.join(res,'gioco.js'),'utf8'));
  for(const lang of ['it','en']){
    const g=vm.createContext({persist(){return true;}});
    code.runInContext(g);
    g.boot('');g.S.lang=lang;g.play();
    function chapter(c){
      g.enter('c'+String(c).padStart(2,'0'));g.advance(true);
    }
    function reload(raw=g.save()){
      assert(g.boot(raw),'Load '+v+'/'+lang+' '+g.loadIssue);
      g.play();assert.equal(g.S.lang,lang);reloads++;
    }
    function legacy(change){
      const q=JSON.parse(g.save());delete q.pilot7;
      change(q);reload(JSON.stringify(q));
    }
    function inspect(){g.exploreTap6('x6find');}
    function close(){g.exploreTap6('x6exit');}
    function strings(){
      g.paint();
      return g.commands.filter(op=>op[0]==='txt').map(op=>op[1]).join(' ');
    }
    function translated(step){
      for(const [,line] of g.lines(step.after)){
        assert(g.tr(line));if(lang==='en')assert.notEqual(g.tr(line),line);
      }
    }
    if(v===5||v===7){
      chapter(v===5?1:0);assert(g.exploreOpen6());
      const a=g.walkingAtlas6.area(),d=()=>g.S.explore6.paths[a.id];
      const result=a.result.split('~')[lang==='en'?1:0];
      for(const j of v===5?[3,6,7]:[4,1,2,1]){
        g.exploreTap6('x6to:'+j);assert.equal(d().at,j);
        inspect();assert(!g.U.explore6.question);g.exploreTap6('x6dismiss');
      }
      assert(a.proof.every(i=>d().seen.includes(i)));
      g.exploreTap6('x6map');
      assert.doesNotMatch(strings(),/sostenitori|supporters|precedere il traghetto|ahead of the ferry/i);
      g.exploreTap6('x6map');
      // Previously solved Beta 6 observations cannot leak an answer early.
      legacy(q=>{q.explore6.paths[a.id].solved=true;});
      assert(!g.exploreAdvantage6());assert(!g.exploreNotes6().some(n=>n.body===result));
      assert(!strings().includes(result));d().solved=false;close();
      chapter(v===5?13:9);assert(g.exploreOpen6());inspect();
      assert(g.U.explore6.question);g.exploreTap6('x6yes');assert(!d().solved);
      inspect();g.exploreTap6('x6no');reload();
      assert.equal(g.exploreAdvantage6(),result);assert(g.exploreNotes6().some(n=>n.body===result));
      close();
    }
    if(v===5){
      chapter(15);
      const s=g.storyData[15].steps;
      assert.match(s[3].after,/bozza/);
      assert.match(g.trialText6(g.trialsByStep6.c15s4.pages[0].question),/cortile|yard/);
      assert.match(s[4].after,/Bruciò.*Undici giorni/);
      assert.doesNotMatch(s[4].after,/Ingrid/);
      assert.match(s[5].after,/Ingrid.*sigurd>/);
      translated(s[5]);
      translated(s[3]);translated(s[4]);g.say(s[4].after,'',s[4].flag);
      for(const expected of [-1,-1,2,2]){
        assert.equal(g.currentPlate6(g.U.talk),expected);g.advance(false);
      }
      assert.deepEqual(Array.from(g.S.album6),[2]);reload();
      g.say(g.caseLine(s[5]),'','c15s5');
      for(const expected of [3,3,-1,-1,-1]){
        assert.equal(g.currentPlate6(g.U.talk),expected);g.advance(false);
      }
      assert.deepEqual(Array.from(g.S.album6),[2,3]);reload();
      assert(g.caseLine(s[5]).startsWith('sigurd>'));
      legacy(q=>{q.flags.c15s4=true;q.album6=[2];});
      g.say(g.caseLine(s[5]),'','c15s5');
      assert.equal(g.currentPlate6(g.U.talk),3);g.advance(true);
      assert.deepEqual(Array.from(g.S.album6),[2,3]);
      const c=g.storyData[16].steps;
      translated(c[3]);translated(c[4]);assert.equal(g.scenes.c16.tasks[4][1],c[4].goal);
      assert.match(c[3].after,/bozza.*cortile.*Due giorni dopo Fionn/);assert.match(c[4].after,/^fionn>.*seconda riga/);
    }
    if(v===6){
      chapter(3);g.mark('c03s2');assert(g.exploreOpen6());
      const basket=lang==='it'?/cesta è scoperta/:/basket is uncovered/;
      inspect();assert.match(g.U.explore6.say,basket);assert.notEqual(g.U.explore6.icon,'panno');
      reload();assert(g.exploreNotes6().some(n=>basket.test(n.body)));close();
      chapter(6);
      const s=g.storyData[6].steps;
      g.say(s[3].after,'','c06s3');assert.equal(g.currentPlate6(g.U.talk),-1);g.advance(true);
      translated(s[4]);g.say(s[4].after,'','c06s4');
      for(const expected of [-1,1,2]){
        reload();assert.equal(g.currentPlate6(g.U.talk),expected);
        if(expected!==2)g.advance(false);
      }
      g.advance(true);reload();
      assert(!g.U.talk);assert.equal(g.S.log.filter(l=>l[1].includes('Il colpo cadde')).length,1);
      assert.deepEqual(Array.from(g.S.album6),[1,2]);
    }
    if(v===7){
      chapter(10);
      const s=g.storyData[10].steps,tap=id=>g.trialTap6('t6:'+id);
      for(const i of [0,1]){g.performStep(s[i]);g.advance(true);}
      g.combine(...s[2].pair);g.advance(true);g.performStep(s[3],s[3].need);
      assert.equal(g.U.trial6,'c10s3');tap('word0');tap('ok');
      assert(!g.f('c10s3')&&!g.U.talk&&g.has(s[3].need));reload();
      tap('word2');tap('ok');for(const id of ['loc0','loc1','loc2','loc3','loc3','ok'])tap(id);assert.equal(g.U.talk.lines[0][0],'edric');
      assert(g.f('c10s3')&&!g.f('c10s4'));g.advance(true);g.performStep(s[4]);
      assert.equal(g.U.trial6,'c10s4');
      legacy(q=>{
        delete q.trials6.c10s3;q.trials6.c10s4.seen=1;
      });
      assert.equal(g.U.trial6,'c10s4');assert.equal(g.S.trials6.c10s4.seen,0);
      for(const k of [1,3])tap('copy'+k);
      const progress=()=>g.S.trials6.c10s4;
      legacy(q=>{
        delete q.trials6.c10s3;q.trials6.c10s4.index=1;
      });
      assert.equal(progress().focus,1);assert.equal(progress().index,0);reload();
      assert.equal(progress().seen,10);
      for(const k of [0,4,2])tap('copy'+k);
      tap('ok');assert(g.f('c10s4'));g.advance(true);
      chapter(11);
      const boarding=g.storyData[11].steps[5],load=g.storyData[12].steps[1];
      translated(boarding);translated(load);g.performStep(boarding);g.advance(true);
      assert.equal(g.S.id,'c12');g.advance(true);assert(g.exploreOpen6());
      function total(done){
        const note=done?/Sessantaquattro a bordo/:/Quattro aspettano/;
        assert(g.S.notes.some(n=>note.test(n)));
        assert.equal(g.S.notes.filter(n=>/Sessantaquattro a bordo|Quattro aspettano/.test(n)).length,1);
        assert(strings().includes(done?'64 / 64':'60 / 64'));
        inspect();
        assert.match(g.U.explore6.say,done?/Sessantaquattro|Sixty-four/:/Restano quattro|Four from/);
      }
      total(false);close();g.performStep(g.storyData[12].steps[0]);g.advance(true);
      g.performStep(load);for(const id of ['unload','unload','pair'])tap(id);reload();
      assert.equal(g.S.trials6.c12s1.focus,2);assert(g.S.notes.some(n=>/Sessantadue a bordo/.test(n)));
      tap('pair');tap('ok');g.decision(1-load.right);g.advance(true);assert(!g.f(load.flag));
      g.performStep(load);g.decision(load.right);g.advance(true);reload();assert(g.exploreOpen6());total(true);close();
      legacy(q=>{
        for(const [k,raw] of Object.entries(q.memory)){
          const snap=JSON.parse(raw);
          if(snap.trials6?.c10s4)snap.trials6.c10s4.index=1;
          snap.notes=snap.notes.map(n=>n.includes('Quattro aspettano')?'Si imbarcarono in sessantaquattro.':n);
          q.memory[k]=JSON.stringify(snap);
        }
      });
      g.rewind(12);g.advance(true);reload();assert(g.exploreOpen6());total(false);close();
    }
    checks++;
  }
}
assert.equal(checks,6,'Build V, VI and VII before running the continuity checks');
console.log(JSON.stringify({continuity7:checks,reloads}));
