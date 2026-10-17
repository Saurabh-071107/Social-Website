import sys
sys.stdout.reconfigure(encoding='utf-8')
import os
import json

target_dir = r"d:\Downloads\Social"

with open(os.path.join(target_dir, "data", "sociothon_complete_data.json"), "r", encoding="utf-8") as f:
    data = json.load(f)

with open(os.path.join(target_dir, "assets", "manifest.json"), "r", encoding="utf-8") as f:
    manifest = json.load(f)

doc_lines = []
def w(line=""):
    doc_lines.append(line)

w("# SOUHARDYA 2026: SOCI-O-THON & NIRMAAN")
w("## Complete Extracted Assets, Information, Event Guide & Directory")
w()
w("> **Host Institution:** Rajiv Gandhi Institute of Petroleum Technology (RGIPT), Jais, Amethi, UP  ")
w("> **Host Body:** Social Services Council (ARPAN)  ")
w("> **Event Dates:** 30th & 31st October, 2026  ")
w("> **Official Site:** [sociothon-nirmaan.vercel.app](https://sociothon-nirmaan.vercel.app/)  ")
w()
w("---")
w()
w("## Table of Contents")
w("1. [Executive Summary & Announcements](#executive-summary--announcements)")
w("2. [Official Links & Forms](#official-links--forms)")
w("3. [Flagship Event 1: SOCI-O-THON](#flagship-event-1-soci-o-thon)")
w("4. [Flagship Event 2: NIRMAAN](#flagship-event-2-nirmaan)")
w("5. [Complementary Competitions & Cultural Attractions](#complementary-competitions--cultural-attractions)")
w("6. [Event Timeline & Important Deadlines](#event-timeline--important-deadlines)")
w("7. [Registration Fees, Accommodation & Bank Details](#registration-fees-accommodation--bank-details)")
w("8. [Frequently Asked Questions (FAQs)](#frequently-asked-questions-faqs)")
w("9. [Leadership, Advisory Board & Organizing Committee](#leadership-advisory-board--organizing-committee)")
w("10. [Student Coordinators & Contact Directory](#student-coordinators--contact-directory)")
w("11. [Travel Guide & Nearby Destinations](#travel-guide--nearby-destinations)")
w("12. [How to Reach RGIPT](#how-to-reach-rgipt)")
w("13. [Complete Catalog of 55 Downloaded Media Assets](#complete-catalog-of-55-downloaded-media-assets)")
w()
w("---")
w()

# 1. Executive Summary & Announcements
w("## 1. Executive Summary & Announcements")
w()
w("### About the Fest")
w("SOUHARDYA 2026 is the national annual social festival organized by the Social Services Council at the Rajiv Gandhi Institute of Petroleum Technology (RGIPT), Jais, Amethi—an Institute of National Importance established by an Act of Parliament, Government of India, and ranked 78th in NIRF (Engineering).")
w()
w("The festival bridges innovation, research, and societal development through two flagship initiatives:")
w("1. **SOCI-O-THON**: A national social-technical hackathon empowering multi-disciplinary student teams to build viable solutions from concept to working prototype.")
w("2. **NIRMAAN**: A national social-technical conference uniting administrators, scientists, professors, NGOs, innovators, and students to present research papers and posters.")
w()
w("### Special Inauguration")
w(f"The official poster and abstract submission launch was unveiled by **Padma Shri Prof. H. C. Verma**.")
w()
w("### Live Announcements / Ticker")
for item in data["announcements_ticker"]:
    w(f"- {item}")
w()
w("---")
w()

# 2. Official Links & Forms
w("## 2. Official Links & Forms")
w()
w("| Resource | Purpose | Direct URL |")
w("| :--- | :--- | :--- |")
w("| **SOCI-O-THON Rulebook** | Hackathon guidelines, rules, format | [Google Drive View](https://drive.google.com/file/d/1KSDBHPDKraSHnlLbeIUyg3QZ_bVLKjoY/view) |")
w("| **Problem Statements** | Approved themes & real-world challenges | [Google Drive View](https://drive.google.com/file/d/17Z0Cz9Ng3_vlGQUp02oETAYM7og12iQR/view) |")
w("| **PPT Template** | Required format for Round 1 submission | [Google Slides Template](https://docs.google.com/presentation/d/1iOo46IXInvtOIc2zesd0lBZrGuXRBix3/edit?slide=id.p1#slide=id.p1) |")
w("| **SOCI-O-THON PPT Submission** | Form to submit proposal PPT | [Google Form](https://docs.google.com/forms/d/e/1FAIpQLSfZBFpYRk1ggdG-xEbY05A0Hcxk5IbisYlSv1ajLkCsr9Ruzg/viewform) |")
w("| **SOCI-O-THON Unstop Registration** | Event registration on Unstop | [Unstop Portal](https://unstop.com/p/soci-o-thon-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-uttar-pradesh-1739363?utm_medium=Share&utm_source=maitttri8346&utm_campaign=Online_coding_challenge) |")
w("| **SOCI-O-THON Google Form** | Direct team registration form | [Google Form](https://forms.gle/5caBmSJASzsav4fd7) |")
w("| **NIRMAAN Rulebook** | Conference abstract & paper guidelines | [Google Drive View](https://drive.google.com/file/d/1oL5fPT0EpqMpmnx6i7--c6h1EZFt-ci9/view?usp=sharing) |")
w("| **NIRMAAN Unstop Registration** | Conference registration on Unstop | [Unstop Portal](https://unstop.com/p/nirmaan-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-uttar-pradesh-1739415?lb=vXVoVKWb&utm_medium=Share&utm_source=maitttri8346&utm_campaign=Conferences) |")
w("| **NIRMAAN Google Form** | Direct abstract submission & reg form | [Google Form](https://docs.google.com/forms/d/1Xw4Oe_UY7nKUIohxzIhQJSCFjjeHPxMr2otsHU7tR3g/viewform) |")
w("| **PRATIBIMB Registration** | Short film competition registration | [Unstop Portal](https://unstop.com/events/pratibimb-souhardya-26-the-social-festival-of-rgipt-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-utt-1764842?lb=0Usp8895&utm_medium=Share&utm_source=WhatsApp) |")
w("| **DRISHTIKON Registration** | Photography contest registration | [Unstop Portal](https://unstop.com/events/drishtikon-souhardya-26-the-social-festival-of-rgipt-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-ut-1764844?lb=0Usp8895&utm_medium=Share&utm_source=WhatsApp) |")
w("| **NIRMAAN Daily Quiz** | Daily online quiz (7 PM - 10 PM IST) | [Web Portal](https://sociothon-nirmaan.vercel.app/nirmaan) |")
w()
w("---")
w()

# 3. SOCI-O-THON
soc = data["soci_o_thon"]
w("## 3. Flagship Event 1: SOCI-O-THON")
w(f"**Tagline:** {soc['tagline']}  ")
w(f"**Prize Pool:** {soc['prize_pool']}  ")
w(f"**Team Size:** {soc['team_size']}  ")
w(f"**Eligibility:** {soc['eligibility']}  ")
w()
w("### Event Stages & Process")
for st in soc["stages"]:
    date_str = f" *({st['dates']})*" if "dates" in st else ""
    w(f"#### Round {st['round']}: {st['name']}{date_str}")
    w(f"{st['details']}")
    w()
w("### Themes")
for th in soc["themes"]:
    w(f"- **{th}**")
w()
w("---")
w()

# 4. NIRMAAN
nir = data["nirmaan"]
w("## 4. Flagship Event 2: NIRMAAN")
w(f"**Tagline:** {nir['tagline']}  ")
w(f"**Prize Pool:** {nir['prize_pool']}  ")
w(f"**Publication:** {nir['publication_opportunity']}  ")
w(f"**Eligibility:** {nir['eligibility']}  ")
w()
w("### Abstract Submission Guidelines")
for g in nir["abstract_submission_guidelines"]:
    w(f"1. {g}")
w()
w("### Conference Themes & Sub-themes")
for t in nir["themes"]:
    w(f"#### {t['title']}")
    if t["subthemes"]:
        for st in t["subthemes"]:
            w(f"- {st}")
    else:
        w("- Open to all contributions matching United Nations Sustainable Development Goals.")
    w()
w("---")
w()

# 5. Complementary Events
w("## 5. Complementary Competitions & Cultural Attractions")
w()
w("### Competitions")
for ev in data["other_events"]:
    w(f"#### {ev['name']} — {ev['subtitle']}")
    w(f"- **Type:** {ev['type']}")
    w(f"- **Description:** {ev['description']}")
    w(f"- **Registration Link:** [{ev['name']} on Unstop]({ev['unstop_url']})")
    w(f"- **QR Code:** `{ev['qr_image']}`")
    w()

w("### Cultural & Innovation Attractions")
for att in data["attractions"]:
    w(f"#### {att['name']} ({att['subtitle']})")
    w(f"{att['description']}")
    w()
w("---")
w()

# 6. Timeline
w("## 6. Event Timeline & Important Deadlines")
w()
w("| Date | Milestone / Event |")
w("| :--- | :--- |")
for t in data["timeline"]:
    w(f"| **{t['date']}** | {t['event']} |")
w()
w("---")
w()

# 7. Registration & Bank
reg = data["registration"]
w("## 7. Registration Fees, Accommodation & Bank Details")
w()
w("### Fee Structure")
w("| Registration Window | Fee per Team / Presenting Author |")
w("| :--- | :--- |")
for f_item in reg["fee_structure"]:
    w(f"| **{f_item['window']}** | **{f_item['fee']}** |")
w()
w(f"> **Accommodation & Food:** {reg['accommodation_and_food']}  ")
w(f"> **All-Access Benefit:** {reg['policy']}  ")
w()
w("### Official Bank Transfer & UPI Payment Details")
b = reg["bank_details"]
w(f"- **Account Name:** `{b['account_name']}`")
w(f"- **Account Number:** `{b['account_number']}`")
w(f"- **IFSC Code:** `{b['ifsc_code']}`")
w(f"- **Bank Name:** `{b['bank_name']}`")
w(f"- **Payment QR Code Image:** `{b['payment_qr_image']}`")
w()
w("---")
w()

# 8. FAQs
w("## 8. Frequently Asked Questions (FAQs)")
w()
for i, faq in enumerate(data["faqs"], 1):
    w(f"**Q{i}: {faq['question']}**  ")
    w(f"> {faq['answer']}")
    w()
w("---")
w()

# 9. Leadership, Advisory, Faculty
w("## 9. Leadership, Advisory Board & Organizing Committee")
w()
w("### Patron")
for p in data["leadership_and_patrons"]:
    w(f"- **{p['name']}** — {p['role']}, {p['affiliation']} (Image: `{p['image']}`)")
w()
w("### Advisory Committee")
w("| Name | Role | Affiliation | Photo Asset |")
w("| :--- | :--- | :--- | :--- |")
for adv in data["advisory_committee"]:
    w(f"| **{adv['name']}** | {adv['role']} | {adv['affiliation']} | `{adv['image']}` |")
w()
w("### Faculty Organizing Committee & Conveners")
w("| Name | Role | Department / Affiliation | Email | Phone | Photo Asset |")
w("| :--- | :--- | :--- | :--- | :--- | :--- |")
for fac in data["faculty_organizing_committee"]:
    w(f"| **{fac['name']}** | {fac['role']} | {fac['affiliation']} | [{fac['email']}](mailto:{fac['email']}) | [{fac['phone']}](tel:{fac['phone']}) | `{fac['image']}` |")
w()
w("---")
w()

# 10. Student Coordinators
w("## 10. Student Coordinators & Contact Directory")
w()
w("| Name | Designation / Event | Email | Phone |")
w("| :--- | :--- | :--- | :--- |")
for stu in data["student_coordinators"]:
    w(f"| **{stu['name']}** | {stu['role']} | [{stu['email']}](mailto:{stu['email']}) | [{stu['phone']}](tel:{stu['phone']}) |")
w()
w("---")
w()

# 11. Travel Guide
w("## 11. Travel Guide & Nearby Destinations")
w()
for dest in data["nearby_destinations"]:
    w(f"### {dest['name']} ({dest['badge']})")
    w(f"- **Distance from Campus:** {dest['distance']}")
    w(f"- **Highlights:** {dest['highlights']}")
    w(f"- **Maps Link:** [View on Google Maps]({dest['map_url']})")
    w("- **Images:**")
    for img in dest["images"]:
        w(f"  - `{img}`")
    w()
w("---")
w()

# 12. How to Reach
htr = data["how_to_reach"]
w("## 12. How to Reach RGIPT")
w(f"- **Campus Address:** {htr['address']}")
w(f"- **Google Maps Location:** [RGIPT on Maps]({htr['google_maps_link']})")
w(f"- **By Flight:** {htr['by_flight']}")
w(f"- **By Train:** {htr['by_train']}")
w(f"- **By Road:** {htr['by_road']}")
w()
w("---")
w()

# 13. Assets Manifest
w("## 13. Complete Catalog of 55 Downloaded Media Assets")
w()
w("All assets are stored locally in `d:\\Downloads\\Social\\assets\\images\\` and cataloged below:")
w()
w("| # | Category | Filename | Dimensions | Size (KB) | Title / Description |")
w("| :---: | :--- | :--- | :---: | :---: | :--- |")
for i, item in enumerate(manifest, 1):
    w(f"| {i} | `{item['category']}` | `assets/{item['local_path']}` | {item['dimensions']} | {item['file_size_kb']} KB | {item['title']} |")
w()

out_md = os.path.join(target_dir, "ASSETS_AND_INFORMATION.md")
with open(out_md, "w", encoding="utf-8") as f:
    f.write("\n".join(doc_lines))

print(f"Successfully generated markdown documentation at {out_md} ({len(doc_lines)} lines)")
