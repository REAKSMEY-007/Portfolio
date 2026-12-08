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
      <header className="fixed left-1/2 top-4 z-50 w-[95%] max-w-4xl -translate-x-1/2 rounded-full border border-slate-200/80 bg-white/85 px-6 py-3 shadow-2xl shadow-slate-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/80 dark:shadow-black/40">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-2"
        >
          <a
            href="#home"
            className="group flex items-center gap-2 rounded-full py-1.5 pl-1 pr-2"
          >
            <span className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/40 bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-[11px] font-bold text-white shadow-[0_0_22px_-4px_rgba(99,102,241,0.9)] dark:border-white/10">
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
            <span className="hidden text-sm font-semibold tracking-tight text-slate-900 transition group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300 sm:block">
              {firstName}
              <span className="text-indigo-500 dark:text-indigo-400">.</span>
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
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
                  )}
                >
                  {isActive && (
                    <span className="absolute inset-0 -z-10 rounded-full border border-indigo-500/20 bg-indigo-500/10 shadow-[0_0_24px_-6px_rgba(99,102,241,0.9)] dark:border-indigo-400/20" />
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
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_28px_-8px_rgba(99,102,241,0.9)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 sm:inline-flex"
            >
              <Download className="h-4 w-4" />
              CV
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/85 text-slate-600 transition hover:border-indigo-500/30 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:text-white"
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/85 text-slate-600 transition hover:border-indigo-500/30 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:text-white md:hidden"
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
                        ? "border border-indigo-500/20 bg-indigo-500/10 text-indigo-700 dark:text-indigo-200"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white",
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
                className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:brightness-110"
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
