import { translator, type Lang } from "@/lib/i18n";
import { messages } from "@/messages";

const external = { target: "_blank", rel: "noopener noreferrer", className: "link" };

export function Footer({ lang }: { lang: Lang }) {
  const [beforeLicense, afterLicense] = translator(messages[lang])("Released under the {license}.").split("{license}");

  return (
    <footer className="flex flex-wrap gap-x-6 gap-y-1 border-t p-4 text-sm text-muted-foreground md:px-6">
      <p>
        Copyright © 2025{" "}
        <a href="https://zarathu.com" {...external}>Zarathu Co., Ltd.</a>{" "}
        All rights reserved.
      </p>
      <p>
        {beforeLicense}
        <a href="https://github.com/zarathucorp/open-powersamplesize/blob/main/LICENSE" {...external}>MIT License</a>
        {afterLicense}
      </p>
      <nav aria-label="Zarathu" className="flex gap-4 md:ml-auto">
        <a href="https://github.com/zarathucorp/open-powersamplesize" {...external}>GitHub</a>
        <a href="https://www.linkedin.com/company/zarathu" {...external}>LinkedIn</a>
      </nav>
    </footer>
  );
}
