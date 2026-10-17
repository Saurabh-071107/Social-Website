import urllib.request
import re
import json
import os
from urllib.parse import urljoin

base_url = "https://sociothon-nirmaan.vercel.app/"

req = urllib.request.Request(
    base_url,
    headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
)
with urllib.request.urlopen(req) as resp:
    html = resp.read().decode('utf-8')

print(f"HTML length: {len(html)}")

# Find all JS bundles
js_files = re.findall(r'src=["\'](/assets/[^"\']+\.js)["\']|href=["\'](/assets/[^"\']+\.js)["\']', html)
js_files = [f[0] or f[1] for f in js_files]
print(f"Found {len(js_files)} JS files: {js_files}")

# Also check for CSS
css_files = re.findall(r'href=["\'](/assets/[^"\']+\.css)["\']', html)
print(f"Found {len(css_files)} CSS files: {css_files}")

# Find all image links in HTML
img_matches = re.findall(r'(?:src|href)=["\']([^"\']+\.(?:png|jpg|jpeg|svg|webp|ico|gif)[^"\']*)["\']', html, re.I)
print(f"Found {len(img_matches)} images in HTML directly:")
for m in set(img_matches):
    print("  ", m)

# Let's inspect js bundles to find other images or data
all_images = set(img_matches)
for js in js_files:
    js_url = urljoin(base_url, js)
    try:
        req = urllib.request.Request(js_url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as r:
            js_content = r.read().decode('utf-8', errors='ignore')
            # Look for image strings
            js_imgs = re.findall(r'["\'](/assets/[^"\']+\.(?:png|jpg|jpeg|svg|webp|ico|gif))["\']', js_content, re.I)
            js_sponsors = re.findall(r'["\'](/sponsors/[^"\']+\.(?:png|jpg|jpeg|svg|webp|ico|gif))["\']', js_content, re.I)
            all_images.update(js_imgs)
            all_images.update(js_sponsors)
            print(f"In {js}: found {len(js_imgs)} asset imgs, {len(js_sponsors)} sponsor imgs")
    except Exception as e:
        print(f"Error fetching {js}: {e}")

print(f"Total unique images found across HTML & JS: {len(all_images)}")
for img in sorted(all_images):
    print("  ", img)
