import sys
sys.stdout.reconfigure(encoding='utf-8')
import os
import json

target_dir = r"d:\Downloads\Social"
os.makedirs(os.path.join(target_dir, "data"), exist_ok=True)

# Build comprehensive data dictionary
event_data = {
    "metadata": {
        "event_name": "SOUHARDYA 2026",
        "sub_title": "The Social Fest",
        "flagship_events": [
            "SOCI-O-THON (Social Innovation Hackathon)",
            "NIRMAAN (National Social-Technical Conference)"
        ],
        "other_events": [
            "PRATIBIMB (Short-Film / Reel Competition)",
            "DRISHTIKON (Photography Challenge)",
            "Kaviraag (National Kavi Sammelan)",
            "Rivaaz (Craft & Caricature Exhibition)",
            "Science & Social Innovation Exhibition (For School Students)"
        ],
        "host_institute": {
            "name": "Rajiv Gandhi Institute of Petroleum Technology (RGIPT)",
            "status": "Institute of National Importance established by an Act of Parliament, Government of India in 2008",
            "promoters": "Co-promoted by India's major Public Sector Oil Companies and Oil Industry Development Board (OIDB)",
            "ranking": "78th in NIRF (Engineering)",
            "location": "Jais, Amethi, Uttar Pradesh, India - 229304",
            "host_council": "Social Services Council (ARPAN)",
            "website": "https://sociothon-nirmaan.vercel.app/"
        },
        "event_dates": "30th & 31st October, 2026",
        "total_prize_pool": "₹40,000+ (SOCI-O-THON ₹30,000 + NIRMAAN ₹10,000 + trophies, goodies and recognitions)",
        "all_access_benefit": "Pay registration fee for either SOCI-O-THON or NIRMAAN, and get free access to participate in BOTH flagship events as well as ALL other social events (PRATIBIMB, DRISHTIKON, etc.)!"
    },
    "announcements_ticker": [
        "🚨 Early Bird Registration Extended to 15th October",
        "📝 SOCI-O-THON PPT Submission Deadline Changed to 10th October",
        "📄 Nirmaan Abstract Submission Extended to 10th October",
        "🏆 SOCI-O-THON Round 1: 7th - 10th October",
        "🧠 Nirmaan Daily Quiz: 7 PM - 10 PM IST (Winners get exciting rewards!)"
    ],
    "inauguration": {
        "title": "A Proud Beginning for SOUHARDYA 2026: Soci-O-thon and Nirmaan",
        "chief_guest": "Padma Shri Prof. H. C. Verma",
        "description": "Poster unveiled and abstract submission process officially launched by Padma Shri Prof. H. C. Verma.",
        "image": "assets/images/banners_and_hero/inauguration_hc_verma.jpg"
    },
    "sponsors": [
        {
            "name": "C.S.I.R. - INDIA",
            "full_name": "Council of Scientific and Industrial Research (CSIR), India",
            "logo": "assets/images/sponsors/sponsor_csir_india.png"
        },
        {
            "name": "Punjab National Bank",
            "full_name": "Punjab National Bank (PNB)",
            "logo": "assets/images/sponsors/sponsor_punjab_national_bank.jpg"
        },
        {
            "name": "IEEE",
            "full_name": "Institute of Electrical and Electronics Engineers (IEEE)",
            "logo": "assets/images/sponsors/sponsor_ieee.png"
        },
        {
            "name": "STARTUPJET",
            "full_name": "STARTUPJET",
            "logo": "assets/images/sponsors/sponsor_startupjet.png"
        }
    ],
    "soci_o_thon": {
        "title": "SOCI-O-THON",
        "tagline": "Together for Social Good — Social Innovation Hackathon",
        "description": "The Social Innovation Hackathon of SOUHARDYA 2026, providing students from diverse disciplines an opportunity to transform real-world social challenges into innovative and implementable solutions. Participants are encouraged to develop solutions with strong potential for practical implementation and social impact (prototype, proof-of-concept, digital solution, process, or implementation framework).",
        "prize_pool": "₹30,000 plus Special & Additional Awards and Recognitions. Certificate of Participation for every participant.",
        "team_size": "1 to 4 members. Interdisciplinary teams encouraged.",
        "eligibility": "Open to all disciplines: B.Tech, M.Tech, MBA, MBBS, M.Sc, Nursing, M.Com, MCA, PhD, Research Scholars and Industry Professionals.",
        "stages": [
            {
                "round": 1,
                "name": "Idea Proposal",
                "dates": "Submission by 10 October 2026",
                "details": "Form a team of 1–4 members. Submit a well-structured PPT covering problem statement, proposed solution, innovation, feasibility, and expected social impact."
            },
            {
                "round": 2,
                "name": "Shortlisting",
                "details": "Proposals evaluated on social relevance, innovation, feasibility, sustainability, scalability, and potential impact."
            },
            {
                "round": 3,
                "name": "Initial Online Presentation",
                "dates": "7th - 10th October 2026",
                "details": "Shortlisted teams present solutions online before an evaluation panel covering approach, feasibility, and impact."
            },
            {
                "round": 4,
                "name": "Solution Development Phase",
                "dates": "12 - 28 October 2026",
                "details": "Selected teams refine solutions into a proof-of-concept, digital solution, process, or implementation framework. Physical prototype/model encouraged but not mandatory."
            },
            {
                "round": 5,
                "name": "Final Presentation & Evaluation",
                "dates": "30 October 2026",
                "details": "Finalist teams physically present at RGIPT Jais Campus, Amethi, UP before an expert jury with Q&A session."
            }
        ],
        "themes": [
            "Rural Development",
            "Health & Hygiene",
            "Energy & Sustainability",
            "Women & Child Empowerment",
            "Mental Wellbeing & Community Care",
            "Open Theme: Aligned with UN SDGs & Social Impact"
        ],
        "links": {
            "rulebook": "https://drive.google.com/file/d/1KSDBHPDKraSHnlLbeIUyg3QZ_bVLKjoY/view",
            "problem_statements": "https://drive.google.com/file/d/17Z0Cz9Ng3_vlGQUp02oETAYM7og12iQR/view",
            "ppt_template": "https://docs.google.com/presentation/d/1iOo46IXInvtOIc2zesd0lBZrGuXRBix3/edit?slide=id.p1#slide=id.p1",
            "ppt_submission_form": "https://docs.google.com/forms/d/e/1FAIpQLSfZBFpYRk1ggdG-xEbY05A0Hcxk5IbisYlSv1ajLkCsr9Ruzg/viewform",
            "unstop_registration": "https://unstop.com/p/soci-o-thon-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-uttar-pradesh-1739363?utm_medium=Share&utm_source=maitttri8346&utm_campaign=Online_coding_challenge",
            "google_form_registration": "https://forms.gle/5caBmSJASzsav4fd7"
        }
    },
    "nirmaan": {
        "title": "NIRMAAN",
        "tagline": "National Social-Technical Conference",
        "description": "A national-level platform bringing together civil servants, academicians, researchers, industry professionals, NGO representatives, innovators, and students to exchange ideas and address contemporary societal challenges. Invites research papers and poster presentations.",
        "prize_pool": "₹10,000 as prize pool, trophies, goodies and exciting prizes. Certificate of Participation/Presentation for all registered participants.",
        "publication_opportunity": "Accepted and presented papers will be published in the SOUHARDYA 2026 Conference Proceedings with an ISBN.",
        "eligibility": "Undergraduate, postgraduate, PhD students, research scholars, faculty members, and industry professionals from all disciplines.",
        "abstract_submission_guidelines": [
            "Each submitted paper must include title of paper, name(s) of author(s), affiliation(s), phone number and email ID of the corresponding author.",
            "The first author / presenting author(s) may be undergraduate / post graduate / industry person.",
            "Other co-authors may include undergraduate, postgraduate or PhD students, as well as faculty members.",
            "There is no restriction on the number of authors or number of abstract submissions per participant.",
            "Each submission requires a separate registration, completed before the submission deadline.",
            "Certificates are awarded to all registered participants who attend the conference."
        ],
        "themes": [
            {
                "title": "Women & Child Empowerment",
                "subthemes": [
                    "Women Entrepreneurship and Livelihood",
                    "Women’s Safety and Digital Inclusion",
                    "Education and Skill Development",
                    "Child Health, Nutrition and Protection",
                    "Technology for Women and Child Development",
                    "Any other topic relevant to Women & Child Empowerment"
                ]
            },
            {
                "title": "Rural Development",
                "subthemes": [
                    "Sustainable Agriculture and Smart Farming",
                    "Rural Infrastructure and Connectivity",
                    "Water Resource Management",
                    "Rural Livelihood and Entrepreneurship",
                    "Appropriate Technology for Villages",
                    "Digital Inclusion and Rural Services",
                    "Rural–Urban Linkages",
                    "Rural Health & Sanitation",
                    "Any other topic relevant to Rural Development"
                ]
            },
            {
                "title": "Energy & Sustainability",
                "subthemes": [
                    "Renewable and Clean Energy",
                    "Energy Efficiency and Conservation",
                    "Waste-to-Energy and Circular Economy",
                    "Sustainable Water and Wastewater Management",
                    "Climate Change and Environmental Protection",
                    "Green Technologies and Sustainable Materials",
                    "Biomass & Bioenergy",
                    "Clean Cooking Solutions",
                    "Household Energy Efficiency",
                    "Plastic Pollution & Waste Reduction",
                    "Any other topic relevant to Energy & Sustainability"
                ]
            },
            {
                "title": "Mental Wellbeing & Community Care",
                "subthemes": [
                    "Mental Health Awareness and Support",
                    "Student and Youth Wellbeing",
                    "Stress Management and Emotional Health",
                    "Elderly Care and Assisted Living",
                    "Disability Inclusion and Accessibility",
                    "Community Engagement and Social Support Systems",
                    "Any other topic relevant to Mental Wellbeing & Community Care"
                ]
            },
            {
                "title": "Health & Hygiene",
                "subthemes": [
                    "Public Health and Preventive Healthcare",
                    "Water, Sanitation and Hygiene (WASH)",
                    "Nutrition and Food Security",
                    "Affordable Healthcare Technologies",
                    "Rural and Community Healthcare",
                    "Biomedical Waste and Health Safety",
                    "Solid & Liquid Waste Management",
                    "Child Nutrition & Immunization",
                    "Health Literacy & Awareness",
                    "Any other topic relevant to Health & Hygiene"
                ]
            },
            {
                "title": "Open Theme: Aligned with UN SDGs & Social Impact",
                "subthemes": []
            }
        ],
        "daily_quiz": {
            "timing": "7:00 PM - 10:00 PM IST daily",
            "url": "https://sociothon-nirmaan.vercel.app/nirmaan",
            "rewards": "Exciting daily prizes and recognitions for leaderboard winners."
        },
        "links": {
            "rulebook": "https://drive.google.com/file/d/1oL5fPT0EpqMpmnx6i7--c6h1EZFt-ci9/view?usp=sharing",
            "unstop_registration": "https://unstop.com/p/nirmaan-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-uttar-pradesh-1739415?lb=vXVoVKWb&utm_medium=Share&utm_source=maitttri8346&utm_campaign=Conferences",
            "google_form_registration": "https://docs.google.com/forms/d/1Xw4Oe_UY7nKUIohxzIhQJSCFjjeHPxMr2otsHU7tR3g/viewform"
        }
    },
    "other_events": [
        {
            "name": "PRATIBIMB",
            "subtitle": "PARCHHAI SOCH KI, DARPAN SAMAJ KA",
            "type": "Short-Film / Reel Competition",
            "description": "PRATIBIMB encourages students to reflect on societal issues through powerful storytelling. Participants explore drama, documentary, and experimental cinema, using film to inspire awareness, dialogue, and positive change.",
            "unstop_url": "https://unstop.com/events/pratibimb-souhardya-26-the-social-festival-of-rgipt-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-utt-1764842?lb=0Usp8895&utm_medium=Share&utm_source=WhatsApp",
            "qr_image": "assets/images/qr_codes/pratibimb_unstop_qr.png"
        },
        {
            "name": "DRISHTIKON",
            "subtitle": "THE PHOTOGRAPHY CHALLENGE",
            "type": "Social Photography Contest",
            "description": "DRISHTIKON invites participants to capture stories, emotions, and social realities through their lenses. It celebrates creativity and distinctive perspectives, encouraging viewers to look beyond what meets the eye.",
            "unstop_url": "https://unstop.com/events/drishtikon-souhardya-26-the-social-festival-of-rgipt-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-ut-1764844?lb=0Usp8895&utm_medium=Share&utm_source=WhatsApp",
            "qr_image": "assets/images/qr_codes/drishtikon_unstop_qr.png"
        }
    ],
    "attractions": [
        {
            "name": "Kaviraag",
            "subtitle": "An Evening of Kavi Sammelan",
            "description": "A national poetry and literature event celebrating Indian culture and creative expression. Previous editions featured renowned poets including Sarvesh Asthana, Charag Sharma, Aayushi Rakhecha, and Durgesh Dubey, before an audience of over 1,500."
        },
        {
            "name": "Rivaaz",
            "subtitle": "The Heritage of India: Craft & Caricature",
            "description": "A cultural exhibition showcasing the artistry of local craftspeople through handmade jewellery, textiles, handicrafts, and traditional creations. Celebrates craftsmanship and preserves cultural heritage."
        },
        {
            "name": "Science & Social Innovation Exhibition",
            "subtitle": "Exclusively for School Students",
            "description": "A dedicated exhibition platform where bright young minds from schools across the region present innovative scientific and social projects, demonstrating creative solutions to real-world problems."
        }
    ],
    "timeline": [
        {"date": "18 August 2026", "event": "Abstract submission live for SOCI-O-THON & NIRMAAN"},
        {"date": "30 September 2026", "event": "SOCI-O-THON Problem Statements Released"},
        {"date": "07-10 October 2026", "event": "SOCI-O-THON Round 1"},
        {"date": "10 October 2026", "event": "SOCI-O-THON PPT Submission Deadline & Last Date of Abstract Submission (NIRMAAN)"},
        {"date": "11 October 2026", "event": "SOCI-O-THON Round 1 Results announced"},
        {"date": "12-28 October 2026", "event": "SOCI-O-THON Solution Development Phase"},
        {"date": "15 October 2026", "event": "Early Bird Registration Deadline"},
        {"date": "30 October 2026", "event": "SOCI-O-THON Final Round | NIRMAAN Conference (Day 1) | Science & Social Innovation Exhibition (Day 1)"},
        {"date": "30 October 2026 (Night)", "event": "Classical Night (Kaviraag Kavi Sammelan)"},
        {"date": "30 October – 2 November 2026", "event": "Rivaaz Craft & Cultural Exhibition"},
        {"date": "31 October 2026", "event": "NIRMAAN Conference (Day 2) & Valedictory Function / Prize Distribution"}
    ],
    "registration": {
        "fee_structure": [
            {"window": "Before 15th October (Early Bird)", "fee": "₹500/-"},
            {"window": "15th October - 29th October (Regular)", "fee": "₹750/-"},
            {"window": "On Spot Registration", "fee": "₹1,000/-"}
        ],
        "accommodation_and_food": "₹450/- per day (Hostel accommodation & food for participants from other colleges/universities/industries)",
        "policy": "Registration is per team (one presenting author). Accompanying co-authors must pay separately. Payment for either flagship event grants ALL-ACCESS to participate in both SOCI-O-THON, NIRMAAN, PRATIBIMB, DRISHTIKON, etc.",
        "bank_details": {
            "account_name": "RGIPT Student Amenities Fee Account",
            "account_number": "50100834957593",
            "ifsc_code": "HDFC0000945",
            "bank_name": "HDFC Bank",
            "payment_qr_image": "assets/images/qr_codes/payment_qr_code.jpg"
        }
    },
    "faqs": [
        {
            "question": "Who can participate in SOCI-O-THON and NIRMAAN?",
            "answer": "Both events are open to UG, PG and PhD students, research scholars, and industry professionals from diverse disciplines, including Engineering, Management, Medical & Health Sciences, Commerce, Computer Applications, Sciences, Humanities, and allied fields. For NIRMAAN, the presenting author should belong to one of the eligible participant categories."
        },
        {
            "question": "Is accommodation available?",
            "answer": "Yes. Hostel accommodation is available on a paid basis (₹450/day including food). Participants wishing to avail themselves of this facility are required to fill out a separate accommodation form."
        },
        {
            "question": "What is the team size for SOCI-O-THON?",
            "answer": "A SOCI-O-THON team may consist of 1–4 members. Interdisciplinary teams are encouraged."
        },
        {
            "question": "How many co-authors are allowed for NIRMAAN?",
            "answer": "A paper may have multiple authors; however, one author must be designated as the presenting author. Accompanying co-authors are required to register separately, as applicable."
        },
        {
            "question": "What should the initial submission for SOCI-O-THON include?",
            "answer": "Teams should submit a well-structured PPT covering the problem statement, proposed solution, innovation, feasibility, and expected social impact."
        },
        {
            "question": "Can I submit more than one abstract to NIRMAAN?",
            "answer": "Yes. More than one abstract may be submitted; however, a separate registration fee is required for each accepted paper/presentation."
        },
        {
            "question": "Will I receive a certificate?",
            "answer": "Yes. Certificates of Participation/Presentation will be provided to eligible registered participants as per the event guidelines."
        },
        {
            "question": "Will the papers be published?",
            "answer": "Yes. Accepted and presented papers will be published in the SOUHARDYA 2026 Conference Proceedings with an ISBN."
        }
    ],
    "leadership_and_patrons": [
        {
            "name": "Prof. Harish Hirani",
            "role": "Patron",
            "affiliation": "Director, Rajiv Gandhi Institute of Petroleum Technology (RGIPT)",
            "image": "assets/images/patrons_and_speakers/prof_harish_hirani.png"
        }
    ],
    "advisory_committee": [
        {
            "name": "Dr. Pradeep Kumar Singh",
            "role": "Former Director",
            "affiliation": "CSIR-Central Institute of Mining and Fuel Research (CSIR-CIMFR)",
            "image": "assets/images/patrons_and_speakers/dr_pradeep_kumar_singh.png"
        },
        {
            "name": "Prof. Shailendra Kumar Singh",
            "role": "Former Director, IIM Ranchi",
            "affiliation": "Shiv Nadar University",
            "image": "assets/images/patrons_and_speakers/prof_shailendra_kumar_singh.png"
        },
        {
            "name": "Prof. P. K. Mishra",
            "role": "Former Vice-Chancellor, JUT Ranchi & AKTU Lucknow",
            "affiliation": "IIT (BHU), Varanasi",
            "image": "assets/images/patrons_and_speakers/prof_pk_mishra.png"
        },
        {
            "name": "Prof. D. K. Singh",
            "role": "Vice-Chancellor, JUT Ranchi | Former Director, BIT Sindri",
            "affiliation": "Jharkhand University of Technology",
            "image": "assets/images/patrons_and_speakers/prof_dk_singh.png"
        },
        {
            "name": "Prof. Ram Sharan Singh",
            "role": "Head, Department of Chemical Engineering & Technology",
            "affiliation": "IIT (BHU), Varanasi",
            "image": "assets/images/patrons_and_speakers/prof_ram_sharan_singh.png"
        },
        {
            "name": "Prof. G. Ranga Rao",
            "role": "Professor",
            "affiliation": "IIT Madras",
            "image": "assets/images/patrons_and_speakers/prof_g_ranga_rao.jpg"
        },
        {
            "name": "Prof. Bineesha Payattati",
            "role": "Environmental Scientist and Advisor",
            "affiliation": "Material Recycling Association of India",
            "image": "assets/images/patrons_and_speakers/prof_bineesha_payattati.png"
        },
        {
            "name": "Prof. R. K. Mishra",
            "role": "Professor, Department of Electrical Engineering",
            "affiliation": "IIT (BHU), Varanasi",
            "image": "assets/images/patrons_and_speakers/prof_rk_mishra.png"
        },
        {
            "name": "Prof. Santosh Ansumali",
            "role": "Professor",
            "affiliation": "Jawaharlal Nehru Centre for Advanced Scientific Research (JNCASR), Bengaluru",
            "image": "assets/images/patrons_and_speakers/prof_santosh_ansumali.png"
        },
        {
            "name": "Dr. Preetam Singh",
            "role": "Associate Professor, Department of Ceramic Engineering",
            "affiliation": "IIT (BHU), Varanasi",
            "image": "assets/images/patrons_and_speakers/dr_preetam_singh.png"
        },
        {
            "name": "Dr. Harish Kumar",
            "role": "Scientist G",
            "affiliation": "DMSRDE, Kanpur",
            "image": "assets/images/patrons_and_speakers/dr_harish_kumar.jpg"
        },
        {
            "name": "Dr. Atul Kumar",
            "role": "Department of Electronics Engineering",
            "affiliation": "IIT (BHU), Varanasi",
            "image": "assets/images/patrons_and_speakers/dr_atul_kumar.png"
        },
        {
            "name": "Dr. Ashish Bhatnagar",
            "role": "Department of Physics",
            "affiliation": "Jaypee Institute of Information Technology (JIIT), Noida",
            "image": "assets/images/patrons_and_speakers/dr_ashish_bhatnagar.png"
        },
        {
            "name": "Dr. Yogesh Kumar",
            "role": "Department of Mechanical Engineering",
            "affiliation": "National Institute of Technology (NIT) Patna",
            "image": "assets/images/patrons_and_speakers/dr_yogesh_kumar.jpg"
        },
        {
            "name": "Manu Kamboj",
            "role": "National Youth Awardee",
            "affiliation": "Government of India",
            "image": "assets/images/patrons_and_speakers/manu_kamboj.png"
        }
    ],
    "faculty_organizing_committee": [
        {
            "name": "Dr. Koushik Guha Biswas",
            "role": "Convener",
            "affiliation": "Dean, Student Affairs, RGIPT",
            "email": "convener_socialservice@rgipt.ac.in",
            "phone": "+91 75719 93333",
            "image": "assets/images/patrons_and_speakers/dr_koushik_guha_biswas.jpg"
        },
        {
            "name": "Dr. Arvind Singh",
            "role": "Convener",
            "affiliation": "Department of Chemical and Biochemical Engineering, RGIPT",
            "email": "convener_socialservice@rgipt.ac.in",
            "phone": "+91 75719 93333",
            "image": "assets/images/patrons_and_speakers/dr_arvind_singh.png"
        },
        {
            "name": "Dr. Vijay Kumar Singh",
            "role": "Co-Convener & Organising Secretary",
            "affiliation": "Department of Electrical and Electronics Engineering, RGIPT",
            "email": "vijayks@rgipt.ac.in",
            "phone": "+91 97716 37514",
            "image": "assets/images/patrons_and_speakers/dr_vijay_kumar_singh.jpg"
        },
        {
            "name": "Dr. Malaya Kumar Sahoo",
            "role": "Co-Convener & Treasurer",
            "affiliation": "Department of Energy and Human Sciences, RGIPT",
            "email": "malayaks@rgipt.ac.in",
            "phone": "+91 94452 10634",
            "image": "assets/images/patrons_and_speakers/dr_malaya_kumar_sahoo.png"
        },
        {
            "name": "Dr. Sajal Agarwal",
            "role": "Co-Convener (SOCI-O-THON)",
            "affiliation": "Department of Electrical and Electronics Engineering, RGIPT",
            "email": "sagarwal@rgipt.ac.in",
            "phone": "+91 535 2704 723",
            "image": "assets/images/patrons_and_speakers/dr_sajal_agarwal.png"
        },
        {
            "name": "Dr. Amey N. Agharkar",
            "role": "Co-Convener (NIRMAAN)",
            "affiliation": "Department of Mechanical Engineering, RGIPT",
            "email": "anagharkar@rgipt.ac.in",
            "phone": "+91 94082 34016",
            "image": "assets/images/patrons_and_speakers/dr_amey_agharkar.png"
        }
    ],
    "student_coordinators": [
        {
            "name": "Mr. Gaurav Srivastava",
            "role": "Secretary, Social Services Council",
            "email": "secysocialservice@rgipt.ac.in",
            "phone": "+91 91207 74202"
        },
        {
            "name": "Mr. Rudransh Mishra",
            "role": "Joint Secretary",
            "email": "24cs3043@rgipt.ac.in",
            "phone": "+91 6307606696"
        },
        {
            "name": "Ms. Sonal",
            "role": "Joint Secretary",
            "email": "24mc3049@rgipt.ac.in",
            "phone": "+91 70428 86792"
        },
        {
            "name": "Ms. Maittri Tripathi",
            "role": "Coordinator (Soci-o-thon)",
            "email": "24mc3027@rgipt.ac.in",
            "phone": "+91 79760 34702"
        },
        {
            "name": "Mr. Vaibhav",
            "role": "Coordinator (Soci-o-thon)",
            "email": "24mc3059@rgipt.ac.in",
            "phone": "+91 88140 92519"
        },
        {
            "name": "Ms. Khushi Jatolia",
            "role": "Coordinator (Nirmaan)",
            "email": "24it3028@rgipt.ac.in",
            "phone": "+91 63800 94014"
        },
        {
            "name": "Ms. Omika Singh",
            "role": "Coordinator (Nirmaan)",
            "email": "24pp3005@rgipt.ac.in",
            "phone": "+91 89500 84550"
        },
        {
            "name": "Mr. Ojas Pandey",
            "role": "Coordinator (Nirmaan)",
            "email": "24re3009@rgipt.ac.in",
            "phone": "+91 63925 84586"
        },
        {
            "name": "Mr. Shubhendra Singh",
            "role": "Coordinator (Nirmaan)",
            "email": "24re3011@rgipt.ac.in",
            "phone": "+91 93897 90113"
        }
    ],
    "nearby_destinations": [
        {
            "name": "Ayodhya",
            "badge": "Spiritual Heritage",
            "distance": "~100 kilometres from campus",
            "highlights": "Famous for Ram Mandir, Saryu River Ghats, Hanuman Garhi, and historic temples.",
            "map_url": "https://www.google.com/maps/search/Ayodhya",
            "images": [
                "assets/images/nearby_destinations/ayodhya_1.jpg",
                "assets/images/nearby_destinations/ayodhya_2.jpg",
                "assets/images/nearby_destinations/ayodhya_3.jpg",
                "assets/images/nearby_destinations/ayodhya_4.jpg"
            ]
        },
        {
            "name": "Varanasi",
            "badge": "Cultural & Spiritual",
            "distance": "~190 kilometres from campus",
            "highlights": "Famous for Ganga Aarti at Dashashwamedh Ghat, ancient narrow lanes, Kashi Vishwanath temple, and street side lassi.",
            "map_url": "https://www.google.com/maps/search/Varanasi",
            "images": [
                "assets/images/nearby_destinations/varanasi_1.jpg",
                "assets/images/nearby_destinations/varanasi_2.jpg",
                "assets/images/nearby_destinations/varanasi_3.jpg",
                "assets/images/nearby_destinations/varanasi_4.jpg"
            ]
        },
        {
            "name": "Prayagraj",
            "badge": "Sacred Confluence",
            "distance": "~100 kilometres from campus",
            "highlights": "Home to Triveni Sangam (confluence of Ganga, Yamuna, Saraswati), Anand Bhawan, and historic ghats.",
            "map_url": "https://www.google.com/maps/search/Prayagraj",
            "images": [
                "assets/images/nearby_destinations/prayagraj_1.jpg",
                "assets/images/nearby_destinations/prayagraj_2.jpg",
                "assets/images/nearby_destinations/prayagraj_3.jpg",
                "assets/images/nearby_destinations/prayagraj_4.jpg"
            ]
        },
        {
            "name": "Lucknow",
            "badge": "Heritage & Food",
            "distance": "~110 kilometres from campus",
            "highlights": "Known for Bara Imambara, Rumi Darwaza, vibrant kebabs, chikan embroidery, and rich Awadhi culture.",
            "map_url": "https://www.google.com/maps/search/Lucknow",
            "images": [
                "assets/images/nearby_destinations/lucknow_1.jpg",
                "assets/images/nearby_destinations/lucknow_2.jpg",
                "assets/images/nearby_destinations/lucknow_3.jpg",
                "assets/images/nearby_destinations/lucknow_4.jpg"
            ]
        }
    ],
    "how_to_reach": {
        "address": "Rajiv Gandhi Institute of Petroleum Technology, Bahadurpur, Mukhetia More, Post: Harbanshganj, Jais, Amethi, Uttar Pradesh, India - 229304",
        "google_maps_link": "https://goo.gl/maps/H4M5p2Q5Z2g2",
        "by_flight": "The nearest major airports are Chaudhary Charan Singh International Airport, Lucknow (LKO) (~110 km) and Prayagraj Airport (IXD) (~100 km). Taxis and buses/trains connect the airports to the campus.",
        "by_train": "The closest railway station is Jais (JAIS), just 2.5 km from the campus (regular e-rickshaws available). Other major nearby stations are Rae Bareli Junction (RBL) (~30 km) and Amethi (AME) (~35 km).",
        "by_road": "RGIPT is situated on the Rae Bareli-Sultanpur National Highway. Well-connected by UPSRTC buses and private cabs from Lucknow, Prayagraj, and Varanasi directly to the campus gate."
    },
    "social_media": {
        "instagram": "https://www.instagram.com/arpanrgipt/",
        "linkedin": "https://www.linkedin.com/company/arpan-rgipt-social-council/home/"
    }
}

# Save complete JSON
json_out = os.path.join(target_dir, "data", "sociothon_complete_data.json")
with open(json_out, "w", encoding="utf-8") as f:
    json.dump(event_data, f, indent=2, ensure_ascii=False)

print(f"Saved complete JSON to {json_out}")
