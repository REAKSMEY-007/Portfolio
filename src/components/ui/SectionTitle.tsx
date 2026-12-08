import { cn } from "../../utils/cn";
import type { SectionTitleProps } from "../../types/portfolio";
import Typewriter from "./Typewriter";

export default function SectionTitle({
  eyebrow,
  index,
  title,
  description,
  icon: Icon,
  align = "left",
  className,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "max-w-2xl space-y-4",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-700 backdrop-blur dark:border-cyan-400/25 dark:text-cyan-300">
          {index && <span className="text-indigo-600 dark:text-indigo-300">{index} //</span>}
          {Icon && <Icon className="h-3.5 w-3.5" />}
          {eyebrow}
        </span>
        <span
          aria-hidden
          className="hidden h-px w-12 bg-gradient-to-r from-cyan-500/60 to-transparent sm:block dark:from-cyan-400/70"
        />
      </div>
      <h2 className="text-gradient text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        <Typewriter
          phrases={[title]}
          startOnView
          loop={false}
          showCursor={false}
          typingSpeed={42}
        />
      </h2>
      {description && (
        <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>
      )}
    </div>
  );
}
