import { DocsPage } from "@/components/docs/DocsPage";
import type { LangProps } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { content } from "./content";

export const generateMetadata = pageMetadata("/docs/introduction");

export default async function Page({ params }: LangProps) {
  const { lang } = await params;
  return <DocsPage {...content[lang]} />;
}
