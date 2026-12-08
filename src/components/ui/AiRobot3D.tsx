import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Bot,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Maximize2,
  MessageCircle,
  Minus,
  Zap,
} from "lucide-react";
import {
  useScrollPhysics,
  type PortfolioSection,
} from "../../hooks/useScrollPhysics";
import { cn } from "../../utils/cn";

type Expression = "eyes" | "quote" | "code" | "spark" | "graduate" | "wink";
type PromptPhase = "question" | "answer";

interface Prompt {
  id: string;
  label: string;
  question: string;
  answer: string;
}

interface Pointer {
  x: number;
  y: number;
}

const PROMPTS: Prompt[] = [
  {
    id: "stack",
    label: "Tech Stack",
    question: "WHAT IS REAKSMEY'S FULL-STACK TECH STACK?",
    answer: "Angular, Laravel, PHP, Node.js, HTML/CSS & JavaScript.",
  },
  {
    id: "adobe",
    label: "Adobe Tools",
    question: "WHAT DESIGN & MULTIMEDIA TOOLS DOES HE USE?",
    answer:
      "Adobe Photoshop, Illustrator, InDesign, Premiere Pro, After Effects & Animate.",
  },
  {
    id: "education",
    label: "Education",
    question: "TELL ME ABOUT HIS EDUCATION & IT LABS.",
    answer:
      "3rd-Year B.S. in MIS at SETEC Institute, specializing in VMware virtualization & network configuration.",
  },
  {
    id: "hire",
    label: "Availability",
    question: "IS REAKSMEY AVAILABLE FOR HIRE IN PHNOM PENH?",
    answer:
      "Yes! Open to entry-level IT, Web Dev, and Multimedia roles. Contact: (+855) 016-526-595.",
  },
];

const TECH_ORBIT = [
  "Angular",
  "Laravel",
  "Node.js",
  "VMware",
  "Photoshop",
] as const;

const SECTION_REACTIONS: Record<
  PortfolioSection,
  { label: string; expression: Expression; message: string }
> = {
  home: {
    label: "Home",
    expression: "eyes",
    message:
      "Hi! I'm Reaksmey's AI companion. Scroll down and I'll highlight the portfolio.",
  },
  projects: {
    label: "Projects",
    expression: "code",
    message:
      "Scanning Reaksmey's projects: Laravel, Angular, VMware & Adobe Suite!",
  },
  skills: {
    label: "Skills",
    expression: "spark",
    message:
      "Analyzing 7+ Web Dev techs, 6 Adobe Creative tools & IT Systems!",
  },
  experience: {
    label: "Experience",
    expression: "graduate",
    message:
      "3rd-Year MIS Student @ SETEC Institute & Facebook Management at MSA!",
  },
  contact: {
    label: "Contact",
    expression: "wink",
    message:
      "Ready to hire Reaksmey in Phnom Penh? Call (+855) 016-526-595 or send a message!",
  },
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function useTypedMessage(text: string, speed = 18) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    setDisplay("");

    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setDisplay(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(interval);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [speed, text]);

  return display;
}

interface AiRobot3DProps {
  className?: string;
}

export default function AiRobot3D({ className }: AiRobot3DProps) {
  const physics = useScrollPhysics();
  const isDocked = physics.y > 350;
  const reaction = SECTION_REACTIONS[physics.section];

  const [pointer, setPointer] = useState<Pointer>({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [overrideExpression, setOverrideExpression] =
    useState<Expression | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [typedQuestion, setTypedQuestion] = useState("");
  const [typedAnswer, setTypedAnswer] = useState("");
  const [phase, setPhase] = useState<PromptPhase>("question");
  const [isMinimized, setIsMinimized] = useState(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const expressionTimer = useRef<number | null>(null);

  const expression = overrideExpression ?? reaction.expression;
  const prompt = PROMPTS[activeIndex];
  const typedMessage = useTypedMessage(reaction.message);
  const consoleVisible = !isDocked || isConsoleOpen;

  useEffect(() => {
    let frame = 0;

    const handleMove = (event: MouseEvent) => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const next = {
          x: (event.clientX / window.innerWidth - 0.5) * 2,
          y: (event.clientY / window.innerHeight - 0.5) * 2,
        };

        setPointer((current) =>
          Math.abs(current.x - next.x) < 0.01 &&
          Math.abs(current.y - next.y) < 0.01
            ? current
            : next,
        );
      });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    let blinkTimer = 0;
    let openTimer = 0;

    const schedule = () => {
      blinkTimer = window.setTimeout(
        () => {
          setIsBlinking(true);
          openTimer = window.setTimeout(() => {
            setIsBlinking(false);
            schedule();
          }, 140);
        },
        3200 + Math.random() * 2600,
      );
    };

    schedule();

    return () => {
      window.clearTimeout(blinkTimer);
      window.clearTimeout(openTimer);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (expressionTimer.current) {
        window.clearTimeout(expressionTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    setOverrideExpression(null);
  }, [physics.section]);

  useEffect(() => {
    if (!consoleVisible) return;

    const current = PROMPTS[activeIndex];

    if (typedQuestion.length < current.question.length) {
      const timeout = window.setTimeout(() => {
        setTypedQuestion(current.question.slice(0, typedQuestion.length + 1));
      }, 24);

      return () => window.clearTimeout(timeout);
    }

    if (phase === "question") {
      const timeout = window.setTimeout(() => setPhase("answer"), 420);
      return () => window.clearTimeout(timeout);
    }

    if (typedAnswer.length < current.answer.length) {
      const timeout = window.setTimeout(() => {
        setTypedAnswer(current.answer.slice(0, typedAnswer.length + 1));
      }, 13);

      return () => window.clearTimeout(timeout);
    }

    const timeout = window.setTimeout(() => {
      setActiveIndex((activeIndex + 1) % PROMPTS.length);
      setTypedQuestion("");
      setTypedAnswer("");
      setPhase("question");
    }, 5600);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, consoleVisible, phase, typedAnswer, typedQuestion]);

  const selectPrompt = (index: number) => {
    setActiveIndex(index);
    setTypedQuestion("");
    setTypedAnswer("");
    setPhase("question");

    if (expressionTimer.current) {
      window.clearTimeout(expressionTimer.current);
    }

    setOverrideExpression("code");
    expressionTimer.current = window.setTimeout(() => {
      setOverrideExpression(null);
    }, 1600);
  };

  const handlePromptHover = () => {
    if (!overrideExpression) setOverrideExpression("quote");
  };

  const handlePromptLeave = () => {
    if (overrideExpression === "quote") setOverrideExpression(null);
  };

  const thrust = clamp(Math.abs(physics.velocity) / 26, 0, 1);
  const leanX = clamp(physics.velocity * 0.22, -14, 14);
  const bankZ = clamp(physics.velocity * 0.16, -12, 12);
  const liftY = -clamp(Math.abs(physics.velocity) * 0.28, 0, 18);
  const baseYaw = isDocked ? -18 : 0;
  const basePitch = isDocked ? 9 : 0;
  const orbitSpin = physics.y * 0.012;
  const parallaxY = clamp(physics.y, 0, 350);

  const headTransform = `rotateX(${(
    basePitch -
    pointer.y * 9 +
    leanX * 0.5
  ).toFixed(2)}deg) rotateY(${(baseYaw + pointer.x * 12).toFixed(
    2,
  )}deg) rotateZ(${(bankZ * 0.5).toFixed(2)}deg)`;

  const bodyTransform = `rotateX(${(
    basePitch * 0.4 -
    pointer.y * 3.5 +
    leanX * 0.3
  ).toFixed(2)}deg) rotateY(${(baseYaw * 0.5 + pointer.x * 4.5).toFixed(
    2,
  )}deg) rotateZ(${(bankZ * 0.4).toFixed(2)}deg)`;

  const robotTransform = `perspective(1000px) rotateX(${(
    basePitch +
    leanX * 0.55
  ).toFixed(2)}deg) rotateY(${(baseYaw + pointer.x * 5).toFixed(
    2,
  )}deg) rotateZ(${bankZ.toFixed(2)}deg) translate3d(0, ${liftY.toFixed(
    2,
  )}px, 0)`;

  const parallaxTransform = `perspective(1000px) rotateX(${(
    parallaxY * 0.01
  ).toFixed(2)}deg) rotateY(${(parallaxY * -0.012).toFixed(
    2,
  )}deg) translateY(${(parallaxY * -0.02).toFixed(2)}px)`;

  const robot = (
    <div
      className="relative z-10"
      style={{
        transform: robotTransform,
        transition: "transform 140ms ease-out",
      }}
    >
      <div className="animate-bob">
        <RobotFace
          pointer={pointer}
          expression={expression}
          isBlinking={isBlinking}
          headTransform={headTransform}
          bodyTransform={bodyTransform}
          thrust={thrust}
        />
      </div>
    </div>
  );

  const consoleProps = {
    prompt,
    activeIndex,
    typedQuestion,
    typedAnswer,
    onSelect: selectPrompt,
    onHover: handlePromptHover,
    onLeave: handlePromptLeave,
  };

  if (isDocked) {
    return (
      <>
        {createPortal(
          isMinimized ? (
            <button
              type="button"
              onClick={() => {
                setIsMinimized(false);
                setIsConsoleOpen(true);
              }}
              aria-label="Expand AI companion and open CV questions"
              className="animate-fly-in fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full border border-cyan-300/40 bg-slate-950/90 text-cyan-300 shadow-[0_0_45px_-10px_rgba(34,211,238,0.9)] backdrop-blur-xl transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <span
                aria-hidden
                className="absolute inset-0 animate-ping rounded-full border border-cyan-400/40 opacity-30"
              />
              <Bot className="h-7 w-7" />
              <span className="absolute -right-1 -top-1 rounded-full bg-cyan-400 px-1.5 py-0.5 text-[9px] font-bold text-slate-950">
                AI
              </span>
            </button>
          ) : (
            <div className="fixed bottom-6 right-6 z-50 flex max-h-[calc(100vh-3rem)] w-[min(21rem,calc(100vw-3rem))] flex-col items-end gap-3 overflow-y-auto pb-1 pr-1">
              <div className="animate-fade-in relative w-full rounded-2xl border border-cyan-400/25 bg-slate-950/90 p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-300/80">
                  <span>SA-01 · {reaction.label}</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live
                  </span>
                </div>
                <p
                  aria-live="polite"
                  className="mt-1.5 min-h-[3.25rem] font-mono text-[11px] leading-relaxed text-slate-200"
                >
                  <span className="sr-only">{reaction.message}</span>
                  <span aria-hidden>
                    {typedMessage}
                    <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-cursor bg-cyan-300" />
                  </span>
                </p>
                <span
                  aria-hidden
                  className="absolute -bottom-1.5 right-6 h-3 w-3 rotate-45 border-b border-r border-cyan-400/25 bg-slate-950"
                />
              </div>

              <div className="animate-fly-in relative w-full overflow-hidden rounded-[1.75rem] border border-cyan-400/20 bg-slate-950/95 p-3 shadow-[0_0_60px_-20px_rgba(34,211,238,0.7)] backdrop-blur-xl">
                <div
                  aria-hidden
                  className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-20"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-12 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-2xl"
                />

                <div
                  aria-hidden
                  className="relative flex min-h-[18rem] items-center justify-center [perspective:900px]"
                >
                  <div className="origin-bottom scale-[0.78]">{robot}</div>
                </div>

                <div className="relative mt-1 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setIsConsoleOpen((open) => !open)}
                    aria-expanded={isConsoleOpen}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {isConsoleOpen ? "Hide CV" : "Ask CV"}
                    {isConsoleOpen ? (
                      <ChevronDown className="h-3 w-3" />
                    ) : (
                      <ChevronUp className="h-3 w-3" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsMinimized(true)}
                    aria-label="Minimize AI companion"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                </div>

                {isConsoleOpen && (
                  <div className="relative mt-3 animate-fade-in">
                    <PromptConsole {...consoleProps} dense />
                  </div>
                )}
              </div>
            </div>
          ),
          document.body,
        )}

        <div
          className={cn(
            "flex h-full min-h-[34rem] animate-fade-in flex-col items-center justify-center gap-4 rounded-[2rem] border border-dashed border-cyan-400/20 bg-white/40 p-8 text-center backdrop-blur dark:bg-slate-950/85",
            className,
          )}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
            <Bot className="h-7 w-7" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Companion deployed
            </p>
            <p className="mt-1 max-w-[16rem] text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              SA-01 is docked to the bottom-right of your screen while you
              explore the portfolio.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsMinimized(false);
              setIsConsoleOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-700 transition hover:border-cyan-500/50 hover:bg-cyan-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 dark:text-cyan-200"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Ask the companion
          </button>
        </div>
      </>
    );
  }

  return (
    <div
      className={cn(
        "animate-shimmer animate-fade-in relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-gradient-to-r from-pink-500 via-amber-400 to-cyan-400 bg-[length:200%_100%] p-[1.5px] shadow-[0_30px_80px_-30px_rgba(15,23,42,0.7)]",
        className,
      )}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[1.95rem] border border-white/10 bg-slate-950/95 p-4 backdrop-blur-xl sm:p-5">
        <div
          aria-hidden
          className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-20"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 right-0 h-48 w-48 rounded-full bg-fuchsia-500/15 blur-3xl"
        />

        <div className="relative flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
          <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            Neural Link
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                thrust > 0.05 ? "bg-cyan-400" : "bg-emerald-400",
              )}
            />
            {thrust > 0.05 ? "Scroll thrust" : "Online"}
          </span>
        </div>

        <div className="relative flex flex-1 flex-col items-center justify-center py-5 [perspective:900px]">
          <div
            className="relative flex min-h-[15rem] w-full items-center justify-center pb-8 [transform-style:preserve-3d]"
            style={{ transform: parallaxTransform }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-72 rounded-[50%] border border-cyan-400/20"
              style={{
                transform: `translate(-50%, -50%) rotateX(74deg) rotateZ(${(
                  orbitSpin * 57.2958
                ).toFixed(1)}deg)`,
              }}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-64 rounded-[50%] border border-fuchsia-400/20"
              style={{
                transform: `translate(-50%, -50%) rotateX(74deg) rotateZ(${(
                  -orbitSpin * 57.2958 * 0.7
                ).toFixed(1)}deg)`,
              }}
            />

            {TECH_ORBIT.map((tech, index) => {
              const angle =
                orbitSpin + (index / TECH_ORBIT.length) * Math.PI * 2;
              const x = Math.cos(angle) * 126;
              const y = Math.sin(angle) * 66;
              const depth = (Math.sin(angle) + 1) / 2;

              return (
                <span
                  key={tech}
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 hidden whitespace-nowrap rounded-full border border-cyan-300/25 bg-slate-950/70 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cyan-200 backdrop-blur sm:inline-block"
                  style={{
                    transform: `translate(-50%, -50%) translate3d(${x.toFixed(
                      1,
                    )}px, ${y.toFixed(1)}px, ${(depth * 46 - 23).toFixed(
                      1,
                    )}px) scale(${(0.78 + depth * 0.32).toFixed(2)})`,
                    opacity: 0.35 + depth * 0.65,
                    zIndex: depth > 0.5 ? 30 : 5,
                  }}
                >
                  {tech}
                </span>
              );
            })}

            {robot}
          </div>
        </div>

        <div className="relative">
          <PromptConsole {...consoleProps} />
        </div>
      </div>
    </div>
  );
}

interface RobotFaceProps {
  pointer: Pointer;
  expression: Expression;
  isBlinking: boolean;
  headTransform: string;
  bodyTransform: string;
  thrust: number;
}

function RobotFace({
  pointer,
  expression,
  isBlinking,
  headTransform,
  bodyTransform,
  thrust,
}: RobotFaceProps) {
  return (
    <div aria-hidden className="relative flex flex-col items-center">
      <div
        className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 pt-1"
        style={{ opacity: thrust }}
      >
        <span className="animate-thruster block h-12 w-10 origin-top rounded-b-full bg-gradient-to-b from-cyan-300/80 via-cyan-500/25 to-transparent blur-md" />
        <span className="absolute left-1/2 top-0 h-9 w-1 -translate-x-1/2 rounded-full bg-cyan-100 shadow-[0_0_14px_rgba(34,211,238,0.95)] blur-[1px]" />
        <span className="absolute left-1/2 top-0 h-6 w-3 -translate-x-1/2 rounded-full bg-fuchsia-300/70 blur-md" />
      </div>

      <div
        className="flex flex-col items-center"
        style={{ transform: "translateZ(28px)" }}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_16px_rgba(232,121,249,0.95)]" />
        <span className="h-5 w-px bg-gradient-to-b from-fuchsia-400/80 to-transparent" />
      </div>

      <div
        className="relative"
        style={{
          transform: headTransform,
          transformStyle: "preserve-3d",
          transition: "transform 180ms ease-out",
        }}
      >
        <span className="absolute -left-3 top-1/2 h-8 w-3 -translate-y-1/2 rounded-l-lg border border-white/10 bg-slate-800 shadow-inner" />
        <span className="absolute -right-3 top-1/2 h-8 w-3 -translate-y-1/2 rounded-r-lg border border-white/10 bg-slate-800 shadow-inner" />

        <div className="relative rounded-[2rem] border border-white/15 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 px-5 py-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.18)]">
          <div className="relative flex h-16 w-44 items-center justify-center gap-5 overflow-hidden rounded-2xl border border-cyan-300/20 bg-slate-950 shadow-[inset_0_0_25px_rgba(34,211,238,0.25),0_0_40px_-12px_rgba(34,211,238,0.8)]">
            <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
            <ExpressionFace
              expression={expression}
              isBlinking={isBlinking}
              pointer={pointer}
            />
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-cyan-300/40" />
            <span className="h-1 w-1 rounded-full bg-cyan-300/60" />
            <span className="h-1 w-1 rounded-full bg-cyan-300/40" />
          </div>
        </div>
      </div>

      <div
        className="relative mt-2 flex flex-col items-center"
        style={{
          transform: bodyTransform,
          transformStyle: "preserve-3d",
          transition: "transform 220ms ease-out",
        }}
      >
        <span className="h-3 w-10 rounded-b-md border border-white/10 bg-slate-800" />
        <div className="relative flex h-20 w-40 items-start justify-center rounded-b-[1.6rem] rounded-t-[2rem] border border-white/10 bg-gradient-to-b from-slate-800 to-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
          <span className="mt-3 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-400/10 shadow-[0_0_22px_rgba(34,211,238,0.45)]">
            <span className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.95)]" />
          </span>
        </div>
      </div>
    </div>
  );
}

function ExpressionFace({
  expression,
  isBlinking,
  pointer,
}: {
  expression: Expression;
  isBlinking: boolean;
  pointer: Pointer;
}) {
  if (expression === "quote") {
    return (
      <span className="font-mono text-2xl font-black text-cyan-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
        &ldquo; &rdquo;
      </span>
    );
  }

  if (expression === "code") {
    return (
      <span className="font-mono text-xl font-black text-cyan-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
        &lt;/&gt;
      </span>
    );
  }

  if (expression === "spark") {
    return (
      <Zap className="h-7 w-7 animate-pulse text-cyan-200 drop-shadow-[0_0_12px_rgba(34,211,238,0.95)]" />
    );
  }

  if (expression === "graduate") {
    return (
      <GraduationCap className="h-7 w-7 text-cyan-200 drop-shadow-[0_0_12px_rgba(34,211,238,0.95)]" />
    );
  }

  if (expression === "wink") {
    return (
      <span className="flex items-center gap-4 font-mono text-2xl font-black text-cyan-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
        <span>^</span>
        <span>^</span>
      </span>
    );
  }

  return (
    <>
      <RobotEye
        shiftX={pointer.x * 3}
        shiftY={pointer.y * 2}
        blinking={isBlinking}
      />
      <RobotEye
        shiftX={pointer.x * 3}
        shiftY={pointer.y * 2}
        blinking={isBlinking}
      />
    </>
  );
}

function RobotEye({
  shiftX,
  shiftY,
  blinking,
}: {
  shiftX: number;
  shiftY: number;
  blinking: boolean;
}) {
  return (
    <span
      className="block h-7 w-3.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.95)]"
      style={{
        transform: `translate(${shiftX}px, ${shiftY}px) scaleY(${blinking ? 0.08 : 1})`,
        transition: "transform 140ms ease-out",
      }}
    />
  );
}

interface PromptConsoleProps {
  prompt: Prompt;
  activeIndex: number;
  typedQuestion: string;
  typedAnswer: string;
  dense?: boolean;
  onSelect: (index: number) => void;
  onHover: () => void;
  onLeave: () => void;
}

function PromptConsole({
  prompt,
  activeIndex,
  typedQuestion,
  typedAnswer,
  dense = false,
  onSelect,
  onHover,
  onLeave,
}: PromptConsoleProps) {
  return (
    <>
      <div
        className={cn(
          "flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 font-mono leading-relaxed",
          dense ? "text-[10px]" : "text-[11px]",
        )}
      >
        <span className="text-fuchsia-400">&gt;</span>
        <span className="flex-1 text-slate-200">
          {typedQuestion}
          <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-cursor bg-cyan-300" />
        </span>
      </div>

      <div
        aria-live="polite"
        className={cn(
          "mt-2 rounded-xl border border-cyan-400/15 bg-cyan-500/[0.06] px-3 py-2.5 font-mono leading-relaxed text-cyan-100/90",
          dense ? "min-h-[3.5rem] text-[10px]" : "min-h-[4.5rem] text-[11px]",
        )}
      >
        {typedAnswer ? (
          <p>
            {typedAnswer}
            {typedAnswer.length < prompt.answer.length && (
              <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-cursor bg-cyan-300" />
            )}
          </p>
        ) : (
          <p className="text-cyan-300/45">Awaiting query...</p>
        )}
      </div>

      <div
        className={cn(
          "mt-3 grid grid-cols-2 gap-2",
          dense && "mt-2.5 gap-1.5",
        )}
      >
        {PROMPTS.map((item, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(index)}
              onMouseEnter={onHover}
              onMouseLeave={onLeave}
              onFocus={onHover}
              onBlur={onLeave}
              aria-pressed={isActive}
              className={cn(
                "flex items-center gap-2 rounded-lg border text-left font-semibold uppercase tracking-wider transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400",
                dense ? "px-2 py-1.5 text-[9px]" : "px-2.5 py-2 text-[10px]",
                isActive
                  ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-100 shadow-[0_0_20px_-8px_rgba(34,211,238,0.9)]"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-400/30 hover:bg-white/[0.06] hover:text-slate-200",
              )}
            >
              <span
                className={cn(
                  "font-mono text-[8px] font-bold",
                  isActive ? "text-cyan-300" : "text-slate-500",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
