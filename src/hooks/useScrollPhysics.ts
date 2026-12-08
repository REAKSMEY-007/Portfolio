import { useEffect, useRef, useState } from "react";

export type PortfolioSection =
  | "home"
  | "projects"
  | "skills"
  | "experience"
  | "contact";

export interface ScrollPhysics {
  y: number;
  velocity: number;
  section: PortfolioSection;
}

const SECTION_IDS: PortfolioSection[] = [
  "home",
  "projects",
  "skills",
  "experience",
  "contact",
];

export function useScrollPhysics(): ScrollPhysics {
  const [physics, setPhysics] = useState<ScrollPhysics>(() => ({
    y: typeof window === "undefined" ? 0 : window.scrollY,
    velocity: 0,
    section: "home",
  }));
  const smoothVelocity = useRef(0);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    let lastTime = performance.now();

    const tick = (time: number) => {
      const y = window.scrollY;
      const deltaTime = Math.max(8, time - lastTime);
      const deltaY = y - lastY;

      lastY = y;
      lastTime = time;

      const instantaneous = (deltaY / deltaTime) * 16;
      smoothVelocity.current +=
        (instantaneous - smoothVelocity.current) * 0.16;

      if (Math.abs(smoothVelocity.current) < 0.05) {
        smoothVelocity.current = 0;
      }

      const probe = y + window.innerHeight * 0.4;
      let section: PortfolioSection = "home";

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);

        if (element && element.getBoundingClientRect().top + y <= probe) {
          section = id;
        }
      }

      const velocity = Math.round(smoothVelocity.current * 100) / 100;

      setPhysics((previous) => {
        if (
          Math.abs(previous.y - y) < 0.5 &&
          Math.abs(previous.velocity - velocity) < 0.01 &&
          previous.section === section
        ) {
          return previous;
        }

        return { y, velocity, section };
      });

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return physics;
}
