"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { HypothesisPictogram } from "@/components/layout/pictogram";
import { navSections } from "@/lib/nav";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="sticky top-6 max-h-[calc(100dvh-2.5rem)] overflow-y-auto">
      {navSections.map((section) => (
        <section key={section.title} className="mb-4">
          <h2 className="mb-1 px-6 text-sm font-bold text-muted-foreground">{section.title}</h2>
          {section.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex items-center gap-2.5 px-6 py-[0.3rem] leading-snug hover:bg-card aria-[current]:bg-accent aria-[current]:font-bold aria-[current]:text-accent-foreground"
            >
              {item.hypothesis && <HypothesisPictogram hypothesis={item.hypothesis} className="w-[1.875rem]" />}
              {item.name}
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}

/** 좁은 화면의 메뉴 */
export function NavSelect() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <select
      aria-label="Menu"
      value={pathname}
      onChange={(e) => router.push(e.target.value)}
      className="h-9 w-full rounded-md border border-input bg-background px-2"
    >
      {navSections.map((section) => (
        <optgroup key={section.title} label={section.title}>
          {section.items.map((item) => (
            <option key={item.href} value={item.href}>{item.name}</option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
