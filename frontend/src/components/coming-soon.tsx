import Link from "next/link";
import type { ReactElement } from "react";
import { contacts, copy, type Lang } from "@/content/site";

type ContactLink = { label: string; href: string };

function secondaryLinks(): ContactLink[] {
  const links: ContactLink[] = [
    { label: "Telegram", href: contacts.telegram },
    { label: "LinkedIn", href: contacts.linkedin },
    { label: "GitHub", href: contacts.github },
  ];
  return links.filter((link) => link.href !== "");
}

export function ComingSoon({ lang }: { lang: Lang }): ReactElement {
  const t = copy[lang];
  const year = new Date().getFullYear();

  return (
    <div lang={lang} className="flex min-h-dvh flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href={lang === "en" ? "/" : "/uk"} className="font-display text-lg font-bold tracking-tight">
            boniho<span className="font-mono text-base font-medium text-accent">.dev</span>
          </Link>
          <Link
            href={t.switchHref}
            hrefLang={lang === "en" ? "uk" : "en"}
            aria-label={t.switchLabel}
            className="rounded-full border border-line px-3 py-1.5 font-mono text-xs tracking-widest text-ink-2 transition-colors duration-150 hover:border-ink-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t.switchText}
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-14 px-5 py-14 sm:px-8 sm:py-20">
        <section className="flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{t.eyebrow}</p>
          <h1 className="hero-in max-w-4xl font-display text-[2.75rem] leading-[0.98] font-bold tracking-[-0.035em] sm:text-7xl">
            {t.title}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-2 sm:text-xl">{t.lead}</p>
        </section>

        <section aria-labelledby="now-building" className="flex flex-col gap-4">
          <h2 id="now-building" className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            {t.nowBuilding}
          </h2>
          <ul className="border-t border-line">
            {t.projects.map((project) => (
              <li
                key={project.name}
                className="grid gap-1 border-b border-line py-5 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline sm:gap-8"
              >
                <span className="font-display text-2xl font-semibold tracking-tight">{project.name}</span>
                <span className="text-ink-2">{project.text}</span>
                <span className="font-mono text-xs uppercase tracking-widest text-muted sm:text-right">
                  {project.status}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="contact"
          className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="flex flex-col gap-2">
            <h2 id="contact" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t.contactTitle}
            </h2>
            <p className="text-ink-2">{t.contactText}</p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <a
              href={`mailto:${contacts.email}`}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-accent px-6 font-semibold text-on-accent transition-transform duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {t.emailLabel}
            </a>
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li>
                <a
                  href={`mailto:${contacts.email}`}
                  className="font-medium underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-accent"
                >
                  {contacts.email}
                </a>
              </li>
              {secondaryLinks().map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-accent"
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-5 py-5 font-mono text-xs uppercase tracking-widest text-muted sm:px-8">
          <span>© {year} boniho.dev</span>
          <span>{t.footer}</span>
        </div>
      </footer>
    </div>
  );
}
