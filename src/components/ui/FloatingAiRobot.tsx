import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { GraduationCap, MessageCircle, Sparkles, X, Zap } from "lucide-react";
import { cn } from "../../utils/cn";

type Expression = "eyes" | "quote" | "code" | "spark" | "graduate" | "wink";

type CompanionSection =
  | "home"
  | "projects"
  | "skills"
  | "experience"
  | "contact";

interface Position {
  x: number;
  y: number;
}

interface MenuPosition {
  left: number;
  top: number;
}

type MenuSide = "left" | "right" | "top" | "bottom";

interface QuickAsk {
  id: string;
  label: string;
  question: string;
  answer: string;
}

const SECTION_IDS: CompanionSection[] = [
  "home",
  "projects",
  "skills",
  "experience",
  "contact",
];

const SECTION_REACTIONS: Record<
  CompanionSection,
  { label: string; expression: Expression; message: string }
> = {
  home: {
    label: "Home",
    expression: "eyes",
    message:
      "Hi! I'm Reaksmey's AI companion — follow me down the page.",
  },
  projects: {
    label: "Projects",
    expression: "code",
    message: "Checking out Reaksmey's design work — branding to motion!",
  },
  skills: {
    label: "Skills",
    expression: "spark",
    message: "Adobe Creative Suite mastered, plus branding and motion skills!",
  },
  experience: {
    label: "Experience",
    expression: "graduate",
    message: "Creative designer with real marketing and content experience!",
  },
  contact: {
    label: "Contact",
    expression: "wink",
    message: "Need a designer in Phnom Penh? Call 066 530 609!",
  },
};

const QUICK_ASKS: QuickAsk[] = [
  {
    id: "stack",
    label: "Design Focus",
    question: "What do you design?",
    answer: "Brand identities, social media content, print materials, and motion graphics.",
  },
  {
    id: "adobe",
    label: "Adobe Tools",
    question: "Design & multimedia tools?",
    answer:
      "Photoshop, Illustrator, InDesign, Premiere Pro, After Effects & Animate.",
  },
  {
    id: "education",
    label: "Experience",
    question: "Where have you worked?",
    answer:
      "Facebook content management at MSA Marketing and customer-facing service experience in Phnom Penh.",
  },
  {
    id: "hire",
    label: "Hire Me",
    question: "Available for hire in Phnom Penh?",
    answer:
      "Yes — open to graphic design roles and freelance projects. Call 066 530 609.",
  },
];

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const getDockBounds = (viewportWidth: number) => {
  const min = Math.max(12, viewportWidth - 220);
  const max = Math.max(min, viewportWidth - 110);

  return { min, max };
};

const getInitialPosition = (): Position => {
  if (typeof window === "undefined") return { x: 0, y: 0 };

  const { min, max } = getDockBounds(window.innerWidth);

  return {
    x: clamp(window.innerWidth - 165, min, max),
    y: Math.max(
      240,
      Math.min(window.innerHeight * 0.34, window.innerHeight - 180),
    ),
  };
};

export default function FloatingAiRobot() {
  const [section, setSection] = useState<CompanionSection>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [activeAsk, setActiveAsk] = useState<string | null>(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [overrideExpression, setOverrideExpression] =
    useState<Expression | null>(null);
  const [menuPosition, setMenuPosition] = useState<MenuPosition>({
    left: 16,
    top: 16,
  });
  const [menuSide, setMenuSide] = useState<MenuSide>("left");

  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const visorRef = useRef<HTMLDivElement>(null);
  const thrusterRef = useRef<HTMLDivElement>(null);
  const robotButtonRef = useRef<HTMLButtonElement>(null);
  const firstAskRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const position = useRef<Position>(getInitialPosition());
  const target = useRef<Position>({ ...position.current });
  const velocity = useRef<Position>({ x: 0, y: 0 });
  const look = useRef<Position>({ x: 0, y: 0 });
  const mouse = useRef<Position>({ x: 0, y: 0 });
  const hasPointer = useRef(false);
  const smoothScrollVelocity = useRef(0);
  const sectionRef = useRef<CompanionSection>("home");
  const menuOpenRef = useRef(false);
  const expressionTimer = useRef<number | null>(null);

  const reaction = SECTION_REACTIONS[section];
  const expression: Expression =
    overrideExpression ?? (isMenuOpen ? "quote" : reaction.expression);
  const activePrompt =
    QUICK_ASKS.find((item) => item.id === activeAsk) ?? null;
  const showBubble = !isMenuOpen && hasInteracted;

  const closeMenu = useCallback(() => {
    if (!menuOpenRef.current) return;

    menuOpenRef.current = false;
    setIsMenuOpen(false);
    setActiveAsk(null);
    setOverrideExpression(null);
    robotButtonRef.current?.focus({ preventScroll: true });

    if (expressionTimer.current) {
      window.clearTimeout(expressionTimer.current);
      expressionTimer.current = null;
    }
  }, []);

  const openMenu = useCallback(() => {
    setHasInteracted(true);
    menuOpenRef.current = true;
    setIsMenuOpen(true);
    setActiveAsk(null);
  }, []);

  useLayoutEffect(() => {
    if (!isMenuOpen) return;

    const node = menuRef.current;

    if (!node) return;

    const updatePosition = () => {
      const { x, y } = position.current;
      const viewportW = window.innerWidth;
      const viewportH = window.innerHeight;
      const pad = 16;
      const gap = 16;
      const robotHalfW = 118;
      const robotHalfH = 132;
      const menuW = node.offsetWidth;
      const menuH = node.offsetHeight;
      const maxLeft = Math.max(pad, viewportW - menuW - pad);
      const maxTop = Math.max(pad, viewportH - menuH - pad);
      const spaceLeft = x - robotHalfW - gap - pad;
      const spaceRight = viewportW - (x + robotHalfW + gap) - pad;
      const spaceAbove = y - robotHalfH - gap - pad;
      const spaceBelow = viewportH - (y + robotHalfH + gap) - pad;

      let side: MenuSide = "left";
      let left = pad;
      let top = pad;

      if (spaceLeft >= menuW) {
        side = "left";
        left = x - robotHalfW - gap - menuW;
        top = y - menuH / 2;
      } else if (spaceRight >= menuW) {
        side = "right";
        left = x + robotHalfW + gap;
        top = y - menuH / 2;
      } else if (spaceBelow >= menuH) {
        side = "bottom";
        left = x - menuW / 2;
        top = y + robotHalfH + gap;
      } else if (spaceAbove >= menuH) {
        side = "top";
        left = x - menuW / 2;
        top = y - robotHalfH - gap - menuH;
      } else {
        side = "left";
        left = x - robotHalfW - gap - menuW;
        top = y - menuH / 2;
      }

      setMenuSide(side);
      setMenuPosition({
        left: Math.round(clamp(left, pad, maxLeft)),
        top: Math.round(clamp(top, pad, maxTop)),
      });
    };

    updatePosition();
  }, [activeAsk, isMenuOpen]);

  const toggleMenu = useCallback(() => {
    if (menuOpenRef.current) closeMenu();
    else openMenu();
  }, [closeMenu, openMenu]);

  const handleAsk = useCallback((id: string) => {
    setActiveAsk(id);
    setOverrideExpression("code");

    if (expressionTimer.current) {
      window.clearTimeout(expressionTimer.current);
    }

    expressionTimer.current = window.setTimeout(() => {
      setOverrideExpression(null);
      expressionTimer.current = null;
    }, 1800);
  }, []);

  useEffect(() => {
    let closeTimer = 0;
    let openTimer = 0;

    const schedule = () => {
      closeTimer = window.setTimeout(() => {
        setIsBlinking(true);
        openTimer = window.setTimeout(() => {
          setIsBlinking(false);
          schedule();
        }, 140);
      }, 3200 + Math.random() * 2600);
    };

    schedule();

    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(openTimer);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpenRef.current) closeMenu();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeMenu]);

  useEffect(() => {
    if (isMenuOpen) firstAskRef.current?.focus();
  }, [isMenuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (menuOpenRef.current) closeMenu();
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [closeMenu]);

  useEffect(() => {
    return () => {
      if (expressionTimer.current) window.clearTimeout(expressionTimer.current);
    };
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (root) {
      root.style.transform = `translate3d(${position.current.x}px, ${position.current.y}px, 0)`;
    }
  }, []);

  useEffect(() => {
    let frame = 0;
    let lastTime = performance.now();
    let lastScroll = window.scrollY;

    const handlePointerMove = (event: MouseEvent) => {
      mouse.current = { x: event.clientX, y: event.clientY };
      hasPointer.current = true;
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    const tick = (time: number) => {
      const delta = clamp(time - lastTime, 8, 48);
      lastTime = time;
      const ease = 1 - Math.pow(1 - 0.08, delta / 16.67);

      const viewportW = window.innerWidth;
      const viewportH = window.innerHeight;
      const scrollY = window.scrollY;
      const scrollDelta = scrollY - lastScroll;
      lastScroll = scrollY;

      smoothScrollVelocity.current +=
        (scrollDelta - smoothScrollVelocity.current) * 0.18;

      if (Math.abs(smoothScrollVelocity.current) < 0.05) {
        smoothScrollVelocity.current = 0;
      }

      const probe = scrollY + viewportH * 0.4;
      let nextSection: CompanionSection = "home";

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);

        if (element && element.getBoundingClientRect().top + scrollY <= probe) {
          nextSection = id;
        }
      }

      if (nextSection !== sectionRef.current) {
        sectionRef.current = nextSection;
        setSection(nextSection);
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - viewportH,
      );
      const progress = clamp(scrollY / maxScroll, 0, 1);
      const dock = getDockBounds(viewportW);
      const pathX = clamp(
        viewportW - 160 + Math.sin(progress * Math.PI * 2.5) * 34,
        dock.min,
        dock.max,
      );
      const pathY = 250 + progress * (viewportH - 430);

      if (menuOpenRef.current) {
        target.current = { ...position.current };
      } else {
        target.current = { x: pathX, y: pathY };
      }

      target.current.x = clamp(target.current.x, dock.min, dock.max);
      target.current.y = clamp(
        target.current.y,
        240,
        Math.max(240, viewportH - 180),
      );

      const previousX = position.current.x;
      const previousY = position.current.y;
      position.current.x += (target.current.x - position.current.x) * ease;
      position.current.y += (target.current.y - position.current.y) * ease;

      velocity.current.x +=
        (position.current.x - previousX - velocity.current.x) * 0.2;
      velocity.current.y +=
        (position.current.y - previousY - velocity.current.y) * 0.2;

      const rawLookX = hasPointer.current
        ? (mouse.current.x - position.current.x) / 220
        : Math.sin(progress * Math.PI * 2) * 0.4;
      const rawLookY = hasPointer.current
        ? (mouse.current.y - position.current.y) / 220
        : 0.15;

      look.current.x += (clamp(rawLookX, -1, 1) - look.current.x) * 0.18;
      look.current.y += (clamp(rawLookY, -1, 1) - look.current.y) * 0.18;

      const bankZ = clamp(
        velocity.current.x * 0.9 + smoothScrollVelocity.current * 0.25,
        -16,
        16,
      );
      const leanX = clamp(
        -velocity.current.y * 0.8 - smoothScrollVelocity.current * 0.35,
        -14,
        14,
      );
      const yawY = look.current.x * 8 + velocity.current.x * 0.5;

      if (rootRef.current) {
        rootRef.current.style.transform = `translate3d(${position.current.x.toFixed(2)}px, ${position.current.y.toFixed(2)}px, 0)`;
      }

      if (tiltRef.current) {
        tiltRef.current.style.transform = `perspective(950px) rotateX(${leanX.toFixed(2)}deg) rotateY(${yawY.toFixed(2)}deg) rotateZ(${bankZ.toFixed(2)}deg)`;
      }

      if (headRef.current) {
        headRef.current.style.transform = `rotateX(${(-look.current.y * 10).toFixed(2)}deg) rotateY(${(look.current.x * 14).toFixed(2)}deg) rotateZ(${(bankZ * 0.35).toFixed(2)}deg)`;
      }

      if (bodyRef.current) {
        bodyRef.current.style.transform = `rotateX(${(-look.current.y * 3).toFixed(2)}deg) rotateY(${(look.current.x * 5).toFixed(2)}deg) rotateZ(${(bankZ * 0.2).toFixed(2)}deg)`;
      }

      if (visorRef.current) {
        visorRef.current.style.setProperty("--look-x", look.current.x.toFixed(3));
        visorRef.current.style.setProperty("--look-y", look.current.y.toFixed(3));
      }

      if (thrusterRef.current) {
        const thrust = clamp(
          (Math.abs(velocity.current.x) +
            Math.abs(velocity.current.y) +
            Math.abs(smoothScrollVelocity.current) * 1.2) /
            8,
          0,
          1,
        );
        thrusterRef.current.style.opacity = (0.45 + thrust * 0.55).toFixed(2);
        thrusterRef.current.style.transform = `scaleX(${(0.9 + thrust * 0.35).toFixed(2)}) scaleY(${(0.8 + thrust * 0.55).toFixed(2)})`;
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handlePointerMove);
    };
  }, []);

  return (
    <>
      <div
        ref={rootRef}
        className="pointer-events-none fixed left-0 top-0 z-50 h-0 w-0 will-change-transform"
      >
        <div className="absolute left-0 top-0 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              ref={tiltRef}
              className="[transform-style:preserve-3d] will-change-transform"
            >
              <button
                ref={robotButtonRef}
                type="button"
                onClick={toggleMenu}
                aria-label={
                  isMenuOpen
                    ? "Close AI companion quick questions"
                    : "Open AI companion quick questions"
                }
                aria-expanded={isMenuOpen}
                aria-controls={
                  isMenuOpen ? "floating-ai-menu" : undefined
                }
                className="pointer-events-auto relative block cursor-pointer touch-manipulation select-none appearance-none rounded-[2rem] border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-cyan-400"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-3xl"
                />
                <span className="animate-bob block">
                  <RobotAvatar
                    expression={expression}
                    isBlinking={isBlinking}
                    headRef={headRef}
                    bodyRef={bodyRef}
                    visorRef={visorRef}
                    thrusterRef={thrusterRef}
                  />
                </span>
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute right-0 top-24 z-30 flex animate-float flex-col items-end gap-1.5 [animation-duration:7s] motion-reduce:animate-none">
            <span className="rounded-full border border-amber-400/40 bg-slate-950/85 px-2.5 py-1 font-mono text-[8px] font-semibold tracking-[0.16em] text-amber-200 shadow-[0_0_22px_-8px_rgba(234,179,8,0.95)] backdrop-blur">
              KHMER ART AI
            </span>
            <span className="rounded-full border border-cyan-400/40 bg-slate-950/85 px-2.5 py-1 font-mono text-[8px] font-semibold tracking-[0.16em] text-cyan-200 shadow-[0_0_22px_-8px_rgba(34,211,238,0.95)] backdrop-blur">
              3D ART &amp; CODING
            </span>
          </div>

          {showBubble && (
            <div
              key={section}
              role="status"
              aria-live="polite"
              className="pointer-events-none absolute left-1/2 top-full z-40 mt-28 w-[18rem] max-w-[calc(100vw_-_2rem)] -translate-x-1/2 animate-fade-in rounded-2xl border-2 border-fuchsia-400/60 bg-gradient-to-br from-fuchsia-500/15 via-slate-950/95 to-cyan-500/15 p-3 text-left shadow-[0_0_0_1px_rgba(34,211,238,0.35),0_0_55px_-12px_rgba(232,121,249,0.9),0_0_45px_-18px_rgba(34,211,238,0.9)] backdrop-blur-xl sm:bottom-auto sm:left-auto sm:right-full sm:top-1/2 sm:mr-3 sm:mt-0 sm:-translate-y-1/2 sm:translate-x-0"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.2em]">
                <span className="inline-flex items-center gap-1.5 text-amber-200">
                  <Sparkles className="h-3 w-3" />
                  SA-01 · {reaction.label}
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Live
                </span>
              </div>
              <p className="mt-2 font-sans text-[11px] font-medium leading-relaxed text-slate-100">
                <span className="text-amber-300">ជម្រាបសួរ!</span> I am your AI.
                Ask me anything about Reaksmey&apos;s portfolio!
              </p>
              <span
                aria-hidden
                    className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l-2 border-t-2 border-fuchsia-400/60 bg-slate-950 sm:hidden"
              />
              <span
                aria-hidden
                className="absolute -right-1.5 top-1/2 hidden h-3 w-3 -translate-y-1/2 rotate-45 border-r-2 border-t-2 border-fuchsia-400/60 bg-slate-950 sm:block"
              />
            </div>
          )}
        </div>
      </div>

      {isMenuOpen && (
        <div
          ref={menuRef}
          id="floating-ai-menu"
          role="dialog"
          aria-label="AI companion quick questions"
          className="pointer-events-auto fixed z-50 w-[17rem] max-w-[calc(100vw_-_2rem)] animate-fade-in rounded-2xl border border-cyan-400/30 bg-slate-950/95 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9),0_0_50px_-18px_rgba(34,211,238,0.65)] backdrop-blur-xl"
          style={{ left: menuPosition.left, top: menuPosition.top }}
        >
          <div className="max-h-[calc(100vh_-_2rem)] overflow-y-auto p-3">
            <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-300/80">
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="h-3 w-3" />
              SA-01 · Quick Ask
            </span>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close quick ask menu"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {QUICK_ASKS.map((item, index) => {
              const isActive = item.id === activeAsk;

              return (
                <button
                  key={item.id}
                  ref={index === 0 ? firstAskRef : undefined}
                  type="button"
                  onClick={() => handleAsk(item.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "rounded-lg border px-2 py-2 text-left text-[9px] font-semibold uppercase tracking-wider transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400",
                    isActive
                      ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-100 shadow-[0_0_20px_-8px_rgba(34,211,238,0.9)]"
                      : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-400/30 hover:bg-white/[0.06] hover:text-slate-200",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="mt-2 min-h-[4.75rem] rounded-xl border border-cyan-400/15 bg-cyan-500/[0.06] px-2.5 py-2 font-mono text-[10px] leading-relaxed text-cyan-100/90"
          >
            {activePrompt ? (
              <p key={activePrompt.id} className="animate-fade-in">
                <span className="text-fuchsia-400">&gt; </span>
                {activePrompt.question}
                <span className="mt-1 block text-cyan-100">
                  {activePrompt.answer}
                </span>
              </p>
            ) : (
              <p className="text-cyan-300/70">
                Tap a question to query my CV.
              </p>
            )}
          </div>

          <p className="mt-2 text-center font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">
            Click the robot to close
          </p>
          </div>

          <span
            aria-hidden
            className={cn(
              "absolute h-3 w-3 rotate-45 border-cyan-400/30 bg-slate-950",
              menuSide === "left" &&
                "-right-1.5 top-1/2 -translate-y-1/2 border-r-2 border-t-2",
              menuSide === "right" &&
                "-left-1.5 top-1/2 -translate-y-1/2 border-b-2 border-l-2",
              menuSide === "bottom" &&
                "-top-1.5 left-1/2 -translate-x-1/2 border-l-2 border-t-2",
              menuSide === "top" &&
                "-bottom-1.5 left-1/2 -translate-x-1/2 border-b-2 border-r-2",
            )}
          />
        </div>
      )}
    </>
  );
}

interface RobotAvatarProps {
  expression: Expression;
  isBlinking: boolean;
  headRef: RefObject<HTMLDivElement | null>;
  bodyRef: RefObject<HTMLDivElement | null>;
  visorRef: RefObject<HTMLDivElement | null>;
  thrusterRef: RefObject<HTMLDivElement | null>;
}

const GLYPH_PARTICLES = [
  { glyph: "ក", className: "left-0 top-[34%] text-amber-300/80", delay: "0s" },
  { glyph: "ខ", className: "right-1 top-[42%] text-cyan-300/80", delay: "0.8s" },
  {
    glyph: "គ",
    className: "left-2 bottom-[28%] text-fuchsia-300/70",
    delay: "1.4s",
  },
  {
    glyph: "ម",
    className: "right-2 bottom-[22%] text-amber-200/80",
    delay: "2.1s",
  },
  {
    glyph: "រ",
    className: "left-1/2 top-[12%] text-cyan-200/60",
    delay: "2.8s",
  },
  {
    glyph: "ស",
    className: "right-0 bottom-[38%] text-amber-300/70",
    delay: "3.4s",
  },
] as const;

function RobotAvatar({
  expression,
  isBlinking,
  headRef,
  bodyRef,
  visorRef,
  thrusterRef,
}: RobotAvatarProps) {
  return (
    <div className="relative flex flex-col items-center">
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/15 blur-3xl"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[45%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-2xl"
      />

      <div aria-hidden className="pointer-events-none absolute inset-0">
        {GLYPH_PARTICLES.map((particle) => (
          <span
            key={particle.glyph}
            className={cn(
              "absolute animate-float font-serif text-[10px] font-bold drop-shadow-[0_0_6px_currentColor] motion-reduce:animate-none",
              particle.className,
            )}
            style={{ animationDelay: particle.delay }}
          >
            {particle.glyph}
          </span>
        ))}
      </div>

      <div
        ref={headRef}
        className="relative z-20 [transform-style:preserve-3d] will-change-transform"
      >
        <KhmerCrown />

        <span
          aria-hidden
          className="absolute -left-5 top-9 z-10 h-16 w-6 origin-top-right -rotate-12 rounded-l-[1.5rem] border-2 border-amber-600/70 bg-gradient-to-b from-yellow-300 via-amber-500 to-amber-900 shadow-[0_0_20px_-6px_rgba(234,179,8,0.8)]"
        >
          <span className="absolute inset-x-1 top-2 h-7 rounded-l-full border border-amber-200/30 bg-[radial-gradient(circle_at_30%_30%,rgba(254,243,199,0.6),transparent_70%)]" />
          <KbachCurl className="absolute inset-x-1 bottom-1.5 h-4 w-4 text-amber-950/55" />
          <span className="absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-amber-100 shadow-[0_0_6px_rgba(254,243,199,0.95)]" />
        </span>
        <span
          aria-hidden
          className="absolute -right-5 top-9 z-10 h-16 w-6 origin-top-left rotate-12 rounded-r-[1.5rem] border-2 border-amber-600/70 bg-gradient-to-b from-yellow-300 via-amber-500 to-amber-900 shadow-[0_0_20px_-6px_rgba(234,179,8,0.8)]"
        >
          <span className="absolute inset-x-1 top-2 h-7 rounded-r-full border border-amber-200/30 bg-[radial-gradient(circle_at_70%_30%,rgba(254,243,199,0.6),transparent_70%)]" />
          <KbachCurl className="absolute inset-x-1 bottom-1.5 h-4 w-4 rotate-180 text-amber-950/55" />
          <span className="absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-amber-100 shadow-[0_0_6px_rgba(254,243,199,0.95)]" />
        </span>

        <div className="relative rounded-[2.4rem] border-2 border-amber-500/90 bg-gradient-to-b from-yellow-100 via-amber-500 to-amber-900 p-[3px] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.95),0_0_55px_-14px_rgba(234,179,8,0.65)] ring-1 ring-amber-200/20">
          <div className="relative rounded-[2.1rem] border border-amber-200/20 bg-gradient-to-b from-[#3c2a12] via-[#211608] to-[#0c0803] px-4 pb-3 pt-2 shadow-[inset_0_1px_0_rgba(254,243,199,0.18),inset_0_0_22px_rgba(0,0,0,0.75)]">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[2.1rem] border border-amber-100/10"
            />
            <KbachCurl className="pointer-events-none absolute left-1 top-[4.35rem] h-5 w-4 -rotate-90 text-amber-200/40" />
            <KbachCurl className="pointer-events-none absolute right-1 top-[4.35rem] h-5 w-4 rotate-90 text-amber-200/40" />
            <KbachPattern className="mx-auto h-3 w-28 text-amber-200/65" />

            <div className="relative mt-1">
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-1 rounded-2xl bg-cyan-400/20 blur-lg"
              />
              <div
                ref={visorRef}
                className="relative flex h-[4.5rem] w-48 items-center justify-center gap-5 overflow-hidden border border-cyan-300/30 bg-slate-950 [clip-path:polygon(4%_0,96%_0,100%_46%,50%_100%,0_46%)] shadow-[inset_0_0_30px_rgba(34,211,238,0.28)]"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/15 via-cyan-400/10 to-amber-400/15 mix-blend-screen"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-4 top-1 h-px bg-gradient-to-r from-transparent via-amber-200/70 to-transparent"
                />
                <KhmerVisorFiligree />
                <ExpressionFace
                  expression={expression}
                  isBlinking={isBlinking}
                />
                <span
                  aria-hidden
                  className="absolute inset-x-3 bottom-1.5 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
                />
              </div>
            </div>

            <div className="mt-1.5 flex items-center justify-between px-1">
              <KbachCurl className="h-3.5 w-6 rotate-180 text-amber-300/70" />
              <span className="relative flex h-4 w-4 items-center justify-center rounded-full border border-amber-200/40 bg-amber-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_10px_rgba(232,121,249,0.95)]" />
              </span>
              <KbachCurl className="h-3.5 w-6 text-amber-300/70" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-1 flex flex-col items-center">
        <span className="h-2.5 w-14 rounded-b-md border-x border-b border-amber-500/50 bg-gradient-to-b from-amber-200 via-amber-500 to-amber-800 shadow-[0_0_16px_-6px_rgba(234,179,8,0.9)]" />
        <KbachPattern className="-mt-0.5 h-2.5 w-24 text-amber-300/70" />
      </div>

      <div
        ref={bodyRef}
        className="relative z-10 -mt-1 flex flex-col items-center [transform-style:preserve-3d] will-change-transform"
      >
        <div className="relative h-24 w-52">
          <span
            aria-hidden
            className="absolute left-0 top-2 h-10 w-14 -rotate-12 rounded-[1.1rem] border-2 border-amber-500/80 bg-gradient-to-br from-yellow-200 via-amber-500 to-amber-950 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.9),0_0_24px_-8px_rgba(234,179,8,0.75)] ring-1 ring-amber-200/20"
          >
            <span className="absolute inset-1 rounded-[0.85rem] border border-amber-200/25 bg-gradient-to-br from-amber-100/15 via-transparent to-amber-950/20" />
            <KbachPattern className="absolute inset-x-1 top-1.5 h-3 text-amber-950/55" />
            <span className="absolute left-2 top-1.5 h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_5px_rgba(254,243,199,0.95)]" />
            <span className="absolute right-2 top-1.5 h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_5px_rgba(254,243,199,0.95)]" />
            <span className="absolute bottom-1.5 left-2 right-2 h-px bg-gradient-to-r from-transparent via-cyan-300/90 to-transparent shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
          </span>
          <span
            aria-hidden
            className="absolute right-0 top-2 h-10 w-14 rotate-12 rounded-[1.1rem] border-2 border-amber-500/80 bg-gradient-to-bl from-yellow-200 via-amber-500 to-amber-950 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.9),0_0_24px_-8px_rgba(234,179,8,0.75)] ring-1 ring-amber-200/20"
          >
            <span className="absolute inset-1 rounded-[0.85rem] border border-amber-200/25 bg-gradient-to-bl from-amber-100/15 via-transparent to-amber-950/20" />
            <KbachPattern className="absolute inset-x-1 top-1.5 h-3 text-amber-950/55" />
            <span className="absolute left-2 top-1.5 h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_5px_rgba(254,243,199,0.95)]" />
            <span className="absolute right-2 top-1.5 h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_5px_rgba(254,243,199,0.95)]" />
            <span className="absolute bottom-1.5 left-2 right-2 h-px bg-gradient-to-r from-transparent via-fuchsia-300/90 to-transparent shadow-[0_0_6px_rgba(232,121,249,0.8)]" />
          </span>

          <div className="absolute left-1/2 top-0 h-[5.5rem] w-44 -translate-x-1/2 overflow-hidden rounded-b-[1.8rem] rounded-t-[1.3rem] border-2 border-amber-500/80 bg-gradient-to-b from-[#553b18] via-[#2a1c0c] to-[#100a04] shadow-[inset_0_1px_0_rgba(254,243,199,0.3),0_18px_38px_-22px_rgba(0,0,0,0.95)] ring-1 ring-amber-200/15">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-[3px] rounded-b-[1.55rem] rounded-t-[1.05rem] border border-amber-200/15"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-amber-200/10 to-transparent"
            />
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-amber-800 via-yellow-200 to-amber-800 shadow-[0_0_10px_rgba(250,204,21,0.45)]"
            />
            <KbachPattern className="absolute inset-x-4 top-2.5 h-4 text-amber-200/70" />
            <KhmerArmorFiligree />

            <span
              aria-hidden
              className="absolute bottom-4 left-6 top-7 w-px bg-gradient-to-b from-cyan-200/95 via-cyan-400/35 to-transparent shadow-[0_0_10px_rgba(34,211,238,0.95)]"
            />
            <span
              aria-hidden
              className="absolute bottom-4 right-6 top-7 w-px bg-gradient-to-b from-fuchsia-200/95 via-fuchsia-400/35 to-transparent shadow-[0_0_10px_rgba(232,121,249,0.95)]"
            />
            <span
              aria-hidden
              className="absolute left-[25px] top-[27px] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,1)]"
            />
            <span
              aria-hidden
              className="absolute bottom-[17px] left-[25px] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,1)]"
            />
            <span
              aria-hidden
              className="absolute right-[25px] top-[27px] h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_8px_rgba(232,121,249,1)]"
            />
            <span
              aria-hidden
              className="absolute bottom-[17px] right-[25px] h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_8px_rgba(232,121,249,1)]"
            />

            <span
              aria-hidden
              className="absolute left-3 top-3 h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_5px_rgba(254,243,199,0.95)]"
            />
            <span
              aria-hidden
              className="absolute right-3 top-3 h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_5px_rgba(254,243,199,0.95)]"
            />
            <span
              aria-hidden
              className="absolute bottom-3 left-3 h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_5px_rgba(254,243,199,0.95)]"
            />
            <span
              aria-hidden
              className="absolute bottom-3 right-3 h-1 w-1 rounded-full bg-amber-100 shadow-[0_0_5px_rgba(254,243,199,0.95)]"
            />

            <div className="absolute left-1/2 top-8 flex h-12 w-20 -translate-x-1/2 items-center justify-center rounded-xl border border-amber-300/60 bg-gradient-to-b from-amber-500/30 via-amber-800/20 to-slate-950/70 shadow-[inset_0_0_20px_rgba(234,179,8,0.25),0_0_16px_-6px_rgba(250,204,21,0.8)]">
              <span
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-amber-300/25"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(250,204,21,0.18),transparent_70%)]"
              />
              <KbachPattern className="absolute inset-x-1 top-1 h-3 text-amber-100/60" />
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-cyan-200/60 bg-cyan-400/15 shadow-[0_0_24px_rgba(34,211,238,0.75)]">
                <span className="absolute inset-0 rounded-full border border-fuchsia-400/35" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-100 shadow-[0_0_16px_rgba(34,211,238,1)]" />
              </span>
            </div>

            <KbachPattern className="absolute inset-x-6 bottom-1.5 h-3 text-amber-200/60" />
            <span
              aria-hidden
              className="absolute inset-x-2 bottom-0 h-1.5 rounded-b-[1.6rem] bg-gradient-to-r from-amber-800 via-yellow-300 to-amber-800 opacity-80"
            />
          </div>
        </div>
      </div>

      <div
        ref={thrusterRef}
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-full h-28 w-52 -translate-x-1/2"
        style={{ opacity: 0.75 }}
      >
        <span className="absolute left-1/2 top-0 h-24 w-16 -translate-x-1/2 rounded-b-full bg-gradient-to-b from-cyan-300/55 via-fuchsia-500/15 to-transparent blur-md" />
        <span className="absolute left-1/2 top-0 h-20 w-2 -translate-x-1/2 rounded-full bg-cyan-100/80 shadow-[0_0_18px_rgba(34,211,238,0.95)] blur-[1px]" />

        <span className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-fuchsia-400/25 [animation-duration:22s] motion-reduce:animate-none" />
        <span
          className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-amber-400/45 [animation-duration:14s] motion-reduce:animate-none"
          style={{ animationDirection: "reverse" }}
        />
        <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border border-cyan-400/50 [animation-duration:9s] motion-reduce:animate-none" />

        <KhmerCog className="absolute left-4 top-2 h-8 w-8 animate-spin text-amber-500 [animation-duration:11s] motion-reduce:animate-none" />
        <KhmerCog
          className="absolute bottom-0 right-5 h-10 w-10 animate-spin text-yellow-600 [animation-duration:16s] motion-reduce:animate-none"
          style={{ animationDirection: "reverse" }}
        />
        <KhmerCog className="absolute bottom-1 left-1/2 h-6 w-6 -translate-x-1/2 animate-spin text-amber-400 [animation-duration:8s] motion-reduce:animate-none" />

        <span className="absolute bottom-3 left-2 font-serif text-[9px] font-bold text-amber-300/80 drop-shadow-[0_0_8px_rgba(234,179,8,0.9)]">
          ក
        </span>
        <span className="absolute right-3 top-8 font-serif text-[9px] font-bold text-cyan-300/80 drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]">
          ខ
        </span>
        <span className="absolute bottom-6 right-1/2 translate-x-8 font-serif text-[8px] font-bold text-fuchsia-300/80 drop-shadow-[0_0_8px_rgba(232,121,249,0.9)]">
          គ
        </span>
      </div>
    </div>
  );
}

function KhmerCrown() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-full left-1/2 z-30 w-48 -translate-x-1/2 drop-shadow-[0_0_22px_rgba(234,179,8,0.72)]"
    >
      <svg
        viewBox="0 0 200 120"
        className="h-auto w-full"
        role="presentation"
        shapeRendering="geometricPrecision"
      >
        <defs>
          <linearGradient id="khmerMkotGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fefce8" />
            <stop offset="0.22" stopColor="#fef08a" />
            <stop offset="0.5" stopColor="#facc15" />
            <stop offset="0.76" stopColor="#ca8a04" />
            <stop offset="1" stopColor="#854d0e" />
          </linearGradient>
          <linearGradient id="khmerMkotLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fffdeb" />
            <stop offset="0.5" stopColor="#fde047" />
            <stop offset="1" stopColor="#eab308" />
          </linearGradient>
          <linearGradient id="khmerMkotBronze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbbf24" />
            <stop offset="0.55" stopColor="#b45309" />
            <stop offset="1" stopColor="#5c2e06" />
          </linearGradient>
          <radialGradient id="khmerMkotGem" cx="38%" cy="32%" r="70%">
            <stop offset="0" stopColor="#ecfeff" />
            <stop offset="0.35" stopColor="#67e8f9" />
            <stop offset="1" stopColor="#0891b2" />
          </radialGradient>
        </defs>

        <circle
          cx="100"
          cy="48"
          r="44"
          fill="none"
          stroke="#facc15"
          strokeDasharray="1 5"
          strokeOpacity="0.2"
        />

        <g stroke="#6b3f06" strokeLinejoin="round">
          <path
            d="M100 1 C94 8 92 15 95 23 C97 18 99 15 100 11 C101 15 103 18 105 23 C108 15 106 8 100 1 Z"
            fill="url(#khmerMkotLight)"
            strokeWidth="0.9"
          />
          <path
            d="M100 16 C88 31 84 45 88 59 L112 59 C116 45 112 31 100 16 Z"
            fill="url(#khmerMkotGold)"
            strokeWidth="1.1"
          />
          <path
            d="M100 25 C94 35 92 45 94 55 L106 55 C108 45 106 35 100 25 Z"
            fill="url(#khmerMkotBronze)"
            strokeWidth="0.8"
          />
          <path
            d="M69 38 C63 47 61 55 63 63 L78 63 C80 55 78 47 72 38 Z"
            fill="url(#khmerMkotGold)"
            strokeWidth="1"
          />
          <path
            d="M131 38 C137 47 139 55 137 63 L122 63 C120 55 122 47 128 38 Z"
            fill="url(#khmerMkotGold)"
            strokeWidth="1"
          />
          <path
            d="M73 45 C69 51 68 57 69 61 L74 61 C75 57 74 51 71 45 Z"
            fill="url(#khmerMkotBronze)"
            strokeWidth="0.7"
          />
          <path
            d="M127 45 C131 51 132 57 131 61 L126 61 C125 57 126 51 129 45 Z"
            fill="url(#khmerMkotBronze)"
            strokeWidth="0.7"
          />
          <path
            d="M50 68 C45 57 54 47 66 47 L68 59 C60 57 55 61 57 69 Z"
            fill="url(#khmerMkotGold)"
            strokeWidth="1"
          />
          <path
            d="M150 68 C155 57 146 47 134 47 L132 59 C140 57 145 61 143 69 Z"
            fill="url(#khmerMkotGold)"
            strokeWidth="1"
          />
          <path
            d="M58 69 C64 62 76 58 88 59 L112 59 C124 58 136 62 142 69 L137 88 L63 88 Z"
            fill="url(#khmerMkotGold)"
            strokeWidth="1.1"
          />
          <path
            d="M63 88 L137 88 L131 102 L69 102 Z"
            fill="url(#khmerMkotBronze)"
            strokeWidth="1"
          />
          <path
            d="M76 102 L124 102 L116 114 L84 114 Z"
            fill="url(#khmerMkotGold)"
            strokeWidth="1"
          />
        </g>

        <g
          fill="#fde68a"
          fillOpacity="0.32"
          stroke="#7c4a08"
          strokeWidth="0.65"
        >
          <path d="M70 79 C74 72 84 72 88 79 C84 84 74 84 70 79 Z" />
          <path d="M90 79 C94 72 106 72 110 79 C106 84 94 84 90 79 Z" />
          <path d="M112 79 C116 72 126 72 130 79 C126 84 116 84 112 79 Z" />
        </g>

        <g
          fill="none"
          stroke="#fef3c7"
          strokeLinecap="round"
          strokeWidth="1"
          opacity="0.78"
        >
          <path d="M64 72 C72 66 80 68 84 74 C78 74 75 77 74 82" />
          <path d="M136 72 C128 66 120 68 116 74 C122 74 125 77 126 82" />
          <path d="M60 70 C68 64 78 62 88 64 L112 64 C122 62 132 64 140 70" />
          <path d="M76 96 C84 92 94 92 100 94 C106 92 116 92 124 96" />
          <path d="M91 34 C96 30 104 30 109 34" />
        </g>

        <g
          fill="none"
          stroke="#fff7d6"
          strokeLinecap="round"
          strokeWidth="0.8"
          opacity="0.55"
        >
          <path d="M94 30 C92 38 91 46 92 53" />
          <path d="M66 58 C68 54 72 51 76 50" />
          <path d="M134 58 C132 54 128 51 124 50" />
          <path d="M80 93 C90 88 110 88 120 93" />
        </g>

        <circle
          cx="100"
          cy="74"
          r="5"
          fill="url(#khmerMkotGem)"
          stroke="#ecfeff"
          strokeWidth="0.8"
        />
        <circle
          cx="100"
          cy="74"
          r="9"
          fill="none"
          stroke="#22d3ee"
          strokeOpacity="0.55"
          className="animate-pulse"
        />
        <circle cx="70" cy="74" r="2.2" fill="#22d3ee" />
        <circle cx="130" cy="74" r="2.2" fill="#22d3ee" />

        <g fill="#fefce8">
          <circle cx="86" cy="108" r="1.1" />
          <circle cx="93" cy="108" r="1.1" />
          <circle cx="100" cy="108" r="1.1" />
          <circle cx="107" cy="108" r="1.1" />
          <circle cx="114" cy="108" r="1.1" />
        </g>
      </svg>
    </div>
  );
}

function KbachPattern({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    >
      <path d="M4 12 C12 2 20 2 28 12 C34 19 42 19 48 12 C56 2 64 2 72 12 C78 19 86 19 92 12 C100 2 108 2 116 12" />
      <path d="M28 12 C32 7 36 7 38 12 C36 16 32 16 28 12 Z" />
      <path d="M72 12 C76 7 80 7 82 12 C80 16 76 16 72 12 Z" />
      <circle cx="60" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function KbachCurl({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 32 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    >
      <path d="M2 20 C18 22 30 16 24 8 C20 2 10 4 12 12 C13 17 20 16 22 11" />
    </svg>
  );
}

function KhmerVisorFiligree() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 192 72"
      className="pointer-events-none absolute inset-0 h-full w-full text-amber-300/50"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    >
      <path d="M8 12 C26 2 44 6 58 18 C44 18 34 26 30 38" />
      <path d="M184 12 C166 2 148 6 134 18 C148 18 158 26 162 38" />
      <path d="M14 58 C30 48 42 52 50 62" />
      <path d="M178 58 C162 48 150 52 142 62" />
      <circle cx="96" cy="8" r="2.5" fill="currentColor" stroke="none" />
      <path d="M84 6 L96 14 L108 6" />
    </svg>
  );
}

function KhmerArmorFiligree() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 176 88"
      className="pointer-events-none absolute inset-0 h-full w-full text-amber-200/45"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
    >
      <path d="M16 16 C26 4 44 4 54 16 C44 14 34 20 30 30" />
      <path d="M160 16 C150 4 132 4 122 16 C132 14 142 20 146 30" />
      <path d="M16 72 C26 84 44 84 54 72 C44 74 34 68 30 58" />
      <path d="M160 72 C150 84 132 84 122 72 C132 74 142 68 146 58" />
      <path d="M60 20 C70 14 106 14 116 20" />
      <path d="M60 68 C70 74 106 74 116 68" />
      <path d="M88 16 C96 23 96 32 88 39 C80 32 80 23 88 16 Z" />
      <path d="M88 49 C96 56 96 65 88 72 C80 65 80 56 88 49 Z" />
      <circle cx="88" cy="44" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function KhmerCog({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      className={className}
      style={style}
      fill="currentColor"
    >
      {Array.from({ length: 8 }).map((_, index) => (
        <rect
          key={index}
          x="29"
          y="2"
          width="6"
          height="12"
          rx="1.5"
          transform={`rotate(${index * 45} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="17" />
      <circle cx="32" cy="32" r="9" fill="#0b0a06" />
      <circle
        cx="32"
        cy="32"
        r="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.6"
      />
    </svg>
  );
}

function ExpressionFace({
  expression,
  isBlinking,
}: {
  expression: Expression;
  isBlinking: boolean;
}) {
  if (expression === "quote") {
    return (
      <span className="relative font-mono text-2xl font-black text-cyan-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
        &ldquo; &rdquo;
      </span>
    );
  }

  if (expression === "code") {
    return (
      <span className="relative font-mono text-xl font-black text-cyan-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
        &lt;/&gt;
      </span>
    );
  }

  if (expression === "spark") {
    return (
      <Zap className="relative h-7 w-7 animate-pulse text-cyan-200 drop-shadow-[0_0_12px_rgba(34,211,238,0.95)]" />
    );
  }

  if (expression === "graduate") {
    return (
      <GraduationCap className="relative h-7 w-7 text-cyan-200 drop-shadow-[0_0_12px_rgba(34,211,238,0.95)]" />
    );
  }

  if (expression === "wink") {
    return (
      <span className="relative flex items-center gap-4 font-mono text-2xl font-black text-cyan-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
        <span>^</span>
        <span>^</span>
      </span>
    );
  }

  return (
    <>
      <RobotEye blinking={isBlinking} />
      <RobotEye blinking={isBlinking} />
    </>
  );
}

function RobotEye({ blinking }: { blinking: boolean }) {
  return (
    <span
      className="relative block h-6 w-5"
      style={{
        transform:
          "translate(calc(var(--look-x, 0) * 3px), calc(var(--look-y, 0) * 2px))",
        transition: "transform 90ms ease-out",
      }}
    >
      <span
        aria-hidden
        className="absolute -top-1.5 left-1/2 h-1.5 w-7 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-amber-300/80 to-transparent"
      />
      <span
        className="relative block h-full w-full rounded-[50%] border border-cyan-200/40 bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.95)]"
        style={{
          transform: `scaleY(${blinking ? 0.08 : 1})`,
          transition: "transform 120ms ease-out",
        }}
      >
        <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,1)]" />
      </span>
    </span>
  );
}
