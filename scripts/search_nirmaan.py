import re

with open(r"C:\Users\SAURABH\.gemini\antigravity-ide\brain\9f97c74b-d6eb-4f1a-9fcf-15e9d0b56115\.system_generated\steps\7\content.md", "r", encoding="utf-8") as f:
    text = f.read()

# Search for "NIRMAAN" in text
matches = [m.start() for m in re.finditer(r'NIRMAAN', text, re.I)]
print(f"Total occurrences of NIRMAAN in HTML: {len(matches)}")

# Let's check JS bundle
import urllib.request
req = urllib.request.Request("https://sociothon-nirmaan.vercel.app/assets/index-i0nWDLnh.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    js_text = resp.read().decode('utf-8', errors='ignore')

print("JS text length:", len(js_text))
# Search for NIRMAAN conference stages/rulebook in JS text
nirmaan_chunks = re.findall(r'National Social-Technical Conference.*?(?:Themes|Eligibility|Prize|Registration)', js_text, re.DOTALL)
print(f"Found {len(nirmaan_chunks)} chunks")
if nirmaan_chunks:
    print(nirmaan_chunks[0][:1500])

# Search for Nirmaan stages/steps
steps_matches = re.findall(r'Abstract Submission.*?Valedictory', js_text, re.DOTALL)
if steps_matches:
    print("Steps match:", steps_matches[0][:1500])
else:
    # Look for keywords like "Call for Papers", "Oral Presentation", "Poster", "Track"
    keywords = ["Call for Papers", "Abstract Submission", "Full Paper", "Poster Presentation", "Oral Presentation", "Track"]
    for kw in keywords:
        found = re.findall(r'.{0,100}' + kw + r'.{0,200}', js_text)
        print(f"Keyword '{kw}': {len(found)} matches. First: {found[0] if found else 'None'}")
