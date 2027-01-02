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
   3:{c02s0:'Profondità e patina diverse.',c05s3:'Ho promesso ad Aila di parlare.'},
   4:{c06s1:'Tre somiglianze.',c17s5:'Astrid è viva.'},
   5:{c00s4:'Quella sera il tavolo del consiglio',c12s4:'Dal cortile della Casa, finita la lettura'},
   6:{c05s5:'Gliel’ho detto in faccia.',c12s3:'Se aumenti una scorta,',c13s5:'Meglio.',c19s4:'Una sola raggiunse il Vallo.'},
   7:{c10s5:'Edric posò le chiavi sul tavolo.',c14s5:'Il mantello finì in una cassa',c03s5:'Il primo Lucius trovò forse',c17s5:'Più tardi, da soli…',
      c18s4:'Einar lasciò Lifolf ai fornelli.'}
 }[book.volume]||{};
 function begin(step,id,next,direct){
   // The rubbing and the half-map go on the table before the comparison.
   var first=id&&A.works[step]&&A.works[step][0].use!==undefined;
   S.leaf801={format:2,step:step,art:first?'':id||'',direct:!!direct,next:next||'',index:0,state:{}};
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
       if(!w.direct&&A.works[w.step]&&A.works[w.step][w.index]){w.art='';w.state={};}
       else end(w);
     }
   }else if(A.tap(w,id)){
     w.state={};w.index++;
     if(w.index===1&&M.events[w.step]&&A.works[w.step][0].use!==undefined)w.art=M.events[w.step];
     else if(w.index>=A.works[w.step].length)end(w);
   }
   save();
 }
 // The first review saved a page number. Convert only on decode, never
 // while inspecting a live slot. A retired page resumes at its original exit.
 var decode=decodeSave;
 function retired(w){
   if(w.format||w.art)return false;
   if(book.volume===3&&w.step==='c16s3')return w.index===2||w.index===3;
   if(book.volume===4)return w.step==='c15s0'&&w.index===0;
   return book.volume===7&&['c10s3','c14s4'].indexOf(w.step)>=0&&w.index===0;
 }
 decodeSave=function(raw){
   var q=decode(raw),w=q&&q.leaf801;
   if(book.volume===7&&q&&q.id==='c01'&&q.talk&&Array.isArray(q.talk.lines)){
     q.talk.lines.forEach(function(line){
       if(line[0]==='orm'&&line[1]==='È morto ieri. Non posso aspettare un inverno.')line[0]='seconda_vedova';
     });
   }
   if(!w||w.format||w.direct||retired(w))return q;
   var list=A.works[w.step];
   if(list&&list[0].use!==undefined){
     if(w.art)w.index=1;
     else if(w.index===list.length-1){w.index=0;w.state={};}
     else w.index++;
   }else if(!w.art){
     if(book.volume===7&&w.step==='c17s5'&&w.index>=4){
       w.index=[4,9,16,list.findIndex(function(p){return p.choice==='edric';}),list.length-1][w.index-4];w.state={};
     }else if(book.volume===7&&w.step==='c03s5'&&w.index===1)w.state={};
     else if(book.volume===6&&w.step==='c15s1')w.index=[0,3,7,7][w.index];
     else if(book.volume===2&&w.step==='c14s4')w.index=w.index?4:3;
   }
   w.format=2;
   return q;
 };
 validStory=function(q){
   if(!valid(q))return false;
   var w=q.leaf801;
   if(w===undefined)return true;
   if(!w||!w.state||typeof w.state!=='object'||Array.isArray(w.state)||
      !Number.isInteger(w.index)||w.index<0||typeof w.next!=='string'||
      w.next&&w.next!=='fin'&&!Object.prototype.hasOwnProperty.call(scenes,w.next))return false;
   if(w.direct)return book.volume===1&&(w.art==='cross'||w.art==='tomb');
   if(!q.flags[w.step])return false;
   if(w.art)return M.events[w.step]===w.art&&w.index<=(w.format===2&&A.works[w.step]?A.works[w.step].length:0);
   if(retired(w))return true;
   if(!w.format){
     var limit=({2:{c14s4:2},6:{c15s1:4},7:{c17s5:9}}[book.volume]||{})[w.step];
     if(limit&&w.index>=limit)return false;
   }
   return Array.isArray(A.works[w.step])&&!!A.works[w.step][w.index];
 };
 restoreChapterData=function(snap){delete S.leaf801;restore(snap);};
 play=function(){
   basePlay();
   if(S.leaf801&&retired(S.leaf801))end(S.leaf801);
   else if(S.leaf801)panel('work801');
 };
 function inPast(){return book.volume>=2&&book.volume<=4&&S.id==='c00';}
 journal=function(){
   baseJournal();
   if(inPast())return;
   ribbon('o801:marks',A.t('Marchi~Marks'),532,45,343,72);
   ribbon('o801:list',A.t('Giuramenti~Oaths'),968,45,343,72);
 };
 bag=function(){
   baseBag();
   if(A.hasObject()&&!(hand&&hand.moved)){
     box(24,858,560,125,18,shade,gold,2);
     A.object.paint(116,920,149);
     txt(A.t(A.object.name),212,917,31,cream,'book','left',350);
     zone('o801:object',24,858,560,125);
   }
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
   if(inPast()&&(id==='o801:marks'||id==='o801:list'))return;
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
