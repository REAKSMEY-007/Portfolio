import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { cn } from "../../utils/cn";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  glow?: string;
  style?: CSSProperties;
}

export default function SpotlightCard({
  children,
  className,
  contentClassName,
  glow = "99, 102, 241",
  style,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const node = cardRef.current;
    if (!node) return;

    const { clientX, clientY } = event;

    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = window.requestAnimationFrame(() => {
      const rect = node.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;

      node.style.setProperty("--spot-x", `${x}%`);
      node.style.setProperty("--spot-y", `${y}%`);
    });
  };

  const handleMouseLeave = () => {
    const node = cardRef.current;
    if (!node) return;

    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    node.style.setProperty("--spot-x", "50%");
    node.style.setProperty("--spot-y", "50%");
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ "--spot-rgb": glow, ...style } as CSSProperties}
      className={cn(
        "group relative isolate overflow-hidden rounded-3xl border border-slate-200/80 bg-white/80 text-slate-700 shadow-[0_18px_50px_-28px_rgba(15,23,42,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-300/60 hover:shadow-[0_24px_70px_-28px_rgba(99,102,241,0.28)] dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-200 dark:shadow-[0_18px_50px_-28px_rgba(2,6,23,0.9)] dark:hover:border-white/20 dark:hover:shadow-[0_24px_70px_-28px_rgba(99,102,241,0.7)]",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--spot-x) var(--spot-y), rgba(var(--spot-rgb), 0.16), transparent 62%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          padding: "1px",
          background:
            "radial-gradient(340px circle at var(--spot-x) var(--spot-y), rgba(var(--spot-rgb), 0.9), transparent 52%)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className={cn("relative z-10 h-full", contentClassName)}>
        {children}
      </div>
    </article>
  );
}
