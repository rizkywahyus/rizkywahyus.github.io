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
// A tile lists every project whose `tech` has one of its `tags`. `id` picks the icon in TechStack.jsx.
export const TECH_STACK = [
  {
    id: "flutter",
    name: "Flutter",
    colorClass: "bg-[#02569B] text-white",
    tags: ["Flutter"],
    note: "Android and iOS apps, from first build to Google Play and App Store releases.",
  },
  {
    id: "react",
    name: "React",
    colorClass: "bg-[#61DAFB] text-black",
    tags: ["ReactJS", "React Native"],
    note: "Web dashboards and mobile apps, including interactive pipe network simulations with Leaflet Maps and SVG.",
  },
  {
    id: "node",
    name: "Node.js",
    colorClass: "bg-[#FFCA28] text-black",
    tags: ["ExpressJS"],
    note: "Backend services with ExpressJS.",
  },
  {
    id: "spring",
    name: "Java Spring Boot",
    colorClass: "bg-[#6DB33F] text-black",
    tags: ["Java Spring Boot"],
    note: "Backend microservices, such as airport assistance bookings with automated payment reconciliation.",
  },
  {
    id: "dotnet",
    name: "ASP.NET",
    colorClass: "bg-[#512BD4] text-white",
    tags: ["ASP.NET"],
    note: "Enterprise web systems for clinical trials, vaccine production, and public institutions.",
  },
  {
    id: "cloud",
    name: "GCP & Firebase",
    colorClass: "bg-[#FF9100] text-black",
    tags: ["Firebase", "GCP", "Google BigQuery", "Google App Engine"],
    note: "Cloud architecture on GCP with App Engine and BigQuery, plus Firebase for mobile apps.",
  },
  {
    id: "ble",
    name: "IoT & BLE",
    colorClass: "bg-[#0082FC] text-white",
    tags: ["BLE Connection", "MQTT", "IoT Water Meters"],
    note: "Device connections over BLE and MQTT, and daily data from hundreds of water-meter sensors.",
  },
  {
    id: "payment",
    name: "Payment Gateway",
    colorClass: "bg-[#00C853] text-black",
    tags: ["Doku Payment Gateway", "Midtrans Payment Gateway"],
    note: "DOKU and Midtrans, plus integrations for 2 major banking partners.",
  },
  {
    id: "database",
    name: "SQL & NoSQL",
    colorClass: "bg-[#336791] text-white",
    tags: ["PostgreSQL", "Google BigQuery"],
    note: "PostgreSQL, MS SQL Server, BigQuery, and Firestore.",
  },
  {
    id: "docker",
    name: "Docker",
    colorClass: "bg-[#2496ED] text-white",
    tags: ["Docker"],
    note: "Cut server infrastructure costs by 40% through Docker optimizations with the DevOps team.",
  },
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
// Private work has no screenshots: set `architecture` instead, layers from left to right. `link` labels the
// arrow to the next layer; `kind` is a key of LAYER_KINDS in InternalProjects.jsx. Keep it high-level, this is public.
export const INTERNAL_PROJECTS = [
  {
    year: "2026",
    client: "Own Product",
    project: "Wilamen - Custom 3D-printed products store",
    summary: "An online store for custom name clickers and Strava route cards. Customers design a product, check out, and track the order; each piece is 3D-printed and shipped across Indonesia.",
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
    summary: "Customers check open slots, book a photo studio session, and pay in the app. The studio side connects to its cameras over Sony PTP and BLE.",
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
    summary: "Follows pigging runs, the cleaning and inspection work done inside a pipeline, with live data on a web dashboard and a mobile app.",
    tech: ["ReactJS", "ASP.NET", "Flutter", "MQTT"],
    role: "Tech Lead",
    architecture: [
      { nodes: [{ kind: "sensor", name: "Pipeline sensors" }], link: "MQTT" },
      { nodes: [{ kind: "backend", name: "ASP.NET", note: "Receives and processes readings" }], link: "API" },
      { nodes: [{ kind: "web", name: "React dashboard" }, { kind: "mobile", name: "Flutter app" }] },
    ],
  },
  {
    year: "2025",
    client: "PT. Bejana Investidata Globalindo",
    project: "Dzikra - Islamic habit building apps",
    summary: "A daily companion for Muslims with Quran reading, dhikr, and habit tracking, plus in-app donations.",
    tech: ["Flutter", "Firebase", "Java Spring Boot", "PostgreSQL", "Midtrans Payment Gateway"],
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
    summary: "Travelers book airport services such as fast track, meet and greet, and lounge access. Payments are reconciled automatically.",
    tech: ["Flutter", "Firebase", "ReactJS", "Java Spring Boot", "PostgreSQL", "Doku Payment Gateway"],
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
    summary: "Monitors municipal water networks using daily data from hundreds of water-meter sensors, with an interactive map of the pipe network.",
    tech: ["Java Spring Boot", "ReactJS", "GCP", "Google BigQuery", "Google App Engine", "IoT Water Meters"],
    role: "Tech Lead",
    architecture: [
      { nodes: [{ kind: "sensor", name: "Water-meter sensors" }], link: "Daily data" },
      { nodes: [{ kind: "data", name: "Google BigQuery" }], link: "Queries" },
      { nodes: [{ kind: "backend", name: "Java Spring Boot", note: "Runs on Google App Engine" }], link: "API" },
      { nodes: [{ kind: "web", name: "React dashboard", note: "Leaflet Maps and SVG pipe network" }] },
    ],
  },
  {
    year: "2023",
    client: "PT. Bejana Investidata Globalindo",
    project: "Hifz - Qur'an memorizing apps",
    summary: "Helps busy people memorize the Quran in small sections, with listening, hidden-verse, and repetition exercises.",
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
    summary: "Monitors the progress of vaccine clinical trials. I took care of the containers and the reverse proxy it runs on.",
    tech: ["ExpressJS", "Docker", "Nginx"],
    role: "DevOps Engineer",
    architecture: [
      { nodes: [{ kind: "web", name: "Web client" }], link: "HTTPS" },
      { nodes: [{ kind: "proxy", name: "Nginx", note: "Reverse proxy" }] },
      { nodes: [{ kind: "backend", name: "ExpressJS API", note: "Runs in Docker" }] },
      { nodes: [{ kind: "database", name: "Database" }] },
    ],
  },
  {
    year: "2021",
    client: "PT. Bio Farma",
    project: "TJSL - Corporate Social Responsibility (CSR) System",
    summary: "Manages Bio Farma's social and environmental responsibility programs in one web system.",
    tech: ["ASP.NET", "ReactJS"],
    role: "Software Engineer",
    architecture: [
      { nodes: [{ kind: "web", name: "React app" }], link: "API" },
      { nodes: [{ kind: "backend", name: "ASP.NET" }] },
      { nodes: [{ kind: "database", name: "SQL database" }] },
    ],
  },
  {
    year: "2021",
    client: "PT. Bejana Investidata Globalindo",
    project: "Dzikra - Islamic habit building apps",
    summary: "The same app four years earlier, when I worked on its Flutter code as a mobile engineer.",
    tech: ["Flutter", "Firebase", "Java Spring Boot"],
    role: "Mobile Apps Engineer",
    storeLinks: {
      android: "https://play.google.com/store/apps/details?id=id.bigio.dzikra&hl=id",
      ios: "https://apps.apple.com/id/app/dzikra-quran-dzikir-habit/id1578710750",
    },
    websiteUrl: "https://dzikra.app",
    image: "/projects/dzikra.webp",
    imageAlt: "Dzikra website and app",
  },
  {
    year: "2021",
    client: "Trans Media Group",
    project: "Trans FnB - F&B Retail System",
    summary: "A mobile retail app for Trans Media Group's food and beverage business.",
    tech: ["Flutter"],
    role: "Mobile Apps Engineer",
    architecture: [
      { nodes: [{ kind: "mobile", name: "Flutter app" }], link: "API" },
      { nodes: [{ kind: "backend", name: "Retail backend" }] },
      { nodes: [{ kind: "database", name: "Database" }] },
    ],
  },
  {
    year: "2020",
    client: "PT. Bio Farma",
    project: "Production Enterprise - Vaccine Production Support System",
    summary: "Supports vaccine production planning. I built the simulation that estimates production dates and the batch production features.",
    tech: ["ASP.NET"],
    role: "Software Engineer",
    architecture: [
      { nodes: [{ kind: "web", name: "Web app" }] },
      { nodes: [{ kind: "backend", name: "ASP.NET", note: "Date simulation and batch production" }] },
      { nodes: [{ kind: "database", name: "SQL database" }] },
    ],
  },
  {
    year: "2020",
    client: "CV. Satria Pangan Prima",
    project: "Point Of Sales (POS) - Restaurant Cashier System",
    summary: "A web-based cashier system for restaurants.",
    tech: ["CodeIgniter"],
    role: "Software Engineer",
    architecture: [
      { nodes: [{ kind: "web", name: "Cashier screen" }] },
      { nodes: [{ kind: "backend", name: "CodeIgniter" }] },
      { nodes: [{ kind: "database", name: "SQL database" }] },
    ],
  },
  {
    year: "2020",
    client: "CV. Satria Pangan Prima",
    project: "HR Payroll - Employee Payroll System",
    summary: "Calculates employee pay and keeps the payroll records.",
    tech: ["Laravel"],
    role: "Software Engineer",
    architecture: [
      { nodes: [{ kind: "web", name: "HR admin pages" }] },
      { nodes: [{ kind: "backend", name: "Laravel", note: "Payroll calculation" }] },
      { nodes: [{ kind: "database", name: "SQL database" }] },
    ],
  },
  {
    year: "2020",
    client: "PT. Charoen Pokphand Indonesia Tbk.",
    project: "MOCA - Mobile Customer Acquisition",
    summary: "Supports the sales side in signing up new customers from a mobile device.",
    tech: ["Java"],
    role: "Software Engineer",
    architecture: [
      { nodes: [{ kind: "mobile", name: "Mobile app" }], link: "API" },
      { nodes: [{ kind: "backend", name: "Java backend" }] },
      { nodes: [{ kind: "database", name: "Database" }] },
    ],
  },
  {
    year: "2019",
    client: "PT. Bio Farma",
    project: "eCRF - Web-based Online Clinical Trial System",
    summary: "Moves clinical trial case report forms from paper to the web. I built the form builder and the way form structures and answers are stored.",
    tech: ["ASP.NET"],
    role: "Software Engineer",
    architecture: [
      { nodes: [{ kind: "web", name: "Form builder and forms", note: "Razor views" }] },
      { nodes: [{ kind: "backend", name: "ASP.NET", note: ".NET Framework" }], link: "JSON" },
      { nodes: [{ kind: "database", name: "Microsoft SQL Server", note: "Form structures and answers" }] },
    ],
  },
  {
    year: "2019",
    client: "Bank BTN",
    project: "BTN Property - Property Trading Mobile App",
    summary: "A mobile app from Bank BTN for buying and selling property.",
    tech: ["React Native"],
    role: "Mobile Apps Engineer",
    architecture: [
      { nodes: [{ kind: "mobile", name: "React Native app" }], link: "API" },
      { nodes: [{ kind: "backend", name: "Property backend" }] },
      { nodes: [{ kind: "database", name: "Database" }] },
    ],
  },
  {
    year: "2018",
    client: "Badan Pemeriksa Keuangan Republik Indonesia",
    project: "MELATI - IT Facility Complaint System for BPK RI",
    summary: "BPK RI staff use it to report problems with IT facilities.",
    tech: ["ASP.NET"],
    role: "Software Engineer",
    architecture: [
      { nodes: [{ kind: "web", name: "Complaint pages" }] },
      { nodes: [{ kind: "backend", name: "ASP.NET" }] },
      { nodes: [{ kind: "database", name: "SQL database" }] },
    ],
  }
];
