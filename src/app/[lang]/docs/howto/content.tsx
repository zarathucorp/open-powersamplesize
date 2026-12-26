import type { DocsContent } from "@/components/docs/DocsPage";
import type { Lang } from "@/lib/i18n";

export const content: Record<Lang, DocsContent> = {
  en: {
    title: "User Guide",
    lead: "This guide provides instructions for using the power and sample size calculators. While the tools are designed to be intuitive, the following points will help you get started.",
    sections: [
      {
        title: "Page Layout",
        paragraphs: [
          "The page for each calculator is organized into two primary sections. The top section contains the calculator interface and the corresponding output. The bottom section provides supplementary information and a navigation menu.",
        ],
      },
      {
        title: "Using the Calculator",
        items: [
          "Upon opening a calculator, you will find the input fields pre-populated with example values. These can be replaced with your study's parameters. Please adhere to standard constraints, such as using only numeric values for numerical inputs, ensuring variances are positive, and keeping probabilities within the 0 to 1 range.",
          "All input fields must be completed to perform a calculation. The resulting sample size is shown at the top of the input form.",
          "Once you have entered your desired parameters, click the button at the bottom of the form. This will update the required sample size and regenerate the accompanying plot.",
          "The calculated sample size is always rounded up to the next integer. This rounding may result in a step-like appearance in the power curve plots.",
        ],
      },
      {
        title: "Interacting with the Plot",
        items: [
          "The plot serves as a visual tool to illustrate the sensitivity of the sample size calculation to changes in the input parameters.",
          "The vertical axis (y-axis) consistently represents the required sample size. The parameter plotted on the horizontal axis (x-axis) can be selected using the dropdown menu located beneath the plot.",
          "The range of the x-axis can be modified in two ways: by using the slider control or by manually entering minimum and maximum values into the corresponding input fields.",
          "The plot displays multiple curves, typically two or three, each corresponding to a different level of statistical power. The legend positioned above the plot clarifies the power level associated with each curve.",
          "Hovering the cursor over the plot will display the specific sample size and parameter value for the corresponding point on the curve in the legend area.",
        ],
      },
    ],
  },
  ko: {
    title: "사용 안내",
    lead: "검정력과 표본 수 계산기를 쓰는 방법입니다. 바로 쓸 수 있게 만들었지만, 아래 내용을 알아 두면 처음 시작할 때 도움이 됩니다.",
    sections: [
      {
        title: "화면 구성",
        paragraphs: [
          "계산기 화면은 크게 두 부분입니다. 위쪽에는 계산기와 계산 결과가 있고, 아래쪽에는 설명과 메뉴가 있습니다.",
        ],
      },
      {
        title: "계산기 사용하기",
        items: [
          "계산기를 열면 입력란에 예제 값이 들어 있습니다. 이 값을 연구에 맞게 바꾸세요. 숫자 입력란에는 숫자만 적습니다. 분산은 양수여야 하고, 확률은 0과 1 사이여야 합니다.",
          "모든 입력란을 채워야 계산할 수 있습니다. 계산한 표본 수는 입력란 맨 위에 나옵니다.",
          "값을 모두 적은 뒤 맨 아래 버튼을 누르세요. 필요한 표본 수와 그래프가 새로 계산됩니다.",
          "계산한 표본 수는 항상 정수로 올림합니다. 그래서 검정력 곡선이 계단처럼 보일 수 있습니다.",
        ],
      },
      {
        title: "그래프 사용하기",
        items: [
          "그래프는 입력값이 바뀔 때 표본 수가 얼마나 달라지는지 보여 줍니다.",
          "세로축(y축)은 항상 필요한 표본 수입니다. 가로축(x축)에 놓을 변수는 그래프 아래의 선택 상자에서 고릅니다.",
          "x축의 범위는 두 가지 방법으로 바꿀 수 있습니다. 슬라이더를 움직이거나, 최솟값과 최댓값을 직접 적으세요.",
          "그래프에는 보통 곡선이 두세 개 있고, 곡선마다 검정력이 다릅니다. 각 곡선의 검정력은 그래프 위의 범례에 나옵니다.",
          "그래프 위에 마우스를 올리면 그 지점의 표본 수와 변수 값이 나옵니다.",
        ],
      },
    ],
  },
  zh: {
    title: "使用指南",
    lead: "本指南介绍检验效能与样本量计算器的使用方法。工具本身力求直观易用，以下要点可帮助您快速上手。",
    sections: [
      {
        title: "页面布局",
        paragraphs: ["每个计算器页面分为两个主要部分。上半部分是计算器及其计算结果，下半部分是补充说明和导航菜单。"],
      },
      {
        title: "使用计算器",
        items: [
          "打开计算器时，输入框中已填有示例数值，可替换为您研究中的参数。请遵守基本约束：数值输入框只填写数字，方差须为正数，概率须在 0 到 1 之间。",
          "必须填写所有输入框才能计算。计算得到的样本量显示在输入表单的顶部。",
          "填写所需参数后，点击表单底部的按钮，即可更新所需样本量并重新绘制图形。",
          "计算得到的样本量总是向上取整，因此检验效能曲线可能呈阶梯状。",
        ],
      },
      {
        title: "使用图形",
        items: [
          "图形用于直观展示样本量随输入参数变化的敏感程度。",
          "纵轴（y 轴）始终表示所需样本量。横轴（x 轴）对应的参数可通过图形下方的下拉菜单选择。",
          "x 轴范围可通过两种方式调整：拖动滑块，或在相应的输入框中直接输入最小值和最大值。",
          "图中通常有两到三条曲线，分别对应不同的检验效能水平。图形上方的图例说明每条曲线对应的检验效能。",
          "将光标悬停在图形上，即可显示曲线上对应点的样本量和参数值。",
        ],
      },
    ],
  },
  ja: {
    title: "使い方ガイド",
    lead: "検出力とサンプルサイズの計算ツールの使い方を説明します。直感的に使えるように作っていますが、以下の点を知っておくとスムーズに始められます。",
    sections: [
      {
        title: "ページの構成",
        paragraphs: [
          "各計算ツールのページは、大きく2つの部分に分かれています。上の部分には計算ツールと計算結果があり、下の部分には補足説明とメニューがあります。",
        ],
      },
      {
        title: "計算ツールを使う",
        items: [
          "計算ツールを開くと、入力欄に例の値が入っています。ご自身の研究の値に置き換えてください。数値の欄には数字だけを入力します。分散は正の値、確率は0から1の間でなければなりません。",
          "計算するには、すべての入力欄を埋める必要があります。計算したサンプルサイズは入力欄の一番上に表示されます。",
          "値を入力したら、一番下のボタンを押してください。必要なサンプルサイズとグラフが更新されます。",
          "計算したサンプルサイズは、常に整数に切り上げます。そのため、検出力曲線が階段状に見えることがあります。",
        ],
      },
      {
        title: "グラフを使う",
        items: [
          "グラフは、入力値を変えたときにサンプルサイズがどのくらい変わるかを示します。",
          "縦軸(y軸)は、常に必要なサンプルサイズを表します。横軸(x軸)に置く変数は、グラフの下の選択欄で選べます。",
          "x軸の範囲は2つの方法で変更できます。スライダーを動かすか、最小値と最大値を直接入力してください。",
          "グラフには通常2本または3本の曲線があり、それぞれ検出力が異なります。各曲線の検出力は、グラフの上の凡例に表示されます。",
          "グラフにカーソルを合わせると、その点のサンプルサイズと変数の値が表示されます。",
        ],
      },
    ],
  },
};
