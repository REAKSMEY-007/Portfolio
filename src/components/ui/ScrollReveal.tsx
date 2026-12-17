import { useEffect, useRef, useState } from "react";
import type {
  RevealDirection,
  ScrollRevealProps,
} from "../../types/portfolio";
import { cn } from "../../utils/cn";

const HIDDEN_CLASSES: Record<RevealDirection, string> = {
  up: "translate-y-12",
  down: "-translate-y-12",
  left: "-translate-x-12",
  right: "translate-x-12",
};

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 700,
  once = false,
  className,
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = containerRef.current;

    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsVisible(true);
      if (once) return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);

          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold: 0.01, rootMargin: "0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <div
      ref={containerRef}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
      className={cn(
        "transform-gpu transition-all ease-out will-change-transform",
        isVisible
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : cn("opacity-0", HIDDEN_CLASSES[direction]),
        className,
      )}
    >
      {children}
    </div>
  );
}
