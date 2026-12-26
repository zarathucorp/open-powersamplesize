/** 계산기가 검정하는 가설의 종류. 메뉴와 화면 제목의 그림을 정한다. */
export type Hypothesis = "twoSided" | "oneSided" | "margin" | "equivalence";

export type NavItem = { name: string; href: string; hypothesis?: Hypothesis };

export const navSections: { title: string; items: NavItem[] }[] = [
  {
    title: "Documentation",
    items: [
      { name: "Introduction", href: "/docs/introduction" },
      { name: "How to use", href: "/docs/howto" },
      { name: "References", href: "/docs/references" },
      { name: "Validations", href: "/docs/validations" },
    ],
  },
  {
    title: "Test 1 Mean",
    items: [
      { name: "1-Sample, 2-Sided Equality", href: "/calculator/test-1-mean/2-sided-equality", hypothesis: "twoSided" },
      { name: "1-Sample, 1-Sided", href: "/calculator/test-1-mean/1-sided", hypothesis: "oneSided" },
      { name: "1-Sample Non-Inferiority or Superiority", href: "/calculator/test-1-mean/non-inferiority-superiority", hypothesis: "margin" },
      { name: "1-Sample Equivalence", href: "/calculator/test-1-mean/equivalence", hypothesis: "equivalence" },
    ],
  },
  {
    title: "Compare 2 Means",
    items: [
      { name: "2-Sample, 2-Sided Equality", href: "/calculator/compare-2-means/2-sided-equality", hypothesis: "twoSided" },
      { name: "2-Sample, 1-Sided", href: "/calculator/compare-2-means/1-sided", hypothesis: "oneSided" },
      { name: "2-Sample Non-Inferiority or Superiority", href: "/calculator/compare-2-means/non-inferiority-superiority", hypothesis: "margin" },
      { name: "2-Sample Equivalence", href: "/calculator/compare-2-means/equivalence", hypothesis: "equivalence" },
    ],
  },
  {
    title: "Compare k Means",
    items: [
      { name: "1-Way ANOVA Pairwise, 2-Sided Equality", href: "/calculator/compare-k-means/1-way-anova-pairwise-2-sided", hypothesis: "twoSided" },
      { name: "1-Way ANOVA Pairwise, 1-Sided", href: "/calculator/compare-k-means/1-way-anova-pairwise-1-sided", hypothesis: "oneSided" },
    ],
  },
  {
    title: "Test 1 Proportion",
    items: [
      { name: "1-Sample, 2-Sided Equality", href: "/calculator/test-1-proportion/2-sided-equality", hypothesis: "twoSided" },
      { name: "1-Sample, 1-Sided", href: "/calculator/test-1-proportion/1-sided", hypothesis: "oneSided" },
      { name: "1-Sample Non-Inferiority or Superiority", href: "/calculator/test-1-proportion/non-inferiority-superiority", hypothesis: "margin" },
      { name: "1-Sample Equivalence", href: "/calculator/test-1-proportion/equivalence", hypothesis: "equivalence" },
    ],
  },
  {
    title: "Compare 2 Proportions",
    items: [
      { name: "2-Sample, 2-Sided Equality", href: "/calculator/compare-2-proportions/2-sided-equality", hypothesis: "twoSided" },
      { name: "2-Sample, 1-Sided", href: "/calculator/compare-2-proportions/1-sided", hypothesis: "oneSided" },
      { name: "2-Sample Non-Inferiority or Superiority", href: "/calculator/compare-2-proportions/non-inferiority-superiority", hypothesis: "margin" },
      { name: "2-Sample Equivalence", href: "/calculator/compare-2-proportions/equivalence", hypothesis: "equivalence" },
    ],
  },
  {
    title: "Compare Paired Proportions",
    items: [
      { name: "McNemar's Z-test, 2-Sided Equality", href: "/calculator/compare-paired-proportions/mcnemar-2-sided", hypothesis: "twoSided" },
      { name: "McNemar's Z-test, 1-Sided", href: "/calculator/compare-paired-proportions/mcnemar-1-sided", hypothesis: "oneSided" },
    ],
  },
  {
    title: "Compare k Proportions",
    items: [
      { name: "1-Way ANOVA Pairwise", href: "/calculator/compare-k-proportions/1-way-anova-pairwise", hypothesis: "twoSided" },
    ],
  },
  {
    title: "Test Time-To-Event Data",
    items: [
      { name: "Cox PH, 2-Sided Equality", href: "/calculator/time-to-event/cox-ph-2-sided", hypothesis: "twoSided" },
      { name: "Cox PH 1-Sided, non-inferiority, or superiority", href: "/calculator/time-to-event/cox-ph-1-sided", hypothesis: "oneSided" },
      { name: "Cox PH, Equivalence", href: "/calculator/time-to-event/cox-ph-equivalence", hypothesis: "equivalence" },
    ],
  },
  {
    title: "Test Odds Ratio",
    items: [
      { name: "Equality", href: "/calculator/odds-ratio/equality", hypothesis: "twoSided" },
      { name: "Non-Inferiority or Superiority", href: "/calculator/odds-ratio/non-inferiority-superiority", hypothesis: "margin" },
      { name: "Equivalence", href: "/calculator/odds-ratio/equivalence", hypothesis: "equivalence" },
    ],
  },
  {
    title: "Test Relative Incidence in Self Controlled Case Series Studies",
    items: [
      { name: "SCCS, Alt-2", href: "/calculator/sccs/alt-2", hypothesis: "twoSided" },
    ],
  },
  {
    title: "Other",
    items: [
      { name: "1-Sample Normal", href: "/calculator/other/1-sample-normal", hypothesis: "twoSided" },
      { name: "1-Sample Binomial", href: "/calculator/other/1-sample-binomial", hypothesis: "twoSided" },
    ],
  },
];

export const firstCalculator = "/calculator/test-1-mean/2-sided-equality";

export function findNavItem(path: string) {
  for (const section of navSections) {
    const item = section.items.find((i) => i.href === path);
    if (item) return { section, item };
  }
}

/** 언어가 없던 예전 주소와 새 화면의 짝. /calculator/odds-ratio처럼 중간까지만 적은 주소는 그 아래 첫 화면으로 간다. */
export function redirectTargets(root: string): Record<string, string> {
  const targets: Record<string, string> = {};
  for (const { href } of navSections.flatMap((section) => section.items)) {
    if (!href.startsWith(`${root}/`)) continue;
    const parts = href.split("/");
    for (let end = 2; end <= parts.length; end++) targets[parts.slice(0, end).join("/")] ??= href;
  }
  return targets;
}
