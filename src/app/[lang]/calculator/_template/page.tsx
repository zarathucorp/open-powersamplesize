import { DescriptionSection } from "@/components/calculator/DescriptionSection";
import { translateDescription } from "@/lib/description";
import type { LangProps } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import Calculator from "./calculator";
import { description } from "./description";

// TODO: src/lib/nav.ts에 추가한 주소로 바꾸세요.
export const generateMetadata = pageMetadata("/calculator/section/name");

export default async function Page({ params }: LangProps) {
  const { lang } = await params;

  return (
    <Calculator>
      <DescriptionSection {...translateDescription(description, lang)} />
    </Calculator>
  );
}
