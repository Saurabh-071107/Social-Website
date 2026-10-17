import zipfile
import os
import shutil

zip_path = r"D:\Downloads\dream-journey-1000-frames.zip"
target_dir = r"d:\Downloads\Social\social\public\frames"

print("1. Removing old frames...")
if os.path.exists(target_dir):
    shutil.rmtree(target_dir)

os.makedirs(target_dir, exist_ok=True)
print("Old frames removed.")

print("2. Extracting 1000 new high-quality frames...")
extracted_count = 0
with zipfile.ZipFile(zip_path, 'r') as z:
    for info in z.infolist():
        # files like frames-1000/frame_0001.jpg
        base_name = os.path.basename(info.filename)
        if base_name.startswith("frame_") and base_name.endswith(".jpg"):
            dest_file = os.path.join(target_dir, base_name)
            with z.open(info) as src, open(dest_file, "wb") as dst:
                dst.write(src.read())
            extracted_count += 1
            if extracted_count % 100 == 0 or extracted_count == 1 or extracted_count == 1000:
                print(f"  Extracted {extracted_count}/1000: {base_name}")

print(f"Extraction complete! Total frames in {target_dir}: {len(os.listdir(target_dir))}")
