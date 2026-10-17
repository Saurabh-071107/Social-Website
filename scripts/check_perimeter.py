from PIL import Image

im = Image.open(r"d:\Downloads\Social\social\public\frames\frame-001.png")
# check top 10 pixels, bottom 10 pixels, left 10 pixels, right 10 pixels
print("Top-left pixel:", im.getpixel((0, 0)))
print("Top-right pixel:", im.getpixel((im.width - 1, 0)))
print("Bottom-left pixel:", im.getpixel((0, im.height - 1)))
print("Bottom-right pixel:", im.getpixel((im.width - 1, im.height - 1)))
print("Middle-top pixel:", im.getpixel((im.width // 2, 0)))
print("Middle-bottom pixel:", im.getpixel((im.width // 2, im.height - 1)))
