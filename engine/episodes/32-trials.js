// The book owns the observations, alternative readings and solutions. Only
// integers and booleans are persisted, never localised text or callbacks.
var trialsByStep6 = {};
function trialDefine6(flag, spec) {
  var chapter = storyData[Number(flag.slice(1,3))];
  if (!chapter || !chapter.steps.some(function(a){return a.flag===flag;}) || trialsByStep6[flag])
    throw Error('Invalid trial '+flag);
  trialsByStep6[flag]=spec;
  if (spec.record && !caseFiles[flag]) caseFiles[flag]=spec.record;
}
function trialFresh6(){
  return {open:true,done:false,index:0,links:[],seen:0,focus:-1,hold:-1,help:0,alt:false,choice:-1};
}
// Never use a saved focus or route to index a caption before checking the
// current page. For ordered walks the visited sites must be an exact prefix.
function trialCursorValid6(p,page){
  var count=page.points?page.points.length:page.sites||0;
  if(!caseInt(p.seen,0,(1<<count)-1))return false;
  if(page.points||page.inspect)return caseInt(p.focus,-1,count-1)&&
    (p.focus===-1?p.seen===0:!!(p.seen&(1<<p.focus)));
  if(page.order){
    if(!caseInt(p.focus,-1,page.order.length-1))return false;
    var mask=0;
    for(var i=0;i<=p.focus;i++)mask|=1<<page.order[i];
    return p.seen===mask;
  }
  return caseInt(p.focus,-1,(page.focusCount||0)-1)&&(!page.look||p.focus!==0);
}
function trialValid6(saveData){
  var all=saveData.trials6,open=0;
  if (all===undefined)return true;
  return caseDict(all)&&Object.keys(all).every(function(flag){
    var p=all[flag],b=trialsByStep6[flag];
    if(!caseOwn(trialsByStep6,flag)||!caseDict(p)||!caseInt(p.index,0,b.pages.length-1))return false;
    var page=b.pages[p.index],n=page.tokens? page.tokens.length : 0;
    return ['open','done','alt'].every(function(key){return typeof p[key]==='boolean';})&&
      (!p.alt||p.done&&!!page.offer&&!!b.alternative)&&
      caseInt(p.choice,b.choices&&p.index>0?0:-1,(b.choices||0)-1)&&trialCursorValid6(p,page)&&
      caseInt(p.hold,-1,n-1)&&caseInt(p.help,0,page.hints.length)&&
      Array.isArray(p.links)&&p.links.length<=n&&p.links.every(function(v){
        return v===null||caseInt(v,0,page.to.length-1);
      })&&(!p.open||(++open===1&&!p.done&&!saveData.won&&!saveData.talk&&
        saveData.id===flag.slice(0,3)&&!saveData.flags[flag]));
  });
}
function trialStart6(step,item){
  if(restoringChoice||!trialsByStep6[step.flag]||f(step.flag)||(item||'')!==(step.need||''))return false;
  var all=S.trials6||(S.trials6={}),p=all[step.flag]||(all[step.flag]=trialFresh6());
  if(p.done)return false;
  p.open=true;U.trial6=step.flag;
  U.trialMsg6=null;panel('trial6');U.selected='';U.reveal=0;
  if(trialsByStep6[step.flag].pages[p.index].echo)soundCue('echo');
  save();return true;
}
function trialResume6(){
  if(!S.trials6||U.mode!=='play')return;
  var flag=Object.keys(S.trials6).find(function(key){return S.trials6[key].open;});
  if(flag){U.trial6=flag;panel('trial6');}
}
function trialDraw6(){
  if(U.panel!=='trial6')return false;
  trialBench6.paint();return true;
}
function trialTap6(id,x,y){
  if(U.panel!=='trial6')return false;
  if(id.slice(0,3)==='t6:')trialBench6.tap(id.slice(3));
  return true;
}
function trialText6(label){
  return typeof label==='string'?label:caseValue(label);
}
// Pale line drawings belong to the perception, ochre and iron to the desk.
// The glyphs are stills. Neither timers nor sound convey required information.
function trialGlyph6(name,x,y,r,stroke){
  var g=stroke||'#ffe4a6',w='#d8fff9',n='#123544',j;
  draw('save');draw('move',x,y);draw('scale',r/100,r/100);
  if(name==='horse'){
    poly([-61,64,-45,15,-58,-17,-25,-77,-27,-98,-7,-82,13,-97,16,-66,72,5,85,36,67,50,23,24,7,5,26,71],n,w,4);
    line([-47,7,-66,-10,-44,-13,-57,-33,-32,-35,-42,-51,-25,-60],w,4);
    oval(18,-30,6,6,g);line([-30,-57,8,-46,47,5,66,-4],g,5);
    line([38,-4,25,30,-15,47,-46,45,-89,29],g,4);
  }else if(name==='buckle'){
    box(-83,-63,166,126,29,n,g,13);
    line([-30,-61,-30,61],g,10);
    line([-30,-3,79,-3],w,8);oval(-30,-3,9,10,g);
    for(j=0;j<9;j++)line([-58+14*j,-70,-58+14*j,-56],n,4);
  }else if(name==='root'){
    line([-82,-69,-38,-22,-48,32,-83,67],g,18);
    line([-20,-91,-20,-44,7,-23,54,-7,68,31,86,57],g,20);
    line([4,-23,-7,11,22,17,29,53],g,7);
    line([-30,-44,-77,5,-72,32],g,8);
  }else if(name==='water'){
    for(j=-1;j<2;j++)line([-92,36*j,-62,-10+36*j,-30,36*j,2,10+36*j,34,36*j,65,-10+36*j,92,36*j],w,6);
  }else if(name==='figures'){
    for(j=0;j<3;j++){
      oval(-65+56*j,-32,19,23,n,w,4);
      line([-85+56*j,44,-81+56*j,10,-66+56*j,1,-46+56*j,9,-35+56*j,44],g,7);
    }
  }else if(name==='bowl'){
    poly([-78,-29,-60,28,-27,57,27,57,60,28,78,-29],n,g,5);
    oval(0,-29,78,18,n,g,5);line([9,-11,-6,9,13,22,0,45],w,4);
  }else if(name==='pulse'){
    for(j=0;j<9;j++)line([j*18-72,12,j*18-72,-30],g,6);
    line([-83,52,80,40],w,5);
  }else if(name==='song'){
    line([-72,61,-42,-84,-16,-41,58,-33,76,61,-72,61],g,6);
    for(j=0;j<6;j++)line([-39+j*17,-41,-39+j*17,55],w,3);
  }else if(name==='axe'){
    line([-42,77,39,-78],g,14);
    poly([14,-60,80,-30,51,10,-3,-28],n,w,5);
  }else if(name==='hand'){
    poly([-39,84,-38,38,-80,-10,-78,-25,-63,-28,-35,-8,-42,-67,-28,-75,-17,-68,-9,-18,-9,-86,4,-92,14,-86,14,-16,26,-76,39,-77,46,-66,33,1,55,-45,69,-37,53,18,23,55,17,83],n,w,5);
    line([-34,-8,-5,9,-8,40],g,4);
  }else if(name==='niche'){
    poly([-76,70,-76,-48,-44,-79,44,-79,76,-40,76,70],n,w,5);
    poly([-47,69,-47,-34,-23,-53,23,-53,47,-34,47,69],ink,g,5);
    box(-34,29,68,15,3,g);
  }else if(name==='marks'){
    for(j=0;j<3;j++){
      line([j*54-70,-53,j*54-40,56],g,12);
      line([j*54-70,-53,j*54-40,56],n,4);
    }
  }else if(name==='light'){
    oval(0,4,70,70,'#f7921f35');oval(0,4,50,50,'#f7921f42');
    poly([0,-80,24,-14,48,-34,35,18,9,49,-29,29,-45,-23,-17,-11],gold,w,4);
    line([-64,58,66,34],g,13);line([-54,34,61,62],g,13);
  }else if(name==='pegs'){
    for(j=0;j<3;j++){line([j*68-68,j===2?-46:-15,j*68-63,55],w,8);oval(j*68-68,j===2?-48:-18,17,7,n,g,4);}
  }else icon(name,0,0,172);
  draw('restore');
}
var trialBench6=(function(){
  var sea='#113644',cloud='#aae2d4',paper='#f6e8c9',rust='#a64929',p,b,v,key;
  function l(it,en){return caseL(it,en);}
  function val(label){return trialText6(label);}
  function bind(){
    key=U.trial6;p=S.trials6[key];b=trialsByStep6[key];v=b.pages[p.index];
  }
  function words(label,x,y,w,size,max,color,style){
    var rows=wrap(val(label),max),dy=size*1.14;
    rows.forEach(function(s,i){txt(s,x,y+(i-(rows.length-1)/2)*dy,size,color,style||'normal','center',w);});
  }
  function button(id,label,x,y,w,active){
    ribbon('t6:'+id,val(label),x,y,w,83,!!active);
  }
  function root(){
    drawRoom(v.room||S.room);
    box(0,0,1500,1000,0,v.echo?'#10283ea6':'#081724bb');
    box(0,0,1500,150,0,'#061b27ec');
    emblem(85,77,90);
    txt((v.echo?l('ECO','ECHO'):val(v.label||b.label||l('Indagine','Inquiry'))).toUpperCase()+'   /   '+String(p.index+1)+' · '+b.pages.length,
        166,42,24,gold,'bold','left',930);
    txt(val(v.title||b.title),166,99,48,cream,'book','left',1010);
    button('pause',l('Pausa','Pause'),1330,78,242,false);
    words(v.question,750,199,1360,32,82,cream,'bold');
  }
  function observations(){
    var pts=v.points;
    if(v.echo){
      for(var j=0;j<4;j++)oval(750,445,513+j*67,195+j*32,null,'#cfede92b',2);
      line([100,489,1400,489],'#c9eecc5b',3);
    }
    if(v.art)v.art(p);
    pts.forEach(function(q,i){
      var x=q[0],y=q[1],seen=p.seen&(1<<i),active=i===p.focus;
      var r=q[5]||94;
      oval(x,y,r+11,r+11,active?'#90491daf':'#052130cd',seen?gold:cloud,active?6:3);
      if(!seen)star(x+r*.75,y-r*.78,16,cream);
      trialGlyph6(q[2],x,y,r*.84);
      if(seen)oval(x+r*.75,y-r*.78,10,10,gold,sea,3);
      var label=val(q[3]),width=Math.min(340,Math.max(145,label.length*16+46));
      box(x-width/2,y+r+18,width,50,9,active?gold:shade,seen?gold:cloud,1.5);
      txt(label,x,y+r+43,26,active?sea:cream,'bold','center',width-18);
      zone('t6:p'+i,x-r-12,y-r-12,r*2+24,2*r+80);
    });
  }
  function threads(){
    var n=v.tokens.length,m=v.to.length;
    var ht=(n>4?84:n===4?104:125),dy=ht-11;
    function left(i){return 466+(i-(n-1)/2)*ht;}
    function right(j){return 466+(j-(m-1)/2)*Math.min(135,423/m);}
    function swatch(i){return ['#f7be67','#8ed8cc','#e18c79','#ceb4e6','#9bccee'][i];}
    v.tokens.forEach(function(entry,i){
      var j=p.links[i];
      if(!(j>=0&&j!==null))return;
      line([652,left(i),712+i*26,left(i),842+i*21,right(j),968,right(j)],swatch(i),5);
    });
    v.to.forEach(function(label,j){
      var y=right(j),h=Math.min(110,423/m-10);
      box(966,y-h/2,459,h,13,'#0e3346f5',gold,2);
      zone('t6:r'+j,966,y-h/2,459,h);
      words(label,1199,y,399,29,27,cream,'bold');
      v.tokens.forEach(function(el,i){
        if(p.links[i]===j)oval(946-19*i,y,8,8,swatch(i),sea,2);
      });
    });
    v.tokens.forEach(function(token,i){
      var y=left(i),hot=p.hold===i;
      box(75,y-dy/2,579,dy,12,hot?gold:paper,hot?cream:gold,2);
      icon(token[0],129,y,Math.min(69,dy-12));
      words(token[1],403,y,440,28,30,ink,'bold');
      oval(655,y,11,11,swatch(i),sea,2);
      zone('t6:l'+i,75,y-dy/2,590,dy);
    });
  }
  function ready(){
    if(v.tokens)return v.tokens.every(function(t,i){return caseInt(p.links[i],0,v.to.length-1);});
    if(v.ready)return v.ready(p);
    return p.seen===(1<<v.points.length)-1;
  }
  function caption(){
    if(U.trialMsg6)return U.trialMsg6;
    if(v.tokens&&p.hold>=0)return v.tokens[p.hold][2];
    if(v.points&&p.focus>=0)return v.points[p.focus][4];
    if(v.caption)return v.caption(p);
    if(ready()&&v.tokens)return l('Controlla i collegamenti prima di confermare.','Check your connections before confirming.');
    return v.prompt||(v.tokens?
      l('Scegli una scheda e poi la sua destinazione. Puoi cambiare un filo.','Choose a card and then its destination. You can move a thread.'):
      l('Esplora ogni traccia. Puoi tornare su un particolare.','Examine each trace. You can look again at a detail.'));
  }
  function paint(){
    bind();root();
    if(v.tokens)threads();
    else if(v.points)observations();
    else v.draw(p,button);
    box(0,688,1500,312,0,'#061b27f2');
    line([65,689,1435,689],gold,2);
    words(caption(),750,760,1350,31,79,U.trialMsg6?gold:cream);
    button('back',l('Torna','Back'),174,902,254);
    button('hint',l('Indizio','Hint')+'  '+p.help+'/3',475,902,294);
    if(v.offer)button('other',v.offer,827,902,356,false);
    else button('reset',l('Riprova','Reset'),827,902,294);
    if(ready())button('ok',v.confirm||(v.tokens?l('Verifica','Check'):l('Continua','Continue')),1251,902,389,true);
    else if(v.points)txt(v.points.filter(function(pt,i){return p.seen&(1<<i);}).length+' / '+v.points.length,1251,902,35,cloud,'book');
    else txt(l('In corso','In progress'),1251,902,33,cloud,'book');
  }
  function close(){
    p.open=false;U.trial6='';U.trialMsg6=null;panel('');
  }
  function complete(){
    var step=episode().steps.find(function(a){return a.flag===key;});
    if(!step||!available(step)||step.need&&!has(step.need)){close();save();return;}
    p.done=true;if(b.finish)b.finish(p);close();
    var source={kind:'action',id:step.id,item:step.need||'',before:{
      flags:JSON.parse(JSON.stringify(S.flags)),bag:S.bag.slice(),newItems:S.newItems.slice()
    }};
    if(p.alt&&b.alternative){
      var alt=Object.assign({},step);
      alt.after=b.alternative;
      performStep(alt,alt.need||'',true);
    }else performStep(step,step.need||'',true);
    if(U.choices)U.choices.source=source;
    save();
  }
  function clear(){
    p.links=[];p.focus=-1;p.seen=0;p.hold=-1;p.help=0;
  }
  function tap(id){
    bind();U.trialMsg6=null;
    var n=Number(id.slice(1));
    if(id==='pause'){save();panel('menu','trial6');return;}
    if(id==='back'){close();save();return;}
    if(id==='hint'){
      p.help=Math.min(v.hints.length,p.help+1);
      U.trialMsg6=v.hints[p.help-1];
    }else if(id==='reset'){clear();if(v.reset)v.reset(p);}
    else if(id==='other'&&v.offer){
      p.alt=true;complete();return;
    }else if(id==='ok'&&ready()){
      var wrong=v.check&&v.check(p);
      if(v.tokens){
        var miss=v.tokens.find(function(t,i){return p.links[i]!==t[3];});
        if(miss)wrong=miss[4]||miss[2];
      }
      if(wrong){U.trialMsg6=wrong;learned('retry');}
      else if(++p.index<b.pages.length){
        clear();
        if(b.pages[p.index].echo)soundCue('echo');
      }else{p.index--;complete();return;}
    }else if(v.tokens&&/^l[0-9]$/.test(id)&&v.tokens[n]){
      p.hold=p.hold===n?-1:n;
    }else if(v.tokens&&/^r[0-9]$/.test(id)&&v.to[n]){
      if(p.hold===-1)U.trialMsg6=l('Scegli prima una scheda a sinistra.','First choose a card on the left.');
      else{p.links[p.hold]=n;p.hold=-1;}
    }else if(v.points&&/^p[0-9]$/.test(id)&&v.points[n]){
      p.focus=n;p.seen|=1<<n;
    }else if(v.tap)U.trialMsg6=v.tap(p,id);
    save();
  }
  return {paint:paint,tap:tap};
})();
