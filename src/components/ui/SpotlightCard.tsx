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
        "group relative isolate overflow-hidden rounded-[1.5rem] border border-ink/15 bg-[#fffdf7]/90 text-slate-800 shadow-[5px_5px_0_rgba(23,19,15,0.10)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-coral/60 hover:shadow-[7px_7px_0_rgba(255,92,53,0.28)] dark:border-white/[0.12] dark:bg-[#15110f]/80 dark:text-slate-100 dark:shadow-[5px_5px_0_rgba(0,0,0,0.55)] dark:hover:border-lime/40 dark:hover:shadow-[7px_7px_0_rgba(216,255,92,0.18)]",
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
