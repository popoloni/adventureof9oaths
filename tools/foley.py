"""Small reproducible mono effects made from filtered noise, no network assets."""
from functools import lru_cache
import wave, io, random, struct, math
@lru_cache
def sounds():
    rate=16000
    bank={}
    for name,length in [('wind',5),('sea',6),('step',.14),('rope',.38),('stone',.16),('hollow',.47),('echo',1.55)]:
        rng=random.Random(name)
        n=int(rate*length)
        samples=[]
        air=deep=0
        for i in range(n):
            t=i/rate
            v=2*rng.random()-1
            air+=.29*(v-air)
            deep+=.042*(v-deep)
            if name in ('wind','sea'):
                # Keep filtered noise moving at the seam.
                swell=.55-.38*math.cos(4*math.pi*i/n)
                x=deep*swell+air*(.045 if name=='wind' else .32*swell**2)
            elif name=='step':
                x=(.5*air+deep)*math.exp(-28*t)
            elif name=='rope':
                x=air*(.1+.06*math.sin(111*t))*math.sin(math.pi*i/n)
            elif name=='stone':
                x=(.9*v+air)*math.exp(-56*t)
            elif name=='hollow':
                x=air*math.exp(-70*t)+.47*math.cos(t*2*math.pi*164)*math.exp(-11*t)
            else:
                x=(deep+.04*air)*sum(math.exp(-8*(t-d)) for d in (0,.26,.56) if t>=d)
            samples.append(x*min(1,i/34,(n-1-i)/140))
        scale=12300/max(map(abs,samples))
        out=io.BytesIO()
        with wave.open(out,'wb') as f:
            f.setparams((1,2,rate,n,'NONE','not compressed'))
            f.writeframes(struct.pack('<%dh'%n,*(round(scale*x) for x in samples)))
        bank[name]=out.getvalue()
    return bank
