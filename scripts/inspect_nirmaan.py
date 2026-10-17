import urllib.request
import re

url = "https://sociothon-nirmaan.vercel.app/nirmaan"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as r:
    content = r.read().decode('utf-8')

print("Nirmaan title and links:")
print(re.findall(r'<title>(.*?)</title>', content))
scripts = re.findall(r'src=["\']([^"\']+\.js)["\']|href=["\']([^"\']+\.js)["\']', content)
print("Scripts on /nirmaan:", scripts)

# Let's search for all paths/routes or links in all discovered JS files
