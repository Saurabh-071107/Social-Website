import sys
sys.stdout.reconfigure(encoding='utf-8')
import urllib.request
import re

req = urllib.request.Request("https://sociothon-nirmaan.vercel.app/assets/routes-BzK3dIH-.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    text = resp.read().decode('utf-8', errors='ignore')

# Search for definitions of patron, cg, lg, fg, etc.
# Look before position 254246
snippet = text[245000:255000]

with open("d:\\Downloads\\Social\\team_snippet.txt", "w", encoding="utf-8") as f:
    f.write(snippet)

print("Saved snippet to team_snippet.txt, length:", len(snippet))
