import { descriptionLines } from "@/messages/descriptions";
import type { Lang } from "./i18n";

export type Description = {
  title: string;
  summary: string;
  formulas: string;
  rCode: string;
  references: string[];
};

/** 수식 밖이나 \text{} 안에 영어 문장이 남아 있는지 본다. */
const hasWords = (line: string) =>
  /\\text\{[^}]*[A-Za-z]/.test(line) ||
  /[A-Za-z]/.test(line.replace(/\$+[^$]+\$+/g, "").replace(/\\[A-Za-z]+(\{[^}]*\})*/g, ""));

function translateLine(line: string, lang: Exclude<Lang, "en">) {
  const translation = descriptionLines[line.trim()];
  if (translation) return translation[lang];
  const formula = line.replace("\\text{ and }", ",");
  if (hasWords(formula)) throw new Error(`src/messages/descriptions.ts에 번역이 없습니다: ${line}`);
  return formula;
}

/** 설명은 영어로 한 번만 적고 줄마다 번역을 찾는다. 수식만 있는 줄은 모든 언어가 함께 쓴다. */
export function translateDescription(description: Description, lang: Lang): Description {
  if (lang === "en") return description;
  const translate = (text: string) => text.split("\n").map((line) => translateLine(line, lang)).join("\n");

  return {
    ...description,
    title: translate(description.title),
    summary: translate(description.summary),
    formulas: translate(description.formulas),
  };
}
