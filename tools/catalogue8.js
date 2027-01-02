// Derive the migration table from the assembled edition, including the later overlays.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=process.argv[2]||'dist', rows=[], manifest=[];
const packages=fs.readdirSync(root).filter(n=>n.endsWith('.swiftpm')).map(p=>{
 const ctx=vm.createContext({persist:()=>true});
 vm.runInContext(fs.readFileSync(path.join(root,p,'Resources','gioco.js'),'utf8'),ctx);
 ctx.boot('');ctx.play();return ctx;
}).sort((a,b)=>a.book.volume-b.book.volume);
for(const g of packages){
 const n=g.book.volume;
 manifest.push([n,g.book.id,g.book.revision,g.book.storage]);
 if(n===1)continue;
 for(const a of g.expeditions6.areas){
   const chapters=[];
   for(const c of g.storyData){
    const sample=g.reviewStart73(c.id);
    assert(sample);
    g.S=sample;
    const points=[];
    for(const s of c.steps){
     if(a.on(g.page().ch))points.push(s.flag);
     sample.flags[s.flag]=true;
    }
    if(points.length)chapters.push(c.hero+' '+points[0]+(points.length>1?'–'+points.at(-1).slice(3):''));
   }
   a.sites.forEach((s,j)=>{
     rows.push([n,a.id+'.'+j,s[0].split('~')[0],s[1],s[2]||'—',a.edges.split(' ').filter(k=>k.includes(String(j))).map(k=>k.replace(String(j),'')).join(' '),chapters.join(', '),a.actions?.join(' ')||'—']);
   });
 }
}
assert.equal(packages.length,7);assert.equal(rows.length,167);
const table=(cols,data)=>[cols,cols.map(()=>'---'),...data].map(line=>'| '+line.join(' | ')+' |').join('\n');
console.log('# Beta 8 · Corrispondenza delle posizioni\n');
console.log('Base di confronto [a5ad566](https://github.com/popoloni/adventureof9oaths/tree/a5ad566a75b077675cf8746943714727aa0ff274). Ogni coppia area e indice mantiene la propria identità. Il primo volume usa direttamente gli identificatori di scena.\n');
console.log(table(['Vol.','Libro','Versione','Archivio'],manifest));
console.log('\nLe finestre indicano i passi attivi nella sequenza ordinaria. Le uscite sono adiacenze possibili, soggette ai blocchi della scena. Le icone identificano il dettaglio originario. Solo una presa scritta nella storia mette un oggetto nella borsa. Le azioni della vecchia pista sono riportate per area.\n');
console.log(table(['Vol.','Posizione','Luogo','Vista di base','Icona','Uscite','Punto di vista e passi','Azioni della pista'],rows));
