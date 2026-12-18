import {
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ChevronLeft, ChevronRight, FolderOpen, Search, X } from "lucide-react";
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
const PROJECTS_PER_PAGE = 8;

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectFilter>("All");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, query]);

  const filteredProjects = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();

    return PROJECTS_DATA.filter((project) => {
      const matchesCategory =
        activeCategory === "All" ||
        project.category === activeCategory ||
        project.tags.includes(activeCategory);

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
  }, [activeCategory, deferredQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PROJECTS_PER_PAGE;
  const endIndex = Math.min(startIndex + PROJECTS_PER_PAGE, filteredProjects.length);
  const visibleProjects = filteredProjects.slice(startIndex, endIndex);

  const handleOpen = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const resetFilters = () => {
    setActiveCategory("All");
    setQuery("");
    setCurrentPage(1);
  };

  return (
    <section id="projects" className="relative z-10 bg-transparent py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle {...SECTION_COPY.projects} index="01" icon={FolderOpen} />

        <ScrollReveal
          direction="up"
          className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div
            className="design-panel -mx-2 flex gap-1.5 overflow-x-auto rounded-2xl p-1.5 backdrop-blur-xl sm:mx-0 sm:w-fit sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filter projects by category"
          >
            {PROJECT_FILTERS.map((category) => {
              const isActive = category === activeCategory;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={cn(
                    "shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 sm:text-sm",
                    isActive
                      ? "border-2 border-ink bg-lime font-black text-ink shadow-[2px_2px_0_rgba(23,19,15,0.18)] dark:border-paper/20 dark:text-ink"
                      : "text-slate-600 hover:bg-coral/10 hover:text-coral dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-lime",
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
              className="design-panel w-full rounded-full py-2.5 pl-10 pr-10 text-sm text-ink outline-none backdrop-blur transition placeholder:text-slate-400 focus:border-coral/60 dark:text-paper"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </ScrollReveal>

        <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          Showing {filteredProjects.length === 0 ? 0 : startIndex + 1}–{endIndex}{" "}
          of {filteredProjects.length} matching projects ({PROJECTS_DATA.length}{" "}
          total)
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {visibleProjects.map((project, index) =>
            activeCategory === "All" && !query.trim() ? (
              <ScrollReveal
                key={`${safePage}-${project.id}`}
                direction={CARD_DIRECTIONS[index % CARD_DIRECTIONS.length]}
                delay={(index % 4) * 60}
                once
                className="h-full"
              >
                <ProjectCard project={project} onOpen={handleOpen} />
              </ScrollReveal>
            ) : (
              <div
                key={`${safePage}-${project.id}`}
                className="h-full animate-fade-in"
              >
                <ProjectCard project={project} onOpen={handleOpen} />
              </div>
            ),
          )}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Project pagination"
            className="mt-10 flex w-full flex-col items-center gap-3"
          >
            <p className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 sm:block">
              Page {safePage} of {totalPages}
            </p>
            <div className="design-panel flex w-full items-center justify-between gap-2 rounded-2xl p-2 backdrop-blur-xl sm:w-auto sm:justify-center">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={safePage === 1}
                aria-label="Previous page"
                className="inline-flex min-h-11 items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-coral/10 hover:text-coral disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-lime sm:px-3"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="sm:hidden">Prev</span>
                <span className="hidden sm:inline">Previous</span>
              </button>

              <span className="px-2 text-center text-xs font-bold text-slate-600 dark:text-slate-300 sm:hidden">
                {safePage} / {totalPages}
              </span>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    aria-current={page === safePage ? "page" : undefined}
                    className={cn(
                      "hidden h-9 w-9 items-center justify-center rounded-xl text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral sm:inline-flex",
                      page === safePage
                        ? "border-2 border-ink bg-lime text-ink shadow-[2px_2px_0_rgba(23,19,15,0.18)] dark:border-paper/20"
                        : "text-slate-600 hover:bg-coral/10 hover:text-coral dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-lime",
                    )}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={safePage === totalPages}
                aria-label="Next page"
                className="inline-flex min-h-11 items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-coral/10 hover:text-coral disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-lime sm:px-3"
              >
                <span className="sm:hidden">Next</span>
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </nav>
        )}

        {filteredProjects.length === 0 && (
          <div className="design-panel mt-10 rounded-[1.5rem] border-dashed p-10 text-center backdrop-blur-xl">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              No projects match your filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-full border-2 border-ink bg-coral px-5 py-2 text-sm font-black text-ink shadow-[3px_3px_0_rgba(23,19,15,0.18)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral dark:border-coral/70 dark:shadow-[3px_3px_0_rgba(255,92,53,0.28)]"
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
