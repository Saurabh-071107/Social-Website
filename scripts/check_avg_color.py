from PIL import Image
import os

frames_dir = r"d:\Downloads\Social\social\public\frames"
for idx in [1, 50, 100, 150, 200, 250, 300]:
    im = Image.open(os.path.join(frames_dir, f"frame-{idx:03d}.png"))
    # compute average color
    thumb = im.resize((1, 1))
    avg_color = thumb.getpixel((0, 0))
    print(f"Frame {idx:03d} Average RGB: {avg_color}")
