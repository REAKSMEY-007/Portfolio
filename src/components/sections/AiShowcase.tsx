import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  CircleCheck,
  Clock,
  Cpu,
  GraduationCap,
  Palette,
  PenTool,
  Sparkles,
  Terminal,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "../../constants/portfolioData";
import { cn } from "../../utils/cn";
import ScrollReveal from "../ui/ScrollReveal";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

const FEATURES: {
  index: string;
  title: string;
  icon: LucideIcon;
  accent: string;
  ring: string;
}[] = [
  {
    index: "01",
    title: "Branding",
    icon: PenTool,
    accent: "text-indigo-600 dark:text-indigo-300",
    ring: "border-indigo-500/20 bg-indigo-500/10",
  },
  {
    index: "02",
    title: "Social & Print",
    icon: Palette,
    accent: "text-fuchsia-600 dark:text-fuchsia-300",
    ring: "border-fuchsia-500/20 bg-fuchsia-500/10",
  },
  {
    index: "03",
    title: "Motion",
    icon: Sparkles,
    accent: "text-emerald-600 dark:text-emerald-300",
    ring: "border-emerald-500/20 bg-emerald-500/10",
  },
];

const ICT_TIME_FORMAT = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: "Asia/Phnom_Penh",
});

const PROFILE_SLUG = DEVELOPER_PROFILE.name.toLowerCase().replace(/\s+/g, "-");

const formatPhone = (value: string) =>
  value.replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3");

interface TerminalPrompt {
  id: string;
  label: string;
  command: string;
  question: string;
  answer: string;
  icon: LucideIcon;
  accent: string;
}

const TERMINAL_PROMPTS: TerminalPrompt[] = [
  {
    id: "stack",
    label: "Design Focus",
    command: "profile.design --summary",
    question: "What do you design?",
    answer: "Brand identities · Social media content · Print materials · Motion graphics",
    icon: PenTool,
    accent: "text-cyan-300",
  },
  {
    id: "adobe",
    label: "Adobe Suite",
    command: "profile.multimedia --tools",
    question: "Design & multimedia tools?",
    answer:
      "Photoshop · Illustrator · InDesign · Premiere Pro · After Effects · Animate",
    icon: Palette,
    accent: "text-fuchsia-300",
  },
  {
    id: "education",
    label: "Experience",
    command: "profile.experience --summary",
    question: "Where have you worked?",
    answer:
      "Facebook content management at MSA Marketing — hands-on brand & social design experience.",
    icon: GraduationCap,
    accent: "text-amber-300",
  },
  {
    id: "hire",
    label: "Availability",
    command: "profile.availability --contact",
    question: "Available for hire in Phnom Penh?",
    answer: `Yes — graphic design roles & freelance projects. Call ${formatPhone(DEVELOPER_PROFILE.phone)}.`,
    icon: Sparkles,
    accent: "text-emerald-300",
  },
];

const randomChar = () =>
  SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)] ?? "";

function ScrambleText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(() =>
    text
      .split("")
      .map((char) => (char === " " ? " " : randomChar()))
      .join(""),
  );
  const [started, setStarted] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = containerRef.current;

    if (!node || typeof IntersectionObserver === "undefined") {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const totalFrames = 26;
    let frame = 0;

    const interval = window.setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (index < revealed) return char;
          return randomChar();
        })
        .join("");

      setDisplay(next);

      if (frame >= totalFrames) {
        setDisplay(text);
        window.clearInterval(interval);
      }
    }, 38);

    return () => window.clearInterval(interval);
  }, [started, text]);

  return (
    <span ref={containerRef} aria-label={text} className={className}>
      <span aria-hidden>{display}</span>
    </span>
  );
}

function Marker({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute select-none font-mono text-sm leading-none text-slate-400/50 dark:text-slate-400/70",
        className,
      )}
    >
      +
    </span>
  );
}

function ArchitectureBlueprint({ subject }: { subject: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-slate-950/90">
      <div
        aria-hidden
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="relative flex items-center justify-between gap-2 border-b border-white/5 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em]">
        <span className="inline-flex items-center gap-1.5 text-cyan-300/80">
          <Cpu className="h-3 w-3" />
          Khmer-tech blueprint
        </span>
        <span className="truncate text-slate-500">KH-01 / {subject}</span>
      </div>

      <div className="relative h-36 sm:h-40">
        <span className="absolute left-2 top-2 rounded border border-cyan-400/20 bg-slate-950/80 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-cyan-300/80">
          Mkot crown
        </span>
        <span className="absolute right-2 top-10 rounded border border-fuchsia-400/20 bg-slate-950/80 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-fuchsia-300/80">
          Orbit // 18s
        </span>
        <span className="absolute bottom-2 right-3 rounded border border-amber-400/20 bg-slate-950/80 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-amber-300/80">
          Core // 12ms
        </span>

        <svg
          viewBox="0 0 320 150"
          className="h-full w-full"
          fill="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="khmerTechWire" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22d3ee" stopOpacity="0.95" />
              <stop offset="0.55" stopColor="#facc15" stopOpacity="0.8" />
              <stop offset="1" stopColor="#e879f9" stopOpacity="0.85" />
            </linearGradient>
            <radialGradient id="khmerTechCore" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#22d3ee" stopOpacity="0.85" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle
            cx="160"
            cy="82"
            r="58"
            fill="url(#khmerTechCore)"
            opacity="0.35"
          />

          <g stroke="#22d3ee" strokeOpacity="0.16" strokeWidth="0.8">
            <path d="M28 118 L160 150 L292 118 L160 86 Z" />
            <path d="M52 112 L160 138 L268 112" />
            <path d="M76 106 L160 126 L244 106" />
            <path d="M100 100 L160 114 L220 100" />
            <path d="M44 121 L160 147 L276 121" />
            <path d="M160 86 L160 150" />
            <path d="M28 118 L160 114 L292 118" />
          </g>

          <g
            stroke="url(#khmerTechWire)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          >
            <path
              d="M104 102 L160 118 L216 102 L160 86 Z"
              fill="#0e7490"
              fillOpacity="0.08"
            />
            <path
              d="M116 92 L160 104 L204 92 L160 80 Z"
              fill="#a16207"
              fillOpacity="0.08"
            />
            <path d="M128 84 L160 93 L192 84 L160 75 Z" />
            <path d="M142 76 L160 82 L178 76 L160 70 Z" />
            <path d="M96 74 C90 84 90 94 94 102 L110 102 C114 94 114 84 108 74 C104 82 100 86 96 74 Z" />
            <path d="M224 74 C230 84 230 94 226 102 L210 102 C206 94 206 84 212 74 C216 82 220 86 224 74 Z" />
            <path
              d="M148 22 C136 38 132 54 138 70 L182 70 C188 54 184 38 172 22 C168 32 164 38 160 44 C156 38 152 32 148 22 Z"
              fill="#22d3ee"
              fillOpacity="0.06"
            />
            <path
              d="M160 8 L164 20 L160 28 L156 20 Z"
              fill="#facc15"
              fillOpacity="0.2"
            />
          </g>

          <g stroke="#facc15" strokeOpacity="0.7" strokeWidth="0.9">
            <path d="M146 40 C154 46 166 46 174 40" />
            <path d="M142 50 C152 58 168 58 178 50" />
            <path d="M139 60 C150 68 170 68 181 60" />
            <path d="M136 70 C148 76 172 76 184 70" />
          </g>

          <g stroke="#e879f9" strokeOpacity="0.35" strokeDasharray="4 6">
            <ellipse cx="160" cy="102" rx="96" ry="24" />
          </g>

          <g stroke="#22d3ee" strokeOpacity="0.55">
            <path d="M46 42 L46 102" strokeDasharray="2 4" />
            <path d="M274 42 L274 102" strokeDasharray="2 4" />
            <path d="M46 42 L58 42" />
            <path d="M274 42 L262 42" />
          </g>

          <g fill="#22d3ee">
            <circle cx="160" cy="22" r="2.4" className="animate-pulse" />
            <circle
              cx="96"
              cy="74"
              r="2"
              className="animate-pulse"
              style={{ animationDelay: "0.4s" }}
            />
            <circle
              cx="224"
              cy="74"
              r="2"
              className="animate-pulse"
              style={{ animationDelay: "0.8s" }}
            />
            <circle
              cx="160"
              cy="102"
              r="2.6"
              className="animate-pulse"
              style={{ animationDelay: "0.2s" }}
            />
          </g>

          <g fill="#fbbf24" fontFamily="serif" fontSize="9">
            <text x="34" y="36">
              ក
            </text>
            <text x="276" y="36">
              ខ
            </text>
            <text x="268" y="88">
              គ
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function AiShowcase() {
  const { name, availability } = DEVELOPER_PROFILE;
  const [activePromptIndex, setActivePromptIndex] = useState(0);
  const [clock, setClock] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const activePrompt =
    TERMINAL_PROMPTS[activePromptIndex] ?? TERMINAL_PROMPTS[0];
  const ictTime = ICT_TIME_FORMAT.format(clock);

  return (
    <section id="ai" className="relative z-10 bg-transparent py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-0 top-1/4 h-64 w-64 rounded-full bg-cyan-500/10 blur-[120px] dark:bg-cyan-500/15" />
        <div className="absolute bottom-0 right-10 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-[120px] dark:bg-fuchsia-500/15" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-white/85 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/85 sm:p-10">
          <Marker className="left-4 top-4" />
          <Marker className="right-4 top-4" />
          <Marker className="bottom-4 left-4" />
          <Marker className="bottom-4 right-4" />
          <Marker className="left-1/2 top-4 hidden -translate-x-1/2 sm:block" />
          <Marker className="bottom-4 left-1/2 hidden -translate-x-1/2 sm:block" />

          <div
            aria-hidden
            className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_80%)]"
          />

          <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-14">
            <ScrollReveal direction="left">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-700 backdrop-blur dark:border-cyan-400/20 dark:text-cyan-300">
                <Bot className="h-3.5 w-3.5" />
                AI Companion
              </span>

              <h2 className="mt-4 text-balance text-4xl font-bold uppercase leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                <ScrambleText text="Your Gateway" />
                <span className="block text-gradient-vibrant">
                  <ScrambleText text="To AI" />
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Ask my on-page AI companion about my stack, design toolkit,
                education, or availability. Every answer is pulled straight from
                my CV, with zero hallucinations.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {FEATURES.map(({ index, title, icon: Icon, accent, ring }) => (
                  <div
                    key={index}
                    className="group rounded-2xl border border-slate-200/80 bg-white/80 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/95 hover:shadow-[0_0_35px_-18px_rgba(34,211,238,0.9)] dark:border-white/10 dark:bg-slate-950/85 dark:hover:bg-slate-950/90"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-lg border",
                          ring,
                          accent,
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-slate-400 dark:text-slate-400">
                        #{index}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                      {title}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
                The companion docks at the bottom-right as you scroll.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={160} className="h-full">
              <div className="relative h-full min-h-[34rem] overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-500/60 via-fuchsia-500/35 to-cyan-400/50 p-[1.5px] shadow-[0_30px_80px_-30px_rgba(15,23,42,0.65)] dark:shadow-black/60">
                <div className="relative flex h-full flex-col overflow-hidden rounded-[1.95rem] bg-slate-950">
                  <div
                    aria-hidden
                    className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-10 mix-blend-screen"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-fuchsia-500/10 blur-3xl"
                  />

                  <div className="relative flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex items-center gap-1" aria-hidden>
                        <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                        <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                      </span>
                      <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                        SA-01 / Live AI Terminal
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                      Online
                    </span>
                  </div>

                  <div className="relative flex flex-1 flex-col gap-3 p-4">
                    <ArchitectureBlueprint subject={name} />

                    <div className="rounded-2xl border border-white/10 bg-black/50 p-3 font-mono">
                      <div className="flex items-center justify-between gap-2 text-[9px] uppercase tracking-[0.16em] text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Terminal className="h-3 w-3 text-cyan-400" />
                          ai://cv-index
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-emerald-300">
                          <Wifi className="h-3 w-3" />
                          Synced
                        </span>
                      </div>

                      <div className="mt-2 space-y-1.5 text-[10px] leading-relaxed">
                        <p className="text-slate-500">
                          <span className="text-cyan-400">➜</span> boot companion
                          --profile={PROFILE_SLUG}
                        </p>
                        <p className="text-emerald-400/90">
                          <CircleCheck className="mr-1 inline h-3 w-3" />
                          CV indexed · 4 quick prompts · 0 hallucinations
                        </p>
                        <div
                          key={activePrompt.id}
                          aria-live="polite"
                          className="min-h-[5.6rem] animate-fade-in rounded-lg border border-cyan-400/15 bg-cyan-500/[0.04] p-2"
                        >
                          <p
                            className="truncate text-cyan-300"
                            title={activePrompt.command}
                          >
                            <span className="text-slate-500">$</span>{" "}
                            {activePrompt.command}
                          </p>
                          <p className="mt-1 text-slate-300">
                            <span className="mr-1 text-fuchsia-300">Q</span>
                            {activePrompt.question}
                          </p>
                          <p className="mt-1 text-slate-100">
                            <span className="mr-1 text-amber-300">A</span>
                            {activePrompt.answer}
                            <span className="ml-0.5 inline-block h-3 w-1.5 animate-cursor bg-cyan-300 align-middle" />
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {TERMINAL_PROMPTS.map((prompt, index) => {
                        const Icon = prompt.icon;
                        const isActive = prompt.id === activePrompt.id;

                        return (
                          <button
                            key={prompt.id}
                            type="button"
                            onClick={() => setActivePromptIndex(index)}
                            aria-pressed={isActive}
                            className={cn(
                              "group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400",
                              isActive
                                ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-100 shadow-[0_0_24px_-12px_rgba(34,211,238,0.9)]"
                                : "border-white/10 bg-white/[0.03] text-slate-400 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:text-cyan-200",
                            )}
                          >
                            <Icon
                              className={cn(
                                "h-3.5 w-3.5 shrink-0",
                                isActive
                                  ? prompt.accent
                                  : "text-slate-500 group-hover:text-cyan-300",
                              )}
                            />
                            <span className="min-w-0 flex-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em]">
                              {prompt.label}
                            </span>
                            <ArrowUpRight className="h-3 w-3 shrink-0 opacity-50" />
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 border-t border-white/10 pt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3 w-3 text-cyan-400" />
                        {ictTime} ICT
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Cpu className="h-3 w-3 text-fuchsia-400" />
                        12ms
                      </span>
                      <span
                        className="inline-flex items-center gap-1.5 text-emerald-300"
                        title={availability}
                      >
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        Roles open
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
