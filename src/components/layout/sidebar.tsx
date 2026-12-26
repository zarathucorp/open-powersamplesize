"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLang, usePagePath } from "@/components/lang-provider";
import { HypothesisPictogram } from "@/components/layout/pictogram";
import { navSections } from "@/lib/nav";

export function Sidebar() {
  const { lang, t } = useLang();
  const path = usePagePath();

  return (
    <div className="sticky top-6 max-h-[calc(100dvh-2.5rem)] overflow-y-auto">
      {navSections.map((section) => (
        <section key={section.title} className="mb-4">
          <h2 className="mb-1 px-6 text-sm font-bold text-muted-foreground">{t(section.title)}</h2>
          {section.items.map((item) => (
            <Link
              key={item.href}
              href={`/${lang}${item.href}/`}
              aria-current={path === item.href ? "page" : undefined}
              className="flex items-center gap-2.5 px-6 py-[0.3rem] leading-snug hover:bg-card aria-[current]:bg-accent aria-[current]:font-bold aria-[current]:text-accent-foreground"
            >
              {item.hypothesis && <HypothesisPictogram hypothesis={item.hypothesis} className="w-[1.875rem]" />}
              {t(item.name)}
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}

/** 좁은 화면의 메뉴 */
export function NavSelect() {
  const { lang, t } = useLang();
  const path = usePagePath();
  const router = useRouter();

  return (
    <select
      aria-label={t("Menu")}
      value={path}
      onChange={(e) => router.push(`/${lang}${e.target.value}/`)}
      className="h-9 w-full rounded-md border border-input bg-background px-2"
    >
      {navSections.map((section) => (
        <optgroup key={section.title} label={t(section.title)}>
          {section.items.map((item) => (
            <option key={item.href} value={item.href}>{t(item.name)}</option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
