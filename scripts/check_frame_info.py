from PIL import Image

im = Image.open(r"d:\Downloads\Social\social\public\frames\frame-001.png")
# Save a small thumbnail to check or describe
print("Format:", im.format, "Mode:", im.mode, "Info:", im.info)
