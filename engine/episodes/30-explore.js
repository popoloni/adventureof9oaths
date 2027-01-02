// Legacy atlas data, chapter references, save validation and painted rooms.
// Navigation is now handled by the regular scene, bag and journal.
function exploreAvailable6(){return false;}
function exploreResume6(){return false;}
function exploreOpen6(){return false;}
function exploreDraw6(){return false;}
function exploreTap6(){return false;}
function exploreNotes6(){return walkingAtlas6.notes();}
function exploreGoal6(){return walkingAtlas6.goal();}
function exploreAdvantage6(){return walkingAtlas6.advantage();}
function validExplore6(q){return walkingAtlas6.valid(q);}
var walkingAtlas6=(function(){
  // On each painted floor these are the two end points of a continuous
  // walking lane, its depth and a useful visual anchor for close inspection.
  // Optional entries address existing views in the same book's world sheets.
  var floors={
    archivio:[186,1000,808,786,563],camera:[155,1115,817,519,648],
    cortile:[154,1349,798,788,533],focolare:[143,1302,798,821,614],
    marea:[169,1267,818,298,472],muro:[152,1331,822,1077,422],
    nave:[195,1261,806,956,382],ovest:[163,1307,815,862,542],
    passerella:[204,1284,820,737,442],pietre:[242,1048,816,1071,549],
    porto:[157,1321,824,790,493],sala:[140,1366,800,837,498],
    stalle:[175,1305,816,498,589],stanza:[183,1028,812,1129,518],
    vecchia:[222,1269,815,699,474],
    bosco:[527,842,812,1006,606,4,0],rovine:[383,1056,817,1102,532,0,3],
    strada:[680,975,801,1031,539,0,1],vallo:[460,1050,806,864,436,0,0],
    assedio:[535,1200,824,485,568,2,1],consiglio:[395,1263,851,994,552,3,1],
    mercato:[550,995,805,707,443,1,2],costantinopoli:[562,1261,834,887,493,1,0],
    bottega:[350,1058,853,1065,441,1,3],chiesa:[285,1194,798,974,392,0,2],
    cattedrale:[425,942,846,758,507,3,0],riva:[433,1185,817,793,399,2,2],
    campo:[474,1014,817,742,564,2,0],scogliera:[422,1080,818,905,461,2,3],
    chiostro:[705,1232,814,783,424,3,2],tenda:[422,1254,811,806,474,4,1],
    caveau:[348,929,830,867,473,4,2],fiamme:[649,1107,830,636,441,4,3]
  };
  function L(t){return t?t.split('~')[S.lang==='en'?1:0]:'';}
  function area(){
    if(typeof expeditions6==='undefined'||!S||!page())return null;
    return expeditions6.areas.find(function(a){return a.on(page().ch);})||null;
  }
  // Observations survive between chapters. An interpretation may depend
  // on a later event, even if a Beta 6 save already contains its answer.
  function unlocked(a){return !a.fromChapter7||page().ch>=a.fromChapter7;}
  function description(a,j){
    return L((a.description7&&a.description7(j,page().ch))||a.sites[j][3]);
  }
  function goal(){
    if(typeof expeditions6==='undefined'||!S||!page())return '';
    var a=area(),who=heroId();
    if(a&&!unlocked(a)&&a.earlyWants7&&a.earlyWants7[who])return L(a.earlyWants7[who]);
    return L(a&&a.wants&&a.wants[who]||expeditions6.people[who]);
  }
  function snapshot(a){return S.explore6&&S.explore6.paths[a.id];}
  function valid(q){
    if(q.explore6===undefined)return true;
    var e=q.explore6;
    if(!caseDict(e)||!caseDict(e.paths)||!['',q.id].includes(e.active))return false;
    return Object.keys(e.paths).every(function(k){
      var a=expeditions6.areas.find(function(x){return x.id===k;}),d=e.paths[k];
      if(!a||!caseDict(d)||typeof d.solved!=='boolean'||typeof d.map!=='boolean')return false;
      function validNo(n){return Number.isInteger(n)&&n>=0&&n<a.sites.length;}
      function uniqueSites(arr){return Array.isArray(arr)&&arr.length<=a.sites.length&&arr.every(function(i,j){return validNo(i)&&arr.indexOf(i)===j;});}
      if(d.authors!==undefined&&(!caseDict(d.authors)||!Object.keys(d.authors).every(function(i){
        return validNo(Number(i))&&caseOwn(cast,d.authors[i]);
      })))return false;
      return validNo(d.at)&&uniqueSites(d.visited)&&d.visited.includes(d.at)&&
        uniqueSites(d.seen)&&d.seen.every(function(i){return d.visited.includes(i);})&&
        (!d.solved||a.proof.every(function(i){return d.seen.includes(i);}))&&
        Number.isFinite(d.x)&&d.x>=0&&d.x<=1500&&caseOwn(scenes,d.when);
    });
  }
  function advantage(){
    var a=area(),d=a&&snapshot(a);
    return d&&d.solved&&unlocked(a)?L(a.result):'';
  }
  function notes(){
    var out=[];
    if(typeof expeditions6==='undefined'||!S.explore6)return out;
    expeditions6.areas.forEach(function(a){
      var d=snapshot(a);if(!d)return;
      d.seen.forEach(function(j){
        var n=a.sites[j],author=d.authors&&d.authors[j];
        out.push({title:L(n[0])+(author?' · '+names[author]:''),body:description(a,j)});
      });
      if(d.solved&&unlocked(a))out.push({title:L(a.name),body:L(a.result)});
    });
    return out;
  }
  function paintRoom(key){
    var r=expeditions6.views[key]||floors[key];
    if(r.length===5){scenePic(key);return;}
    draw('img','world'+r[5],0,0,1500,1000,4+(r[6]%2)*768,4+Math.floor(r[6]/2)*512,760,504);
  }
  return {floors:floors,paintRoom:paintRoom,area:area,valid:valid,notes:notes,goal:goal,advantage:advantage};
})();
