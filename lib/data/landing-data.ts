export interface MetricItem {
  id: string;
  value: string;
  label: string;
  description: string;
  iconName: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface LearningItem {
  step: string;
  title: string;
  description: string;
  keyTakeaway: string;
}

export interface TargetAudiencePersona {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  benefits: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  image: string;
  quote: string;
  rating: number;
  highlight: string;
  tag: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  caption: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const HERO_DATA = {
  badge: "🔥 LIVE WEBINAR • 100% FREE • META APPROVED",
  title: "Master Legitimate Remote Work & Flexible Online Income Opportunities",
  subtitle: "Learn verified work-from-home career paths, essential digital skills, and scam prevention techniques in a live 90-minute masterclass designed for Indian professionals, students, and homemakers.",
  primaryCTA: "Reserve Your Free Seat Now",
  secondaryCTA: "View Masterclass Agenda",
  dateInfo: "Upcoming Batch: This Sunday",
  timeInfo: "11:00 AM IST & 4:00 PM IST (Select Choice)",
  heroImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop",
  heroImageAlt: "Indian professional working remotely on laptop from home",
  floatingStats: [
    { label: "Learner Rating", value: "4.8/5 (1k+ reviews)" },
    { label: "Community", value: "500+ Active Members" },
  ]
};

export const TRUST_METRICS: MetricItem[] = [
  {
    id: "learners",
    value: "1,000+",
    label: "Enrolled Learners",
    description: "Ambitious individuals across India empowered with remote skills",
    iconName: "Users"
  },
  {
    id: "community",
    value: "500+",
    label: "Active Members",
    description: "Collaborative peer community exchanging opportunities daily",
    iconName: "MessageSquare"
  },
  {
    id: "sessions",
    value: "50+",
    label: "Live Webinars",
    description: "Interactive live masterclasses conducted with Q&A guidance",
    iconName: "Video"
  },
  {
    id: "rating",
    value: "4.8 / 5",
    label: "Average Rating",
    description: "Consistently rated top-tier for clarity, trust & practical value",
    iconName: "Star"
  }
];

export const BENEFITS_DATA: BenefitItem[] = [
  {
    id: "schedule",
    title: "100% Flexible Schedule",
    description: "Learn how to choose projects that fit around your existing daily routine, studies, or family commitments.",
    iconName: "Clock",
    badge: "Life-Work Balance"
  },
  {
    id: "wfh",
    title: "Work From Anywhere in India",
    description: "Eliminate commute stress. Access legitimate global and Indian remote tasks right from your smartphone or laptop.",
    iconName: "MapPin",
    badge: "Location Independent"
  },
  {
    id: "practical-skills",
    title: "Practical & Marketable Skills",
    description: "Gain hands-on understanding of high-demand digital services including copywriting, digital ops, and client management.",
    iconName: "BrainCircuit",
    badge: "Skill-First Approach"
  },
  {
    id: "all-backgrounds",
    title: "No Technical Degree Needed",
    description: "Step-by-step guidance designed specifically for beginners with zero prior freelancing or technical background.",
    iconName: "GraduationCap",
    badge: "Beginner Friendly"
  },
  {
    id: "scam-protection",
    title: "Online Scam Prevention",
    description: "Learn foolproof red flags to spot fraudulent hiring posts, fake captcha jobs, and pay-to-work traps.",
    iconName: "ShieldAlert",
    badge: "100% Legitimate"
  },
  {
    id: "live-mentor",
    title: "Live Mentor Support & Q&A",
    description: "Direct interaction during the session to clear your specific career doubts with experienced remote practitioners.",
    iconName: "UserCheck",
    badge: "Direct Guidance"
  },
  {
    id: "weekend-batch",
    title: "Weekend Friendly Timings",
    description: "Multiple convenient batch slots on weekends so you never have to skip work or classes.",
    iconName: "Calendar",
    badge: "Weekend Batches"
  },
  {
    id: "roadmap",
    title: "Structured Action Roadmap",
    description: "Walk away with a clear 30-day checklist detailing your exact next steps to start landing legitimate remote gigs.",
    iconName: "FileCheck2",
    badge: "Action Oriented"
  }
];

export const CURRICULUM_DATA: LearningItem[] = [
  {
    step: "Module 01",
    title: "Demystifying Remote Work in 2026",
    description: "Understand the realistic landscape of remote opportunities in India and globally. Learn which skills are currently in highest demand by verified remote employers.",
    keyTakeaway: "Clear distinction between low-value microtasks and sustainable remote career opportunities."
  },
  {
    step: "Module 02",
    title: "Spotting & Avoiding Online Scams",
    description: "Protect your time and security. Discover how to identify illegal data entry traps, fake registration fees, and phishing schemes before applying.",
    keyTakeaway: "A 5-point safety audit checklist to verify any online employer or client."
  },
  {
    step: "Module 03",
    title: "Core Remote Skills & Skill-Building Paths",
    description: "Explore accessible non-technical domain skills like content support, customer success, virtual assistance, social media management, and QA testing.",
    keyTakeaway: "Self-assessment guide to match your current strengths with real market needs."
  },
  {
    step: "Module 04",
    title: "Finding Verified Platforms & Job Boards",
    description: "Navigate authentic remote job platforms, vetted freelancing portals, and direct outreach strategies that cut through the noise.",
    keyTakeaway: "Curated directory of top 15 verified remote job portals suitable for Indians."
  },
  {
    step: "Module 05",
    title: "Crafting a Remote-Ready Profile & Resume",
    description: "Format your resume and LinkedIn/freelance profiles to grab the attention of remote hiring managers without fluff or buzzwords.",
    keyTakeaway: "Copy-paste resume templates designed specifically for remote roles."
  },
  {
    step: "Module 06",
    title: "Live Q&A & Interactive Career Guidance",
    description: "Ask your questions live to our mentors and receive tailored advice based on your current background and available hours.",
    keyTakeaway: "Personalized advice to overcome your biggest starting hurdle."
  }
];

export const TARGET_PERSONAS: TargetAudiencePersona[] = [
  {
    id: "students",
    title: "College Students & Freshers",
    subtitle: "Build skills & earn extra income while studying",
    description: "Ideal for students seeking practical industry exposure and financial independence without compromising attendance.",
    iconName: "GraduationCap",
    benefits: [
      "Flexible part-time working hours",
      "Gain real portfolio projects for your CV",
      "Financial self-reliance for college expenses",
      "Learn international remote work standards"
    ]
  },
  {
    id: "homemakers",
    title: "Homemakers & Housewives",
    subtitle: "Restart your journey with flexible home work",
    description: "Designed for women wanting to leverage their management skills or restart their professional journey on their own terms.",
    iconName: "Home",
    benefits: [
      "Zero commute; work 2-3 hours from home",
      "Balance family responsibilities seamlessly",
      "Financial confidence & personal identity",
      "No prior corporate experience mandated"
    ]
  },
  {
    id: "professionals",
    title: "Working Professionals",
    subtitle: "Explore secondary income & remote transition",
    description: "Perfect for full-time employees seeking high-value side skills or preparing to pivot into full remote roles.",
    iconName: "Briefcase",
    benefits: [
      "Weekend learning batches that fit busy shifts",
      "Diversify your monthly income streams",
      "Transition from office desk to work-from-anywhere",
      "Learn global dollar/foreign currency client pitching"
    ]
  },
  {
    id: "freelancers",
    title: "Freelancers & Job Seekers",
    subtitle: "Upgrade client acquisition & remote placement",
    description: "For active job seekers and junior freelancers looking to scale their client pipeline and command higher rates.",
    iconName: "Rocket",
    benefits: [
      "Direct outreach frameworks that convert",
      "Stop competing in race-to-the-bottom bidding",
      "Build long-term retainer agreements",
      "Professional proposal templates"
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "priya-delhi",
    name: "Priya Sharma",
    role: "Homemaker",
    location: "New Delhi",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
    quote: "The scam prevention section was an eye-opener. I had previously lost time on fake typing jobs. This webinar gave me a clear, realistic path to practice copywriting during my afternoon hours.",
    rating: 5,
    highlight: "Clear, practical & scam-free guide",
    tag: "Homemaker Success"
  },
  {
    id: "rohan-bangalore",
    name: "Rohan Verma",
    role: "B.Com Final Year Student",
    location: "Bengaluru",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    quote: "As a student, I wasn't sure if legitimate remote work existed without a tech degree. The mentor explained step-by-step how to pitch basic digital support tasks. Very practical!",
    rating: 5,
    highlight: "Helped me land my first remote internship",
    tag: "Student Advocate"
  },
  {
    id: "ananya-pune",
    name: "Ananya Patel",
    role: "Junior HR Executive",
    location: "Pune",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
    quote: "No overhyped 'get rich quick' promises — just honest guidance on skills, portfolio building, and legitimate platforms. Exactly what working professionals need.",
    rating: 5,
    highlight: "Zero fluff, 100% value",
    tag: "Working Professional"
  },
  {
    id: "rajesh-hyderabad",
    name: "Rajesh Kumar",
    role: "Career Switcher",
    location: "Hyderabad",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
    quote: "The live Q&A session answered all my doubts regarding Indian bank transfers, GST basics for freelancers, and building credibility with international clients.",
    rating: 5,
    highlight: "Invaluable Q&A & career advice",
    tag: "Career Switcher"
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "1",
    title: "Focused Home Office Setup",
    category: "Remote Workspace",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
    caption: "Clean, comfortable home workspaces designed for maximum productivity."
  },
  {
    id: "2",
    title: "Learning & Skill Development",
    category: "Online Mastery",
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
    caption: "Mastering practical digital skills step-by-step from your laptop."
  },
  {
    id: "3",
    title: "Coffee Shop Work Flexibility",
    category: "Nomad Life",
    imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
    caption: "The freedom to work from your favorite local cafe or travel spot."
  },
  {
    id: "4",
    title: "Interactive Live Webinar",
    category: "Live Session",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop",
    caption: "Collaborative live learning with real mentors and peer support."
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "Is this webinar really 100% free of charge?",
    answer: "Yes, absolutely! The 90-minute live masterclass is 100% free with no hidden charges. Our goal is to provide genuine education and awareness regarding legitimate remote opportunities in India.",
    category: "General"
  },
  {
    id: "faq-2",
    question: "Who can join this remote work masterclass?",
    answer: "Anyone aged 18 to 40 residing in India can join — including college students, homemakers, working professionals, freshers, job seekers, and freelancers looking for remote opportunities.",
    category: "Eligibility"
  },
  {
    id: "faq-3",
    question: "Do I need prior experience or technical coding skills?",
    answer: "No prior experience or technical background is required. We cover accessible, non-technical remote career paths and provide beginner-friendly learning roadmaps.",
    category: "Prerequisites"
  },
  {
    id: "faq-4",
    question: "How long is the live webinar session?",
    answer: "The live session runs for approximately 90 minutes. This includes 60 minutes of structured learning followed by a 30-minute dedicated live Q&A session.",
    category: "Schedule"
  },
  {
    id: "faq-5",
    question: "How will I receive the link to join the session?",
    answer: "Upon submitting your registration form, you will receive an immediate confirmation. We will also send the direct Zoom / Webex join link to your registered Email and WhatsApp prior to the session.",
    category: "Access"
  },
  {
    id: "faq-6",
    question: "Do you promise guaranteed monthly earnings or job placements?",
    answer: "No. We strictly do NOT promise guaranteed earnings or instant riches. We provide authentic education, skill-building strategies, and platform guidance. Your results depend on your effort, practice, and skill execution.",
    category: "Compliance"
  },
  {
    id: "faq-7",
    question: "Is this an MLM, network marketing, or investment scheme?",
    answer: "Definitely NOT. We have zero association with MLM, chain schemes, or investment tasks. This is an educational masterclass focused strictly on legitimate remote employment and freelance skills.",
    category: "Compliance"
  },
  {
    id: "faq-8",
    question: "Can I attend the masterclass using my smartphone?",
    answer: "Yes! You can easily attend the webinar on any smartphone (Android or iOS), tablet, or computer with an active internet connection.",
    category: "Technical"
  }
];
