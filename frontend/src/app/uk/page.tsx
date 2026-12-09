import type { Metadata } from "next";
import type { ReactElement } from "react";
import { ComingSoon } from "@/components/coming-soon";
import { copy } from "@/content/site";

export const metadata: Metadata = {
  title: copy.uk.htmlTitle,
  description: copy.uk.description,
  alternates: { canonical: "/uk", languages: { en: "/", uk: "/uk" } },
  openGraph: { title: copy.uk.htmlTitle, description: copy.uk.description, url: "/uk", locale: "uk_UA" },
};

export default function HomeUk(): ReactElement {
  return <ComingSoon lang="uk" />;
}
