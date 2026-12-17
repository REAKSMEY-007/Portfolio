import {
  ArrowUpRight,
  GitBranch,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "../../constants/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();
  const { name, tagline, email, phone, location, githubUrl } =
    DEVELOPER_PROFILE;

  return (
    <footer className="relative z-10 border-t border-slate-200 bg-transparent dark:border-white/10">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-coral/70 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto]">
          <div className="space-y-3">
            <a
              href="#home"
              className="font-display text-lg font-black uppercase tracking-tight text-ink dark:text-paper"
            >
              {name}
              <span className="text-coral">.</span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {tagline}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Graphic design portfolio built with React, TypeScript, Vite &amp; Tailwind CSS.
            </p>
          </div>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300">
              Quick contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 text-slate-600 transition hover:text-coral dark:text-slate-300 dark:hover:text-lime"
                >
                  <Mail className="h-4 w-4" />
                  {email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex items-center gap-2 text-slate-600 transition hover:text-coral dark:text-slate-300 dark:hover:text-lime"
                >
                  <Phone className="h-4 w-4" />
                  {phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <MapPin className="h-4 w-4" />
                {location}
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-lime/80 px-5 py-2.5 text-sm font-black text-ink shadow-[3px_3px_0_rgba(23,19,15,0.16)] backdrop-blur transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral dark:border-lime/40 dark:bg-lime/15 dark:text-lime dark:shadow-none"
            >
              <GitBranch className="h-4 w-4" />
              View GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#home"
              className="text-sm font-medium text-slate-600 transition hover:text-coral dark:text-slate-300 dark:hover:text-lime"
            >
              Back to top
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-300 sm:flex-row">
          <p>
            © {year} {name}. All rights reserved.
          </p>
          <p>Branding · Social Media · Print · Motion</p>
        </div>
      </div>
    </footer>
  );
}
