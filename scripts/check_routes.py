import urllib.request
import re
from urllib.parse import urljoin

base_url = "https://sociothon-nirmaan.vercel.app/"

# Check routes JS file
routes_js_url = urljoin(base_url, "/assets/routes-BzK3dIH-.js")
try:
    req = urllib.request.Request(routes_js_url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as r:
        js_content = r.read().decode('utf-8')
        print("Routes JS content preview:")
        print(js_content[:1000])
        routes = re.findall(r'path:\s*["\']([^"\']+)["\']|["\'](/[^"\']*)["\']', js_content)
        print("Routes found:", routes)
except Exception as e:
    print(f"Error fetching routes js: {e}")

# Check /nirmaan page
try:
    req = urllib.request.Request(urljoin(base_url, "/nirmaan"), headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as r:
        nirmaan_html = r.read().decode('utf-8')
        print(f"/nirmaan HTML length: {len(nirmaan_html)}")
        imgs = re.findall(r'(?:src|href)=["\']([^"\']+\.(?:png|jpg|jpeg|svg|webp|ico|gif)[^"\']*)["\']', nirmaan_html, re.I)
        print(f"/nirmaan unique images: {len(set(imgs))}")
        print("Any new images in /nirmaan?", set(imgs))
except Exception as e:
    print(f"Error fetching /nirmaan: {e}")
