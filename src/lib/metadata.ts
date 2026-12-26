import type { Metadata } from "next";
import { messages } from "@/messages";
import { htmlLang, langs, translator, type Lang, type LangProps } from "./i18n";
import { findNavItem } from "./nav";

const site = "https://power-samplesize.tools.zarathu.com";
const siteName = "Open PowerSampleSize";
const ogLocale: Record<Lang, string> = { ko: "ko_KR", zh: "zh_CN", en: "en_US", ja: "ja_JP" };

const openGraph = (lang: Lang): Metadata["openGraph"] => ({
  type: "website",
  siteName: "openstat",
  locale: ogLocale[lang],
  images: [{ url: `${site}/og.png`, width: 1200, height: 630, alt: siteName }],
});

/** 언어가 없는 주소의 정보. 링크 미리보기는 스크립트를 실행하지 않아 이동하기 전의 이 화면을 읽는다. */
export const entryMetadata: Metadata = {
  title: siteName,
  description: "An open-source power and sample size calculator.",
  openGraph: openGraph("en"),
};

/** 언어마다 다른 제목과 설명, 서로를 가리키는 hreflang을 만든다. path는 언어를 뺀 주소다. */
export const pageMetadata = (path: string) => async ({ params }: LangProps): Promise<Metadata> => {
  const { lang } = await params;
  const t = translator(messages[lang]);
  const url = (l: string) => `${site}/${l}${path}/`;
  const found = findNavItem(path);
  const pageTitle = found && (found.item.hypothesis ? `${t(found.section.title)}: ${t(found.item.name)}` : t(found.item.name));

  return {
    title: pageTitle ? `${pageTitle} | ${siteName}` : siteName,
    description: t("An open-source power and sample size calculator."),
    alternates: {
      canonical: url(lang),
      languages: { ...Object.fromEntries(langs.map((l) => [htmlLang[l], url(l)])), "x-default": url("en") },
    },
    openGraph: openGraph(lang),
  };
};
