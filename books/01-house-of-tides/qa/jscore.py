"""Verifica della sceneggiatura sulla macchina virtuale JavaScriptCore GTK, Linux."""
from ctypes import CDLL, c_void_p, c_char_p, c_size_t, create_string_buffer, byref, POINTER
from ctypes.util import find_library
from pathlib import Path
src=Path(__file__).resolve().parent
js=CDLL(find_library('javascriptcoregtk-4.1'))
ptr=c_void_p
def func(name,ret,*args):
    f=getattr(js,name)
    f.restype=ret
    f.argtypes=args
    return f
ctx=func('JSGlobalContextCreate',ptr,ptr)(None)
make=func('JSStringCreateWithUTF8CString',ptr,c_char_p)
run=func('JSEvaluateScript',ptr,ptr,ptr,ptr,ptr,c_size_t,POINTER(ptr))
to_text=func('JSValueToStringCopy',ptr,ptr,ptr,ptr)
copy=func('JSStringGetUTF8CString',c_size_t,ptr,ptr,c_size_t)
test="""
var cache='';
function persist(k){cache=k;}
function ok(cond,msg){if(!cond)throw Error(msg);}
function retry(){
 var before=JSON.stringify(S);
 boot(cache); play(); frame(1340);
 ok(before===JSON.stringify(S),'stato diverso in '+S.id);
}
function path(lang){
 boot('');S.lang=lang;play();var saves=0;
 function drain(){while(U.talk){retry();saves++;advance(false);}}
 drain();
 route.forEach(function(a){
    ok(a[0]===S.id,'scena diversa '+a[0]);
    if(a[1]==='+')combine(a[2],a[3]);
    else {
      var target=places().filter(function(q){return q.id===a[1];})[0];
      act(target,a[2]);
      if(a[3]!==null)decision(String(a[3]));
    }
    retry();saves++;drain();
 });
 ok(S.won,'finale mancante');
 return lang+' - '+saves+' riprese, '+S.log.length+' voci, finale OK';
}
path('it')+' / '+path('en')
"""
source=(src.parents[2]/'dist/Maree.swiftpm/Resources/gioco.js').read_text()+'\nvar route='+(src/'rotta.json').read_text()+';\n'+test
ex=ptr()
result=run(ctx,make(source.encode()),None,None,1,byref(ex))
out=create_string_buffer(8192)
copy(to_text(ctx,ex.value or result,None),out,len(out))
print(out.value.decode())
assert not ex.value

