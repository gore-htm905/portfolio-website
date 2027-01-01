export type ProjectCategory =
  | "Full-Stack"
  | "Simulation"
  | "Hardware"
  | "AI & Full-Stack"
  | "Core Engineering";

export type PrimaryProjectCategory = "flagship" | "professional" | "engineering";

export interface ProjectCategoryMeta {
  id: PrimaryProjectCategory;
  title: string;
  shortTitle: string;
  tagline: string;
  icon: "award" | "briefcase" | "cpu";
}

export const PROJECT_CATEGORIES: readonly ProjectCategoryMeta[] = [
  {
    id: "flagship",
    title: "Flagship Projects",
    shortTitle: "Flagship",
    tagline: "Core full-stack & simulation builds",
    icon: "award",
  },
  {
    id: "professional",
    title: "Professional & Freelance Work",
    shortTitle: "Professional & Freelance",
    tagline: "Production web apps & collaborative builds",
    icon: "briefcase",
  },
  {
    id: "engineering",
    title: "Engineering & Innovation Lab",
    shortTitle: "Engineering & Lab",
    tagline: "Systems, AI experiments & academic engineering",
    icon: "cpu",
  },
] as const;

export interface Project {
  id: string;
  title: string;
  primaryCategory: PrimaryProjectCategory;
  category: ProjectCategory;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageFit?: "cover" | "contain";
  featured: boolean;
  order: number;
}

export interface Experience {
  role: string;
  organization: string;
  period: string;
  location: string;
  type: "Internship" | "Leadership";
  points: string[];
}

export interface SkillCategory {
  title: string;
  skills: { name: string; icon?: string }[];
}

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Vedant Gore",
    title: "Electronics & Telecommunication Engineering Student | Full-Stack Developer | AI Engineering Enthusiast",
    subtitle: "B.Tech E&TC Student at PCCOE Pune • Vice President at ETSA",
    bio: "I am an Electronics and Telecommunication Engineering student at PCCOE, Pune, passionate about building full-stack applications, intelligent AI agents and engineering-driven digital solutions.",
    location: "Pune, Maharashtra, India",
    email: "vedantgore76@gmail.com",
    phone: "+91 9075566961",
    avatar: "/images/profile.jpg",
    resumeUrl: "/resume/Vedant_Gore_Resume.pdf",
    socialLinks: {
      github: "https://github.com/gore-htm905",
      linkedin: "https://linkedin.com/in/vedant-gore-j90755",
      leetcode: "https://leetcode.com/u/vedant_gore17/",
      geeksforgeeks: "https://www.geeksforgeeks.org/profile/vedantgvq0p?tab=activity",
    },
  },
  metrics: [
    { label: "Engineering candidates mentored", value: "150+" },
    { label: "Unique engineering & web projects", value: "16+" },
    { label: "Hardware hackathon", value: "12-hour" },
    { label: "Current leadership", value: "ETSA VP" },
  ],
  skills: [
    {
      title: "Languages",
      skills: ["C++", "Python", "JavaScript", "TypeScript", "HTML", "CSS", "MATLAB", "VHDL", "DSA (C++)"].map((name) => ({ name })),
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React.js", "Next.js", "Node.js", "Express.js", "Tailwind CSS"].map((name) => ({ name })),
    },
    {
      title: "Databases & Backend",
      skills: ["MongoDB", "Supabase (SQL)", "REST APIs"].map((name) => ({ name })),
    },
    {
      title: "AI / ML & Systems",
      skills: ["Agentic AI", "LangChain", "LangGraph", "RAG", "Machine Learning", "Deep Learning", "Control Systems"].map((name) => ({ name })),
    },
    {
      title: "Tools & Deployment",
      skills: ["Git", "GitHub", "Vercel", "Streamlit", "VS Code"].map((name) => ({ name })),
    },
  ] satisfies SkillCategory[],
  projects: [
    // Category 1: Flagship Projects (4 projects: FiberVerse, Asynchronous FIFO, EcoTrack, MHT-CET)
    {
      id: "fiberverse",
      title: "FiberVerse",
      primaryCategory: "flagship",
      category: "Simulation",
      description: "Interactive virtual laboratory for fiber optics that simulates optical communication logic, signal loss, and system parameters in a visual React interface.",
      techStack: ["React.js", "JavaScript", "CSS3", "React Flow"],
      githubUrl: "https://github.com/gore-htm905/fiberverse",
      liveUrl: "https://fiberverse.vercel.app",
      image: "/images/fiberverse.png",
      imageAlt: "FiberVerse optical fiber virtual laboratory dashboard",
      imageWidth: 1915,
      imageHeight: 740,
      imageFit: "cover",
      featured: true,
      order: 1,
    },
    {
      id: "async-fifo",
      title: "Asynchronous FIFO Design",
      primaryCategory: "flagship",
      category: "Hardware",
      description: "Dual-clock asynchronous FIFO digital logic design for cross-clock-domain data transfer with Gray-coded pointers, two-flip-flop synchronizers, and RTL verification.",
      techStack: ["VHDL", "Digital System Design", "Xilinx Vivado", "ModelSim"],
      image: "/images/async-fifo.png",
      imageAlt: "Asynchronous FIFO RTL block diagram",
      imageWidth: 1546,
      imageHeight: 672,
      imageFit: "contain",
      featured: true,
      order: 2,
    },
    {
      id: "ecotrack",
      title: "EcoTrack",
      primaryCategory: "flagship",
      category: "Full-Stack",
      description: "Daily carbon-footprint tracking platform with streak tracking and goal setting to encourage eco-friendly habits, using a JavaScript frontend and Supabase SQL backend.",
      techStack: ["JavaScript", "Supabase", "SQL", "Tailwind CSS"],
      githubUrl: "https://github.com/gore-htm905/carboncal1",
      image: "/images/ecotrack.png",
      imageAlt: "EcoTrack carbon footprint tracker landing page",
      imageWidth: 1440,
      imageHeight: 686,
      imageFit: "cover",
      featured: true,
      order: 3,
    },
    {
      id: "mhtcet-generator",
      title: "MHT-CET Option List Generator",
      primaryCategory: "flagship",
      category: "Full-Stack",
      description: "A counseling tool for Maharashtra engineering aspirants that generates personalized college and branch choice lists for MHT-CET CAP rounds based on marks and preferences.",
      techStack: ["React.js", "MongoDB", "Node.js", "Express.js"],
      githubUrl: "https://github.com/gore-htm905/collegepredictor",
      liveUrl: "https://collegepredictor-five.vercel.app",
      image: "/images/mhtcet-predictor.png",
      imageAlt: "MHT-CET Option List Generator 2026-27 builder interface",
      imageWidth: 1440,
      imageHeight: 800,
      imageFit: "cover",
      featured: true,
      order: 4,
    },

    // Category 2: Professional & Freelance Work
    {
      id: "project-lemon",
      title: "Planto — Plant Care & Discovery",
      primaryCategory: "professional",
      category: "Full-Stack",
      description: "Collaborative web project (Project Lemon) built with the team using Git on a shared codebase. Contributed homepage sections, the video hero, shop page redesign, and GSAP scroll and card animations.",
      techStack: ["React.js", "Vite", "Tailwind CSS", "GSAP", "Supabase"],
      githubUrl: "https://github.com/Git-Vaibhav323/project_lemon",
      liveUrl: "https://planto-2026.netlify.app",
      image: "/images/planto.png",
      imageAlt: "Planto plant care and discovery landing page",
      imageWidth: 1440,
      imageHeight: 800,
      imageFit: "cover",
      featured: false,
      order: 1,
    },
    {
      id: "herofit",
      title: "HeroFit",
      primaryCategory: "professional",
      category: "Full-Stack",
      description: "Responsive, animated gym and fitness web application covering training zones, schedules, and membership pricing, complete with Supabase authentication and protected routes.",
      techStack: ["Next.js", "React.js", "TypeScript", "Supabase", "GSAP", "Framer Motion"],
      githubUrl: "https://github.com/gore-htm905/herofit",
      liveUrl: "https://herofit.vercel.app",
      image: "/images/herofit.png",
      imageAlt: "HeroFit gym web application landing and login screen",
      imageWidth: 1440,
      imageHeight: 680,
      imageFit: "cover",
      featured: false,
      order: 2,
    },
    {
      id: "finance-tracker",
      title: "Finance Tracker (GoalAdviser AI)",
      primaryCategory: "professional",
      category: "Full-Stack",
      description: "India-focused personal finance planner built with HTML, CSS, and JavaScript to track income, expenses, tax and surplus, inflation-adjusted goals, SIP vs lump sum comparisons, and asset allocation.",
      techStack: ["JavaScript", "HTML5", "CSS3", "Chart.js", "GSAP"],
      githubUrl: "https://github.com/gore-htm905/finance-tracker",
      liveUrl: "https://gore-htm905.github.io/finance-tracker/",
      image: "/images/finance-tracker.png",
      imageAlt: "GoalAdviser AI Finance Tracker strategic wealth planning interface",
      imageWidth: 1440,
      imageHeight: 800,
      imageFit: "cover",
      featured: false,
      order: 3,
    },
    {
      id: "nexus26-website",
      title: "NEXUS 2026 — ETSA Fest Portal",
      primaryCategory: "professional",
      category: "Full-Stack",
      description: "Official event website developed for NEXUS 2026, a technical and non-technical college fest organized by the E&TC Student Association (ETSA) at PCCOE, Pune.",
      techStack: ["React.js", "Vite", "Tailwind CSS", "JavaScript"],
      githubUrl: "https://github.com/gore-htm905/nexus26-website",
      liveUrl: "https://nexus26-website-mrk5anpze-vedant905-htms-projects.vercel.app/",
      image: "/images/nexus26.png",
      imageAlt: "NEXUS 26 PCCOE E&TC fest website",
      imageWidth: 1440,
      imageHeight: 800,
      imageFit: "cover",
      featured: false,
      order: 4,
    },

    // Category 3: Engineering & Innovation Lab
    {
      id: "techpath-domain-navigator",
      title: "TechPath Domain Navigator",
      primaryCategory: "engineering",
      category: "AI & Full-Stack",
      description: "Interactive career guidance platform for engineering students to explore 14 technical domains across 5 branches, featuring learning roadmaps, suitability quizzes, domain comparisons, a chatbot, and voice assistance.",
      techStack: ["JavaScript", "HTML5", "CSS3", "Web Speech API"],
      githubUrl: "https://github.com/gore-htm905/techpath-domain-navigator",
      liveUrl: "https://gore-htm905.github.io/techpath-domain-navigator/",
      image: "/images/techpath.png",
      imageAlt: "TechPath Domain Navigator career guidance portal",
      imageWidth: 1440,
      imageHeight: 800,
      imageFit: "cover",
      featured: false,
      order: 1,
    },
    {
      id: "smart-network-monitor",
      title: "Smart Network Monitor",
      primaryCategory: "engineering",
      category: "Core Engineering",
      description: "Cross-stack network monitoring system pairing a C++ CMake backend engine with a web frontend to inspect, track, and visualize network activity.",
      techStack: ["C++", "CMake", "Networking", "Frontend UI"],
      githubUrl: "https://github.com/gore-htm905/smart-network-monitor",
      image: "/images/smart-network-monitor.png",
      imageAlt: "Smart Communication Network Monitoring System topology dashboard",
      imageWidth: 1440,
      imageHeight: 800,
      imageFit: "cover",
      featured: false,
      order: 2,
    },
    {
      id: "spiderlearn",
      title: "SpiderLearn (AdaptLearn)",
      primaryCategory: "engineering",
      category: "AI & Full-Stack",
      description: "Adaptive learning web platform built with React, TypeScript, and Recharts to help students learn continuously and visualize progress at the pace modern AI evolves.",
      techStack: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "Framer Motion"],
      githubUrl: "https://github.com/gore-htm905/spiderlearn",
      liveUrl: "https://spiderlearn.vercel.app",
      image: "/images/spiderlearn.png",
      imageAlt: "AdaptLearn / SpiderLearn analytics and learning dashboard",
      imageWidth: 1440,
      imageHeight: 800,
      imageFit: "cover",
      featured: false,
      order: 3,
    },
    {
      id: "adaptive-pid",
      title: "Adaptive PID Control Comfort Drive",
      primaryCategory: "engineering",
      category: "Simulation",
      description: "Simulation-based vehicle stability platform using adaptive PID control in Python with a React UI to adjust motor torque and suspension for passenger comfort.",
      techStack: ["React.js", "Python", "PID Control", "Numerical Simulation"],
      githubUrl: "https://github.com/gore-htm905/ComfortDrive-AI",
      image: "/images/adaptive-pid.png",
      imageAlt: "Adaptive PID Control Comfort Drive vehicle and road dynamics simulation",
      imageWidth: 1741,
      imageHeight: 807,
      imageFit: "cover",
      featured: false,
      order: 4,
    },
    {
      id: "ev-simulator",
      title: "EV Simulator",
      primaryCategory: "engineering",
      category: "Core Engineering",
      description: "Interactive electric vehicle simulator modeling battery drain, motor efficiency, speed dynamics, and performance parameters in real time.",
      techStack: ["Python", "Streamlit", "Matplotlib", "NumPy"],
      githubUrl: "https://github.com/gore-htm905/ev-simulator-streamlit",
      image: "/images/ev-simulator.png",
      imageAlt: "EV Simulator Eco-Speed Advisory Streamlit chart",
      imageWidth: 1381,
      imageHeight: 587,
      imageFit: "cover",
      featured: false,
      order: 5,
    },
    {
      id: "heart-disease-detection",
      title: "Heart Disease Detection GUI",
      primaryCategory: "engineering",
      category: "Core Engineering",
      description: "MATLAB GUI application for heart disease screening using patient signal processing, feature extraction, and automated classification.",
      techStack: ["MATLAB", "Signal Processing", "Machine Learning"],
      githubUrl: "https://github.com/gore-htm905/Heart-disease-detection-GUI-MATLAB-project",
      image: "/images/heart-disease-detection.png",
      imageAlt: "Heart Disease Detection MATLAB ECG signal analysis GUI",
      imageWidth: 918,
      imageHeight: 670,
      imageFit: "contain",
      featured: false,
      order: 6,
    },
    {
      id: "ai-engineering-lab",
      title: "AI Engineering Lab (LLMs, RAG & Agents)",
      primaryCategory: "engineering",
      category: "AI & Full-Stack",
      description: "Structured AI engineering repository exploring Large Language Models, prompt engineering, vector embeddings with Qdrant, Retrieval-Augmented Generation (RAG), and autonomous AI agents.",
      techStack: ["Python", "LLMs", "RAG", "Qdrant", "AI Agents"],
      githubUrl: "https://github.com/gore-htm905/ai-engineering-project",
      featured: false,
      order: 7,
    },
  ] satisfies Project[],
  experience: [
    {
      role: "Web Development Intern",
      organization: "Assanj Web Agency",
      period: "May 2026 – Jun 2026",
      location: "Remote / Pune",
      type: "Internship",
      points: [
        "Contributed to web application development across frontend design, REST API integration, and database management.",
        "Collaborated with cross-functional teams on responsive, user-focused digital solutions.",
        "Worked on mobile responsiveness and Core Web Vitals performance improvements.",
      ],
    },
    {
      role: "Student Mentor & Counselor Intern",
      organization: "GanitAnk",
      period: "Jul 2025 – Sep 2025",
      location: "Pune, India",
      type: "Internship",
      points: [
        "Mentored 150+ engineering aspirants and prepared college and branch shortlists based on student interests and goals.",
        "Delivered one-to-one counseling sessions about admissions and academic pathways for students and parents.",
      ],
    },
  ] satisfies Experience[],
  leadership: [
    {
      role: "Vice President",
      organization: "ETSA (E&TC Student Association), PCCOE",
      period: "Sep 2026 – Present",
      points: [
        "Lead student-body initiatives, direct executive committees, and oversee department technical events and student engagement.",
        "Manage event budgets, inter-departmental communication, and faculty approvals.",
      ],
    },
    {
      role: "Public Relations Officer",
      organization: "ETSA, PCCOE",
      period: "Jul 2025 – Aug 2026",
      points: [
        "Coordinated technical workshops and expert sessions, serving as a liaison between students, faculty, and leadership.",
        "Organized a 12-hour hardware hackathon and coordinated DSP project presentations.",
      ],
    },
  ],
  education: [
    {
      degree: "B.Tech in Electronics & Telecommunication Engineering",
      institution: "Pimpri Chinchwad College of Engineering (PCCOE), Pune",
      period: "Pursuing",
      status: "Undergraduate",
    },
    {
      degree: "Higher Secondary Certificate (XII Class)",
      institution: "Nirala Junior College, Nagpur",
      period: "Completed",
      status: "HSC",
    },
    {
      degree: "Secondary School Certificate (X Class)",
      institution: "St. John High School, Pulgaon",
      period: "Completed",
      status: "SSC",
    },
  ],
} as const;

export function getUniqueProjects(): Project[] {
  const seen = new Set<string>();
  return PORTFOLIO_DATA.projects.filter((project) => {
    if (seen.has(project.id)) return false;
    seen.add(project.id);
    return true;
  });
}

export function getProjectsByPrimaryCategory(categoryId: PrimaryProjectCategory): Project[] {
  return getUniqueProjects()
    .filter((project) => project.primaryCategory === categoryId)
    .sort((a, b) => a.order - b.order);
}

export function getTotalUniqueProjectsCount(): number {
  return getUniqueProjects().length;
}

export function getCategoryProjectCount(categoryId: PrimaryProjectCategory): number {
  return getProjectsByPrimaryCategory(categoryId).length;
}

export type PortfolioData = typeof PORTFOLIO_DATA;
