#!/usr/bin/env node
// Run after tools/build.py all. Start at the listed chapter for each focused
// probe. All movement, discoveries, wrong turns and deductions use tap targets.
// These probes are in addition to the complete runs in tools/series.js.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const out=path.resolve(__dirname,'../dist');
const routeChapters={2:[2,6,7,16,5,8],3:[2,10,13],4:[3,12,19],5:[13,4,18,19],6:[2,4,10,17],7:[9,11,13,14]};
const counts={books:0,areas:0,sites:0,visits:0,taps:0,maps:0,restores:0,wrong:0,solved:0,follow:0,locks:0,shortcuts:0,feet:0};
const newLocations=new Set();
for(const pkg of fs.readdirSync(out).filter(p=>p.endsWith('.swiftpm'))){
  const res=path.join(out,pkg,'Resources');
  const book=JSON.parse(fs.readFileSync(path.join(res,'book.json'),'utf8'));
  if(!book.series)continue;
  const v=book.volume,images=fs.readdirSync(res);
  const compiled=new vm.Script(fs.readFileSync(path.join(res,'gioco.js'),'utf8'));
  counts.books++;
  for(const lang of ['it','en']){
    let raw='',at=v+'/'+lang;
    const g=vm.createContext({persist(s){raw=s;return true;}});
    compiled.runInContext(g);
    function paint(){
      g.paint();
      for(const op of g.commands){
        if(op[0]==='img')assert(images.includes(op[1]+'.webp'),at+' missing asset '+op[1]);
        if(op[0]==='txt')assert(op[1]?.trim()&&!op[1].includes('~'),at+' missing text '+op[1]);
        for(const n of op)if(typeof n==='number')assert(Number.isFinite(n),at+' bad draw');
      }
      if(g.U.panel==='explore6'){
        const a=g.walkingAtlas6.area(),site=d(),i=site.at;
        const room=a.room?.(i,g.page().ch,site)||a.sites[i][1];
        if(g.episodeFloors?.[room]||g.expeditions6.views[room]){
          const shadow=g.commands.find(op=>op[0]==='oval'&&op[5]==='#030d17a6');
          // A reconstruction fills the screen. Do not lay a walking player
          // across either a close-up or a scene illustrated at another scale.
          if(v===2&&a.id==='caithness'&&(i===2||i===4)){
            assert.equal(room,'carro744');
            assert(!shadow&&a.reconstruction(g.page().ch),at+' missing close-up');
            assert(g.commands.some(op=>op[0]==='img'&&op[1]===room&&op[4]===1500&&op[5]===1000&&op[8]>0&&op[8]<900));
            return;
          }
          if(v===5){
            const insert=a.id==='voci'&&i===6&&g.page().ch>=13?'vicolo744':
              a.id==='voci'&&i===0&&g.f('c15s4')?'incendio744':
              a.id==='flotta'&&i===(g.f('c18s0')?4:5)?'ragazzi744':null;
            if(insert){
              assert.equal(room,insert);
              assert(!shadow&&a.reconstruction(g.page().ch),at+' missing reconstruction '+insert);
              assert(g.commands.some(op=>op[0]==='img'&&op[1]===room&&op[4]===1500&&op[5]===1000));
              newLocations.add(v+'/'+room);
              return;
            }
          }
          assert(shadow,at+' no foot contact');
          const y=shadow[2]+2;
          const lane=g.expeditions6.views[room];
          if(lane){
            // 7.5 repaints some places in II at another hour of the day.
            const hour=v===2&&{porta744:'porta75',rimessa744:'rimessa75',camera744:'camera75',corte744:'cortesera75',
              pozzo744:g.page().ch===16?'pozzosera75':'pozzo75',torre744:'torrealba75'}[room];
            assert(g.commands.some(op=>op[0]==='img'&&(op[1]===room||op[1]===hour)),at+' unpainted '+room);
            assert(shadow[1]>=lane[0]&&shadow[1]<=lane[1]&&y===lane[2],at+' unsafe lane '+room+' at '+[shadow[1],y]+' in '+lane);
            newLocations.add(v+'/'+room);
          }else assert(g.episodeFloor(room).areas.some(r=>g.inside(r,shadow[1],y)),at+' '+room+' unsafe '+shadow[1]+','+y);
          counts.feet++;
        }
      }
    }
    function tap(id){
      paint();
      const p=g.targets.find(t=>t.id===id);
      assert(p,at+' missing target '+id+' / '+g.targets.map(t=>t.id));
      const x=p.x+p.w/2,y=p.y+p.h/2;
      assert.equal(g.at(x,y),id,at+' overlap '+id+' / '+g.at(x,y));
      g.event('down',1,x,y,g.T+300);
      g.event('up',1,x,y,g.T+45);
      counts.taps++;
    }
    function chapter(c,flags=[]){
      at=v+'/'+lang+'/'+c;
      g.boot('');g.S.lang=lang;g.play();g.enter('c'+String(c).padStart(2,'0'));
      if(g.U.talk)g.advance(true);require('./puzzle-route.js').funeral(g);
      if(v===2&&c===5){
        // The channel is open only during the stop. Reach the helm first.
        for(const step of g.episode().steps.slice(0,3)){
          paint();assert(!g.targets.some(t=>t.id==='explore6'),at+' premature stop');
          g.performStep(step,step.need||'');
          if(g.U.choices)g.decision(step.right);
          if(g.U.talk)g.advance(true);
          assert(g.f(step.flag),at+' missing '+step.flag);
        }
      }
      // Build the post-event checkpoints through mark, so moving to a
      // flooded or newly unlocked view also projects feet onto its floor.
      for(const f of flags)g.mark(f);
      g.tick(g.T+1200);
      tap('explore6');assert.equal(g.U.panel,'explore6');
      return g.walkingAtlas6.area();
    }
    function saveLoad(){
      const str=raw;
      assert(g.boot(str),at+' load '+g.loadIssue);g.play();
      assert.equal(g.U.panel,'explore6',at);
      assert.equal(JSON.stringify(g.S),str,at+' non-idempotent resume');
      counts.restores++;
    }
    function d(){return g.S.explore6.paths[g.walkingAtlas6.area().id];}
    function navigate(a,dest){
      const seen=new Set(),pending=[[d().at,[]]];
      while(pending.length){
        const [i,trail]=pending.shift();
        if(seen.has(i))continue;
        seen.add(i);
        if(i===dest){
          for(const j of trail){tap('x6to:'+j);assert.equal(d().at,j,at);counts.visits++;}
          return;
        }
        for(const e of a.edges.split(' ')){
          if(!e.includes(i)||a.lock?.(e,g.page().ch,d()))continue;
          const j=Number(e.replace(String(i),''));
          pending.push([j,trail.concat(j)]);
        }
      }
      throw Error(at+' unreachable '+dest+' from '+d().at);
    }
    function solve(a){
      const order=lang==='it'?a.proof.slice():a.proof.slice().reverse();
      for(const k of order){
        navigate(a,k);tap('x6find');assert(d().seen.includes(k),at);
        tap('x6dismiss');saveLoad();
      }
      navigate(a,a.here);tap('x6find');
      assert(g.U.explore6.question,at);
      tap(a.right?'x6no':'x6yes');assert(!d().solved,at);
      counts.wrong++;tap('x6dismiss');tap('x6find');tap(a.right?'x6yes':'x6no');
      assert(d().solved&&g.exploreAdvantage6(),at);
      counts.solved++;saveLoad();
    }
    const areas=g.expeditions6.areas;
    assert.equal(areas.length,routeChapters[v].length);
    for(const [index,chapterNo] of routeChapters[v].entries()){
      const a=chapter(chapterNo);
      assert.equal(a.id,areas[index].id,at);
      if(lang==='it'){counts.areas++;counts.sites+=a.sites.length;}
      const baseline=JSON.stringify([g.S.flags,g.S.bag,g.S.x,g.S.y,g.S.id]);
      for(const k of a.actions)assert(g.storyData.some(c=>c.steps.some(t=>t.flag===k)),at+' broken step '+k);
      tap('x6map');saveLoad();paint();assert(d().map);tap('x6map');counts.maps++;
      solve(a);
      for(let j=0;j<a.sites.length;j++){
        navigate(a,j);tap('x6find');paint();tap('x6dismiss');
      }
      assert.equal(d().seen.length,a.sites.length,at);
      assert.equal(g.exploreNotes6().length,a.sites.length+1,at);
      tap('x6map');
      const old=d().at;
      tap('x6again:0');assert.equal(d().at,0);assert(!d().map);
      tap('x6map');tap('x6again:'+old);assert.equal(d().at,old);
      counts.shortcuts+=2;
      assert.equal(JSON.stringify([g.S.flags,g.S.bag,g.S.x,g.S.y,g.S.id]),baseline,at+' walk changed story');
      const corrupt=JSON.parse(raw);corrupt.explore6.paths[a.id].at=999;
      assert(!g.validStory(corrupt),at+' bad exploration accepted');
      const pos=d().at;tap('x6exit');assert(!g.U.panel);tap('explore6');assert.equal(d().at,pos);
      paint();
      if(g.targets.some(t=>t.id==='x6track')){
        tap('x6track');assert(!g.U.panel&&g.U.walk,at);counts.follow++;
      }else tap('x6exit');
      if(v===2&&chapterNo===5){
        assert(g.U.walk,at+' missing link back to the ship');
        for(let i=0;i<240&&!g.f('c05s3');i++)g.tick(g.T+80);
        if(g.U.talk)g.advance(true);
        paint();
        assert(g.f('c05s3')&&!g.walkingAtlas6.area(),at+' channel after departure');
        assert(!g.targets.some(t=>t.id==='explore6'),at+' stop still available');
        assert(g.boot(raw));g.play();paint();
        assert(g.f('c05s3')&&!g.walkingAtlas6.area(),at+' restored channel after departure');
      }
      g.rewind(chapterNo);assert(!g.S.explore6,at+' rewind kept later observations');
    }
    function blocked(c,from,to,flags){
      const a=chapter(c,flags);navigate(a,from);tap('x6to:'+to);
      assert.equal(d().at,from,at);assert(g.U.explore6.say,at);counts.locks++;tap('x6exit');
    }
    // The player can leave a location, advance the plot and open the
    // map again in the very same chapter after it has become inaccessible.
    function stranded(c,site,flag){
      const a=chapter(c);navigate(a,site);tap('x6exit');
      g.S.flags[flag]=true;tap('explore6');
      assert.notEqual(d().at,site,at+' cut off');
      tap('x6map');paint();assert(!g.targets.some(t=>t.id==='x6again:'+site),at+' bypass via map');
      tap('x6exit');
    }
    if(v===2){
      blocked(9,1,4);blocked(12,7,8);
      // The usual atlas loop starts at one chapter per area. Check the
      // additional locations unlocked by the race, the letter and the flood,
      // and the different destinations around the fort later in the story.
      for(const [ch,index,key,flags] of [
        [1,0,'sbarco744',['c01s3']],[4,4,'camera744'],
        [6,5,'lettera744',['c06s0','c06s1','c06s2','c06s3']],
        [10,4,'presidio744',['c10s0']],[11,5,'grata744'],[11,7,'archivio744'],
        [11,7,'allagato744',['c11s0','c11s1']],
        [13,7,'sigilli744'],[14,4,'banco744'],[15,7,'reliquie745'],[17,4,'aldred744'],[18,7,'magazzino744']
      ]){
        const a=chapter(ch,flags);navigate(a,index);
        assert.equal(a.sites[index][1],key);
        tap('x6find');saveLoad();paint();
        assert.equal(d().at,index);assert(d().seen.includes(index));
        tap('x6exit');
      }
    }
    if(v===3){blocked(15,4,7);blocked(15,8,7);}
    if(v===4){blocked(13,6,7);blocked(13,4,7);blocked(13,8,7);}
    if(v===5){blocked(16,0,1,['c15s4']);blocked(16,2,1,['c15s4']);stranded(15,1,'c15s4');}
    if(v===6){blocked(3,4,5,['c03s2']);blocked(5,8,5);blocked(9,1,0);blocked(9,2,5);}
    if(v===7){blocked(12,4,5);blocked(12,2,5);blocked(12,8,5);blocked(13,2,5,['c13s0']);stranded(11,5,'c11s4');}
  }
}
assert.equal(counts.books,6);assert(counts.follow>0);
counts.newViews=newLocations.size;assert.equal(counts.newViews,140,[...newLocations].join(' '));
console.log('PASS exploration IT + EN',counts);
