import sys
sys.stdout.reconfigure(encoding='utf-8')
import urllib.request
import re

req = urllib.request.Request("https://sociothon-nirmaan.vercel.app/assets/routes-BzK3dIH-.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    text = resp.read().decode('utf-8', errors='ignore')

idx = text.find("Conference Proceedings with an ISBN")
print(text[idx:idx+4000])

# Also find definition of qf (the themes array for NIRMAAN)
themes_match = re.search(r'qf\s*=\s*(\[.*?\])\s*[,;]', text)
if themes_match:
    print("\nqf (themes):", themes_match.group(1)[:1000])
else:
    # search around qf=
    idx_qf = text.find("qf=")
    if idx_qf != -1:
        print("\nqf around:", text[idx_qf:idx_qf+1500])
