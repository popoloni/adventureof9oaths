// Le azioni e le combinazioni specifiche del primo volume.
function onAnswer(index){if(S.id==='visione'&&Number(index)!==1)learned('errore');}
function directAction(){return ['reperti5','v8scafo','v9luce'].includes(S.id)||S.id==='camera'&&U.selected==='lume';}
function keepBagOpen(){return guided()&&S.id==='ritorno'&&!f('avvolto');}
function onDrag(h,x,y){if(S.id==='camera'&&((!h.panel&&U.selected==='lume')||h.item==='lume'))light(x,y);}
function unusable(k){return k==='cassa6'?'La cassa va ai piedi del letto nell’ala ovest.':k==='fardello'?'Meglio non mostrare il frammento a chiunque.':k==='rapporto'||k==='lettera'?'Ho due lettere e una sola occasione per consegnarle.':'Qui non mi serve. Provo a guardare più da vicino.';}
function combine(a,b){
  U.selected='';panel('');S.newItems=[];
  var pair=[a,b].sort().join('+');
  if(pair==='disco+lana'&&has('disco')&&has('lana')){
    drop(a);drop(b);give('fardello');mark('avvolto');say('n>Astrid avvolse il metallo e lo rimise nella mano di Einar.|astrid>Se qualcuno ti chiede dove l’hai trovato, menti.|Tutto qui?|astrid>No. Se qualcuno ti chiede se io te l’ho dato, menti.|Anche Haldor?|astrid>Soprattutto se sono uomini di Haldor.');
  }else if(pair==='pezza+pietra'&&has('pezza')&&has('pietra')){
    drop(a);drop(b);give('esca');mark('falso');say(S.id==='i_rimessa'?'Lo avvolgo nella lana. Pesa come il mio. Da dieci passi non li distingueranno.':'fionn>Bagnalo. Se pesa come il tuo, da dieci passi non li distingueranno.|yrsa>Da nove?|fionn>Da nove, corri.');
  }else say('Non stanno bene insieme.');save();
}

