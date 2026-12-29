import type { Metadata } from "next";
import { appHref, findApp, findPage } from "@/content/apps";
import type { Lang } from "@/content/site";

/** Title, description, language links and link preview of an app page. */
export function appMetadata(lang: Lang, slug: string, pageSlug?: string): Metadata {
  const app = findApp(slug);
  if (app === undefined) return {};
  const page = pageSlug === undefined ? undefined : findPage(pageSlug);
  const t = app.copy[lang];
  const title = page === undefined ? `${app.name}: ${t.tagline}` : t.pages[page].title;
  const description = page === undefined ? t.description : t.pages[page].description;
  const url = appHref(app.slug, lang, page);
  const images = [{ url: `/apps/${app.slug}/icon.png`, width: 512, height: 512, alt: app.name }];
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: appHref(app.slug, "en", page), uk: appHref(app.slug, "uk", page) },
    },
    openGraph: { title, description, url, images, locale: lang === "uk" ? "uk_UA" : "en_US" },
    twitter: { card: "summary", title, description, images },
  };
}
