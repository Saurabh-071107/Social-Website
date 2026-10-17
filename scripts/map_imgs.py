import re

with open("d:\\Downloads\\Social\\extract_everything.py", "r") as f:
    pass

with open("d:\\Downloads\\Social\\team_snippet.txt", "r", encoding="utf-8") as f:
    text = f.read()

# Let's find definitions like var zh="/assets/..." or const zh = "/assets/..."
vars_found = re.findall(r'([a-zA-Z0-9_$]+)\s*=\s*["\'](/assets/[^"\']+\.(?:png|jpg|jpeg))["\']', text)
for v, p in vars_found:
    print(f"{v} -> {p}")
