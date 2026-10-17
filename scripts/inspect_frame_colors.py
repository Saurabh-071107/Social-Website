import os
from PIL import Image

frames_dir = r"d:\Downloads\Social\social\public\frames"

for i in [1, 50, 100, 150, 200, 250, 300]:
    p = os.path.join(frames_dir, f"frame-{i:03d}.png")
    im = Image.open(p)
    # Check center pixel and corners
    center = im.getpixel((im.width // 2, im.height // 2))
    top_left = im.getpixel((0, 0))
    print(f"Frame {i:03d}: Size={im.width}x{im.height}, Center={center}, TopLeft={top_left}")
