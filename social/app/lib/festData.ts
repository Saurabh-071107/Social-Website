export interface Sponsor {
  name: string;
  fullName: string;
  logo: string;
}

export interface CommitteeMember {
  name: string;
  role: string;
  affiliation: string;
  category: "patron" | "advisory" | "convener" | "zonal" | "student";
  image?: string;
  email?: string;
  phone?: string;
}

export interface Destination {
  city: string;
  tagline: string;
  distance: string;
  mapsUrl: string;
  highlights: string[];
  images: string[];
}

export const SPONSORS: Sponsor[] = [
  {
    name: "CSIR - INDIA",
    fullName: "Council of Scientific and Industrial Research",
    logo: "/sociothon/sponsors/sponsor_csir_india.png",
  },
  {
    name: "Punjab National Bank",
    fullName: "Punjab National Bank",
    logo: "/sociothon/sponsors/sponsor_punjab_national_bank.jpg",
  },
  {
    name: "IEEE",
    fullName: "Institute of Electrical and Electronics Engineers",
    logo: "/sociothon/sponsors/sponsor_ieee.png",
  },
  {
    name: "STARTUPJET",
    fullName: "StartupJet Ecosystem Partner",
    logo: "/sociothon/sponsors/sponsor_startupjet.png",
  },
];

export const REGISTRATION_QRS = {
  sociothon: "/sociothon/qr_codes/sociothon_registration_qr.png",
  nirmaan: "/sociothon/qr_codes/nirmaan_registration_qr.png",
  pratibimb: "/sociothon/qr_codes/pratibimb_unstop_qr.png",
  drishtikon: "/sociothon/qr_codes/drishtikon_unstop_qr.png",
};

export const OFFICIAL_LINKS = {
  sociothonRulebook: "https://drive.google.com/file/d/1KSDBHPDKraSHnlLbeIUyg3QZ_bVLKjoY/view",
  sociothonProblemStatements: "https://drive.google.com/file/d/17Z0Cz9Ng3_vlGQUp02oETAYM7og12iQR/view",
  sociothonPptTemplate: "https://docs.google.com/presentation/d/1iOo46IXInvtOIc2zesd0lBZrGuXRBix3/edit?slide=id.p1#slide=id.p1",
  sociothonPptSubmission: "https://docs.google.com/forms/d/e/1FAIpQLSfZBFpYRk1ggdG-xEbY05A0Hcxk5IbisYlSv1ajLkCsr9Ruzg/viewform",
  sociothonUnstop: "https://unstop.com/p/soci-o-thon-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-uttar-pradesh-1739363?utm_medium=Share&utm_source=maitttri8346&utm_campaign=Online_coding_challenge",
  sociothonGoogleForm: "https://forms.gle/5caBmSJASzsav4fd7",
  nirmaanRulebook: "https://drive.google.com/file/d/1oL5fPT0EpqMpmnx6i7--c6h1EZFt-ci9/view?usp=sharing",
  nirmaanUnstop: "https://unstop.com/p/nirmaan-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-uttar-pradesh-1739415?lb=vXVoVKWb&utm_medium=Share&utm_source=maitttri8346&utm_campaign=Conferences",
  nirmaanGoogleForm: "https://docs.google.com/forms/d/1Xw4Oe_UY7nKUIohxzIhQJSCFjjeHPxMr2otsHU7tR3g/viewform",
  pratibimbUnstop: "https://unstop.com/events/pratibimb-souhardya-26-the-social-festival-of-rgipt-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-utt-1764842?lb=0Usp8895&utm_medium=Share&utm_source=WhatsApp",
  drishtikonUnstop: "https://unstop.com/events/drishtikon-souhardya-26-the-social-festival-of-rgipt-rajiv-gandhi-institute-of-petroleum-technology-rgipt-jais-ut-1764844?lb=0Usp8895&utm_medium=Share&utm_source=WhatsApp",
  nirmaanDailyQuiz: "https://sociothon-nirmaan.vercel.app/nirmaan",
  rgiptMaps: "https://goo.gl/maps/H4M5p2Q5Z2g2",
};

export const LEADERSHIP_AND_PATRONS: CommitteeMember[] = [
  {
    name: "Padma Shri Prof. H. C. Verma",
    role: "Inaugural Guest & National Patron",
    affiliation: "Renowned Physicist, Author & Educator",
    category: "patron",
    image: "/sociothon/banners_and_hero/inauguration_hc_verma.jpg",
  },
  {
    name: "Prof. Harish Hirani",
    role: "Patron",
    affiliation: "Director, Rajiv Gandhi Institute of Petroleum Technology",
    category: "patron",
    image: "/sociothon/patrons_and_speakers/prof_harish_hirani.png",
  },
];

export const ADVISORY_BOARD_AND_SPEAKERS: CommitteeMember[] = [
  {
    name: "Dr. Pradeep Kumar Singh",
    role: "Keynote Speaker & Advisor",
    affiliation: "Former Director, CSIR-CIMFR",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/dr_pradeep_kumar_singh.png",
  },
  {
    name: "Prof. Shailendra Kumar Singh",
    role: "Keynote Speaker & Advisor",
    affiliation: "Former Director IIM Ranchi, Dean Shiv Nadar University",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/prof_shailendra_kumar_singh.png",
  },
  {
    name: "Prof. P. K. Mishra",
    role: "National Advisor",
    affiliation: "Former VC JUT Ranchi & AKTU Lucknow, Professor IIT BHU",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/prof_pk_mishra.png",
  },
  {
    name: "Prof. D. K. Singh",
    role: "National Advisor",
    affiliation: "Vice-Chancellor, JUT Ranchi; Former Director BIT Sindri",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/prof_dk_singh.png",
  },
  {
    name: "Prof. Ram Sharan Singh",
    role: "National Advisor",
    affiliation: "Head, Chemical Engineering & Technology, IIT BHU",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/prof_ram_sharan_singh.png",
  },
  {
    name: "Prof. G. Ranga Rao",
    role: "Guest Speaker",
    affiliation: "Department of Chemistry, IIT Madras",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/prof_g_ranga_rao.jpg",
  },
  {
    name: "Prof. Bineesha Payattati",
    role: "Environmental Scientist & Speaker",
    affiliation: "Material Recycling Association of India (MRAI)",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/prof_bineesha_payattati.png",
  },
  {
    name: "Prof. R. K. Mishra",
    role: "Technical Advisor",
    affiliation: "Department of Electrical Engineering, IIT BHU",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/prof_rk_mishra.png",
  },
  {
    name: "Prof. Santosh Ansumali",
    role: "Speaker & Scientific Advisor",
    affiliation: "Jawaharlal Nehru Centre for Advanced Scientific Research (JNCASR)",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/prof_santosh_ansumali.png",
  },
  {
    name: "Dr. Preetam Singh",
    role: "Technical Advisor",
    affiliation: "Department of Ceramic Engineering, IIT BHU",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/dr_preetam_singh.png",
  },
  {
    name: "Dr. Harish Kumar",
    role: "Keynote Scientist",
    affiliation: "Scientist G, DMSRDE Kanpur, DRDO",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/dr_harish_kumar.jpg",
  },
  {
    name: "Dr. Atul Kumar",
    role: "Technical Advisor",
    affiliation: "Department of Electronics Engineering, IIT BHU",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/dr_atul_kumar.png",
  },
  {
    name: "Dr. Ashish Bhatnagar",
    role: "Academic Advisor",
    affiliation: "Department of Physics, JIIT Noida",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/dr_ashish_bhatnagar.png",
  },
  {
    name: "Dr. Yogesh Kumar",
    role: "Technical Advisor",
    affiliation: "Department of Mechanical Engineering, NIT Patna",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/dr_yogesh_kumar.jpg",
  },
  {
    name: "Manu Kamboj",
    role: "Youth Mentor & Motivational Speaker",
    affiliation: "National Youth Awardee, Government of India",
    category: "advisory",
    image: "/sociothon/patrons_and_speakers/manu_kamboj.png",
  },
];

export const CONVENERS: CommitteeMember[] = [
  {
    name: "Dr. Koushik Guha Biswas",
    role: "Convener",
    affiliation: "Dean, Student Affairs, RGIPT",
    category: "convener",
    image: "/sociothon/patrons_and_speakers/dr_koushik_guha_biswas.jpg",
  },
  {
    name: "Dr. Arvind Singh",
    role: "Convener",
    affiliation: "Dept. of Chemical & Biochemical Eng., RGIPT",
    category: "convener",
    image: "/sociothon/patrons_and_speakers/dr_arvind_singh.png",
  },
  {
    name: "Dr. Vijay Kumar Singh",
    role: "Co-Convener & Organising Secretary",
    affiliation: "Dept. of Electrical & Electronics Eng., RGIPT",
    category: "convener",
    image: "/sociothon/patrons_and_speakers/dr_vijay_kumar_singh.jpg",
  },
  {
    name: "Dr. Malaya Kumar Sahoo",
    role: "Co-Convener & Treasurer",
    affiliation: "Dept. of Energy & Human Sciences, RGIPT",
    category: "convener",
    image: "/sociothon/patrons_and_speakers/dr_malaya_kumar_sahoo.png",
  },
  {
    name: "Dr. Sajal Agarwal",
    role: "Co-Convener (SOCI-O-THON)",
    affiliation: "Dept. of Electrical & Electronics Eng., RGIPT",
    category: "convener",
    image: "/sociothon/patrons_and_speakers/dr_sajal_agarwal.png",
  },
  {
    name: "Dr. Amey N. Agharkar",
    role: "Co-Convener (NIRMAAN)",
    affiliation: "Dept. of Mechanical Eng., RGIPT",
    category: "convener",
    image: "/sociothon/patrons_and_speakers/dr_amey_agharkar.png",
  },
];

export const ZONAL_COORDINATORS: CommitteeMember[] = [
  {
    name: "Dr. Saras Prakash",
    role: "Zonal Coordinator",
    affiliation: "KNIPSS Sultanpur",
    category: "zonal",
  },
  {
    name: "Mr. Pravesh Narayan Singh",
    role: "Zonal Coordinator",
    affiliation: "FGIET Raebareli",
    category: "zonal",
  },
  {
    name: "Mr. Anoop Kumar Singh",
    role: "Zonal Co-Coordinator",
    affiliation: "Assistant Professor, SMS Lucknow",
    category: "zonal",
  },
];

export const STUDENT_COORDINATORS: CommitteeMember[] = [
  {
    name: "Mr. Gaurav Srivastava",
    role: "Secretary, Social Services Council",
    affiliation: "Social Services Council (ARPAN), RGIPT",
    category: "student",
    email: "secysocialservice@rgipt.ac.in",
    phone: "+91 91207 74202",
  },
  {
    name: "Mr. Rudransh Mishra",
    role: "Joint Secretary",
    affiliation: "RGIPT Jais",
    category: "student",
    email: "24cs3043@rgipt.ac.in",
    phone: "+91 63076 06696",
  },
  {
    name: "Ms. Sonal",
    role: "Joint Secretary",
    affiliation: "RGIPT Jais",
    category: "student",
    email: "24mc3049@rgipt.ac.in",
    phone: "+91 70428 86792",
  },
  {
    name: "Ms. Maittri Tripathi",
    role: "Coordinator (SOCI-O-THON)",
    affiliation: "RGIPT Jais",
    category: "student",
    email: "24mc3027@rgipt.ac.in",
    phone: "+91 79760 34702",
  },
  {
    name: "Mr. Vaibhav",
    role: "Coordinator (SOCI-O-THON)",
    affiliation: "RGIPT Jais",
    category: "student",
    email: "24mc3059@rgipt.ac.in",
    phone: "+91 88140 92519",
  },
  {
    name: "Ms. Khushi Jatolia",
    role: "Coordinator (NIRMAAN)",
    affiliation: "RGIPT Jais",
    category: "student",
    email: "24it3028@rgipt.ac.in",
    phone: "+91 63800 94014",
  },
  {
    name: "Ms. Omika Singh",
    role: "Coordinator (NIRMAAN)",
    affiliation: "RGIPT Jais",
    category: "student",
    email: "24pp3005@rgipt.ac.in",
    phone: "+91 89500 84550",
  },
  {
    name: "Mr. Ojas Pandey",
    role: "Coordinator (NIRMAAN)",
    affiliation: "RGIPT Jais",
    category: "student",
    email: "24re3009@rgipt.ac.in",
    phone: "+91 63925 84586",
  },
  {
    name: "Mr. Shubhendra Singh",
    role: "Coordinator (NIRMAAN)",
    affiliation: "RGIPT Jais",
    category: "student",
    email: "24re3011@rgipt.ac.in",
    phone: "+91 93897 90113",
  },
];

export const NEARBY_DESTINATIONS: Destination[] = [
  {
    city: "Ayodhya",
    tagline: "The Sacred City of Ram Mandir & Saryu Ghats",
    distance: "~120 km from campus",
    mapsUrl: "https://www.google.com/maps/search/Ayodhya",
    highlights: [
      "Shri Ram Janmabhoomi Mandir",
      "Hanuman Garhi & Kanak Bhavan",
      "Saryu River evening aarti",
      "Spiritual heritage architecture",
    ],
    images: [
      "/sociothon/nearby_destinations/ayodhya_1.jpg",
      "/sociothon/nearby_destinations/ayodhya_2.jpg",
      "/sociothon/nearby_destinations/ayodhya_3.jpg",
      "/sociothon/nearby_destinations/ayodhya_4.jpg",
    ],
  },
  {
    city: "Varanasi (Kashi)",
    tagline: "The Oldest Living Spiritual Capital of the World",
    distance: "~190 km from campus",
    mapsUrl: "https://www.google.com/maps/search/Varanasi",
    highlights: [
      "Kashi Vishwanath Corridor",
      "Mesmerizing Dashashwamedh Ganga Aarti",
      "Sublime boat ride across ancient ghats",
      "Sarnath Buddhist pilgrimage site",
    ],
    images: [
      "/sociothon/nearby_destinations/varanasi_1.jpg",
      "/sociothon/nearby_destinations/varanasi_2.jpg",
      "/sociothon/nearby_destinations/varanasi_3.jpg",
      "/sociothon/nearby_destinations/varanasi_4.jpg",
    ],
  },
  {
    city: "Prayagraj",
    tagline: "The Holy Confluence of Ganga, Yamuna & Saraswati",
    distance: "~100 km from campus",
    mapsUrl: "https://www.google.com/maps/search/Prayagraj",
    highlights: [
      "Triveni Sangam confluence",
      "Historic Allahabad Fort & Akshaya Vat",
      "Anand Bhavan & Swaraj Bhavan",
      "Prayagraj civil lines & culture",
    ],
    images: [
      "/sociothon/nearby_destinations/prayagraj_1.jpg",
      "/sociothon/nearby_destinations/prayagraj_2.jpg",
      "/sociothon/nearby_destinations/prayagraj_3.jpg",
      "/sociothon/nearby_destinations/prayagraj_4.jpg",
    ],
  },
  {
    city: "Lucknow",
    tagline: "City of Nawabs, Awadhi Architecture & Gastronomy",
    distance: "~110 km from campus",
    mapsUrl: "https://www.google.com/maps/search/Lucknow",
    highlights: [
      "Bara Imambara & Bhool Bhulaiya",
      "Rumi Darwaza & Chhota Imambara",
      "World-famous Tunday Kebabs & Awadhi cuisine",
      "Chikan embroidery shopping in Hazratganj",
    ],
    images: [
      "/sociothon/nearby_destinations/lucknow_1.jpg",
      "/sociothon/nearby_destinations/lucknow_2.jpg",
      "/sociothon/nearby_destinations/lucknow_3.jpg",
      "/sociothon/nearby_destinations/lucknow_4.jpg",
    ],
  },
];
