import zipfile

zip_path = r"D:\Downloads\dream-journey-1000-frames.zip"
with zipfile.ZipFile(zip_path, 'r') as z:
    try:
        txt = z.read('frames-1000/README.txt').decode('utf-8', errors='ignore')
        print("README.txt contents:\n", txt)
    except Exception as e:
        print("Error reading README:", e)
