// ─── Site Configuration ───
export const SITE_CONFIG = {
  name: "rzxyws.dev_v1.0",
  copyright: "©2026 RIZKY WAHYU S",
  tagline: "ENGINEERING_EXCELLENCE",
};

// ─── Navigation Links ───
export const NAV_LINKS = [
  { label: "About", href: "#hero", isActive: true },
  { label: "Projects", href: "#internal-projects", isActive: false },
  { label: "Experience", href: "#experience", isActive: false },
  { label: "Contact", href: "#contact", isActive: false },
];

// ─── Hero Content ───
export const HERO_CONTENT = {
  headlinePre: "Build",
  headlineHighlight: "Innovations",
  headlinePost: "People Love",
  description:
    "👋 Hello! I'm Rizky, an Engineering Leader and Mobile Apps Expert with 8+ years of experience crafting high-performance cross-platform applications and robust enterprise ecosystems. I specialize in orchestrating technical excellence to deliver impactful digital solutions.",
  ctaPrimary: "View Projects",
  ctaSecondary: "Get in Touch",
  sectionNumber: "01",
};

// ─── Tech Stack ───
export const TECH_STACK = [
  { name: "Flutter", icon: "devices", iconFill: true, colorClass: "bg-[#02569B] text-white" },
  { name: "React", icon: "code", iconFill: true, colorClass: "bg-[#61DAFB] text-black" },
  { name: "Node.js", icon: "terminal", iconFill: true, colorClass: "bg-[#FFCA28] text-black" },
  { name: "GCP & Firebase", icon: "cloud", iconFill: true, colorClass: "bg-[#FF9100] text-black" },
  { name: "IoT & BLE", icon: "bluetooth", iconFill: true, colorClass: "bg-[#0082FC] text-white" },
  { name: "Payment Gateway", icon: "payments", iconFill: true, colorClass: "bg-[#00C853] text-black" },
  { name: "SQL & NoSQL", icon: "database", iconFill: true, colorClass: "bg-[#336791] text-white" },
  { name: "Docker", icon: "directions_boat", iconFill: true, colorClass: "bg-[#2496ED] text-white" },
];


// ─── Experience Timeline ───
export const EXPERIENCE = [
  {
    period: "Feb 2024 — Sep 2026",
    role: "Senior Tech Lead",
    company: "BEJANA ID",
    companyUrl: "https://bejana.id",
    description: "Architected large-scale GCP and AWS infrastructure and integration systems for enterprise applications across aviation, healthcare, pharmacy, and mining. Helped win 4 major tech tenders across 3 quarters by designing and presenting system architectures, and reduced server infrastructure costs by 40% through Docker optimizations with the DevOps team.",
    isFirst: true,
  },
  {
    period: "Jan 2023 — Feb 2024",
    role: "Lead Software Engineer",
    company: "BEJANA ID",
    companyUrl: "https://bejana.id",
    description: "Directed multi-project development from concept to deployment, leading cross-functional Agile-Scrum teams with a 99% on-time delivery rate. Established code reviews via GitLab Merge Requests, resolved all penetration testing findings for airport system projects, and implemented integrations for 2 major banking partners.",
    isFirst: false,
  },
  {
    period: "Sep 2018 — Jan 2023",
    role: "Fullstack Software Engineer",
    company: "BEJANA ID",
    companyUrl: "https://bejana.id",
    description: "Built and maintained mobile applications with Flutter and React Native, and full-stack web applications with ASP.NET Core, Java Spring Boot, React, Laravel, and WordPress. Wrote complex SQL for PostgreSQL and MS SQL Server, and implemented system architectures on GCP and AWS.",
    isFirst: false,
  },
];


// ─── Social Links ───
export const SOCIAL_LINKS = [
  { label: "GITHUB", href: "https://github.com/rizkywahyus" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/rizky-wahyu-setiawan/" },
  { label: "INSTAGRAM", href: "https://instagram.com/rzxyws" },
];

// ─── Internal Projects ───
// Optional preview: put a 1280x800 image in public/projects/, then set `image` and `imageAlt`.
export const INTERNAL_PROJECTS = [
  {
    year: "2026",
    client: "Own Product",
    project: "Wilamen - Custom 3D-printed products store",
    tech: ["E-commerce", "Product Customizer", "Order Tracking", "Bilingual ID / EN"],
    role: "Owner & Developer",
    websiteUrl: "https://wilamen.com",
    image: "/projects/wilamen.webp",
    imageAlt: "Wilamen online store on desktop and mobile",
  },
  {
    year: "2026",
    client: "PT. Bejana Investidata Globalindo",
    project: "Stori Studio - Photo studio apps",
    tech: ["Flutter", "Sony PTP", "BLE Connection"],
    role: "Tech Lead",
    storeLinks: {
      android: "https://play.google.com/store/apps/details?id=id.stori.studio.customer&hl=id",
      ios: "https://apps.apple.com/id/app/stori-studio-gas-shoot/id6759705626",
    },
    websiteUrl: "https://storistudio.id",
    image: "/projects/stori-studio.webp",
    imageAlt: "Stori Studio website and mobile app home screen",
  },
  {
    year: "2026",
    client: "PT. Indonesia Comnet Plus (PT. Pertamina Patra Niaga)",
    project: "Pigging Monitoring System",
    tech: ["ReactJS", "ASP.NET", "Flutter", "MQTT"],
    role: "Tech Lead",
  },
  {
    year: "2025",
    client: "PT. Bejana Investidata Globalindo",
    project: "Dzikra - Islamic habit building apps",
    tech: ["Flutter", "Firebase", "Java Spring Boot"],
    role: "Tech Lead",
    image: "/projects/dzikra.webp",
    imageAlt: "Dzikra website and mobile app habit streak screen",
    storeLinks: {
      android: "https://play.google.com/store/apps/details?id=id.bigio.dzikra&hl=id",
      ios: "https://apps.apple.com/id/app/dzikra-quran-dzikir-habit/id1578710750",
    },
    websiteUrl: "https://dzikra.app",
  },
  {
    year: "2024",
    client: "PT. Gapura Angkasa",
    project: "JOUMPA - Airport assistance service system",
    tech: ["Flutter", "Firebase", "Java Spring Boot", "Doku Payment Gateway"],
    role: "Tech Lead",
    storeLinks: {
      android: "https://play.google.com/store/apps/details?id=id.bigio.gapura.joumpa&hl=id",
      ios: "https://apps.apple.com/id/app/joumpa-for-customer/id1600399708",
    },
    websiteUrl: "https://joumpa.com",
    image: "/projects/joumpa.webp",
    imageAlt: "JOUMPA booking website and mobile app welcome screen",
  },
  {
    year: "2023",
    client: "PT. Adaro Mining Technologies",
    project: "AWS - Adaro Water Solutions System",
    tech: ["Java Spring Boot", "ReactJS", "GCP", "Google BigQuery", "Google App Engine"],
    role: "Tech Lead"
  },
  {
    year: "2023",
    client: "PT. Bejana Investidata Globalindo",
    project: "Hifz - Qur'an memorizing apps",
    tech: ["Flutter", "Firebase", "ExpressJS"],
    role: "Tech Lead",
    image: "/projects/hifz.webp",
    imageAlt: "Hifz mobile app memorization and program screens",
    storeLinks: {
      android: "https://play.google.com/store/apps/details?id=id.bigio.dzikra.quran&hl=id",
      ios: "https://apps.apple.com/id/app/hifz-hafalan-quran-modern/id6477821048",
    },
  },
  {
    year: "2022",
    client: "PT. Bio Farma",
    project: "CTMS - Clinical Trial Monitoring System for Vaccines",
    tech: ["ExpressJS", "Docker", "Nginx"],
    role: "DevOps Engineer"
  },
  {
    year: "2021",
    client: "PT. Bio Farma",
    project: "TJSL - Corporate Social Responsibility (CSR) System",
    tech: ["ASP.NET", "ReactJS"],
    role: "Software Engineer"
  },
  {
    year: "2021",
    client: "PT. Bejana Investidata Globalindo",
    project: "Dzikra - Islamic habit building apps",
    tech: ["Flutter", "Firebase", "Java Spring Boot"],
    role: "Mobile Apps Engineer",
    storeLinks: {
      android: "https://play.google.com/store/apps/details?id=id.bigio.dzikra&hl=id",
      ios: "https://apps.apple.com/id/app/dzikra-quran-dzikir-habit/id1578710750",
    },
    websiteUrl: "https://dzikra.app",
  },
  {
    year: "2021",
    client: "Trans Media Group",
    project: "Trans FnB - F&B Retail System",
    tech: ["Flutter"],
    role: "Mobile Apps Engineer"
  },
  {
    year: "2020",
    client: "PT. Bio Farma",
    project: "Production Enterprise - Vaccine Production Support System",
    tech: ["ASP.NET"],
    role: "Software Engineer"
  },
  {
    year: "2020",
    client: "CV. Satria Pangan Prima",
    project: "Point Of Sales (POS) - Restaurant Cashier System",
    tech: ["CodeIgniter"],
    role: "Software Engineer"
  },
  {
    year: "2020",
    client: "CV. Satria Pangan Prima",
    project: "HR Payroll - Employee Payroll System",
    tech: ["Laravel"],
    role: "Software Engineer"
  },
  {
    year: "2020",
    client: "PT. Charoen Pokphand Indonesia Tbk.",
    project: "MOCA - Mobile Customer Acquisition",
    tech: ["Java"],
    role: "Software Engineer"
  },
  {
    year: "2019",
    client: "PT. Bio farma",
    project: "eCRF - Web-based Online Clinical Trial System",
    tech: ["ASP.NET"],
    role: "Software Engineer"
  },
  {
    year: "2019",
    client: "Bank BTN",
    project: "BTN Property - Property Trading Mobile App",
    tech: ["React Native"],
    role: "Mobile Apps Engineer"
  },
  {
    year: "2018",
    client: "Badan Pemeriksa Keuangan Republik Indonesia",
    project: "MELATI - IT Facility Complaint System for BPK RI",
    tech: ["ASP.NET"],
    role: "Software Engineer"
  }
];
