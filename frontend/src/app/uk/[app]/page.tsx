import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactElement } from "react";
import { AppOverview } from "@/components/apps/app-overview";
import { appMetadata } from "@/components/apps/metadata";
import { apps, findApp } from "@/content/apps";

type Props = { params: Promise<{ app: string }> };

export const dynamicParams = false;

export function generateStaticParams(): { app: string }[] {
  return apps.map((app) => ({ app: app.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return appMetadata("uk", (await params).app);
}

export default async function AppPageUk({ params }: Props): Promise<ReactElement> {
  const app = findApp((await params).app);
  if (app === undefined) notFound();
  return <AppOverview app={app} lang="uk" />;
}
