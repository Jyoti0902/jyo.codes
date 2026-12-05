// ---------------------------------------------------------------------------
// All portfolio content lives here. Update this file to change copy, projects,
// links or skills — the components only handle layout and behaviour.
// ---------------------------------------------------------------------------

// GitHub Pages serves project sites from a sub-path, so files in `public/` are
// only reachable behind the build-time base path. `asset()` prefixes a public
// path with it; on a root domain the prefix is empty and nothing changes.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string) {
  return `${basePath}${path}`;
}

export const site = {
  name: "Jyoti",
  domain: "jyo.codes",
  // Absolute URL of the deployed site — set by the deploy workflow.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://jyo.codes",
  role: "Full-Stack Developer",
  location: "Mohali, Punjab, India",
  email: "jyotibrar0927@gmail.com",
  linkedin: "https://linkedin.com/in/jyoti-8b7464242",
  resume: asset("/Jyoti_Full_Stack_Developer_Resume.pdf"),
  resumeFilename: "Jyoti_Full_Stack_Developer_Resume.pdf",
  available: true,

  focus: ["Full-stack products", "Reliable APIs", "Cloud delivery"],

  title: "Jyoti — Full-Stack Developer",
  description:
    "Full-Stack Developer with 2.5+ years of experience building production-ready web applications, responsive interfaces and reliable APIs.",

  hero: {
    status: "Open to full-time roles",
    eyebrow: "Full-Stack Developer",
    heading: "I turn complex workflows into simple web products.",
    headingLead: "I turn complex workflows into",
    headingAccent: "simple web products.",
    subheading:
      "I’m Jyoti, a Full-Stack Developer with 2.5+ years of experience shipping production apps with React, Node.js, Express.js and PostgreSQL — across CRM, healthcare, events and restaurant management.",
    primaryCta: "Explore my work",
    secondaryCta: "Get in touch",
  },

  nav: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  stats: [
    {
      value: 2.5,
      decimals: 1,
      suffix: "+",
      unit: "yrs",
      label: "Experience shipping production software",
    },
  ],

  marquee: [
    "React.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Tailwind CSS",
    "SWR",
    "TanStack Query",
    "Socket.IO",
    "AWS",
    "Docker",
    "GitHub Actions",
  ],

  projects: [
    {
      slug: "dialysisongo",
      index: "01",
      title: "DialysisOnGo",
      category: "Healthcare booking",
      client: "Global",
      ownership: "Frontend & API integration",
      description:
        "A healthcare booking platform that helps patients and travellers find vetted dialysis clinics across India, check real-time chair availability and book sessions with no booking fees.",
      contribution: [
        "Collaborated with a cross-functional team on a healthcare booking platform for patients and travellers.",
        "Built responsive, multilingual interfaces with React and TypeScript.",
        "Integrated APIs across patient, clinic and admin workflows.",
      ],
      stack: ["React.js", "TypeScript", "PostgreSQL"],
      href: "https://dialysisongo.com/",
      images: [
        "/projects/dialysisongo/01.jpg",
        "/projects/dialysisongo/02.jpg",
        "/projects/dialysisongo/03.jpg",
      ],
      preview: "booking",
      tone: "mint",
      featured: true,
    },
    {
      slug: "sunnyhomes-crm",
      index: "02",
      title: "Sunny Homes Builders CRM",
      category: "Real-estate CRM",
      client: "Australia",
      ownership: "Frontend ownership",
      status: "Current project",
      description:
        "A custom CRM for an Australian home builder — lead opportunities, jobs, WHS, forms and reporting in one workspace, with per-lead activity timelines and document checklists.",
      contribution: [
        "Played a major role in the CRM frontend, independently implementing most business modules.",
        "Built reusable React components, dynamic forms, dashboards and lead/property workflows.",
        "Integrated .NET APIs with SWR for data fetching, synchronisation and form submissions.",
      ],
      stack: ["React.js", ".NET", "SQL", "SWR"],
      href: "https://crm.sunnyhomes.com.au/",
      images: [
        "/projects/sunnyhomes/01.jpg",
        "/projects/sunnyhomes/02.jpg",
        "/projects/sunnyhomes/03.jpg",
      ],
      preview: "crm",
      tone: "lime",
      featured: false,
    },
    {
      slug: "tracevenue",
      index: "03",
      title: "TraceVenue",
      category: "Event platform",
      client: "Multi-tenant B2B2C",
      ownership: "Full-stack contributor",
      description:
        "A multi-tenant B2B2C venue booking platform where planners discover venues, request and compare quotations, and manage contracts — with real-time booking sync across customers, venue admins and super admins.",
      contribution: [
        "Contributed to a multi-role event-planning and venue-booking platform.",
        "Built booking, quotation, vendor and contract workflows through RESTful APIs.",
        "Implemented real-time updates with Socket.IO, plus JWT authentication and RBAC.",
      ],
      stack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.IO",
        "AWS",
      ],
      href: "https://tracevenue.com/",
      images: [
        "/projects/tracevenue/01.jpg",
        "/projects/tracevenue/02.jpg",
        "/projects/tracevenue/03.jpg",
      ],
      preview: "venue",
      tone: "mint",
      featured: false,
    },
    {
      slug: "vitalwatch365",
      index: "04",
      title: "VitalWatch 365",
      category: "Digital healthcare",
      client: "United States",
      ownership: "Frontend & API integration",
      description:
        "A remote patient monitoring platform combining personalised care plans, virtual physical therapy and connected care workflows for patients and clinicians across the US.",
      contribution: [
        "Contributed to a digital healthcare platform focused on remote patient monitoring.",
        "Integrated APIs and managed application state across care workflows.",
        "Built reusable UI components and responsive healthcare interfaces.",
      ],
      stack: ["React.js", ".NET", "SQL", "REST APIs"],
      href: "https://vitalwatch365.com/",
      images: [
        "/projects/vitalwatch/01.jpg",
        "/projects/vitalwatch/02.jpg",
        "/projects/vitalwatch/03.jpg",
      ],
      preview: "vitals",
      tone: "lime",
      featured: false,
    },
    {
      slug: "appy-saude",
      index: "05",
      title: "Appy Saúde",
      category: "Healthcare discovery",
      client: "Angola",
      ownership: "Frontend & API integration",
      description:
        "A healthcare marketplace for Angola — pharmaceutical products, supplements and wellness items, plus a searchable directory of pharmacies, clinics and hospitals.",
      contribution: [
        "Supported product browsing and category navigation.",
        "Implemented and maintained responsive UI components.",
        "Integrated APIs and improved application state management.",
      ],
      stack: ["React.js", ".NET", "SQL", "REST APIs"],
      href: "https://appysaude.co.ao/",
      images: [
        "/projects/appysaude/01.jpg",
        "/projects/appysaude/02.jpg",
        "/projects/appysaude/03.jpg",
      ],
      preview: "catalog",
      tone: "mint",
      featured: false,
    },
  ],

  experience: {
    company: "Sensation Software Solutions Pvt. Ltd.",
    role: "Software Engineer",
    type: "Full-time",
    period: "Jun 2024 — Present",
    location: "Mohali, Punjab",
    summary:
      "Building and maintaining production web applications for clients across CRM, event management, healthcare and restaurant-management — from reusable front-end systems to RESTful APIs and cloud deployments.",
    bullets: [
      "Develop and maintain production web applications with React.js, JavaScript, TypeScript, Node.js, Express.js and MongoDB.",
      "Build reusable React components, responsive interfaces, application forms and data-driven dashboards for client-facing business apps.",
      "Develop and integrate RESTful APIs, authentication and authorization workflows, application state, data validation and business logic.",
      "Integrate frontends with Node.js, Express.js and .NET backends, working with MongoDB and SQL-backed application data.",
      "Contribute to real-time functionality with Socket.IO and support deployment and configuration using AWS EC2, Amazon S3 and Docker.",
      "Use AI-assisted tools such as ChatGPT and Claude for implementation, code analysis, debugging and refactoring while reviewing generated code.",
      "Write and maintain unit tests to validate application functionality, catch defects and improve code reliability.",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      ".NET",
      "MongoDB",
      "PostgreSQL",
      "SQL",
      "Socket.IO",
      "AWS EC2",
      "Amazon S3",
      "Docker",
      "GitHub Actions",
    ],
    internship: {
      role: "Software Engineer Intern",
      period: "Jan 2024 — Jun 2024",
      location: "Mohali, Punjab",
      summary:
        "Built React.js components and RESTful API functionality for TraceMenu, a QR-based restaurant-management platform supporting order processing and kitchen workflows.",
      bullets: [
        "Developed React.js components and RESTful API functionality for TraceMenu, a QR-based restaurant-management platform.",
        "Implemented Redux-based cart management with automatic quantity aggregation for duplicate items and persistent cart state across refreshes.",
        "Worked with MongoDB transactions to keep orders, payments and inventory consistent, with rollback handling for failed payment operations.",
        "Implemented search optimization with debouncing, real-time updates using Socket.IO, pagination and automated email notifications via Nodemailer.",
      ],
      stack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Redux",
        "Socket.IO",
        "Nodemailer",
      ],
    },
  },

  skills: [
    {
      key: "frontend",
      label: "Frontend & languages",
      caption: "Interfaces that hold up in production.",
      items: [
        "React.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Redux Toolkit",
        "SWR",
        "TanStack Query",
        "Tailwind CSS",
        "React Bootstrap",
      ],
    },
    {
      key: "backend",
      label: "Backend",
      caption: "APIs, auth and real-time flows.",
      items: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "Modular Backend Architecture",
        "JWT Authentication",
        "RBAC",
        "WebSockets",
        "Socket.IO",
      ],
    },
    {
      key: "data",
      label: "Databases",
      caption: "Modelling and querying application data.",
      items: ["MongoDB", "PostgreSQL", "SQL", "MongoDB Compass"],
    },
    {
      key: "cloud",
      label: "Cloud & DevOps",
      caption: "Shipping and running the product.",
      items: [
        "AWS EC2",
        "Amazon S3",
        "Docker",
        "CI/CD Pipelines",
        "GitHub Actions",
        "Vercel",
        "Render",
      ],
    },
    {
      key: "quality",
      label: "Testing & practices",
      caption: "Keeping the product dependable.",
      items: [
        "Unit Testing",
        "Performance Optimization",
        "API Integration",
        "Responsive Design",
        "Code Refactoring",
      ],
    },
    {
      key: "ai",
      label: "AI & dev tools",
      caption: "Faster analysis, debugging and everyday workflow.",
      items: [
        "ChatGPT",
        "Claude",
        "AI-Assisted Coding",
        "Code Analysis",
        "Debugging",
        "Git",
        "GitHub",
        "Postman",
        "VS Code",
      ],
    },
  ],

  about: [
    "I’m a Full-Stack Developer with 2.5+ years of professional experience building and maintaining production web applications. My work spans responsive frontend engineering, RESTful API integration, authentication and database-driven business workflows.",
    "I’ve contributed to client-facing applications across CRM, event management, healthcare and restaurant-management — working with React.js, TypeScript, Node.js and Express.js alongside MongoDB, PostgreSQL and SQL, plus real-time Socket.IO features and AWS/Docker delivery.",
    "I use AI-assisted tools for code analysis, debugging and refactoring while keeping code clean, tested and easy to maintain for real users.",
  ],

  strengths: [
    "Full-stack web application development",
    "Reusable React component systems",
    "REST API integration & state management",
    "JWT authentication & role-based access",
    "Cloud deployment with AWS, Docker & CI/CD",
    "Unit testing & code quality",
  ],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      school: "Panjab University, SSG Regional Centre",
      period: "Sep 2022 — Aug 2024",
      grade: "73%",
    },
    {
      degree: "Bachelor of Science in Computer Science (B.Sc.)",
      school: "SD College, Kurukshetra University",
      period: "Jul 2019 — Aug 2022",
      grade: "",
    },
  ],

  contact: {
    heading: "Have an interesting problem to solve?",
    accent: "Let’s build something meaningful.",
    body: "I’m open to full-stack engineering roles and product work. Email is the best way to reach me — tell me what you’re building and where you need help.",
  },

  footerNote: "Built with Next.js, TypeScript and Tailwind CSS. No templates harmed.",
} as const;

export type Project = (typeof site.projects)[number];
