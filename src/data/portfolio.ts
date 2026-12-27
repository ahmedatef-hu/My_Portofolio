export type ProjectCategory = "All" | "Full-Stack" | "Frontend & UI" | "AI & Innovation";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  tech: string[];
  category: Exclude<ProjectCategory, "All">;
  image: string;
  liveUrl?: string;
  liveLabel?: string;
  bgColor: string;
  textColor: string;
  mutedColor: string;
}

export interface ExperienceItem {
  index: string;
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface SkillGroup {
  index: string;
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "Ahmed Atef",
  role: "Full-Stack Developer",
  stackHeadline: "ASP.NET Core & React.js",
  email: "ahmeddev.site@gmail.com",
  phone: "+20 1065733948",
  whatsappUrl: "https://wa.me/201065733948",
  location: "6th of October, Giza, Egypt",
  birthDate: "2009-09-01",
  cvUrl: "/api/cv",
  summary:
    "Results-driven Full-Stack Developer specializing in building scalable web applications and RESTful APIs using ASP.NET Core, Node.js, React.js, and SQL Server. Experienced in delivering production-ready client solutions, AI-integrated platforms, and automated management systems. Strong foundation in software architecture, database design, and competitive problem-solving.",
  education: {
    degree: "Diploma in Software Development (In Progress)",
    period: "Sep 2024 – Expected 2027",
    school: "El Sewedy International School for Applied Technology and Software",
    specialization: "Software Development (Grade 12 – Third Secondary Year)",
    achievement: "Ranked 6th in the entire school during the first academic year.",
  },
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "Fluent" },
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/ahmedatef-hu/",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ahmedatefdev?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/its___a7med1?igsh=NHF3bGh1dWNsMmw2",
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@ahmed.atef845?_t=ZS-8yy1gcAaXFi&_r=1",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/ahmed.atef.513215?mibextid=ZbWKwL",
    },
  ],
};

export function calculateAge(birthDate: string): number {
  const birth = new Date(birthDate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  if (
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
  ) {
    age--;
  }
  return age;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    index: "01",
    role: "Front-End Developer",
    company: "QuantumSoft Company",
    period: "June 2025 – Present",
    points: [
      "Developed and maintained responsive e-commerce platforms and corporate portfolio websites.",
      "Collaborated with UI/UX designers to deliver smooth, user-friendly interfaces.",
      "Participated in agile development cycles, delivering clean, maintainable code on schedule.",
      "Continuously optimized application performance and resolved production bugs.",
    ],
  },
  {
    index: "02",
    role: "Front-End Development Training",
    company: "Codexus Company",
    period: "March 2025 – June 2025",
    points: [
      "Worked within cross-functional teams to design and develop web-based student initiatives.",
      "Built interactive user interfaces and enhanced frontend features across multiple platforms.",
      "Gained hands-on experience with Git, JavaScript, and modern frontend workflows.",
    ],
  },
  {
    index: "03",
    role: "Problem Solving Training",
    company: "Coach Academy",
    period: "October 2024 – April 2025",
    points: [
      "Developed advanced problem-solving and algorithmic thinking skills using C++.",
      "Analyzed complex problems efficiently and implemented optimized solutions for competitive programming challenges.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    category: "Backend Development",
    items: [
      "C#",
      "ASP.NET Core Web API",
      "Node.js",
      "Express.js",
      "Entity Framework Core",
      "LINQ",
      "RESTful APIs",
      "JWT Authentication",
      "Role-Based Access Control (RBAC)",
      "AutoMapper",
      "Swagger",
    ],
  },
  {
    index: "02",
    category: "Frontend Development",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Material UI (MUI)",
      "Responsive Design",
    ],
  },
  {
    index: "03",
    category: "Databases",
    items: ["SQL Server", "PostgreSQL", "MongoDB", "Supabase"],
  },
  {
    index: "04",
    category: "Tools & Cloud",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "OpenRouter API",
      "OpenAI API",
      "Postman",
      "Web App Deployment",
    ],
  },
  {
    index: "05",
    category: "Core Competencies",
    items: [
      "Problem-Solving",
      "Data Structures & Algorithms (C++)",
      "Leadership",
      "Agile Collaboration",
      "Presentation Skills",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "school-admission",
    index: "01",
    title: "School Admission System – Elsewedy IATS",
    subtitle: "Automated admissions platform & AI chatbot",
    summary:
      "Electronic admission system managing the student journey from ministry application to final acceptance.",
    description:
      "Built a comprehensive electronic admission system managing the complete student journey from initial ministry application to final acceptance. Implemented Role-Based Access Control (RBAC), automated exam/interview scheduling, score calculation, and automated student ranking (accepted & waitlist). Integrated an AI-powered chatbot via OpenRouter API to answer student admission inquiries and built an administrative dashboard for real-time tracking.",
    tech: ["ASP.NET Core Web API", "SQL Server", "JWT", "OpenRouter API", "Full-Stack"],
    category: "Full-Stack",
    image: "/images/opt/admission.webp",
    liveUrl: "https://admission.sewedy.com.eg/",
    liveLabel: "Live Site",
    bgColor: "#0E1C36",
    textColor: "#f2ede4",
    mutedColor: "rgba(242, 237, 228, 0.78)",
  },
  {
    id: "carbon-case",
    index: "02",
    title: "Carbon Case – E-Commerce Brand Platform",
    subtitle: "Production client storefront & Node.js backend",
    summary:
      "Full-stack e-commerce platform for carbon fiber cases, wallets, and accessories.",
    description:
      "Delivered a live, full-stack e-commerce web application for a client specializing in carbon fiber cases, wallets, and accessories. Engineered the backend with Node.js, integrated the database for product and order management, and built a responsive, conversion-focused storefront.",
    tech: ["Node.js", "Frontend & Backend", "Database", "Production Client Project"],
    category: "Full-Stack",
    image: "/images/opt/carbon-case.webp",
    liveUrl: "https://www.carboncase-eg.com/",
    liveLabel: "Live Site",
    bgColor: "#16141b",
    textColor: "#f2ede4",
    mutedColor: "rgba(242, 237, 228, 0.78)",
  },
  {
    id: "triple-z",
    index: "03",
    title: "Triple-Z – Sportswear E-Commerce Brand",
    subtitle: "Sportswear & athletic apparel storefront",
    summary:
      "Energetic, responsive e-commerce storefront for Triple-Z sportswear and athletic apparel.",
    description:
      "Designed and developed an energetic, responsive e-commerce storefront for the Triple-Z sportswear and athletic apparel brand. Focused on bold visual merchandising, streamlined product browsing, and an optimized mobile-first shopping experience.",
    tech: ["Web Application", "Responsive E-Commerce UI", "Modern UI/UX"],
    category: "Frontend & UI",
    image: "/images/opt/triple-z.webp",
    liveUrl: "https://triple-z.ai.studio/",
    liveLabel: "Live Demo",
    bgColor: "#0A1020",
    textColor: "#f2ede4",
    mutedColor: "rgba(242, 237, 228, 0.78)",
  },
  {
    id: "quantumsoft",
    index: "04",
    title: "QuantumSoft – Corporate Portfolio Website",
    subtitle: "Bilingual AR/EN corporate web platform",
    summary:
      "Official bilingual corporate platform showcasing QuantumSoft's software services and portfolio.",
    description:
      "Engineered the official bilingual corporate web platform showcasing QuantumSoft's software services and portfolio with scalable component architecture. Implemented server-side rendering, seamless internationalization (Arabic/English), and performance optimizations to strengthen brand identity and client outreach.",
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "i18n (AR/EN)"],
    category: "Frontend & UI",
    image: "/images/opt/quantum.webp",
    liveUrl: "https://quantumsoft.vercel.app/",
    liveLabel: "Live Site",
    bgColor: "#2B3DFF",
    textColor: "#f2ede4",
    mutedColor: "rgba(242, 237, 228, 0.85)",
  },
  {
    id: "store-okaz",
    index: "05",
    title: "Store Okaz – Luxury E-Commerce Platform",
    subtitle: "Bahraini luxury perfumes & accessories",
    summary:
      "Elegant high-contrast storefront for Bakhoor, oriental perfumes, and luxury accessories.",
    description:
      "Developed a luxury Bahraini e-commerce platform featuring curated categories including incense (Bakhoor), oriental perfumes, and men's & women's accessories. Crafted an elegant, high-contrast user interface highlighting product presentation and smooth category browsing.",
    tech: ["Full-Stack Web Application", "Responsive E-Commerce UI"],
    category: "Full-Stack",
    image: "/images/opt/okaz-store.webp",
    liveUrl: "https://store-okaz.vercel.app/",
    liveLabel: "Live Demo",
    bgColor: "#D9B99B",
    textColor: "#16141b",
    mutedColor: "rgba(22, 20, 27, 0.78)",
  },
  {
    id: "walm-cafe",
    index: "06",
    title: "Walm Café – Specialty Coffee Web Experience",
    subtitle: "From Doha to Cairo — Zamalek digital menu",
    summary:
      "Serene digital menu and brand showcase focused on calm aesthetics and mobile browsing.",
    description:
      'Created a serene digital menu and brand showcase for Walm Café in Zamalek ("From Doha to Cairo"), focusing on calm aesthetics and seamless mobile browsing.',
    tech: ["Web Application", "Modern UI/UX"],
    category: "Frontend & UI",
    image: "/images/opt/walm-cafe.webp",
    liveUrl: "https://walm-cafe.ai.studio/",
    liveLabel: "Live Site",
    bgColor: "#E5DAC8",
    textColor: "#16141b",
    mutedColor: "rgba(22, 20, 27, 0.78)",
  },
  {
    id: "yam-coffee",
    index: "07",
    title: "Yam Specialty Coffee – Yemeni Coffee Experience",
    subtitle: "Authentic Yemeni coffee & visual storytelling",
    summary:
      "Specialized brand website and menu platform highlighting authentic Yemeni specialty coffee.",
    description:
      "Built a specialized brand website and menu platform highlighting authentic Yemeni specialty coffee with responsive layouts and refined visual storytelling.",
    tech: ["Web Application", "Modern UI/UX"],
    category: "Frontend & UI",
    image: "/images/opt/yam-coffee.webp",
    liveUrl: "https://yam-specialty-coffee.ai.studio/",
    liveLabel: "Live Site",
    bgColor: "#4A2C21",
    textColor: "#f2ede4",
    mutedColor: "rgba(242, 237, 228, 0.8)",
  },
  {
    id: "kavun-coffee",
    index: "08",
    title: "Kavun Specialty Coffee – Premium Café Website",
    subtitle: "Contemporary specialty café showcase",
    summary:
      "Modern, responsive digital menu and brand experience for Kavun Specialty Coffee.",
    description:
      "Designed and deployed a premium digital showcase for Kavun Café, delivering a modern, responsive menu experience.",
    tech: ["Web Application", "Modern UI/UX"],
    category: "Frontend & UI",
    image: "/images/opt/kavun-coffee.webp",
    liveUrl: "https://kavun-specialty-coffee.ai.studio/",
    liveLabel: "Live Site",
    bgColor: "#2E4034",
    textColor: "#f2ede4",
    mutedColor: "rgba(242, 237, 228, 0.8)",
  },
  {
    id: "signify",
    index: "09",
    title: "Signify – Web Platform for the Deaf and Mute",
    subtitle: "Real-time AI sign language translation",
    summary:
      "Inclusive web platform translating sign language gestures into text or speech in real time.",
    description:
      "Developed an inclusive web platform utilizing an AI model to translate sign language gestures into text or speech in real time, prioritizing accessibility and intuitive UI.",
    tech: ["React.js", "AI Integration", "Accessibility UI"],
    category: "AI & Innovation",
    image: "/images/opt/signify.webp",
    liveUrl: "https://signify-am.vercel.app/",
    liveLabel: "Live Demo",
    bgColor: "#FF4F2B",
    textColor: "#16141b",
    mutedColor: "rgba(22, 20, 27, 0.82)",
  },
  {
    id: "learnify",
    index: "10",
    title: "Learnify – Student Productivity & Skill-Exchange Platform",
    subtitle: "Peer learning & integrated AI assistant",
    summary:
      "Educational platform for time organization, peer skill-exchange, and AI academic help.",
    description:
      "Built an educational platform helping students organize their time, exchange skills with peers, and get instant academic assistance through an integrated AI chatbot.",
    tech: ["Full-Stack Web Application", "AI Chatbot Integration"],
    category: "AI & Innovation",
    image: "/images/opt/learnify.webp",
    liveUrl: "https://learnify-cap.vercel.app/",
    liveLabel: "Live Demo",
    bgColor: "#F2C94C",
    textColor: "#16141b",
    mutedColor: "rgba(22, 20, 27, 0.8)",
  },
  {
    id: "bio-in-space",
    index: "11",
    title: "Bio-In Space – NASA Space Apps Challenge",
    subtitle: "Space biology AI chatbot & web platform",
    summary:
      "Interactive space-information platform answering space biology queries in real time.",
    description:
      "Developed an interactive space-information web platform and custom AI chatbot answering space biology queries in real time with a secure Node.js backend.",
    tech: ["React.js", "Node.js", "Express", "Python", "OpenAI API", "MongoDB"],
    category: "AI & Innovation",
    image: "/images/opt/bio-in-space.webp",
    liveUrl: "https://bio-in-space-one.vercel.app/",
    liveLabel: "Live Demo",
    bgColor: "#0A1228",
    textColor: "#f2ede4",
    mutedColor: "rgba(242, 237, 228, 0.78)",
  },
];
