#!/usr/bin/env node
// Run after the touch routes: node tools/staging801.js TRACES [dist]
// The extra leaves open before the line that follows them in the story.
// In VI and VII nobody stands inside another person, painted guests included.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const [traces,dist='dist']=process.argv.slice(2);
assert(traces,'Supply the touch traces directory');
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
let frames=0,pauses=0,closest=9;
for(const name of fs.readdirSync(dist).filter(f=>f.endsWith('.swiftpm')).sort()){
  const source=new vm.Script(fs.readFileSync(path.join(dist,name,'Resources','gioco.js'),'utf8'));
  for(const lang of ['it','en'])for(const guide of [0,1]){
    const slots=new Map();
    let raw='';
    const g=vm.createContext({persist(s){raw=s;return true;},readSlot:n=>slots.get(n)||'',
      writeSlot(n,s){slots.set(n,s);return true;}});
    source.runInContext(g);
    const v=g.book.volume,cues=g.scribe801.cues,waiting=new Set();
    if(!Object.keys(cues).length&&v<6)break;
    for(const [flag,line] of Object.entries(cues)){
      const step=g.storyData[Number(flag.slice(1,3))].steps.find(s=>s.flag===flag);
      const at=step.after.split('|').findIndex(s=>s.slice(s.indexOf('>')+1).startsWith(line));
      assert(at>0,flag+' has lost the line '+line);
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
      if(v<6||w||g.U.mode!=='play'||g.U.panel||g.U.walk||g.U.reach||
        // The passengers on the quay are a crowd in the background.
        g.stageName744()==='kirkwall744'||g.commands.some(c=>c[0]==='box'&&c[6]==='#16253a'))continue;
      const all=people(g.commands);
      if(all.length<2)continue;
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
    // The guided routes read every line.
    if(guide)assert.deepEqual([...waiting].sort(),Object.keys(cues).sort(),v+lang+guide);
    pauses+=waiting.size;
  }
}
console.log('PASS',pauses,'leaves before their line,',frames,'still frames, closest pair',closest.toFixed(2));
