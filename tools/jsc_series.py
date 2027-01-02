#!/usr/bin/env python3
"""Replay every title in Italian and English in JavaScriptCore, without Node.js."""
from ctypes import CDLL, POINTER, byref, c_char_p, c_int, c_size_t, c_void_p, create_string_buffer
from ctypes.util import find_library
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]
LIBRARY = find_library('JavaScriptCore') or find_library('javascriptcoregtk-4.1')
if not LIBRARY:
    raise SystemExit('Install libjavascriptcoregtk-4.1-0 on Linux or run on macOS.')
JS = CDLL(LIBRARY)
ptr = c_void_p


def api(name, result, *args):
    fn = getattr(JS, name)
    fn.restype = result
    fn.argtypes = args
    return fn


new_context = api('JSGlobalContextCreate', ptr, ptr)
free_context = api('JSGlobalContextRelease', None, ptr)
make_string = api('JSStringCreateWithUTF8CString', ptr, c_char_p)
free_string = api('JSStringRelease', None, ptr)
evaluate = api('JSEvaluateScript', ptr, ptr, ptr, ptr, ptr, c_int, POINTER(ptr))
as_string = api('JSValueToStringCopy', ptr, ptr, ptr, POINTER(ptr))
copy = api('JSStringGetUTF8CString', c_size_t, ptr, ptr, c_size_t)


# Keep this test independent of the Node VM harness. Use the actual scripts
# embedded in the native projects, including their dialogue and drawing paths.
TEST = """
(function () {
    function check(ok, why) {
        if (!ok) throw Error(book.id + ' ' + S.id + ' ' + why);
    }
    function run(lang) {
        boot('');
        S.lang = lang;
        S.guida = lang === 'it';
        var resumed=0, actions=0, played=new Set();
        cache='';
        frame(0);
        var start=targets.find(q=>q.id==='play');
        check(start,'missing start');
        for (var kind of ['down','up']) event(kind,1,start.x+start.w/2,start.y+start.h/2,T+20);
        function resume() {
            var before=JSON.stringify(S), choice=JSON.stringify(U.choices && U.choices.options);
            check(cache && boot(cache),'autosave rejected');
            play();
            var commands=JSON.parse(frame(0));
            check(commands.length>0 && commands.some(c=>c[0]==='img'),'blank frame');
            if(JSON.stringify(S)!==before){
                var old=JSON.parse(before);
                var key=Object.keys(S).concat(Object.keys(old)).find(function(k){
                    return JSON.stringify(S[k])!==JSON.stringify(old[k]);
                });
                check(false,'changed on restore: '+(key||'order')+' at '+(U.talk&&U.talk.index));
            }
            check(choice===JSON.stringify(U.choices && U.choices.options),'lost choice');
            resumed++;
        }
        function read() {
            solveLeaves(globalThis,press);
            while (U.talk) {
                resume();
                advance(false);
                playFuneral746(globalThis);
                solveLeaves(globalThis,press);
            }
        }
        function press(id) {
            paint();
            var b=targets.find(function(b){return b.id===id;});
            check(b,'missing control '+id);
            click(id,b.x+b.w/2,b.y+b.h/2);
        }
        // Follow the same directed exits as the player, with the original
        // foot approach, path restrictions and arrival side effects.
        function moveTo(button) {
            press(button);
            for(var i=0;(U.walk||U.reach)&&i<160;i++)tick(T+80);
            check(!U.walk && !U.reach,'stalled '+button);
            if (U.finding8) press('w8:done');
            if (U.talk) read();
        }
        function travel() {
            if (typeof world8==='undefined') return;
            var flag=currentStep().flag;
            if(book.volume===3 && flag==='c15s3'){
                for(var i of [1,4,5])moveTo('w8:go:'+i);
                moveTo('w8:see:5');
                check(world8.extra().six && !f(flag),'missing crew');
            }
            if(book.volume===4 && flag==='c13s4')moveTo('w8:see:6');
            for (var n=0;n<15;n++) {
                var r=world8.current();
                if (!r || !r.away) return;
                var path=world8.route(r,r.home,false);
                check(path && path.length>1,'no path from '+r.d.at+' to '+r.home);
                moveTo('w8:go:'+path[1]);
                check(r.d.at===path[1],'blocked exit '+path[1]);
            }
            check(false,'travel loop');
        }
        function actOn(id, target, item, answer, second) {
            check(S.id===id,'expected '+id);
            played.add(id);
            travel();
            if (target==='+') combine(item,second);
            else {
                var repeat=1;
                if(book.beta===8){
                    var flag=currentStep().flag;
                    if(book.volume===6 && flag==='c17s4'||book.volume===4 && flag==='c13s1')repeat=2;
                    if(book.volume===4 && flag==='c13s4')repeat=3;
                }
                for(var n=0;n<repeat;n++){
                    var place=places().find(q=>q.id===target);
                    check(place,'missing target '+target);
                    act(place,item);
                    if(n+1<repeat)check(!f(flag),'early completion '+flag);
                }
                if (U.panel==='trial6') solveTrial6(globalThis,press);
                if (book.volume===2 && U.choices && (target==='c08s2' || target==='c07s3')) answer=0;
                if (answer!==null) {
                    check(U.choices,'expected a choice');
                    resume();
                    decision(String(answer));
                }
            }
            actions++;
            read();
        }
        read();
        if (book.series) {
            for (var c of storyData) {
                for (var step of c.steps) {
                    if (step.pair) actOn(c.id,'+',step.pair[0],null,step.pair[1]);
                    else actOn(c.id,step.id,step.need||'',step.options?step.right:null);
                    check(f(step.flag),'step failed '+step.flag);
                }
            }
        } else {
            for (var a of firstBookRoute) actOn(a[0],a[1],a[2],a[3],a[3]);
        }
        check(S.won && U.mode==='end','missing ending');
        check(played.size===buildList.length,'incomplete scene coverage');
        check(Object.keys(S.memory).length===20,'missing chapter');
        return {lang:lang, scenes:played.size, steps:actions, restores:resumed};
    }
    return JSON.stringify([run('it'),run('en')]);
})()
"""


def solver_scripts():
    # Test-only CommonJS modules. These scripts never enter Swift or HTML.
    marks = (ROOT / 'tools/marks801-solve.js').read_text()
    solver = (ROOT / 'tools/solve801.js').read_text()
    return """
var solveLeaves=(function(){
    var module={};
    function require(id){
        if(id==='./marks801-solve')return marksHelper;
        if(id==='node:assert/strict'){
            var ok=function(value,why){if(!value)throw Error(why);};
            ok.equal=function(a,b){ok(a===b,a+' != '+b);};
            return ok;
        }
        throw Error(id);
    }
    var process={env:{}};
    """ + marks + """
    var marksHelper=module.exports;
    """ + solver + """
    return module.exports;
})();
"""


def replay(js_file, route):
    context = new_context(None)
    error = ptr()
    attachment = '\nvar cache="", firstBookRoute=' + route + ';\nfunction persist(s){cache=s;return true;}\n'
    code = make_string((js_file.read_text(encoding="utf-8") + attachment + solver_scripts() + (ROOT / "tools/puzzle-route.js").read_text() + "\n;" + TEST).encode())
    try:
        result = evaluate(context, code, None, None, 1, byref(error))
        message = as_string(context, error.value or result, None)
        try:
            output = create_string_buffer(8192)
            copy(message, output, len(output))
            text = output.value.decode()
        finally:
            free_string(message)
        if error.value:
            raise RuntimeError(text)
        return json.loads(text)
    finally:
        free_string(code)
        free_context(context)


if __name__ == '__main__':
    manifests = sorted((ROOT/'books').glob('*/book.json'))
    if len(manifests)!=7:
        raise SystemExit('Expected seven books')
    for src in manifests[1:]:  # I has its own branch-aware QA route in books/01-house-of-tides/qa
        name = json.loads(src.read_text(encoding='utf-8'))['package']
        route = src.parent/'qa'/'rotta.json'
        results = replay(ROOT/'dist'/f'{name}.swiftpm'/'Resources'/'gioco.js',
                         route.read_text(encoding='utf-8') if route.exists() else '[]')
        print(name, results, flush=True)
