export const profileData = {
  // ============================================================
  // EDIT YOUR PERSONAL DETAILS & DESCRIPTIONS HERE
  // ============================================================
  personal: {
    firstName: "SOVANNPHOUM",
    lastName: "HUN",
    fullName: "SOVANNPHOUM HUN",
    location: "Phnom Penh, Cambodia",
    studyLine: "CS Year 3 · Business Admin Year 2",
    focusLine: "Backend APIs, FinTech & AI Security",
    heroPortraits: [
      {
        id: "flag",
        label: "NUS · CAMBODIA",
        switchLabel: "PORTRAIT 02",
        src: "./images/hero-flag-editorial.png",
        fullSrc: "./images/hero-flag.jpg",
        title: "Sovannphoum Hun — Regen Asia Summit, NUS Singapore",
        caption: "Representing Cambodia & Paragon International University at Regen Asia Summit, NUS (July 2025).",
        variant: "editorial",
      },
      {
        id: "evening",
        label: "PHNOM PENH",
        switchLabel: "CAMBODIA FLAG",
        src: "./images/front-photo-cutout.png",
        fullSrc: "./images/front-photo.jpg",
        title: "Sovannphoum Hun — Phnom Penh",
        caption: "Phnom Penh, Cambodia",
        variant: "bust",
      },
    ],
    telemetry: {
      currentlyTitle: "Intern, Digital & IT Development",
      currentlySub: "Cambodia Asia Bank (CAB) · IT Department",
      latestTitle: "CamHealth — Top 2 Winner",
      latestSub: "CamDX Hackathon · 48h Prototype, 2026",
      glance: [
        { value: "Top 2", label: "CamDX" },
        { value: "CAB", label: "Bank Intern" },
        { value: "NUS", label: "Singapore" },
      ],
    },
  },

  about: {
    eyebrow: "WHO I AM",
    eyebrowSub: "PHNOM PENH, CAMBODIA",
    paragraphs: [
      "I am a university student pursuing Year 3 in Computer Science and Year 2 in Business Administration, currently interning in Digital & IT Development at Cambodia Asia Bank (CAB).",
      "Passionate about bridging technology and business, I build reliable backend APIs, explore financial technology, and apply practical AI to cybersecurity, actively working with AI agents and LLMs.",
    ],
    facts: [
      { label: "STUDYING", value: "Computer Science (Y3) & Business Administration (Y2)" },
      { label: "BASED IN", value: "Phnom Penh, Cambodia" },
      { label: "INTERNING AT", value: "Cambodia Asia Bank (CAB) — Digital & IT Dev" },
      { label: "BUILDING WITH", value: "Spring Boot, Python, React, AI & Security" },
    ],
  },

  experience: {
    kicker: "WORK & INDUSTRY",
    kickerRight: "BANKING & FINTECH",
    organization: "CAMBODIA ASIA BANK (CAB)",
    role: "Intern, Digital & IT Development — IT Department",
    period: "2026 — PRESENT",
    location: "Phnom Penh",
    focus: "REST APIs & Bakong",
    description:
      "Interning in Digital & IT Development, building backend RESTful APIs while gaining hands-on experience with Cambodia's Bakong payment integration, system reliability, and financial software standards.",
    tags: ["RESTFUL APIS", "BAKONG INTEGRATION", "SYSTEM RELIABILITY", "FINTECH STANDARDS"],
    photo: {
      src: "./images/intern-cab.jpg",
      title: "Cambodia Asia Bank (CAB) — Digital & IT Development",
      caption: "IT Department · Cambodia Asia Bank (CAB)",
    },
  },

  achievements: {
    kicker: "COMPETITIONS",
    kickerRight: "HACKATHONS & AWARDS",
    badge: "TOP 2 WINNER",
    prize: "1,200,000 KHR",
    event: "CamDX Hackathon 2026",
    group: "Group 17",
    eyebrow: "CAMDX HACKATHON 2026",
    titleTop: "TOP 2 PLACE",
    titleSub: "PROJECT CAMHEALTH",
    projectName: "Digital Healthcare Ecosystem via CamDX",
    topic: "AI & Vibe Coding for Better Public Services",
    teamMembers: ["Hun Sovannphoum", "Heng Vattey"],
    description:
      "Transformed public healthcare challenges into 3 live prototypes in 48 hours using AI, Vibe Coding, CamDX APIs, and DataEF open data — connecting NSSF/IDPoor citizens, public hospitals, and the Ministry of Health.",
    meta: [
      { label: "ORGANIZER", value: "CamDX" },
      { label: "AWARD", value: "Top 2 · 1.2M KHR" },
      { label: "BUILD", value: "48 Hours · 2 Devs" },
    ],
    tags: ["HEALTHTECH", "CAMDX", "DATAEF", "AI & VIBE CODING", "SPRING BOOT"],
    portals: [
      {
        name: "CamHealth App",
        stack: "React Native · Expo",
        description: "Citizen app for NSSF hospitals, visit passes & Khmer AI.",
        url: "https://sovannphoumhun77-hub.github.io/CamHealth/",
      },
      {
        name: "MoH Portal",
        stack: "Angular · Charts",
        description: "Ministry dashboard for wait times, trends & audit logs.",
        url: "https://sovannphoumhun77-hub.github.io/camhealth-portal/",
      },
      {
        name: "Hospital Portal",
        stack: "Angular · RBAC",
        description: "Free clinic portal for visits, queues & referrals.",
        url: "https://sovannphoumhun77-hub.github.io/spirit-hospital-portal/",
      },
    ],
    problems: [
      { title: "Long Waiting", detail: "Paper check-in with no online booking or live queues." },
      { title: "Duplicate Costs", detail: "No shared records across hospitals; repeated lab tests." },
      { title: "Senior Care Gaps", detail: "Families cannot manage elderly visits or refills remotely." },
      { title: "Clinic Overload", detail: "Rural clinics lack software; manual duplicate NSSF entry." },
    ],
    features: [
      { num: "01", title: "Home Hub", detail: "Switch Myself / Mother / Child with EN/Khmer toggle." },
      { num: "02", title: "Hospital Map", detail: "Find nearby NSSF clinics and book in one tap." },
      { num: "03", title: "Visit Pass", detail: "0 KHR NSSF pass, exact room, doctor & referrals." },
      { num: "04", title: "CamHealth AI", detail: "Khmer/EN symptom Q&A, translation & clinic guide." },
      { num: "05", title: "Care Circle", detail: "Remote tracking for parents' visits & medicine refills." },
      { num: "06", title: "Records & Consent", detail: "9 health record categories with live CamDX access log." },
    ],
    targetUsers: [
      { group: "Citizens (NSSF / IDPoor)", detail: "Verify 0 KHR coverage and book visits ahead." },
      { group: "Seniors & Families", detail: "Large Khmer UI, voice queues & remote family care." },
      { group: "Public Hospitals", detail: "Free browser portal with consent-based doctor access." },
      { group: "Ministry of Health", detail: "Live national wait-time, disease & audit dashboard." },
    ],
    impacts: [
      { title: "Save Time", detail: "Ends full-day hospital lines with live check-in." },
      { title: "Save Money", detail: "Shared lab history stops duplicate test fees." },
      { title: "Support Seniors", detail: "Remote family refills and instant allergy alerts." },
      { title: "Rural Access", detail: "Zero-cost digital portal for rural health centers." },
    ],
    architecture: {
      apps: [
        { name: "Citizen Mobile App", tech: "React Native (Expo) · TS" },
        { name: "Hospital Portal", tech: "Angular · TypeScript" },
        { name: "MoH Portal", tech: "Angular · SVG Charts" },
      ],
      backend: {
        name: "Spring Boot REST API",
        tech: "Java · Spring Boot · H2 / JPA",
        role: "Central API gateway calling CamDX and ministry services.",
      },
      govApis: [
        { agency: "Ministry of Health (MoH)", endpoints: "/facilities · /appointments · /referrals" },
        { agency: "Ministry of Interior (MoI)", endpoints: "/people/{id} · /clinical-summaries" },
        { agency: "MLVT (NSSF) & MOP", endpoints: "/coverages · /payment-statuses" },
        { agency: "CamDX Verify & DataEF (MEF)", endpoints: "/signature-checks · /aqi & /weather" },
      ],
    },
    techStack: [
      "React Native",
      "Angular",
      "Java · Spring Boot",
      "REST API",
      "H2 / JPA",
      "CamDX & QR",
    ],
    photos: [
      {
        src: "./images/hackathon-2026-2.jpg",
        orientation: "portrait",
        title: "Top 2 Winner — 1,200,000 KHR",
        caption: "Awarded Top 2 (1,200,000 KHR) at CamDX Hackathon 2026 for Project CamHealth.",
      },
      {
        src: "./images/hackathon-2026-1.jpg",
        orientation: "landscape",
        title: "Live Stage Pitch — Group 17",
        caption: "Pitching our AI, CamDX & DataEF public healthcare prototype live to judges.",
      },
    ],
  },

  exchange: {
    kicker: "GLOBAL EXPOSURE",
    kickerRight: "SINGAPORE · JULY 2025",
    badge: "EXCHANGE REPRESENTATIVE",
    program: "REGEN ASIA SUMMIT",
    institution: "National University of Singapore (NUS)",
    tags: ["NUS SINGAPORE", "SUSTAINABILITY", "INNOVATION", "YOUTH LEADERS"],
    photos: [
      {
        src: "./images/singapore-exchange-1.jpg",
        title: "Regen Asia Summit at NUS",
        caption: "National University of Singapore · July 2025",
      },
      {
        src: "./images/singapore-exchange-2.jpg",
        title: "Regen Asia Summit — Delegates Group",
        caption: "National University of Singapore · July 2025",
      },
      {
        src: "./images/singapore-exchange-3.jpg",
        title: "Singapore — Marina Bay",
        caption: "Short Exchange Program · July 2025",
      },
    ],
  },

  skills: {
    kicker: "WHAT I WORK WITH",
    kickerRight: "5 AREAS · TECH, AI & BUSINESS",
    techPads: [
      {
        num: "01",
        code: "PROGRAMMING",
        title: "PROGRAMMING",
        subtitle: "Backend services and modern web interfaces.",
        accent: "cobalt",
        items: [
          { name: "Spring Boot", icon: "spring" },
          { name: "Python", icon: "python" },
          { name: "React", icon: "react" },
        ],
      },
      {
        num: "02",
        code: "MOBILE",
        title: "MOBILE APPS",
        subtitle: "Cross-platform and native iOS experiences.",
        accent: "cobalt",
        items: [
          { name: "React Native", icon: "react-native" },
          { name: "Swift", icon: "swift" },
        ],
      },
      {
        num: "03",
        code: "DATABASES",
        title: "DATABASES",
        subtitle: "Relational design, queries, and data integrity.",
        accent: "sky",
        items: [
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "SQL", icon: "sql" },
        ],
      },
      {
        num: "04",
        code: "AI & AGENTS",
        title: "AI & AGENTS",
        subtitle: "Building and shipping faster with AI workflows.",
        accent: "sky",
        items: [
          { name: "AI Agents", icon: "ai-agent" },
          { name: "AI Skills & Workflows", icon: "ai-workflow" },
          { name: "AI-Assisted Prototyping", icon: "ai-spark" },
        ],
      },
    ],
    businessPad: {
      num: "05",
      code: "BUSINESS & ECONOMICS",
      title: "BUSINESS & ECONOMICS",
      subtitle: "Year 2 Business Administration: thinking beyond code.",
      accent: "gold",
      items: [
        { name: "Fundamentals of Economics", icon: "economics" },
        { name: "Microeconomics", icon: "micro" },
        { name: "Macroeconomics", icon: "macro" },
        { name: "Business Management", icon: "management" },
        { name: "Accounting", icon: "accounting" },
      ],
    },
  },

  projectsResearch: {
    kicker: "BUILD & EXPLORE",
    kickerRight: "SOFTWARE & AI RESEARCH",
    items: [
      {
        num: "01",
        category: "AI RESEARCH · 2026",
        status: "IN PROGRESS",
        title: "CAMSHIELD AI",
        subtitle: "Private On-Premise AI Cybersecurity Copilot",
        description:
          "Researching a 100% offline 3-layer AI log guardian (rules, ML, local LLM) to detect 24/7 AI attacks for Cambodian banks and enterprises.",
        tags: ["AI SECURITY", "LOCAL LLM", "LOG MONITORING", "RESEARCH"],
        accent: "sky",
        image: "./images/camshield-preview.jpg?v=2",
        imageTitle: "CamShield AI — On-Premise Security Copilot Concept",
      },
      {
        num: "02",
        category: "PUBLIC SERVICE · TOP 2 CAMDX",
        status: "LIVE PROTOTYPE",
        title: "PROJECT CAMHEALTH",
        subtitle: "National Digital Healthcare Ecosystem",
        description:
          "3 live apps built in 48 hours connecting NSSF citizens, hospitals, and the Ministry of Health via CamDX and DataEF.",
        tags: ["SPRING BOOT", "REACT NATIVE", "ANGULAR", "CAMDX"],
        accent: "cobalt",
        image: "./images/camhealth-preview.jpg",
        imageFit: "contain",
        imageTitle: "Project CamHealth — Mobile App Screens",
        openCamHealthModal: true,
        liveUrl: "https://sovannphoumhun77-hub.github.io/CamHealth/",
      },
      {
        num: "03",
        category: "YEAR 1 CS · E-COMMERCE",
        status: "LIVE SITE",
        title: "ANGKOR PC SHOP",
        subtitle: "Computer & Laptop E-Commerce Storefront",
        description:
          "Year 1 CS web project built for selling computers, MacBooks, monitors, and gaming gear with live search, category filtering, and shopping cart.",
        tags: ["DJANGO", "HTML / CSS / JS", "SQLITE", "E-COMMERCE"],
        accent: "sky",
        image: "./images/angkor-pc-shop.jpg",
        imageTitle: "Angkor PC Shop — Live Front Page",
        liveUrl: "https://sovannphoumhun77-hub.github.io/angkor-pc-shop/",
        githubUrl: "https://github.com/sovannphoumhun77-hub/angkor-pc-shop",
      },
      {
        num: "04",
        category: "PRODUCTION SOFTWARE",
        status: "DEPLOYED",
        title: "JEWELRY SHOP POS",
        subtitle: "Custom Retail & Cashflow Management System",
        description:
          "Built a practical POS system for a family jewelry shop to track daily sales, expenses, cashflow, and transaction reports.",
        tags: ["POS SYSTEM", "SQL", "CASHFLOW", "REPORTING"],
        accent: "cobalt",
        image: "./images/jewelry-pos-preview.svg",
        imageTitle: "Jewelry Shop POS — Sales & Cashflow Dashboard",
      },
    ],
  },

  business: {
    kicker: "ENTREPRENEURSHIP",
    kickerRight: "VENTURES & OPERATIONS",
    items: [
      {
        code: "VENTURE 01",
        type: "FAMILY BUSINESS · RETAIL TECH",
        title: "FAMILY JEWELRY SHOP",
        description:
          "Digitized store operations with custom POS software covering sales, expenses, cashflow tracking, and reporting.",
        tags: ["RETAIL OPS", "POS SOFTWARE", "ACCOUNTING"],
      },
      {
        code: "VENTURE 02",
        type: "E-COMMERCE · YEAR 1",
        title: "ONLINE COMPUTER SALES",
        description:
          "Sold MacBooks and laptops online during Year 1, building real-world sales, pricing, and customer service skills.",
        tags: ["MACBOOK SALES", "E-COMMERCE", "CUSTOMER SERVICE"],
      },
    ],
  },

  contact: {
    headlineTop: "CONTACT",
    headlineBottom: "ME.",
    subtitle: "",
    links: [
      { label: "EMAIL", value: "sovannphoumhun77@gmail.com", href: "mailto:sovannphoumhun77@gmail.com" },
      { label: "GITHUB", value: "github.com/sovannphoumhun77-hub", href: "https://github.com/sovannphoumhun77-hub" },
      { label: "TELEGRAM", value: "@Sovannphoum_007", href: "https://t.me/Sovannphoum_007" },
      {
        label: "FACEBOOK",
        value: "Sovannphoum Hun",
        href: "https://www.facebook.com/share/1D5TXaHgPT/?mibextid=wwXIfr",
      },
    ],
  },
};
