import { htmlLang, langNames, langs } from "@/lib/i18n";
import { entryScript } from "@/lib/lang-storage";

/** 언어가 없는 주소의 화면. 고른 언어는 브라우저에만 있어 서버가 주소를 정하지 못한다. */
export function LangRedirect({ path }: { path: string }) {
  const basePath = process.env.PAGES_BASE_PATH ?? "";

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: entryScript(basePath, path) }} />
      <noscript>
        {langs.map((l) => (
          <p key={l}>
            <a href={`${basePath}/${l}${path}/`} lang={htmlLang[l]} hrefLang={htmlLang[l]}>{langNames[l]}</a>
          </p>
        ))}
      </noscript>
    </>
  );
}
