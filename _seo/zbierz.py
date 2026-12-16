# Zbiera dane o grach z portalu do _seo/gry.json (źródło prawdy dla artykułów). Uruchom z katalogu repo.
import re, json, os, html, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
t = open(os.path.join(R, 'gry/index.html'), encoding='utf-8').read()
js = open(os.path.join(R, 'js/zasady-gier.js'), encoding='utf-8').read()
_i = js.find('const rules=') + 12
rules = json.loads(js[_i:re.search(r'\]\]\}', js).end()])
party = {}
pj = r'C:\Users\idzik\kanal-edek\edek-online\worker\party.json'
if os.path.exists(pj):
    party = json.load(open(pj, encoding='utf-8'))
out = {}
arts = re.split(r'(?=<article data-categories=")', t)[1:]
for a in arts:
    m = re.match(r'<article data-categories="([^"]*)"[^>]*id="([^"]+)"', a)
    if not m: continue
    cats, cid = m.group(1).split(), m.group(2)
    href = re.search(r'class="game-start[^"]*" href="/gry/([^/"]+)/', a) or re.search(r'href="/gry/([^/"?]+)/', a)
    slug = href.group(1)
    h3 = re.search(r'<h3>(.*?)</h3>', a, re.S).group(1)
    pl = re.search(r'data-l="pl">(.*?)</span>', h3); en = re.search(r'data-l="en"[^>]*>(.*?)</span>', h3)
    npl = html.unescape(pl.group(1) if pl else re.sub('<[^>]+>', '', h3)); nen = html.unescape(en.group(1)) if en else npl
    ps = re.findall(r'<p[^>]*>(.*?)</p>', a, re.S)
    desc = None
    for p in ps:
        a1 = re.search(r'data-l="pl">(.*?)</span>\s*<span data-l="en"[^>]*>(.*?)</span>', p, re.S)
        if a1 and len(a1.group(1)) > 30:
            desc = [html.unescape(re.sub('<[^>]+>', '', a1.group(1))).strip(), html.unescape(re.sub('<[^>]+>', '', a1.group(2))).strip()]; break
    dm = re.search(r'class="game-duo"[^>]*>.*?data-l="pl">(.*?)</span>', a, re.S)
    g = {'slug': slug, 'id': cid, 'n': [npl, nen], 'cats': cats, 'duo': html.unescape(dm.group(1)) if dm else None}
    def meta(path):
        if not os.path.exists(path): return None
        mm = re.search(r'<meta name="description" content="([^"]*)"', open(path, encoding='utf-8', errors='replace').read(200000))
        return html.unescape(mm.group(1)) if mm else None
    g['meta'] = [meta(os.path.join(R, 'gry', slug, 'prezentacja', 'index.html')) or meta(os.path.join(R, 'gry', slug, 'index.html')),
                 meta(os.path.join(R, 'gry', slug, 'prezentacja', 'en', 'index.html'))]
    gj = os.path.join(R, 'gry', slug, 'game.json')
    if os.path.exists(gj):
        j = json.load(open(gj, encoding='utf-8'))
        g['gj'] = {k: j.get(k) for k in ('description', 'category', 'players', 'duo')}
    r = rules.get(slug) or rules.get(cid)
    if r: g['rules'] = r
    g['prez'] = os.path.exists(os.path.join(R, 'gry', slug, 'prezentacja', 'index.html'))
    g['prez_en'] = os.path.exists(os.path.join(R, 'gry', slug, 'prezentacja', 'en', 'index.html'))
    img = re.search(r'<img class="preview[^"]*"[^>]*src="([^"]+)"', a)
    g['img'] = img.group(1) if img else None
    out[slug] = g
json.dump({'party': party if not isinstance(party, list) else party, 'gry': out}, open(os.path.join(R, '_seo/gry.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(out), 'gier;', sum(1 for g in out.values() if g.get('rules')), 'z zasadami;', sum(1 for g in out.values() if g['meta'][0]), 'z meta;', sum(1 for g in out.values() if g['duo']), 'duo')
