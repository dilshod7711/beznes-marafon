# manba.html + img/ -> bitta index.html (rasmlar ichida)
import base64, pathlib, re
root = pathlib.Path(__file__).parent
page = (root / 'manba.html').read_text(encoding='utf-8')
def photo(m):
    for ext, mime in (('.png', 'image/png'), ('.jpg', 'image/jpeg')):
        f = root / 'img' / (m.group(1) + ext)
        if f.exists():
            return 'data:' + mime + ';base64,' + base64.b64encode(f.read_bytes()).decode()
    raise FileNotFoundError(m.group(1))
(root / 'index.html').write_text(re.sub(r'\{\{(\w+)\}\}', photo, page), encoding='utf-8')
