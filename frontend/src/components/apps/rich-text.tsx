import Link from "next/link";
import type { ReactElement } from "react";
import { appHref, findPage } from "@/content/apps";
import type { AppEntry } from "@/content/apps/types";
import type { Lang } from "@/content/site";
import { textLink } from "../ui";

/** Renders **bold**, {email} and {page} links; the syntax is described in content/apps/types.ts. */
export function RichText({ app, lang, text }: { app: AppEntry; lang: Lang; text: string }): ReactElement {
  const parts = text.split(/(\*\*[^*]+\*\*|\{[a-z-]+\})/);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part === "{email}") {
          return (
            <a key={index} href={`mailto:${app.supportEmail}`} className={textLink}>
              {app.supportEmail}
            </a>
          );
        }
        const page = part.startsWith("{") ? findPage(part.slice(1, -1)) : undefined;
        if (page !== undefined) {
          return (
            <Link key={index} href={appHref(app.slug, lang, page)} className={textLink}>
              {app.copy[lang].pages[page].title}
            </Link>
          );
        }
        return part;
      })}
    </>
  );
}
