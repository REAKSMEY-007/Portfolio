import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { Layers, Palette, PenTool, Sparkles, X } from "lucide-react";
import { cn } from "../../utils/cn";

type Expression = "eyes" | "quote" | "pen" | "palette" | "layers" | "wink";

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
    label: "Studio",
    expression: "eyes",
    message:
      "I'm Reaksmey's Graphic Design AI — scroll down to explore posters, branding & Photoshop work!",
  },
  projects: {
    label: "Selected Work",
    expression: "pen",
    message:
      "Exploring Photoshop promos, Vivo S1, Ensure Gold, Fossil Watch & booth designs!",
  },
  skills: {
    label: "Toolbox",
    expression: "palette",
    message:
      "Powered by Adobe Creative Suite — Photoshop, Illustrator, InDesign & Motion!",
  },
  experience: {
    label: "Journey",
    expression: "layers",
    message:
      "Combining social media content creation in Phnom Penh with MIS & graphic design!",
  },
  contact: {
    label: "Contact",
    expression: "wink",
    message:
      "Need posters, branding, or social visuals? Let's collaborate — 066 530 609!",
  },
};

const QUICK_ASKS: QuickAsk[] = [
  {
    id: "photoshop",
    label: "Photoshop",
    question: "What Photoshop work is in your portfolio?",
    answer:
      "Car Design, Vivo S1 Promotional Poster, Ensure Gold & Fossil Watch promos.",
  },
  {
    id: "focus",
    label: "Design Focus",
    question: "What kind of design do you do?",
    answer:
      "Brand identity, promotional posters, social media visuals & motion graphics.",
  },
  {
    id: "adobe",
    label: "Adobe Suite",
    question: "Which design tools do you master?",
    answer:
      "Photoshop, Illustrator, InDesign, Premiere Pro, After Effects & Animate.",
  },
  {
    id: "hire",
    label: "Hire Me",
    question: "Available for design projects?",
    answer:
      "Yes — open to graphic design roles & freelance work in Phnom Penh. Call 066 530 609.",
  },
];

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const getDockBounds = (viewportWidth: number) => {
  const min = Math.max(64, viewportWidth - 150);
  const max = Math.max(min, viewportWidth - 76);

  return { min, max };
};

const getViewportBounds = (viewportWidth: number, viewportHeight: number) => {
  const isPhone = viewportWidth < 640;
  const padX = isPhone ? 54 : 64;
  const padY = isPhone ? 68 : 76;

  return {
    minX: padX,
    maxX: Math.max(padX, viewportWidth - padX),
    minY: padY,
    maxY: Math.max(padY, viewportHeight - padY),
  };
};

const getRobotHalfSize = (viewportWidth: number) => {
  const isPhone = viewportWidth < 640;

  return {
    halfW: isPhone ? 54 : 72,
    halfH: isPhone ? 58 : 78,
  };
};

const getInitialPosition = (): Position => {
  if (typeof window === "undefined") return { x: 0, y: 0 };

  const { min, max } = getDockBounds(window.innerWidth);

  return {
    x: clamp(window.innerWidth - 96, min, max),
    y: Math.max(
      120,
      Math.min(window.innerHeight * 0.36, window.innerHeight - 120),
    ),
  };
};

export default function FloatingAiRobot() {
  const [section, setSection] = useState<CompanionSection>("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [activeAsk, setActiveAsk] = useState<string | null>(null);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [bubbleSide, setBubbleSide] = useState<"left" | "right">("left");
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
  const customPosition = useRef<Position | null>(null);
  const velocity = useRef<Position>({ x: 0, y: 0 });
  const look = useRef<Position>({ x: 0, y: 0 });
  const mouse = useRef<Position>({ x: 0, y: 0 });
  const hasPointer = useRef(false);
  const smoothScrollVelocity = useRef(0);
  const sectionRef = useRef<CompanionSection>("home");
  const menuOpenRef = useRef(false);
  const bubbleSideRef = useRef<"left" | "right">("left");
  const isDraggingRef = useRef(false);
  const suppressClickRef = useRef(false);
  const dragSession = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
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
      const { halfW: robotHalfW, halfH: robotHalfH } =
        getRobotHalfSize(viewportW);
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
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }

    if (menuOpenRef.current) closeMenu();
    else openMenu();
  }, [closeMenu, openMenu]);

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;

      dragSession.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        originX: position.current.x,
        originY: position.current.y,
        moved: false,
      };
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    [],
  );

  const handlePointerMoveDrag = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      const session = dragSession.current;
      if (!session || session.pointerId !== event.pointerId) return;

      const dx = event.clientX - session.startX;
      const dy = event.clientY - session.startY;

      if (!session.moved && Math.hypot(dx, dy) > 5) {
        session.moved = true;
        suppressClickRef.current = true;
        isDraggingRef.current = true;
        setIsDragging(true);
        if (menuOpenRef.current) closeMenu();
      }

      if (!session.moved) return;

      const bounds = getViewportBounds(window.innerWidth, window.innerHeight);
      const nextPos = {
        x: clamp(session.originX + dx, bounds.minX, bounds.maxX),
        y: clamp(session.originY + dy, bounds.minY, bounds.maxY),
      };

      customPosition.current = nextPos;
      target.current = nextPos;
      position.current = nextPos;
    },
    [closeMenu],
  );

  const endDrag = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      const session = dragSession.current;
      if (!session || session.pointerId !== event.pointerId) return;

      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }

      dragSession.current = null;

      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setIsDragging(false);
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 0);
      }
    },
    [],
  );

  const handleAsk = useCallback((id: string) => {
    setActiveAsk(id);
    setOverrideExpression("pen");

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
      const bounds = getViewportBounds(viewportW, viewportH);

      if (isDraggingRef.current && customPosition.current) {
        target.current = {
          x: clamp(customPosition.current.x, bounds.minX, bounds.maxX),
          y: clamp(customPosition.current.y, bounds.minY, bounds.maxY),
        };
        position.current = { ...target.current };
      } else if (customPosition.current) {
        const clampedCustom = {
          x: clamp(customPosition.current.x, bounds.minX, bounds.maxX),
          y: clamp(customPosition.current.y, bounds.minY, bounds.maxY),
        };
        customPosition.current = clampedCustom;
        target.current = clampedCustom;
      } else if (menuOpenRef.current) {
        target.current = { ...position.current };
      } else {
        const dock = getDockBounds(viewportW);
        const pathX = clamp(
          viewportW - 96 + Math.sin(progress * Math.PI * 2.5) * 20,
          dock.min,
          dock.max,
        );
        const pathY = clamp(
          140 + progress * (viewportH - 280),
          bounds.minY,
          bounds.maxY,
        );
        target.current = { x: pathX, y: pathY };
      }

      const previousX = position.current.x;
      const previousY = position.current.y;
      if (!isDraggingRef.current) {
        position.current.x += (target.current.x - position.current.x) * ease;
        position.current.y += (target.current.y - position.current.y) * ease;
      }

      const nextBubbleSide =
        position.current.x < viewportW * 0.45 ? "right" : "left";
      if (nextBubbleSide !== bubbleSideRef.current) {
        bubbleSideRef.current = nextBubbleSide;
        setBubbleSide(nextBubbleSide);
      }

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
        <div className="absolute left-0 top-0 h-[124px] w-[124px] -translate-x-1/2 -translate-y-1/2 sm:h-[160px] sm:w-[160px]">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              ref={tiltRef}
              className="[transform-style:preserve-3d] will-change-transform"
            >
              <button
                ref={robotButtonRef}
                type="button"
                onClick={toggleMenu}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMoveDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                aria-label={
                  isMenuOpen
                    ? "Close graphic design AI assistant (drag to move)"
                    : "Open graphic design AI assistant (drag to move)"
                }
                aria-expanded={isMenuOpen}
                aria-controls={
                  isMenuOpen ? "floating-ai-menu" : undefined
                }
                className={cn(
                  "pointer-events-auto relative block touch-none select-none appearance-none rounded-[2rem] border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime",
                  isDragging ? "cursor-grabbing" : "cursor-grab",
                )}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-coral/15 via-cobalt/15 to-lime/15 blur-2xl sm:h-28 sm:w-28"
                />
                <span className="animate-bob block origin-center scale-[0.5] sm:scale-[0.66]">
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

          <div className="pointer-events-none absolute bottom-0 left-1/2 z-30 -translate-x-1/2">
            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-white/15 bg-ink/90 px-2 py-0.5 font-mono text-[7px] font-semibold tracking-[0.16em] text-paper/90 shadow-md backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_6px_rgba(216,255,92,0.9)]" />
              DESIGN AI
            </span>
          </div>

          {showBubble && (
            <div
              key={section}
              role="status"
              aria-live="polite"
              className={cn(
                "pointer-events-none absolute left-1/2 top-full z-40 mt-3 w-[16.5rem] max-w-[calc(100vw_-_2rem)] -translate-x-1/2 animate-fade-in rounded-2xl border border-white/15 bg-ink/95 p-3 text-left shadow-[0_20px_50px_-15px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:bottom-auto sm:top-1/2 sm:mt-0 sm:-translate-y-1/2 sm:translate-x-0",
                bubbleSide === "right"
                  ? "sm:left-full sm:right-auto sm:ml-2"
                  : "sm:left-auto sm:right-full sm:mr-2",
              )}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.2em]">
                <span className="inline-flex items-center gap-1.5 text-paper/80">
                  <PenTool className="h-3 w-3 text-coral" />
                  {reaction.label}
                </span>
                <span className="flex items-center gap-1" aria-hidden>
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                  <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                </span>
              </div>
              <p className="mt-1.5 font-sans text-[11px] font-medium leading-relaxed text-paper/95">
                <span className="font-semibold text-lime">Hello!</span>{" "}
                {reaction.message}
              </p>
              <span
                aria-hidden
                className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-white/15 bg-ink sm:hidden"
              />
              <span
                aria-hidden
                className={cn(
                  "absolute top-1/2 hidden h-3 w-3 -translate-y-1/2 rotate-45 border-white/15 bg-ink sm:block",
                  bubbleSide === "right"
                    ? "-left-1.5 border-b border-l"
                    : "-right-1.5 border-r border-t",
                )}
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
          aria-label="Graphic design AI quick questions"
          className="pointer-events-auto fixed z-50 w-[18rem] max-w-[calc(100vw_-_2rem)] animate-fade-in rounded-2xl border border-white/15 bg-ink/95 shadow-[0_24px_64px_-18px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          style={{ left: menuPosition.left, top: menuPosition.top }}
        >
          <div className="max-h-[calc(100vh_-_2rem)] overflow-y-auto p-3.5">
            <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-paper/80">
            <span className="inline-flex items-center gap-1.5">
              <Palette className="h-3.5 w-3.5 text-coral" />
              Design Assistant
            </span>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close design assistant menu"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-paper/75 transition hover:border-white/30 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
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
                    "rounded-xl border px-2.5 py-2 text-left text-[10px] font-semibold tracking-wide transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime",
                    isActive
                      ? "border-lime bg-lime text-ink shadow-sm"
                      : "border-white/10 bg-white/[0.04] text-paper/80 hover:border-white/25 hover:bg-white/[0.08] hover:text-paper",
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="mt-2.5 min-h-[4.75rem] rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 font-sans text-[11px] leading-relaxed text-paper"
          >
            {activePrompt ? (
              <p key={activePrompt.id} className="animate-fade-in">
                <span className="block font-mono text-[10px] font-semibold text-lime">
                  {activePrompt.question}
                </span>
                <span className="mt-1 block text-paper/85">
                  {activePrompt.answer}
                </span>
              </p>
            ) : (
              <p className="flex items-center gap-1.5 text-paper/70">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-coral" />
                Select a topic to explore Reaksmey&apos;s design work.
              </p>
            )}
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1" aria-hidden>
              <span className="h-1.5 w-1.5 rounded-full bg-coral" />
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
            </span>
            <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-paper/50">
              Drag to move · Click to close
            </p>
          </div>
          </div>

          <span
            aria-hidden
            className={cn(
              "absolute h-3 w-3 rotate-45 border-white/15 bg-ink",
              menuSide === "left" &&
                "-right-1.5 top-1/2 -translate-y-1/2 border-r border-t",
              menuSide === "right" &&
                "-left-1.5 top-1/2 -translate-y-1/2 border-b border-l",
              menuSide === "bottom" &&
                "-top-1.5 left-1/2 -translate-x-1/2 border-l border-t",
              menuSide === "top" &&
                "-bottom-1.5 left-1/2 -translate-x-1/2 border-b border-r",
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
      {/* Subtle studio ambient rim glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[44%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cobalt/20 via-coral/15 to-lime/15 blur-2xl"
      />

      {/* Head */}
      <div
        ref={headRef}
        className="relative z-20 [transform-style:preserve-3d] will-change-transform"
      >
        {/* Minimalist precision studio antenna */}
        <div
          aria-hidden
          className="mx-auto mb-0.5 flex flex-col items-center"
        >
          <span className="h-2.5 w-2.5 rounded-full border border-white/40 bg-lime shadow-[0_0_12px_rgba(216,255,92,0.95)]" />
          <span className="h-2.5 w-1 bg-gradient-to-b from-stone-300 to-stone-600" />
          <span className="h-1.5 w-7 rounded-t-full border-x border-t border-white/25 bg-gradient-to-b from-stone-300 to-stone-500" />
        </div>

        {/* Sleek acoustic side pods */}
        <span
          aria-hidden
          className="absolute -left-2.5 top-1/2 z-10 h-10 w-3 -translate-y-1/2 rounded-l-full border border-white/25 bg-gradient-to-b from-stone-200 via-stone-400 to-stone-600 shadow-md"
        >
          <span className="absolute left-1 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-coral/90" />
        </span>
        <span
          aria-hidden
          className="absolute -right-2.5 top-1/2 z-10 h-10 w-3 -translate-y-1/2 rounded-r-full border border-white/25 bg-gradient-to-b from-stone-200 via-stone-400 to-stone-600 shadow-md"
        >
          <span className="absolute right-1 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-lime/90" />
        </span>

        {/* Anodized ceramic & aluminum head shell */}
        <div className="relative rounded-[1.85rem] border border-white/30 bg-gradient-to-b from-[#fbf7f0] via-[#e7dfd3] to-[#b9afa1] p-[3px] shadow-[0_20px_45px_-20px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.9)]">
          <div className="relative rounded-[1.65rem] border border-stone-900/10 bg-gradient-to-b from-[#2b2622] via-[#1c1815] to-[#110e0c] px-3.5 pb-3 pt-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-8px_18px_rgba(0,0,0,0.6)]">
            {/* Precision top studio vent */}
            <div aria-hidden className="mx-auto mb-2 flex w-10 items-center justify-center gap-1">
              <span className="h-0.5 w-3 rounded-full bg-white/20" />
              <span className="h-1 w-1 rounded-full bg-coral" />
              <span className="h-0.5 w-3 rounded-full bg-white/20" />
            </div>

            {/* Curved OLED glass visor */}
            <div className="relative">
              <div
                ref={visorRef}
                className="relative flex h-[3.75rem] w-36 items-center justify-center gap-4 overflow-hidden rounded-[1.15rem] border border-white/15 bg-[#080706] shadow-[inset_0_2px_16px_rgba(0,0,0,0.9),0_0_20px_-8px_rgba(216,255,92,0.35)]"
              >
                {/* Glass reflection sheen */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -left-4 -top-6 h-12 w-44 -rotate-6 bg-gradient-to-b from-white/12 to-transparent"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-transparent via-lime/40 to-transparent"
                />
                <ExpressionFace
                  expression={expression}
                  isBlinking={isBlinking}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Articulated brushed aluminum neck */}
      <div
        aria-hidden
        className="relative z-10 -mt-0.5 flex flex-col items-center"
      >
        <span className="h-2 w-10 rounded-b-md border-x border-b border-stone-500/40 bg-gradient-to-b from-stone-400 to-stone-700" />
      </div>

      {/* Torso */}
      <div
        ref={bodyRef}
        className="relative z-10 -mt-0.5 flex flex-col items-center [transform-style:preserve-3d] will-change-transform"
      >
        <div className="relative h-[4.75rem] w-40">
          {/* Minimalist floating shoulder capsules */}
          <span
            aria-hidden
            className="absolute left-0 top-2.5 h-8 w-3.5 rounded-full border border-white/25 bg-gradient-to-b from-stone-200 via-stone-400 to-stone-600 shadow-md"
          />
          <span
            aria-hidden
            className="absolute right-0 top-2.5 h-8 w-3.5 rounded-full border border-white/25 bg-gradient-to-b from-stone-200 via-stone-400 to-stone-600 shadow-md"
          />

          {/* Main ceramic & matte graphite body */}
          <div className="absolute left-1/2 top-0 h-[4.5rem] w-32 -translate-x-1/2 overflow-hidden rounded-b-[1.6rem] rounded-t-[1rem] border border-white/30 bg-gradient-to-b from-[#fbf7f0] via-[#e7dfd3] to-[#b9afa1] p-[2.5px] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.9)]">
            <div className="relative flex h-full w-full flex-col items-center justify-center rounded-b-[1.42rem] rounded-t-[0.82rem] bg-gradient-to-b from-[#2b2622] via-[#1b1714] to-[#100d0b] px-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              {/* Precision chest core */}
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 shadow-inner">
                <PenTool className="h-3 w-3 text-lime" />
                <span className="h-2.5 w-px bg-white/15" aria-hidden />
                <span className="flex items-center gap-1" aria-hidden>
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                  <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                </span>
              </div>
              <span className="mt-1.5 font-mono text-[7px] font-semibold tracking-[0.22em] text-paper/45">
                STUDIO · 01
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Clean anti-gravity hover base */}
      <div
        ref={thrusterRef}
        aria-hidden
        className="pointer-events-none relative mt-1 flex flex-col items-center"
        style={{ opacity: 0.75 }}
      >
        <span className="h-1.5 w-20 rounded-full bg-gradient-to-r from-transparent via-lime/70 to-transparent blur-[1px]" />
        <span className="mt-1 h-4 w-28 rounded-full bg-gradient-to-b from-coral/25 to-transparent blur-md" />
      </div>
    </div>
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
      <span className="relative font-mono text-2xl font-black text-lime drop-shadow-[0_0_10px_rgba(216,255,92,0.9)]">
        &ldquo; &rdquo;
      </span>
    );
  }

  if (expression === "pen") {
    return (
      <PenTool className="relative h-7 w-7 text-lime drop-shadow-[0_0_12px_rgba(216,255,92,0.95)]" />
    );
  }

  if (expression === "palette") {
    return (
      <Palette className="relative h-7 w-7 animate-pulse text-coral drop-shadow-[0_0_12px_rgba(255,92,53,0.95)]" />
    );
  }

  if (expression === "layers") {
    return (
      <Layers className="relative h-7 w-7 text-sky-300 drop-shadow-[0_0_12px_rgba(56,189,248,0.95)]" />
    );
  }

  if (expression === "wink") {
    return (
      <span className="relative flex items-center gap-4 font-mono text-2xl font-black text-lime drop-shadow-[0_0_10px_rgba(216,255,92,0.9)]">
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
      className="relative block h-5 w-3.5"
      style={{
        transform:
          "translate(calc(var(--look-x, 0) * 3px), calc(var(--look-y, 0) * 2px))",
        transition: "transform 90ms ease-out",
      }}
    >
      <span
        className="relative block h-full w-full rounded-full bg-gradient-to-b from-lime to-emerald-300 shadow-[0_0_16px_rgba(216,255,92,0.85)]"
        style={{
          transform: `scaleY(${blinking ? 0.08 : 1})`,
          transition: "transform 120ms ease-out",
        }}
      >
        <span className="absolute left-1 top-1 h-1.5 w-1.5 rounded-full bg-white/90" />
      </span>
    </span>
  );
}
