import { ReferenceList } from "@/components/ui/reference-list";
import { translator, type LangProps } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { messages } from "@/messages";

export const generateMetadata = pageMetadata("/docs/references");

const references = [
	"Chow S, Shao J, Wang H. 2008. Sample Size Calculations in Clinical Research. 2nd Ed. Chapman & Hall/CRC Biostatistics Series.",
	"Connor R. J. 1987. Sample size for testing differences in proportions for the paired-sample design. Biometrics 43(1):207-211.",
	"Farrington CP. 1995. Relative incidence estimation from case series for vaccine safety evaluation. Biometrics 51:228-235.",
	"Musonda, P, CP Farrington, HJ Whitaker. 2006. Sample sizes for self-controlled case series studies. Statistics in Medicine 25:2618-2631.",
	"Rosner B. 2010. Fundamentals of Biostatistics. 7th Ed. Brooks/Cole.",
];

export default async function ReferencesPage({ params }: LangProps) {
	const { lang } = await params;
	const t = translator(messages[lang]);

	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-bold">{t("References")}</h1>
			<ReferenceList references={references} />
		</div>
	);
}
