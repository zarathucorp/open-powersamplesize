"use client";

import { usePathname } from "next/navigation";
import { HypothesisPictogram } from "@/components/layout/pictogram";
import { navSections } from "@/lib/nav";

export function CalculatorTitle() {
  const pathname = usePathname();
  const section = navSections.find((s) => s.items.some((item) => item.href === pathname));
  const item = section?.items.find((i) => i.href === pathname);
  if (!section || !item) return null;

  return (
    <div className="mb-4 flex items-center gap-4">
      {item.hypothesis && <HypothesisPictogram hypothesis={item.hypothesis} className="w-18" />}
      <h1 className="text-2xl leading-[1.3] font-bold">
        {section.title}: {item.name}
      </h1>
    </div>
  );
}
