"""Compile explicit dependencies; exhaustively check reachability and inventory."""
import json
from pathlib import Path
from collections import deque
def validate(c):
    actions=c['steps']
    by_key={a['flag']:a for a in actions}
    if len(by_key)!=len(actions): raise ValueError(f"{c['id']}: duplicate action")
    for key,a in by_key.items():
        missing=set(a['requires'])-by_key.keys()
        if missing: raise ValueError(f"{key}: unknown prerequisites {missing}")
    goal=actions[-1]['flag']
    paths={(frozenset(),frozenset()):[]}
    queue=deque(paths)
    offered=set()
    while queue:
        done,bag=state=queue.popleft()
        if goal in done: continue
        bypassed={flag for key in done for flag in by_key[key].get('bypass',[])}
        moves=0
        for key,a in by_key.items():
            ingredients=set(a.get('pair',[]))|({a['need']} if a['need'] else set())
            if key in done or key in bypassed or not set(a['requires'])<=done or not ingredients<=bag: continue
            left=bag-(ingredients-set(a.get('keep',[])))
            if a['take']:
                if a['take'] in left: raise ValueError('duplicate '+a['take'])
                left=left|{a['take']}
            if len(left)>4: raise ValueError('bag overflow after '+key)
            offered.add(key);moves+=1
            pair=done|{key},left
            if pair not in paths:
                queue.append(pair);paths[pair]=paths[state]+[key]
        if not moves:
            blocked={k:sorted((set(a['requires'])-done)|(set(a.get('pair',[]))-bag)|({a['need']}-bag if a['need'] else set()))
                     for k,a in by_key.items() if k not in done}
            raise ValueError(f"{c['id']} dead end after {paths[state]}: {blocked}")
    if offered!=by_key.keys(): raise ValueError('unreachable actions: '+str(by_key.keys()-offered))
    return len(paths)

def compile_logic(src,episodes):
    path=src/'rules.json'
    rules=json.loads(path.read_text()) if path.exists() else {}
    for c in episodes:
        custom=rules.pop(c['id'],{})
        prev=[]
        for a in c['steps']:
            rule=custom.pop(a['flag'],{})
            unknown=set(rule)-{'requires','bypass','keep'}
            if unknown: raise ValueError(f"{a['flag']}: unknown rule keys {unknown}")
            a['requires']=rule.get('requires',prev)
            a['keep']=rule.get('keep',[])
            a['bypass']=rule.get('bypass',[])
            if not set(a['keep'])<=set(a.get('pair',[])+[a['need']]): raise ValueError(a['flag']+' unknown retained tool')
            if not set(a['bypass'])<={s['flag'] for s in c['steps']}: raise ValueError('unknown bypass')
            prev=[a['flag']]
        if custom: raise ValueError('unknown rule: '+str(custom))
        validate(c)
    if rules: raise ValueError('unknown chapter: '+str(rules))
