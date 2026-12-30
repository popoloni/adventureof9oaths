// Mark a migrated save only after the volume adapters and validation have run.
// Do not change the established content revision, volume ID or storage key.
(function(){
 var fresh=defaults,decode=decodeSave;
 function current(q){if(q){q.pilot7=1;q.saga7=1;}return q;}
 defaults=function(){return current(fresh());};
 decodeSave=function(raw){return current(decode(raw));};
})();
