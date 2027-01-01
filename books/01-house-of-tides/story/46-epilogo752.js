// I, epilogue. Keep the two original scene identifiers and every choice so
// old bookmarks and the two dispatches retain their authored consequences.
(function(){
 var previousTableau=tableau74,previousIcon=icon,previousAdvance=advance;
 actorCues['1/p19Read']='p19Read';
 actorCues['1/p19Fold']='p19Fold';
 function introduction(d){
   return d.lines.length===6&&d.lines[2][0]==='niall';
 }

 // The singed report is the *third* state of the letter. Brigid's letter
 // retains its red seal, even while both are in the same inventory.
 function sealed(x,y,w){
   draw('img','tools',x-w/2,y-w*.36,w,w*.72,314,39,306,222);
 }
 icon=function(k,x,y,w){
   if(k==='rapporto'&&S.id==='scrivano'&&!f('madre')){
     if(f('cancella'))sealed(x,y,w);
     else draw('img','mare74Segni',x-w/2,y-w*.28,w,w*.56,U.talk&&introduction(U.talk)?1027:515,102,478,324);
     return;
   }
   previousIcon(k,x,y,w);
 };

 // Commit the pickup before advance() saves the end of the last line. An
 // interrupted fold can be replayed and Skip reaches the same inventory.
 advance=function(skip){
   var d=U.talk;
   if(d&&S.id==='scrivano'){
     if(!d.cue&&introduction(d))d.cue={id:'p19Write',start:U.perform||0};
     if(sceneCue()==='p19Fold'&&!f('cancella')&&(skip||d.index===d.lines.length-1)){
       give('rapporto');mark('cancella');
     }
   }
   previousAdvance(skip);
 };

 // Anchor the stroke to the actual word. A fraction of the full text width
 // would hit different letters in Georgia (iPad) and the web fallback fonts.
 function secondLine(text,x,y,progress){
   var en=S.lang==='en',word=en?'still':'ancora';
   var pieces=text.split(' '+word+' '),centre=x+(en?146:359),half=en?34:59;
   txt(pieces[0],centre-half-10,y,34,'#3a2118','italic','right',centre-half-10-x);
   txt(word,centre,y,34,'#3a2118','italic','center',2*half);
   txt(pieces[1],centre+half+10,y,34,'#3a2118','italic','left',x+702-centre-half-10);
   if(!f('p19Metallo'))return;
   var all=f('p19Omette'),start=all?x:centre-half-3;
   var end=start+(all?(en?552:695):2*half+6)*progress;
   line([start,y+3,end,y-3],'#301c17df',all?20:4);
   if(all)line([start+2,y-8,end+3,y+7],'#2d1511e0',14);
   else if(progress===1)txt(caseL('Einar ha mostrato il frammento.','Einar showed us the fragment.'),x+27,y+37,28,'#482b24','italic','left',645);
 }
 function pageOfReport(d,opening,fold){
   var last=d.index===d.lines.length-1,t=cueElapsed();
   var turn=fold&&last?cueEase(t,0,510):0;
   var rows=[
    f('p19Sigurd')&&!f('p19Esposto')?tr('Sigurd è più difficile da leggere di quanto pensassimo.'):tr('«Sigurd cerca l’approvazione dello jarl.»').slice(1,-1),
    tr('«Einar custodisce ancora il frammento.»').slice(1,-1),
    fold&&!f('p19Forza')?tr('Runa reagisce al nome Lucius e sembra conoscerlo.'):tr('«Haldor teme il nome Lucius.»').slice(1,-1)
   ];
   // Opening lines 2–4 fill one row at a time. The three readings then
   // amend those lines in situ. All visible words are the player's own.
   var row=opening?d.index-2:fold?2:f('p19Metallo')?1:0;
   var progress=cueEase(t,0,740);
   if(opening&&(last||!d.cue))progress=1;
   var writing=row>=0&&row<=2&&progress<1&&!(fold&&last);
   scenePic('archivio');box(0,0,1500,1000,0,'#080e20a3');
   if(turn===1){
     // Turn over the folded sheet, then cut to the tied packet. Both
     // sides use painted paper. The writing never shows through the wax.
     var tie=cueEase(t,510,820);
     oval(750,753,309,41,'#10070385');
     if(tie<.5)draw('img','mare74Pose',418,570-178*(1-2*tie),664,356*(1-2*tie),1037,610,465,286);
     else if(tie>.5){
       draw('save');draw('move',750,570);draw('scale',1,tie*2-1);
       sealed(0,0,686);draw('restore');
     }
     return;
   }
   draw('save');draw('alpha',1-turn);
   oval(1207,901,175,20,'#11090070');
   draw('img','mare74Pose',1005,342,440,571,589,533,370,480);
   draw('restore');
   draw('save');draw('move',526+224*turn,569);
   draw('scale',1-.31*turn,1-.45*turn);draw('move',-526,-569);
   if(turn)draw('clip',0,247+321*turn,1024,654-642*turn,0);
   draw('img','mare74Segni',32,248,964,652,1027,102,478,324);
   var ink='#3a2118';
   txt('Niall,',236,382,43,ink,'italic','left');
   for(var j=0;j<3;j++){
     if(opening&&j>row)break;
     var y=474+j*99,left=206-34*j;
     var write=writing&&row===j&&(opening||j===2&&!f('p19Forza')||j===0&&!f('p19Esposto')&&d.index>0);
     if(write){draw('save');draw('clip',left-8,y-35,742*progress+1,70,0);}
     if(j===1)secondLine(rows[j],left,y,row===1?progress:1);
     else txt(rows[j],left,y,34,ink,'italic','left',712);
     if(write)draw('restore');
   }
   if(!opening||last)txt('Fionn',666,781,41,ink,'italic','left');
   draw('restore');
   if(turn){
     draw('img','mare74Pose',44+374*turn,570-178*turn,964-300*turn,356*turn,1037,610,465,286);
   }else{
     var x=writing?207-34*row+680*progress:824;
     var y=writing?471+99*row+6*Math.sin(progress*63):804;
     draw('img','tools',x-8,y-229,292,231,914,519,303,240);
   }
 }

 tableau74=function(){
   if(S.id!=='scrivano'||!U.talk)return previousTableau();
   var d=U.talk;
   if(d.next==='occidente'){
     scenePic('salitacasa');
     box(0,0,1500,1000,0,'#41416740');
     actBody('aila',657,864,436,1,0,false,voice()==='aila',actorSeed('aila'),false);
     actBody('fionn',955,835,428,-1,0,false,voice()==='fionn',actorSeed('fionn'),false);
     return true;
   }
   var opening=introduction(d);
   if(opening&&d.index<2)return false;
   var cue=sceneCue();
   if(!opening&&cue!=='p19Read'&&cue!=='p19Fold')return previousTableau();
   pageOfReport(d,opening,cue==='p19Fold');
   return true;
 };
})();
