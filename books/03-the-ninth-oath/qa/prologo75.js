// III, feedback 1–6. Exercise real touch dispatch and saves in both languages.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../../dist/NonoGiuramento.swiftpm/Resources/gioco.js'),'utf8'));
for(const lang of ['it','en']){
  const g=vm.createContext({persist:()=>true});
  script.runInContext(g);g.boot('');
  function resume(raw=g.save()){
    assert(g.boot(raw),g.loadIssue);g.play();g.frame(520);
  }
  function drain(){while(g.U.talk)g.advance(true);g.frame(g.T+80);}
  function start(id,still=false){
    const q=g.reviewStart73(id);q.lang=lang;q.still6=still;
    resume(JSON.stringify(q));drain();
  }
  function tap(id,x,y){
    const p=g.places().find(p=>p.id===id);assert(p,id);
    x??=p.mx;y??=p.my;
    assert(g.hits(x,y).some(z=>z.id===id),id);assert(!g.at(x,y),id);
    g.event('down',1,x,y,g.T+12);g.event('up',1,x,y,g.T+45);
    for(let n=0;n<150&&(g.U.walk||g.U.reach);n++)g.tick(g.T+60);
    g.paint();
  }
  const img=k=>g.commands.filter(c=>c[0]==='img'&&c[1]===k);
  function frames(n){for(let j=0;j<n;j++)g.frame(g.T+80);}
  for(const still of [false,true]){
    start('c00',still);tap('edwin');assert.equal(g.U.talk.step74,'c00s0');
    resume();frames(28);assert(img('actroles4').length);
    g.advance(still);frames(5);
    assert(!g.places().some(p=>p.id==='edwin'));
    assert.equal(img('roles4').length>0,!still);
    if(!still){
      const x=g.commands.find(q=>q[0]==='move')[1];assert(x>355&&x<600);
      resume();frames(9);
      const pos=g.commands.find(q=>q[0]==='move');
      assert(pos[1]>685&&pos[1]<860&&pos[2]<670);
      frames(14);assert(!img('roles4').length&&!img('actroles4').length);
      resume();assert(!img('roles4').length);
    }
  }

  start('c01');
  assert(img('act3').concat(img('age3')).some(c=>c[5]>570));assert(img('actguests').some(c=>c[5]>400));
  for(const [i,id] of ['c01s0','c01s1','halli','sigurd','halli'].entries()){
    tap(id);if(i===4){assert(g.U.choices);break;}
    assert.equal(g.U.talk.step74,'c01s'+i);drain();
  }

  start('c03');g.exploreOpen6();
  const d=g.S.explore6.paths[g.walkingAtlas6.area().id];
  d.at=7;d.visited.push(7);d.x=592;d.map=false;frames(2);
  assert(img('chiusa744').length&&img('act3').some(c=>c[5]>=540));

  start('c04');
  assert(img('act3').some(c=>c[5]===288&&c[6]===g.players.yrsa.still[1]));
  tap('c04x0',492,447);assert.equal(g.U.talk.step74,'c04x0');

  start('c05');
  function spacing(){
    for(const id of ['runa','niall'])
      assert(Math.abs(g.S.x-g.places().find(q=>q.id===id).mx)>255,id);
  }
  spacing();tap('runa');spacing();assert.equal(g.U.talk.step74,'c05s0');drain();
  tap('niall');resume();spacing();assert.equal(g.U.talk.step74,'c05s1');
  assert(img('niall75').some(c=>c[5]>410)&&img('niall75').some(c=>c[5]<180));
  assert.notEqual(g.portraitSheet('lucius'),g.portraitSheet('niall'));
}
console.log('PASS III 7.5 • IT + EN • prologue, deck, lower door, harp, Niall and Fionn');
