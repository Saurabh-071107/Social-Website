import urllib.request
import re
import json
from bs4 import BeautifulSoup

# Read HTML from the saved content or directly from web
with open(r"C:\Users\SAURABH\.gemini\antigravity-ide\brain\9f97c74b-d6eb-4f1a-9fcf-15e9d0b56115\.system_generated\steps\7\content.md", "r", encoding="utf-8") as f:
    text = f.read()

# Separate header markdown from actual html
html_start = text.find("<!DOCTYPE html>")
html = text[html_start:]

print(f"Extracted HTML length: {len(html)}")

soup = BeautifulSoup(html, 'html.parser')

# Title
title = soup.find('title')
print("Title:", title.text if title else "")

# Meta tags
metas = {m.get('name') or m.get('property'): m.get('content') for m in soup.find_all('meta')}
print("Important Meta:", {k: v for k, v in metas.items() if k in ['description', 'keywords', 'og:title', 'og:description']})

# Find all sections by id
sections = soup.find_all('section')
print(f"Total sections: {len(sections)}")
for i, s in enumerate(sections):
    sec_id = s.get('id', f'sec_{i}')
    heading = s.find(['h1', 'h2', 'h3'])
    heading_text = heading.get_text(strip=True) if heading else "No heading"
    print(f"Section [{sec_id}]: {heading_text}")
