// III · retain the exits and site indices of already saved walks. The look
// targets move with the paintings, including the night of the attack.
;(function(){
  var views=expeditions6.views,house=expeditions6.areas[0],hills=expeditions6.areas[1],port=expeditions6.areas[2];
  var ground={
    nord744:[202,1280,828,211,526],dispensa744:[218,1175,822,925,510],
    chiusa744:[342,1295,820,1228,545],libera744:[296,1272,831,1214,532],
    porta74:[205,1250,831,1160,533],lembo74:[327,1323,836,407,422],
    incendio744:[240,1313,814,697,544],vedetta744:[152,1331,819,1313,370],
    verbale744:[142,1293,806,1047,489],rogo744:[167,1300,823,1110,536],
    ricostruzione744:[221,1314,813,871,620],irlandese744:[266,1337,816,1257,404],
    sbarco744:[173,1260,827,1089,612],crocevia744:[196,1302,820,709,456],
    crinale744:[161,1202,824,844,522],calcare744:[173,1240,839,878,526],
    nicchia744:[184,1300,825,1269,441],dublino744:[314,1221,819,1159,521],
    mercato744:[336,1291,821,391,579],deposito744:[182,1296,839,1276,531],
    retro744:[297,1229,817,1165,427],cambista744:[221,1237,841,1376,506]
  };
  Object.keys(ground).forEach(function(k){views[k]=ground[k];});
  // The hero walks in front of actual storage racks and open ground, never
  // on the raised deck of the vessel or on the bed of the stream.
  house.sites[1].length=4;
  house.sites[2][1]='nord744';house.sites[4][1]='dispensa744';house.sites[7][1]='chiusa744';
  house.sites[1][3]='Dal portone vedo la scala esterna. Il riparo sotto i gradini porta alla dispensa.~From the door I can see the outer stairs. The shelter below leads to the pantry.';
  house.sites[2][3]='La scala sale lungo il muro. Dall’altro lato raggiungo la passerella e il porto.~The stairs climb along the wall. On the other side I can reach the walkway and the harbour.';
  house.sites[3][3]='Dalla sala si arriva al porto. Per le cucine devo passare dalla dispensa.~The hall opens towards the harbour. The way to the kitchens runs through the pantry.';
  house.sites[7][3]='Il battente è incastrato. La leva è qui, appoggiata alla botte.~The door is stuck. The bar is here, leaning on the barrel.';
  house.room=function(i,c){
    if(c===15&&f('c15s3'))c=16;
    if(i===6){house.sites[6][4]=c>=16?1116:781;house.sites[6][5]=c>=16?532:457;}
    if(i===0)return c===15?'vedetta744':c===18?'irlandese744':c>=16?'verbale744':'porto';
    if(i===1)return c===14||c===15?'incendio744':c===18?'ricostruzione744':'cortile';
    if(i===4&&c===15)return 'lembo74';
    if(i===6&&c>=16)return 'rogo744';
    if(i===7){
      if(c>=15||f('c14s4'))return 'porta74';
      if(c===14&&f('c14s3'))return 'libera744';
    }
  };
  var description=house.description7;
  house.description7=house.returned=function(i,c,d){
    if(c===15&&f('c15s3'))c=16;
    if(i===0&&c===14)return 'Svan tiene pronte le lanterne. Dalle barche al cortile ogni ordine passa da qui.~Svan has the lanterns ready. Orders travel this way from the boats to the yard.';
    if(i===0&&c===15)return 'Due luci alte e una bassa. Ora riconosco il segnale di danni.~Two high lights, one low. I recognise the damage signal.';
    if(i===0&&c>=16)return c===18?'Il vento porta la nave di Niall verso l’Irlanda.~The wind carries Niall’s ship towards Ireland.':'Del primo pontile restano solo i pali bruciati. Le barche attraccano più in là.~Only blackened piles remain of the first jetty. The boats land further along.';
    if(i===1&&(c===14||c===15))return 'La tettoia brucia. Prima del muro, un passaggio porta alla dispensa.~The shed is burning. A passage before the wall leads to the pantry.';
    if(i===1&&c===18&&!f('c18s1'))return 'Il gesso segna il nuovo dormitorio. Dove metteranno il primo letto?~Chalk outlines the new dormitory. Where will the first bed go?';
    if(i===6&&c>=16)return 'Il fuoco ha annerito il tavolo. Le copie salvate sono tornate qui.~Fire blackened the table. The rescued copies are back here.';
    if(i===7&&c===14&&f('c14s3')&&!f('c14s4'))return 'Ho la leva. Devo usarla su questo battente dalla parte della dispensa.~I have the bar. I must use it on this door from the pantry side.';
    if(i===7&&c>15)return 'Il fumo è passato. La porta aperta da Einar dà sulla scala.~The smoke has cleared. The door Einar opened leads to the stairs.';
    return description&&description(i,c,d);
  };
  house.paint=function(i,c){
    // Smoke in the low passage is part of the original painted plate.
    if(i===7&&c===15)panel74('patto74',5,0,0,1500,1000);
    if(i===6&&c<16&&!f('c15s3'))icon('libro',781,457,136);
  };
  function assign(area,rooms){
    rooms.forEach(function(room,i){area.sites[i][1]=room;});
  }
  assign(hills,['sbarco744','crocevia744','luogo6c','crinale744','calcare744','nicchia744']);
  hills.sites[1][3]='La pietra divide i sentieri. Da qui si vedono due tumuli. Quale acqua non raggiunge il mare?~The standing stone divides the paths. I can see two barrows. Which stream never reaches the sea?';
  hills.sites[2][3]='L’acqua sbocca fra le rocce della baia. Questa pista arriva fino al mare.~The water runs out between the rocks of the bay. This trail goes all the way to the sea.';
  hills.sites[5][3]='La nicchia è scavata in alto, lontano dall’umidità del pavimento.~The niche is high up, away from the damp floor.';
  hills.returned=function(i,c){
    if(i===5&&c===10&&f('c10s4'))return 'Un lembo fragile fra due tavolette. Esaminarlo qui lo spezzerebbe.~A brittle edge between two boards. It would break if opened here.';
  };
  assign(port,['dublino744','mercato744','luogo6d','deposito744','retro744','cambista744']);
  port.sites[2][3]='Dietro la vela ho intravisto un cappuccio rosso. Il bordo finiva sotto l’orecchio sinistro.~I glimpsed a red hood behind the sail. Its edge stopped just below the left ear.';
  port.sites[3][3]='Sul tavolo è aperto il registro dei compratori, in ordine di pagamento.~The buyers’ ledger lies open on the table, in order of payment.';
  port.start=1;
  port.returned=function(i){
    if(i===1&&f('c13s2'))return 'Quattro giorni. La mia voce ha già un prezzo.~Four days. My rumour already has a price.';
    if(i===3&&f('c13s3'))return 'La lista è con me. Meglio non attirare altre attenzioni.~I have the list. Better not attract any more attention.';
  };
  // Each inspection enlarges its own painted detail instead of showing an
  // unrelated inventory icon. Following a lead requires the right premises.
  var previous=icon;
  icon=function(k,x,y,w){
    if(!k||k.indexOf('detailIII/')!==0)return previous(k,x,y,w);
    var parts=k.split('/'),room=parts[1],px=Number(parts[2]),py=Number(parts[3]);
    draw('save');draw('clip',x-w/2,y-w/2,w,w,w/2);
    draw('move',x-px*w/264,y-py*w/264);draw('scale',w/264,w/264);
    walkingAtlas6.paintRoom(room);
    if(room==='archivio')icon('libro',781,457,136);
    draw('restore');
  };
  function sites(area,map){
    area.icon7=function(i){
      var a=area.sites[i],key=area.room&&area.room(i,page().ch)||a[1],lane=views[key]||walkingAtlas6.floors[key];
      return ['detailIII',key,a[4]||lane[3],a[5]||lane[4]].join('/');
    };
    var actions=area.actions;
    Object.defineProperty(area,'actions',{get:function(){
      var e=S&&S.explore6,d=e&&e.paths[area.id];
      if(!d||e.active!==S.id)return actions;
      return actions.filter(function(k){return map[k]===d.at;});
    }});
  }
  sites(house,{c01s2:0,c06s3:6,c12s2:3,c14s0:1,c14s1:1,c14s3:7,c14s5:7,c15s2:0,c18s0:1});
  sites(hills,{c09s4:1,c10s0:5,c10s2:5,c10s3:5});
  sites(port,{c13s0:1,c13s1:2,c13s2:2,c13s3:3});
})();
