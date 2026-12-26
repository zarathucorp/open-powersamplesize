import { langs, type Lang } from "./i18n";

// openstat의 다른 앱과 같은 키와 형식이다.
const key = "language-storage";
const version = 1;

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(key, JSON.stringify({ state: { lang }, version }));
  } catch {
    // 저장이 막힌 브라우저에서는 이번 화면에만 적용된다.
  }
}

/** 언어가 없는 주소에서 실행하는 스크립트. 저장값, 브라우저 언어, 영어 순으로 고르고 저장값이 없으면 저장한다. */
export const entryScript = (basePath: string, path: string) => `(function () {
  var langs = ${JSON.stringify(langs)};
  var known = function (l) { return langs.indexOf(l) >= 0; };
  var lang = null;
  try {
    var saved = JSON.parse(localStorage.getItem("${key}"));
    var value = saved && saved.state && saved.state.lang;
    if (known(value)) lang = value;
  } catch (e) {}
  if (!lang) {
    lang = (navigator.languages || []).map(function (tag) { return tag.toLowerCase().split("-")[0]; }).filter(known)[0] || "en";
    try { localStorage.setItem("${key}", JSON.stringify({ state: { lang: lang }, version: ${version} })); } catch (e) {}
  }
  location.replace("${basePath}/" + lang + "${path}/" + location.search + location.hash);
})()`;
