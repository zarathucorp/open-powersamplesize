import { DescriptionSection } from "@/components/calculator/DescriptionSection";
import { translateDescription } from "@/lib/description";
import type { LangProps } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import Calculator from "./calculator";
import { description } from "./description";

export const generateMetadata = pageMetadata("/calculator/compare-2-proportions/non-inferiority-superiority");

export default async function Page({ params }: LangProps) {
  const { lang } = await params;

  return (
    <Calculator>
      <DescriptionSection {...translateDescription(description, lang)} />
    </Calculator>
  );
}
