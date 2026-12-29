import type { Lang } from "@/content/site";

/** Sub-pages every app has. The stores ask for links to them. */
export const appPages = ["privacy", "terms", "delete-account", "support"] as const;
export type AppPageKey = (typeof appPages)[number];

/**
 * One block of a text page. Inside any string:
 * **bold**, {email} = support address, {privacy} {terms} {delete-account} {support} = link to that page.
 */
export type Block = {
  heading?: string;
  text?: string[];
  list?: string[];
  ordered?: boolean;
};

export type AppDoc = {
  title: string;
  description: string;
  intro?: string;
  blocks: Block[];
};

export type AppFeature = {
  title: string;
  text: string;
  /** File in public/apps/<slug>/ and its alt text. */
  image: string;
  alt: string;
};

export type AppCopy = {
  tagline: string;
  description: string;
  status: string;
  lead: string;
  /** File in public/apps/<slug>/, in this language. */
  heroImage: string;
  heroAlt: string;
  previewNote: string;
  features: AppFeature[];
  facts: { label: string; value: string }[];
  pages: Record<AppPageKey, AppDoc>;
};

export type AppEntry = {
  slug: string;
  name: string;
  supportEmail: string;
  /** Date of the last change to the privacy policy, terms or deletion page (YYYY-MM-DD). */
  updated: string;
  /** Store links; a button appears once the value is not empty. */
  stores: { appStore: string; googlePlay: string };
  copy: Record<Lang, AppCopy>;
};
