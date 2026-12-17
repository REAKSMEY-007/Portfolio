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
  role: "Graphic Designer | Social Media Designer",
  roles: [
    "Graphic Designer",
    "Social Media Designer",
    "Motion & Print Designer",
  ],
  tagline:
    "Graphic designer crafting bold brands, engaging social content, and clean visuals that tell a story.",
  bio: "Creative graphic designer with hands-on experience in brand identity, social media content, print layouts, and motion graphics. Skilled across the Adobe Creative Suite, I turn ideas into clear, memorable visuals that connect with audiences and support real business goals.",
  location:
    "No. House 159, Lum Street, Svay Roleung Village, Sangkat O Bek Knam, Khan Sen Sok, Phnom Penh, Cambodia",
  email: "lovelove0969935644@gmail.com",
  phone: "066530609",
  avatar: publicAsset("profile.png"),
  resumeUrl: publicAsset("Duong_Reaksmey_CV.pdf"),
  availability: "Open to graphic design roles & freelance projects",
  githubUrl: "https://github.com/REAKSMEY-007",
  stats: [
    { value: "20+", label: "Design projects" },
    { value: "4", label: "Showcase works" },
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
    title: "Selected work",
    description:
      "A look at my recent graphic design work.",
  },
  skills: {
    eyebrow: "Creative toolbox",
    title: "Skills & tools",
    description:
      "The design tools and creative skills I use to bring ideas to life across print, digital, and motion.",
  },
  experience: {
    eyebrow: "My journey",
    title: "Experience & education",
    description:
      "The roles, training, and lessons that shaped how I design, think, and collaborate.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's create something together",
    description:
      "I'm open to graphic design roles and freelance projects. Have a brand, campaign, or idea in mind? Let's talk.",
  },
};

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  "All",
  "Branding",
  "Print Design",
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "car-design",
    title: "Car Design (SketchUp)",
    summary: "A car design modeled and rendered in SketchUp.",
    description:
      "A car design project created in SketchUp, showcasing 3D modeling and visual presentation.",
    image: publicAsset("projects/car-design.png"),
    category: "Branding",
    tags: ["SketchUp", "3D Modeling", "Car Design"],
    year: 2025,
    featured: true,
    downloadUrl: publicAsset("projects/car-design-sketchup.pdf"),
    highlights: [
      "Modeled and rendered in SketchUp.",
      "Presented as a clean visual design piece.",
    ],
  },
  {
    id: "vivo-booth",
    title: "VIVO Booth Design",
    summary: "Exhibition booth design concept for VIVO.",
    description:
      "A booth design created for VIVO, focusing on brand visibility, layout, and presentation.",
    image: publicAsset("projects/VIVO-booth.png"),
    category: "Print Design",
    tags: ["Booth Design", "Branding", "Layout"],
    year: 2025,
    featured: true,
    highlights: [
      "Designed an eye-catching booth layout for brand promotion.",
      "Balanced visuals and space for clear product presentation.",
    ],
  },
  {
    id: "booth-design-01",
    title: "Booth Design 01",
    summary: "Exhibition booth design concept.",
    description:
      "An exhibition booth design showcasing structure, branding, and visual layout.",
    image: publicAsset("projects/Booth-01.jpg"),
    category: "Print Design",
    tags: ["Booth Design", "Exhibition", "Branding"],
    year: 2025,
    highlights: [
      "Created a clean booth concept with strong brand presence.",
      "Planned layout for visibility and visitor flow.",
    ],
  },
  {
    id: "booth-design-02",
    title: "Booth Design 02",
    summary: "Exhibition booth design concept.",
    description:
      "An exhibition booth design focused on visual impact and practical display layout.",
    image: publicAsset("projects/Booth-02.jpg"),
    category: "Print Design",
    tags: ["Booth Design", "Exhibition", "Layout"],
    year: 2025,
    highlights: [
      "Designed a visually engaging exhibition booth concept.",
      "Focused on clear branding and display structure.",
    ],
  },
];

export const SKILLS_DATA: SkillCategory[] = [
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
    id: "digital-media",
    title: "Digital & Social Media",
    icon: "web",
    description: "Content designed for screens and social platforms.",
    skills: [
      "Social Media Design",
      "Content Creation",
      "Poster & Banner Design",
      "Photo Editing",
      "Motion Graphics",
      "Basic Video Editing",
    ],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    icon: "soft",
    description: "Habits and people skills that support great design work.",
    skills: [
      "Creativity",
      "Communication skills",
      "Time management",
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
  { name: "Exploring design trends & inspiration", icon: "sparkles" },
  { name: "Photography & visual storytelling", icon: "play" },
  { name: "Learning new creative tools", icon: "cpu" },
  { name: "Reading about branding & art", icon: "book" },
];
