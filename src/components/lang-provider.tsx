"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useMemo } from "react";
import { translator, type Lang, type Messages, type Translator } from "@/lib/i18n";

const LangContext = createContext<{ lang: Lang; t: Translator } | null>(null);

export function LangProvider({ lang, messages, children }: { lang: Lang; messages: Messages; children: React.ReactNode }) {
  const value = useMemo(() => ({ lang, t: translator(messages) }), [lang, messages]);
  return <LangContext value={value}>{children}</LangContext>;
}

export function useLang() {
  const value = useContext(LangContext);
  if (!value) throw new Error("LangProvider 안에서만 쓸 수 있습니다.");
  return value;
}

/** 언어와 끝의 /를 뺀 주소. nav.ts의 href와 같은 형식이다. */
export const usePagePath = () => usePathname().replace(/^\/[^/]+/, "").replace(/\/$/, "");
