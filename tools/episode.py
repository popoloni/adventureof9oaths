"""Read the bilingual scene scripts. Check the dependencies at build time."""
from pathlib import Path
import re, json

def compile_story(src,meta,props,actors,english):
    episodes=[]
    stable=set()
    labels,icons={},{}
    names=actors["names"].copy()
    english.update(actors["english"])
    def string(it,en):
        # Repeated keys can have a different meaning in a different context.
        assert it and en and '>' not in it and '|' not in it, (it,en)
        while it in english and english[it]!=en:
            it+='\u2060'
        english[it]=en
        return it
    def pair(s):
        it,en=s.strip().split('~')
        return string(it.strip(),en.strip())
    def translated(s):
        return english.get(s,s)
    def speaker(line):
        voice,colon,rest=line.partition(':')
        if colon and len(voice)<33 and '~' not in voice:
            key=voice.strip().lower().replace(' ','_')
            if key not in names:
                names[key]=voice.strip().capitalize()
            return key,rest.strip()
        return 'n',line.strip()
    def dialogue(s):
        lines=[]
        for line in s.split('^'):
            role,content=speaker(line.strip())
            value=pair(content)
            lines.append(role+'>'+value)
        return '|'.join(lines)
    def register(icon,label,key):
        if icon not in props: raise ValueError(f'No icon for {icon}')
        assert icon not in inventory,icon+' is already in the bag'
        inventory[icon]=key
        labels[key]=label
        icons[key]=icon
        return key
    raw=(src/'adventure.story').read_text(encoding="utf-8").splitlines()
    for line_no,line in enumerate(raw,1):
        try:
            line=line.strip()
            if not line or line.startswith('#'):continue
            kind=line[0]
            if kind not in '@>':
                match=re.match(r"^.(?:\[([a-z][a-z0-9_-]+)\] )",line)
                if not match: raise ValueError('Missing explicit action ID in brackets')
                uid=match[1]
                if uid in stable: raise ValueError('Duplicate ID '+uid)
                stable.add(uid)
                line=kind+line[match.end():]
            fields=[x.strip() for x in line[1:].split('|')]
            head=fields[0]
            if kind=='@':
                index,room,hero,*npc=head.split()
                ch=len(episodes)
                assert int(index)==ch and len(set([hero]+npc))==1+len(npc) and len(npc)<=3
                assert all(a in names for a in [hero]+npc),(hero,npc)
                state=dict(id='c'+index,room=room,hero=hero,npc=npc,steps=[],extras=[])
                episodes.append(state)
                inventory={}
                objects=0
                continue
            if kind=='>':
                assert 'intro' not in state
                state['intro']=dialogue(head)
                continue
            assert kind in '.+:!-=?*&'
            optional=kind in '?*'
            branch=state['extras' if optional else 'steps']
            num=len(branch)
            # Flags, conditions, recipes and item keys survive script reordering.
            choice=kind=='='
            length=6 if choice else 2
            assert len(fields) in [length,length+2],fields
            step=dict(kind=kind,flag=uid,id=uid,need='',take='',after=dialogue(fields[length-1]))
            branch.append(step)
            actor=None
            if kind in ':?' or (choice and not head.startswith('@')):
                actor=head
            if kind in '!+-&':
                token,head=head.split(' ',1)
                if kind=='!':
                    step['need']=inventory.pop(token)
                    if head.startswith('@'):actor=head[1:]
                if kind=='+':
                    step['take']=register(token,pair(head),'item'+uid)
                if kind=='&':
                    recipe,icon=token.split('=')
                    step['pair']=[inventory.pop(k) for k in recipe.split('+')]
                    assert len(step['pair'])==2
                    step['take']=register(icon,pair(head),'item'+uid)
            if actor:
                assert actor in npc, (actor,npc)
                step['actor']=step['id']=actor
                label=names[actor]
            else:
                label=pair(head.lstrip('@'))
                if kind!='&':
                    step['pos']=objects
                    objects+=1
            step['label']=label
            if choice:
                who,q=speaker(fields[1])
                step.update(question=pair(q),speaker=who,options=[pair(a) for a in fields[2:4]],wrong=dialogue(fields[4]),right=((int(uid.split('s')[1])+ch if re.fullmatch('c[0-9]+s[0-9]+',uid) else sum(map(ord,uid)))+meta['volume'])%2)
                if step['right']:step['options'].reverse()
            if optional:continue
            actions={'!':('Usa','Use'),'+':('Raccogli','Take'),':':('Parla con','Talk to'),'=':('Rispondi a','Answer'),'-':('Vai','Go'),'&':('Combina','Combine'),'.':('Esamina','Examine')}
            verb,action=actions[kind]
            if kind=='!':
                obj=labels[step['need']]
                goal=string(f'Usa {obj[0].lower()+obj[1:]}',f'Use {translated(obj)}')
                hint=string('Nella borsa scegli «'+obj+'». Poi tocca «'+label+'».','In your bag select “'+translated(obj)+'”. Then tap “'+translated(label)+'”.')
            elif kind=='&':
                a,b=[labels[k] for k in step['pair']]
                goal=string('Combina i due oggetti','Combine the two items')
                hint=string('Trascina «'+a+'» su «'+b+'» nella borsa.','Drag “'+translated(a)+'” onto “'+translated(b)+'” in the bag.')
            else:
                if actor:
                    goal=string(verb+' '+label,action+' '+translated(label))
                else:goal=label
                hint=string('Cerca «'+label+'». Tieni premuto per mostrare i punti interattivi.','Look for “'+translated(label)+'”. Hold one finger still to show the hotspots.')
            if len(fields)>length:goal,hint=map(pair,fields[length:])
            step.update(goal=goal,hint=hint)
            assert len(inventory)<=4
        except Exception as exc:
            raise ValueError(f"{src.name} line {line_no} {line[:85]} ({exc})") from exc
    assert len(episodes)==20 and all(c['steps'] and c['intro'] for c in episodes)
    for c in episodes:
        n=sum('pos' in s for s in c['steps']+c['extras'])
        assert n<=7,(c['id'],n)
    from logic import compile_logic
    compile_logic(src,episodes)
    return dict(storyData=episodes,labels=labels,storyIcons=icons,names=names,faces=actors['faces'],bio=actors['bio'],orientation=actors['facing'],roomAtlas=actors['rooms'])

