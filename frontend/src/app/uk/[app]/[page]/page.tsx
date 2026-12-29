import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactElement } from "react";
import { AppDocPage } from "@/components/apps/app-doc-page";
import { appMetadata } from "@/components/apps/metadata";
import { apps, findApp, findPage } from "@/content/apps";
import { appPages } from "@/content/apps/types";

type Props = { params: Promise<{ app: string; page: string }> };

export const dynamicParams = false;

export function generateStaticParams(): { app: string; page: string }[] {
  return apps.flatMap((app) => appPages.map((page) => ({ app: app.slug, page })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { app, page } = await params;
  return appMetadata("uk", app, page);
}

export default async function AppSubPageUk({ params }: Props): Promise<ReactElement> {
  const { app: slug, page: pageSlug } = await params;
  const app = findApp(slug);
  const page = findPage(pageSlug);
  if (app === undefined || page === undefined) notFound();
  return <AppDocPage app={app} lang="uk" page={page} />;
}
