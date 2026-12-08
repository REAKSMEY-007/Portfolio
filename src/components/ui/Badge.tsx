import { cn } from "../../utils/cn";
import type { BadgeProps, BadgeTone } from "../../types/portfolio";

const TONE_CLASSES: Record<BadgeTone, string> = {
  indigo:
    "border-indigo-500/20 bg-indigo-500/10 text-indigo-700 shadow-[0_0_18px_-8px_rgba(99,102,241,0.6)] dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-200",
  neutral:
    "border-slate-200/80 bg-white/80 text-slate-600 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-300",
  amber:
    "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:border-amber-400/20 dark:bg-amber-500/10 dark:text-amber-200",
  emerald:
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-200",
};

export default function Badge({
  children,
  tone = "indigo",
  className,
  icon,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium backdrop-blur transition duration-300",
        TONE_CLASSES[tone],
        className,
      )}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className="flex h-4 w-4 shrink-0 items-center justify-center"
        >
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}
