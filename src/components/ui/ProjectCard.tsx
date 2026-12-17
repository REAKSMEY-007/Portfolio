import { useState } from "react";
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  GitBranch,
  ImageOff,
  Star,
} from "lucide-react";
import type { ProjectCardProps } from "../../types/portfolio";
import { projectThumbnail } from "../../utils/projectMedia";
import Badge from "./Badge";
import SpotlightCard from "./SpotlightCard";

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <SpotlightCard
      className="flex h-full flex-col"
      contentClassName="flex h-full flex-col"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-coral"
      >
        <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-ink/15 bg-[#efe7da] dark:border-white/10 dark:bg-[#100d0b]">
          {imageFailed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#efe7da] via-white/60 to-[#d8ff5c]/30 text-ink dark:from-[#17130f] dark:via-[#100d0b] dark:to-[#2457ff]/20 dark:text-paper">
              <ImageOff className="h-8 w-8" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                Preview unavailable
              </span>
            </div>
          ) : (
            <img
              src={projectThumbnail(project.image)}
              alt={`${project.title} preview`}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />

          <div className="absolute inset-x-2 top-2 flex items-start justify-between gap-1 sm:inset-x-3 sm:top-3 sm:gap-2">
            <span className="max-w-[70%] truncate rounded-full border-2 border-ink bg-lime/90 px-1.5 py-0.5 text-[9px] font-black leading-tight text-ink backdrop-blur-md dark:border-paper/20 sm:max-w-none sm:px-2.5 sm:py-1 sm:text-xs">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-coral px-1.5 py-0.5 text-[9px] font-black text-ink shadow-[2px_2px_0_rgba(23,19,15,0.2)] dark:border-paper/25 dark:shadow-[3px_3px_0_rgba(255,92,53,0.25)] sm:px-2.5 sm:py-1 sm:text-xs">
                <Star className="h-3 w-3 fill-current transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125" />
                <span className="hidden sm:inline">Featured</span>
              </span>
            )}
          </div>

          <div className="absolute inset-x-2 bottom-2 flex items-end justify-between gap-1 sm:inset-x-4 sm:bottom-4 sm:gap-3">
            <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-white/70 sm:text-[11px] sm:tracking-[0.22em]">
              {project.year}
            </span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-white/25 sm:h-8 sm:w-8">
              <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-3 sm:gap-3 sm:p-5">
          <h3 className="font-display text-balance text-[13px] font-black uppercase leading-tight tracking-tight text-ink transition-colors duration-300 group-hover:text-coral dark:text-paper dark:group-hover:text-lime sm:text-lg">
            {project.title}
          </h3>

          <p className="flex-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400 sm:text-sm sm:leading-relaxed">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1 sm:gap-1.5">
            {project.tags.slice(0, 3).map((tag, tagIndex) => (
              <Badge
                key={tag}
                tone="neutral"
                className={
                  tagIndex === 2
                    ? "hidden max-w-full truncate px-1.5 py-0.5 text-[9px] sm:inline-flex sm:px-2.5 sm:py-1 sm:text-xs"
                    : "max-w-full truncate px-1.5 py-0.5 text-[9px] sm:px-2.5 sm:py-1 sm:text-xs"
                }
              >
                {tag}
              </Badge>
            ))}
            {project.tags.length > 3 && (
              <Badge
                tone="neutral"
                className="hidden px-1.5 py-0.5 text-[9px] sm:inline-flex sm:px-2.5 sm:py-1 sm:text-xs"
              >
                +{project.tags.length - 3}
              </Badge>
            )}
          </div>
        </div>
      </button>

      <div className="relative flex flex-wrap items-center gap-1.5 border-t-2 border-ink/10 px-3 py-2.5 dark:border-white/10 sm:gap-2 sm:px-5 sm:py-3.5">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-coral px-2.5 py-1.5 text-[10px] font-black text-ink shadow-[3px_3px_0_rgba(23,19,15,0.18)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral dark:border-coral/70 dark:shadow-[3px_3px_0_rgba(255,92,53,0.28)] sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs"
        >
          Case Study
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700 shadow-[0_0_22px_-10px_rgba(16,185,129,0.9)] transition hover:brightness-110 dark:text-emerald-300 sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Live Demo
          </a>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/80 px-2.5 py-1.5 text-[10px] font-semibold text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs"
          >
            <GitBranch className="h-3.5 w-3.5" />
            GitHub
          </a>
        )}

        {project.downloadUrl && (
          <a
            href={project.downloadUrl}
            download
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-lime/80 px-2.5 py-1.5 text-[10px] font-black text-ink shadow-[2px_2px_0_rgba(23,19,15,0.14)] transition hover:-translate-y-0.5 dark:border-lime/40 dark:bg-lime/15 dark:text-lime dark:shadow-none sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            PDF
          </a>
        )}
      </div>
    </SpotlightCard>
  );
}
