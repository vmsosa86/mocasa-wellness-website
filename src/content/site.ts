export const siteContent = {
  brand: {
    name: "Mocasa Wellness Center",
    tagline: "Mocasa, Tu Casa! Aesthetic medicine and wellness care in Miami",
    phoneDisplay: "(786) 534-8535",
    phoneHref: "tel:+17865348535",
    bookingHref:
      "https://booksy.com/en-us/860856_mocasa-wellness-center_aesthetic-medicine_15889_miami",
    logoUrl: "/Logo.png",
    address: "330 SW 27th Ave, Suite 506, Miami, FL 33135",
  },
  hero: {
    eyebrow: "Miami wellness, aesthetics, and skin renewal",
    title: "Med Spa Treatments in Miami, FL",
    body: "Mocasa Wellness Center is a state-of-the-art med spa led by a talented team of certified surgeons and nurse practitioners. We believe your cosmetic treatments should be painless, convenient, and simple.",
    stats: [
      { value: "10 min", label: "from Miami International Airport" },
      { value: "Bilingual", label: "English and Spanish friendly" },
      { value: "1 brand", label: "for injectables, skin, body, and wellness" },
    ],
  },
  trustBar: [
    "Booksy booking flow",
    "Miami location",
    "Injectables, skin, body, and wellness",
    "English and Spanish support",
  ],
  highlights: [
    "Expert aesthetic techniques to enhance your natural beauty",
    "Customized care plans designed for your unique goals",
    "State-of-the-art medical treatments and holistic wellness",
  ],
  visualShowcase: {
    title: "Compassionate care from our physicians and nurse practitioners.",
    body: "We provide extended consultations where you can discuss all your cosmetic goals and concerns. Each treatment plan is individually created for you.",
  },
  services: [
    {
      name: "Injectables & Threads",
      icon: "/icons/icon_injectables.png",
      description:
        "We carry a wide range of injectable treatments and thread lifts to address your cosmetic concerns. Neuromodulators (Botox, Dysport) soften frown lines, while dermal fillers (Juvederm, Restylane, Radiesse, Sculptra) restore volume and reverse the effects of age. We also offer advanced treatments like PDO Threads, PRF Plasma Gel, and Kybella for expert facial contouring.",
      items: ["Botox & Neurotoxins", "Dermal Fillers", "Lip Fillers", "Jawline Contouring", "Kybella", "PDO Thread Lift", "Sculptra & Radiesse", "PRF Plasma Gel", "Hyperhidrosis Treatment"],
    },
    {
      name: "Skin & Laser Treatments",
      icon: "/icons/icon_skin.png",
      description:
        "Customized aesthetic therapies based on your unique profile to reverse the signs of aging and restore a glowing complexion. We offer comprehensive skin resurfacing, microneedling, and highly effective IPL laser therapies for acne and pigmentation, as well as advanced laser hair removal and Fibroblast Plasma Pen treatments.",
      items: ["HydraFacial", "Microneedling + PRP", "IPL Laser Therapy", "Chemical Peels", "Laser Hair Removal", "Venus Viva Resurfacing", "Dermaplaning", "Fibroblast Plasma Pen"],
    },
    {
      name: "Body & Medical Wellness",
      icon: "/icons/icon_body.png",
      description:
        "Restore your overall wellness from the inside out and enhance your natural figure. Our comprehensive weight loss programs (Semaglutide, Tirzepatide, Retatrutide) pair with advanced body contouring (Venus Legacy). We also provide Bioidentical Hormone Replacement, optimized IV Vitamin Therapy, and specialized therapies like PRP Hair Restoration.",
      items: ["Medical Weight Loss", "Venus Legacy Contouring", "IV Vitamin Therapy", "Hormone Replacement (HRT)", "PRP Hair Restoration", "Iron IV", "Sclerotherapy", "Nutrafol Treatments"],
    },
  ],
  experience: [
    {
      title: "State-of-the-Art Facility",
      body: "Our clinic is equipped with the latest medical technology to ensure your treatments are safe, comfortable, and highly effective from start to finish.",
    },
    {
      title: "Certified Experts",
      body: "Receive compassionate care from our talented team of certified surgeons and nurse practitioners, each extensively trained in aesthetic medicine.",
    },
    {
      title: "Tailored to You",
      body: "We understand that every patient is unique. We take the time to create customized treatment plans based on your specific cosmetic goals and medical history.",
    },
  ],
  process: [
    {
      step: "01",
      title: "Personalized Consultation",
      body: "Our physicians listen patiently, review your medical history, and recommend the ideal treatments for your specific cosmetic goals.",
    },
    {
      step: "02",
      title: "Expert Treatment",
      body: "Receive compassionate, state-of-the-art care from our certified surgeons and nurse practitioners in a safe, comfortable environment.",
    },
    {
      step: "03",
      title: "Lasting Results",
      body: "We focus on simple, convenient treatments with no major side effects or complications, helping you look and feel your absolute best.",
    },
  ],
  featuredPrograms: [
    {
      title: "Weight loss support",
      body: "Comprehensive plans starting with Semaglutide and Tirzepatide, customized for your body's needs.",
    },
    {
      title: "Facial rejuvenation",
      body: "Combining the latest dermal fillers and neurotoxins to smooth lines and restore youthful volume.",
    },
    {
      title: "Skin correction",
      body: "Advanced treatments for acne, pigmentation, and overall skin texture, featuring Microneedling and IPL.",
    },
    {
      title: "Body contouring",
      body: "Non-invasive Venus Legacy body treatments to tighten skin and reduce localized fat.",
    },
  ],
  testimonials: [
    {
      quote:
        "Mocasa Wellness Center has truly transformed my skin! The staff is so knowledgeable and they always recommend exactly what my face needs. I wouldn't trust anyone else.",
      author: "Verified Patient - Miami, FL",
    },
    {
      quote:
        "I was nervous about my first time getting Botox, but the nurse practitioner here made me feel completely at home. The results are subtle and beautiful.",
      author: "Verified Patient - Miami, FL",
    },
    {
      quote:
        "I've been coming to Mocasa for over a year for my facials and IV therapy. It really feels like 'Mocasa, Tu Casa'. The environment here is incredibly welcoming.",
      author: "Verified Patient - Miami, FL",
    },
  ],
  faqs: [
    {
      question: "How do I know which treatment is right for me?",
      answer:
        "During your first visit, our certified professionals will conduct a comprehensive consultation to understand your goals and recommend a customized aesthetic or wellness plan.",
    },
    {
      question: "Are your aesthetic treatments safe?",
      answer:
        "Absolutely. Mocasa Wellness Center is led by highly trained medical professionals and utilizes state-of-the-art, FDA-cleared technology to ensure both safety and optimal results.",
    },
    {
      question: "Do you offer consultations before booking a service?",
      answer:
        "Yes, we strongly encourage consultations. It gives us the opportunity to evaluate your specific needs and create a confident roadmap tailored entirely to you.",
    },
  ],
} as const;

export const aboutContent = {
  hero: {
    eyebrow: "About Mocasa",
    title: "Wellness, aesthetics, and clinical research presented with more clarity.",
    body: "The live About page contains valuable team and research information, but it is crowded and inconsistent. This version starts separating the brand story, providers, and clinical research into clearer sections.",
  },
  highlights: [
    "Separates the brand story from long raw resume-style text",
    "Keeps the clinical research angle without letting it overwhelm the page",
    "Creates a cleaner base for provider photos, bios, and credentials",
  ],
  overview:
    "Mocasa Wellness Center presents itself as both a wellness and aesthetics destination and a clinical research facility. The rebuilt About page should keep both identities visible, while making them easier to understand for a first-time visitor. Instead of one long mixed page, the new structure introduces the practice, highlights the provider team, and explains research participation in a more organized way.",
  pillars: [
    {
      title: "Patient-centered wellness",
      body: "The main public-facing story should focus on aesthetic care, wellness services, and a more polished in-person experience for patients in Miami.",
    },
    {
      title: "Medical credibility",
      body: "Provider credentials, certifications, and years of experience should support trust without turning the page into a long CV dump.",
    },
    {
      title: "Clinical research capability",
      body: "Research is part of the brand and should remain visible, but likely belongs in a dedicated section or secondary page for better clarity.",
    },
  ],
  team: [
    {
      name: "Lisbeth Sanchez",
      role: "President, CRC, RPT",
      summary:
        "Founder of Mocasa Wellness Center with clinical research experience and Good Clinical Practice certification, positioned on the live site as part of the leadership team behind the center’s medical and research operations.",
    },
    {
      name: "Dr. Armando Perez",
      role: "Medical Director, MD",
      summary:
        "Medical director with decades of medical experience and extensive clinical research background, including anti-aging medicine and aesthetic-related certifications referenced on the live site.",
    },
    {
      name: "Jesse Z. Shaw",
      role: "DO",
      summary:
        "Orthopedic surgeon with pain-management-related experience and research credentials, included on the current site as part of the physician team supporting Mocasa.",
    },
    {
      name: "Felix M. Ramirez",
      role: "DO",
      summary:
        "Osteopathic physician specializing in pain management and anesthesiology, represented on the current site as part of Mocasa’s broader medical and research network.",
    },
    {
      name: "Lisandy Aleman",
      role: "ARNP",
      summary:
        "Nurse practitioner listed with orthopedic, pain management, family medicine, and research-related credentials on the current About page.",
    },
    {
      name: "Dayami Venereo",
      role: "Board-Certified FNP, ARNP",
      summary:
        "Cosmetic nurse practitioner presented on the live site with aesthetic treatment experience including injectables, laser-based procedures, facial rejuvenation, and related patient care.",
    },
    {
      name: "Jessika Sosa",
      role: "CRC, RN",
      summary:
        "Clinical research coordinator and registered nurse featured on the current site as part of the research operations and patient care support team.",
    },
    {
      name: "Yolanda Abreu",
      role: "Esthetician And Laser Technician",
      summary:
        "Licensed esthetician and laser technician focused on skincare services and personalized facial treatments, positioned on the current site as part of the aesthetic side of the brand.",
    },
  ],
  researchIntro:
    "The live About page emphasizes Mocasa’s role as a clinical research facility supporting the medical device, biotechnology, and pharmaceutical industries. That can remain part of the brand narrative, but it should be presented with cleaner copy and a dedicated content strategy.",
  researchPoints: [
    "Use a separate research section to explain participation, certifications, and study capability in a way that does not distract from core med spa conversion paths.",
    "Keep research credibility visible through certifications and physician qualifications, but edit raw CV language into shorter, web-friendly summaries.",
    "If research remains important strategically, it likely deserves its own landing page linked from About rather than occupying most of the About page itself.",
  ],
} as const;

export const sanityCollections = [
  "siteSettings",
  "service",
  "program",
  "faq",
] as const;

export const fullMenu = [
  {
    category: "Other Services",
    items: [
      { name: "Nutrafol", price: "$79.00", duration: "30min" },
      { name: "Skin single bottle", price: "$44.00", duration: "30min" },
      { name: "Shampoo", price: "$100.00", duration: "30min" },
      { name: "DHT Inhibitor HAIR 3 months supply", price: "$88.00", duration: "30min" },
      { name: "Shampoo & Conditioner", price: "$79.00", duration: "30min" },
      { name: "Hair single bottle", price: "$69.00", duration: "30min" },
      { name: "Hair Serum for Women & Men", price: "$258.00", duration: "30min" },
      { name: "Hair pack with serum", price: "$209.00", duration: "30min" },
      { name: "Hair pack", price: "$40.00", duration: "30min" },
      { name: "DHT Inhibitor HAIR one month supply", price: "$44.00", duration: "30min" },
      { name: "Conditioner", price: "$59.00", duration: "30min" },
      { name: "Collagen infusion", price: "$209.00", duration: "30min" },
      { name: "Earlobe Hole Repair", price: "Varies", duration: "30min" },
      { name: "Earlobe Hole Suture follow up", price: "$350.00", duration: "40min" },
      { name: "Earlobe hole repair with Sutures (one Ear)", price: "$600.00", duration: "40min" },
      { name: "Earlobe hole repair with Dermal Fillers", price: "$650.00", duration: "1h" },
      { name: "Sebaceous cyst removal", price: "$400.00", duration: "45min" },
      { name: "One Sebaceous cyst", price: "$700.00", duration: "1h" },
      { name: "Sclerotherapy", price: "$350.00", duration: "30min" },
      { name: "Kenalog", price: "$50.00", duration: "30min" },
      { name: "Beard transplant evaluation", price: "Free", duration: "30min" },
      { name: "Iron IV Infusion", price: "$300.00", duration: "50min" },
    ]
  },
  {
    category: "Body Contouring",
    items: [
      { name: "Radiofrequency (Venus Versa)", price: "$400.00", duration: "30min" },
      { name: "Package of 6 Treatments", price: "$75.00", duration: "30min" },
      { name: "VENUS LEGACY (Radiofrequency)", price: "$300.00", duration: "10min" },
      { name: "Radio Frequency Neck package 8 session", price: "$45.00", duration: "10min" },
      { name: "Radio Frequency Neck 1 session", price: "$450.00", duration: "20min" },
      { name: "Radio Frequency Full Face package 8 session", price: "$75.00", duration: "20min" },
      { name: "Radio Frequency Full Face 1 session", price: "$750.00", duration: "30min" },
      { name: "VENUS LEGACY Corporal package 8 sessions", price: "$100.00", duration: "30min" },
    ]
  },
  {
    category: "Dermal Fillers",
    items: [
      { name: "Lip Fillers", price: "$350.00", duration: "30min" },
      { name: "Half syringe (0.5ML)", price: "$650.00", duration: "1h" },
      { name: "Nasolabial Folds", price: "$350.00", duration: "30min" },
      { name: "Half syringe", price: "$600.00", duration: "40min" },
      { name: "Tear Trough Filler", price: "$650.00", duration: "45min" },
      { name: "Cheek Fillers", price: "$600.00", duration: "45min" },
      { name: "Jawline contouring with Dermal Fillers", price: "$650.00", duration: "1h" },
      { name: "Hylenex Filler Reversal Treatments", price: "$400.00", duration: "30min" },
      { name: "Radiesse Filler", price: "$650.00", duration: "45min" },
      { name: "Rhinoplasty/Rinoplastia with filler", price: "$650.00", duration: "50min" },
      { name: "Lips Filler (half syringe)", price: "$350.00", duration: "45min" },
      { name: "Chin Filler", price: "$600.00", duration: "40min" },
      { name: "Skinvive Filler", price: "$550.00", duration: "40min" },
      { name: "Butt Lift with Radiesse", price: "$3,000.00", duration: "45min" },
      { name: "10 Syringes", price: "$4,450.00", duration: "1h" },
      { name: "16 Syringes", price: "$5,500.00", duration: "1h 30min" },
      { name: "Sculptra Vial", price: "$700.00", duration: "1h" },
      { name: "Dermal Fillers: Follow up", price: "Free", duration: "30min" },
    ]
  },
  {
    category: "Facial Treatments",
    items: [
      { name: "Dermaplaning Facial", price: "$375.00", duration: "1h 15min" },
      { name: "Package of 3 Treatments", price: "$125.00", duration: "1h 15min" },
      { name: "Microdermabrasion Facial", price: "$300.00", duration: "1h 15min" },
      { name: "Hydrafacial", price: "$150.00", duration: "1h 15min" },
      { name: "1 Treatment", price: "$400.00", duration: "1h 15min" },
      { name: "Microneedling Facial", price: "$400.00", duration: "1h 15min" },
      { name: "Chemical Peel", price: "$200.00", duration: "1h" },
      { name: "Smart TCA Peel", price: "$150.00", duration: "1h" },
      { name: "Pigment Balancing Peel", price: "$150.00", duration: "1h" },
      { name: "Micropeel", price: "$150.00", duration: "1h" },
      { name: "Regular Facial", price: "$90.00", duration: "1h" },
      { name: "BackFacial", price: "$200.00", duration: "2h" },
      { name: "Half Back", price: "$300.00", duration: "2h 30min" },
      { name: "Booty or Butt Facial", price: "$250.00", duration: "2h" },
      { name: "Facial & PRP Treatment", price: "$350.00", duration: "1h 30min" },
    ]
  },
  {
    category: "Fibroblast Plasma Pen Treatment",
    items: [
      { name: "Fibroblast Plasma Skin Tightening", price: "$350.00", duration: "1h" },
      { name: "Medium Area", price: "$250.00", duration: "1h" },
      { name: "Small Area", price: "$450.00", duration: "1h 30min" },
    ]
  },
  {
    category: "Hormone Replacement Therapy",
    items: [
      { name: "Women: BioIdentical Hormone Replacement Therapy", price: "$350.00", duration: "40min" },
      { name: "New Patients", price: "$375.00", duration: "40min" },
      { name: "Loyal Patients", price: "$400.00", duration: "40min" },
      { name: "Men: BioIdentical Hormone Replacement Therapy", price: "$800.00", duration: "40min" },
      { name: "Bioidentical Hormone Replacement Therapy follow up", price: "Free", duration: "30min" },
    ]
  },
  {
    category: "IPL Laser Treatments",
    items: [
      { name: "Photofacial Treatment with IPL", price: "$300.00", duration: "40min" },
      { name: "1 Treatment", price: "$750.00", duration: "40min" },
      { name: "Acne Treatment with IPL", price: "$1,000.00", duration: "40min" },
      { name: "Package of 6 Treatments", price: "$200.00", duration: "40min" },
    ]
  },
  {
    category: "IV Therapy",
    items: [
      { name: "IV Vitamin Therapy", price: "$180.00", duration: "1h" },
      { name: "Inner Beauty", price: "$150.00", duration: "1h" },
      { name: "Immunity", price: "$160.00", duration: "1h" },
      { name: "Brainstorm", price: "$250.00", duration: "1h" },
      { name: "Mocasa’s Cocktail", price: "$170.00", duration: "1h" },
      { name: "Myer's Cocktail", price: "$170.00", duration: "1h" },
      { name: "NAD IV", price: "$390.00", duration: "2h" },
    ]
  },
  {
    category: "Kybella",
    items: [
      { name: "Kybella - Double Chin Treatment", price: "$450.00", duration: "30min" },
      { name: "1 Vial", price: "$850.00", duration: "50min" },
    ]
  },
  {
    category: "Laser Hair Removal",
    items: [
      { name: "Laser Hair Removal- (Small Areas/Areas Pequeñas)", price: "$35.00", duration: "30min" },
      { name: "Laser Hair Removal -Medium Areas/Areas Medianas", price: "$45.00", duration: "30min" },
      { name: "Laser Hair Removal - Large Areas/Areas Grandes", price: "$60.00", duration: "30min" },
      { name: "Laser Hair Removal - Extra-Large Areas", price: "$85.00", duration: "30min" },
      { name: "Laser Hair Removal - Full Body/Cuerpo Entero", price: "$150.00", duration: "2h" },
      { name: "Laser Hair Removal/ Promotion Package", price: "$100.00", duration: "45min" },
      { name: "Neurotoxin Injections/Botox", price: "$350.00", duration: "30min" },
      { name: "Neurotoxin Injections/Baby Botox", price: "$250.00", duration: "30min" },
      { name: "1 area", price: "$400.00", duration: "30min" },
      { name: "2 areas", price: "$500.00", duration: "45min" },
      { name: "Neurotoxin Injections Follow Up", price: "Free", duration: "30min" },
      { name: "Botox for Excessive Sweat (Hyperhidrosis)", price: "$650.00", duration: "45min" },
      { name: "Axillary hyperhidrosis", price: "$650.00", duration: "45min" },
      { name: "Palmar hyperhidrosis", price: "$650.00", duration: "45min" },
      { name: "Temporomandibular Joint Disorder (TMJ)", price: "$400.00", duration: "40min" },
      { name: "Trapezius muscle pain", price: "$900.00", duration: "45min" },
      { name: "Lip Flip (Botox Treatment)", price: "$150.00", duration: "30min" },
      { name: "Botox Treatment – Per Unit", price: "$8.50", duration: "30min" },
    ]
  },
  {
    category: "PDO Threads",
    items: [
      { name: "PDO Thread Lift", price: "$150.00", duration: "1h" },
      { name: "PDO Smooth", price: "$750.00", duration: "30min" },
      { name: "Special package of 50 smooth threads", price: "$25.00", duration: "40min" },
      { name: "per smooth thread", price: "$499.00", duration: "45min" },
      { name: "PDO Thread Follow Up", price: "Free", duration: "30min" },
    ]
  },
  {
    category: "PRP (Platelet Rich Plasma) Treatment",
    items: [
      { name: "PRP Skin Rejuvenation", price: "$750.00", duration: "30min" },
      { name: "3 sesions of PRP with Mesoterapia", price: "$250.00", duration: "30min" },
      { name: "1 sesion of PRP", price: "$350.00", duration: "30min" },
      { name: "1 session of PRP with Mesoterapia", price: "$550.00", duration: "30min" },
      { name: "3 sessions PRP", price: "$300.00", duration: "30min" },
      { name: "PRP for Hair Restoration", price: "$550.00", duration: "30min" },
      { name: "3 sessions", price: "$250.00", duration: "30min" },
    ]
  },
  {
    category: "Skin Resurfacing Treatment",
    items: [
      { name: "Skin Resurfacing with Venus Viva MD", price: "$625.00", duration: "40min" },
      { name: "Package of 3 sessions", price: "$250.00", duration: "40min" },
    ]
  },
  {
    category: "Weight Loss Programs",
    items: [
      { name: "Semaglutide Weight Loss Program", price: "$750.00", duration: "30min" },
      { name: "3 Month Package", price: "$500.00", duration: "30min" },
      { name: "2 Month Package", price: "$500.00", duration: "30min" },
      { name: "Month 6 treatment", price: "$450.00", duration: "30min" },
      { name: "Month 5 treatment", price: "$400.00", duration: "30min" },
      { name: "Month 4 treatment", price: "$350.00", duration: "30min" },
      { name: "Month 3 treatment", price: "$300.00", duration: "30min" },
      { name: "Month 2 treatment", price: "$250.00", duration: "40min" },
      { name: "Phentermine Weight Loss Program", price: "$200.00", duration: "30min" },
      { name: "Tirzepatide weight loss program", price: "$100.00", duration: "30min" },
      { name: "1st month/Single injection", price: "$500.00", duration: "30min" },
      { name: "3rd month/Single injection", price: "$400.00", duration: "30min" },
      { name: "4th month/Single injection", price: "$150.00", duration: "30min" },
      { name: "2nd month/Single injection", price: "$350.00", duration: "30min" },
      { name: "Telehealth Tirzepatide Consultation", price: "Varies", duration: "30min" },
      { name: "Tirzepatide 5 month treatment", price: "$550.00", duration: "30min" },
      { name: "Tirzepatide 6 month treatment", price: "$600.00", duration: "30min" },
      { name: "Tirzepatide 2 month package", price: "$600.00", duration: "30min" },
      { name: "Retatrutide Weight Loss Program", price: "$300.00", duration: "30min" },
    ]
  },
  {
    category: "PRF TREATMENT",
    items: [
      { name: "Relleno natural creado a partir del propio plasma del paciente para restaurar volumen, mejorar la calidad de la piel y suavizar líneas.", price: "$650.00", duration: "30min" },
    ]
  },
  {
    category: "Mesotheraphy",
    items: [
      { name: "Mesotherapy", price: "$750.00", duration: "30min" },
      { name: "Mesotherapy 6 sessions", price: "$400.00", duration: "30min" },
      { name: "Mesotherapy 3 sessions", price: "$150.00", duration: "30min" },
      { name: "Per session", price: "$300.00", duration: "30min" },
      { name: "Salmon DNA", price: "$750.00", duration: "30min" },
      { name: "Option 1", price: "$750.00", duration: "30min" },
    ]
  },
  {
    category: "Hair Transplant",
    items: [
      { name: "Hair Transplant Consultation", price: "Free", duration: "30min" },
      { name: "Hair Transplant Procedure", price: "Varies", duration: "8h" },
      { name: "Hair Transplant Follow up", price: "Varies", duration: "30min" },
      { name: "Beard Transplant procedure", price: "Free", duration: "30min" },
      { name: "Bear Transplant follow up", price: "Varies", duration: "8h" },
    ]
  },
  {
    category: "Skin Care Products",
    items: [
      { name: "SkinCeuticals Products", price: "Varies", duration: "30min" },
    ]
  },
  {
    category: "Wellness Injections",
    items: [
      { name: "Vitamins injections", price: "$35.00", duration: "15min" },
      { name: "Glutathione one single injection", price: "$120.00", duration: "15min" },
      { name: "Biotin Package of 5", price: "$30.00", duration: "15min" },
      { name: "Biotin one single injection", price: "$120.00", duration: "15min" },
      { name: "Vitamin B12 package of 5", price: "$30.00", duration: "15min" },
      { name: "El propósito de la L-Carnitina es darle un impulso adicional a su rutina de ejercicios. Ayuda a preservar el músculo magro mientras lo ayuda a quemar grasa y aumenta su metabolismo.", price: "$150.00", duration: "30min" },
      { name: "L-Carnitine Package of 5", price: "$210.00", duration: "30min" },
      { name: "L-Carnitine Package of 10", price: "$30.00", duration: "30min" },
      { name: "El propósito de nuestras inyecciones de Lipotroic y Vitamina B12 es mejorar los niveles de energía, estimular el metabolismo y ayudar a quemar grasa.", price: "$35.00", duration: "30min" },
      { name: "Lipo one single injection", price: "$210.00", duration: "30min" },
      { name: "Lipo Package of 10", price: "$150.00", duration: "30min" },
      { name: "NAD+ Injection", price: "$480.00", duration: "30min" },
      { name: "NAD+ Injections (8-Shot Package)", price: "$280.00", duration: "30min" },
      { name: "NAD+ Injections (4-Shot Package)", price: "$680.00", duration: "30min" },
      { name: "NAD+ Injections (12-Shot Package)", price: "$80.00", duration: "30min" },
      { name: "Glow Peptide Skin Booster", price: "$80.00", duration: "30min" },
      { name: "Glow Single Treatment", price: "$480.00", duration: "30min" },
      { name: "Glow package of 8", price: "$280.00", duration: "30min" },
      { name: "GHK-Cu Peptide Injection", price: "$480.00", duration: "30min" },
      { name: "Package of 8", price: "$280.00", duration: "30min" },
      { name: "Package of 4", price: "$80.00", duration: "30min" },
      { name: "Lip Fillers", price: "$350.00", duration: "30min" },
      { name: "Half syringe (0.5ML)", price: "$650.00", duration: "1h" },
      { name: "Neurotoxin Injections/Botox", price: "$350.00", duration: "30min" },
      { name: "Neurotoxin Injections/Baby Botox", price: "$250.00", duration: "30min" },
      { name: "1 area", price: "$400.00", duration: "30min" },
      { name: "2 areas", price: "$500.00", duration: "45min" },
      { name: "Tirzepatide weight loss program", price: "$100.00", duration: "30min" },
      { name: "1st month/Single injection", price: "$500.00", duration: "30min" },
      { name: "Month 4 treatment", price: "$200.00", duration: "30min" },
      { name: "3rd month/Single injection", price: "$400.00", duration: "30min" },
      { name: "Month 3 treatment", price: "$250.00", duration: "30min" },
      { name: "4th month/Single injection", price: "$150.00", duration: "30min" },
      { name: "2nd month/Single injection", price: "$350.00", duration: "30min" },
      { name: "Month 2 treatment", price: "$300.00", duration: "30min" },
      { name: "Nutrafol", price: "$79.00", duration: "30min" },
      { name: "Skin single bottle", price: "$44.00", duration: "30min" },
      { name: "Shampoo", price: "$100.00", duration: "30min" },
      { name: "DHT Inhibitor HAIR 3 months supply", price: "$88.00", duration: "30min" },
      { name: "Shampoo & Conditioner", price: "$79.00", duration: "30min" },
      { name: "Hair single bottle", price: "$69.00", duration: "30min" },
      { name: "Hair Serum for Women & Men", price: "$258.00", duration: "30min" },
      { name: "Hair pack with serum", price: "$209.00", duration: "30min" },
      { name: "Hair pack", price: "$40.00", duration: "30min" },
      { name: "DHT Inhibitor HAIR one month supply", price: "$44.00", duration: "30min" },
      { name: "Conditioner", price: "$59.00", duration: "30min" },
      { name: "Collagen infusion", price: "$209.00", duration: "30min" },
      { name: "Earlobe Hole Repair", price: "Varies", duration: "30min" },
      { name: "Earlobe Hole Suture follow up", price: "$350.00", duration: "40min" },
      { name: "Earlobe hole repair with Sutures (one Ear)", price: "$600.00", duration: "40min" },
      { name: "Earlobe hole repair with Dermal Fillers", price: "$650.00", duration: "1h" },
      { name: "Sebaceous cyst removal", price: "$400.00", duration: "45min" },
      { name: "One Sebaceous cyst", price: "$700.00", duration: "1h" },
      { name: "Sclerotherapy", price: "$350.00", duration: "30min" },
      { name: "Kenalog", price: "$50.00", duration: "30min" },
      { name: "Beard transplant evaluation", price: "Free", duration: "30min" },
      { name: "Iron IV Infusion", price: "$300.00", duration: "50min" },
      { name: "Radiofrequency (Venus Versa)", price: "$400.00", duration: "30min" },
      { name: "Package of 6 Treatments", price: "$75.00", duration: "30min" },
      { name: "VENUS LEGACY (Radiofrequency)", price: "$300.00", duration: "10min" },
      { name: "Radio Frequency Neck package 8 session", price: "$45.00", duration: "10min" },
      { name: "Radio Frequency Neck 1 session", price: "$450.00", duration: "20min" },
      { name: "Radio Frequency Full Face package 8 session", price: "$75.00", duration: "20min" },
      { name: "Radio Frequency Full Face 1 session", price: "$750.00", duration: "30min" },
      { name: "VENUS LEGACY Corporal package 8 sessions", price: "$100.00", duration: "30min" },
      { name: "Nasolabial Folds", price: "$350.00", duration: "30min" },
      { name: "Half syringe", price: "$600.00", duration: "40min" },
      { name: "Tear Trough Filler", price: "$650.00", duration: "45min" },
      { name: "Cheek Fillers", price: "$600.00", duration: "45min" },
      { name: "Dermal Fillers: Follow up", price: "Free", duration: "30min" },
      { name: "Jawline contouring with Dermal Fillers", price: "$650.00", duration: "1h" },
      { name: "Hylenex Filler Reversal Treatments", price: "$400.00", duration: "30min" },
      { name: "Radiesse Filler", price: "$650.00", duration: "45min" },
      { name: "Rhinoplasty/Rinoplastia with filler", price: "$650.00", duration: "50min" },
      { name: "Lips Filler (half syringe)", price: "$350.00", duration: "45min" },
      { name: "Chin Filler", price: "$600.00", duration: "40min" },
      { name: "Skinvive Filler", price: "$550.00", duration: "40min" },
      { name: "Butt Lift with Radiesse", price: "$3,000.00", duration: "45min" },
      { name: "10 Syringes", price: "$4,450.00", duration: "1h" },
      { name: "16 Syringes", price: "$5,500.00", duration: "1h 30min" },
      { name: "Sculptra Vial", price: "$700.00", duration: "1h" },
      { name: "Dermaplaning Facial", price: "$375.00", duration: "1h 15min" },
      { name: "Package of 3 Treatments", price: "$125.00", duration: "1h 15min" },
      { name: "Microdermabrasion Facial", price: "$300.00", duration: "1h 15min" },
      { name: "Hydrafacial", price: "$150.00", duration: "1h 15min" },
      { name: "1 Treatment", price: "$400.00", duration: "1h 15min" },
      { name: "Microneedling Facial", price: "$400.00", duration: "1h 15min" },
      { name: "Chemical Peel", price: "$200.00", duration: "1h" },
      { name: "Smart TCA Peel", price: "$150.00", duration: "1h" },
      { name: "Pigment Balancing Peel", price: "$150.00", duration: "1h" },
      { name: "Micropeel", price: "$150.00", duration: "1h" },
      { name: "Regular Facial", price: "$90.00", duration: "1h" },
      { name: "BackFacial", price: "$200.00", duration: "2h" },
      { name: "Half Back", price: "$300.00", duration: "2h 30min" },
      { name: "Booty or Butt Facial", price: "$250.00", duration: "2h" },
      { name: "Facial & PRP Treatment", price: "$350.00", duration: "1h 30min" },
      { name: "Fibroblast Plasma Skin Tightening", price: "$350.00", duration: "1h" },
      { name: "Medium Area", price: "$250.00", duration: "1h" },
      { name: "Small Area", price: "$450.00", duration: "1h 30min" },
      { name: "Women: BioIdentical Hormone Replacement Therapy", price: "$350.00", duration: "40min" },
      { name: "New Patients", price: "$375.00", duration: "40min" },
      { name: "Loyal Patients", price: "$400.00", duration: "40min" },
      { name: "Men: BioIdentical Hormone Replacement Therapy", price: "$800.00", duration: "40min" },
      { name: "Bioidentical Hormone Replacement Therapy follow up", price: "Free", duration: "30min" },
      { name: "Photofacial Treatment with IPL", price: "$300.00", duration: "40min" },
      { name: "Acne Treatment with IPL", price: "$1,000.00", duration: "40min" },
      { name: "IV Vitamin Therapy", price: "$180.00", duration: "1h" },
      { name: "Inner Beauty", price: "$150.00", duration: "1h" },
      { name: "Immunity", price: "$160.00", duration: "1h" },
      { name: "Brainstorm", price: "$250.00", duration: "1h" },
      { name: "Mocasa’s Cocktail", price: "$170.00", duration: "1h" },
      { name: "Myer's Cocktail", price: "$170.00", duration: "1h" },
      { name: "NAD IV", price: "$390.00", duration: "2h" },
      { name: "Kybella - Double Chin Treatment", price: "$450.00", duration: "30min" },
      { name: "1 Vial", price: "$850.00", duration: "50min" },
      { name: "Laser Hair Removal- (Small Areas/Areas Pequeñas)", price: "$35.00", duration: "30min" },
      { name: "Laser Hair Removal -Medium Areas/Areas Medianas", price: "$45.00", duration: "30min" },
      { name: "Laser Hair Removal - Large Areas/Areas Grandes", price: "$60.00", duration: "30min" },
      { name: "Laser Hair Removal - Extra-Large Areas", price: "$85.00", duration: "30min" },
      { name: "Laser Hair Removal - Full Body/Cuerpo Entero", price: "$150.00", duration: "2h" },
      { name: "Laser Hair Removal/ Promotion Package", price: "$100.00", duration: "45min" },
      { name: "Neurotoxin Injections Follow Up", price: "Free", duration: "30min" },
      { name: "Botox for Excessive Sweat (Hyperhidrosis)", price: "$650.00", duration: "45min" },
      { name: "Axillary hyperhidrosis", price: "$650.00", duration: "45min" },
      { name: "Palmar hyperhidrosis", price: "$650.00", duration: "45min" },
      { name: "Temporomandibular Joint Disorder (TMJ)", price: "$400.00", duration: "40min" },
      { name: "Trapezius muscle pain", price: "$900.00", duration: "45min" },
      { name: "Lip Flip (Botox Treatment)", price: "$150.00", duration: "30min" },
      { name: "Botox Treatment – Per Unit", price: "$8.50", duration: "30min" },
      { name: "PDO Thread Lift", price: "$150.00", duration: "1h" },
      { name: "PDO Smooth", price: "$750.00", duration: "30min" },
      { name: "Special package of 50 smooth threads", price: "$25.00", duration: "40min" },
      { name: "per smooth thread", price: "$499.00", duration: "45min" },
      { name: "PDO Thread Follow Up", price: "Free", duration: "30min" },
      { name: "PRP Skin Rejuvenation", price: "$750.00", duration: "30min" },
      { name: "3 sesions of PRP with Mesoterapia", price: "$250.00", duration: "30min" },
      { name: "1 sesion of PRP", price: "$350.00", duration: "30min" },
      { name: "1 session of PRP with Mesoterapia", price: "$550.00", duration: "30min" },
      { name: "3 sessions PRP", price: "$300.00", duration: "30min" },
      { name: "PRP for Hair Restoration", price: "$550.00", duration: "30min" },
      { name: "3 sessions", price: "$250.00", duration: "30min" },
      { name: "Skin Resurfacing with Venus Viva MD", price: "$625.00", duration: "40min" },
      { name: "Package of 3 sessions", price: "$250.00", duration: "40min" },
      { name: "Semaglutide Weight Loss Program", price: "$750.00", duration: "30min" },
      { name: "3 Month Package", price: "$500.00", duration: "30min" },
      { name: "2 Month Package", price: "$500.00", duration: "30min" },
      { name: "Month 6 treatment", price: "$450.00", duration: "30min" },
      { name: "Month 5 treatment", price: "$400.00", duration: "30min" },
      { name: "Phentermine Weight Loss Program", price: "$200.00", duration: "30min" },
      { name: "Telehealth Tirzepatide Consultation", price: "Varies", duration: "30min" },
      { name: "Tirzepatide 5 month treatment", price: "$550.00", duration: "30min" },
      { name: "Tirzepatide 6 month treatment", price: "$600.00", duration: "30min" },
      { name: "Tirzepatide 2 month package", price: "$600.00", duration: "30min" },
      { name: "Retatrutide Weight Loss Program", price: "$300.00", duration: "30min" },
      { name: "Relleno natural creado a partir del propio plasma del paciente para restaurar volumen, mejorar la calidad de la piel y suavizar líneas.", price: "$650.00", duration: "30min" },
      { name: "Mesotherapy", price: "$750.00", duration: "30min" },
      { name: "Mesotherapy 6 sessions", price: "$400.00", duration: "30min" },
      { name: "Mesotherapy 3 sessions", price: "$150.00", duration: "30min" },
      { name: "Per session", price: "$300.00", duration: "30min" },
      { name: "Salmon DNA", price: "$750.00", duration: "30min" },
      { name: "Option 1", price: "$750.00", duration: "30min" },
      { name: "Hair Transplant Consultation", price: "Free", duration: "30min" },
      { name: "Hair Transplant Procedure", price: "Varies", duration: "8h" },
      { name: "Hair Transplant Follow up", price: "Varies", duration: "30min" },
      { name: "Beard Transplant procedure", price: "Free", duration: "30min" },
      { name: "Bear Transplant follow up", price: "Varies", duration: "8h" },
      { name: "SkinCeuticals Products", price: "Varies", duration: "30min" },
    ]
  },
];
