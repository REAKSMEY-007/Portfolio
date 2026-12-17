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
        className="relative flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo-400"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
          {imageFailed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 text-slate-400">
              <ImageOff className="h-8 w-8" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                Preview unavailable
              </span>
            </div>
          ) : (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <span className="rounded-full border border-white/20 bg-slate-950/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-2.5 py-1 text-xs font-semibold text-amber-950 shadow-[0_0_20px_-6px_rgba(251,191,36,0.9)]">
                <Star className="h-3 w-3 fill-current transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125" />
                Featured
              </span>
            )}
          </div>

          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70">
              {project.year}
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur transition duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-white/25">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <h3 className="text-balance text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300">
            {project.title}
          </h3>

          <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} tone="neutral">
                {tag}
              </Badge>
            ))}
            {project.tags.length > 3 && (
              <Badge tone="neutral">+{project.tags.length - 3}</Badge>
            )}
          </div>
        </div>
      </button>

      <div className="relative flex flex-wrap items-center gap-2 border-t border-slate-200/80 px-5 py-3.5 dark:border-white/10">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_-8px_rgba(99,102,241,0.9)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
        >
          Case Study
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-700 shadow-[0_0_22px_-10px_rgba(16,185,129,0.9)] transition hover:brightness-110 dark:text-emerald-300"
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
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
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
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            PDF
          </a>
        )}
      </div>
    </SpotlightCard>
  );
}
