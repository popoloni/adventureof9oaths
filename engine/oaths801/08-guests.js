// A chapter has three people at most beside the player. Some lines belong to
// a fourth who is in the same room in the novel. Each one stands here, at
// this point of the floor, for as long as that conversation lasts. Guests
// have no touch target and nothing is saved.
(function(){
 var GUESTS={
   3:{c17:{haldor:640}},
   4:{c19:{svan:430}},
   6:{c03:{leif:1094},c07:{arni:790},c17:{fionn:330}},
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
