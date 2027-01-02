// The story owns the exit. Park it until all leaves attached to that
// exact action are closed. There is no new inventory flag or chapter ID.
var start801;
(function(A,M){
 var baseAdvance=advance,basePlay=play,baseClick=click,basePaint=paint,
     baseJournal=journal,baseBag=bag,valid=validStory,restore=restoreChapterData;
 // A few scenes go on after their leaves. Each of these lines has to wait
 // until the leaves are closed. Elsewhere they follow the last line.
 var CUE=A.cues={
   2:{c00s3:'Roma qui può anche essere finita.',c16s0:'Al tramonto Lucius mi fa cenno'},
   5:{c00s4:'Quella sera il tavolo del consiglio',c12s4:'Dal cortile della Casa, finita la lettura'},
   6:{c13s5:'Meglio.',c19s4:'Una sola raggiunse il Vallo.'},
   7:{c03s5:'Il primo Lucius trovò forse',c17s5:'Più tardi, da soli…',
      c18s4:'Einar lasciò Lifolf ai fornelli.'}
 }[book.volume]||{};
 function begin(step,id,next,direct){
   S.leaf801={step:step,art:id||'',direct:!!direct,next:next||'',index:0,state:{}};
   panel('work801');save();
 }
 start801=function(id){begin('',id,'',true);};
 function after(d){
   if(book.volume!==1)return d.step74||d.storyKey6;
   if(S.id==='cinque'&&d.next==='fratelli17')return 'insieme';
   if(S.id==='camera'&&d.lines.some(function(l){return l[1]==='O persone diverse continuavano.';}))return 'nove';
 }
 advance=function(skip){
   var d=U.talk,k=d&&after(d);
   if(S.leaf801)return;
   if(!k||(!M.events[k]&&!A.works[k])||d.bound801||!f(k))return baseAdvance(skip);
   var line=d.lines[d.index+1],pause=!!CUE[k]&&!!line&&line[1].indexOf(CUE[k])===0;
   if(!pause&&!skip&&d.index+1<d.lines.length)return baseAdvance(skip);
   var exit=d.next;
   if(pause){d.bound801=true;baseAdvance(false);exit='';}
   else{d.next='';baseAdvance(skip);}
   begin(k,M.events[k],exit,false);
 };
 function end(w){
   delete S.leaf801;panel('');
   if(w.direct)M.finish(w.art,w.state);
   else if(w.next)enter(w.next);
 }
 function act(w,id){
   if(w.art){
     if(M.tapActivity(w.art,w.state,id)){
       if(!w.direct&&A.works[w.step]){w.art='';w.state={};}
       else end(w);
     }
   }else if(A.tap(w,id)){
     w.state={};w.index++;
     if(w.index>=A.works[w.step].length)end(w);
   }
   save();
 }
 validStory=function(q){
   if(!valid(q))return false;
   var w=q.leaf801;
   if(w===undefined)return true;
   if(!w||!w.state||typeof w.state!=='object'||Array.isArray(w.state)||
      !Number.isInteger(w.index)||w.index<0||typeof w.next!=='string'||
      w.next&&w.next!=='fin'&&!Object.prototype.hasOwnProperty.call(scenes,w.next))return false;
   if(w.direct)return book.volume===1&&(w.art==='cross'||w.art==='tomb');
   if(!q.flags[w.step])return false;
   if(w.art)return M.events[w.step]===w.art;
   return Array.isArray(A.works[w.step])&&!!A.works[w.step][w.index];
 };
 restoreChapterData=function(snap){delete S.leaf801;restore(snap);};
 play=function(){basePlay();if(S.leaf801)panel('work801');};
 journal=function(){
   baseJournal();
   ribbon('o801:marks',A.t('Marchi~Marks'),532,45,343,72);
   ribbon('o801:list',A.t('Giuramenti~Oaths'),968,45,343,72);
 };
 bag=function(){
   baseBag();
   if(A.hasObject()&&!(hand&&hand.moved))ribbon('o801:object',A.t(A.object.name),307,915,563,80);
 };
 paint=function(){
   if(S.leaf801&&U.mode==='play'&&!U.panel)panel('work801');
   if(['work801','oaths801','marks801'].indexOf(U.panel)<0)return basePaint();
   commands=[];targets=[];
   if(U.panel==='marks801')M.draw();
   else if(U.panel==='oaths801')A.notebook();
   else if(S.leaf801.art)M.drawActivity(S.leaf801.art,S.leaf801.state);
   else A.draw(S.leaf801);
 };
 click=function(id,x,y){
   if(U.panel==='work801'){if(id&&S.leaf801)act(S.leaf801,id);return;}
   if(U.panel==='marks801'){M.tap(id);return;}
   if(U.panel==='oaths801'){A.browse(id);return;}
   if(id==='o801:marks'){M.open();return;}
   if(id==='o801:list'||id==='o801:object'){
     U.bind801={panel:U.panel,page:U.page,back:U.back};
     panel('oaths801');U.read801=id==='o801:object'?'object':'';return;
   }
   return baseClick(id,x,y);
 };
})(scribe801,marks801);

// The 8.0 menu stores its visible options, so changing one noun would
// otherwise dismiss an open question on restore. Upgrade only exact pairs.
if(book.volume===4)(function(original){
 restoreChoice=function(c){
   if(c&&S.id==='c08'&&c.source&&c.source.kind==='objects'&&Array.isArray(c.options)){
     c=Object.assign({},c,{options:c.options.map(function(a){return a[0]==='Due cucchiai'?['Righello di Lin Wei',a[1]]:a;})});
   }
   if(c&&c.source&&c.source.kind==='action'&&Array.isArray(c.options)){
     var from=S.id==='c15'?'Cerchio aperto.':S.id==='c19'?'Una deduzione del jarl.':'';
     var to=S.id==='c15'?'Cerchio vuoto.':'Una deduzione dello jarl.';
     if(from)c=Object.assign({},c,{options:c.options.map(function(a){return a[0]===from?[to,a[1]]:a;})});
   }
   original(c);
 };
})(restoreChoice);
