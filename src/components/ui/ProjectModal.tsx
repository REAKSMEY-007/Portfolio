import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  GitBranch,
  ImageOff,
  Play,
  X,
  ZoomIn,
} from "lucide-react";
import type { ProjectModalProps } from "../../types/portfolio";
import { projectThumbnail } from "../../utils/projectMedia";
import Badge from "./Badge";

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const isPdf = project?.image.toLowerCase().endsWith(".pdf");
  const isVideo = Boolean(project?.videoUrl);
  const onCloseRef = useRef(onClose);
  const lightboxOpenRef = useRef(false);
  const closedByPopStateRef = useRef(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    lightboxOpenRef.current = lightboxOpen;
  }, [lightboxOpen]);

  useEffect(() => {
    setImageFailed(false);
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, lightboxOpen]);

  useEffect(() => {
    if (!project) return;

    closedByPopStateRef.current = false;
    window.history.pushState({ portfolioProjectModal: project.id }, "");

    const handlePopState = () => {
      if (lightboxOpenRef.current) {
        lightboxOpenRef.current = false;
        setLightboxOpen(false);
        return;
      }

      closedByPopStateRef.current = true;
      onCloseRef.current();
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);

      if (!closedByPopStateRef.current) {
        window.history.back();
      }

      closedByPopStateRef.current = false;
    };
  }, [project?.id]);

  if (!project) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      aria-describedby="project-modal-description"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 pt-20 backdrop-blur-md sm:pt-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[calc(100dvh-6rem)] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-slate-200/80 bg-white/90 shadow-2xl shadow-black/40 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90 sm:max-h-[90vh]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
          {isPdf ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 text-slate-200">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-mono text-lg font-bold tracking-widest text-indigo-200">
                PDF
              </div>
              <a
                href={project.image}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Open PDF
              </a>
            </div>
          ) : isVideo ? (
            <>
              <video
                key={project.videoUrl}
                src={project.videoUrl}
                poster={project.image}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full bg-black object-contain"
              />
              <a
                href={project.videoUrl ?? undefined}
                target="_blank"
                rel="noreferrer"
                aria-label={`See full video of ${project.title}`}
                className="absolute bottom-24 left-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/70 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition hover:bg-slate-950/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                See full video
              </a>
            </>
          ) : imageFailed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 text-slate-400">
              <ImageOff className="h-10 w-10" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                Preview unavailable
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="group block h-full w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-indigo-400"
              aria-label={`View full image of ${project.title}`}
            >
              <img
                src={projectThumbnail(project.image)}
                alt={`${project.title} preview`}
                decoding="async"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]"
              />
              <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/60 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                <ZoomIn className="h-3.5 w-3.5" />
                View full
              </span>
            </button>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

          <div className="absolute inset-x-3 top-3 z-20 flex items-start justify-between gap-2 sm:inset-x-4 sm:top-4 sm:gap-3">
            <span className="max-w-[45%] truncate rounded-full border border-white/20 bg-slate-950/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
              {project.category}
            </span>
            <div className="pointer-events-auto flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onClose();
                }}
                autoFocus
                aria-label="Back to projects"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/50 px-3 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-slate-950/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
            </div>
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
            <a
              href={project.downloadUrl ?? project.videoUrl ?? project.image}
              download
              target={project.downloadUrl ? "_blank" : undefined}
              rel={project.downloadUrl ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/85 px-5 py-2.5 text-sm font-semibold text-slate-700 backdrop-blur transition hover:border-indigo-500/30 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:text-white"
            >
              <Download className="h-4 w-4" />
              {project.downloadUrl?.toLowerCase().endsWith(".pdf")
                ? "Download PDF"
                : project.videoUrl
                  ? "Download video"
                  : "Download"}
            </a>
          </div>
        </div>
      </div>

      {lightboxOpen && !imageFailed && !isPdf && !isVideo && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/90 p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} full image`}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={project.image}
            alt={`${project.title} full view`}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[92vh] w-auto max-w-[96vw] rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}
    </div>,
    document.body,
  );
}
