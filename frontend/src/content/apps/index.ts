import type { Lang } from "@/content/site";
import { plated } from "./plated";
import { appPages, type AppEntry, type AppPageKey } from "./types";

/** To add an app: create its content file, add it here, put images in public/apps/<slug>/. */
export const apps: AppEntry[] = [plated];

export function findApp(slug: string): AppEntry | undefined {
  return apps.find((app) => app.slug === slug);
}

export function findPage(value: string): AppPageKey | undefined {
  return appPages.find((page) => page === value);
}

export function appHref(slug: string, lang: Lang, page?: AppPageKey): string {
  const base = `${lang === "uk" ? "/uk" : ""}/${slug}`;
  return page === undefined ? base : `${base}/${page}`;
}

/** Interface words shared by all app pages. */
export const appUi: Record<Lang, { nav: Record<AppPageKey, string>; navLabel: string; updated: string }> = {
  en: {
    nav: { privacy: "Privacy policy", terms: "Terms of use", "delete-account": "Delete account", support: "Support" },
    navLabel: "Help and policies",
    updated: "Updated",
  },
  uk: {
    nav: {
      privacy: "Політика конфіденційності",
      terms: "Умови користування",
      "delete-account": "Видалення акаунта",
      support: "Підтримка",
    },
    navLabel: "Допомога та правила",
    updated: "Оновлено",
  },
};
