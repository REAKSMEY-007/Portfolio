import type {
  Education,
  Experience,
  Hobby,
  Language,
  NavLink,
  Profile,
  Project,
  ProjectFilter,
  SectionCopy,
  SkillCategory,
} from "../types/portfolio";

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const DEVELOPER_PROFILE: Profile = {
  name: "Duong Reaksmey",
  role: "IT & Full-Stack Web Developer | Multimedia Designer",
  roles: [
    "IT & Full-Stack Web Developer",
    "Multimedia Designer",
    "MIS Student",
  ],
  tagline:
    "MIS student building practical web, design, and IT solutions while growing into a well-rounded IT professional.",
  bio: "Motivated Information Technology (MIS) student at SETEC Institute seeking an entry-level position to apply academic knowledge and technical skills in a real-world environment, gain hands-on experience, and contribute to organizational goals while continuing to grow as an IT professional.",
  location:
    "No. House 159, Lum Street, Svay Roleung Village, Sangkat O Bek Knam, Khan Sen Sok, Phnom Penh, Cambodia",
  email: "lovelove0969935644@gmail.com",
  phone: "066530609",
  avatar: publicAsset("profile.png"),
  resumeUrl: publicAsset("Duong_Reaksmey_CV.pdf"),
  availability: "Open to entry-level IT & web development roles",
  githubUrl: "https://github.com/REAKSMEY-007",
  stats: [
    { value: "3rd", label: "Year MIS student" },
    { value: "4", label: "Showcase projects" },
    { value: "2", label: "Work experiences" },
  ],
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const SECTION_COPY: SectionCopy = {
  projects: {
    eyebrow: "Portfolio",
    title: "Selected projects",
    description:
      "Web apps, design systems, and IT projects. Filter by category or search by name and technology.",
  },
  skills: {
    eyebrow: "Creative toolbox",
    title: "Skills & superpowers",
    description:
      "A playful mix of code, design, systems, and people skills — the tools I use to turn ideas into real things.",
  },
  experience: {
    eyebrow: "My journey",
    title: "Experience & education",
    description:
      "The chapters, roles, and lessons that shaped how I build, learn, and collaborate.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something together",
    description:
      "I'm open to freelance work and full-time roles across frontend, design, and IT. Have a project in mind or just want to say hi? Drop me a line.",
  },
};

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  "All",
  "Web Dev",
  "Design & Media",
  "IT & Systems",
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "enterprise-web-application",
    title: "Enterprise Web Application (Laravel & Angular)",
    summary:
      "A full-stack enterprise management app built with Angular and Laravel, backed by MySQL.",
    description:
      "An enterprise web application developed to practice full-stack architecture and clean separation between client and server. The Angular frontend handles routing, forms, and role-based views, while the Laravel API provides authentication, validation, and database access through Eloquent. The project strengthened my understanding of REST-style APIs, relational data modeling, and deployment workflows.",
    image: publicAsset("projects/project-1.jpg"),
    category: "Web Dev",
    tags: ["Angular", "Laravel", "PHP", "MySQL", "HTML", "CSS"],
    year: 2025,
    featured: true,
    repoUrl: "https://github.com/REAKSMEY-007",
    highlights: [
      "Built a typed Angular frontend with reusable components and routing.",
      "Developed a Laravel REST API with authentication and validation.",
      "Designed a normalized MySQL schema for users, records, and reports.",
      "Connected the full stack with environment-based API configuration.",
    ],
  },
  {
    id: "vmware-network-virtualization-lab",
    title: "VMware Network Virtualization Lab",
    summary:
      "A SETEC Institute academic project building and testing a virtual network with VMware Workstation.",
    description:
      "A hands-on virtualization lab created for my SETEC Institute coursework. I configured multiple Windows virtual machines inside VMware Workstation, set up host-only and NAT network segments, and tested communication, file sharing, and basic troubleshooting between hosts. The lab serves as a safe environment for practicing system administration and network configuration without physical hardware.",
    image: publicAsset("projects/project-2.jpg"),
    category: "IT & Systems",
    tags: [
      "VMware Workstation",
      "Windows OS",
      "Network Configuration",
      "Virtualization",
    ],
    year: 2025,
    featured: true,
    highlights: [
      "Deployed and configured multiple Windows virtual machines.",
      "Set up host-only and NAT networking for isolated testing.",
      "Verified connectivity, file sharing, and shared folders between VMs.",
      "Documented the setup as a repeatable academic lab exercise.",
    ],
  },
  {
    id: "brand-identity-multimedia-campaign",
    title: "Brand Identity & Multimedia Campaign",
    summary:
      "A multimedia brand package combining identity design, print layouts, and social video assets.",
    description:
      "A creative project informed by SETEC Institute coursework and my social media management work. The campaign includes a visual identity, print-ready layouts, and short-form motion assets designed for Facebook and other digital channels. I worked across Adobe Illustrator, InDesign, Premiere Pro, After Effects, and Animate to keep the brand consistent from static posts to animated content.",
    image: publicAsset("projects/project-3.jpg"),
    category: "Design & Media",
    tags: [
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Premiere Pro",
      "After Effects",
      "Animate",
    ],
    year: 2025,
    featured: true,
    highlights: [
      "Developed a cohesive brand identity and reusable social templates.",
      "Created print layouts with InDesign for campaign collateral.",
      "Edited short-form promotional videos in Premiere Pro.",
      "Animated logo and post assets with After Effects and Animate.",
    ],
  },
  {
    id: "nodejs-custom-tech-project",
    title: "Node.js & JavaScript Custom Tech Project",
    summary:
      "A self-directed Node.js project exploring server-side JavaScript, routing, and dynamic pages.",
    description:
      "A custom tech project built to strengthen my backend fundamentals with Node.js and vanilla JavaScript. It includes a small HTTP server, modular route handling, static file serving, and dynamically rendered HTML pages. I used the project to practice asynchronous JavaScript, error handling, and project structure while self-learning through documentation and YouTube tutorials.",
    image: publicAsset("projects/project-4.jpg"),
    category: "Web Dev",
    tags: ["Node.js", "JavaScript", "HTML", "CSS"],
    year: 2024,
    repoUrl: "https://github.com/REAKSMEY-007",
    highlights: [
      "Built a modular Node.js server with route handling.",
      "Served static assets and dynamically rendered HTML pages.",
      "Practiced async JavaScript, error handling, and clean folder structure.",
      "Documented setup steps and learning notes for future reference.",
    ],
  },
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: "web-dev",
    title: "Web Dev",
    icon: "web",
    description: "Frontend, backend, and database fundamentals.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Angular",
      "Node.js",
      "PHP",
      "Laravel",
    ],
  },
  {
    id: "adobe-suite",
    title: "Adobe Creative Suite",
    icon: "design",
    description: "Design, layout, photo editing, and motion graphics.",
    skills: [
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Premiere Pro",
      "After Effects",
      "Animate",
    ],
  },
  {
    id: "it-systems",
    title: "IT / Infrastructure",
    icon: "systems",
    description: "Virtualization, hardware, and Windows environments.",
    skills: [
      "VMware Workstation",
      "Network configuration & virtualization",
      "Computer hardware troubleshooting",
      "Windows operating systems",
    ],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    icon: "soft",
    description: "Communication and habits for collaborative work.",
    skills: [
      "Communication skills",
      "Time management",
      "Adaptability & flexibility",
      "Collaboration & teamwork",
    ],
  },
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "facebook-management",
    role: "Facebook Management",
    organization: "MSA Marketing Solution Asia Ltd",
    period: "Mar 2025 — Current",
    location: "Phnom Penh, Cambodia",
    description:
      "Manage the company's Facebook page and day-to-day digital content.",
    highlights: [
      "Plan and publish day-to-day Facebook content for the company page.",
      "Keep the brand voice and visual style consistent across posts.",
      "Monitor engagement and respond to audience messages.",
    ],
    tags: ["Social Media", "Content Management", "Facebook", "Communication"],
  },
  {
    id: "restaurant-service",
    role: "Waiter — Customer Service Experience",
    organization: "Restaurant Service",
    period: "Feb 2024 — Feb 2025",
    location: "Phnom Penh, Cambodia",
    description:
      "Provided direct customer service and built communication skills in a fast-paced environment.",
    highlights: [
      "Served customers directly and handled requests with patience.",
      "Coordinated with the team during busy service periods.",
      "Developed clear communication and quick problem-solving habits.",
    ],
    tags: ["Customer Service", "Communication", "Teamwork"],
  },
];

export const EDUCATION_DATA: Education[] = [
  {
    id: "setec-institute",
    degree: "B.S. in Management Information Systems (MIS), 3rd Year",
    institution: "SETEC Institute",
    period: "2024 — Current",
    description:
      "Currently in my third year of Management Information Systems, combining business processes with web development, databases, and IT infrastructure.",
    tags: ["MIS", "Web Development", "Databases", "Networking"],
  },
  {
    id: "sorkeng-kan-tue-high-school",
    degree: "High School Diploma",
    institution: "Sorkeng Kan Tue II High School",
    period: "2011 — 2023",
    description:
      "Completed secondary education in Cambodia before continuing into Information Technology at SETEC Institute.",
    tags: ["Secondary Education"],
  },
];

export const LANGUAGES_DATA: Language[] = [
  { name: "Khmer", level: "Native" },
  { name: "English", level: "Good - Writing" },
];

export const HOBBIES_DATA: Hobby[] = [
  { name: "Reading IT information online", icon: "book" },
  { name: "Learning new Artificial Intelligence", icon: "sparkles" },
  { name: "Building Custom Tech Projects", icon: "cpu" },
  {
    name: "Self-Learning Tech Solutions via YouTube Tutorials",
    icon: "play",
  },
];
