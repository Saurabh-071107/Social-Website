import sys
sys.stdout.reconfigure(encoding='utf-8')
import urllib.request
import re

req = urllib.request.Request("https://sociothon-nirmaan.vercel.app/assets/routes-BzK3dIH-.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    text = resp.read().decode('utf-8', errors='ignore')

# find Jf=
idx_jf = text.find("Jf=")
if idx_jf != -1:
    print("Jf around:", text[idx_jf:idx_jf+1500])

# find full qf
idx_qf = text.find("qf=")
if idx_qf != -1:
    print("\nFull qf around:", text[idx_qf:idx_qf+3000])
