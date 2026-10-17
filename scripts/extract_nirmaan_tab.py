import sys
sys.stdout.reconfigure(encoding='utf-8')
import urllib.request
import re

req = urllib.request.Request("https://sociothon-nirmaan.vercel.app/assets/routes-BzK3dIH-.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    text = resp.read().decode('utf-8', errors='ignore')

idx = text.find("- National Social-Technical Conference")
print("Position:", idx)
start = max(0, idx - 500)
end = min(len(text), idx + 3500)
print(text[start:end])
