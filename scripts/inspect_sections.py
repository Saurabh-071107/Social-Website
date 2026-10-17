import sys
sys.stdout.reconfigure(encoding='utf-8')
from bs4 import BeautifulSoup
import json

with open(r"C:\Users\SAURABH\.gemini\antigravity-ide\brain\9f97c74b-d6eb-4f1a-9fcf-15e9d0b56115\.system_generated\steps\7\content.md", "r", encoding="utf-8") as f:
    text = f.read()

html_start = text.find("<!DOCTYPE html>")
html = text[html_start:]
soup = BeautifulSoup(html, 'html.parser')

sections = soup.find_all('section')
print(f"Total sections: {len(sections)}")
for i, s in enumerate(sections):
    sec_id = s.get('id', f'sec_{i}')
    heading = s.find(['h1', 'h2', 'h3'])
    heading_text = heading.get_text(strip=True) if heading else "No heading"
    print(f"Section {i} [id='{sec_id}']: '{heading_text}'")

# Let's inspect each section's text summary
for i, s in enumerate(sections):
    sec_id = s.get('id', f'sec_{i}')
    print(f"\n==================== SECTION {i}: {sec_id} ====================")
    lines = [line.strip() for line in s.get_text("\n").split("\n") if line.strip()]
    print("\n".join(lines[:30]))
    if len(lines) > 30:
        print(f"... and {len(lines) - 30} more lines")
