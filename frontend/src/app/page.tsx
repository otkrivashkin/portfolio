import type { Metadata } from "next";
import type { ReactElement } from "react";
import { ComingSoon } from "@/components/coming-soon";
import { copy } from "@/content/site";

export const metadata: Metadata = {
  title: copy.en.htmlTitle,
  description: copy.en.description,
  alternates: { canonical: "/", languages: { en: "/", uk: "/uk" } },
  openGraph: { title: copy.en.htmlTitle, description: copy.en.description, url: "/", locale: "en_US" },
};

export default function Home(): ReactElement {
  return <ComingSoon lang="en" />;
}
