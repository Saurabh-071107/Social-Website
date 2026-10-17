import sys
sys.stdout.reconfigure(encoding='utf-8')
import re
import json

with open("d:\\Downloads\\Social\\committee_raw.txt", "r", encoding="utf-8") as f:
    text = f.read()

# Let's find all object definitions {name:`...`, ...}
objects = []
# Match pattern {name:`...`,role:`...`,...}
# We can use regex to find `{name:` and take until matching `}`
pattern = r'\{name:`([^`]+)`[^}]*\}'
matches = re.finditer(r'\{([^{}]*name:`[^`]+`[^{}]*)\}', text)
for m in matches:
    content = m.group(1)
    fields = {}
    for match_item in re.finditer(r'([a-zA-Z0-9_$]+):(?:`([^`]*)`|([a-zA-Z0-9_$]+))', content):
        k = match_item.group(1)
        v = match_item.group(2) if match_item.group(2) is not None else match_item.group(3)
        fields[k] = v
    objects.append(fields)

print(f"Extracted {len(objects)} people/entities:")
for o in objects:
    print(f"  - {o.get('name')}: {o.get('role')} | {o.get('dept')} | img={o.get('image')}")
