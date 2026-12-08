import { Fragment, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Clock,
  Code2,
  Cpu,
  Database,
  MessageCircle,
  Monitor,
  Network,
  Palette,
  RefreshCw,
  Server,
  Sparkles,
  Users,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import { SECTION_COPY, SKILLS_DATA } from "../../constants/portfolioData";
import type { SkillIcon } from "../../types/portfolio";
import { cn } from "../../utils/cn";

import ScrollReveal from "../ui/ScrollReveal";
import SectionTitle from "../ui/SectionTitle";
import SpotlightCard from "../ui/SpotlightCard";
import angularLogo from "../../assets/icons/angular-original.svg";
import css3Logo from "../../assets/icons/css3-original.svg";
import html5Logo from "../../assets/icons/html5-original.svg";
import javascriptLogo from "../../assets/icons/javascript-original.svg";
import laravelLogo from "../../assets/icons/laravel-original.svg";
import nodejsLogo from "../../assets/icons/nodejs-original.svg";
import phpLogo from "../../assets/icons/php-original.svg";
import windowsLogo from "../../assets/icons/windows11-original.svg";
import photoshopLogo from "../../assets/icons/photoshop.svg";
import illustratorLogo from "../../assets/icons/illustrator.svg";
import indesignLogo from "../../assets/icons/indesign.svg";
import premiereProLogo from "../../assets/icons/premierepro.svg";
import afterEffectsLogo from "../../assets/icons/aftereffects.svg";
import animateLogo from "../../assets/icons/animate.svg";
import vmwareLogo from "../../assets/icons/vmware.svg";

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
    icon: Code2,
    iconClass: "bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-400/30",
    glow: "99, 102, 241",
    aura: "bg-indigo-500/25",
    border: "hover:border-indigo-400/50",
    shadow: "hover:shadow-[0_0_70px_-25px_rgba(99,102,241,0.95)]",
    ribbon: "from-indigo-500/20 via-cyan-500/10 to-transparent",
    label: "Build",
  },
  design: {
    icon: Palette,
    iconClass: "bg-fuchsia-500/15 text-fuchsia-300 ring-1 ring-fuchsia-400/30",
    glow: "217, 70, 239",
    aura: "bg-fuchsia-500/25",
    border: "hover:border-fuchsia-400/50",
    shadow: "hover:shadow-[0_0_70px_-25px_rgba(217,70,239,0.95)]",
    ribbon: "from-fuchsia-500/20 via-rose-500/10 to-transparent",
    label: "Create",
  },
  systems: {
    icon: Server,
    iconClass: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30",
    glow: "16, 185, 129",
    aura: "bg-emerald-500/25",
    border: "hover:border-emerald-400/50",
    shadow: "hover:shadow-[0_0_70px_-25px_rgba(16,185,129,0.95)]",
    ribbon: "from-emerald-500/20 via-teal-500/10 to-transparent",
    label: "Run",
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
  "web-dev": "md:col-span-2 lg:col-span-2 lg:row-span-2",
  "adobe-suite": "lg:col-span-1",
  "it-systems": "lg:col-span-1",
  "soft-skills": "md:col-span-2 lg:col-span-3",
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
  HTML: <LogoImage src={html5Logo} size={ICON_SIZE} />,
  CSS: <LogoImage src={css3Logo} size={ICON_SIZE} />,
  JavaScript: <LogoImage src={javascriptLogo} size={ICON_SIZE} />,
  Angular: <LogoImage src={angularLogo} size={ICON_SIZE} />,
  "Node.js": <LogoImage src={nodejsLogo} size={ICON_SIZE} />,
  PHP: <LogoImage src={phpLogo} size={ICON_SIZE} />,
  Laravel: <LogoImage src={laravelLogo} size={ICON_SIZE} />,
  Photoshop: <LogoImage src={photoshopLogo} size={ICON_SIZE} />,
  Illustrator: <LogoImage src={illustratorLogo} size={ICON_SIZE} />,
  InDesign: <LogoImage src={indesignLogo} size={ICON_SIZE} />,
  "Premiere Pro": <LogoImage src={premiereProLogo} size={ICON_SIZE} />,
  "After Effects": <LogoImage src={afterEffectsLogo} size={ICON_SIZE} />,
  Animate: <LogoImage src={animateLogo} size={ICON_SIZE} />,
  "VMware Workstation": (
    <LogoImage src={vmwareLogo} width={72} height={18} className="max-w-[72px] dark:brightness-0 dark:invert" />
  ),
  "Network configuration & virtualization": (
    <Network aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-cyan-500 dark:text-cyan-300" />
  ),
  "Computer hardware troubleshooting": (
    <Cpu aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-amber-500 dark:text-amber-300" />
  ),
  "Windows operating systems": <LogoImage src={windowsLogo} size={ICON_SIZE} />,
  "Communication skills": (
    <MessageCircle aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-sky-500 dark:text-sky-300" />
  ),
  "Time management": (
    <Clock aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-amber-500 dark:text-amber-300" />
  ),
  "Adaptability & flexibility": (
    <RefreshCw aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-emerald-500 dark:text-emerald-300" />
  ),
  "Collaboration & teamwork": (
    <Users aria-hidden="true" style={{ width: ICON_SIZE, height: ICON_SIZE }} className="text-fuchsia-500 dark:text-fuchsia-300" />
  ),
};

const SKILL_GLOWS: Record<string, string> = {
  HTML: "hover:border-orange-400/40 hover:shadow-orange-500/20",
  CSS: "hover:border-blue-400/40 hover:shadow-blue-500/20",
  JavaScript: "hover:border-yellow-400/40 hover:shadow-yellow-400/20",
  Angular: "hover:border-red-400/40 hover:shadow-red-500/20",
  "Node.js": "hover:border-green-400/40 hover:shadow-green-500/20",
  PHP: "hover:border-indigo-400/40 hover:shadow-indigo-400/20",
  Laravel: "hover:border-red-400/40 hover:shadow-red-400/20",
  Photoshop: "hover:border-sky-400/40 hover:shadow-sky-500/20",
  Illustrator: "hover:border-orange-400/40 hover:shadow-orange-500/20",
  InDesign: "hover:border-pink-400/40 hover:shadow-pink-500/20",
  "Premiere Pro": "hover:border-violet-400/40 hover:shadow-violet-500/20",
  "After Effects": "hover:border-indigo-400/40 hover:shadow-indigo-500/20",
  Animate: "hover:border-red-400/40 hover:shadow-red-400/20",
  "VMware Workstation": "hover:border-amber-400/40 hover:shadow-amber-500/20",
  "Network configuration & virtualization": "hover:border-cyan-400/40 hover:shadow-cyan-500/20",
  "Computer hardware troubleshooting": "hover:border-amber-400/40 hover:shadow-amber-500/20",
  "Windows operating systems": "hover:border-sky-400/40 hover:shadow-sky-500/20",
  "Communication skills": "hover:border-sky-400/40 hover:shadow-sky-500/20",
  "Time management": "hover:border-amber-400/40 hover:shadow-amber-500/20",
  "Adaptability & flexibility": "hover:border-emerald-400/40 hover:shadow-emerald-500/20",
  "Collaboration & teamwork": "hover:border-fuchsia-400/40 hover:shadow-fuchsia-500/20",
};

const SKILL_LEVELS: Record<string, string> = {
  HTML: "Core", CSS: "Core", JavaScript: "Core", Angular: "Core", "Node.js": "Core", PHP: "Core", Laravel: "Core",
  Photoshop: "Design", Illustrator: "Design", InDesign: "Design", "Premiere Pro": "Design", "After Effects": "Design", Animate: "Design",
  "VMware Workstation": "Systems", "Network configuration & virtualization": "Systems", "Computer hardware troubleshooting": "Systems", "Windows operating systems": "Systems",
  "Communication skills": "Soft", "Time management": "Soft", "Adaptability & flexibility": "Soft", "Collaboration & teamwork": "Soft",
};

const SKILL_ICON_GLOWS: Record<string, string> = {
  HTML: "bg-orange-500/25",
  CSS: "bg-blue-500/25",
  JavaScript: "bg-yellow-400/25",
  Angular: "bg-red-500/25",
  "Node.js": "bg-green-500/25",
  PHP: "bg-indigo-400/25",
  Laravel: "bg-red-400/25",
  Photoshop: "bg-sky-500/25",
  Illustrator: "bg-orange-500/25",
  InDesign: "bg-pink-500/25",
  "Premiere Pro": "bg-violet-500/25",
  "After Effects": "bg-indigo-500/25",
  Animate: "bg-red-400/25",
  "VMware Workstation": "bg-amber-500/25",
  "Network configuration & virtualization": "bg-cyan-500/25",
  "Computer hardware troubleshooting": "bg-amber-500/25",
  "Windows operating systems": "bg-sky-500/25",
  "Communication skills": "bg-sky-500/25",
  "Time management": "bg-amber-500/25",
  "Adaptability & flexibility": "bg-emerald-500/25",
  "Collaboration & teamwork": "bg-fuchsia-500/25",
};

const SKILL_GRIDS: Record<string, string> = {
  "web-dev": "grid-cols-2 sm:grid-cols-3",
  "adobe-suite": "grid-cols-2",
  "it-systems": "grid-cols-2",
  "soft-skills": "grid-cols-2 sm:grid-cols-4",
};

const STACK_NODES: {
  label: string;
  stack: string;
  icon: LucideIcon;
  cardClass: string;
  iconClass: string;
  dotClass: string;
}[] = [
  {
    label: "Frontend",
    stack: "HTML • CSS • JS • Angular",
    icon: Monitor,
    cardClass: "border-indigo-500/20 dark:border-indigo-400/20",
    iconClass: "bg-indigo-500/10 text-indigo-300",
    dotClass: "bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.95)]",
  },
  {
    label: "Backend API",
    stack: "Node.js • PHP • Laravel",
    icon: Server,
    cardClass: "border-emerald-500/20 dark:border-emerald-400/20",
    iconClass: "bg-emerald-500/10 text-emerald-300",
    dotClass: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.95)]",
  },
  {
    label: "Database & Deployment",
    stack: "SQL • APIs • Deployment",
    icon: Database,
    cardClass: "border-amber-500/20 dark:border-amber-400/20",
    iconClass: "bg-amber-500/10 text-amber-300",
    dotClass: "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.95)]",
  },
];

function StackNode({
  label,
  stack,
  icon: Icon,
  cardClass,
  iconClass,
  dotClass,
}: (typeof STACK_NODES)[number]) {
  return (
    <div
      className={cn(
        "relative flex min-w-0 items-center gap-2.5 rounded-xl border bg-white/80 p-3 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-slate-300 dark:bg-slate-950/70 dark:hover:border-white/20 dark:shadow-none",
        cardClass,
      )}
    >
      <span
        className={cn(
          "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
          iconClass,
        )}
      >
        <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
        <span className={cn("absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full", dotClass)} />
      </span>
      <div className="min-w-0">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
          {label}
        </p>
        <p className="mt-0.5 text-[11px] font-semibold leading-snug text-slate-900 dark:text-white">
          {stack}
        </p>
      </div>
    </div>
  );
}

function StackConnector() {
  return (
    <div className="flex items-center justify-center px-1 text-indigo-400/80 dark:text-cyan-300/80">
      <span className="hidden h-px w-4 bg-gradient-to-r from-transparent via-indigo-400/70 to-cyan-400/70 sm:block" />
      <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-indigo-400/20 bg-indigo-500/10 shadow-[0_0_12px_rgba(99,102,241,0.35)]">
        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 rotate-90 animate-pulse sm:rotate-0" />
      </span>
      <span className="hidden h-px w-4 bg-gradient-to-r from-cyan-400/70 via-indigo-400/70 to-transparent sm:block" />
    </div>
  );
}

export default function Skills() {
  const totalTools = SKILLS_DATA.reduce((sum, category) => sum + category.skills.length, 0);

  return (
    <section id="skills" className="relative z-10 scroll-mt-28 overflow-hidden bg-transparent pb-24 pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-16 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute right-[8%] top-40 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle {...SECTION_COPY.skills} index="02" icon={Code2} />

          <ScrollReveal direction="left" delay={120} className="w-full lg:max-w-md">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 p-4 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/55">
              <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent" />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-indigo-600 dark:text-indigo-300">
                    Creative mix
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Code, design, systems, and people skills — blended into one workflow.
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-300 shadow-[0_0_24px_-10px_rgba(217,70,239,0.9)]">
                  <Sparkles className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-200">{totalTools} tools</span>
                <span className="rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-3 py-1 text-[11px] font-semibold text-fuchsia-700 dark:text-fuchsia-200">4 domains</span>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-200">always learning</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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

                    <div className={cn("mt-7 grid gap-3", SKILL_GRIDS[category.id] ?? "grid-cols-2 sm:grid-cols-3")}>
                      {category.skills.map((skill, skillIndex) => (
                        <div
                          key={skill}
                          className={cn(
                            "group/tile relative flex min-w-0 flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 p-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(15,23,42,0.04)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
                            SKILL_GLOWS[skill],
                          )}
                        >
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
                            {SKILL_LEVELS[skill] ?? "Skill"}
                          </span>
                        </div>
                      ))}
                    </div>

                    {category.id === "web-dev" && (
                      <div className="mt-6 flex min-h-[12rem] flex-1 flex-col justify-center rounded-2xl border border-slate-200/80 bg-gradient-to-br from-indigo-500/8 via-white/70 to-fuchsia-500/8 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] dark:border-white/10 dark:from-indigo-500/10 dark:via-slate-900/40 dark:to-fuchsia-500/10 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-indigo-600/80 dark:text-indigo-300/80">
                              <Wand2 className="h-3.5 w-3.5" />
                              Full-Stack Architecture
                            </p>
                            <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                              From interface to deployment
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                            Connected
                          </span>
                        </div>

                        <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                          {STACK_NODES.map((node, nodeIndex) => (
                            <Fragment key={node.label}>
                              <StackNode {...node} />
                              {nodeIndex < STACK_NODES.length - 1 && <StackConnector />}
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-auto flex items-center justify-between pt-7">
                      <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                        <span className="h-px w-5 bg-gradient-to-r from-slate-400/60 to-transparent" />
                        Domain 0{index + 1}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 transition duration-300 group-hover:text-indigo-500 dark:group-hover:text-indigo-300">
                        <Bot className="h-3.5 w-3.5" />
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
    </section>
  );
}
