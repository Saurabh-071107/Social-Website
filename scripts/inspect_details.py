import sys
sys.stdout.reconfigure(encoding='utf-8')
from bs4 import BeautifulSoup
import json

with open(r"C:\Users\SAURABH\.gemini\antigravity-ide\brain\9f97c74b-d6eb-4f1a-9fcf-15e9d0b56115\.system_generated\steps\7\content.md", "r", encoding="utf-8") as f:
    text = f.read()

soup = BeautifulSoup(text[text.find("<!DOCTYPE html>"):], 'html.parser')

# Check all links
links = []
for a in soup.find_all('a'):
    href = a.get('href')
    txt = a.get_text(strip=True)
    if href and not href.startswith('#'):
        links.append({'text': txt, 'href': href})

print("External & page links found:")
for l in links:
    print(f"  [{l['text']}] -> {l['href']}")

# Check Team section
team_sec = soup.find('section', id='team')
if team_sec:
    print("\n--- TEAM SECTION ---")
    cards = team_sec.find_all(['div', 'li'])
    for img in team_sec.find_all('img'):
        parent = img.find_parent('div')
        # find name and title
        print(f"Img: {img.get('src')}, Alt: {img.get('alt')}")

# Check Contact section
contact_sec = soup.find('section', id='contact')
if not contact_sec:
    contact_sec = soup.find(id='contact') or soup.find_all('section')[-1]
print("\n--- CONTACT SECTION ---")
if contact_sec:
    print(contact_sec.get_text("\n", strip=True))

# Check footer
footer = soup.find('footer')
if footer:
    print("\n--- FOOTER ---")
    print(footer.get_text("\n", strip=True))
