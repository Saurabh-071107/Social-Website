import zipfile
import os

zip_path = r"D:\Downloads\dream-journey-1000-frames.zip"

if not os.path.exists(zip_path):
    print(f"Error: {zip_path} does not exist!")
else:
    size_mb = os.path.getsize(zip_path) / (1024 * 1024)
    print(f"Zip file size: {size_mb:.2f} MB")
    with zipfile.ZipFile(zip_path, 'r') as z:
        names = z.namelist()
        print(f"Total entries: {len(names)}")
        print("First 10 entries:", names[:10])
        print("Last 5 entries:", names[-5:])
