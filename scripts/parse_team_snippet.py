import re

with open("d:\\Downloads\\Social\\team_snippet.txt", "r", encoding="utf-8") as f:
    text = f.read()

# Let's find variable definitions like cg=, lg=, etc.
matches = re.findall(r'([a-zA-Z0-9_$]+)\s*=\s*(\[\{.*?\}\])', text)
print(f"Found {len(matches)} array-of-objects:")
for name, val in matches:
    print(f"Variable: {name}, length: {len(val)}")
    # Print preview of first object
    print("  First item:", val[:300])

# Also check for variables holding image paths
img_vars = re.findall(r'([a-zA-Z0-9_$]+)\s*=\s*["\'](/assets/[^"\']+\.(?:png|jpg|jpeg))["\']', text)
print(f"\nImage variable mappings ({len(img_vars)}):")
for v, p in img_vars:
    print(f"  {v} -> {p}")
