import Link from "next/link";
import { LangNav } from "@/components/layout/lang-nav";
import type { Lang } from "@/lib/i18n";
import { firstCalculator } from "@/lib/nav";

export function Navbar({ lang }: { lang: Lang }) {
  return (
    <header className="flex flex-wrap items-baseline gap-x-4 gap-y-2 border-b border-foreground px-4 py-3 md:px-6">
      <a href="https://openstat.ai/" className="font-bold hover:text-primary-strong">
        openstat
      </a>
      <Link href={`/${lang}${firstCalculator}/`} className="hover:text-primary-strong">
        Open Power Samplesize
      </Link>
      <LangNav />
    </header>
  );
}
