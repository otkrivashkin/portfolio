import Link from "next/link";
import type { ReactElement } from "react";
import { contacts, copy, type Lang } from "@/content/site";

type ContactLink = { label: string; href: string; external: boolean };

function contactLinks(): ContactLink[] {
  const links: ContactLink[] = [
    { label: contacts.email, href: `mailto:${contacts.email}`, external: false },
    { label: "Telegram ↗", href: contacts.telegram, external: true },
    { label: "LinkedIn ↗", href: contacts.linkedin, external: true },
    { label: "GitHub ↗", href: contacts.github, external: true },
  ];
  return links.filter((link) => link.href !== "" && link.href !== "mailto:");
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const textLink = `font-medium underline decoration-line underline-offset-4 transition-colors duration-150 hover:decoration-accent ${focusRing}`;

/**
 * One-screen coming-soon page. On desktop (lg and up) everything fits the viewport:
 * pitch and contact on the left, current projects on the right. Sizes scale with the
 * viewport height, so short laptop screens fit too. Phones stack and scroll normally.
 */
export function ComingSoon({ lang }: { lang: Lang }): ReactElement {
  const t = copy[lang];
  const year = new Date().getFullYear();

  return (
    <div lang={lang} className="flex min-h-dvh flex-col">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <Link
            href={lang === "en" ? "/" : "/uk"}
            className={`font-display text-lg font-bold tracking-tight ${focusRing}`}
          >
            boniho<span className="font-mono text-base font-medium text-accent">.dev</span>
          </Link>
          <Link
            href={t.switchHref}
            hrefLang={lang === "en" ? "uk" : "en"}
            aria-label={t.switchLabel}
            className={`rounded-full border border-line px-3 py-1.5 font-mono text-xs tracking-widest text-ink-2 transition-colors duration-150 hover:border-ink-2 hover:text-ink ${focusRing}`}
          >
            {t.switchText}
          </Link>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 content-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-[clamp(1.5rem,5vh,4rem)]">
        <section className="flex flex-col gap-[clamp(1rem,2.6vh,1.75rem)]">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{t.eyebrow}</p>
          <h1 className="hero-in font-display text-[2.75rem] leading-[0.98] font-bold tracking-[-0.035em] sm:text-6xl lg:text-[clamp(3rem,min(5vw,8.5vh),5rem)]">
            {t.title}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-ink-2 lg:text-[clamp(1.0625rem,2.2vh,1.25rem)]">
            {t.lead}
          </p>

          <section aria-labelledby="contact" className="mt-[clamp(0.25rem,1.5vh,1rem)] flex flex-col gap-4">
            <p className="text-ink-2">
              <span id="contact" className="font-display text-lg font-semibold text-ink">
                {t.contactTitle}
              </span>{" "}
              {t.contactText}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <a
                href={`mailto:${contacts.email}`}
                className={`inline-flex min-h-12 items-center justify-center rounded-xl bg-accent px-6 font-semibold text-on-accent transition-transform duration-150 hover:opacity-90 active:scale-[0.98] ${focusRing}`}
              >
                {t.emailLabel}
              </a>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {contactLinks().map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={textLink}
                      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </section>

        <section aria-labelledby="now-building" className="flex flex-col gap-3">
          <h2 id="now-building" className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            {t.nowBuilding}
          </h2>
          <ul className="border-t border-line">
            {t.projects.map((project) => (
              <li key={project.name} className="border-b border-line py-[clamp(0.875rem,2.2vh,1.25rem)]">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="font-display text-2xl font-semibold tracking-tight">{project.name}</span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    {project.status}
                  </span>
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{project.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-3.5 font-mono text-xs uppercase tracking-widest text-muted sm:px-8">
          <span>© {year} boniho.dev</span>
          <span>{t.footer}</span>
        </div>
      </footer>
    </div>
  );
}
