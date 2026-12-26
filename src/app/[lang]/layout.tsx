import GoogleAnalytics from "@/components/GoogleAnalytics";
import { LangProvider } from "@/components/lang-provider";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { htmlLang, langs, type LangProps } from "@/lib/i18n";
import { messages } from "@/messages";
import "@fontsource-variable/ibm-plex-sans/wght.css";
import "@/styles/globals.css";

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export default async function LangLayout({ children, params }: LangProps & { children: React.ReactNode }) {
  const { lang } = await params;

  return (
    <html lang={htmlLang[lang]} suppressHydrationWarning>
      <GoogleAnalytics />
      <body>
        <LangProvider lang={lang} messages={messages[lang]}>
          <div className="flex flex-col min-h-screen">
            <Navbar lang={lang} />
            <main className="flex flex-1 flex-col">{children}</main>
            <Footer lang={lang} />
          </div>
        </LangProvider>
      </body>
    </html>
  );
}
