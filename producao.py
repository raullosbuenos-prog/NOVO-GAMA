from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import subprocess, shutil, sys
from xml.etree import ElementTree as ET

root = Path(__file__).resolve().parent
out = root / '_site'
out.mkdir()
data = Path(sys.argv[1]).resolve()
for pattern in ['*.webp','*.png','*.jpg','*.css','*.js','simulador.html','robots.txt']:
    for file in root.glob(pattern):
        shutil.copyfile(file, out / file.name)
subprocess.run([sys.executable, root/'montar.py', data], cwd=out, check=True)
domain = 'https://www.grupogamacontabilidade.com.br/'
class Check(HTMLParser):
    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        for key in ['href','src']:
            value = attr.get(key) or ''
            url = urlsplit(value)
            if url.scheme or url.netloc or not url.path:
                continue
            target = out / unquote(url.path.lstrip('/'))
            if not target.is_file():
                raise ValueError(f'Link quebrado em {page.name}: {value}')
pages = list(out.glob('*.html'))
assert len(pages) >= 14
urls = {node.text for node in ET.parse(out/'sitemap.xml').iterfind('.//{*}loc')}
for page in pages:
    html = page.read_text().replace('content="noindex,follow"', 'content="index,follow"', 1)
    canonical = domain + ('' if page.name == 'index.html' else page.name)
    assert canonical in urls and f'rel="canonical" href="{canonical}"' in html, page
    assert 'noindex' not in html.lower() and '<title>' in html, page
    Check().feed(html)
    page.write_text(html)
assert domain+'sitemap.xml' in (out/'robots.txt').read_text()
print(len(pages), 'páginas validadas')
