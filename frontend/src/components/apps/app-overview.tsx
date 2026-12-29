import Image from "next/image";
import type { ReactElement } from "react";
import { appHref } from "@/content/apps";
import type { AppEntry } from "@/content/apps/types";
import type { Lang } from "@/content/site";
import { SiteHeader } from "../site-header";
import { focusRing } from "../ui";
import { AppFooter } from "./app-footer";

function Screen({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }): ReactElement {
  return (
    <Image
      src={src}
      alt={alt}
      width={390}
      height={844}
      unoptimized
      priority={priority}
      className="h-auto w-full rounded-[1.75rem] border border-line"
    />
  );
}

/** Presentation page of one app: /<slug> and /uk/<slug>. */
export function AppOverview({ app, lang }: { app: AppEntry; lang: Lang }): ReactElement {
  const t = app.copy[lang];
  const asset = (file: string): string => `/apps/${app.slug}/${file}`;
  const stores = [
    { label: "App Store", href: app.stores.appStore },
    { label: "Google Play", href: app.stores.googlePlay },
  ].filter((store) => store.href !== "");

  return (
    <div lang={lang} className="flex min-h-dvh flex-col">
      <SiteHeader lang={lang} switchHref={appHref(app.slug, lang === "en" ? "uk" : "en")} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
        <section className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-20">
          <div className="flex flex-col items-start gap-6">
            <div className="flex items-center gap-4">
              <Image
                src={asset("icon.png")}
                alt=""
                width={64}
                height={64}
                unoptimized
                priority
                className="rounded-2xl"
              />
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight">{app.name}</p>
                <p className="text-[15px] text-muted">{t.status}</p>
              </div>
            </div>
            <h1 className="hero-in font-display text-[2.5rem] leading-[1.02] font-bold tracking-[-0.03em] text-balance sm:text-6xl">
              {t.tagline}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-ink-2">{t.lead}</p>
            {stores.length > 0 && (
              <ul className="flex flex-wrap gap-3">
                {stores.map((store) => (
                  <li key={store.label}>
                    <a
                      href={store.href}
                      className={`inline-flex min-h-12 items-center rounded-xl bg-accent px-6 font-semibold text-on-accent hover:opacity-90 ${focusRing}`}
                    >
                      {store.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="mx-auto w-full max-w-[17.5rem]">
            <Screen src={asset(app.heroImage)} alt={t.heroAlt} priority />
          </div>
        </section>

        <section className="border-t border-line py-12 lg:py-16">
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {t.features.map((feature) => (
              <li key={feature.image} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2 lg:min-h-44">
                  <h2 className="font-display text-xl font-semibold tracking-tight text-balance">{feature.title}</h2>
                  <p className="text-[15px] leading-relaxed text-ink-2">{feature.text}</p>
                </div>
                <div className="mt-auto w-full max-w-[17.5rem]">
                  <Screen src={asset(feature.image)} alt={feature.alt} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">{t.previewNote}</p>
        </section>

        <dl className="grid gap-x-8 gap-y-6 border-t border-line py-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="mt-1 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </main>

      <AppFooter app={app} lang={lang} />
    </div>
  );
}
