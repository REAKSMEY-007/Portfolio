import { useEffect, useRef, useState } from "react";
import type { TypewriterProps } from "../../types/portfolio";
import { cn } from "../../utils/cn";

export default function Typewriter({
  phrases,
  typingSpeed = 55,
  deletingSpeed = 28,
  pauseDuration = 1600,
  loop = true,
  startOnView = false,
  showCursor = true,
  className,
  cursorClassName,
}: TypewriterProps) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasStarted, setHasStarted] = useState(!startOnView);
  const containerRef = useRef<HTMLSpanElement>(null);

  const phrase = phrases[index] ?? "";
  const phrasesKey = phrases.join("\u0000");

  useEffect(() => {
    setIndex(0);
    setText("");
    setIsDeleting(false);
  }, [phrasesKey]);

  useEffect(() => {
    if (!startOnView || hasStarted) return;

    const node = containerRef.current;

    if (!node || typeof IntersectionObserver === "undefined") {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasStarted, startOnView]);

  useEffect(() => {
    if (!hasStarted || !phrase) return;

    if (text === phrase && !isDeleting) {
      if (!loop && index === phrases.length - 1) return;

      const timeout = window.setTimeout(
        () => setIsDeleting(true),
        pauseDuration,
      );
      return () => window.clearTimeout(timeout);
    }

    if (isDeleting && text === "") {
      setIsDeleting(false);

      if (index < phrases.length - 1) {
        setIndex((current) => current + 1);
      } else if (loop) {
        setIndex(0);
      }

      return;
    }

    const timeout = window.setTimeout(
      () => {
        setText((current) =>
          isDeleting
            ? phrase.slice(0, Math.max(0, current.length - 1))
            : phrase.slice(0, current.length + 1),
        );
      },
      isDeleting ? deletingSpeed : typingSpeed,
    );

    return () => window.clearTimeout(timeout);
  }, [
    deletingSpeed,
    hasStarted,
    index,
    isDeleting,
    loop,
    pauseDuration,
    phrase,
    phrases.length,
    text,
    typingSpeed,
  ]);

  return (
    <span ref={containerRef} className={cn("inline", className)}>
      <span className="sr-only">{phrases[0] ?? ""}</span>
      <span aria-hidden>{text}</span>
      {showCursor && (
        <span
          aria-hidden
          className={cn(
            "ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] rounded-full bg-current align-baseline animate-cursor",
            cursorClassName,
          )}
        />
      )}
    </span>
  );
}
