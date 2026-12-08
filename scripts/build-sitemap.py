"""Rebuild public/sitemap.xml (pages + images) for retained pages. Merged 301 sources are excluded."""
import html, json, re
from pathlib import Path
from urllib.parse import quote
from xml.sax.saxutils import escape

SITE = 'https://kuwaitfurnituremoving.com'
manifest = json.loads(Path('src/content/manifest.json').read_text())
plan = json.loads(Path('src/content/seo/plan.json').read_text())
images = json.loads(Path('src/content/seo/images.json').read_text())

def loc(path):
    return SITE + '/' if not path else f"{SITE}/{quote(path, safe='')}/"

def absolute(src):
    src = images.get(html.unescape(src), {}).get('src', html.unescape(src))
    return src if src.startswith('http') else SITE + src

rows = []
for page in sorted(manifest, key=lambda p: p['path']):
    if page['path'] in plan['redirects'] or page['path'] == 'blog':
        continue
    body = json.loads(Path(f"src/content/pages/{page['id']}.json").read_text())['html']
    srcs = list(dict.fromkeys(re.findall(r'<img\b[^>]*\bsrc="([^"]+)"', body)))[:20]
    imgs = ''.join(f"<image:image><image:loc>{escape(absolute(s))}</image:loc></image:image>" for s in srcs)
    rows.append(f"  <url><loc>{escape(loc(page['path']))}</loc><lastmod>{page['date']}</lastmod>{imgs}</url>")
rows.insert(1, f"  <url><loc>{SITE}/blog/</loc></url>")
xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + '\n'.join(rows) + '\n</urlset>\n'
Path('public/sitemap.xml').write_text(xml)
print(len(rows), 'urls', xml.count('<image:image>'), 'images')
