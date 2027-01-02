;(function(A,L){
 var D=A.ink,t=A.t,volume=book.volume;
 // Earlier entries are the backstory, never an assertion about a save
 // imported from a different standalone game.
 var tests=[
  [2,'c11s4',0,'Einar e Aila · Le pergamene fuori dall’acqua.~Einar and Aila · The parchments out of the water.'],
  [2,'c18s5',1,'Aila e Lucius · Tre copie. Una fra le provviste.~Aila and Lucius · Three copies. One among provisions.'],
  [3,'c00s5',2,'Lucius · Le distanze fra le righe non coincidono.~Lucius · The spaces between the lines differ.'],
  [6,'c08s4',2,'Vestar e Páll · Due versioni della stessa parola.~Vestar and Páll · Two versions of one word.'],
  [2,'c16s3',3,'Sigurd e Lucius · La chiave rimasta sul palmo.~Sigurd and Lucius · The key left on the open palm.'],
  [7,'c17s5',3,'Yue ed Einar · Le chiavi su due navi.~Yue and Einar · The keys on two ships.'],
  [2,'c00s3',4,'Lucius e Decimus · La pietra al riparo dalla pioggia.~Lucius and Decimus · The stone out of the rain.'],
  [5,'c02s4',5,'Halla e Aila · La farina per la vedova.~Halla and Aila · Flour for the widow.'],
  [7,'c12s1',5,'Runa · Due casse rimasero a terra.~Runa · Two chests stayed ashore.'],
  [6,'c16s5',6,'Yrsa · Contestare un racconto senza cancellarlo.~Yrsa · Challenge an account without erasing it.'],
  [7,'c14s4',7,'Astrid · Mezza pagina dopo Lucius XVII.~Astrid · Half a page after Lucius XVII.'],
  [3,'c11s2',8,'Aila · Il termine dipende da chi custodisce.~Aila · The end depends on the keeper.'],
  [3,'c16s5',8,'Aila · Ogni correzione conserverà la lezione precedente.~Aila · Every change must retain the previous reading.'],
  [5,'c12s4',8,'Runa · Quarantacinque giorni per il resoconto.~Runa · Forty-five days for the account.']
 ];
 function known(n,k){return volume>n||volume===n&&f(k);}
 function entries(){
   var list=[];
   function add(key,title,body,fields){list.push({id:key,title:title,body:body,fields:fields});}
   if(A.hasObject())add('object',A.object.name,A.object.notes());
   if(known(7,'c17s5')){
     add('last',A.last,L.final.concat([L.gloss,A.chosen('edric')===1?'Runa · Edric, ultima firma come copista.~Runa · Edric, signed last as copyist.':'Edric, copista · Runa~Edric, copyist · Runa']));
   }
   if(known(7,'c16s4'))add('act',A.seal,A.tomorrow,true);
   if(known(7,'c10s5'))add('keys','Edric · Le chiavi~Edric · The keys',['Lucius','Le chiavi di Edric~Edric’s keys','Tre giorni~Three days','Lucius, Aila e Tomas~Lucius, Aila and Tomas'],true);
   if(known(6,'c15s1'))add('tomb',A.grave,['Le famiglie~The families','Rinnovare la fedeltà~Renew allegiance','________________','Leif †'],true);
   if(known(6,'c13s5'))add('wax','Custodia~Custody',A.detention,true);
   if(known(5,'c00s4'))add('lords','Tre giuramenti~Three oaths',L.lords.concat(['Haldor · Finché il Thing non le conferma.~Haldor · Until the Thing confirms the measures.']));
   if(known(3,'c16s3'))add('study','Aila · Tre copie~Aila · Three copies',known(3,'c16s5')?L.study.concat([A.rule]):L.study);
   if(known(3,'c11s2'))add('house','IX · Copia della Casa~IX · House copy',['Il Custode~The Custodian','Tacere davanti a chi non è vincolato~Keep silent before the unbound','Finché il Custode giudichi…~Until the Custodian judges…','Il Custode~The Custodian'],true);
   if(known(2,'c12s2'))add('wall','VII · Il Vallo~VII · The Wall',['Lucius · Un secondo testimone.~Lucius · A second witness.']);
   if(known(2,'c00s3'))add('tablet',A.tav,A.jobs.map(function(v,i){return A.people[i]+' · '+t(v);}).concat(['Strada aperta finché possibile. Conservare i documenti finché esiste altro combustibile.~Keep the road open while possible. Spare the papers until other fuels run out.']));
   if(known(1,'insieme'))add('five',A.compact,A.pact,true);
   return list;
 }
 function clause(i){
   var body=(i===8?[L.clauses[8]]:[]).concat([A.clause(i)]);
   tests.forEach(function(r){if(r[2]===i&&known(r[0],r[1]))body.push(A.roman[r[0]-1]+'   ·   '+t(r[3]));});
   if(i===8&&A.chosen('judge')>=0)body.push(A.opinions[A.chosen('judge')]);
   return {title:A.roman[i]+'   ·   '+t(A.subjects[i]),body:body,number:undefined};
 }
 A.notebook=function(){
   var old=known(3,'c00s2'),list=entries(),id=U.read801||'',index=id.indexOf('clause')===0?Number(id.slice(6)):-1;
   var focus=index>=0?clause(index):list.find(function(a){return a.id===id;});
   D.head(focus?focus.title:'Il foglio dei giuramenti~The Oath sheet');
   if(focus){
     D.paper(140,173,1220,647);
     if(id==='object'){
       A.object.paint(476,499,596);
       D.writing(focus,748,229,598,512);
     }else D.writing(focus,140,173,1220,647);
     if(index>=0){
       txt(t(index===8?A.copy:'Copia antica~Old copy'),1422,78,26,gold,'italic','right',590);
       if(index>0)ribbon('o801:clause'+(index-1),A.roman[index-1],313,905,204,81);
       if(index<8)ribbon('o801:clause'+(index+1),A.roman[index+1],1187,905,204,81);
     }
     if(id!=='object'||U.bind801.panel!=='bag')ribbon('o801:index',t('Indice~Index'),750,905,439,81,true);
     else ribbon('o801:close',t('Riponi~Put away'),750,905,439,81,true);
   }else{
     if(old){
       txt(t('Copia antica e aggiunta~Old copy and addition'),346,197,31,gold,'book','center',531);
       A.subjects.forEach(function(n,i){ribbon('o801:clause'+i,A.roman[i]+'    '+t(n),345,273+i*77,514,69,i===8);});
     }
     var start=old?660:297,w=old?747:906;
     txt(t('Gli altri fogli~Other leaves'),start+w/2,197,31,gold,'book');
     if(!list.length){D.paper(start,252,w,568);D.writing({body:A.fields.map(function(){return '________________';}),fields:true},start,252,w,568);}
     list.forEach(function(a,i){ribbon('o801:'+a.id,t(a.title),start+(i%2+.5)*w/2,290+Math.floor(i/2)*93,w/2-13,81,i===0);});
     ribbon('o801:close',t('Chiudi~Close'),start+w/2,895,431,82,true);
   }
 };
 A.browse=function(id){
   if(id==='o801:close'||id==='back'){
     var b=U.bind801;panel(b.panel,b.back);U.page=b.page;return;
   }
   if(id.indexOf('o801:')===0)U.read801=id==='o801:index'?'':id.slice(5);
 };
})(scribe801,leaves801);
