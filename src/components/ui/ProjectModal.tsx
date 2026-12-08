import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  GitBranch,
  ImageOff,
  X,
} from "lucide-react";
import type { ProjectModalProps } from "../../types/portfolio";
import Badge from "./Badge";

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      aria-describedby="project-modal-description"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-slate-200/80 bg-white/90 shadow-2xl shadow-black/40 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
          {imageFailed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 text-slate-400">
              <ImageOff className="h-10 w-10" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                Preview unavailable
              </span>
            </div>
          ) : (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

          <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
            <span className="rounded-full border border-white/20 bg-slate-950/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
              {project.category}
            </span>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close project details"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-950/50 text-white backdrop-blur-md transition hover:bg-slate-950/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-7">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
              <span>{project.category}</span>
              <span aria-hidden>•</span>
              <span>{project.year}</span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-400/20 px-2.5 py-1 text-[10px] font-semibold tracking-normal text-amber-200 backdrop-blur">
                  Featured
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <p
            id="project-modal-description"
            className="leading-relaxed text-slate-600 dark:text-slate-300"
          >
            {project.description}
          </p>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Highlights
            </h4>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white/80 p-3 text-sm leading-relaxed text-slate-600 backdrop-blur dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              Technologies
            </h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </div>

          {(project.liveUrl || project.repoUrl) && (
            <div className="flex flex-wrap gap-3 border-t border-slate-900/10 pt-6 dark:border-white/10">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_-8px_rgba(99,102,241,0.9)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live site
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/85 px-5 py-2.5 text-sm font-semibold text-slate-700 backdrop-blur transition hover:border-indigo-500/30 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:text-white"
                >
                  <GitBranch className="h-4 w-4" />
                  Source code
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
