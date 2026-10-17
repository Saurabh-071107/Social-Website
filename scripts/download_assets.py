import sys
sys.stdout.reconfigure(encoding='utf-8')
import urllib.request
import os
import json
from PIL import Image
import io

base_url = "https://sociothon-nirmaan.vercel.app"
target_dir = r"d:\Downloads\Social"

# Define asset categories and mappings
assets_to_download = [
    # Logos
    {
        "category": "logos",
        "url": base_url + "/assets/rgipt-logo-1ae2bue_.png",
        "filename": "rgipt_logo_primary.png",
        "original_path": "/assets/rgipt-logo-1ae2bue_.png",
        "title": "RGIPT Primary Logo"
    },
    {
        "category": "logos",
        "url": base_url + "/assets/rgipt-logo-2-CpQreP-7.png",
        "filename": "rgipt_logo_emblem.png",
        "original_path": "/assets/rgipt-logo-2-CpQreP-7.png",
        "title": "RGIPT Emblem Logo"
    },
    {
        "category": "logos",
        "url": base_url + "/assets/social-council-logo-D0OdaDMO.png",
        "filename": "social_services_council_logo.png",
        "original_path": "/assets/social-council-logo-D0OdaDMO.png",
        "title": "Social Services Council Logo"
    },
    {
        "category": "logos",
        "url": base_url + "/favicon.png",
        "filename": "favicon.png",
        "original_path": "/favicon.png",
        "title": "Website Favicon"
    },

    # Banners and Hero
    {
        "category": "banners_and_hero",
        "url": base_url + "/assets/inauguration-main-hNdJNgD_.jpg",
        "filename": "inauguration_hc_verma.jpg",
        "original_path": "/assets/inauguration-main-hNdJNgD_.jpg",
        "title": "Inauguration Poster Unveiled by Padma Shri Prof. H.C. Verma"
    },
    {
        "category": "banners_and_hero",
        "url": base_url + "/assets/hero-globe-DOg-fTZY.jpg",
        "filename": "hero_globe_background.jpg",
        "original_path": "/assets/hero-globe-DOg-fTZY.jpg",
        "title": "Hero Section Glowing Earth Background"
    },

    # Sponsors
    {
        "category": "sponsors",
        "url": base_url + "/sponsors/csir-india.png",
        "filename": "sponsor_csir_india.png",
        "original_path": "/sponsors/csir-india.png",
        "title": "Council of Scientific and Industrial Research (CSIR) India"
    },
    {
        "category": "sponsors",
        "url": base_url + "/sponsors/punjab-national-bank.jpg",
        "filename": "sponsor_punjab_national_bank.jpg",
        "original_path": "/sponsors/punjab-national-bank.jpg",
        "title": "Punjab National Bank"
    },
    {
        "category": "sponsors",
        "url": base_url + "/sponsors/ieee.png",
        "filename": "sponsor_ieee.png",
        "original_path": "/sponsors/ieee.png",
        "title": "IEEE"
    },
    {
        "category": "sponsors",
        "url": base_url + "/sponsors/startupjet.png",
        "filename": "sponsor_startupjet.png",
        "original_path": "/sponsors/startupjet.png",
        "title": "STARTUPJET"
    },

    # QR Codes
    {
        "category": "qr_codes",
        "url": base_url + "/assets/payment-qr-C61vHM7p.jpg",
        "filename": "payment_qr_code.jpg",
        "original_path": "/assets/payment-qr-C61vHM7p.jpg",
        "title": "Registration Payment UPI QR Code (RGIPT Student Amenities Fee Account)"
    },
    {
        "category": "qr_codes",
        "url": base_url + "/assets/sociothon-qr-DmJ_S9cs.png",
        "filename": "sociothon_registration_qr.png",
        "original_path": "/assets/sociothon-qr-DmJ_S9cs.png",
        "title": "SOCI-O-THON Registration QR Code"
    },
    {
        "category": "qr_codes",
        "url": base_url + "/assets/nirmaan-qr-w_A84A2I.png",
        "filename": "nirmaan_registration_qr.png",
        "original_path": "/assets/nirmaan-qr-w_A84A2I.png",
        "title": "NIRMAAN Registration QR Code"
    },
    {
        "category": "qr_codes",
        "url": "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https%3A%2F%2Funstop.com%2Fevents%2Fpratibimb-souhardya-26-the-social-festival-of-rgipt-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-utt-1764842%3Flb%3D0Usp8895%26utm_medium%3DShare%26utm_source%3DWhatsApp",
        "filename": "pratibimb_unstop_qr.png",
        "original_path": "https://api.qrserver.com/...pratibimb",
        "title": "PRATIBIMB Short-Film Contest Unstop Registration QR Code"
    },
    {
        "category": "qr_codes",
        "url": "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https%3A%2F%2Funstop.com%2Fevents%2Fdrishtikon-souhardya-26-the-social-festival-of-rgipt-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-ut-1764844%3Flb%3D0Usp8895%26utm_medium%3DShare%26utm_source%3DWhatsApp",
        "filename": "drishtikon_unstop_qr.png",
        "original_path": "https://api.qrserver.com/...drishtikon",
        "title": "DRISHTIKON Photography Challenge Unstop Registration QR Code"
    },

    # Patrons, Advisory, Faculty Committee
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/harish-hirani-Bwtl5iVi.png",
        "filename": "prof_harish_hirani.png",
        "original_path": "/assets/harish-hirani-Bwtl5iVi.png",
        "title": "Prof. Harish Hirani (Patron, Director RGIPT)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/pradeep-kumar-singh-OrUjaLbw.png",
        "filename": "dr_pradeep_kumar_singh.png",
        "original_path": "/assets/pradeep-kumar-singh-OrUjaLbw.png",
        "title": "Dr. Pradeep Kumar Singh (Former Director, CSIR-CIMFR)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/shailendra-kumar-singh-Bu8ra8MQ.png",
        "filename": "prof_shailendra_kumar_singh.png",
        "original_path": "/assets/shailendra-kumar-singh-Bu8ra8MQ.png",
        "title": "Prof. Shailendra Kumar Singh (Former Director IIM Ranchi, Shiv Nadar Univ)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/pk-mishra-B0dbi3Uj.png",
        "filename": "prof_pk_mishra.png",
        "original_path": "/assets/pk-mishra-B0dbi3Uj.png",
        "title": "Prof. P. K. Mishra (Former VC JUT Ranchi & AKTU Lucknow, IIT BHU)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/dk-singh-CClDYZTd.png",
        "filename": "prof_dk_singh.png",
        "original_path": "/assets/dk-singh-CClDYZTd.png",
        "title": "Prof. D. K. Singh (Vice-Chancellor JUT Ranchi, Former Director BIT Sindri)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/rs-singh-B9rWSxqt.png",
        "filename": "prof_ram_sharan_singh.png",
        "original_path": "/assets/rs-singh-B9rWSxqt.png",
        "title": "Prof. Ram Sharan Singh (Head Chemical Eng & Tech, IIT BHU)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/ranga-rao-Bi0Xpezm.jpg",
        "filename": "prof_g_ranga_rao.jpg",
        "original_path": "/assets/ranga-rao-Bi0Xpezm.jpg",
        "title": "Prof. G. Ranga Rao (Professor, IIT Madras)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/bineesha-payattati-CvwXaSMr.png",
        "filename": "prof_bineesha_payattati.png",
        "original_path": "/assets/bineesha-payattati-CvwXaSMr.png",
        "title": "Prof. Bineesha Payattati (Environmental Scientist, Material Recycling Assoc. of India)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/rk-mishra-CdxeTEw2.png",
        "filename": "prof_rk_mishra.png",
        "original_path": "/assets/rk-mishra-CdxeTEw2.png",
        "title": "Prof. R. K. Mishra (Dept of Electrical Eng, IIT BHU)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/santosh-ansumali-BkT2O7xm.png",
        "filename": "prof_santosh_ansumali.png",
        "original_path": "/assets/santosh-ansumali-BkT2O7xm.png",
        "title": "Prof. Santosh Ansumali (JNCASR, Bengaluru)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/preetam-singh-rOOZ_sND.png",
        "filename": "dr_preetam_singh.png",
        "original_path": "/assets/preetam-singh-rOOZ_sND.png",
        "title": "Dr. Preetam Singh (Dept of Ceramic Eng, IIT BHU)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/harish-kumar-C-mfZ1fJ.jpg",
        "filename": "dr_harish_kumar.jpg",
        "original_path": "/assets/harish-kumar-C-mfZ1fJ.jpg",
        "title": "Dr. Harish Kumar (Scientist G, DMSRDE Kanpur)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/atul-kumar-DN546HBF.png",
        "filename": "dr_atul_kumar.png",
        "original_path": "/assets/atul-kumar-DN546HBF.png",
        "title": "Dr. Atul Kumar (Dept of Electronics Eng, IIT BHU)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/ashish-bhatnagar-DcF9dGI2.png",
        "filename": "dr_ashish_bhatnagar.png",
        "original_path": "/assets/ashish-bhatnagar-DcF9dGI2.png",
        "title": "Dr. Ashish Bhatnagar (Dept of Physics, JIIT Noida)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/yogesh-kumar-BsknoGHz.jpg",
        "filename": "dr_yogesh_kumar.jpg",
        "original_path": "/assets/yogesh-kumar-BsknoGHz.jpg",
        "title": "Dr. Yogesh Kumar (Dept of Mechanical Eng, NIT Patna)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/manu-kamboj-Dmjz6WNM.png",
        "filename": "manu_kamboj.png",
        "original_path": "/assets/manu-kamboj-Dmjz6WNM.png",
        "title": "Manu Kamboj (National Youth Awardee, Govt of India)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/koushik-guha-DtJ-CNse.jpg",
        "filename": "dr_koushik_guha_biswas.jpg",
        "original_path": "/assets/koushik-guha-DtJ-CNse.jpg",
        "title": "Dr. Koushik Guha Biswas (Convener, Dean Student Affairs RGIPT)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/arvind-singh-Di1z9Bnf.png",
        "filename": "dr_arvind_singh.png",
        "original_path": "/assets/arvind-singh-Di1z9Bnf.png",
        "title": "Dr. Arvind Singh (Convener, Dept of Chemical & Biochemical Eng RGIPT)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/vijay-kumar-singh-f-4qwZSS.jpg",
        "filename": "dr_vijay_kumar_singh.jpg",
        "original_path": "/assets/vijay-kumar-singh-f-4qwZSS.jpg",
        "title": "Dr. Vijay Kumar Singh (Co-Convener & Organising Secretary, EEE RGIPT)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/malaya-kumar-sahoo-sL3d1Xpv.png",
        "filename": "dr_malaya_kumar_sahoo.png",
        "original_path": "/assets/malaya-kumar-sahoo-sL3d1Xpv.png",
        "title": "Dr. Malaya Kumar Sahoo (Co-Convener & Treasurer, Energy & Human Sciences RGIPT)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/sajal-agarwal-B9B6cprM.png",
        "filename": "dr_sajal_agarwal.png",
        "original_path": "/assets/sajal-agarwal-B9B6cprM.png",
        "title": "Dr. Sajal Agarwal (Co-Convener SOCI-O-THON, EEE RGIPT)"
    },
    {
        "category": "patrons_and_speakers",
        "url": base_url + "/assets/amey-agharkar-DvVh2D5_.png",
        "filename": "dr_amey_agharkar.png",
        "original_path": "/assets/amey-agharkar-DvVh2D5_.png",
        "title": "Dr. Amey N. Agharkar (Co-Convener NIRMAAN, Mechanical Eng RGIPT)"
    },

    # Nearby Destinations
    # Ayodhya
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/ayodhya-1-C_4jQBNY.jpg",
        "filename": "ayodhya_1.jpg",
        "original_path": "/assets/ayodhya-1-C_4jQBNY.jpg",
        "title": "Ayodhya Destination 1 (Ram Mandir / Heritage)"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/ayodhya-2-HbIRb250.jpg",
        "filename": "ayodhya_2.jpg",
        "original_path": "/assets/ayodhya-2-HbIRb250.jpg",
        "title": "Ayodhya Destination 2"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/ayodhya-3-D6r1zmD1.jpg",
        "filename": "ayodhya_3.jpg",
        "original_path": "/assets/ayodhya-3-D6r1zmD1.jpg",
        "title": "Ayodhya Destination 3"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/ayodhya-4-DU6Hazkw.jpg",
        "filename": "ayodhya_4.jpg",
        "original_path": "/assets/ayodhya-4-DU6Hazkw.jpg",
        "title": "Ayodhya Destination 4"
    },
    # Varanasi
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/varanasi-1-BvRSQXc3.jpg",
        "filename": "varanasi_1.jpg",
        "original_path": "/assets/varanasi-1-BvRSQXc3.jpg",
        "title": "Varanasi Destination 1 (Ganga Aarti / Ghats)"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/varanasi-2-DndlptGy.jpg",
        "filename": "varanasi_2.jpg",
        "original_path": "/assets/varanasi-2-DndlptGy.jpg",
        "title": "Varanasi Destination 2"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/varanasi-3-JS-TQxgG.jpg",
        "filename": "varanasi_3.jpg",
        "original_path": "/assets/varanasi-3-JS-TQxgG.jpg",
        "title": "Varanasi Destination 3"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/varanasi-4-BS33kVOK.jpg",
        "filename": "varanasi_4.jpg",
        "original_path": "/assets/varanasi-4-BS33kVOK.jpg",
        "title": "Varanasi Destination 4"
    },
    # Prayagraj
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/prayagraj-1-Dtdt1qJH.jpg",
        "filename": "prayagraj_1.jpg",
        "original_path": "/assets/prayagraj-1-Dtdt1qJH.jpg",
        "title": "Prayagraj Destination 1 (Triveni Sangam)"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/prayagraj-2-O4RwWYxF.jpg",
        "filename": "prayagraj_2.jpg",
        "original_path": "/assets/prayagraj-2-O4RwWYxF.jpg",
        "title": "Prayagraj Destination 2"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/prayagraj-3-DfKuWzLL.jpg",
        "filename": "prayagraj_3.jpg",
        "original_path": "/assets/prayagraj-3-DfKuWzLL.jpg",
        "title": "Prayagraj Destination 3"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/prayagraj-4-Ea8DGFQS.jpg",
        "filename": "prayagraj_4.jpg",
        "original_path": "/assets/prayagraj-4-Ea8DGFQS.jpg",
        "title": "Prayagraj Destination 4"
    },
    # Lucknow
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/lucknow-1-C61JARqs.jpg",
        "filename": "lucknow_1.jpg",
        "original_path": "/assets/lucknow-1-C61JARqs.jpg",
        "title": "Lucknow Destination 1 (Bara Imambara / Rumi Darwaza)"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/lucknow-2-BSIFEKaC.jpg",
        "filename": "lucknow_2.jpg",
        "original_path": "/assets/lucknow-2-BSIFEKaC.jpg",
        "title": "Lucknow Destination 2"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/lucknow-3-C49a_5FT.jpg",
        "filename": "lucknow_3.jpg",
        "original_path": "/assets/lucknow-3-C49a_5FT.jpg",
        "title": "Lucknow Destination 3"
    },
    {
        "category": "nearby_destinations",
        "url": base_url + "/assets/lucknow-4-DJZX4tJu.jpg",
        "filename": "lucknow_4.jpg",
        "original_path": "/assets/lucknow-4-DJZX4tJu.jpg",
        "title": "Lucknow Destination 4"
    },

    # Nirmaan Quiz Page
    {
        "category": "nirmaan_quiz",
        "url": base_url + "/nirmaan/study-room-bg.png",
        "filename": "study_room_bg.png",
        "original_path": "/nirmaan/study-room-bg.png",
        "title": "Nirmaan Daily Quiz Room Background"
    },
    {
        "category": "nirmaan_quiz",
        "url": base_url + "/nirmaan/study-desk-fg.png",
        "filename": "study_desk_fg.png",
        "original_path": "/nirmaan/study-desk-fg.png",
        "title": "Nirmaan Daily Quiz Desk Foreground"
    }
]

print(f"Total assets to download: {len(assets_to_download)}")

# Download loop
downloaded_manifest = []

for idx, item in enumerate(assets_to_download, 1):
    cat_dir = os.path.join(target_dir, "assets", "images", item["category"])
    os.makedirs(cat_dir, exist_ok=True)
    out_file = os.path.join(cat_dir, item["filename"])
    
    print(f"[{idx}/{len(assets_to_download)}] Downloading: {item['filename']} ...", end=" ")
    try:
        req = urllib.request.Request(item["url"], headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = resp.read()
            with open(out_file, "wb") as f:
                f.write(data)
            
            # Check dimensions if image
            dim = "unknown"
            try:
                with Image.open(io.BytesIO(data)) as im:
                    dim = f"{im.width}x{im.height}"
            except Exception:
                pass
            
            size_kb = round(len(data) / 1024, 2)
            print(f"OK ({size_kb} KB, {dim})")
            
            item_record = dict(item)
            item_record["local_path"] = f"assets/images/{item['category']}/{item['filename']}"
            item_record["file_size_kb"] = size_kb
            item_record["dimensions"] = dim
            downloaded_manifest.append(item_record)
    except Exception as e:
        print(f"FAILED ({e})")

# Save manifest
manifest_path = os.path.join(target_dir, "assets", "manifest.json")
with open(manifest_path, "w", encoding="utf-8") as f:
    json.dump(downloaded_manifest, f, indent=2, ensure_ascii=False)

print(f"\nManifest successfully created at {manifest_path} with {len(downloaded_manifest)} assets.")
