from pathlib import Path
import json,csv,re,io,argparse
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
buffer = io.StringIO(newline='')
writer = csv.DictWriter(buffer, fieldnames=list(a[0]))
writer.writeheader()
writer.writerows(a)
exports = {
    'src/data.json': json.dumps(out, ensure_ascii=False, indent=2),
    'public/streams.csv': buffer.getvalue(),
    'public/calendar.csv': read('creative/calendar.csv'),
}
parser = argparse.ArgumentParser()
parser.add_argument('--check', action='store_true', help='verify tracked exports without rewriting them')
if parser.parse_args().check:
    stale = [name for name, expected in exports.items()
             if not (root / name).is_file() or read(name) != expected.replace('\r\n', '\n')]
    if stale:
        raise SystemExit('Stale exports: ' + ', '.join(stale) + '. Run python tools/data.py and rebuild.')
else:
    for name, text in exports.items():
        if name == 'public/calendar.csv':
            (root / name).write_bytes((root / 'creative/calendar.csv').read_bytes())
        else:
            (root / name).write_bytes(text.replace('\r\n', '\n').replace('\n', '\r\n').encode('utf8'))
