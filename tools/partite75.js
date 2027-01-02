#!/usr/bin/env node
// Volume II · 7.5 and 8.0. Four complete games, touch by touch. Each rewritten or
// repainted line shows what it says, every person answers when he is not the
// next step, and the same hour lights a place wherever it is drawn.
// Generate the traces first: TRACES=dir node tools/touch-series.js 2
// node tools/partite75.js TRACES [dist or unpacked ZIP directory]
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const [traces,dist=path.resolve(__dirname,'../dist')]=process.argv.slice(2);
assert(traces,'Supply the touch traces directory');
const script=new vm.Script(fs.readFileSync(path.join(dist,'UltimoRomano.swiftpm/Resources/gioco.js'),'utf8'));
const json=JSON.stringify;
// Line, the painting behind it, who stands in it, what else must be drawn.
const crew='aila einar fionn ketil sigurd svan yrsa',flooded='aila einar lucius mara sigurd';
const plan={
  'c03s2:0':['rimessa744','einar sigurd svan','fidchell74'],'c03s3:2':['tavolo744','','fidchell74 tools'],
  'c04:0':['camera75','sigurd'],'c04s0:0':['camera75','sigurd','tuniche_v745'],'c04s0:3':['camera75','runa sigurd'],
  'c04s1:0':['camera75','runa sigurd'],'c04s2:0':['camera75','runa sigurd','partenza75'],
  'c04s3:5':['porto','aila einar'],'c04s3:8':['porto','einar runa'],'c04s3:9':['salpa744',crew,'oggetti'],
  'c04s3:10':['salpa744','aila fionn'],'c04s3:11':['salpa744','aila fionn'],'c04s3:13':['salpa744','ketil sigurd'],
  'c05s1:0':['presa75'],'c05s3:4':['polso75'],'c05s3:5':['presa75'],
  'c06s4:0':['lettera75'],'c06s4:1':['lettera744','aila einar','lettera75'],'c06s4:2':['lettera75'],'c06s4:3':['lettera75'],
  'c06s4:4':['famiglia74'],'c06s5:1':['lettera744','aila einar','lettera75'],'c06s5:2':['famiglia74'],'c06s5:3':['lettera75'],
  'c08s3:2':['ordine75'],'c08s4:1':['lotta745'],'c08s4:2':['addio745'],'c08s4:3':['dolore745'],'c08s4:4':['dolore745'],
  'c08s4:5':['luttoCasa745'],'c08s4:6':['bivio744','einar fionn'],'c08s4:8':['bivio744','einar fionn'],
  'c08s4:9':['bivio744','fionn'],'c08s4:10':['guaina745','','pedone_v745'],
  'c09:0':['tomba75'],'c09s1:4':['luoghi742'],'c09s5:2':['luoghi742'],'c09s5:3':['cenere744','aila einar sigurd svan','tools'],
  'c09s5:5':['cenere744','aila einar sigurd svan'],
  'c10:0':['cappucci_f745'],'c10s3:0':['presidio744','aila einar lucius','tools'],'c10s3:6':['cortesera75','einar lucius'],
  'c10s4:0':['cortesera75','einar lucius'],'c11:0':['accesso_f745'],'c11:1':['accesso_f745'],'c11s2:0':['allagato744',flooded],
  'c13s0:0':['cere744'],'c13s2:4':['pozzo75','einar mara sigurd'],'c13s2:5':['pozzo75','einar mara sigurd'],
  'c15s1:0':['manico75'],'c16s4:0':['pozzosera75','einar sigurd'],'c16s4:5':['pozzosera75','einar sigurd'],
  'c17s3:2':['aldred744','aldred einar fionn lucius svan'],'c17s3:5':['aldred744','aldred einar fionn lucius svan'],
  'c18s3:6':['torrealba75','einar lucius'],'c18s4:0':['torrealba75','einar lucius'],
  'c19s1:2':['marinaio75'],'c19s4:2':['levante75','anna']
};
// A painting of another hour, or one retouched since, must never come back.
const gone=['presa_v745','polso_v745','ordine745','manico744','levante744','marinaio_f745','partenza_v745','camera744','scena6_2','scena6_3','impronta744'];
const late={pozzo744:c=>c>11,corte744:c=>c===10,torre744:c=>c===18,rimessa744:c=>c===1||c===2||c===4,porta744:c=>c===1||c===2||c===4};

for(const lang of ['it','en'])for(const guide of [0,1]){
  const name='2'+lang+guide,slots=new Map(),seen=new Set(),states=new Map();let auto='';
  const fresh=host=>{const g=vm.createContext(host);script.runInContext(g);return g;};
  const g=fresh({persist(s){auto=s;return true;},readSlot:i=>slots.get(i)||'',writeSlot(i,s){slots.set(i,s);return true;}});
  const again=fresh({persist:()=>true});
  const cast=[],journeys=new Set(),places=new Set();
  for(const q of [g,again]){const body=q.actBody;q.actBody=function(id,...a){cast.push(id);return body(id,...a);};}
  g.boot('');g.frame(0);assert(['7.5','8.0','8.0.1','8.0.2'].includes(g.book.revision),g.book.revision);
  const key=d=>(d.step74||d.storyKey6||g.S.id)+':'+d.index;
  function verify(q,k){
    const [art,people='',others='']=plan[k],images=q.commands.filter(c=>c[0]==='img').map(c=>c[1]);
    assert.equal(images[0],art,name+' '+k+' shows '+images);
    assert.equal([...new Set(cast)].sort().join(' '),people,name+' '+k+' people');
    for(const id of others.split(' ').filter(Boolean))assert(images.includes(id),name+' '+k+' misses '+id);
  }
  function light(){
    for(const c of g.commands)if(c[0]==='img'){
      assert(!gone.includes(c[1]),name+' '+g.S.id+' draws '+c[1]);
      if(late[c[1]]&&c[4]>=1400)assert(!late[c[1]](g.page().ch),name+' '+g.S.id+' has the wrong light: '+c[1]);
    }
  }
  for(const a of JSON.parse(fs.readFileSync(path.join(traces,name+'.json'),'utf8'))){
    if(!a){assert(auto&&g.boot(auto));g.frame(0);continue;}
    if(a.length!==3){g.event(a[1],a[2],a[3],a[4],a[0]);continue;}
    cast.length=0;g.frame(a[0]);
    assert.equal(g.S.id,a[1]);assert.equal(g.U.mode,a[2]);
    if(g.U.mode!=='play'||g.U.panel)continue;
    light();
    const d=g.U.talk;
    if(d){
      const k=key(d);
      if(!plan[k]||seen.has(k))continue;
      verify(g,k);
      assert(again.boot(g.save()));again.play();cast.length=0;again.frame(900);
      assert.equal(again.U.talk.index,d.index);verify(again,k);seen.add(k);
    }else if(!g.U.choices&&!g.U.walk&&!g.U.reach){
      // A new step can start off-site. Keep its arrival at the actual
      // target too, otherwise a visit to a crossroads hides the next NPC.
      const r=g.world8?.current(),site=r?r.a.id+'.'+r.d.at:'';
      if(r){
        assert(!g.S.explore6.active,name+' obsolete route overlay');
        assert.equal(g.U.panel,'');
        assert(g.targets.some(q=>q.id==='w8:map'),name+' no map at '+site);
        journeys.add(r.a.id);places.add(site);
        if(r.away){
          const path=g.world8.route(r,r.home,false);
          assert(path?.length>1,name+' no return from '+site);
          assert(g.targets.some(q=>q.id==='w8:go:'+path[1]),name+' no exit from '+site);
        }
      }
      const k=[g.S.id,g.S.room,site,...Object.keys(g.S.flags).sort()].join();
      if(!states.has(k))states.set(k,g.save());
    }
  }
  assert(g.S.won&&g.U.mode==='end',name);
  if(g.world8)assert.deepEqual([...journeys].sort(),['caithness','canale','casa','fuga','gola','vallo']);
  if(guide)assert.deepEqual(Object.keys(plan).filter(k=>!seen.has(k)),[],name);

  // Touch every person and every object three times, at every step of the game.
  const t=fresh({persist:()=>true});let touches=0,people=0;
  const close=()=>{for(let i=0;t.U.talk;i++){assert(i<90);t.advance(true);}};
  const deaf=['Mi manca ancora un elemento.','Qui manca qualcosa. Guardo meglio il punto di contatto.'];
  t.boot('');const english=t.translations.en;for(const s of deaf)assert(english[s],s);
  const system=deaf.map(s=>lang==='it'?s:english[s]);
  for(const save of states.values()){
    const open=()=>{assert(t.boot(save));t.play();close();t.U.choices=null;t.U.panel='';};
    open();const at=t.S.id,next=t.currentStep()?.flag;
    for(const p of t.places().map(q=>[q.id,q.actor])){
      open();let before='';const steps=()=>Object.keys(t.S.flags).filter(f=>/^c\d\ds\d$/.test(f));
      const flags=steps();if(p[1])people++;
      for(let i=0;i<3;i++){
        const q=t.places().find(z=>z.id===p[0]);if(!q)break;
        t.U.notice='';t.U.until=0;t.U.talk=null;t.U.finding8=null;t.act(q,'');touches++;
        if(t.U.choices||t.U.panel)break;
        const said=t.U.talk?t.U.talk.lines.map(l=>l.join('>')).join('|'):t.U.finding8?.text||t.U.notice||'';
        assert(said,at+' '+p[0]+' keeps silent');
        for(const s of system)assert(!said.includes(s),name+' '+at+' '+next+' '+p[0]+': '+said);
        if(t.U.talk)assert.notEqual(said,before,name+' '+at+' '+next+' '+p[0]+' repeats itself');
        // Only the step the player is on may advance, and only by itself.
        const moved=steps().filter(f=>!flags.includes(f));
        if(moved.length)assert.deepEqual(moved,[next],at+' '+p[0]+' moved the story');
        before=said;t.paint();close();
        if(t.S.id!==at)break;
      }
    }
  }
  assert(states.size>100,name+' '+states.size);
  if(['8.0.1','8.0.2'].includes(g.book.revision)){
    const memos=g.storyData.flatMap(c=>c.steps.filter(a=>a.memo).map(a=>a.memo));
    assert.equal(new Set(memos).size,40,name+' distinct discoveries');
    for(const memo of memos)assert(g.S.notes.includes(memo),name+' missing '+memo);
    assert.equal(g.S.notes.length,new Set(g.S.notes).size,name+' repeated notes');
  }else assert.equal(new Set(g.S.notes).size,23,name+' notes');
  console.log('PASS II',g.book.revision,name,seen.size,'lines and reloads,',states.size,'states,',places.size,'places,',people,'people,',touches,'touches');
}
