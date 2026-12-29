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
function solvePuzzleRoute(g,button){
  if(g.U.panel!=='puzzle')return;
  var key=g.U.puzzle;
  if(!puzzleRoutes[key])throw Error('Missing puzzle route '+key);
  puzzleRoutes[key].concat(['continue']).forEach(function(id){button('pz:'+id);});
  if(g.U.panel==='puzzle')throw Error('Puzzle not solved '+key);
}
if(typeof module!=='undefined'&&module.exports){
  module.exports=solvePuzzleRoute;
  module.exports.routes=puzzleRoutes;
}
