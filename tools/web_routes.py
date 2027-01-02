from pathlib import Path
from playwright.sync_api import sync_playwright
import time,sys,json
import argparse
parser=argparse.ArgumentParser(description='Replay recorded touch events in offline HTML games using WebKit')
parser.add_argument('traces',type=Path)
parser.add_argument('--chromium',action='store_true')
parser.add_argument('--browser',type=Path)
parser.add_argument('--dist',type=Path,default=Path('dist'))
parser.add_argument('--runs',nargs='+')
args=parser.parse_args()
files=sorted(args.dist.resolve().glob('*.html'))
assert len(files)==7
files=files[-1:]+files[:-1]
init='''
window.qaTime=0;
window.qaJobs=[];
window.requestAnimationFrame=(fn)=>{qaJobs.push(fn);return qaJobs.length};
Object.defineProperty(performance,'now',{value:()=>qaTime});
window.runTrace=(trace)=>{
 let canvas=document.querySelector('canvas'),rect=canvas.getBoundingClientRect();
 let snaps=0;
 for(let row of trace){
   qaTime=row[0];
   if(row.length===3){
     if(!qaJobs.length)throw Error('Missing draw loop')
     qaJobs.splice(0).forEach(fn=>fn());
     if(snaps++%21===0){
       let s=adventure.snapshot();
       if(s.story.id!==row[1]||s.ui.mode!==row[2])
         throw Error('Frame '+row.join(',')+': '+JSON.stringify([s.story.id,s.ui.mode,s.ui.panel,s.story.log.slice(-1),s.ui.talk?.index,s.ui.choices?.title]));
     }
   }else{
     let [,kind,id,x,y]=row;
     canvas.dispatchEvent(new PointerEvent('pointer'+kind,{pointerId:id,pointerType:'touch',button:0,buttons:kind==='up'?0:1,clientX:rect.left+x*rect.width/1500,clientY:rect.top+y*rect.height/1000,bubbles:true,cancelable:true,isPrimary:id===1}));
   }
 }
 let s=adventure.snapshot();
 return [s.story.id,s.ui.mode,s.story.won,s.story.lang,s.story.guida];
}
'''
def run(browser,vol,lang,guide):
 path=files[vol-1]
 t=time.monotonic()
 trace=json.loads((args.traces/f'{vol}{lang}{guide}.json').read_text())
 page=browser.new_page(viewport=({'width':1366,'height':1024} if guide else {'width':1024,'height':768}) if not args.chromium else ({'width':1440,'height':900} if guide else {'width':1180,'height':820}),device_scale_factor=1,has_touch=True,is_mobile=not args.chromium)
 errors=[]
 page.add_init_script(init)
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.on('request',lambda r: errors.append(r.url[:75]) if r.url.startswith(('http:','https:')) else None)
 try:
  boundaries=[-1]+[i for i,a in enumerate(trace) if a is None]+[len(trace)]
  assert len(boundaries)>=3, 'Expected a saved-game reload'
  for i,(before,end) in enumerate(zip(boundaries,boundaries[1:])):
   chunk=trace[before+1:end]
   if i:page.reload(timeout=90000)
   else:page.goto(path.as_uri(),timeout=90000)
   for attempt in range(500):
    if page.evaluate('!!window.adventure'):break
    page.wait_for_timeout(100)
   else:raise TimeoutError('No browser instance')
   for off in range(0,len(chunk),65):
    result=page.evaluate('rows=>runTrace(rows)',chunk[off:off+65])
    if errors:raise ValueError(errors)
  assert result[1:]==['end',True,lang,bool(guide)],result
  print('PASS',vol,lang,guide,len(trace),round(time.monotonic()-t,1),'seconds',flush=True)
 finally:
  page.close()
with sync_playwright() as pw:
 browser=(pw.chromium if args.chromium else pw.webkit).launch(executable_path=str(args.browser.resolve()) if args.browser else None)
 for arg in (args.runs or [f.stem for f in sorted(args.traces.glob("*.json"))]):
  try:
   run(browser,int(arg[0]),arg[1:3],int(arg[3]))
  except Exception as e:
   print("FAIL",arg,str(e)[:470],flush=True)
   raise
 browser.close()
