import { useEffect, useState } from "react";
import { Download, GitBranch, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { DEVELOPER_PROFILE, NAV_LINKS } from "../../constants/portfolioData";
import { type Theme } from "../../hooks/useTheme";
import { cn } from "../../utils/cn";

type NavbarProps = {
  theme: Theme;
  toggleTheme: () => void;
};

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [photoFailed, setPhotoFailed] = useState(false);

  const [firstName, ...rest] = DEVELOPER_PROFILE.name.split(" ");
  const lastName = rest.join(" ");
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`;
  const { avatar } = DEVELOPER_PROFILE;

  useEffect(() => {
    const handleScroll = () => {
      const current = [...NAV_LINKS].reverse().find((link) => {
        const section = document.querySelector<HTMLElement>(link.href);
        return section ? section.getBoundingClientRect().top <= 160 : false;
      });

      setActiveHref(current?.href ?? "#home");
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const handleDesktop = () => {
      if (desktopQuery.matches) setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleDesktop);
    };
  }, [isOpen]);

  return (
    <>
      <header className="design-panel fixed left-1/2 top-4 z-50 w-[95%] max-w-4xl -translate-x-1/2 rounded-[1.25rem] px-6 py-3 backdrop-blur-xl dark:rounded-[1.25rem]">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-2"
        >
          <a
            href="#home"
            className="group flex items-center gap-2 rounded-full py-1.5 pl-1 pr-2"
          >
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-ink bg-coral text-[11px] font-black text-ink shadow-[2px_2px_0_rgba(23,19,15,0.2)] dark:border-coral/70">
              {photoFailed ? (
                initials
              ) : (
                <img
                  src={avatar}
                  alt={`Portrait of ${DEVELOPER_PROFILE.name}`}
                  loading="eager"
                  decoding="async"
                  onError={() => setPhotoFailed(true)}
                  className="h-full w-full object-cover object-[center_30%]"
                />
              )}
            </span>
            <span className="hidden font-display text-sm font-black uppercase tracking-tight text-ink transition group-hover:text-coral dark:text-paper sm:block">
              {firstName}
              <span className="text-coral">.</span>
              {lastName}
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-ink dark:text-paper"
                      : "text-slate-600 hover:text-coral dark:text-slate-400 dark:hover:text-lime",
                  )}
                >
                  {isActive && (
                    <span className="absolute inset-0 -z-10 rounded-full border-2 border-ink bg-lime/80 shadow-[2px_2px_0_rgba(23,19,15,0.18)] dark:border-paper/20 dark:bg-lime/20" />
                  )}
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={DEVELOPER_PROFILE.resumeUrl}
              download
              className="hidden items-center gap-2 rounded-full border-2 border-ink bg-coral px-4 py-2 text-sm font-black text-ink shadow-[3px_3px_0_rgba(23,19,15,0.18)] dark:border-coral/70 dark:shadow-[3px_3px_0_rgba(255,92,53,0.28)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral sm:inline-flex"
            >
              <Download className="h-4 w-4" />
              CV
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink/20 bg-white/80 text-ink transition hover:border-coral/60 hover:text-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:text-white"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink/20 bg-white/80 text-ink transition hover:border-coral/60 hover:text-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:text-white md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            role="presentation"
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 animate-fade-in bg-slate-950/70 backdrop-blur-sm"
          />

          <aside
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute inset-y-0 right-0 flex w-80 max-w-[86vw] animate-slide-in flex-col border-l border-slate-900/10 bg-white/90 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90"
          >
            <div className="flex items-center justify-between border-b border-slate-900/10 px-5 py-4 dark:border-white/10">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/10 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1 p-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm font-medium transition",
                      isActive
                        ? "border-2 border-ink bg-lime/70 font-bold text-ink dark:border-paper/20 dark:text-ink"
                        : "text-slate-700 hover:bg-coral/10 hover:text-coral dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-lime",
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="space-y-2 border-t border-slate-900/10 p-4 dark:border-white/10">
              <a
                href={DEVELOPER_PROFILE.resumeUrl}
                download
                className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-coral px-4 py-3 text-sm font-black text-ink shadow-[3px_3px_0_rgba(23,19,15,0.18)] transition hover:-translate-y-0.5 dark:border-coral/70 dark:shadow-[3px_3px_0_rgba(255,92,53,0.28)]"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
                Switch to {theme === "dark" ? "light" : "dark"} mode
              </button>
              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              >
                <GitBranch className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={`mailto:${DEVELOPER_PROFILE.email}`}
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              >
                <Mail className="h-4 w-4" />
                Email me
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
