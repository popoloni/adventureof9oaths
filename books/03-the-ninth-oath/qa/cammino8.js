// Walk an explicit route, always through the same buttons as the player.
'use strict';
const assert=require('node:assert/strict');
module.exports=function(g){
  function button(id){
    g.paint();
    const t=g.targets.find(t=>t.id===id);
    assert(t,g.currentStep().flag+' missing '+id+' among '+g.targets.map(t=>t.id));
    const x=t.x+t.w/2,y=t.y+t.h/2;
    assert.equal(g.at(x,y),id);
    g.event('down',1,x,y,g.T+12);g.event('up',1,x,y,g.T+63);
    for(let i=0;i<160&&(g.U.walk||g.U.reach);i++)g.tick(g.T+80);
    assert(!g.U.walk&&!g.U.reach,id);
    g.paint();
  }
  function walk(from,...route){
    g.paint();
    const r=()=>g.world8.current(),flag=g.currentStep().flag;
    assert.equal(r().d.at,from,flag+' departure');
    for(const to of route){
      button('w8:go:'+to);
      assert.equal(r().d.at,to,flag+' arrival');
      assert.equal(g.currentStep().flag,flag,'Travel cannot finish the objective');
    }
  }
  return {walk,button};
};
