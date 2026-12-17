import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  GitBranch,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import {
  DEVELOPER_PROFILE,
  SECTION_COPY,
} from "../../constants/portfolioData";
import type {
  ContactFormStatus,
  ContactMethod,
} from "../../types/portfolio";
import { cn } from "../../utils/cn";
import ScrollReveal from "../ui/ScrollReveal";
import SectionTitle from "../ui/SectionTitle";
import SpotlightCard from "../ui/SpotlightCard";

const FIELD_CLASSES =
  "mt-1.5 w-full rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none backdrop-blur transition placeholder:text-slate-400 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500";

export default function Contact() {
  const { email, phone, location, githubUrl } = DEVELOPER_PROFILE;
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as
    | string
    | undefined;
  const formspreeId = import.meta.env.VITE_FORMSPREE_FORM_ID as
    | string
    | undefined;
  const isConfigured = Boolean(web3FormsKey || formspreeId);

  const methods: ContactMethod[] = [
    {
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      icon: Mail,
      copyValue: email,
    },
    {
      label: "Phone",
      value: phone,
      href: `tel:${phone.replace(/[^\d+]/g, "")}`,
      icon: Phone,
      copyValue: phone,
    },
    {
      label: "Location",
      value: location,
      icon: MapPin,
    },
    {
      label: "GitHub",
      value: githubUrl.replace(/^https?:\/\//, ""),
      href: githubUrl,
      icon: GitBranch,
      external: true,
    },
  ];

  async function copyText(value: string) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  async function handleCopy(value: string, field: string) {
    try {
      await copyText(value);
      setCopiedField(field);

      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }

      copyTimeoutRef.current = window.setTimeout(
        () => setCopiedField(null),
        1800,
      );
    } catch {
      setCopiedField(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData);
    const name = String(payload.name ?? "");
    const senderEmail = String(payload.email ?? "");
    const message = String(payload.message ?? "");
    const subject =
      String(payload.subject ?? "") || `Portfolio enquiry from ${name}`;

    const endpoint = web3FormsKey
      ? "https://api.web3forms.com/submit"
      : formspreeId
        ? `https://formspree.io/f/${formspreeId}`
        : null;

    if (!endpoint) {
      const mailSubject = encodeURIComponent(subject);
      const mailBody = encodeURIComponent(
        `${message}\n\nFrom: ${name} (${senderEmail})`,
      );

      window.location.href = `mailto:${email}?subject=${mailSubject}&body=${mailBody}`;
      setStatus("success");
      setFeedback(
        "Your email app should open to finish sending. You can also email me directly.",
      );
      form.reset();
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const body = web3FormsKey
      ? { access_key: web3FormsKey, ...payload, subject }
      : { ...payload, subject, _subject: subject };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setFeedback("Thanks for reaching out. I'll reply within a couple of days.");
      form.reset();
    } catch {
      setStatus("error");
      setFeedback(
        "Something went wrong. Please try again or email me directly.",
      );
    }
  }

  return (
    <section id="contact" className="relative z-10 bg-transparent py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle {...SECTION_COPY.contact} index="04" icon={Send} />

        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/80 shadow-2xl shadow-slate-900/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/60 dark:shadow-black/40">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-3xl"
          />

          {copiedField && (
            <div
              role="status"
              aria-live="polite"
              className="absolute right-5 top-5 z-20 inline-flex animate-fade-in items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-700 shadow-lg backdrop-blur-xl dark:text-emerald-200"
            >
              <Check className="h-3.5 w-3.5" />
              Copied!
            </div>
          )}

          <div className="relative grid lg:grid-cols-[0.9fr_1.1fr]">
            <ScrollReveal
              direction="left"
              className="space-y-6 border-b border-slate-200/80 p-6 sm:p-8 lg:border-b-0 lg:border-r dark:border-white/10"
            >
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                  Direct contact
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  One click to copy, or reach out through the form.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {methods.map((method) => {
                  const Icon = method.icon;
                  const copyValue = method.copyValue;

                  const content = (
                    <>
                       <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 transition-transform duration-300 group-hover:scale-110 dark:text-indigo-300">
                         <Icon className="h-4 w-4" />
                       </span>
                       <span className="min-w-0 flex-1">
                         <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                           {method.label}
                         </span>
                         <span className="mt-0.5 block break-words text-sm font-semibold text-slate-900 dark:text-slate-100">

                          {method.value}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <SpotlightCard
                      key={method.label}
                      glow="99, 102, 241"
                      className="rounded-2xl"
                      contentClassName="flex items-center gap-3 p-3.5"
                    >
                      {method.href ? (
                        <a
                          href={method.href}
                          target={method.external ? "_blank" : undefined}
                          rel={method.external ? "noreferrer" : undefined}
                          className="flex min-w-0 flex-1 items-center gap-3"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          {content}
                        </div>
                      )}

                      {copyValue && (
                        <button
                          type="button"
                          onClick={() => handleCopy(copyValue, method.label)}
                          aria-label={`Copy ${method.label}`}
                          className={cn(
                             "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200/80 text-slate-500 transition hover:border-emerald-500/30 hover:text-emerald-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-emerald-300",
                             copiedField === method.label &&
                               "border-emerald-500/30 text-emerald-600 dark:text-emerald-300",

                          )}
                        >
                          {copiedField === method.label ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}

                      {method.href && (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-300" />
                      )}
                    </SpotlightCard>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm">
                <p className="flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Currently available
                </p>
                <p className="mt-1 leading-relaxed text-emerald-700/80 dark:text-emerald-200/80">
                  {DEVELOPER_PROFILE.availability}. Typical response time is
                  under 24 hours.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={120}
              className="p-6 sm:p-8"
            >
              <div className="mb-6">
                <h3 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                  Send a message
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Tell me about the role, project, or idea you have in mind.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-slate-700 dark:text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Jane Doe"
                      className={FIELD_CLASSES}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-slate-700 dark:text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="jane@example.com"
                      className={FIELD_CLASSES}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Project enquiry"
                    className={FIELD_CLASSES}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    minLength={10}
                    placeholder="Tell me about your project..."
                    className={cn(FIELD_CLASSES, "resize-y")}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_-14px_rgba(99,102,241,1)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send message
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:border-indigo-400/40 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  Email me directly
                </a>

                {feedback && (
                  <p
                    role="status"
                    className={cn(
                      "flex items-start gap-2 text-sm",
                      status === "error"
                        ? "text-rose-600 dark:text-rose-400"
                        : "text-emerald-600 dark:text-emerald-400",
                    )}
                  >
                    {status === "error" ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    {feedback}
                  </p>
                )}

                {!isConfigured && (
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    No form endpoint is configured yet, so submissions open your
                    email client. Add VITE_WEB3FORMS_ACCESS_KEY or
                    VITE_FORMSPREE_FORM_ID to enable direct sending.
                  </p>
                )}
              </form>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
