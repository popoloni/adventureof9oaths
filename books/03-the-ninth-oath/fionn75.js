// III · Keep the public action names and saved choices of 7.4.4. The
// confrontation happened in the hall. After packing, Fionn is outside.
;(function(){
  var L=caseL;
  function hint(ch,i,it,en){
    var a=storyData[ch].steps[i];
    a.hint=casePhrase(it,en);
    scenes[storyData[ch].id].tasks[i]=[a.flag,a.goal,a.hint];
  }
  hint(6,1,'Scegli la pedina nell’inventario. Nel riquadro a destra tocca il segno a sei raggi sul fondo della sacca.',
    'Select the piece in your inventory. In the panel on the right, tap the six-spoked mark on the bottom of the pouch.');
  hint(7,5,'Esci dalla porta aperta in fondo al dormitorio. Yrsa ti aspetta in cortile.',
    'Leave through the open door at the back of the dormitory. Yrsa is waiting in the yard.');
  var farewell=trialsByStep6.c07s5;
  farewell.title=['Sulla soglia','On the threshold'];
  farewell.label=['Fionn · Il cortile','Fionn · The yard'];
  Object.assign(farewell.pages[0],{
    room:'cortile',
    question:['Yrsa mi vede partire. Ho ancora il suo nastro in mano.','Yrsa sees me leaving. I still have her ribbon in my hand.'],
    draw:function(p,b){
      draw('save');draw('clip',56,251,860,412,16);
      if(p.focus===0){
        // His hands and ribbon. Keep the wide two-shot for the apology.
        draw('img','soglia75',56,251,860,412,14,310,711,341);
      }else{
        draw('move',56,154);draw('scale',.574,.574);
        scenePic('cortile');
        actBody('yrsa',930,820,416,-1,0,false,false,actorSeed('yrsa'),false);
        actBody('fionn',p.focus===1?184:532,873,455,p.focus===1?-1:1,0,false,false,actorSeed('fionn'),false);
      }
      draw('restore');box(56,251,860,412,16,null,gold,2);
      b('cup',['Mostrale il nastro','Show her the ribbon'],1183,385,473,p.focus===0);
      b('alone',['Avviati da solo','Walk on alone'],1183,532,473,p.focus===1);
    },
    caption:function(p){
      if(p.focus===0)return ['Stringo il nastro. Yrsa lo riconosce. Per la prima volta non mi viene una battuta.','I clutch the ribbon. Yrsa recognises it. For once I have no joke to tell.'];
      if(p.focus===1)return ['Attraverso il cortile da solo. Al cancello mi volto. Non posso andarmene così.','I cross the yard alone. At the gate I turn. I can’t just leave like this.'];
      return ['L’ho preso per farla ridere. Allora mi sembrava di conoscere tutti i modi per farla ridere.','I took it to make her laugh. I thought I knew every way to make her laugh back then.'];
    },
    hints:[
      ['Yrsa si è fermata ai piedi della scala.','Yrsa has stopped at the foot of the steps.'],
      ['Puoi mostrarle il nastro o continuare verso il cancello.','You can show her the ribbon or walk towards the gate.'],
      ['Scegli come attraversare il cortile e poi parlale.','Choose how to cross the yard, then speak to her.']
    ],
    confirm:['Parla a Yrsa','Speak to Yrsa']
  });

  // The old map asked a second time which mound to mark. Preserve a
  // pending decision, carrying no answer forward to the new question.
  var restore=restoreChoice;
  restoreChoice=function(c){
    if(S.id==='c09'&&c.title==='Quale tumulo segni?'&&c.source&&c.source.kind==='action'&&
       JSON.stringify(c.options)===JSON.stringify([['Quello sul calcare.','0'],['Quello alla foce.','1']])){
      var step=currentStep();
      if(step&&step.flag==='c09s4'&&available(step))
        c=Object.assign({},c,{title:step.question,options:step.options.map(function(o,i){return [o,String(i)];})});
    }
    restore(c);
  };

  // Astrid's cipher uses the painted objects on her lectern. Show the note
  // in the player's language, then the two brooks as they appear on site.
  // The same handlers support taps, drags and 7.4.4 mid-puzzle saves.
  function stone(x,y,w){
    draw('img','tools',x-w/2,y-w*.4,w,w*.8,919,263,302,241);
  }
  function title(it,en){txt(L(it,en),750,220,30,ink,'book','center',1098);}
  function landscape(id,x,picked,label){
    draw('save');draw('clip',x-214,302,428,342,11);
    draw('img',id,x-214,302,428,287);
    box(x-214,589,428,56,0,picked?gold:ink);
    txt(label,x,617,29,picked?ink:cream,'book','center',402);
    draw('restore');box(x-214,302,428,342,11,null,picked?gold:'#b98c57',picked?5:2);
  }
  puzzleBoards.cipher.draw=function(ui){
    var d=openPuzzle().data;
    draw('save');draw('clip',187,262,1126,433,15);
    if(!d.north){
      draw('img','direzioni744',187,262,1126,433,0,124,900,346);
      draw('img','fascicolo744',261,297,978,103,276,360,195,53);
      box(261,297,978,103,2,null,'#8e5c34',3);
      var words=L('vela|alta|M.|tre|giorni|a|M.','sail|high|M.|three|days|to|M.').split('|');
      words.forEach(function(word,i){
        txt(word,339+i*137,347,44,word==='M.'?'#912d16':'#361f12','italic','center',126);
      });
      box(244,430,1012,75,12,shade);
      txt(!d.count?L('Quante parole fra le due M?','How many words between the two Ms?'):
        L('Tre parole. Quale riga segue la stella polare?','Three words. Which row follows the North Star?'),750,467,33,cream,'book','center',965);
    }else{
      draw('img','orcadi744',187,262,1126,433,0,122,900,346);
      box(187,262,1126,433,0,'#1c130a8c');
      landscape('foce75',417,d.site===0,L('Foce','Mouth'));
      landscape('calcare744',1083,d.site===1,L('Calcare','Limestone'));
    }
    draw('restore');
    // Keep the heading outside the illustration's clip.
    if(!d.north){
      title('Conta le parole fra i due porti, poi segui la rotta di Astrid.','Count the words between ports, then follow Astrid’s course.');
      if(!d.count){
        [2,3,4].forEach(function(n,i){
          ui.button('n'+n,String(n),480+i*270,589,216,function(){
            if(n===words.lastIndexOf('M.')-words.indexOf('M.')-1)d.count=n;
            else ui.feedback('Non contare le due M.','Leave out the two Ms.');
          });
        });
      }else{
        ui.button('south',L('Sud','South')+'    3  →  S',499,589,399,function(){
          ui.feedback('La stella polare rimarrebbe a poppa.','The North Star would be astern.');
        });
        ui.button('north',L('Nord','North')+'    3  →  N',994,589,399,function(){d.north=1;});
      }
    }else{
      title('«Tre strade morte. Acqua che non arriva al mare». Segna il tumulo.','“Three dead roads. Water that never reaches the sea.” Mark the mound.');
      [417,1083].forEach(function(x,i){
        if(d.site===i&&!d.hold)stone(x,546,82);
        ui.sink(i?'lime':'mouth',x,473,428,342,function(){d.site=i;});
      });
      box(654,377,192,183,12,shade,'#d7aa67',2);
      var label=L('Segno','Marker');
      if(d.hold||d.site!==0&&d.site!==1){
        stone(750,442,134);
        txt(label,750,521,28,cream,'bold','center',175);
      }else{
        txt(L('Riprendi','Pick up'),750,445,29,cream,'bold','center',175);
        txt(L('il sasso','the stone'),750,489,29,cream,'bold','center',175);
      }
      ui.source('pin',label,750,469,192,183);
    }
    return [d.site===1,d.site===1?L('Nel calcare il ruscello sparisce prima della costa.','The stream sinks into limestone before the coast.'):
      d.site===0?L('Qui il ruscello raggiunge la baia. Cerca l’altra traccia.','Here the brook enters the bay. Check the other trail.'):
      d.north?L('Posa il sasso sul paesaggio che corrisponde alle parole di Astrid.','Place the stone on the landscape that matches Astrid’s words.'):
      L('Due M segnano i porti. Il tratto di carbone va verso la stella polare.','The two Ms mark ports. The charcoal line points towards the North Star.')];
  };
})();
