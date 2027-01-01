// Some single-tap Beta 2 actions moved to their own scenes. Keep all story
// progress, but discard that particular unfinished gesture if the current
// script cannot recreate it. Unknown references must still fail validation.
var legacyUpgrade6=upgradeSave;
upgradeSave=function(data){
 if(!data||data.rev!==1||!data.resume)return legacyUpgrade6(data);
 var r=data.resume,stage=data.id,original=JSON.parse(JSON.stringify(data));
 var restored=legacyUpgrade6(data);
 if(restored||r.scene!==stage)return restored;
 var retired={
  prova:['remo'],canto:['seggio'],riparazione:['prua'],carte:['leggio'],
  ostaggio:['porta','fionn','braci'],isola:['scafo','croce','nicchia','aila','tumulo'],
  tempesta:['sigurd'],pace:['haldor'],corsa:['vuoto','torsten'],patto:['aila'],
  nome:['aila'],scrivano:['pergamena']
 };
 var target=r.walk||r.reach||(r.choice&&r.choice.source);
 if(!target||!caseOwn(retired,stage)||!retired[stage].includes(target.id))return null;
 if(r.selected&&!original.bag.includes(r.selected))return null;
 delete original.resume;
 return legacyUpgrade6(original);
};
// Up to 7.4 chapter 17 opened with the parcel both on the sill and in the
// bag. Keep the one on the sill. Sigurd hands it over as in a new game.
var parcelUpgrade75=upgradeSave;
upgradeSave=function(data){
 var q=parcelUpgrade75(data);
 if(!q||q.id!=='notte17'||!q.flags||q.flags.p17Resa)return q;
 function keep(list,key){return Array.isArray(list)?list.filter(function(a){return (key?a&&a.key:a)!=='fardello';}):list;}
 q.bag=keep(q.bag);q.newItems=keep(q.newItems);
 if(q.loose)q.loose=keep(q.loose,true);
 if(q.walk6&&caseDict(q.walk6.stored))Object.values(q.walk6.stored).forEach(function(place){
  if(place)place.loose=keep(place.loose,true);
 });
 return q;
};
