"use client";

import Link from "next/link";
import { useLang, usePagePath } from "@/components/lang-provider";
import { htmlLang, langNames, langs } from "@/lib/i18n";
import { saveLang } from "@/lib/lang-storage";

export function LangNav() {
  const { lang, t } = useLang();
  const path = usePagePath();

  return (
    <nav aria-label={t("Language")} className="ml-auto flex gap-4 text-sm">
      {langs.map((l) => (
        <Link
          key={l}
          href={`/${l}${path}/`}
          hrefLang={htmlLang[l]}
          lang={htmlLang[l]}
          onClick={() => saveLang(l)}
          aria-current={l === lang ? "true" : undefined}
          className="text-muted-foreground hover:text-primary-strong aria-[current]:font-bold aria-[current]:text-foreground aria-[current]:underline"
        >
          {langNames[l]}
        </Link>
      ))}
    </nav>
  );
}
