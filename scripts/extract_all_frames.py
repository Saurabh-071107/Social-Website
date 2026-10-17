import zipfile
import os
import shutil

zip_path = r"D:\Downloads\ezgif-296c9920e5594b59-png-split.zip"
out_dir = r"d:\Downloads\Social\social\public\frames"
os.makedirs(out_dir, exist_ok=True)

print("Extracting frames...")
with zipfile.ZipFile(zip_path, 'r') as z:
    for i in range(1, 301):
        ez_name = f"ezgif-frame-{i:03d}.png"
        target_name = f"frame-{i:03d}.png"
        target_path = os.path.join(out_dir, target_name)
        
        # Read file from zip
        try:
            data = z.read(ez_name)
            with open(target_path, "wb") as f:
                f.write(data)
            if i % 50 == 0 or i == 1 or i == 300:
                print(f"Extracted {ez_name} -> {target_name} ({len(data)} bytes)")
        except KeyError:
            print(f"Warning: {ez_name} not found in zip!")

print(f"Extraction complete! Total files in {out_dir}: {len(os.listdir(out_dir))}")
