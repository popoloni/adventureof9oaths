// The chest belongs to one location, including rooms temporarily unloaded
// when Einar returns to the pier. Ordinary loose items are reclaimed there.
// Keeping the floor position with the room flag lets Runa find the chest
// without creating a second copy, and keeps old "mano" saves readable.
var chestUpgrade6=upgradeSave,chestPlacement6=placement,houseStage6=overStage;
upgradeSave=function(q){
 q=chestUpgrade6(q);
 if(q&&q.id==='sbarco'&&q.flags&&q.flags.cassa6==='mano'&&!q.flags.letto6&&
    Array.isArray(q.bag)&&!q.bag.includes('cassa6'))q.bag.push('cassa6');
 return q;
};
function chestValid6(q){
 if(!q.flags||!Array.isArray(q.bag))return false;
 var p=q.flags.cassaPunto6,k=q.flags.cassa6,carrying=q.bag.includes('cassa6');
 if(carrying!==(k==='mano')||carrying&&(q.id!=='sbarco'||q.flags.letto6))return false;
 if(k&&!carrying&&!caseOwn(house6,k))return false;
 if(p&&(!Array.isArray(p)||p.length!==2||!caseInt(p[0],176,1320)||!caseInt(p[1],689,779)||
         carrying||q.flags.letto6||q.id!=='sbarco'))return false;
 return !(q.loose||[]).some(function(a){return a&&a.key==='cassa6';});
}
function chestAt6(){return has('cassa6')?'mano':f('cassa6')||'porto';}
function chestMove6(k,p){
 if(k==='mano')give('cassa6');else drop('cassa6');
 S.flags.cassa6=k;
 if(p)S.flags.cassaPunto6=p;else delete S.flags.cassaPunto6;
}
// Clear stretches of floor, excluding the piers, barrels, stairs and people.
// Coordinates denote the centre of a 216-wide chest with its base 72 below.
var chestLanes6={
 porto:[[531,583],[1027,1109]],salita:[[695,946]],rimessa:[[261,532],[986,1230]],
 deposito:[[550,937]],cortile:[[729,1260]],stalle:[[281,717],[1182,1309]],
 sala:[[242,329],[1146,1263]],cucine:[[250,524],[986,1251]],ala:[[696,696]],
 corridoio:[[396,720]],muro:[[244,1262]]
};
function chestPoint6(k,x,y){
 var lanes=chestLanes6[k]||[[614,853]],best=lanes[0][0];
 lanes.forEach(function(a){
   var pos=clamp(x,a[0],a[1]);
   if(Math.abs(pos-x)<Math.abs(best-x))best=pos;
 });
 return [Math.round(best),Math.round(clamp(y,808,843)-72)];
}
function chestSet6(p,bed){
 if(!has('cassa6')||f('letto6'))return;
 var k=here6();
 if(k==='ala'){
   // The floor is a failed attempt, including a 7.3 walk restored in flight.
   if(!bed)return say('La tengo con me. Il mio letto è quello con la coperta rossa.');
   chestMove6(k);mark('letto6');
   return say('Quella notte avrei dormito con i piedi sulla serratura.');
 }
 chestMove6(k,p);
 say('La lascio qui. Mi ricorderò la strada.');
}
function chestTarget6(k,holding){
 if(holding){
   if(k==='ala')return; // One target only, the mattress.
   var p=chestPoint6(k,1090,820);
   h('cassa6','Posa la cassa',1248,207,331,82,
     function(){chestSet6(p,false);},'cassa6');
   // Approach the actual floor position even when using the quick action.
   var q=building[building.length-1];
   q.px=p[0]+(p[0]>750?-200:200);q.py=p[1]+72;
 }else if(chestAt6()===k){
   var at=f('cassaPunto6')||chestPoint6(k,1090,820);
   h('cassa6',labels.cassa6,at[0],at[1],234,166,function(){
     if(!f('accolto6'))return say('runa>Prima il tuo nome, ragazzo. Poi il bagaglio.');
     if(chestAt6()!==here6())return;
     chestMove6('mano');
     if(f('raccolta6'))return note(tr('Cassa ripresa. È nella borsa.'));
     mark('raccolta6');
     say('Qualcuno ha riempito la mia cassa di sassi.|fionn>Ha scritto il tuo nome su tutti.|n>La cassa è nella borsa. Nell’ala ovest, selezionala e tocca il letto a sinistra. Puoi anche trascinarla sul letto.');
   });
   var pickupSpot=building[building.length-1];
   pickupSpot.pickup='cassa6';pickupSpot.iconWidth=216;
 }
}
// Reuse the engine's cancellable, resumable placement request. Only the
// chest has a named destination and can be retrieved by the porter.
placement=function(k,x,y){
 if(k!=='cassa6')return chestPlacement6(k,x,y);
 if(!has(k)||S.id!=='sbarco'||!Number.isFinite(x)||!Number.isFinite(y))return null;
 var p=chestPoint6(here6(),x,y),foot=p[1]+72;
 return {id:'place:'+k+':'+p[0]+':'+foot,placing:k,need:k,mx:p[0],my:foot,
   action:function(){chestSet6(p,false);}};
};
var bedBounds74={x:436,y:446,w:206,h:138};
// The western edge of the mattress lies behind the bag's empty lower row.
// Reveal it during a drag, including the final release after hand is cleared.
overStage=function(x,y){
 return houseStage6(x,y)||S.id==='sbarco'&&here6()==='ala'&&has('cassa6')&&U.panel==='bag'&&
   (!hand||hand.item==='cassa6')&&inside(bedBounds74,x,y);
};
