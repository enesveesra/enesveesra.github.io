#!/usr/bin/env python3
"""Enes & Esra sitesi. GitHub her gün bunu çalıştırır:
YouTube kanalındaki son videoları, kapakları ve izlenmeleri çeker, index.html'i yeniden yazar."""
import json, os, re, html, urllib.request, xml.etree.ElementTree as E
from datetime import datetime, timezone, timedelta
from PIL import Image

CH = 'UCjkFPfE-cy4BMkpR-ixLvlA'
EVLILIK_TARIHI = os.environ.get('EVLILIK_TARIHI', '2023-05-10')  # YYYY-AA-GG, boşsa sayaç gizlenir
UA = {'User-Agent': 'Mozilla/5.0'}
HERE = os.path.dirname(os.path.abspath(__file__))
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read()
esc = lambda s: html.escape(s, quote=True)
fmt = lambda n: f'{n:,}'.replace(',', '.')

ns = {'a': 'http://www.w3.org/2005/Atom', 'm': 'http://search.yahoo.com/mrss/', 'yt': 'http://www.youtube.com/xml/schemas/2015'}
os.makedirs(os.path.join(HERE, 'img/yt'), exist_ok=True)

def feed(prefix, vertical):
    """UULF = yatay videolar, UUSH = Shorts (kanalın kendi listeleri)."""
    root = E.fromstring(get(f'https://www.youtube.com/feeds/videos.xml?playlist_id={prefix}{CH[2:]}'))
    out_list = []
    for e in root.findall('a:entry', ns):
        vid = e.find('yt:videoId', ns).text
        title = re.sub(r'\s*#\S+', '', e.find('a:title', ns).text).strip()
        views = int(e.find('m:group/m:community/m:statistics', ns).get('views'))
        link = e.find('a:link', ns).get('href')
        pub = e.find('a:published', ns).text
        out = os.path.join(HERE, 'img/yt', vid + '.jpg')
        if not os.path.exists(out):
            raw = None
            for name in (['oar2', 'hqdefault'] if vertical else ['maxresdefault', 'hqdefault']):
                try:
                    raw = get(f'https://i.ytimg.com/vi/{vid}/{name}.jpg'); break
                except Exception:
                    pass
            open(out, 'wb').write(raw)
            im = Image.open(out).convert('RGB')
            im.thumbnail((540, 960) if vertical else (640, 360)); im.save(out, quality=82)
        out_list.append(dict(id=vid, title=title, views=views, link=link, pub=pub, short=vertical))
    return out_list

long = feed('UULF', False)
yt = feed('UUSH', True)
ig = json.load(open(os.path.join(HERE, 'instagram.json'), encoding='utf-8'))
now = datetime.now(timezone(timedelta(hours=3))).strftime('%d.%m.%Y %H:%M')
def nice(t):
    """BÜYÜK HARF parçaları cümle düzenine çevir (| ile ayrılmış her parça ayrı)."""
    def one(p):
        letters = [c for c in p if c.isalpha()]
        if letters and sum(c.isupper() for c in letters) / len(letters) > .7:
            p = p.strip().replace('I', 'ı').replace('İ', 'i').lower()
            p = p[:1].upper() + p[1:]
            for w in ('TRT', 'Türk', 'Enes', 'Esra'):
                p = re.sub(r'\b' + w.lower() + r'\b', w, p, flags=re.I)
        return p.strip()
    return ' · '.join(x for x in (one(q) for q in t.split('|')) if x)

EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>'
card = lambda href, img, t, sub, eye=True: (f'<a class="sh" href="{esc(href)}" target="_blank" rel="noopener"><img src="{esc(img)}" alt="" loading="lazy"><span class="pl"></span>'
                                  f'<div class="cap"><b>{esc(nice(t))}</b><small>{EYE if eye else ""}{esc(sub)}</small></div></a>')
page = open(os.path.join(HERE, 'template.html'), encoding='utf-8').read()
allv = long + yt
feat = max(long, key=lambda v: v['views'])
rest = [v for v in long if v is not feat]
lcard = lambda v: (f'<a class="lv" href="{esc(v["link"])}" target="_blank" rel="noopener"><div class="th"><img src="img/yt/{esc(v["id"])}.jpg" alt="" loading="lazy"><span class="pl"></span></div>'
                   f'<b>{esc(nice(v["title"]))}</b><small>{EYE}{fmt(v["views"])} izlenme</small></a>')
featured = (f'<a class="feat" href="{esc(feat["link"])}" target="_blank" rel="noopener"><img src="img/yt/{esc(feat["id"])}.jpg" alt="">'
            f'<div class="ov"><span class="badge">★ En çok izlenen</span><b>{esc(nice(feat["title"]))}</b><small>{EYE}{fmt(feat["views"])} izlenme</small></div><span class="bigpl"></span></a>')
newest = max(allv, key=lambda v: v['pub'])
from datetime import date
gun = (datetime.now(timezone(timedelta(hours=3))).date() - date.fromisoformat(newest['pub'][:10])).days
ne = 'bugün' if gun <= 0 else 'dün' if gun == 1 else f'{gun} gün önce'
newv = (f'<a class="newv" href="{esc(newest["link"])}" target="_blank" rel="noopener"><span class="t{" v" if newest["short"] else ""}"><img src="img/yt/{esc(newest["id"])}.jpg" alt="" loading="lazy"></span>'
        f'<span><span class="badge"><i></i>Yeni {"Shorts" if newest["short"] else "video"}</span><b>{esc(nice(newest["title"]))}</b><small>{ne} yüklendi · {fmt(newest["views"])} izlenme</small></span><span class="go">Şimdi izle ▶</span></a>')
page = page.replace('{{NEWV}}', newv).replace('{{FEATURED}}', featured).replace('{{LONG}}', ''.join(lcard(v) for v in rest))
page = (page.replace('{{YT}}', ''.join(card(v['link'], f'img/yt/{v["id"]}.jpg', v['title'], fmt(v['views'])) for v in yt))
            .replace('{{IG}}', ''.join(card(r.get('link', 'https://www.instagram.com/enesveesra_/'), r['img'], r['title'], 'Reels', False) for r in ig))
            .replace('{{YT_N}}', str(len(allv))).replace('{{YT_VIEWS}}', fmt(sum(v['views'] for v in allv)))
            .replace('{{TOP_VIEWS}}', fmt(max(v['views'] for v in allv))).replace('{{UPDATED}}', now).replace('{{EVLILIK_TARIHI}}', EVLILIK_TARIHI))
open(os.path.join(HERE, 'index.html'), 'w', encoding='utf-8').write(page)
print('ok', len(yt), 'video')
