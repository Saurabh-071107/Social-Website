import zipfile
import os

zip_path = r"D:\Downloads\ezgif-296c9920e5594b59-png-split.zip"
with zipfile.ZipFile(zip_path, 'r') as z:
    names = z.namelist()
    print(f"Total entries: {len(names)}")
    print("First 5:", names[:5])
    print("Last 5:", names[-5:])
