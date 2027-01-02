#!/usr/bin/env node
// Run against built iPad bundles. Read both language catalogues, including
// the case sheets whose paper has already been handed to someone else.
'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict');
const root=process.argv[2]||path.resolve(__dirname,'../dist');
const cards={
  2:'07s2 10s2 11s3 15s3 18s0',
  3:'04s0 04s3 09s0 09s2 11s1 12s0 13s3 17s0 17s2 19s2',
  4:'00s2 01s0 01s2 06s0 10s1 11s2 12s1 14s4 16s0 18s0 18s1 18s2',
  5:'03s0 03s2 07s1 08s4 11s0 12s3 14s0 15s1 15s3 16s1 17s0 17s1 17s2 18s2',
  6:'02s2 08s0 08s1 08s2 13s0 14s0 18s3 19s0 19s1 19s2',
  7:'00s2 00s4 06s1 07s0 07s1 07s2 09s0 10s0 10s1 10s2 14s0 17s2'
};
const checks={
  2:['Dov’è il suo giuramento?', 'nella nostra copia corrente','quando è stata inventata'],
  3:['Wulfgar','La terza, più piccola','il disegno è capovolto','Allora scrivete tutte e tre le cose','ai testimoni scelti dal Thing','È per questo che posso dartela'],
  4:['un ordine temporaneo viene ricordato','cerchio vuoto','Custodisce una versione','Se resti, non sei Astrid','Sei diventato un idiota?','Ogni atto temporaneo'],
  5:['Mio figlio non mangia contestazioni','non compare in nessuno di questi registri','restare finché la casa resta della casa'],
  6:['finché capiamo cosa è successo','Perché martire?','Non è una promessa tua','A Wick Fionn'],
  7:['Lasciarono la pietra','Finché decido','Da chi?','Hallvard annuì','dove si allenavano da ragazzi','Einar riconobbe la voce','Einar lasciò Lifolf']
};
let steps=0,memos=0,count=0,books=0;
for(const folder of fs.readdirSync(root).filter(n=>n.endsWith('.swiftpm'))){
  const g=vm.createContext({persist:()=>true});
  vm.runInContext(fs.readFileSync(path.join(root,folder,'Resources','gioco.js'),'utf8'),g);
  g.boot('');
  const v=g.book.volume;
  if(!cards[v])continue;
  books++;
  const all=g.storyData.flatMap(c=>c.steps);
  const passage=all.map(a=>a.after.toLowerCase()).join('|');
  for(const sample of checks[v])assert(passage.includes(sample.toLowerCase()),v+' missing '+sample);
  if(v===3)assert.equal(passage.split('wulfgar').length,2,'Duplicate testimony');
  for(const k of cards[v].split(' ')){
    const card=g.caseFiles['c'+k];assert(card,v+' '+k);
    assert.equal(card.columns.length,3);
    for(const pair of [card.title,card.source,...card.columns]){
      assert(pair.length===2&&pair.every(t=>typeof t==='string'&&t.trim()),v+' '+k+' incomplete pair '+pair);
    }
    for(const i of [0,1]){
      assert.notEqual(card.columns[0][i],card.title[i],v+' '+k);
      assert(card.columns[2][i].endsWith('?'));
      for(const col of card.columns){
        const s=col[i];
        assert(g.wrap(s,s.length>101?24:21).length<=7,v+' '+k+' overflow '+s);
      }
    }
    count++;
  }
  const done=new Set(),endings=new Set(all.map(a=>a.after.split('|').pop().split('>').pop()));
  for(const c of g.storyData){
    const discoveries=c.steps.filter(a=>a.memo);
    assert(discoveries.length>=2&&discoveries.length<=3,v+' '+c.id+' discoveries');
    for(const a of c.steps){
      const ctx=v+' '+a.flag+' ';
      const row=g.scenes[c.id].tasks.find(r=>r[0]===a.flag);
      assert.equal(row[1],a.goal,ctx+'stale goal');
      assert.equal(row[2],a.hint,ctx+'stale hint');
      for(const text of [a.goal,a.hint,a.memo].filter(Boolean)){
        assert(g.translations.en[text],ctx+'untranslated '+text);
        for(const t of [text,g.translations.en[text]]){
          if(a.goal===text)assert(!/^(?:Usa |Use |Combina i due oggetti|Combine the two items|Parla con Ragazzo)/u.test(t),ctx+t);
          if(a.hint===text)assert(!/^(?:Cerca «|Look for “)/u.test(t),ctx+t);
          if(a.memo===text)assert(g.wrap(t,62).length<=3,ctx+'note overflow: '+t);
        }
      }
      if(a.memo){
        assert(!endings.has(a.memo)&&!done.has(a.memo),ctx+'duplicate or dialogue as memo: '+a.memo);
        done.add(a.memo);memos++;
      }
      steps++;
    }
  }
  // Old saves had a single chapter-ending line and no note for other finds.
  // Check that opening and closing a page recovers discoveries without
  // changing saved strings or inventing facts from the following chapter.
  const c=g.storyData[1],old=c.steps.at(-1).after.split('|').at(-1).split('>').at(-1);
  assert(g.boot(JSON.stringify(g.reviewStart73('c02'))));g.play();g.frame(900);
  g.S.notes=[old];const observed=[],wrap=g.wrap;
  g.wrap=function(t,n){if(n===62)observed.push(t);return wrap(t,n);};
  g.U.page=g.bookCount()-1;g.S.lang='it';g.journal();
  assert.equal(g.S.notes.join(''),old,v+' save changed while reading');
  assert(observed.length>=4&&!observed.includes(old),v+' stale journal '+observed);
  assert(!observed.some(t=>g.storyData[2].steps.some(a=>a.memo===t)),v+' future clue');
}
assert.equal(books,6);assert.equal(count,63);
console.log('PASS II–VII',steps,'steps,',memos,'discoveries,',count,'individual evidence cards, both languages, legacy journals');
