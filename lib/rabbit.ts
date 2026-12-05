// ---------------------------------------------------------------------------
// Momo the site guide lives in every corner of the page. All of her lines live
// here so the copy stays in one place — components decide when to say them.
// Keep lines short: the speech bubble is small and should never cover the page.
// Lines should name the actual detail (product, stack, place) rather than just
// react to it — she is a guide, not a cheerleader.
// ---------------------------------------------------------------------------

export type RabbitMood = "idle" | "happy" | "curious" | "excited" | "sleepy";

export type MomoExpression =
  | "neutral"
  | "wink_thumbs"
  | "double_thumbs"
  | "love"
  | "thinking"
  | "surprised"
  | "waving"
  | "coding"
  | "pointing"
  | "sleepy"
  | "coffee"
  | "peeking"
  | "idea"
  | "reading"
  | "celebrate"
  | "tired"
  | "confused"
  | "finger_heart";

export const MOMO_STICKERS: Record<MomoExpression, string> = {
  neutral: "/momo/momo-default.png",
  wink_thumbs: "/momo/stickers/momo-wink-thumbs-up.png",
  double_thumbs: "/momo/stickers/momo-double-thumbs-up.png",
  love: "/momo/stickers/momo-love-chin.png",
  thinking: "/momo/stickers/momo-thinking-question.png",
  surprised: "/momo/stickers/momo-surprised-wow.png",
  waving: "/momo/stickers/momo-waving-hello.png",
  coding: "/momo/stickers/momo-laptop-coding.png",
  pointing: "/momo/stickers/momo-pointing-right.png",
  sleepy: "/momo/stickers/momo-sleepy-zzz.png",
  coffee: "/momo/stickers/momo-coffee-tea.png",
  peeking: "/momo/stickers/momo-peeking-side.png",
  idea: "/momo/stickers/momo-idea-lightbulb.png",
  reading: "/momo/stickers/momo-reading-book.png",
  celebrate: "/momo/stickers/momo-celebrate-fists.png",
  tired: "/momo/stickers/momo-tired-bored.png",
  confused: "/momo/stickers/momo-confused-hmm.png",
  finger_heart: "/momo/stickers/momo-finger-heart-wink.png",
};

export const rabbitLines = {
  greeting: [
    "Hi, I'm Momo! 👋 Hover anything and I'll tell you what's inside.",
    "Psst… I'm Momo. I know where every detail lives ✨",
  ],

  sleep: [
    "Wake me up when you need me… 💤",
    "Napping right here in my corner! Move around to wake me 😴",
  ],

  click: [
    "Boop! Jyoti builds with React, TypeScript and Node ✨",
    "DialysisOnGo is the flagship — clinic booking across India 🩺",
    "Live client products live under Work 👀",
    "Since Jun 2024: Software Engineer at Sensation Software Solutions 💼",
    "MCA, Panjab University — and a lot of production code 🎓",
  ],

  nav: {
    home: [
      "Back to the top: 2.5+ yrs building full-stack products 🎈",
      "Hero bit — featured project is DialysisOnGo ✨",
    ],
    work: [
      "Live products: DialysisOnGo, Sunny Homes, TraceVenue, VitalWatch, Appy Saúde 👀",
      "Healthcare, real estate and events — all shipped for real clients ✨",
    ],
    experience: [
      "Software Engineer at Sensation since Jun 2024, Mohali 💼",
      "React, Node and Express, with AWS and Docker for delivery 🧰",
    ],
    skills: [
      "React, TypeScript, Node, Express, MongoDB, PostgreSQL, AWS, Docker 🛠️",
      "Frontend, backend, databases, cloud, testing and AI/dev tools 🌸",
    ],
    about: [
      "MCA from Panjab University, B.Sc. from Kurukshetra 🌸",
      "Based in Mohali, Punjab — open to roles and product work ☕",
    ],
    contact: [
      "jyotibrar0927@gmail.com — the fastest way to reach her 💌",
      "LinkedIn and email, right here 💗",
    ],
  },

  section: {
    work: [
      "Client platforms: healthcare, real estate, events. Pick one 👈",
      "Each project has three real screenshots — arrows page through them ✨",
    ],
    experience: [
      "Sensation Software Solutions, Jun 2024 → now: seven lines of real impact 💼",
      "React, TypeScript, Node, Express, MongoDB, Postgres, AWS, Docker 🧰",
    ],
    skills: [
      "Frontend, backend, databases, cloud, testing and AI/dev tools 🛠️",
      "Hover a card — I'll name what's actually inside 🌸",
    ],
    about: [
      "MCA 2024, B.Sc. 2022, and six strengths she uses at work 🌷",
      "Clear interfaces, reliable data, code that stays easy to change ☕",
    ],
    contact: [
      "Email jyotibrar0927@gmail.com — or copy it with one click 💌",
      "Open to full-time roles and product work, Mohali or remote 👋",
    ],
  },

  hero: {
    primary: ["Explore My Work — live client products inside ✨"],
    secondary: ["Get In Touch — email is jyotibrar0927@gmail.com 💗"],
    resume: ["One click: MCA, 2.5+ yrs, React / Node / MongoDB — page one 📄"],
    shot: [
      "Five shipped client products — DialysisOnGo, Sunny Homes, TraceVenue, VitalWatch, Appy Saúde 👀",
      "Click the arrows or bars to preview each live client product ✨",
    ],
    social: ["LinkedIn /in/jyoti-8b7464242 · email ✨"],
    stats: [
      "2.5+ yrs shipping production software 📦",
    ],
  },

  project: {
    dialysisongo: [
      "DialysisOnGo — clinic booking across India, no booking fees 🩺",
      "React, TypeScript and PostgreSQL, built with a cross-functional team 🧩",
    ],
    "sunnyhomes-crm": [
      "Sunny Homes — CRM for an Australian builder: leads, jobs, WHS 📋",
      "React on the front, .NET and SQL behind it, SWR for the APIs 🦘",
    ],
    tracevenue: [
      "TraceVenue — venues, quotations and contracts in one marketplace 🎪",
      "React, Node, Express, MongoDB, Socket.IO and AWS, with real-time notifications 🔔",
    ],
    vitalwatch365: [
      "VitalWatch 365 — remote patient monitoring for US clinicians 🫀",
      "Care plans, virtual physio and IoT device telemetry in one app 📈",
    ],
    "appy-saude": [
      "Appy Saúde — pharmacy catalogue and clinic directory in Angola 🇦🇴",
      "React, .NET and SQL, with searchable pharmacies and hospitals 🏥",
    ],
  },

  shot: [
    "Click the shot to open the live site — three screens per project ↗",
    "Each frame is the real product, not a mockup ✨",
  ],

  skillGroup: {
    frontend: [
      "React, TypeScript, Redux Toolkit, Tailwind, SWR, TanStack Query 🌸",
      "Ten tools for interfaces that hold up in production ✨",
    ],
    backend: [
      "Node and Express APIs with JWT auth, RBAC and WebSockets 🔧",
      "Eight backend tools — auth and real-time flows included 🔐",
    ],
    data: ["MongoDB, PostgreSQL and SQL — plus MongoDB Compass for data workflows 🗂️"],
    cloud: [
      "AWS EC2, Amazon S3, Docker and CI/CD — plus GitHub Actions, Render and Vercel 🚀",
      "Seven ways to ship, and she has used them on client work ✨",
    ],
    quality: [
      "Unit testing, performance, refactoring and responsive design — the reliability layer 🧪",
      "Five practices that keep shipped products easy to change ✨",
    ],
    ai: [
      "ChatGPT and Claude plus Git, GitHub, Postman and VS Code — always human-reviewed 🧠",
      "AI-assisted coding paired with her everyday dev tools 🤝",
    ],
    tools: ["Git, GitHub, Postman, VS Code, MongoDB Compass, API integration, performance 🛠️"],
  },

  experience: {
    role: [
      "Full-Stack Developer at Sensation Software Solutions, Jun 2024 → now 💼",
      "Full-time in Mohali — healthcare, real estate, events and pharmacy products ✨",
    ],
    internship: [
      "Intern Jan → Jun 2024: TraceMenu, a QR-based restaurant platform 🍽️",
      "Redux carts, MongoDB transactions, debounced search and real-time updates ✨",
    ],
    toolkit: ["React, TypeScript, Node, Express, MongoDB, Postgres, AWS, Docker 🧰"],
    numbers: [
      "2.5+ yrs shipping production software across client products 🔢",
      "Healthcare, real estate CRM, events and pharmacy products 📦",
    ],
    education: [
      "MCA, Panjab University (2024) · B.Sc. CS, Kurukshetra (2022) 🎓",
      "Master of Computer Applications at SSG Regional Centre 🎓",
    ],
  },

  about: {
    story: [
      "2.5+ yrs across healthcare, real estate, events and pharmacy — front end to deploys ☕",
      "React, TypeScript, Node — plus auth, state and AWS delivery 🌸",
    ],
    glance: [
      "Mohali, Punjab · Sensation Software Solutions · open to opportunities 📋",
      "Focus: React, Node.js, Express.js — status: available 🌷",
    ],
    strengths: [
      "Frontend systems, REST APIs, JWT/RBAC, AWS + Docker, delivery ✨",
      "Six strengths, all used on client work — no filler 👋",
    ],
  },

  contact: {
    panel: [
      "jyotibrar0927@gmail.com — tell her what you're building 💌",
      "Email her, or copy the address straight from this panel 📋",
    ],
    copy: ["Copied jyotibrar0927@gmail.com — paste it somewhere nice 📋"],
    links: ["LinkedIn /in/jyoti-8b7464242 · email ✨"],
    status: ["Open to full-time roles and product work — Mohali or remote 🌷"],
  },

  ticker: [
    "React, TypeScript, Node, Express, MongoDB, Postgres, Tailwind, AWS, Docker 🛠️",
    "Fourteen tools sliding by — SWR, TanStack Query and GitHub Actions included 👋",
  ],

  theme: {
    light: ["Lights on! ☀️", "Bright and clean, just like the site ✨"],
    dark: ["Lights off… spooky 🌙", "Dark mode? Excellent taste 👋"],
  },
} as const;

/** Pick a random line. Only call this from event handlers, never during SSR. */
export function pick<T>(lines: readonly T[]): T {
  return lines[Math.floor(Math.random() * lines.length)];
}
