(function attachDebugTools(dev,canvas){
  const element=id=>document.getElementById('dev-'+id);
  const overlay=document.createElement('canvas');
  overlay.id='dev-layer';overlay.width=1500;overlay.height=1000;
  document.body.appendChild(overlay);document.body.classList.add('lab');
  const g=overlay.getContext('2d');
  const version=dev.version;
  element('version').textContent=version.book+' · v'+version.content+' / '+version.save+' · '+version.build.slice(0,10);
  let latest=null;
  function show(text){element('result').textContent=text;}
  function action(key,fn){
    element(key).addEventListener('click',()=>{try{fn();}catch(e){show(e.message);}});
  }
  function toggle(recording){
    element('start').disabled=element('load').disabled=recording;
    element('stop').disabled=!recording;
    element('replay').disabled=element('save').disabled=!latest||recording;
  }
  function download(name,value){
    const address=URL.createObjectURL(new Blob([JSON.stringify(value)],{type:'application/json'}));
    const a=document.createElement('a');a.href=address;a.download=name;
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(address),2000);
  }
  action('hide',()=>document.body.classList.remove('lab'));
  action('open',()=>document.body.classList.add('lab'));
  action('start',()=>{dev.start();latest=null;toggle(true);show('Recording…');});
  action('stop',()=>{
    latest=dev.stop();toggle(false);
    show(latest.full?'Limit reached. Record a shorter trace.':latest.rows.length+' events and frames recorded.');
  });
  action('replay',()=>{
    const r=dev.replay(latest);
    show(r.ok?'Matched '+r.count+' rows · '+r.scene:'Divergence at row '+r.index+'\n'+JSON.stringify(r,null,2));
  });
  action('save',()=>download(version.book+'-session.json',latest));
  element('load').addEventListener('change',async ev=>{
    try{
      const file=ev.target.files[0];if(!file)return;
      if(file.size>64*1024*1024)throw Error('Choose a trace smaller than 64 MB');
      const trace=JSON.parse(await file.text());
      if(!trace?.version?.book||!Array.isArray(trace.rows))throw Error('Invalid trace');
      latest=trace;toggle(false);show(trace.version.book+' · '+trace.rows.length+' rows loaded.');
    }catch(error){show(error.message);}
  });
  element('collect').addEventListener('change',e=>dev.collect(e.target.checked));
  action('attempts',()=>download(version.book+'-attempts.json',dev.attemptList()));
  action('clear',()=>dev.clear());
  canvas.addEventListener('pointermove',ev=>{
    const rect=canvas.getBoundingClientRect();
    const x=Math.round((ev.clientX-rect.left)*1500/rect.width);
    const y=Math.round((ev.clientY-rect.top)*1000/rect.height);
    element('pointer').textContent='Pointer   '+x+', '+y;
  });
  const panels={};
  for(const name of ['Scene','Steps','Inventory','Evidence','Flags','Geometry','Attempts']){
    const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('pre');
    s.textContent=name;d.open=name==='Scene'||name==='Steps';d.append(s,p);
    element('state').append(d);panels[name]=p;
  }
  function draw(mesh){
    const r=canvas.getBoundingClientRect();
    Object.assign(overlay.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
    g.clearRect(0,0,1500,1000);
    if(!element('overlay').checked)return;
    const rect=(q,c,fill)=>{
      if(fill){g.fillStyle=c+'46';g.fillRect(q.x,q.y,q.w,q.h);}
      g.strokeStyle=c;g.lineWidth=3;g.strokeRect(q.x,q.y,q.w,q.h);
    };
    mesh.areas.forEach(a=>rect(a,'#80efb6',true));
    mesh.blocked.forEach(a=>rect(a,'#ff826e',true));
    mesh.masks.forEach(a=>rect(a,'#cbabff',true));
    mesh.disconnected.forEach(a=>rect(a,'#ff70bb',true));
    for(const obj of mesh.objects){
      const color=obj.reachable?'#ffde7f':'#ff70bb';
      rect(obj,color,false);
      g.font='bold 21px monospace';g.fillStyle='#061725e8';
      const left=Math.max(2,Math.min(obj.x,1496-obj.id.length*13));
      g.fillRect(left,obj.y-27,obj.id.length*13+12,27);
      g.fillStyle=color;g.fillText(obj.id,left+6,obj.y-6);
      if(obj.approach){
        const {x,y}=obj.approach;
        g.strokeStyle=obj.reachable?'#83dfff':'#ff70bb';
        g.setLineDash([6,7]);g.beginPath();g.moveTo(obj.mx,obj.my);g.lineTo(x,y);g.stroke();
        g.setLineDash([]);g.beginPath();g.arc(x,y,10,0,2*Math.PI);g.stroke();
      }
    }
    if(mesh.route.length){
      g.strokeStyle='#ffffff';g.lineWidth=5;g.beginPath();
      mesh.route.forEach((v,i)=>i?g.lineTo(v.x,v.y):g.moveTo(v.x,v.y));g.stroke();
    }
  }
  function update(){
    if(!document.body.classList.contains('lab'))return;
    const status=dev.status();
    if(status.rows!==undefined)show(status.full?'Limit reached. Stop and record a shorter trace.':'Recording · '+status.rows+' rows');
    const {mesh,bag,selected,loose,properties,flags,steps,evidence,topics,boards,puzzles,site,attempts,version,...scene}=dev.inspect();
    draw(mesh);
    const data={Scene:scene,Inventory:{bag,selected,loose,properties},Evidence:{evidence,topics,boards,puzzles,site},
      Steps:steps,Flags:flags,Geometry:mesh,Attempts:attempts};
    for(const k of Object.keys(panels)){
      if(!panels[k].parentNode.open)continue;
      const t=JSON.stringify(data[k],(k,v)=>typeof v==='number'?Math.round(v*100)/100:v,2);
      if(panels[k].textContent!==t)panels[k].textContent=t;
    }
  }
  update();setInterval(update,160);
})(gioco.dev,tela);
