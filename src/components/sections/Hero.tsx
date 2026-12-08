import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  ArrowRight,
  Code2,
  Download,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  Palette,
  Server,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "../../constants/portfolioData";
import { cn } from "../../utils/cn";
import ScrollReveal from "../ui/ScrollReveal";
import Typewriter from "../ui/Typewriter";

const PILLARS = [
  {
    label: "Full-Stack Web Dev",
    icon: Code2,
    className:
      "border-indigo-400/30 bg-gradient-to-r from-indigo-500/20 via-cyan-500/10 to-cyan-500/15 text-indigo-700 shadow-[0_0_28px_-12px_rgba(99,102,241,0.9)] dark:text-indigo-200",
  },
  {
    label: "Multimedia Design",
    icon: Palette,
    className:
      "border-fuchsia-400/30 bg-gradient-to-r from-fuchsia-500/20 via-rose-500/10 to-rose-500/15 text-fuchsia-700 shadow-[0_0_28px_-12px_rgba(217,70,239,0.9)] dark:text-fuchsia-200",
  },
  {
    label: "IT & Virtualization",
    icon: Server,
    className:
      "border-emerald-400/30 bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-teal-500/15 text-emerald-700 shadow-[0_0_28px_-12px_rgba(16,185,129,0.9)] dark:text-emerald-200",
  },
];

const HERO_TYPEWRITER_PHRASES = [
  "Full-Stack Web Developer",
  "Multimedia & Graphic Designer",
  "IT & Virtualization Specialist",
] as const;

function CursorSpotlight() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    let frame = 0;

    const handleMove = (event: globalThis.MouseEvent) => {
      const { clientX, clientY } = event;

      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${clientX - 320}px, ${clientY - 320}px, 0)`;
        glow.style.opacity = "1";
      });
    };

    const handleLeave = () => {
      glow.style.opacity = "0";
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        ref={glowRef}
        className="cursor-spotlight-glow absolute left-0 top-0 h-[640px] w-[640px] rounded-full opacity-0"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.18) 0%, rgba(6,182,212,0.11) 38%, rgba(217,70,239,0.05) 58%, transparent 72%)",
        }}
      />
    </div>
  );
}

export default function Hero() {
  const {
    name,
    tagline,
    bio,
    location,
    email,
    avatar,
    resumeUrl,
    githubUrl,
    stats,
  } = DEVELOPER_PROFILE;

  const [failedAvatar, setFailedAvatar] = useState<string | null>(null);
  const [isTilting, setIsTilting] = useState(false);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
  });

  const photoFailed = failedAvatar === avatar;

  const initials = name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleTiltMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    setIsTilting(true);
    setTilt({
      rotateX: (0.5 - y) * 8,
      rotateY: (x - 0.5) * 10,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const handleTiltLeave = () => {
    setIsTilting(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <section
      id="home"
      className="relative z-10 overflow-x-clip bg-transparent pt-28 md:pt-32"
    >
      <CursorSpotlight />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 h-72 w-full max-w-5xl -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-[120px]" />
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 pb-24 lg:grid-cols-[minmax(0,1fr)_28.5rem] lg:gap-20 lg:pb-32 xl:grid-cols-[minmax(0,1fr)_30rem]">
        <ScrollReveal direction="left" className="space-y-8">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 shadow-[0_0_30px_-12px_rgba(16,185,129,0.8)] backdrop-blur dark:text-emerald-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for Internship &amp; Entry-Level IT Roles in Phnom Penh
          </span>

          <div className="space-y-5">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl xl:text-7xl dark:text-white">
              Hi, I&apos;m{" "}
              <span className="text-gradient drop-shadow-[0_2px_32px_rgba(99,102,241,0.35)]">
                {name}
              </span>
            </h1>

            <p className="min-h-[5.5rem] w-full max-w-full overflow-visible text-lg font-semibold leading-snug text-slate-700 sm:min-h-[3rem] sm:text-xl lg:min-h-[2.5rem] lg:text-2xl dark:text-slate-200">
              <span className="block w-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 bg-clip-text text-transparent dark:from-cyan-400 dark:via-indigo-400 dark:to-fuchsia-400">
                <Typewriter
                  phrases={HERO_TYPEWRITER_PHRASES}
                  className="inline-block max-w-full break-words [text-wrap:pretty]"
                  startOnView
                  loop
                  typingSpeed={48}
                  deletingSpeed={24}
                  pauseDuration={1800}
                  cursorClassName="text-indigo-500 dark:text-indigo-400"
                />
              </span>
            </p>

            <div className="flex flex-wrap gap-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;

                return (
                  <span
                    key={pillar.label}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur transition duration-300 hover:-translate-y-0.5",
                      pillar.className,
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {pillar.label}
                  </span>
                );
              })}
            </div>

            <p className="max-w-xl text-lg font-medium leading-relaxed text-slate-700 dark:text-slate-200">
              {tagline}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_16px_50px_-16px_rgba(99,102,241,1)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-white/15 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:text-white"
            >
              Download CV
              <Download className="h-4 w-4" />
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-indigo-400/40 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-white/15 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:text-white"
              aria-label="Open GitHub profile"
            >
              <GitBranch className="h-4 w-4" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-1.5 transition hover:text-indigo-600 dark:hover:text-indigo-300"
            >
              <Mail className="h-4 w-4" />
              {email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {location}
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal
          direction="right"
          delay={180}
          duration={950}
          className="relative mx-auto w-full max-w-[27rem] lg:max-w-none"
        >
          <div className="relative [perspective:1200px]">
            <div
              onMouseMove={handleTiltMove}
              onMouseLeave={handleTiltLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${isTilting ? 1.02 : 1}, ${isTilting ? 1.02 : 1}, ${isTilting ? 1.02 : 1})`,
                transition: isTilting
                  ? "transform 120ms ease-out"
                  : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="group/visual relative h-[600px] w-full transform-gpu [transform-style:preserve-3d] sm:h-[640px] lg:h-[38.5rem]"
            >
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-indigo-500/35 via-fuchsia-500/20 to-cyan-400/30 opacity-80 blur-3xl transition duration-700 group-hover/visual:opacity-100 group-hover/visual:blur-[60px]"
            />

            <div className="relative h-full w-full overflow-hidden rounded-[2.25rem] bg-slate-950/60 p-[1.5px] shadow-[0_30px_80px_-30px_rgba(15,23,42,0.65)] transition duration-500 group-hover/visual:shadow-[0_0_100px_-20px_rgba(99,102,241,0.75)] dark:shadow-black/60">
              <div
                aria-hidden
                className="animate-ring-orbit absolute -inset-[75%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(99,102,241,0.95)_55deg,rgba(6,182,212,0.9)_110deg,rgba(217,70,239,0.9)_180deg,transparent_260deg,transparent_360deg)] opacity-70 transition-opacity duration-500 group-hover/visual:opacity-100"
              />
              <div className="relative h-full overflow-hidden rounded-[2.2rem] border border-white/15 bg-slate-950/80 p-2 backdrop-blur-xl">
                <div className="relative h-full overflow-hidden rounded-[1.85rem] bg-slate-950">
                  {photoFailed ? (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-7xl font-black text-white">
                      {initials}
                    </div>
                  ) : (
                    <img
                      key={avatar}
                      src={avatar}
                      alt={`Portrait of ${name}`}
                      loading="eager"
                      decoding="async"
                      onError={() => setFailedAvatar(avatar)}
                      className="h-full w-full object-cover object-center transition duration-700 ease-out group-hover/visual:scale-105"
                    />
                  )}

                  <div
                    aria-hidden
                    className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/80 via-slate-950/5 to-transparent"
                  />
                  <div
                    aria-hidden
                    className="bg-grid-pattern absolute inset-0 z-10 opacity-20 mix-blend-screen"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 z-10 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.14)_45%,transparent_60%)] opacity-0 transition duration-700 group-hover/visual:opacity-100"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-20 opacity-0 mix-blend-screen transition-opacity duration-300 group-hover/visual:opacity-100"
                    style={{
                      background: `radial-gradient(420px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.24), transparent 58%)`,
                    }}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-x-8 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/30"
                  />

                  <span
                    aria-hidden
                    className="absolute left-4 top-4 z-20 h-10 w-10 rounded-tl-2xl border-l border-t border-white/40 dark:border-white/20"
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-4 right-4 z-20 h-10 w-10 rounded-br-2xl border-b border-r border-white/40 dark:border-white/20"
                  />
                </div>
              </div>
            </div>

            <div className="absolute left-2 top-8 z-30 animate-float sm:-left-6 lg:-left-10">
              <div className="group/badge flex w-[12rem] items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/85 p-3 shadow-[0_18px_50px_-20px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-[0_0_45px_-15px_rgba(99,102,241,0.25)] dark:border-white/10 dark:bg-slate-950/70 dark:shadow-[0_18px_50px_-20px_rgba(15,23,42,0.55)] dark:hover:shadow-[0_0_45px_-15px_rgba(99,102,241,0.8)]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/15 text-indigo-600 ring-1 ring-indigo-400/25 transition-transform duration-300 group-hover/badge:-rotate-6 group-hover/badge:scale-110 dark:text-indigo-300">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                    Education
                  </p>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-900 dark:text-white">
                    {stats[0]?.value ?? "3rd"} Year MIS @ SETEC
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-28 right-2 z-30 animate-float-slow sm:-right-6 lg:-right-10">
              <div className="group/badge w-[13.5rem] rounded-2xl border border-slate-200/80 bg-white/85 p-3.5 shadow-[0_18px_50px_-20px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/50 hover:shadow-[0_0_45px_-15px_rgba(217,70,239,0.2)] dark:border-white/10 dark:bg-slate-950/70 dark:shadow-[0_18px_50px_-20px_rgba(15,23,42,0.55)] dark:hover:shadow-[0_0_45px_-15px_rgba(217,70,239,0.75)]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-fuchsia-500/10 text-fuchsia-600 ring-1 ring-fuchsia-400/25 transition-transform duration-300 group-hover/badge:rotate-6 group-hover/badge:scale-110 dark:text-fuchsia-300">
                      <Code2 className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Stack highlights
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    3 core
                  </span>
                </div>
                <p className="mt-2 whitespace-nowrap text-[11px] font-semibold text-slate-900 dark:text-white">
                  Angular <span className="text-indigo-300">•</span> Laravel{" "}
                  <span className="text-fuchsia-300">•</span> Node
                </p>
                <div className="mt-2 flex gap-1">
                  <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
                  <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-fuchsia-500 to-rose-400" />
                  <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 left-3 z-30 sm:-left-5 sm:bottom-8 lg:-left-8">
              <div className="group/badge flex w-[11.5rem] items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-white/85 p-3 shadow-[0_18px_50px_-20px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-[0_0_45px_-15px_rgba(16,185,129,0.2)] dark:border-white/10 dark:bg-slate-950/70 dark:shadow-[0_18px_50px_-20px_rgba(15,23,42,0.55)] dark:hover:shadow-[0_0_45px_-15px_rgba(16,185,129,0.8)]">
                <span
                  role="status"
                  aria-label="Available for roles"
                  className="relative flex h-2.5 w-2.5 shrink-0"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_14px_rgba(16,185,129,0.95)]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                    Status
                  </p>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-900 dark:text-white">
                    Available for Roles
                  </p>
                </div>
              </div>
            </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
