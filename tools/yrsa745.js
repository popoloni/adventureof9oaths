// Fixed probes from the paintings. This is separate from route solving.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.join(process.argv[2]||'dist','UltimoRomano.swiftpm','Resources');
const code=new vm.Script(fs.readFileSync(path.join(root,'gioco.js'),'utf8'));
let touches=0,resumes=0;
for(const lang of ['it','en']){
 const g=vm.createContext({persist:()=>true});code.runInContext(g);g.boot('');g.S.lang=lang;g.play();
 const frame=()=>{g.paint();return g.commands.filter(op=>op[0]==='img').map(op=>op[1]);};
 function reload(){
   const snap=g.save();assert(g.boot(snap),g.loadIssue);g.play();assert.equal(g.S.lang,lang);resumes++;
 }
 function tap(id,x,y){
   frame();const t=g.targets.find(t=>t.id===id);assert(t,id);
   x??=t.x+t.w/2;y??=t.y+t.h/2;assert.equal(g.at(x,y),id);
   g.event('down',1,x,y,g.T+240);g.event('up',1,x,y,g.T+58);touches++;
 }
 const scene=n=>{g.enter('c'+String(n).padStart(2,'0'));g.advance(true);g.tick(g.T+1300);};
 scene(7);tap('explore6');tap('x6to:1');tap('x6to:2');tap('x6find');tap('x6dismiss');tap('x6exit');
 const first=JSON.stringify(g.S.explore6.paths.gola);
 scene(8);tap('explore6');
 assert.equal(g.walkingAtlas6.area().id,'fuga');
 assert(!g.S.explore6.paths.fuga.seen.length&&!g.S.explore6.paths.fuga.solved);
 tap('x6to:0');tap('x6find',319,365);tap('x6dismiss');reload();
 assert.equal(g.S.explore6.paths.fuga.authors[0],'einar');
 assert.equal(JSON.stringify(g.S.explore6.paths.gola),first);
 tap('x6exit');assert(frame().includes('tesa745'));
 const ketil=g.episode().steps[0];g.performStep(ketil,'');g.advance(false);
 assert(frame().includes('benda745'));g.advance(false);reload();assert(frame().includes('guaina745'));
 g.advance(true);g.mark('c08s1');g.mark('c08s2');g.mark('c08s3');
 assert(!g.places().some(q=>q.actor==='ketil'));assert(g.places().some(q=>q.actor==='sigurd'));
 scene(9);assert(frame().includes('tomba745'));
 tap('t6:wrap');tap('t6:knife');assert(frame().includes('ricordo745'));tap('t6:ok');
 assert(!g.f('c09s0'));assert(frame().includes('soglia745'));g.advance(true);
 assert(frame().includes('lutto745'));
 g.performStep(g.episode().steps[0],'');
 for(const k of ['braci745','ciotola745','racconti745'])assert(frame().includes(k));
 tap('t6:p2');tap('t6:p0');tap('t6:p1');tap('t6:ok');g.advance(true);
 for(const a of g.episode().steps.slice(1,6)){g.performStep(a,a.need||'');if(g.U.talk)g.advance(true);}
 tap('t6:straight');tap('t6:dig');assert(!g.f('c09s5'));tap('t6:bend',453,532);reload();
 assert(frame().includes('ferro745'));tap('t6:tip',497,536);assert(frame().includes('scavo745'));tap('t6:ok');assert(g.f('c09s5'));
 scene(14);assert(!g.hits(359,391).length);assert(g.hits(435,600).some(q=>q.id==='c14x0'));
 g.performStep(g.episode().steps[0],'');g.advance(true);assert(!g.places().some(q=>q.id==='c14x0'));
 assert(g.hits(219,725).some(q=>q.id==='c14s1'));
 scene(15);assert(g.S.y>875);assert(frame().includes('reliquie745'));
 g.performStep(g.episode().steps[0],'');g.advance(true);assert(g.hits(676,525).some(q=>q.id==='c15s1'));
 g.performStep(g.episode().steps[1],'');
 for(const id of ['l0','r1','l1','r0','l2','r1','ok'])tap('t6:'+id);
 reload();for(const k of ['lama745','eco745','attese745'])assert(frame().includes(k));
 for(const n of [1,2,0])tap('t6:p'+n);
 tap('t6:ok');assert(g.f('c15s1'));
}
console.log('PASS II 7.4.6 IT/EN · separate routes, wound and sheath, burial, digging, reports, knife', {touches,resumes});
