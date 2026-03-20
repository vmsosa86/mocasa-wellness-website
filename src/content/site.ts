export const siteContent = {
  brand: {
    name: "Mocasa Wellness Center",
    tagline: "Aesthetic medicine and wellness care in Miami",
    phoneDisplay: "(786) 534-8535",
    phoneHref: "tel:+17865348535",
    bookingHref:
      "https://booksy.com/en-us/184062_mocasa-wellness-center_medical-spa_15946_miami",
    logoUrl:
      "https://mocasawc.com/wp-content/uploads/2021/10/cropped-Mocasa-Wellness-Center-logo-1-1.png",
    address: "330 SW 27th Ave, Suite 506, Miami, FL 33135",
  },
  hero: {
    eyebrow: "Miami wellness, aesthetics, and skin renewal",
    title: "A cleaner, more modern Mocasa site built in the same brand colors patients already know.",
    body: "This rebuild keeps the existing Mocasa identity while improving clarity, trust, mobile usability, and the path from homepage visit to booked consultation.",
    stats: [
      { value: "10 min", label: "from Miami International Airport" },
      { value: "Bilingual", label: "English and Spanish friendly" },
      { value: "1 brand", label: "for injectables, skin, body, and wellness" },
    ],
  },
  highlights: [
    "Clear service organization instead of duplicated pages",
    "Designed for mobile booking and local SEO",
    "Built to grow into a CMS-backed website",
  ],
  services: [
    {
      name: "Injectables",
      description:
        "Neuromodulators, dermal fillers, lip enhancement, and facial balancing presented with cleaner copy and stronger treatment-specific calls to action.",
      items: ["Botox", "Dysport", "Xeomin", "Juvederm", "Restylane"],
    },
    {
      name: "Skin Treatments",
      description:
        "Facials, HydraFacial, chemical peels, microneedling, and resurfacing services grouped into a more understandable treatment journey.",
      items: ["HydraFacial", "Microneedling", "Chemical Peels", "IPL", "Venus Viva"],
    },
    {
      name: "Body and Wellness",
      description:
        "Weight management, body contouring, IV vitamin infusions, BHRT, and wellness treatments framed around outcomes rather than scattered pages.",
      items: ["Semaglutide", "Body Contouring", "Venus Legacy", "IV Therapy", "BHRT"],
    },
  ],
  experience: [
    {
      title: "Same brand, cleaner presentation",
      body: "The refreshed direction keeps the current logo and color palette, but removes the visual clutter that makes the live site feel older.",
    },
    {
      title: "Editing-ready architecture",
      body: "The site starts with local structured content and can move into Sanity cleanly, so frequent service edits do not require redesigning templates.",
    },
    {
      title: "Conversion-first layout",
      body: "Every major section supports a booking action, phone call, or consultation request instead of burying the user in repeated paragraphs.",
    },
  ],
  process: [
    {
      step: "01",
      title: "Discover the service",
      body: "Visitors can quickly understand what Mocasa offers without clicking through duplicated or confusing pages.",
    },
    {
      step: "02",
      title: "Build trust",
      body: "A cleaner brand story, provider context, and treatment framing helps the site feel more medical and less templated.",
    },
    {
      step: "03",
      title: "Book faster",
      body: "Persistent contact actions and structured service blocks make it easier to convert high-intent traffic from search and social.",
    },
  ],
  featuredPrograms: [
    {
      title: "Weight loss support",
      body: "Semaglutide and wellness-led support positioned as a dedicated program instead of an isolated text block.",
    },
    {
      title: "Facial rejuvenation",
      body: "Injectables and skin therapies grouped to help patients compare options and choose the right consultation.",
    },
    {
      title: "Skin correction",
      body: "Acne, acne scars, resurfacing, and pigment treatments organized around skin concerns rather than device names alone.",
    },
    {
      title: "Body contouring",
      body: "Venus-based body treatments and wellness services packaged in a format that makes pricing and outcomes easier to explain later.",
    },
  ],
  faqs: [
    {
      question: "Can this site be edited often without rebuilding everything?",
      answer:
        "Yes. The new project uses structured content from the start, so services, FAQs, featured programs, and future landing pages can move into Sanity without changing the frontend architecture.",
    },
    {
      question: "Why not keep everything in Webflow only?",
      answer:
        "Because the public site benefits from a more controlled frontend for speed, SEO, and brand quality. The editing layer can still become easy later through a CMS instead of a rigid page builder.",
    },
    {
      question: "Can the wellness center and hair transplant brand stay related but separate?",
      answer:
        "Yes. This project keeps Mocasa Wellness Center as its own site and lets the hair transplant property remain a separate brand experience with its own goals.",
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
