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
