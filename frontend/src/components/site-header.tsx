import Link from "next/link";
import type { ReactElement } from "react";
import { copy, type Lang } from "@/content/site";
import { focusRing } from "./ui";

/** Wordmark and language switch. `switchHref` is this page in the other language. */
export function SiteHeader({ lang, switchHref }: { lang: Lang; switchHref: string }): ReactElement {
  const t = copy[lang];
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link
          href={lang === "en" ? "/" : "/uk"}
          className={`font-display text-lg font-bold tracking-tight ${focusRing}`}
        >
          boniho<span className="font-mono text-base font-medium text-accent">.dev</span>
        </Link>
        <Link
          href={switchHref}
          hrefLang={lang === "en" ? "uk" : "en"}
          aria-label={t.switchLabel}
          className={`rounded-full border border-line px-3 py-1.5 font-mono text-xs tracking-widest text-ink-2 transition-colors duration-150 hover:border-ink-2 hover:text-ink ${focusRing}`}
        >
          {t.switchText}
        </Link>
      </div>
    </header>
  );
}
