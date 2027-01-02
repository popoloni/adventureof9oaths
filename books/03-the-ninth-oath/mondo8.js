// III. A survey records only what the walker actually learns. The company
// travelling with Einar exists for one evacuation and never as an object.
;(function(){
  var W=world8,extra=W.extra,house=expeditions6.areas[0],hills=expeditions6.areas[1];
  function rescue(){return S.id==='c15'&&f('c15s2')&&!f('c15s3')&&!(S.trials6&&S.trials6.c15s3);}
  var r=storyData[15].steps[3];
  r.goal=casePhrase('Cerca Lifolf nelle cucine e porta i sei al cancello','Find Lifolf in the kitchens and take the six to the gate');
  r.hint=casePhrase('Passa dalla dispensa. Nelle cucine tocca il gruppo, poi sali al cancello e parla a Einar.',
    'Go through the pantry. Tap the group in the kitchens, climb to the gate and speak to Einar.');
  scenes.c15.tasks[3]=[r.flag,r.goal,r.hint];
  var goal=objective,perform=performStep;
  objective=function(){
    if(rescue()){
      var d=W.data('casa');
      if(!extra().six)return d&&d.at===5?caseL('Raduna i sei con Lifolf','Gather the six with Lifolf'):
        caseL('Raggiungi le cucine dalla dispensa','Reach the kitchens through the pantry');
      return d&&d.at===2?caseL('Parla con Einar al cancello','Speak to Einar at the gate'):
        caseL('Guida i sei su per la scala al cancello nord','Lead the six up the stairs to the north gate');
    }
    return goal();
  };
  performStep=function(s,k,fromTrial){
    if(s===r&&rescue()){
      if(!restoringChoice&&!extra().six){
        note(caseL('Le guardie aspettano i bambini. Devo trovare Lifolf nelle cucine.','The guards are waiting for the children. Find Lifolf in the kitchens.'),3900);return;
      }
      return perform(s,k,true);
    }
    return perform(s,k,fromTrial);
  };
  var lock=house.lock;
  house.lock=function(edge,ch,d){
    if(edge==='28'&&ch!==15&&(ch>=16||d.seen.includes(8)||d.visited.includes(5)))return;
    if(ch===15&&!f('c15s3')&&edge==='12')return 'Il fuoco taglia il cortile. Dalla dispensa raggiungo le cucine.~Fire cuts across the yard. The pantry leads to the kitchens.';
    return lock(edge,ch,d);
  };
  W.define('casa',{
    kinds:['room','room','exit','room','room','room','room','exit','room'],
    anchors:{1:0,2:6,3:[3,0],4:3,5:3,6:6,7:[3,3,3,1],8:3,11:6,12:3,14:[1,1,1,7],15:function(){
      return f('c15s4')?0:f('c15s3')?2:rescue()?2:f('c15s2')?4:0;
    },16:6,17:3,18:[1,1,1,1,0]},
    start:function(ch,s){
      if(s!==storyData[ch].steps[0])return;
      if(ch===2||ch===6||ch===12)return ch===12?6:3;
      if(ch===11)return 0;
      if(ch===16)return 1;
    },
    // The outdoor assembly is not a room in the House.
    enabled:function(ch){return ch!==17;},
    source:{5:'voice'},noShortcut:rescue,
    exits:{'01':[1333,471],get '14'(){return S&&S.id==='c18'?null:[1250,560];},get '12'(){return S&&S.id==='c18'?null:[1363,316];},'34':[1342,490],
      '36':[1361,302],'45':[1249,390],'47':[1350,660],'54':[134,446],
      '58':[1234,336],'82':[1072,193],'85':[195,243],'78':[1284,409]},
    approach:function(i){if(rescue()&&i===5)return 159;},
    onArrive:function(i,d){
      if(!rescue())return;
      if(i===8||i===2){
        S.x=d.x=i===8?1212:1159;S.facing=-1;
      }
    },
    protect:function(i){
      if(!rescue())return;
      var heads=i===5?[[320,505],[487,530],[719,402],[1300,469]]:
        i===8?[[156,477],[360,516],[1035,295]]:
        i===2?[[273,516],[1347,520]]:[];
      return heads.map(function(p){return {x:p[0]-75,y:p[1]-65,w:150,h:144};});
    },
    spots:{4:[966,390],5:function(){return rescue()?[710,519]:[706,583];},8:[676,603]},
    canInspect:function(i,d){
      return !(rescue()&&(i===2||i===8||i===5&&extra().six))&&!(i===7&&S.id==='c14'&&!f('c14s4')&&d.at===7);
    },
    blocked:function(from,to){
      if(rescue()&&extra().six&&((from===5&&to!==8)||(from===8&&to!==2)||(from===2&&to!==8)))
        return 'Lifolf chiude la fila. Tengo i sei lontani dal fumo.~Lifolf brings up the rear. I keep all six clear of the smoke.';
    },
    inspect:function(i,d){
      if(rescue()&&i===5)return 'Lifolf conta sei cappucci. «Tutti con me!» L’aria fresca viene dalla scala.~Lifolf counts six hoods. “Everyone with me!” The cool air comes down the stairs.';
      if(rescue()&&i===8)return extra().six?'Ci sono tutti e sei. Ancora una rampa fino al cancello nord.~All six are here. One more flight to the north gate.':'Dalle cucine sale la voce di Lifolf. I piccoli sono ancora laggiù.~Lifolf calls from the kitchens. The children are still down there.';
      if(rescue()&&i===2)return extra().six?'Oltre il battente conto sei cappucci. Einar aspetta il mio ordine.~I count six hoods beyond the gate. Einar is waiting for my orders.':'Il cancello è libero. Dov’è Lifolf? Sento chiamare dalle cucine.~The gate is clear. Where is Lifolf? I hear voices from the kitchens.';
      if(i===6&&S.id==='c06'&&f('c06s3')&&d.seen.includes(4))return 'Sulla pianta manca il tratto dietro la dispensa. Il lembo si tendeva proprio lì.~The plan omits the stretch behind the pantry. That is where the cloth stirred.';
      if(i===3&&S.id==='c12')return 'Dalla sala salgo alla camera dello jarl. Parlo piano, perché Haldor è stanco.~The hall leads to the jarl’s room. I speak softly. Haldor is tired.';
      if(i===7&&f('c14s4')&&S.id==='c14')return 'Il battente ora si apre dalla dispensa.~The door now opens from the pantry.';
      if(i===4&&rescue()&&d.solved)return 'Come sulla pianta. Il panno si tende verso le cucine. Lassù si respira.~Just as on the plan. The cloth points to the kitchens. There is air up there.';
    },
    after:function(i){if(i===5&&rescue())extra().six=true;},
    paint:function(i,d,a,home){
      if(!rescue())return;
      if(i===5){
        draw('img','roles3',635,374,163,348,1170,517,236,502);
        a.escort8(6,270,793,340,1);a.escort8(7,1300,799,352,-1);
        actBody('einar',463,821,354,1,0,false,false,actorSeed('einar'),true);
        for(var j=0;j<6;j++)a.escort8(j,593+j*112,822-31*(j%2),199+10*(j%3),1);
      }else if(i===8&&extra().six){
        a.escort8(7,1035,500,258,-1);
        a.escort8(5,964,568,157,1);a.escort8(4,1078,644,177,-1);a.escort8(3,948,731,195,1);
        a.escort8(6,152,818,376,1);actBody('einar',354,836,385,1,0,false,false,actorSeed('einar'),true);
        a.escort8(0,512,838,223,1);a.escort8(1,667,825,236,1);a.escort8(2,819,835,210,1);
      }else if(home&&i===2){
        a.escort8(6,273,797,343,1);a.escort8(7,1374,788,313,-1);
        if(extra().six)for(var k=0;k<6;k++)a.escort8(k,623+k*90,754-29*(k%2),179+9*(k%3),1);
      }
    }
  });

  // Chapter 9 remains a reconstruction. The original limestone decision
  // authorises the passage in 10, never the physical recovery in the cave.
  var oldLock=hills.lock;
  hills.lock=function(e,c,d){
    if(e==='45'&&c===10&&f('c09s3'))return;
    return oldLock(e,c,d);
  };
  W.define('tumuli',{
    kinds:['room','room','detail','room','detail','room'],anchors:{9:1,10:5},
    start:function(ch,step){if(ch===10&&step===storyData[ch].steps[0])return 0;},
    edges:'01 12 13 14 03 25 34 45',
    exits:{'01':[949,417],'03':[1321,281],'12':[1250,566],'13':[484,339],
      '14':[904,393],'21':[229,526],'34':[1200,410],'41':[208,445],'45':[1112,522]},
    blocked:function(i,j){if(page().ch===9&&j===5)return 'Sulla carta si perde il corso d’acqua. All’interno potrò guardare solo dopo la traversata.~The stream disappears on the chart. I can only look inside after the crossing.';},
    inspect:function(i){
      if(page().ch===9)return [
        'Un segno di Svan sulla costa. Qui sbarcheremo.~Svan’s mark on the coast. We will land here.',
        'Sul leggio segno il punto in cui s’incontrano i tre sentieri.~I mark where the three paths meet on the chart.',
        'Il tratto arriva al mare. Non è il ramo corretto da Astrid.~The line reaches the sea. It isn’t the branch Astrid corrected.',
        'Dall’alto del crinale dovremmo vedere entrambe le colline.~We should see both hills from the ridge.',
        'La linea si interrompe sulla vena di calcare. È il punto da cercare domani.~The line breaks off at the limestone seam. This is where we should look tomorrow.'][i];
      if(i===1&&extra().crossroads)return 'I tre sentieri sono proprio come li avevo segnati. La vena bianca è oltre il bivio.~The three paths are just where I marked them. The white vein lies beyond the fork.';
    },
    after:function(i){if(page().ch===9&&i===1)extra().crossroads=true;}
  });
  W.define('dublino',{
    kinds:['room','room','room','room','room','detail'],anchors:{13:[1,2,2,3,0]},
    edges:'01 12 03 14 24 25 34 45 35',source:{1:'voice',4:'hypothesis'},
    exits:{'01':[1340,542],'03':[825,440],'12':[938,437],'14':[1362,279],
      '24':[1245,509],'25':[1363,337],'30':[214,511],'34':[1341,427],'45':[1137,556]},
    inspect:function(i){
      if(i===1&&f('c13s2'))return '«Quattro giorni e le copie saranno a Birsay.» Mi rivendono la notizia che ho inventato per Torlak.~“Four days and the copies will be in Birsay.” They are selling me the rumour I invented for Torlak.';
      if(i===3&&!f('c13s2'))return 'Dal vicolo scorgo un registro. Prima di rischiare devo sapere quale pagamento cercare.~I can see a ledger from the alley. Before taking a risk I need to know which payment to look for.';
      if(i===5&&f('c13s2'))return 'Sulla ricevuta c’è il segno di Cormac. Chi ha pagato poteva portarlo per lui.~The receipt bears Cormac’s mark. Someone else could have carried it for him.';
      if(i===3&&extra().receipts&&f('c13s2')&&!f('c13s3'))return 'Le cifre corrispondono alla ricevuta. La lista è sotto lo scudo.~The figures match the receipt. The list is under the shield.';
    },
    after:function(i){if(i===5&&f('c13s2'))extra().receipts=true;},
    paint:function(i,d,a,home){if(!home&&f('c13s3'))a.wrap8(0);}
  });
})();
