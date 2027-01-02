"""Drive the review toolbar in the actual game JS from every Swift project.

The in-memory adapters stand in for the native editor, local file and share
sheet. Runs on JavaScriptCore, without a DOM, Swift or a test-only game API.
"""
from pathlib import Path
import sys
import jsc_series as j

j.TEST = r"""
var savedDiary='',canWrite=true,opened=false,exported='',normalIO=0;
function readSlot(){normalIO++;return '';}
function writeSlot(){normalIO++;return true;}
function reviewRead73(){return savedDiary;}
function reviewWrite73(raw){if(canWrite)savedDiary=raw;return canWrite;}
function reviewEditor73(title,body,initial,lang){
 if(!title||!body||initial!==''||lang!==S.lang)throw Error('editor arguments');
 opened=true;return true;
}
function reviewExport73(filename,data,lang){
 var prefix='Giuramenti_'+('0'+book.volume).slice(-2)+'_Beta'+book.revision.split('.').join('_')+'_';
 if(!filename.startsWith(prefix)||!/^\d{8}_\d{6}\.txt$/.test(filename.slice(prefix.length))||lang!==S.lang)throw Error('export arguments');
 if(!data.split('\n')[0].endsWith('Beta '+book.revision))throw Error('export revision');
 exported=data;return true;
}
(function(){
 var t=0,n=0;
 function check(ok,why){if(!ok)throw Error(book.volume+' '+S.id+' '+why);}
 function show(dt){frame(t+=dt||40);}
 function hit(x,y,dt,type){
   event('down',1,x,y,t+=20);show(dt||30);
   event(type||'up',1,x,y,t+=20);show();
 }
 function tap(key){
   var v=targets.find(a=>a.id===key);
   check(v,'missing '+key);
   hit(v.x+v.w/2,v.y+v.h/2);
 }
 function debug(key){tap('r73-'+key);}
 function activate(){
   hit(340,170,2150);debug('enable');
   check(!!reviewSession73,'inactive');
 }
 boot('');show();hit(340,170,400);hit(340,170,2350,'cancel');
 check(!reviewSession73&&targets.some(v=>v.id==='play'),'unexpected activation');
 hit(340,170,2200);debug('cancel');check(!reviewSession73,'cancel activation');
 for(var lang of ['it','en']){
   tap(lang);var parked=JSON.stringify(S),auto=cache;
   activate();debug('export');check(!exported,'empty export');
   for(var id of Object.keys(scenes)){
     var ch=scenes[id].ch;
     debug('ch-'+ch);
     if(book.volume===1)debug('scene-'+id);
     check(S.id===id&&U.mode==='play'&&S.lang===lang&&validStory(S),'wrong jump');
     show(340);
     var held=JSON.stringify(S);
     debug('pin');show(20000);hit(750,453);
     check(opened,'editor');opened=false;
     var now=T;show(30000);check(T===now&&JSON.stringify(S)===held,'editing moved scene');
     check(!reviewSubmit73('   ')&&!reviewSubmit73('x'.repeat(5001)),'input validation');
     canWrite=false;var before=savedDiary;
     check(!reviewSubmit73('temporary')&&savedDiary===before,'write failure');
     canWrite=true;
     check(reviewSubmit73('Åsa ⚓ '+id+'\nRiga 2'),'save');
     check(!reviewSubmit73('again'),'double save');
     show();
     var entry=JSON.parse(savedDiary).notes.slice(-1)[0];
     check(entry.context.includes(id)&&entry.context.includes('x=750, y=500'),'context');
     if(book.series)check(entry.context.includes(book.revision+' / 0'+book.volume+' / '+id),'book and chapter reference');
     if(book.beta===8&&book.series){
       var details=world8.context();
       check(details.length>=2&&details.every(s=>entry.context.includes(s)),'missing route context');
     }
     debug('note');reviewCancel73();show();checkpoint();
     if(!n){
       tap('menu');tap('saves');tap('save:1');
       check(!!reviewSession73.slots[1],'scratch slot');
       tap('load:1');tap('doLoad');check(S.id===id,'temporary load');
     }
     debug('home');
     check(cache===auto&&!normalIO,'normal slot IO');
     n++;
   }
   var count=Object.keys(scenes).length;
   check(JSON.parse(savedDiary).notes.length===count,'note count');
   debug('export');check(exported.split('Åsa ⚓').length===count+1,'missing export');
   check(exported.includes('Volume '+book.volume)&&exported.includes('Riga 2'),'bad log');
   debug('off');check(!reviewSession73&&JSON.stringify(S)===parked&&cache===auto,'restore');
   activate();debug('export');check(exported.split('Åsa ⚓').length===count+1,'re-entry');
   savedDiary='malformed';exported='';debug('continue');debug('note');
   check(!reviewSubmit73('bad')&&savedDiary==='malformed','protected journal');
   reviewCancel73();show();debug('home');debug('off');savedDiary='';
 }
 return JSON.stringify([book.volume,n]);
})()
"""
dist = Path(sys.argv[1]) if len(sys.argv)>1 else Path('dist')
results = [j.replay(p,'[]') for p in sorted(dist.glob('*.swiftpm/Resources/gioco.js'))]
assert sorted(results) == [[n,214 if n==1 else 40] for n in range(1,8)], results
print('PASS JavaScriptCore · 454 bilingual entries, pin, pause, failure, isolation and export',results)
