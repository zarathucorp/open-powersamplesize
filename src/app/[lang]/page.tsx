import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LandingPagePlot } from "@/components/calculator/LandingPagePlot";
import { PowerPictogram } from "@/components/layout/pictogram";
import { translator, type LangProps } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { firstCalculator } from "@/lib/nav";
import { messages } from "@/messages";

export const generateMetadata = pageMetadata("");

const topics = [
  {
    title: "Power and Sample Size",
    body: "Learn the fundamentals of statistical power and sample size, crucial for research design. The formulas our calculators use come from a wide range of scientific disciplines—including clinical trials, epidemiology, psychology, and more—to ensure reliable and efficient study results.",
    link: "Learn More",
    href: "/docs/introduction",
  },
  {
    title: "Built with R & JStat",
    body: "Our calculations are based on trusted R code and the jStat library, and we validate our output against published results. For full transparency, our code is open-source, with mathematical formulas and R code provided for each calculator.",
    link: "See References",
    href: "/docs/references",
  },
  {
    title: "Beyond Data, Creating Worlds.",
    body: "Zarathu goes beyond data analysis, partnering with researchers to create a more beautiful world. We provide custom data analysis applications, comprehensive research consulting from study design to publication, and R education, treating research as an art and researchers as fellow artists.",
    link: "About Zarathu",
    href: "https://www.zarathu.com/about",
  },
];

export default async function Home({ params }: LangProps) {
  const { lang } = await params;
  const t = translator(messages[lang]);

  return (
    <div className="grid w-full max-w-[100rem] gap-6 p-4 md:p-6">
      <div className="flex items-center gap-4">
        <PowerPictogram className="w-18" />
        <div>
          <h1 className="text-2xl leading-[1.3] font-bold">{t("Welcome to Open Power Samplesize")}</h1>
          <p className="text-muted-foreground">
            {t("Your open-source tool for statistical power and sample size calculations.")}
          </p>
        </div>
      </div>
      <Button asChild className="justify-self-start">
        <Link href={`/${lang}${firstCalculator}/`}>{t("Get Started")}</Link>
      </Button>
      <div className="max-w-[60rem] min-w-0">
        <LandingPagePlot />
      </div>
      <div className="max-w-[60rem] border-t border-foreground">
        {topics.map((topic) => (
          <section key={topic.title} className="grid gap-x-6 gap-y-1 border-b py-4 md:grid-cols-[14rem_minmax(0,1fr)_7rem]">
            <h2 className="text-lg font-bold">{t(topic.title)}</h2>
            <p>{t(topic.body)}</p>
            <Link href={topic.href.startsWith("/") ? `/${lang}${topic.href}/` : topic.href} className="link justify-self-start whitespace-nowrap md:justify-self-end">{t(topic.link)}</Link>
          </section>
        ))}
      </div>
    </div>
  );
}
