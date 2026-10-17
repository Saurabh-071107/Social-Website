import urllib.request
import re
from urllib.parse import urljoin

base_url = "https://sociothon-nirmaan.vercel.app/"

scripts_to_check = [
    "/assets/nirmaan-CtGFMeLJ.js",
    "/assets/quiz-client-C52B_K2r.js",
    "/assets/auth-Cbm9aIc3.js",
    "/assets/gsap-DWxn8li7.js",
]

for s in scripts_to_check:
    url = urljoin(base_url, s)
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req) as resp:
            text = resp.read().decode('utf-8', errors='ignore')
            imgs = re.findall(r'["\'](/[^"\']+\.(?:png|jpg|jpeg|svg|webp|ico|gif))["\']', text, re.I)
            if imgs:
                print(f"Found images in {s}:", set(imgs))
            else:
                print(f"No images in {s}")
    except Exception as e:
        print(f"Error {s}: {e}")
