import urllib.request
import re

req = urllib.request.Request("https://sociothon-nirmaan.vercel.app/assets/routes-BzK3dIH-.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    text = resp.read().decode('utf-8', errors='ignore')

var_names = ['$h', 'eg', 'tg', 'ng', 'rg', 'ig', 'ag', 'zh', 'Bh', 'Vh', 'Hh', 'Uh', 'og', 'Qh', 'Wh', 'Gh', 'Kh', 'qh', 'Jh', 'Yh', 'Xh', 'Zh']
for v in var_names:
    # search for assignment to v
    m = re.search(r'(?:var\s+|const\s+|let\s+|[,;])(' + re.escape(v) + r')\s*=\s*[`"\'](/assets/[^`"\']+)[`"\']', text)
    if m:
        print(f"{v} -> {m.group(2)}")
    else:
        # search anywhere with v =
        m2 = re.search(r'(' + re.escape(v) + r')\s*=\s*[`"\']([^`"\']+)[`"\']', text)
        if m2:
            print(f"Anywhere: {v} -> {m2.group(2)}")
        else:
            print(f"Not found: {v}")
