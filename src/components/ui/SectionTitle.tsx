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
        <span className="inline-flex items-center gap-2 rounded-md border-2 border-ink bg-lime px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[3px_3px_0_rgba(23,19,15,0.18)] dark:border-ink/70 dark:bg-lime dark:text-ink">
          {index && <span className="text-coral dark:text-coral">{index} /</span>}
          {Icon && <Icon className="h-3.5 w-3.5" />}
          {eyebrow}
        </span>
        <span
          aria-hidden
          className="hidden h-1 w-12 -rotate-2 rounded-full bg-coral/70 sm:block"
        />
      </div>
      <div>
        <h2 className="font-display text-balance text-3xl font-black uppercase tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.05] dark:text-paper">
          <Typewriter
            phrases={[title]}
            startOnView
            loop={false}
            showCursor={false}
            typingSpeed={42}
          />
        </h2>
        <span aria-hidden className="mt-3 block h-3 w-24 -rotate-1 rounded-full bg-coral/80" />
      </div>
      {description && (
        <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>
      )}
    </div>
  );
}
