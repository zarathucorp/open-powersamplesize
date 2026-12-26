import Link from "next/link";
import type { DocsContent } from "@/components/docs/DocsPage";
import type { Lang } from "@/lib/i18n";
import { firstCalculator } from "@/lib/nav";

const links = (lang: Lang) => ({
  calculator: { href: `/${lang}${firstCalculator}/`, className: "link" },
  howto: { href: `/${lang}/docs/howto/`, className: "link" },
  references: { href: `/${lang}/docs/references/`, className: "link" },
});
const [en, ko, zh, ja] = [links("en"), links("ko"), links("zh"), links("ja")];
const blog = { href: "https://blog.zarathu.com", target: "_blank", rel: "noopener noreferrer", className: "link" };

export const content: Record<Lang, DocsContent> = {
  en: {
    title: "Introduction to Open Power Samplesize",
    sections: [
      {
        title: "What is Power and Sample Size?",
        paragraphs: [
          <><strong>Statistical power</strong> is the probability that a study will detect an effect when there is an effect to be detected. If statistical power is high, the probability of making a Type II error, or concluding there is no effect when, in fact, there is one, goes down.</>,
          <><strong>Sample size</strong> is the number of individual samples measured or observations used in a survey or experiment. A larger sample size provides more accurate results, but can be costly and time-consuming.</>,
        ],
      },
      {
        title: "Why is it Important?",
        paragraphs: [
          "Calculating power and sample size is a critical step in the design of many research studies. An underpowered study is unlikely to find a true effect, making it a waste of time and resources. An overpowered study uses more participants than necessary, which can be unethical and wasteful.",
        ],
      },
      {
        title: "About This Application",
        paragraphs: [
          <><i>Open Power Samplesize</i> is a free, open-source web application designed to help researchers and students perform power and sample size calculations for various statistical tests. Our goal is to provide an intuitive and accessible tool for study design.</>,
          "This tool supports a wide range of scenarios, including tests for means, proportions, time-to-event data, and more.",
        ],
      },
      {
        title: "Getting Started",
        paragraphs: [
          <>To start, head over to the <Link {...en.calculator}>Calculator</Link> and select the statistical test that matches your research design. Each calculator provides fields for the necessary parameters and will generate results and plots to help you understand the relationship between sample size, power, and effect size.</>,
          <>For more detailed instructions, please visit our <Link {...en.howto}>Usage</Link> and <Link {...en.references}>References</Link> sections.</>,
          <>For more detailed statistical background, please visit our <a {...blog}>Blog</a>.</>,
        ],
      },
    ],
  },
  ko: {
    title: "Open Power Samplesize 소개",
    sections: [
      {
        title: "검정력과 표본 수란?",
        paragraphs: [
          <><strong>통계적 검정력</strong>은 실제로 효과가 있을 때 연구에서 그 효과를 찾아낼 확률입니다. 검정력이 높으면 제2종 오류의 확률이 낮아집니다. 제2종 오류는 실제로 효과가 있는데도 없다고 결론짓는 것입니다.</>,
          <><strong>표본 수</strong>는 조사나 실험에서 측정한 개별 표본 또는 관측치의 수입니다. 표본 수가 많을수록 결과가 정확해지지만 비용과 시간이 많이 들 수 있습니다.</>,
        ],
      },
      {
        title: "왜 중요한가요?",
        paragraphs: [
          "검정력과 표본 수 계산은 많은 연구의 설계에서 매우 중요한 단계입니다. 검정력이 부족한 연구는 실제 효과를 찾아내기 어려워 시간과 자원을 낭비하게 됩니다. 검정력이 지나치게 높은 연구는 필요 이상으로 많은 대상자를 모집하므로 윤리적으로 문제가 될 수 있고 낭비가 됩니다.",
        ],
      },
      {
        title: "이 앱에 대하여",
        paragraphs: [
          <><i>Open Power Samplesize</i>는 연구자와 학생이 여러 통계 검정의 검정력과 표본 수를 계산할 수 있게 만든 무료 오픈소스 웹 앱입니다. 누구나 쉽게 쓸 수 있는 연구 설계 도구를 제공하는 것이 목표입니다.</>,
          "평균, 비율, 생존 자료 등 여러 검정을 지원합니다.",
        ],
      },
      {
        title: "시작하기",
        paragraphs: [
          <><Link {...ko.calculator}>계산기</Link>로 가서 연구 설계에 맞는 통계 검정을 고르세요. 계산기마다 필요한 값을 적는 입력란이 있습니다. 계산 결과와 그래프를 보면서 표본 수, 검정력, 효과 크기의 관계를 이해할 수 있습니다.</>,
          <>자세한 사용법은 <Link {...ko.howto}>사용 방법</Link>과 <Link {...ko.references}>참고 문헌</Link>을 보세요.</>,
          <>통계 배경 지식은 <a {...blog}>블로그</a>에 더 자세히 있습니다.</>,
        ],
      },
    ],
  },
  zh: {
    title: "Open Power Samplesize 简介",
    sections: [
      {
        title: "什么是检验效能和样本量？",
        paragraphs: [
          <><strong>统计检验效能</strong>是指当效应确实存在时，研究能够检测到该效应的概率。检验效能越高，犯 II 类错误（即效应确实存在却得出不存在的结论）的概率就越低。</>,
          <><strong>样本量</strong>是指调查或实验中测量的个体样本数或使用的观测数。样本量越大，结果越准确，但也可能耗费更多的成本和时间。</>,
        ],
      },
      {
        title: "为什么重要？",
        paragraphs: [
          "计算检验效能和样本量是许多研究设计中的关键步骤。检验效能不足的研究难以发现真实存在的效应，会浪费时间和资源。检验效能过高的研究则使用了超出需要的受试者，可能既不符合伦理，也造成浪费。",
        ],
      },
      {
        title: "关于本应用",
        paragraphs: [
          <><i>Open Power Samplesize</i> 是一款免费的开源网页应用，帮助研究人员和学生针对各种统计检验计算检验效能和样本量。我们的目标是为研究设计提供直观、易用的工具。</>,
          "本工具支持多种场景，包括均值、率、生存数据等的检验。",
        ],
      },
      {
        title: "开始使用",
        paragraphs: [
          <>请前往<Link {...zh.calculator}>计算器</Link>，选择与您的研究设计相符的统计检验。每个计算器都提供所需参数的输入框，并生成结果和图形，帮助您理解样本量、检验效能与效应量之间的关系。</>,
          <>更详细的说明请参阅<Link {...zh.howto}>使用方法</Link>和<Link {...zh.references}>参考文献</Link>。</>,
          <>更详细的统计学背景知识请访问我们的<a {...blog}>博客</a>。</>,
        ],
      },
    ],
  },
  ja: {
    title: "Open Power Samplesizeの紹介",
    sections: [
      {
        title: "検出力とサンプルサイズとは？",
        paragraphs: [
          <><strong>統計的検出力</strong>とは、実際に効果があるときに、研究でその効果を検出できる確率です。検出力が高いほど、第2種の過誤、つまり実際には効果があるのに効果がないと結論づけてしまう確率が下がります。</>,
          <><strong>サンプルサイズ</strong>とは、調査や実験で測定した個々の標本、または使用した観測値の数です。サンプルサイズが大きいほど結果は正確になりますが、費用と時間がかかることがあります。</>,
        ],
      },
      {
        title: "なぜ重要なのですか？",
        paragraphs: [
          "検出力とサンプルサイズの計算は、多くの研究デザインで欠かせない段階です。検出力が足りない研究では、実際にある効果を見つけにくく、時間と資源が無駄になります。検出力が高すぎる研究では、必要以上に多くの参加者を集めることになり、倫理的な問題や無駄が生じることがあります。",
        ],
      },
      {
        title: "このアプリについて",
        paragraphs: [
          <><i>Open Power Samplesize</i>は、研究者や学生がさまざまな統計的検定の検出力とサンプルサイズを計算できる、無料のオープンソースWebアプリです。研究計画のための直感的で使いやすいツールを提供することを目標としています。</>,
          "平均、割合、生存時間データなど、幅広い検定に対応しています。",
        ],
      },
      {
        title: "はじめに",
        paragraphs: [
          <><Link {...ja.calculator}>計算ツール</Link>を開き、研究デザインに合った統計的検定を選んでください。各計算ツールには必要な値の入力欄があり、結果とグラフが表示されます。サンプルサイズ、検出力、効果量の関係を理解するのに役立ちます。</>,
          <>詳しい説明は<Link {...ja.howto}>使い方</Link>と<Link {...ja.references}>参考文献</Link>をご覧ください。</>,
          <>統計の詳しい背景知識は<a {...blog}>ブログ</a>をご覧ください。</>,
        ],
      },
    ],
  },
};
