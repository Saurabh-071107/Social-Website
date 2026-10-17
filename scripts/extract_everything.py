import sys
sys.stdout.reconfigure(encoding='utf-8')
import urllib.request
import re
import json
import os
from bs4 import BeautifulSoup

base_url = "https://sociothon-nirmaan.vercel.app/"

# 1. Fetch main page HTML
req = urllib.request.Request(base_url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as r:
    html = r.read().decode('utf-8')

# 2. Fetch routes JS
req_routes = urllib.request.Request(base_url + "assets/routes-BzK3dIH-.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req_routes) as r:
    routes_js = r.read().decode('utf-8', errors='ignore')

# 3. Fetch index JS
req_index = urllib.request.Request(base_url + "assets/index-i0nWDLnh.js", headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req_index) as r:
    index_js = r.read().decode('utf-8', errors='ignore')

# Build mapping of all image variables in routes_js
# Matches like: var Nh="/assets/rgipt-logo-1ae2bue_.png" or Dh=`/assets/...`
img_var_matches = re.findall(r'([a-zA-Z0-9_$]+)\s*=\s*[`"\'](/assets/[^`"\']+\.(?:png|jpg|jpeg|svg|webp|ico|gif)|/sponsors/[^`"\']+\.(?:png|jpg|jpeg|svg|webp|ico|gif))[`"\']', routes_js)
img_vars = dict(img_var_matches)
print(f"Extracted {len(img_vars)} image variable mappings from routes_js")

# Also find all image paths in entire routes_js, index_js, html, and /nirmaan html
all_images = set(re.findall(r'[`"\'](/assets/[^`"\']+\.(?:png|jpg|jpeg|svg|webp|ico|gif)|/sponsors/[^`"\']+\.(?:png|jpg|jpeg|svg|webp|ico|gif)|/favicon\.png|/nirmaan/[^`"\']+\.(?:png|jpg|jpeg|svg|webp|ico|gif))[`"\']', routes_js + index_js + html, re.I))

print(f"Total unique site images found: {len(all_images)}")
for img in sorted(all_images):
    print("  ", img)
