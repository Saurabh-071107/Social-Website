import urllib.request
import re

req = urllib.request.Request("https://sociothon-nirmaan.vercel.app/assets/routes-BzK3dIH-.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    text = resp.read().decode('utf-8')

# Search for NIRMAAN in routes text
print(f"Total occurrences of NIRMAAN in routes JS: {len(re.findall(r'NIRMAAN', text, re.I))}")

# Look for text around NIRMAAN tab or stages
matches = re.findall(r'NIRMAAN.{0,300}', text)
for m in matches[:10]:
    print("Match:", m[:150])

# Let's search for objects/arrays that look like event data
data_blocks = re.findall(r'\[\{[^{}]*title:[^{}]*\}\]', text)
print("Data blocks:", len(data_blocks))
