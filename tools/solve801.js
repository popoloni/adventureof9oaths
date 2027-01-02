'use strict';
// Reference gestures for the touch recorder. Never packaged in the runtime.
const marks=require('./marks801-solve');
const assert=require('node:assert/strict');
function solve(g,tap,branch=Number(!g.S.guida)){
 for(let i=0;g.S.leaf801;i++){
  const w=g.S.leaf801;
  assert(i<76,'Unresolved '+JSON.stringify(w));
  assert.equal(g.U.panel,'work801');
  let id='o801:go';
  if(w.art)id=marks(g,w.art,w.state);
  else{
   const p=g.scribe801.works[w.step][w.index];
   if(p.use!==undefined){
    if(!w.state.done){
      g.paint();
      const a=g.targets.find(x=>x.id.startsWith('o801:mark'));
      id=a?a.id:w.state.held?'o801:to':'o801:take';
    }
   }else if(p.sails){
    if(!(w.state.count===3))id='o801:sail'+(w.state.count||0);
   }else if(p.board){
    const order=p.order||[0,1,2], n=w.state.count||0;
    if(n<order.length)id='o801:cell'+order[n];
   }else if(p.labels)id='o801:pick'+(p.choice?branch%p.labels.length:p.right);
  }
  g.paint();assert(g.targets.some(x=>x.id===id),id+' missing at '+JSON.stringify(w));
  if(process.env.LEAVES&&i===0)console.log(g.book.volume,g.S.lang,w.step,w.art);
  tap(id);
 }
}
module.exports=solve;
module.exports.unit=function(g){
 if(!g.S.leaf801)return;
 g.paint();
 solve(g,id=>{g.click(id);g.paint();});
};
