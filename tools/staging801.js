#!/usr/bin/env node
// Run after the touch routes: node tools/staging801.js TRACES [dist]
// The extra leaves open before the line that follows them in the story.
// Whoever speaks in a wide scene is on stage, and a picture painted for one
// line comes with that line. In VI and VII nobody stands inside another
// person, painted guests included.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const [traces,dist='dist']=process.argv.slice(2);
assert(traces,'Supply the touch traces directory');
// Heard without a figure on the floor: a letter read aloud (IV c16s0, c16s1),
// the player telling the story (II c07s0), and people in the painting itself.
const HEARD={2:'c03s0 c04s3 c07s0 c16s1',3:'c01s1 c01s3 c01s4 c09s0 c12s1 c12s2 c12s3 c12s5',
  4:'c03s4 c16s0 c16s1',7:'c15s3'};
// Visitors painted from a local sheet are not in the walking cast. Check
// the actual source rectangle at their line, not just the presence of a body.
const VISITORS={6:{torstein:2,bjarni:3},
  7:{tomas:2,seconda_vedova:3,donnchad:4,facchino:5,elin:6,sigrid:7,mara:8}};
const SHOWN={7:{'Per quanto?':'ritiro744','Da chi?':'ritiro744','«Nessun segreto sopra il Thing.»':'telo744',
  'Alla catena del porto':'catena744','Leif era davvero santo?':'giuramento74'}};
// Read every standing figure back from the drawing commands.
function people(commands){
  const stack=[],seen=[];
  let p={x:0,y:0,w:1,h:1};
  for(const c of commands){
    if(c[0]==='save')stack.push({...p});
    if(c[0]==='restore')p=stack.pop();
    if(c[0]==='move')p={...p,x:p.x+c[1]*p.w,y:p.y+c[2]*p.h};
    if(c[0]==='scale')p={...p,w:p.w*c[1],h:p.h*c[2]};
    if(c[0]==='img'&&/^(act|ospiti)/.test(c[1])&&c[5]>c[4]&&c[5]>150)
      seen.push({x:p.x+(c[2]+c[4]/2)*p.w,foot:p.y+(c[3]+c[5])*p.h,tall:c[5]*Math.abs(p.h)});
  }
  return seen;
}
let frames=0,pauses=0,closest=9,voices=0;
for(const name of fs.readdirSync(dist).filter(f=>f.endsWith('.swiftpm')).sort()){
  const source=new vm.Script(fs.readFileSync(path.join(dist,name,'Resources','gioco.js'),'utf8'));
  for(const lang of ['it','en'])for(const guide of [0,1]){
    const slots=new Map();
    let raw='',drawn=new Set();
    const g=vm.createContext({persist(s){raw=s;return true;},readSlot:n=>slots.get(n)||'',
      writeSlot(n,s){slots.set(n,s);return true;}});
    source.runInContext(g);
    const v=g.book.volume,cues=g.scribe801.cues,waiting=new Set(),pictures=new Set(),talks=new Set();
    if(v===1)break;
    const draw=g.actBody,heard=(HEARD[v]||'').split(' '),visitors=VISITORS[v]||{},guests=new Set();
    g.actBody=function(id){drawn.add(id);return draw.apply(this,arguments);};
    for(const [flag,line] of Object.entries(cues)){
      const step=g.storyData[Number(flag.slice(1,3))].steps.find(s=>s.flag===flag);
      const at=step.after.split('|').findIndex(s=>s.slice(s.indexOf('>')+1).startsWith(line));
      assert(at>0,flag+' has lost the line '+line);
    }
    function apart(){
      // The passengers on the quay are a crowd in the background.
      if(v<6||g.stageName744()==='kirkwall744'||g.commands.some(c=>c[0]==='box'&&c[6]==='#16253a'))return;
      const all=people(g.commands);
      if(all.length<2)return;
      frames++;
      for(let i=0;i<all.length;i++)for(let j=0;j<i;j++){
        const p=all[i],q=all[j];
        if(Math.abs(p.foot-q.foot)>=80)continue;
        const gap=Math.abs(p.x-q.x)*2/(p.tall+q.tall);
        closest=Math.min(closest,gap);
        assert(gap>=.3,v+lang+guide+' '+g.S.id+' '+g.currentStep().flag+' two people overlap at '+
          Math.round(p.x)+' and '+Math.round(q.x));
      }
    }
    // Draw every line of a new conversation, then go back to where it was.
    function listen(d,time){
      const flag=d.step74||d.storyKey6||g.currentStep().flag,key=flag+d.lines[0][1],at=d.index;
      if(talks.has(key))return;
      talks.add(key);
      d.lines.forEach(([who,words],i)=>{
        d.index=i;drawn=new Set();g.frame(time);voices++;
        assert(who==='n'||!drawn.size||drawn.has(who)||!g.cast[who]||heard.includes(flag),
          v+lang+guide+' '+flag+' '+who+' speaks and is not in the picture: '+words);
        const cell=visitors[who];
        if(cell!==undefined){
          assert(g.commands.some(c=>c[0]==='img'&&c[1]==='ospiti801'&&
            c[6]===cell%5*248&&c[7]===Math.floor(cell/5)*500&&c[8]===248&&c[9]===500),
            v+lang+guide+' '+flag+' missing visitor: '+who);
          guests.add(who);
        }
        for(const [start,picture] of Object.entries(SHOWN[v]||{}))if(words.startsWith(start)){
          assert(g.commands.some(c=>c[0]==='img'&&c[1]===picture),v+lang+guide+' '+flag+' wrong picture: '+words);
          pictures.add(start);
        }
        apart();
      });
      d.index=at;g.frame(time);
    }
    g.boot('');g.frame(0);
    for(const a of JSON.parse(fs.readFileSync(path.join(traces,v+lang+guide+'.json'),'utf8'))){
      if(!a){assert(g.boot(raw));g.frame(0);continue;}
      if(a.length!==3){g.event(a[1],a[2],a[3],a[4],a[0]);continue;}
      g.frame(a[0]);
      const w=g.S.leaf801,d=g.U.talk;
      // A player who skips the whole dialogue meets the leaves after it.
      if(w&&d&&cues[w.step]){
        assert(d.lines[d.index][1].startsWith(cues[w.step]),v+lang+' '+w.step+' opens at the wrong line');
        waiting.add(w.step);
      }
      if(w||g.U.mode!=='play'||g.U.panel||g.U.walk||g.U.reach)continue;
      if(d)listen(d,a[0]);
      apart();
    }
    // The guided routes read every line.
    if(guide)assert.deepEqual([...waiting].sort(),Object.keys(cues).sort(),v+lang+guide);
    if(guide)assert.deepEqual([...guests].sort(),Object.keys(visitors).sort(),v+lang+guide+' missing guest');
    assert.deepEqual([...pictures].sort(),Object.keys(SHOWN[v]||{}).sort(),v+lang+guide+' a picture was never reached');
    pauses+=waiting.size;
  }
}
console.log('PASS',pauses,'leaves before their line,',voices,'lines with their speaker,',frames,
  'still frames, closest pair',closest.toFixed(2));
