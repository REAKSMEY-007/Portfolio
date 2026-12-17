import {
  BookOpen,
  Briefcase,
  Camera,
  Cpu,
  GraduationCap,
  Heart,
  History,
  Languages,
  MapPin,
  PlayCircle,
  Sparkles,
  Video,
  type LucideIcon,
} from "lucide-react";
import {
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  HOBBIES_DATA,
  LANGUAGES_DATA,
  SECTION_COPY,
} from "../../constants/portfolioData";
import type { HobbyIcon } from "../../types/portfolio";
import Badge from "../ui/Badge";
import ScrollReveal from "../ui/ScrollReveal";
import SectionTitle from "../ui/SectionTitle";
import SpotlightCard from "../ui/SpotlightCard";

const HOBBY_ICONS: Record<HobbyIcon, LucideIcon> = {
  book: BookOpen,
  sparkles: Sparkles,
  cpu: Cpu,
  play: PlayCircle,
  camera: Camera,
  video: Video,
};

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 overflow-hidden bg-transparent py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-24 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute right-[10%] top-1/3 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle {...SECTION_COPY.experience} index="03" icon={History} />

          <ScrollReveal direction="left" delay={100} className="w-full lg:max-w-sm">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/55">
              <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-600 dark:text-violet-300">
                Story so far
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-200">
                  {EXPERIENCE_DATA.length} roles
                </span>
                <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-200">
                  {EDUCATION_DATA.length} milestones
                </span>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-200">
                  growing every day
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 shadow-[0_0_28px_-10px_rgba(99,102,241,0.9)] dark:text-indigo-300">
                  <Briefcase className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-500 dark:text-indigo-300">
                    Chapter 01
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    Work experience
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Real-world moments that built my confidence.
                  </p>
                </div>
              </div>
            </div>

            <ol className="relative mt-8 space-y-6 pl-8">
              <span
                aria-hidden
                className="absolute bottom-6 left-2 top-4 w-px bg-gradient-to-b from-indigo-500 via-fuchsia-500/50 to-transparent shadow-[0_0_16px_rgba(99,102,241,0.8)]"
              />

              {EXPERIENCE_DATA.map((item, index) => (
                <li key={item.id} className="relative">
                  <span className="absolute -left-8 top-6 flex h-4 w-4 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400/50" />
                    <span className="relative h-3 w-3 rounded-full border-2 border-indigo-400 bg-white shadow-[0_0_16px_rgba(99,102,241,1)] dark:bg-slate-950" />
                  </span>

                  <ScrollReveal direction="left" delay={index * 90} className="h-full">
                    <SpotlightCard glow="99, 102, 241" className="h-full p-5 sm:p-6">
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-indigo-500/10 blur-2xl transition duration-500 group-hover:bg-indigo-500/20"
                      />

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <span className="rounded-full border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      </div>

                      <h4 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                        {item.role}
                      </h4>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-400 to-fuchsia-400 transition-transform duration-300 group-hover:scale-150" />
                            {highlight}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    </SpotlightCard>
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-violet-600 shadow-[0_0_28px_-10px_rgba(139,92,246,0.9)] dark:text-violet-300">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-500 dark:text-violet-300">
                    Chapter 02
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                    Education
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    The foundation behind what I build.
                  </p>
                </div>
              </div>
            </div>

            <ol className="relative mt-8 space-y-6 pl-8">
              <span
                aria-hidden
                className="absolute bottom-6 left-2 top-4 w-px bg-gradient-to-b from-violet-500 via-fuchsia-500/50 to-transparent shadow-[0_0_16px_rgba(139,92,246,0.8)]"
              />

              {EDUCATION_DATA.map((item, index) => (
                <li key={item.id} className="relative">
                  <span className="absolute -left-8 top-6 flex h-4 w-4 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400/50" />
                    <span className="relative h-3 w-3 rounded-full border-2 border-violet-400 bg-white shadow-[0_0_16px_rgba(139,92,246,1)] dark:bg-slate-950" />
                  </span>

                  <ScrollReveal direction="right" delay={index * 90} className="h-full">
                    <SpotlightCard glow="139, 92, 246" className="h-full p-5 sm:p-6">
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
                      />
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/10 blur-2xl transition duration-500 group-hover:bg-violet-500/20"
                      />

                      <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-700 dark:text-violet-300">
                        {item.period}
                      </span>

                      <h4 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                        {item.degree}
                      </h4>
                      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        {item.institution}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>

                      {item.tags && item.tags.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <Badge key={tag} tone="neutral">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </SpotlightCard>
                  </ScrollReveal>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <ScrollReveal direction="left" className="h-full">
            <SpotlightCard glow="16, 185, 129" className="h-full p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-emerald-500/15 blur-3xl"
              />
              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-300">
                    <Languages className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                      Languages
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">How I communicate</p>
                  </div>
                </div>
                <Sparkles className="h-4 w-4 text-emerald-400/70" />
              </div>

              <ul className="relative mt-5 space-y-3">
                {LANGUAGES_DATA.map((language) => (
                  <li
                    key={language.name}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/70 bg-white/60 px-3 py-3 backdrop-blur-sm transition duration-300 hover:border-emerald-400/30 hover:bg-emerald-500/[0.04] dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                      {language.name}
                    </span>
                    <Badge tone="emerald">{language.level}</Badge>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={120} className="h-full">
            <SpotlightCard glow="251, 113, 133" className="h-full p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-rose-500/15 blur-3xl"
              />
              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 text-rose-300">
                    <Heart className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                      Hobbies
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">What fuels my creativity</p>
                  </div>
                </div>
                <Sparkles className="h-4 w-4 text-rose-400/70" />
              </div>

              <ul className="relative mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {HOBBIES_DATA.map((hobby) => {
                  const Icon = HOBBY_ICONS[hobby.icon];

                  return (
                    <li
                      key={hobby.name}
                      className="group/hobby flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/80 px-3 py-2.5 text-xs font-medium text-slate-600 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-rose-400/40 hover:bg-rose-500/[0.05] hover:text-slate-900 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:text-white"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-rose-500 transition-transform duration-300 group-hover/hobby:scale-110 dark:text-rose-300" />
                      {hobby.name}
                    </li>
                  );
                })}
              </ul>
            </SpotlightCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
