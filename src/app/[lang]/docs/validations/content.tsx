import type { DocsContent } from "@/components/docs/DocsPage";
import type { Lang } from "@/lib/i18n";

export const content: Record<Lang, DocsContent> = {
  en: {
    title: "Validations",
    sections: [
      {
        title: "Validation Against References",
        paragraphs: [
          "For validation purposes, each calculator is pre-populated with default values from an example in its primary cited reference. You can independently verify the results by executing the accompanying R code on each page, which utilizes the identical example data.",
        ],
      },
    ],
  },
  ko: {
    title: "검증",
    sections: [
      {
        title: "참고 문헌과 비교한 검증",
        paragraphs: [
          "계산기마다 주요 참고 문헌에 실린 예제의 값이 기본값으로 들어 있어 결과를 검증할 수 있습니다. 각 화면의 R 코드도 같은 예제를 씁니다. R 코드를 직접 실행해 결과를 확인할 수 있습니다.",
        ],
      },
    ],
  },
  zh: {
    title: "验证",
    sections: [
      {
        title: "与参考文献对照验证",
        paragraphs: [
          "为便于验证，每个计算器都预先填入了其主要参考文献中某个示例的数值。各页面所附的 R 代码使用相同的示例数据，您可以自行运行代码来核对结果。",
        ],
      },
    ],
  },
  ja: {
    title: "検証",
    sections: [
      {
        title: "参考文献との照合",
        paragraphs: [
          "検証できるように、各計算ツールには、主な参考文献に載っている例の値が初期値として入っています。各ページのRコードも同じ例のデータを使っているため、Rコードを実行して結果を自分で確かめることができます。",
        ],
      },
    ],
  },
};
