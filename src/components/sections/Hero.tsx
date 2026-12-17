import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  ArrowRight,
  Download,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  Palette,
  PenTool,
  Sparkles,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "../../constants/portfolioData";
import { cn } from "../../utils/cn";
import ScrollReveal from "../ui/ScrollReveal";
import Typewriter from "../ui/Typewriter";

const PILLARS = [
  {
    label: "Brand Identity",
    icon: PenTool,
    className:
      "border-2 border-ink bg-lime/80 text-ink shadow-[3px_3px_0_rgba(23,19,15,0.16)] dark:border-paper/30 dark:text-ink",
  },
  {
    label: "Social Media Design",
    icon: Palette,
    className:
      "border-2 border-ink bg-coral/15 text-coral shadow-[3px_3px_0_rgba(255,92,53,0.18)] dark:border-coral/50 dark:text-coral",
  },
  {
    label: "Motion & Print",
    icon: Sparkles,
    className:
      "border-2 border-ink bg-blue-500/15 text-cobalt shadow-[3px_3px_0_rgba(36,87,255,0.18)] dark:border-blue-400/40 dark:text-blue-300",
  },
];

const HERO_TYPEWRITER_PHRASES = [
  "Graphic Designer",
  "Social Media Designer",
  "Motion & Print Designer",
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
            "radial-gradient(circle, rgba(255,92,53,0.18) 0%, rgba(36,87,255,0.10) 38%, rgba(216,255,92,0.08) 58%, transparent 72%)",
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
        <div className="absolute left-1/2 top-0 h-72 w-full max-w-5xl -translate-x-1/2 rounded-full bg-coral/15 blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-blue-500/15 blur-[120px]" />
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-lime/20 blur-[120px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 pb-24 lg:grid-cols-[minmax(0,1fr)_28.5rem] lg:gap-20 lg:pb-32 xl:grid-cols-[minmax(0,1fr)_30rem]">
        <ScrollReveal direction="left" className="space-y-8">
          <span className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-lime/70 px-3.5 py-1.5 text-xs font-black uppercase tracking-wide text-ink shadow-[3px_3px_0_rgba(23,19,15,0.16)] backdrop-blur dark:border-paper/20 dark:text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for Graphic Design Roles &amp; Freelance in Phnom Penh
          </span>

          <div className="space-y-5">
            <h1 className="font-display text-balance text-4xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl lg:text-6xl xl:text-7xl dark:text-paper">
              Hi, I&apos;m{" "}
              <span className="text-coral dark:text-coral">
                {name}
              </span>
            </h1>

            <p className="min-h-[5.5rem] w-full max-w-full overflow-visible text-lg font-semibold leading-snug text-slate-700 sm:min-h-[3rem] sm:text-xl lg:min-h-[2.5rem] lg:text-2xl dark:text-slate-200">
              <span className="block w-full text-cobalt dark:text-lime">
                <Typewriter
                  phrases={HERO_TYPEWRITER_PHRASES}
                  className="inline-block max-w-full break-words [text-wrap:pretty]"
                  startOnView
                  loop
                  typingSpeed={48}
                  deletingSpeed={24}
                  pauseDuration={1800}
                  cursorClassName="text-coral dark:text-coral"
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
                      "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold backdrop-blur transition duration-300 hover:-translate-y-0.5",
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
              className="group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-coral px-6 py-3 text-sm font-black text-ink shadow-[4px_4px_0_rgba(23,19,15,0.2)] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_rgba(23,19,15,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral dark:border-coral/70 dark:shadow-[4px_4px_0_rgba(255,92,53,0.25)] dark:hover:shadow-[6px_6px_0_rgba(255,92,53,0.25)]"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-[#fffdf7]/90 px-6 py-3 text-sm font-bold text-ink shadow-[4px_4px_0_rgba(23,19,15,0.14)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-lime/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral dark:border-paper/20 dark:bg-[#15110f]/80 dark:text-paper"
            >
              Download CV
              <Download className="h-4 w-4" />
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-[#fffdf7]/90 text-ink shadow-[4px_4px_0_rgba(23,19,15,0.14)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-lime/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral dark:border-paper/20 dark:bg-[#15110f]/80 dark:text-paper"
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
              className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-coral/35 via-blue-500/20 to-lime/30 opacity-80 blur-3xl transition duration-700 group-hover/visual:opacity-100 group-hover/visual:blur-[60px]"
            />

            <div className="relative h-full w-full overflow-hidden rounded-[2.25rem] border-2 border-ink bg-[#fffdf7]/80 p-2 shadow-[8px_8px_0_rgba(23,19,15,0.18)] transition duration-500 group-hover/visual:shadow-[12px_12px_0_rgba(255,92,53,0.24)] dark:border-paper/20 dark:bg-[#15110f]/80 dark:shadow-[8px_8px_0_rgba(0,0,0,0.6)]">
              <div
                aria-hidden
                className="animate-ring-orbit absolute -inset-[75%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,92,53,0.95)_55deg,rgba(36,87,255,0.9)_110deg,rgba(216,255,92,0.9)_180deg,transparent_260deg,transparent_360deg)] opacity-70 transition-opacity duration-500 group-hover/visual:opacity-100"
              />
              <div className="relative h-full overflow-hidden rounded-[1.8rem] border border-ink/10 bg-[#fffdf7]/90 p-2 backdrop-blur-xl dark:border-white/10 dark:bg-[#0d0b0a]/80">
                <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-[#17130f]">
                  {photoFailed ? (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-coral via-cobalt to-lime font-display text-7xl font-black text-ink">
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
                    className="absolute inset-0 z-10 bg-gradient-to-t from-ink/85 via-ink/5 to-transparent"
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
              <div className="group/badge flex w-[12rem] items-center gap-2.5 rounded-2xl border-2 border-ink bg-[#fffdf7]/95 p-3 shadow-[0_18px_50px_-20px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/50 hover:shadow-[0_0_45px_-15px_rgba(99,102,241,0.25)] dark:border-white/10 dark:bg-slate-950/70 dark:shadow-[0_18px_50px_-20px_rgba(15,23,42,0.55)] dark:hover:shadow-[0_0_45px_-15px_rgba(99,102,241,0.8)]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/15 text-indigo-600 ring-1 ring-indigo-400/25 transition-transform duration-300 group-hover/badge:-rotate-6 group-hover/badge:scale-110 dark:text-indigo-300">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                    Education
                  </p>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-900 dark:text-white">
                    3rd Year MIS + Design @ SETEC
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-28 right-2 z-30 animate-float-slow sm:-right-6 lg:-right-10">
              <div className="group/badge w-[13.5rem] rounded-2xl border-2 border-ink bg-[#fffdf7]/95 p-3.5 shadow-[0_18px_50px_-20px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/50 hover:shadow-[0_0_45px_-15px_rgba(217,70,239,0.2)] dark:border-white/10 dark:bg-slate-950/70 dark:shadow-[0_18px_50px_-20px_rgba(15,23,42,0.55)] dark:hover:shadow-[0_0_45px_-15px_rgba(217,70,239,0.75)]">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-fuchsia-500/10 text-fuchsia-600 ring-1 ring-fuchsia-400/25 transition-transform duration-300 group-hover/badge:rotate-6 group-hover/badge:scale-110 dark:text-fuchsia-300">
                      <PenTool className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Design tools
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    3 core
                  </span>
                </div>
                <p className="mt-2 whitespace-nowrap text-[11px] font-semibold text-slate-900 dark:text-white">
                  Photoshop <span className="text-indigo-300">•</span> Illustrator{" "}
                  <span className="text-fuchsia-300">•</span> InDesign
                </p>
                <div className="mt-2 flex gap-1">
                  <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
                  <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-fuchsia-500 to-rose-400" />
                  <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 left-3 z-30 sm:-left-5 sm:bottom-8 lg:-left-8">
              <div className="group/badge flex w-[11.5rem] items-center gap-2.5 rounded-2xl border-2 border-ink bg-[#fffdf7]/95 p-3 shadow-[0_18px_50px_-20px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-[0_0_45px_-15px_rgba(16,185,129,0.2)] dark:border-white/10 dark:bg-slate-950/70 dark:shadow-[0_18px_50px_-20px_rgba(15,23,42,0.55)] dark:hover:shadow-[0_0_45px_-15px_rgba(16,185,129,0.8)]">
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
