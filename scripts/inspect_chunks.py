import urllib.request
import re

base_url = "https://sociothon-nirmaan.vercel.app/"

req = urllib.request.Request("https://sociothon-nirmaan.vercel.app/assets/routes-BzK3dIH-.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as resp:
    text = resp.read().decode('utf-8')

print("Routes JS text length:", len(text))
print("Imports in routes JS:")
for m in re.finditer(r'import.*?from\s*["\']([^"\']+)["\']', text):
    print("  ", m.group(0))

# Also search text for chunks or dynamic imports
chunks = re.findall(r'["\'](/assets/[^"\']+\.js)["\']|from\s*["\'](\./[^"\']+\.js)["\']', text)
print("Chunks found:", chunks)
