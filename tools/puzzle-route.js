// Test fixture only. Works both inside a bare JavaScriptCore script and from Node.
// Input is routed through button(id); the fixture never changes the game state.
var puzzleRoutes = {
  drift: ['boat','west'],
  outer: ['rope','k8'],
  inner: ['rope','k5'],
  stone: ['cell2','cell7','mark'],
  race: ['wait','wait','turn'],
  cipher: ['n3','north','pin','lime'],
  maps: ['spoon0','town0','spoon1','town1','pair','town2','scale'],
  verse: ['phrase2','gap'],
  council: ['rock0','ships','rock1','ships','rock2','ships','rock3','crew','rock4','crew','rock5','homes','count'],
  wax: ['copy','die','edge1'],
  date: ['register']
};
// Exercise every new board through public controls. Keep the fixture out
// of shipped games and independent of their card answers.
var trialRoutes6={
 '2/c02s0':'letter cloak ok p1 p2 p0 ok rein left ok',
 '2/c08s1':'p0 p1 p2 ok turn turn ok',
 '2/c08s2':'go3 go4 go5 ok',
 '2/c08s3':'out guide hold cross ok',
 '2/c09s0':'p2 p1 p0 ok',
 '2/c09s5':'align dig ok',
 '2/c11s3':'parchment wood ok',
 '2/c12s4':'l0 r1 l1 r2 l2 r0 ok',
 '2/c13s1':'tilt blank ok',
 '2/c15s1':'l1 r0 l2 r1 l0 r1 ok p0 p2 p1 ok',
 '2/c15s3':'high embers inventory note ok',
 '2/c15s4':'l1 r0 l0 r2 l2 r1 ok',
 '2/c16s0':'decline ok',
 '2/c16s2':'slow near ok',
 '2/c16s4':'backstep wait well ok',
 '2/c17s4':'l0 r1 l1 r0 l2 r2 ok',
 '3/c02s2':'p0 p1 p2 ok',
 '3/c02s4':'water recut ok',
 '3/c07s5':'alone ok',
 '3/c10s3':'p0 p1 p2 ok',
 '3/c10s5':'trace cover ok',
 '3/c15s1':'crew0 ok',
 '3/c15s3':'room4 room5 room8 room2 ok',
 '3/c15s5':'gate dorm actual ok',
 '3/c18s1':'west east mark move ok',
 '3/c18s4':'share ok',
 '4/c07s1':'nail0 nail2 nail1 ok p0 p1 p2 ok',
 '4/c09s0':'p2 p0 p1 ok',
 '4/c09s2':'l1 r1 l0 r0 ok l1 r1 l0 r1 ok',
 '4/c09s4':'seed wax one ok',
 '4/c13s1':'rope case ok',
 '4/c13s4':'light rear pin pin pin ok',
 '4/c14s4':'r0 r1 r1 r2 r2 r2 ok',
 '4/c17s0':'repeat translate ok',
 '5/c01s1':'beam1 ok',
 '5/c05s3':'table yard margin ok',
 '5/c09s1':'side bag scar ok',
 '5/c12s0':'name ok',
 '5/c15s2':'l0 r1 l1 r0 l2 r2 ok',
 '5/c15s4':'route1 ok p1 p0 p2 ok l0 r0 l1 r1 l2 r2 ok site0 fire ok',
 '5/c15s5':'street door listen ok',
 '5/c16s3':'strike3 ok',
 '5/c16s4':'line1 ok',
 '6/c03s3':'l0 r2 l1 r0 l2 r1 ok',
 '6/c05s5':'lower ok',
 '6/c06s0':'vestar pall ok',
 '6/c07s1':'shelf sit ok',
 '6/c08s3':'walk2 walk0 walk1 ok l0 r1 l1 r0 l2 r0 l3 r2 ok',
 '6/c09s1':'board ok',
 '6/c09s2':'song laugh hush ok',
 '6/c09s4':'window outside speak ok',
 '6/c09s5':'l0 r0 l1 r0 l2 r2 l3 r1 ok',
 '6/c10s1':'p1 p0 p2 ok',
 '6/c10s2':'south west ok',
 '7/c09s1':'p2 p1 p0 ok',
 '7/c10s3':'word0 word2 ok loc0 loc1 loc2 loc3 loc3 ok',
 '7/c10s4':'copy1 copy3 copy0 copy4 copy2 ok',
 '7/c10s5':'send ok',
 '7/c11s1':'tip care tail kin ok',
 '7/c11s4':'go6 go7 ok',
 '7/c12s1':'unload unload pair pair ok',
 '7/c12s5':'child shield stay ok',
 '7/c13s4':'out bar ok',
 '7/c14s5':'fold ok',
 '7/c17s3':'tag7 from3 tag9 from6 ok',
 '7/c17s4':'l0 r1 l1 r0 ok',
 '7/c17s5':'cargo keys loseA ok',
 '7/c19s3':'look ok'
};
// The opening of Book II, chapter 9 now pauses at the grave. It takes
// a separate world interaction to open the hearth Echo on the next day.
function playFuneral746(g,button){
  if(g.book.volume!==2 || g.S.id!=='c09' || g.U.panel!=='trial6' ||
     g.U.trial6!=='c09s0' || g.S.trials6.c09s0.index!==0)return false;
  const press=button||function(id){
    g.paint();
    const t=g.targets.find(q=>q.id===id);
    if(!t)throw Error('Missing funeral control '+id);
    g.click(id,t.x+t.w/2,t.y+t.h/2);
  };
  press('t6:strings');press('t6:ok');
  if(g.U.panel||!g.U.talk||g.f('c09s0'))throw Error('Expected the journey to the Wall');
  if(!button)g.advance(true);
  return true;
}
function solveTrial6(g,button){
  if(g.U.panel!=='trial6')return;
  var key=g.book.volume+'/'+g.U.trial6;
  // The same comparison is made with Yue when Orm's sheet came first.
  if(key==='4/c09s3')key='4/c09s2';
  if(!trialRoutes6[key])throw Error('Missing trial route '+key);
  trialRoutes6[key].split(' ').forEach(function(id){button('t6:'+id);});
  if(g.U.panel==='trial6')throw Error('Unsolved trial '+key);
}
function solvePuzzleRoute(g,button){
  solveTrial6(g,button);
  if(g.U.panel!=='puzzle')return;
  var key=g.U.puzzle;
  if(!puzzleRoutes[key])throw Error('Missing puzzle route '+key);
  puzzleRoutes[key].concat(['continue']).forEach(function(id){button('pz:'+id);});
  if(g.U.panel==='puzzle')throw Error('Puzzle not solved '+key);
}
if(typeof module!=='undefined'&&module.exports){
  module.exports=solvePuzzleRoute;
  module.exports.funeral=playFuneral746;
  module.exports.routes=puzzleRoutes;
  module.exports.trials=trialRoutes6;
}
