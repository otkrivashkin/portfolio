import Link from "next/link";
import type { ReactElement } from "react";
import { appHref, appUi } from "@/content/apps";
import type { AppEntry, AppPageKey } from "@/content/apps/types";
import type { Lang } from "@/content/site";
import { SiteHeader } from "../site-header";
import { focusRing } from "../ui";
import { AppFooter } from "./app-footer";
import { RichText } from "./rich-text";

/** Text page of one app: privacy, terms, account deletion or support. */
export function AppDocPage({ app, lang, page }: { app: AppEntry; lang: Lang; page: AppPageKey }): ReactElement {
  const doc = app.copy[lang].pages[page];
  const ui = appUi[lang];
  const updated = new Intl.DateTimeFormat(lang === "uk" ? "uk-UA" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(app.updated));

  return (
    <div lang={lang} className="flex min-h-dvh flex-col">
      <SiteHeader lang={lang} switchHref={appHref(app.slug, lang === "en" ? "uk" : "en", page)} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 lg:py-16">
        <article className="max-w-2xl">
          <Link
            href={appHref(app.slug, lang)}
            className={`text-[15px] font-medium text-accent hover:underline ${focusRing}`}
          >
            ← {app.name}
          </Link>
          <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-balance sm:text-[2.75rem] sm:leading-[1.1]">
            {doc.title}
          </h1>
          {page !== "support" && (
            <p className="mt-3 text-[15px] text-muted">
              {ui.updated}: <time dateTime={app.updated}>{updated}</time>
            </p>
          )}
          {doc.intro !== undefined && (
            <p className="mt-6 text-lg leading-relaxed text-ink-2">
              <RichText app={app} lang={lang} text={doc.intro} />
            </p>
          )}
          {doc.blocks.map((block, index) => {
            const List = block.ordered === true ? "ol" : "ul";
            return (
              <section key={index} className="mt-9 flex flex-col gap-3 leading-relaxed text-ink-2">
                {block.heading !== undefined && (
                  <h2 className="font-display text-xl font-semibold tracking-tight text-ink">{block.heading}</h2>
                )}
                {block.list !== undefined && (
                  <List
                    className={`flex flex-col gap-2.5 pl-5 marker:text-muted ${block.ordered === true ? "list-decimal" : "list-disc"}`}
                  >
                    {block.list.map((item) => (
                      <li key={item}>
                        <RichText app={app} lang={lang} text={item} />
                      </li>
                    ))}
                  </List>
                )}
                {block.text?.map((paragraph) => (
                  <p key={paragraph}>
                    <RichText app={app} lang={lang} text={paragraph} />
                  </p>
                ))}
              </section>
            );
          })}
        </article>
      </main>

      <AppFooter app={app} lang={lang} />
    </div>
  );
}
