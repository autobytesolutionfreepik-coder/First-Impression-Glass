import json, os, re, sys
OUT=sys.argv[1]
P=json.load(open(f'{OUT}/catalog.json'))
def slug(s):
    for a,b in [('®',''),('™',''),('%',''),('°',''),('º',''),('˚',''),('”',''),('"',''),('½','-5'),('¾','-75'),('×','x')]: s=s.replace(a,b)
    return re.sub(r'-+','-',re.sub(r'[^a-z0-9]+','-',s.lower())).strip('-')
PREFIX={'thinline':'thinline','premiere':'premiere','basic-line':'basic-line'}
GROUP_PREFIX={'Horizontal Pavers':'paver','Orbis':'orbis'}
seen=set()
for p in P:
    pre=PREFIX.get(p['category']) or GROUP_PREFIX.get(p['group'],'')
    n=p['name']
    if p['category']=='design-line' and 'pegasus' not in n.lower(): pre='pegasus'
    if p['category']=='myminiglass' and 'MYMINIGLASS' not in n: pre='myminiglass'
    s=slug(f'{pre} {n}')
    base,k=s,2
    while s in seen: s=f'{base}-{k}'; k+=1
    seen.add(s)
    old=p['id']
    for key in ['image','diagram','face']:
        if key in p:
            new=p[key].replace(f'/{old}', f'/{s}',1)
            os.rename(OUT+p[key], OUT+new); p[key]=new
    if 'gallery' in p:
        g=[]
        for x in p['gallery']:
            new=x.replace(f'/{old}', f'/{s}',1); os.rename(OUT+x, OUT+new); g.append(new)
        p['gallery']=g
    p['id']=p['slug']=s
json.dump(P,open(f'{OUT}/catalog.json','w'),indent=1,ensure_ascii=False)
dups=[s for s in seen if re.search(r'-\d$',s) and not re.search(r'\d+(cm|in)?-\d$',s)]
print(len(P),'products; slugs ending in -N:',[s for s in seen if re.search(r'-[2-9]$',s)])
