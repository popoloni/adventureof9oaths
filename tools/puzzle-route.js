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
 '2/c02s0':'p1 p2 p0 ok',
 '2/c08s1':'p0 p1 p2 ok turn turn ok',
 '2/c08s2':'go3 go4 go5 ok',
 '2/c08s3':'out guide hold cross ok',
 '2/c09s0':'strings ok p2 p1 p0 ok',
 '2/c15s1':'l1 r0 l2 r1 l0 r1 ok p0 p2 p1 ok',
 '2/c15s4':'l1 r0 l0 r2 l2 r1 ok',
 '3/c02s2':'p0 p1 p2 ok',
 '3/c10s3':'p0 p1 p2 ok',
 '3/c15s1':'crew0 ok',
 '3/c15s3':'room4 room5 room8 room2 ok',
 '3/c15s5':'gate dorm actual ok',
 '4/c07s1':'nail0 nail2 nail1 ok p0 p1 p2 ok',
 '4/c09s0':'p2 p0 p1 ok',
 '4/c09s2':'l1 r1 l0 r0 ok l1 r1 l0 r1 ok',
 '5/c01s1':'beam1 ok',
 '5/c15s4':'route1 ok p1 p0 p2 ok l0 r0 l1 r1 l2 r2 ok',
 '5/c16s4':'line1 ok',
 '6/c08s3':'walk2 walk0 walk1 ok l0 r1 l1 r0 l2 r0 l3 r2 ok',
 '6/c10s1':'p1 p0 p2 ok',
 '7/c09s1':'p2 p1 p0 ok',
 '7/c10s3':'word0 word2 ok',
 '7/c10s4':'copy1 copy3 copy0 copy4 copy2 ok',
 '7/c19s3':'look ok'
};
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
  module.exports.routes=puzzleRoutes;
  module.exports.trials=trialRoutes6;
}
