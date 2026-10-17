import sys
sys.stdout.reconfigure(encoding='utf-8')
import urllib.request
import re
import json

req = urllib.request.Request("https://sociothon-nirmaan.vercel.app/assets/routes-BzK3dIH-.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    text = resp.read().decode('utf-8', errors='ignore')

# Let's inspect the entire section around committee and coordinators
# Find "Patron"
p_idx = text.find("Prof. Harish Hirani")
print("Harish Hirani index:", p_idx)
chunk = text[p_idx - 1000 : p_idx + 8000]
with open("d:\\Downloads\\Social\\committee_raw.txt", "w", encoding="utf-8") as f:
    f.write(chunk)
print("Wrote committee_raw.txt")
