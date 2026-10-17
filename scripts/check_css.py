import urllib.request
import re

base_url = "https://sociothon-nirmaan.vercel.app"
css_urls = [
    base_url + "/assets/styles-BTk8gLhF.css",
    base_url + "/assets/index-D0INdn9i.css",
]

for cu in css_urls:
    try:
        req = urllib.request.Request(cu, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as resp:
            text = resp.read().decode('utf-8', errors='ignore')
            urls = re.findall(r'url\((.*?)\)', text)
            print(f"CSS {cu} has {len(urls)} url() references:")
            for u in urls:
                print("  ", u)
    except Exception as e:
        print(f"Error {cu}: {e}")
