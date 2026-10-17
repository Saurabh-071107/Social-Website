import zipfile
import os
from PIL import Image

zip_path = r"D:\Downloads\ezgif-296c9920e5594b59-png-split.zip"
out_dir = r"d:\Downloads\Social\social\public\frames"
os.makedirs(out_dir, exist_ok=True)

with zipfile.ZipFile(zip_path, 'r') as z:
    # Extract first frame to inspect
    z.extract('ezgif-frame-001.png', out_dir)
    src_first = os.path.join(out_dir, 'ezgif-frame-001.png')
    im = Image.open(src_first)
    print(f"Dimensions: {im.width}x{im.height}, mode: {im.mode}")
    # Inspect corner pixel colors to check background
    corners = [
        im.getpixel((0, 0)),
        im.getpixel((im.width - 1, 0)),
        im.getpixel((0, im.height - 1)),
        im.getpixel((im.width - 1, im.height - 1)),
        im.getpixel((im.width // 2, 0)),
    ]
    print("Corner & edge pixels:", corners)
