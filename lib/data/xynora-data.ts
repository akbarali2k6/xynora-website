export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  deliverables: string[];
}

export interface PillarItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  tags: string[];
  gradient: string;
  statsLabel: string;
  statsValue: string;
}

export interface ProcessStep {
  stepNumber: string;
  phase: string;
  title: string;
  description: string;
  highlights: string[];
}

export const BRAND_DATA = {
  name: "XYNORA",
  tagline: "Creating What's Next.",
  badge: "DIGITAL GROWTH COMPANY",
  headlinePrefix: "Creating",
  headlineSuffix: "What's Next.",
  heroDescription:
    "We're more than just another agency—we're your growth partner. XYNORA helps ambitious businesses build, launch, and scale through strategy, design, technology, and marketing.",
  primaryCTA: "Let's Work Together",
  secondaryCTA: "Explore Our Work",
  contactEmail: "hello@xynora.com",
};

export const ABOUT_DATA = {
  badge: "ABOUT XYNORA",
  heading: "More Than an Agency.",
  leadParagraph:
    "XYNORA helps ambitious businesses build, launch, and scale through strategy, design, technology, and marketing. We create powerful brands, high-performing websites, smarter digital products, and exceptional customer experiences that transform ideas into measurable business growth.",
  subParagraph:
    "From concept to execution, every solution we deliver is designed to help businesses stand out, scale confidently, and stay ahead in a digital-first world.",
  highlights: [
    { number: "01", title: "Holistic Vision", desc: "Unifying branding, engineering, and growth into one seamless engine." },
    { number: "02", title: "Obsessive Craft", desc: "Refined aesthetics backed by high-performance architecture." },
    { number: "03", title: "Measurable Impact", desc: "Building systems focused strictly on scalable enterprise value." }
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "brand-identity",
    title: "Brand & Identity",
    tagline: "Building distinctive brands that people remember.",
    description: "We craft iconic brand visual systems, positioning frameworks, design tokens, and comprehensive guidelines that build trust and market authority.",
    iconName: "Sparkles",
    deliverables: ["Visual Identity", "Brand Strategy", "Design Systems", "Typography & Art Direction"]
  },
  {
    id: "web-experiences",
    title: "Web Experiences",
    tagline: "Creating high-performing, visually exceptional websites.",
    description: "Architecting blazing-fast, immersive websites with modern frameworks, silky animations, and conversion-optimized user journeys.",
    iconName: "Globe",
    deliverables: ["Custom Next.js Platforms", "Interactive Motion", "Headless CMS", "Technical SEO"]
  },
  {
    id: "digital-products",
    title: "Digital Products",
    tagline: "Designing and developing smarter digital experiences.",
    description: "Transforming complex workflows into intuitive web applications, SaaS platforms, and enterprise dashboards people love using.",
    iconName: "LayoutGrid",
    deliverables: ["UI/UX Product Design", "Design Prototypes", "User Journey Mapping", "Design Systems"]
  },
  {
    id: "technology-solutions",
    title: "Technology Solutions",
    tagline: "Building scalable solutions for modern businesses.",
    description: "Robust full-stack cloud engineering, modern APIs, database design, and resilient architecture built to handle explosive growth.",
    iconName: "Cpu",
    deliverables: ["Cloud Architecture", "API Integration", "Full-Stack Development", "Performance Tuning"]
  },
  {
    id: "growth-marketing",
    title: "Growth & Marketing",
    tagline: "Helping businesses reach, engage, and grow their audience.",
    description: "Data-informed acquisition engines, performance funnels, and narrative-driven campaign strategies that generate predictable pipeline.",
    iconName: "TrendingUp",
    deliverables: ["Conversion Rate Optimization", "Growth Funnels", "Campaign Strategy", "Analytics & Attribution"]
  },
  {
    id: "strategy-execution",
    title: "Strategy & Execution",
    tagline: "Turning ambitious ideas into practical, measurable results.",
    description: "Partnering closely with founders and executive teams to navigate market entry, product pivots, and rapid execution milestones.",
    iconName: "Compass",
    deliverables: ["Go-to-Market Strategy", "Product Roadmapping", "Competitive Analysis", "Advisory & Execution"]
  }
];

export const PILLARS_DATA: PillarItem[] = [
  {
    id: "strategy",
    number: "01",
    title: "Strategy",
    summary: "We understand the problem before creating the solution.",
    description: "Every pixel and line of code begins with deep market research, user psychology, and commercial alignment.",
    iconName: "Target"
  },
  {
    id: "creativity",
    number: "02",
    title: "Creativity",
    summary: "We create experiences designed to stand out.",
    description: "In a world of templated mediocrity, we build distinctive visual identities and memorable interactions.",
    iconName: "Layers"
  },
  {
    id: "technology",
    number: "03",
    title: "Technology",
    summary: "We use modern technology to build for the future.",
    description: "Leveraging cutting-edge frontend ecosystems, AI workflows, and serverless cloud infrastructure.",
    iconName: "Terminal"
  },
  {
    id: "execution",
    number: "04",
    title: "Execution",
    summary: "We turn ideas into real, measurable outcomes.",
    description: "Relentless velocity, transparent communication, and meticulous craftsmanship from day one to launch.",
    iconName: "Zap"
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "lumina-platform",
    title: "Lumina Nexus",
    category: "Digital Product / AI Platform",
    year: "2026",
    summary: "Next-generation intelligence platform designed for high-velocity data synthesis and real-time team collaboration.",
    tags: ["Product Design", "Next.js", "AI Architecture"],
    gradient: "from-blue-600/30 via-indigo-900/40 to-slate-950",
    statsLabel: "Architecture",
    statsValue: "Zero-Latency"
  },
  {
    id: "aerodyne-digital",
    title: "Aerodyne Global",
    category: "Brand & Web Experience",
    year: "2026",
    summary: "Complete digital rebranding and interactive flagship web experience for a high-performance aerospace pioneer.",
    tags: ["Brand Identity", "3D Motion", "Web Platform"],
    gradient: "from-sky-600/30 via-blue-900/40 to-slate-950",
    statsLabel: "Performance",
    statsValue: "99+ Lighthouse"
  },
  {
    id: "synthetix-growth",
    title: "Synthetix Cloud",
    category: "Technology & Scale Engine",
    year: "2026",
    summary: "High-throughput cloud data platform with real-time enterprise telemetry and automated pipeline orchestration.",
    tags: ["Cloud Infra", "Design System", "Full-Stack"],
    gradient: "from-indigo-600/30 via-purple-900/40 to-slate-950",
    statsLabel: "Scale",
    statsValue: "Multi-Region"
  },
  {
    id: "vortex-commerce",
    title: "Vortex Labs",
    category: "Design System & Web App",
    year: "2026",
    summary: "Headless digital ecosystem engineered for precision performance, modular extensibility, and global reach.",
    tags: ["Design System", "Next.js", "Growth Strategy"],
    gradient: "from-emerald-600/20 via-blue-900/40 to-slate-950",
    statsLabel: "Design System",
    statsValue: "40+ Components"
  }
];

export const PROCESS_DATA: ProcessStep[] = [
  {
    stepNumber: "01",
    phase: "DISCOVER",
    title: "Discovery & Analysis",
    description: "Understand the business, audience, challenges, and opportunities through rigorous stakeholder alignment and research.",
    highlights: ["Stakeholder Deep Dives", "Competitive Intelligence", "User Behavior Analysis"]
  },
  {
    stepNumber: "02",
    phase: "DEFINE",
    title: "Strategy & Direction",
    description: "Build the strategic roadmap, brand positioning, architecture framework, and visual aesthetic direction.",
    highlights: ["Strategic Blueprints", "Information Architecture", "Visual Moodboards"]
  },
  {
    stepNumber: "03",
    phase: "CREATE",
    title: "Design & Engineering",
    description: "Design and develop the experience with relentless focus on modern motion, accessibility, and high-performance code.",
    highlights: ["Iterative Prototyping", "Full-Stack Engineering", "Motion Choreography"]
  },
  {
    stepNumber: "04",
    phase: "DELIVER",
    title: "Launch & Growth",
    description: "Deploy to scalable infrastructure, conduct rigorous audits, and launch systems designed for long-term compound growth.",
    highlights: ["Global Edge Deployment", "Performance Optimization", "Continuous Optimization"]
  }
];

export const QUICK_CHAT_RESPONSES: Record<string, string> = {
  greetings: "hey! what's good? 👋 welcome to XYNORA. what are we building today?",
  services: "we ship high-signal digital experiences: \n• Brand & Visual Systems\n• Ultra-fast Web Experiences (Next.js)\n• Scalable Digital Products & SaaS\n• Full-Stack Cloud & Tech\n• Growth & Performance Engines\n\nneed something specific built? drop a brief in the form or ask away ⚡",
  process: "our 4-step framework is pure signal:\n01 Discover 🔍 (deep dive)\n02 Define 🎯 (strategy blueprint)\n03 Create ⚡ (crafting & shipping)\n04 Deliver 🚀 (scale & compound)\n\nclean, fast, no corporate friction.",
  earnWithUs: "yo! check out our 'Earn with Us' masterclass at /earn-with-us 🚀 no age limits, work 2–4 hours a day from anywhere, and unlock modern digital income skills for just ₹499.",
  contact: "hit us up! drop a line in the brief form on the page, or email us directly at hello@xynora.com. we reply super fast ⚡",
  fallback: "ngl didn't quite catch that! 🤔 could you rephrase, or shoot an email to hello@xynora.com if you want direct humans in the loop?"
};
