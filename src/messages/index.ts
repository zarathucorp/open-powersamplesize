import type { Lang, Messages } from "@/lib/i18n";
import { ja } from "./ja";
import { ko } from "./ko";
import { zh } from "./zh";

/** 영어 문구가 곧 키라서 영어 번역은 비워 둔다. */
export const messages: Record<Lang, Messages> = { ko, zh, en: {}, ja };
