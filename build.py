#!/usr/bin/env python3
"""Enes & Esra sitesi. GitHub her gün bunu çalıştırır:
YouTube kanalındaki son videoları, kapakları ve izlenmeleri çeker, index.html'i yeniden yazar."""
import json, os, re, html, urllib.request, xml.etree.ElementTree as E
from datetime import datetime, timezone, timedelta
from PIL import Image

CH = 'UCjkFPfE-cy4BMkpR-ixLvlA'
UA = {'User-Agent': 'Mozilla/5.0'}
HERE = os.path.dirname(os.path.abspath(__file__))
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read()
esc = lambda s: html.escape(s, quote=True)
fmt = lambda n: f'{n:,}'.replace(',', '.')

ns = {'a': 'http://www.w3.org/2005/Atom', 'm': 'http://search.yahoo.com/mrss/', 'yt': 'http://www.youtube.com/xml/schemas/2015'}
root = E.fromstring(get(f'https://www.youtube.com/feeds/videos.xml?channel_id={CH}'))
os.makedirs(os.path.join(HERE, 'img/yt'), exist_ok=True)
yt = []
for e in root.findall('a:entry', ns):
    vid = e.find('yt:videoId', ns).text
    title = re.sub(r'\s*#\S+', '', e.find('a:title', ns).text).strip()
    views = int(e.find('m:group/m:community/m:statistics', ns).get('views'))
    link = e.find('a:link', ns).get('href')
    out = os.path.join(HERE, 'img/yt', vid + '.jpg')
    if not os.path.exists(out):
        try:
            raw = get(f'https://i.ytimg.com/vi/{vid}/oar2.jpg')
        except Exception:
            raw = get(f'https://i.ytimg.com/vi/{vid}/hqdefault.jpg')
        open(out, 'wb').write(raw)
        im = Image.open(out).convert('RGB'); im.thumbnail((540, 960)); im.save(out, quality=82)
    yt.append(dict(id=vid, title=title, views=views, link=link))

ig = json.load(open(os.path.join(HERE, 'instagram.json'), encoding='utf-8'))
now = datetime.now(timezone(timedelta(hours=3))).strftime('%d.%m.%Y %H:%M')
card = lambda href, img, t, sub: (f'<a class="sh" href="{esc(href)}" target="_blank" rel="noopener"><img src="{esc(img)}" alt="" loading="lazy"><span class="pl"></span>'
                                  f'<b>{esc(t)}</b><small>{esc(sub)}</small></a>')
page = open(os.path.join(HERE, 'template.html'), encoding='utf-8').read()
page = (page.replace('{{YT}}', ''.join(card(v['link'], f'img/yt/{v["id"]}.jpg', v['title'], f'{fmt(v["views"])} izlenme') for v in yt))
            .replace('{{IG}}', ''.join(card(r.get('link', 'https://www.instagram.com/enesveesra_/'), r['img'], r['title'], 'Reels') for r in ig))
            .replace('{{YT_N}}', str(len(yt))).replace('{{YT_VIEWS}}', fmt(sum(v['views'] for v in yt)))
            .replace('{{TOP_VIEWS}}', fmt(max(v['views'] for v in yt))).replace('{{UPDATED}}', now))
open(os.path.join(HERE, 'index.html'), 'w', encoding='utf-8').write(page)
print('ok', len(yt), 'video')
