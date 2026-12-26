"use client";

import { useLang, usePagePath } from "@/components/lang-provider";
import { HypothesisPictogram } from "@/components/layout/pictogram";
import { findNavItem } from "@/lib/nav";

export function CalculatorTitle() {
  const { t } = useLang();
  const found = findNavItem(usePagePath());
  if (!found) return null;
  const { section, item } = found;

  return (
    <div className="mb-4 flex items-center gap-4">
      {item.hypothesis && <HypothesisPictogram hypothesis={item.hypothesis} className="w-18" />}
      <h1 className="text-2xl leading-[1.3] font-bold">
        {t(section.title)}: {t(item.name)}
      </h1>
    </div>
  );
}
