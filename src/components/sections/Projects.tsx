import { useCallback, useMemo, useState } from "react";
import { FolderOpen, Search, X } from "lucide-react";
import {
  PROJECT_FILTERS,
  PROJECTS_DATA,
  SECTION_COPY,
} from "../../constants/portfolioData";
import type { Project, ProjectFilter } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import ProjectCard from "../ui/ProjectCard";
import ProjectModal from "../ui/ProjectModal";
import ScrollReveal from "../ui/ScrollReveal";
import SectionTitle from "../ui/SectionTitle";

const CARD_DIRECTIONS = ["left", "up", "right"] as const;

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectFilter>("All");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    const term = query.trim().toLowerCase();

    return PROJECTS_DATA.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;

      if (!matchesCategory) return false;
      if (!term) return true;

      const haystack = [
        project.title,
        project.summary,
        project.description,
        project.category,
        ...project.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(term);
    });
  }, [activeCategory, query]);

  const handleOpen = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const resetFilters = () => {
    setActiveCategory("All");
    setQuery("");
  };

  return (
    <section id="projects" className="relative z-10 bg-transparent py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle {...SECTION_COPY.projects} index="01" icon={FolderOpen} />

        <ScrollReveal
          direction="up"
          className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="inline-flex w-fit flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-white/80 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/60">
            {PROJECT_FILTERS.map((category) => {
              const isActive = category === activeCategory;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={cn(
                    "rounded-xl px-3.5 py-2 text-xs font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 sm:text-sm",
                    isActive
                      ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-[0_0_26px_-8px_rgba(99,102,241,0.9)]"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects..."
              aria-label="Search projects"
              className="w-full rounded-full border border-slate-200/80 bg-white/80 py-2.5 pl-10 pr-10 text-sm text-slate-900 shadow-sm outline-none backdrop-blur transition placeholder:text-slate-400 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </ScrollReveal>

        <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          Showing {filteredProjects.length} of {PROJECTS_DATA.length} projects
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              direction={CARD_DIRECTIONS[index % CARD_DIRECTIONS.length]}
              delay={(index % 3) * 80}
              className="h-full"
            >
              <ProjectCard project={project} onOpen={handleOpen} />
            </ScrollReveal>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300/70 bg-white/70 p-10 text-center backdrop-blur-xl dark:border-white/15 dark:bg-slate-950/60">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              No projects match your filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-2 text-sm font-semibold text-white shadow-[0_0_24px_-8px_rgba(99,102,241,0.9)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={handleClose} />
    </section>
  );
}
