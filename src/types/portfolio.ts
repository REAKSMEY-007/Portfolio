import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type ProjectCategory =
  | "Branding"
  | "Social Media"
  | "Print Design"
  | "Motion"
  | "Illustrator"
  | "InDesign"
  | "After Effects"
  | "SketchUp"
  | "Animate";

export type ProjectFilter = "All" | ProjectCategory | "Photoshop";

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  videoUrl?: string;
  category: ProjectCategory;
  tags: string[];
  year: number;
  featured?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  downloadUrl?: string;
  highlights: string[];
}

export type SkillIcon = "web" | "design" | "systems" | "soft";

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillIcon;
  description: string;
  skills: string[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
  tags?: string[];
}

export interface Language {
  name: string;
  level: string;
}

export type HobbyIcon = "book" | "sparkles" | "cpu" | "play" | "camera" | "video";

export interface Hobby {
  name: string;
  icon: HobbyIcon;
}

export interface ProfileStat {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  role: string;
  roles: string[];
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  avatar: string;
  resumeUrl: string;
  availability: string;
  githubUrl: string;
  stats: ProfileStat[];
}

export interface NavLink {
  label: string;
  href: string;
}

export type SectionKey = "projects" | "skills" | "experience" | "contact";

export interface SectionHeading {
  eyebrow: string;
  title: string;
  description: string;
}

export type SectionCopy = Record<SectionKey, SectionHeading>;

export type BadgeTone = "indigo" | "neutral" | "amber" | "emerald";

export interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
  icon?: ReactNode;
}

export interface SectionTitleProps {
  eyebrow: string;
  index?: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
  align?: "left" | "center";
  className?: string;
}

export interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export interface ContactMethod {
  label: string;
  value: string;
  href?: string;
  icon: LucideIcon;
  external?: boolean;
  copyValue?: string;
}

export type ContactFormStatus = "idle" | "submitting" | "success" | "error";

export type RevealDirection = "up" | "down" | "left" | "right";

export interface ScrollRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}

export interface TypewriterProps {
  phrases: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  loop?: boolean;
  startOnView?: boolean;
  showCursor?: boolean;
  className?: string;
  cursorClassName?: string;
}
