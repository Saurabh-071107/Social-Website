import urllib.request

base_url = "https://sociothon-nirmaan.vercel.app"
urls = [
    base_url + "/nirmaan/study-room-bg.png",
    base_url + "/nirmaan/study-desk-fg.png",
]
for u in urls:
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as resp:
            print(f"Status for {u}: {resp.status}, size: {len(resp.read())}")
    except Exception as e:
        print(f"Error for {u}: {e}")
