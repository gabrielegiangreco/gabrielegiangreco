#!/usr/bin/env python3
"""Generate absolute canonical URLs and sitemap after the public URL is chosen."""
from pathlib import Path
from urllib.parse import urlparse
from xml.sax.saxutils import escape
import re,sys
root=Path(__file__).resolve().parent
if len(sys.argv)!=2 or urlparse(sys.argv[1]).scheme!='https' or not urlparse(sys.argv[1]).netloc:
    raise SystemExit('Usage: python3 configure_site.py https://YOUR-USERNAME.github.io')
base=sys.argv[1].rstrip('/')+'/'
urls=[]
for p in sorted(root.rglob('*.html')):
    rel=p.relative_to(root).as_posix(); url=base+('' if rel=='index.html' else rel)
    s=p.read_text(); s=re.sub(r'<link rel="canonical"[^>]*>','',s); s=s.replace('</head>',f'<link rel="canonical" href="{escape(url)}"></head>'); p.write_text(s); urls.append(url)
(root/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{escape(u)}</loc></url>\n' for u in urls)+'</urlset>\n')
r=root/'robots.txt'; s=re.sub(r'^Sitemap:.*\n?','',r.read_text(),flags=re.M); r.write_text(s.rstrip()+'\n\nSitemap: '+base+'sitemap.xml\n')
print('Configured',base)
