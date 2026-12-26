export const langs = ["ko", "zh", "en", "ja"] as const;
export type Lang = (typeof langs)[number];
export const langNames: Record<Lang, string> = { ko: "한국어", zh: "中文", en: "English", ja: "日本語" };
/** html lang과 hreflang에 쓰는 값. 같은 한자도 언어마다 글꼴 모양이 달라 간체를 분명히 적는다. */
export const htmlLang: Record<Lang, string> = { ko: "ko", zh: "zh-Hans", en: "en", ja: "ja" };

export type LangProps = { params: Promise<{ lang: Lang }> };

/** 영어 문구를 키로 쓴다. 번역이 없는 문구는 영어로 나온다. */
export type Messages = Record<string, string>;
export type Translator = (text: string) => string;

export const translator = (messages: Messages): Translator => (text) => messages[text] ?? text;
