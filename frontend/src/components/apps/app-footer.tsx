import Link from "next/link";
import type { ReactElement } from "react";
import { appHref, appUi } from "@/content/apps";
import { appPages, type AppEntry } from "@/content/apps/types";
import type { Lang } from "@/content/site";
import { textLink } from "../ui";

export function AppFooter({ app, lang }: { app: AppEntry; lang: Lang }): ReactElement {
  const ui = appUi[lang];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:px-8 lg:flex-row lg:items-baseline lg:justify-between">
        <nav aria-label={ui.navLabel}>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[15px]">
            {appPages.map((page) => (
              <li key={page}>
                <Link href={appHref(app.slug, lang, page)} className={textLink}>
                  {ui.nav[page]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          © {new Date().getFullYear()} boniho.dev
        </span>
      </div>
    </footer>
  );
}
