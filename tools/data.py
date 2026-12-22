from pathlib import Path
import json,csv,re
from statistics import median
root=Path(__file__).resolve().parents[1]
def read(name):
    return (root/name).read_text(encoding='utf-8-sig')
def rows(name):
    with (root/name).open(encoding='utf-8-sig',newline='') as f:return list(csv.DictReader(f))
a=[x for x in rows('research/post-analysis.csv') if x['format']=='streams' and x['window']=='current']
cf=[int(x['views']) for x in a if x['group']=='Codeforces']
assert (len(a),len(cf),sum(cf),sum(int(x['views']) for x in a),median(cf))==(30,9,27195,53097,3036)
assert all(x['observed_IST']=='2026-12-22' for x in a)
cal=rows('creative/calendar.csv')
assert len(cal)==30
pieces=re.split(r'\n## P\d · ',read('creative/round-1138.md'))[1:]
assert len(pieces)==7
pieces=[s.split('## Reviewer')[0].replace('~~~','').replace('**','').strip() for s in pieces]
pieces[3]=re.sub(r'\|Time.*?\n\n',lambda m:'\n'.join(' · '.join(i.strip().split('|')[1:-1]) for i in m.group().strip().splitlines()[2:])+'\n\n',pieces[3],flags=re.S)
out=dict(calendar=cal,pieces=pieces)
(root/'src/data.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding='utf8')
with (root/'public/streams.csv').open('w',encoding='utf8',newline='') as f:
    w=csv.DictWriter(f,fieldnames=list(a[0]))
    w.writeheader()
    w.writerows(a)
(root/'public/calendar.csv').write_bytes((root/'creative/calendar.csv').read_bytes())
