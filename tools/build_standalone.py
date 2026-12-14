"""Build one self-contained HTML file (CSS, JS, three.js and every image inlined).
Usage: python3 tools/build_standalone.py [output.html]"""
import base64, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist', 'part9-framing-lab.html')
html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

def read(rel):
    return open(os.path.join(ROOT, rel), encoding='utf-8').read()

# stylesheets
def css_sub(m):
    css, base = read(m.group(1)), os.path.dirname(m.group(1))
    def font(u):   # fonts and other url() assets next to the stylesheet -> data URIs
        path = os.path.join(ROOT, base, u.group(1))
        mime = 'font/woff2' if path.endswith('.woff2') else 'application/octet-stream'
        return 'url(data:%s;base64,%s)' % (mime, base64.b64encode(open(path, 'rb').read()).decode('ascii'))
    css = re.sub(r'url\((?!data:|#)([^)\'"]+)\)', font, css)
    return '<style>\n' + css + '\n</style>'
html = re.sub(r'<link rel="stylesheet" href="(assets/[^"]+\.css)">', css_sub, html)

# images as data URIs, defined before any script that renders them
imgs = {}
for f in sorted(os.listdir(os.path.join(ROOT, 'img'))):
    if f.endswith('.webp'):
        b = open(os.path.join(ROOT, 'img', f), 'rb').read()
        imgs[f[:-5]] = 'data:image/webp;base64,' + base64.b64encode(b).decode('ascii')
img_script = '<script>window.IMGDATA=' + json.dumps(imgs, separators=(',', ':')) + ';</script>\n'

# scripts
def js_sub(m):
    src = read(m.group(1)).replace('</script', '<\\/script')
    return '<script>\n' + src + '\n</script>'
first = html.index('<script src=')
html = html[:first] + img_script + html[first:]
html = re.sub(r'<script src="(assets/[^"]+\.js)"></script>', js_sub, html)
assert 'src="assets/' not in html and 'href="assets/' not in html, 'something was not inlined'

os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write(html)
print(out, round(len(html.encode('utf-8')) / 1e6, 2), 'MB,', len(imgs), 'images')
