import { LangRedirect } from "@/components/lang-redirect";
import { redirectTargets } from "@/lib/nav";

const targets = redirectTargets("/calculator");

export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(targets).map((path) => ({ slug: path.split("/").slice(2) }));

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug = [] } = await params;
  return <LangRedirect path={targets[["/calculator", ...slug].join("/")]} />;
}
