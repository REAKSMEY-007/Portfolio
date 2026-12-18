import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Camera,
  Clock,
  Layout,
  MessageCircle,
  Monitor,
  MousePointerClick,
  Palette,
  PenTool,
  Puzzle,
  Sparkles,
  SwatchBook,
  Type,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  PROJECTS_DATA,
  SECTION_COPY,
  SKILLS_DATA,
} from "../../constants/portfolioData";
import type { Project, SkillIcon } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { projectThumbnail } from "../../utils/projectMedia";

import ProjectModal from "../ui/ProjectModal";
import ScrollReveal from "../ui/ScrollReveal";
import SectionTitle from "../ui/SectionTitle";
import SpotlightCard from "../ui/SpotlightCard";
import photoshopLogo from "../../assets/icons/photoshop.svg";
import illustratorLogo from "../../assets/icons/illustrator.svg";
import indesignLogo from "../../assets/icons/indesign.svg";
import premiereProLogo from "../../assets/icons/premierepro.svg";
import afterEffectsLogo from "../../assets/icons/aftereffects.svg";
import sketchupLogo from "../../assets/icons/sketchup.svg";
import blenderLogo from "../../assets/icons/blender.svg";
import animateLogo from "../../assets/icons/animate.svg";

const SKILL_TONES: Record<
  SkillIcon,
  {
    icon: LucideIcon;
    iconClass: string;
    glow: string;
    aura: string;
    border: string;
    shadow: string;
    ribbon: string;
    label: string;
  }
> = {
  web: {
    icon: Monitor,
    iconClass: "bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/30",
    glow: "99, 102, 241",
    aura: "bg-indigo-500/25",
    border: "hover:border-indigo-400/50",
    shadow: "hover:shadow-[0_0_70px_-25px_rgba(99,102,241,0.95)]",
    ribbon: "from-indigo-500/20 via-cyan-500/10 to-transparent",
    label: "Create",
  },
  design: {
    icon: Palette,
    iconClass: "bg-fuchsia-500/15 text-fuchsia-300 ring-1 ring-fuchsia-400/30",
    glow: "217, 70, 239",
    aura: "bg-fuchsia-500/25",
    border: "hover:border-fuchsia-400/50",
    shadow: "hover:shadow-[0_0_70px_-25px_rgba(217,70,239,0.95)]",
    ribbon: "from-fuchsia-500/20 via-rose-500/10 to-transparent",
    label: "Design",
  },
  systems: {
    icon: PenTool,
    iconClass: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30",
    glow: "16, 185, 129",
    aura: "bg-emerald-500/25",
    border: "hover:border-emerald-400/50",
    shadow: "hover:shadow-[0_0_70px_-25px_rgba(16,185,129,0.95)]",
    ribbon: "from-emerald-500/20 via-teal-500/10 to-transparent",
    label: "Craft",
  },
  soft: {
    icon: Users,
    iconClass: "bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30",
    glow: "6, 182, 212",
    aura: "bg-cyan-500/25",
    border: "hover:border-cyan-400/50",
    shadow: "hover:shadow-[0_0_70px_-25px_rgba(6,182,212,0.95)]",
    ribbon: "from-cyan-500/20 via-sky-500/10 to-transparent",
    label: "Connect",
  },
};

const BENTO_SPANS: Record<string, string> = {
  "adobe-suite": "md:col-span-1 lg:col-span-1",
  "3d-tools": "md:col-span-1 lg:col-span-1",
  "creative-tools": "md:col-span-1 lg:col-span-1",
  "soft-skills": "md:col-span-1 lg:col-span-1",
};

function LogoImage({
  src,
  size = 16,
  width,
  height,
  className,
}: {
  src: string;
  size?: number;
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      style={{ width: width ?? size, height: height ?? size }}
      className={cn("shrink-0 object-contain", className)}
    />
  );
}





const ICON_SIZE = 40;

const SKILL_ICONS: Record<string, ReactNode> = {
  "Logo Design": <PenTool aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-fuchsia-500 dark:text-fuchsia-300" />,
  "Brand Identity": <SwatchBook aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-indigo-500 dark:text-indigo-300" />,
  Typography: <Type aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-sky-500 dark:text-sky-300" />,
  "Color Theory": <Palette aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-rose-500 dark:text-rose-300" />,
  "Layout Design": <Layout aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-emerald-500 dark:text-emerald-300" />,
  Photoshop: <LogoImage src={photoshopLogo} size={ICON_SIZE} />,
  Illustrator: <LogoImage src={illustratorLogo} size={ICON_SIZE} />,
  InDesign: <LogoImage src={indesignLogo} size={ICON_SIZE} />,
  "Premiere Pro": <LogoImage src={premiereProLogo} size={ICON_SIZE} />,
  "After Effects": <LogoImage src={afterEffectsLogo} size={ICON_SIZE} />,
  Animate: <LogoImage src={animateLogo} size={ICON_SIZE} />,
  SketchUp: <LogoImage src={sketchupLogo} size={ICON_SIZE} />,
  "Blender (3D)": <LogoImage src={blenderLogo} size={ICON_SIZE} />,
  Photography: <Camera aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-amber-500 dark:text-amber-300" />,
  Communication: (
    <MessageCircle aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-sky-500 dark:text-sky-300" />
  ),
  "Time Management": (
    <Clock aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-amber-500 dark:text-amber-300" />
  ),
  "Adaptability & Flexibility": (
    <Sparkles aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-fuchsia-500 dark:text-fuchsia-300" />
  ),
  "Collaboration & Teamwork": (
    <Users aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-fuchsia-500 dark:text-fuchsia-300" />
  ),
  "Problem Solving": (
    <Puzzle aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-emerald-500 dark:text-emerald-300" />
  ),
  "UX Design": (
    <MousePointerClick aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-indigo-500 dark:text-indigo-300" />
  ),
};

const SKILL_GLOWS: Record<string, string> = {
  "Logo Design": "hover:border-fuchsia-400/40 hover:shadow-fuchsia-500/20",
  "Brand Identity": "hover:border-indigo-400/40 hover:shadow-indigo-500/20",
  Typography: "hover:border-sky-400/40 hover:shadow-sky-500/20",
  "Color Theory": "hover:border-rose-400/40 hover:shadow-rose-500/20",
  "Layout Design": "hover:border-emerald-400/40 hover:shadow-emerald-500/20",
  "Visual Storytelling": "hover:border-amber-400/40 hover:shadow-amber-500/20",
  Photoshop: "hover:border-sky-400/40 hover:shadow-sky-500/20",
  Illustrator: "hover:border-orange-400/40 hover:shadow-orange-500/20",
  InDesign: "hover:border-pink-400/40 hover:shadow-pink-500/20",
  "Premiere Pro": "hover:border-violet-400/40 hover:shadow-violet-500/20",
  "After Effects": "hover:border-indigo-400/40 hover:shadow-indigo-500/20",
  Animate: "hover:border-red-400/40 hover:shadow-red-400/20",
  SketchUp: "hover:border-red-400/40 hover:shadow-red-500/20",
  "Social Media Design": "hover:border-cyan-400/40 hover:shadow-cyan-500/20",
  "Content Creation": "hover:border-violet-400/40 hover:shadow-violet-500/20",
  "Poster & Banner Design": "hover:border-pink-400/40 hover:shadow-pink-500/20",
  "Photo Editing": "hover:border-sky-400/40 hover:shadow-sky-500/20",
  "Motion Graphics": "hover:border-indigo-400/40 hover:shadow-indigo-500/20",
  "Basic Video Editing": "hover:border-emerald-400/40 hover:shadow-emerald-500/20",
  "Blender (3D)": "hover:border-orange-400/40 hover:shadow-orange-500/20",
  Photography: "hover:border-amber-400/40 hover:shadow-amber-500/20",
  Communication: "hover:border-sky-400/40 hover:shadow-sky-500/20",
  "Time Management": "hover:border-amber-400/40 hover:shadow-amber-500/20",
  "Adaptability & Flexibility": "hover:border-fuchsia-400/40 hover:shadow-fuchsia-500/20",
  "Collaboration & Teamwork": "hover:border-fuchsia-400/40 hover:shadow-fuchsia-500/20",
  "Problem Solving": "hover:border-emerald-400/40 hover:shadow-emerald-500/20",
  "UX Design": "hover:border-indigo-400/40 hover:shadow-indigo-500/20",
};

const SKILL_LEVELS: Record<string, string> = {
  "Logo Design": "Brand", "Brand Identity": "Brand", Typography: "Brand", "Color Theory": "Brand", "Layout Design": "Brand", "Visual Storytelling": "Brand",
  Photoshop: "Adobe", Illustrator: "Adobe", InDesign: "Adobe", "Premiere Pro": "Adobe", "After Effects": "Adobe", Animate: "Adobe", SketchUp: "3D", "Blender (3D)": "3D", Photography: "Creative",
  "Social Media Design": "Digital", "Content Creation": "Digital", "Poster & Banner Design": "Digital", "Photo Editing": "Digital", "Motion Graphics": "Digital", "Basic Video Editing": "Digital",
  Communication: "Soft", "Time Management": "Soft", "Adaptability & Flexibility": "Soft", "Collaboration & Teamwork": "Soft", "Problem Solving": "Soft", "UX Design": "UX",
};

const SKILL_ICON_GLOWS: Record<string, string> = {
  "Logo Design": "bg-fuchsia-500/25",
  "Brand Identity": "bg-indigo-500/25",
  Typography: "bg-sky-500/25",
  "Color Theory": "bg-rose-500/25",
  "Layout Design": "bg-emerald-500/25",
  "Visual Storytelling": "bg-amber-500/25",
  Photoshop: "bg-sky-500/25",
  Illustrator: "bg-orange-500/25",
  InDesign: "bg-pink-500/25",
  "Premiere Pro": "bg-violet-500/25",
  "After Effects": "bg-indigo-500/25",
  Animate: "bg-red-400/25",
  SketchUp: "bg-red-500/25",
  "Social Media Design": "bg-cyan-500/25",
  "Content Creation": "bg-violet-500/25",
  "Poster & Banner Design": "bg-pink-500/25",
  "Photo Editing": "bg-sky-500/25",
  "Motion Graphics": "bg-indigo-500/25",
  "Basic Video Editing": "bg-emerald-500/25",
  "Blender (3D)": "bg-orange-500/25",
  Photography: "bg-amber-500/25",
  Communication: "bg-sky-500/25",
  "Time Management": "bg-amber-500/25",
  "Adaptability & Flexibility": "bg-fuchsia-500/25",
  "Collaboration & Teamwork": "bg-fuchsia-500/25",
  "Problem Solving": "bg-emerald-500/25",
  "UX Design": "bg-indigo-500/25",
};

const SKILL_GRIDS: Record<string, string> = {
  "adobe-suite": "grid-cols-2 sm:grid-cols-3",
};

type ToolGalleryKey =
  | "Photoshop"
  | "Illustrator"
  | "InDesign"
  | "After Effects"
  | "SketchUp"
  | "Animate";

const TOOL_GALLERIES: Record<
  ToolGalleryKey,
  {
    eyebrow: string;
    title: string;
    logo: string;
    works: Project[];
    accentBadgeClass: string;
    accentTextClass: string;
    hoverBorderClass: string;
    focusOutlineClass: string;
    arrowClass: string;
  }
> = {
  Photoshop: {
    eyebrow: "Adobe Photoshop",
    title: "Photoshop Works",
    logo: photoshopLogo,
    works: PROJECTS_DATA.filter((project) => project.tags.includes("Photoshop")),
    accentBadgeClass: "border-sky-400/30 bg-sky-500/10",
    accentTextClass: "text-sky-600 dark:text-sky-300",
    hoverBorderClass: "hover:border-sky-400/50",
    focusOutlineClass: "focus-visible:outline-sky-400",
    arrowClass: "text-sky-500/80 dark:text-sky-300",
  },
  Illustrator: {
    eyebrow: "Adobe Illustrator",
    title: "Illustrator Works",
    logo: illustratorLogo,
    works: PROJECTS_DATA.filter(
      (project) =>
        project.category === "Illustrator" ||
        project.tags.includes("Illustrator"),
    ),
    accentBadgeClass: "border-orange-400/30 bg-orange-500/10",
    accentTextClass: "text-orange-600 dark:text-orange-300",
    hoverBorderClass: "hover:border-orange-400/50",
    focusOutlineClass: "focus-visible:outline-orange-400",
    arrowClass: "text-orange-500/80 dark:text-orange-300",
  },
  InDesign: {
    eyebrow: "Adobe InDesign",
    title: "InDesign Works",
    logo: indesignLogo,
    works: PROJECTS_DATA.filter(
      (project) =>
        project.category === "InDesign" || project.tags.includes("InDesign"),
    ),
    accentBadgeClass: "border-pink-400/30 bg-pink-500/10",
    accentTextClass: "text-pink-600 dark:text-pink-300",
    hoverBorderClass: "hover:border-pink-400/50",
    focusOutlineClass: "focus-visible:outline-pink-400",
    arrowClass: "text-pink-500/80 dark:text-pink-300",
  },
  "After Effects": {
    eyebrow: "Adobe After Effects",
    title: "After Effects Works",
    logo: afterEffectsLogo,
    works: PROJECTS_DATA.filter(
      (project) =>
        project.category === "After Effects" ||
        project.tags.includes("After Effects"),
    ),
    accentBadgeClass: "border-indigo-400/30 bg-indigo-500/10",
    accentTextClass: "text-indigo-600 dark:text-indigo-300",
    hoverBorderClass: "hover:border-indigo-400/50",
    focusOutlineClass: "focus-visible:outline-indigo-400",
    arrowClass: "text-indigo-500/80 dark:text-indigo-300",
  },
  SketchUp: {
    eyebrow: "SketchUp",
    title: "SketchUp Works",
    logo: sketchupLogo,
    works: PROJECTS_DATA.filter(
      (project) =>
        project.category === "SketchUp" || project.tags.includes("SketchUp"),
    ),
    accentBadgeClass: "border-red-400/30 bg-red-500/10",
    accentTextClass: "text-red-600 dark:text-red-300",
    hoverBorderClass: "hover:border-red-400/50",
    focusOutlineClass: "focus-visible:outline-red-400",
    arrowClass: "text-red-500/80 dark:text-red-300",
  },
  Animate: {
    eyebrow: "Adobe Animate",
    title: "Animate Works",
    logo: animateLogo,
    works: PROJECTS_DATA.filter(
      (project) =>
        project.category === "Animate" || project.tags.includes("Animate"),
    ),
    accentBadgeClass: "border-red-400/30 bg-red-500/10",
    accentTextClass: "text-red-600 dark:text-red-300",
    hoverBorderClass: "hover:border-red-400/50",
    focusOutlineClass: "focus-visible:outline-red-400",
    arrowClass: "text-red-500/80 dark:text-red-300",
  },
};

export default function Skills() {
  const totalTools = SKILLS_DATA.reduce((sum, category) => sum + category.skills.length, 0);
  const [activeToolGallery, setActiveToolGallery] =
    useState<ToolGalleryKey | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const activeGallery = activeToolGallery
    ? TOOL_GALLERIES[activeToolGallery]
    : null;

  useEffect(() => {
    if (!activeToolGallery || selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveToolGallery(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeToolGallery, selectedProject]);

  return (
    <section id="skills" className="relative z-10 scroll-mt-28 overflow-hidden bg-transparent pb-24 pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-16 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute right-[8%] top-40 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle {...SECTION_COPY.skills} index="02" icon={Palette} />

          <ScrollReveal direction="left" delay={120} className="w-full lg:max-w-md">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 p-4 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/55">
              <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-indigo-600 dark:text-indigo-300">
                    Creative mix
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Design tools and people skills — blended into one workflow.
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-300 shadow-[0_0_24px_-10px_rgba(217,70,239,0.9)]">
                  <Sparkles className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-200">{totalTools} tools</span>
                <span className="rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-1 text-[11px] font-semibold text-fuchsia-700 dark:text-fuchsia-200">2 domains</span>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-200">always learning</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {SKILLS_DATA.map((category, index) => {
            const tone = SKILL_TONES[category.icon];
            const Icon = tone.icon;
            const directions = ["left", "up", "right", "up"] as const;

            return (
              <ScrollReveal
                key={category.id}
                direction={directions[index % directions.length]}
                delay={index * 90}
                className={cn("h-full", BENTO_SPANS[category.id])}
              >
                <SpotlightCard
                  glow={tone.glow}
                  className={cn("h-full p-6", tone.border, tone.shadow)}
                >
                  <div
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-35 blur-3xl transition duration-500 group-hover:scale-125 group-hover:opacity-100",
                      tone.aura,
                    )}
                  />
                  <div
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b opacity-80",
                      tone.ribbon,
                    )}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
                  />

                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-inner",
                            tone.iconClass,
                          )}
                        >
                          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
                          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-slate-950/70 text-[9px] font-bold text-white dark:bg-white/10">
                            {index + 1}
                          </span>
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                              {category.title}
                            </h3>
                            <span className="rounded-full border border-white/10 bg-white/50 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:bg-white/5 dark:text-slate-400">
                              {tone.label}
                            </span>
                          </div>
                          <p className="mt-1 max-w-[18rem] text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            {category.description}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full border border-slate-200/80 bg-white/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                        {category.skills.length} tools
                      </span>
                    </div>

                    {category.id === "soft-skills" ? (
                      <div className="mt-7 grid gap-2 sm:grid-cols-2">
                        {category.skills.map((skill) => (
                          <div
                            key={skill}
                            className="group/skill relative flex min-w-0 items-center gap-3 overflow-hidden rounded-xl border border-slate-200/70 bg-white/65 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:shadow-cyan-500/10 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-none"
                          >
                            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-300 [&_img]:h-5 [&_img]:w-5 [&_svg]:h-5 [&_svg]:w-5">
                              {SKILL_ICONS[skill]}
                            </span>
                            <span className="min-w-0 text-sm font-semibold leading-snug text-slate-800 dark:text-slate-100 [overflow-wrap:anywhere]">
                              {skill}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className={cn("mt-7 grid gap-3", SKILL_GRIDS[category.id] ?? "grid-cols-2 sm:grid-cols-3")}>
                        {category.skills.map((skill, skillIndex) => {
                          const galleryKey =
                            skill === "Photoshop" ||
                            skill === "Illustrator" ||
                            skill === "InDesign" ||
                            skill === "After Effects" ||
                            skill === "SketchUp" ||
                            skill === "Animate"
                              ? skill
                              : null;
                          const gallery = galleryKey
                            ? TOOL_GALLERIES[galleryKey]
                            : null;
                          const tileClassName = cn(
                            "group/tile relative flex min-w-0 flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 p-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
                            SKILL_GLOWS[skill],
                            gallery &&
                              cn(
                                "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2",
                                gallery.focusOutlineClass,
                              ),
                          );
                          const tileContent = (
                            <>
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.75),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100 dark:bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.12),transparent_55%)]"
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-4 -top-4 h-14 w-14 rounded-full bg-slate-900/[0.03] transition-transform duration-300 group-hover/tile:scale-150 dark:bg-white/[0.04]"
                              />
                              <span className="absolute left-2 top-2 font-mono text-[9px] font-semibold text-slate-400/80 dark:text-slate-500">
                                0{skillIndex + 1}
                              </span>
                              {gallery && (
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className={cn(
                                    "absolute right-2.5 top-2.5 h-3.5 w-3.5 transition-transform duration-300 group-hover/tile:-translate-y-0.5 group-hover/tile:translate-x-0.5",
                                    gallery.arrowClass,
                                  )}
                                />
                              )}
                              <span className="relative mt-1 flex h-10 w-14 shrink-0 items-center justify-center">
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    "absolute inset-0 scale-[1.8] rounded-full opacity-0 blur-xl transition-opacity duration-300 group-hover/tile:opacity-100",
                                    SKILL_ICON_GLOWS[skill] ?? "bg-indigo-500/20",
                                  )}
                                />
                                <span className="relative flex h-10 w-14 items-center justify-center transition-transform duration-300 group-hover/tile:scale-110">
                                  {SKILL_ICONS[skill]}
                                </span>
                              </span>
                              <span className="relative w-full px-0.5 text-sm font-semibold leading-snug text-slate-800 dark:text-slate-100 [overflow-wrap:anywhere]">
                                {skill}
                              </span>
                              <span className="relative inline-flex items-center gap-1 rounded-full border border-slate-200/70 bg-white/70 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                                <span className={cn("h-1.5 w-1.5 rounded-full", SKILL_ICON_GLOWS[skill] ?? "bg-indigo-400/50")} />
                                {gallery
                                  ? `${gallery.works.length} works`
                                  : (SKILL_LEVELS[skill] ?? "Skill")}
                              </span>
                            </>
                          );

                          return galleryKey && gallery ? (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => setActiveToolGallery(galleryKey)}
                              aria-label={`View ${gallery.works.length} ${skill} works`}
                              className={tileClassName}
                            >
                              {tileContent}
                            </button>
                          ) : (
                            <div key={skill} className={tileClassName}>
                              {tileContent}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div className="mt-auto flex items-center justify-between pt-7">
                      <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                        <span className="h-px w-5 bg-gradient-to-r from-slate-400/60 to-transparent" />
                        Domain 0{index + 1}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 transition duration-300 group-hover:text-indigo-500 dark:group-hover:text-indigo-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        crafted
                        <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {activeGallery && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tool-works-title"
          className="fixed inset-0 z-[65] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          onClick={() => setActiveToolGallery(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-slate-200/80 bg-white/95 p-6 shadow-2xl backdrop-blur-2xl sm:p-8 dark:border-white/10 dark:bg-slate-950/95"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 pb-5 dark:border-white/10">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
                    activeGallery.accentBadgeClass,
                  )}
                >
                  <LogoImage src={activeGallery.logo} size={28} />
                </span>
                <div>
                  <p
                    className={cn(
                      "text-[11px] font-semibold uppercase tracking-[0.2em]",
                      activeGallery.accentTextClass,
                    )}
                  >
                    {activeGallery.eyebrow}
                  </p>
                  <h3
                    id="tool-works-title"
                    className="mt-0.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
                  >
                    {activeGallery.title} ({activeGallery.works.length})
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveToolGallery(null)}
                autoFocus
                aria-label={`Close ${activeGallery.title}`}
                className={cn(
                  "inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-slate-100/80 text-slate-700 transition hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/20",
                  activeGallery.focusOutlineClass,
                )}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {activeGallery.works.map((work) => (
                <button
                  key={work.id}
                  type="button"
                  onClick={() => setSelectedProject(work)}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-white/10 dark:bg-slate-900/70",
                    activeGallery.hoverBorderClass,
                    activeGallery.focusOutlineClass,
                  )}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/70 bg-[#efe7da] dark:border-white/10 dark:bg-[#100d0b]">
                    <img
                      src={projectThumbnail(work.image)}
                      alt={`${work.title} preview`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "text-[11px] font-semibold uppercase tracking-[0.16em]",
                          activeGallery.accentTextClass,
                        )}
                      >
                        {work.category} · {work.year}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {work.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {work.summary}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
