// A chapter has three people at most beside the player. Some lines belong to
// a fourth who is in the same room in the novel. Each one stands here, at
// this point of the floor, for as long as that conversation lasts. Guests
// have no touch target and nothing is saved.
var guest801;
(function(){
 var visitors={
   6:['axeman','armod','torstein','bjarni'],
   7:['axeman','armod','tomas','seconda_vedova','donnchad',
      'porter','elin','sigrid','mara','passenger']
 }[book.volume];
 // These figures belong to one shot, not to the walking cast. Only their
 // feet are anchored in the room. A passenger on deck has no floor shadow.
 if(visitors)guest801=function(who,x,y,h,dir,aboard){
   var j=visitors.indexOf(who),w=h*248/500;
   if(j===-1)return;
   if(!aboard)oval(x,y-2,w*.39,h*.028,'#170e0a72');
   draw('save');draw('move',x,y);draw('scale',dir||1,1);
   draw('img','ospiti801',-w/2,-h,w,h,j%5*248,Math.floor(j/5)*500,248,500);
   draw('restore');
 };
 var GUESTS={
   3:{c05:{aila:1256},c17:{haldor:640}},
   4:{c15:{shen:1090},c16:{yrsa:1195},c19:{svan:430}},
   6:{c03:{leif:1094},c07:{arni:790},c13:{sigurd:1060},c17:{fionn:330}},
   7:{c02:{arnald:128},c03:{lucius:640},c07:{fionn:745},c08:{einar:700},
      c10:{fionn:760},c11:{sigurd:300},c17:{fionn:680},c18:{astrid:290}}
 }[book.volume];
 if(!GUESTS)return;
 var orient=orientCast;
 orientCast=function(people){
   var d=U.talk,row=d&&GUESTS[S.id];
   if(row)Object.keys(row).forEach(function(who){
     if(people.some(function(q){return q.actor===who;})||
        !d.lines.some(function(l){return l[0]===who;}))return;
     var q={actor:who,mx:row[who],foot:852};
     blockActor(q);people.push(q);
   });
   orient(people);
 };
})();
