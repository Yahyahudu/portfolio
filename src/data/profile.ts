// Centralized CV / content data for the portfolio.
// Edit this file to update the site's content.

export const profile = {
  name: "Yahaya Hudu Garba",
  firstName: "Yahaya",
  lastName: "Hudu Garba",
  initial: "Y",
  title: "Full Stack Software Engineer",
  location: "Abuja, Nigeria",
  email: "huduyahaya001@gmail.com",
  phone: "07062509656",
  phoneHref: "+2347062509656",
  tagline:
    "Building scalable, secure, and high-performance web & mobile applications that solve real-world business problems — from elegant UIs to robust backend architectures.",
  metaDescription:
    "Yahaya Hudu Garba - Full Stack Software Engineer | Flutter, Laravel, ASP.NET Core & Next.js Developer based in Abuja, Nigeria",
  rotatingTitles: [
    "Full Stack Software Engineer",
    "Flutter Developer",
    "Laravel Developer",
    "ASP.NET Core Developer",
    "Next.js Developer",
    "Mobile App Developer",
    "REST API Specialist",
  ],
};

export const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const about = {
  yearsExperience: "10+ Years Exp.",
  paragraphs: [
    {
      text: "I'm a dedicated Full Stack Software Engineer based in Abuja, Nigeria, with deep expertise in Flutter, Laravel, ASP.NET Core, and Next.js. I specialize in crafting scalable, secure, and high-performance digital solutions that address real-world business challenges.",
      strong: "Flutter, Laravel, ASP.NET Core, and Next.js",
    },
    {
      text: "My approach combines clean architecture with intuitive user experiences — ensuring every project I deliver is maintainable, efficient, and built to last. I've had the privilege of developing software for businesses, NGOs, and organizations, managing the full lifecycle from planning and UI design through to deployment and ongoing maintenance.",
    },
    {
      text: "My goal is simple: to build software that genuinely improves how businesses operate and how people live.",
      em: true,
    },
  ],
  quickInfo: [
    { label: "Location", value: "Abuja, Nigeria" },
    { label: "Focus", value: "Full Stack & Mobile" },
  ],
};

export type SkillCategory = {
  icon: string;
  title: string;
  color: "indigo" | "blue" | "teal" | "purple" | "emerald";
  skills: string[];
  span?: boolean;
};

export const skillCategories: SkillCategory[] = [
  {
    icon: "Code2",
    title: "Programming & Frameworks",
    color: "indigo",
    skills: [
      "Flutter",
      "Dart",
      "Laravel",
      "PHP",
      "ASP.NET Core",
      "C#",
      "Next.js",
      "React",
    ],
  },
  {
    icon: "Server",
    title: "Backend & APIs",
    color: "blue",
    skills: [
      "RESTful API Development",
      "Authentication Systems",
      "Backend Architecture",
      "API Integration",
    ],
  },
  {
    icon: "Database",
    title: "Databases",
    color: "teal",
    skills: ["MySQL", "SQL Server", "Firebase"],
  },
  {
    icon: "GitBranch",
    title: "Tools & Practices",
    color: "purple",
    skills: ["Git", "Clean Architecture", "Responsive UI", "CMS Development"],
  },
  {
    icon: "Layers",
    title: "Software Engineering",
    color: "emerald",
    skills: [
      "Full Stack Development",
      "Mobile App Development",
      "Web App Development",
    ],
    span: true,
  },
];

export type Service = {
  icon: string;
  title: string;
  color: string;
};

export const services: Service[] = [
  { icon: "Globe", title: "Full Stack Web Development", color: "text-indigo-500" },
  { icon: "Smartphone", title: "Mobile App Development", color: "text-blue-500" },
  { icon: "Cpu", title: "Flutter Development", color: "text-teal-500" },
  { icon: "FileCode", title: "Laravel Development", color: "text-purple-500" },
  { icon: "Box", title: "ASP.NET Core Development", color: "text-emerald-500" },
  { icon: "Rocket", title: "Next.js Development", color: "text-orange-500" },
  { icon: "Webhook", title: "REST API Development", color: "text-pink-500" },
  { icon: "PenTool", title: "CMS Development", color: "text-cyan-500" },
  { icon: "ShieldCheck", title: "Software Consulting", color: "text-green-500" },
];

export type Project = {
  title: string;
  badge: string;
  badgeColor: "indigo" | "blue" | "teal" | "purple";
  gradient: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Nigerian Cancer Society Digital Management Platform",
    badge: "Laravel",
    badgeColor: "indigo",
    gradient: "from-indigo-500 to-blue-500",
    description:
      "A comprehensive digital management platform featuring content publishing workflows, role-based access control, ERP functionality, donation management, and a centralized administrative dashboard.",
    tags: ["Laravel", "MySQL", "REST API", "CMS"],
  },
  {
    title: "Sadaqah Jariyah Donation Management System",
    badge: "ASP.NET Core",
    badgeColor: "blue",
    gradient: "from-blue-500 to-teal-500",
    description:
      "A secure donation management system with streamlined donation processing, an administrative dashboard, comprehensive transaction management, and real-time donation tracking capabilities.",
    tags: ["ASP.NET Core", "SQL Server", "REST API"],
  },
  {
    title: "Zaheerah Ventures CMS",
    badge: "Laravel",
    badgeColor: "teal",
    gradient: "from-teal-500 to-emerald-500",
    description:
      "A scalable business content management system built with an emphasis on performance, clean architecture, maintainability, and long-term scalability.",
    tags: ["Laravel", "MySQL"],
  },
  {
    title: "H-Track Hospital Management App",
    badge: "Flutter",
    badgeColor: "purple",
    gradient: "from-purple-500 to-pink-500",
    description:
      "A cross-platform hospital management application with bed reservation, dual user/admin dashboards, booking management, real-time bed availability tracking, and push notifications.",
    tags: ["Flutter", "Firebase", "REST API"],
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Full Stack Developer",
    company: "XenonScape Limited",
    period: "2022 – Present",
    bullets: [
      "Developed multiple CMS platforms using Laravel for diverse business needs.",
      "Built enterprise web applications using ASP.NET Core with scalable backend architectures.",
      "Designed and implemented secure authentication systems.",
      "Delivered high-performance business management systems in collaboration with cross-functional teams.",
    ],
  },
  {
    role: "Freelance Full Stack Software Engineer",
    company: "Self-employed",
    period: "Ongoing",
    bullets: [
      "Built cross-platform mobile applications using Flutter for various clients.",
      "Designed and implemented RESTful APIs integrated seamlessly with mobile and web frontends.",
      "Developed secure donation systems for humanitarian organizations.",
      "Managed the complete software development lifecycle — from UI/UX design to deployment and maintenance.",
    ],
  },
];

export const education = {
  degree: {
    icon: "GraduationCap",
    title: "Bachelor of Science (B.Sc.)",
    field: "Chemistry",
    school: "Kebbi State University of Science and Technology",
  },
  certifications: {
    icon: "Award",
    title: "Certifications",
    note: "Professional certifications coming soon.",
    subnote:
      "Currently pursuing additional industry credentials to complement hands-on experience.",
  },
};

export type Achievement = {
  icon: string;
  text: string;
  color: string;
};

export const achievements: Achievement[] = [
  { icon: "CheckCircle", text: "Developed multiple production-ready CMS platforms", color: "text-indigo-500" },
  { icon: "Building2", text: "Built scalable enterprise web applications", color: "text-blue-500" },
  { icon: "HeartHandshake", text: "Developed secure donation management platforms", color: "text-teal-500" },
  { icon: "Smartphone", text: "Built cross-platform mobile applications", color: "text-purple-500" },
  { icon: "Users", text: "Delivered software for NGOs and private organizations", color: "text-emerald-500" },
  { icon: "Route", text: "Managed projects from design through deployment", color: "text-orange-500" },
];

export const testimonials = [
  { quote: "Testimonial placeholder — client feedback coming soon.", author: "Future Client" },
  { quote: "Testimonial placeholder — client feedback coming soon.", author: "Future Client" },
];

export const socialLinks = [
  { icon: "github", label: "GitHub (placeholder)", href: "#" },
  { icon: "linkedin", label: "LinkedIn (placeholder)", href: "#" },
  { icon: "x", label: "Twitter/X (placeholder)", href: "#" },
  { icon: "globe", label: "Portfolio (placeholder)", href: "#" },
] as const;
