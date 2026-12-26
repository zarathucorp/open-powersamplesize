import type { Lang } from "@/lib/i18n";

type Translation = Record<Exclude<Lang, "en">, string>;

/** 계산기 설명(description.ts)의 한 줄과 그 번역. 여러 계산기가 같은 줄을 함께 쓴다. */
export const descriptionLines: Record<string, Translation> = {
  [String.raw`This calculator is useful for the tests concerning whether the means of two groups are different. Suppose the two groups are 'A' and 'B', and we collect a sample from both groups -- i.e. we have two samples. We perform a two-sample test to determine whether the mean in group A, $\mu_A$, is different from the mean in group B, $\mu_B$. The hypotheses are:`]: {
    ko: String.raw`두 군의 평균이 다른지 검정할 때 쓰는 계산기입니다. 두 군을 A군과 B군이라 하고, 각 군에서 표본을 하나씩 모읍니다. 그다음 A군의 평균 $\mu_A$가 B군의 평균 $\mu_B$와 다른지 두 표본 검정으로 확인합니다. 가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于检验两组的均值是否不同。设两组为 A 组和 B 组，并从两组各抽取一个样本，即共有两个样本。我们用两样本检验判断 A 组的均值 $\mu_A$ 是否不同于 B 组的均值 $\mu_B$。假设为：`,
    ja: String.raw`2群の平均が異なるかを検定するときに使います。2群をA群、B群とし、それぞれの群から標本を集めます。つまり標本は2つです。A群の平均 $\mu_A$ がB群の平均 $\mu_B$ と異なるかを2標本検定で調べます。仮説は次のとおりです。`,
  },
  [String.raw`or`]: {
    ko: String.raw`또는`,
    zh: String.raw`或`,
    ja: String.raw`または`,
  },
  [String.raw`where the ratio between the sample sizes of the two groups is $\kappa = n_B/n_A$`]: {
    ko: String.raw`두 군의 표본 수 비는 $\kappa = n_B/n_A$입니다.`,
    zh: String.raw`两组样本量之比为 $\kappa = n_B/n_A$。`,
    ja: String.raw`2群のサンプルサイズの比は $\kappa = n_B/n_A$ です。`,
  },
  [String.raw`This calculator uses the following formulas to compute sample size and power, respectively:`]: {
    ko: String.raw`표본 수와 검정력은 각각 다음 식으로 계산합니다.`,
    zh: String.raw`样本量和检验效能分别按以下公式计算：`,
    ja: String.raw`サンプルサイズと検出力は、それぞれ次の式で計算します。`,
  },
  [String.raw`where:`]: {
    ko: String.raw`여기서`,
    zh: String.raw`其中：`,
    ja: String.raw`ここで`,
  },
  [String.raw`- $\kappa = n_B/n_A$ is the matching ratio`]: {
    ko: String.raw`- $\kappa = n_B/n_A$: 두 군의 표본 수 비`,
    zh: String.raw`- $\kappa = n_B/n_A$：两组样本量之比`,
    ja: String.raw`- $\kappa = n_B/n_A$：2群のサンプルサイズ比`,
  },
  [String.raw`- $\sigma_A$ and $\sigma_B$ are standard deviations of group A and B`]: {
    ko: String.raw`- $\sigma_A$, $\sigma_B$: A군과 B군의 표준편차`,
    zh: String.raw`- $\sigma_A$、$\sigma_B$：A 组和 B 组的标准差`,
    ja: String.raw`- $\sigma_A$、$\sigma_B$：A群とB群の標準偏差`,
  },
  [String.raw`- $\Phi$ is the standard Normal distribution function`]: {
    ko: String.raw`- $\Phi$: 표준정규분포의 분포함수`,
    zh: String.raw`- $\Phi$：标准正态分布的分布函数`,
    ja: String.raw`- $\Phi$：標準正規分布の分布関数`,
  },
  [String.raw`- $\Phi^{-1}$ is the standard Normal quantile function`]: {
    ko: String.raw`- $\Phi^{-1}$: 표준정규분포의 분위수 함수`,
    zh: String.raw`- $\Phi^{-1}$：标准正态分布的分位数函数`,
    ja: String.raw`- $\Phi^{-1}$：標準正規分布の分位点関数`,
  },
  [String.raw`- $\alpha$ is Type I error`]: {
    ko: String.raw`- $\alpha$: 제1종 오류율`,
    zh: String.raw`- $\alpha$：I 类错误率`,
    ja: String.raw`- $\alpha$：第1種の過誤率`,
  },
  [String.raw`- $\beta$ is Type II error, meaning $1-\beta$ is power`]: {
    ko: String.raw`- $\beta$: 제2종 오류율. $1-\beta$가 검정력입니다.`,
    zh: String.raw`- $\beta$：II 类错误率，$1-\beta$ 即检验效能`,
    ja: String.raw`- $\beta$：第2種の過誤率。$1-\beta$ が検出力です。`,
  },
  [String.raw`This calculator is useful for tests concerning whether the means of two groups are different. Suppose the two groups are 'A' and 'B', and we collect a sample from both groups -- i.e. we have two samples. We perform a two-sample test to determine whether the mean in group A, $\mu_A$, is different from the mean in group B, $\mu_B$. The hypotheses are`]: {
    ko: String.raw`두 군의 평균이 다른지 검정할 때 쓰는 계산기입니다. 두 군을 A군과 B군이라 하고, 각 군에서 표본을 하나씩 모읍니다. 그다음 A군의 평균 $\mu_A$가 B군의 평균 $\mu_B$와 다른지 두 표본 검정으로 확인합니다. 가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于检验两组的均值是否不同。设两组为 A 组和 B 组，并从两组各抽取一个样本，即共有两个样本。我们用两样本检验判断 A 组的均值 $\mu_A$ 是否不同于 B 组的均值 $\mu_B$。假设为：`,
    ja: String.raw`2群の平均が異なるかを検定するときに使います。2群をA群、B群とし、それぞれの群から標本を集めます。つまり標本は2つです。A群の平均 $\mu_A$ がB群の平均 $\mu_B$ と異なるかを2標本検定で調べます。仮説は次のとおりです。`,
  },
  [String.raw`where the ratio between the sample sizes of the two groups is`]: {
    ko: String.raw`두 군의 표본 수 비는 다음과 같습니다.`,
    zh: String.raw`两组样本量之比为：`,
    ja: String.raw`2群のサンプルサイズの比は次のとおりです。`,
  },
  [String.raw`$\kappa=n_A/n_B$ is the matching ratio`]: {
    ko: String.raw`$\kappa=n_A/n_B$: 두 군의 표본 수 비`,
    zh: String.raw`$\kappa=n_A/n_B$：两组样本量之比`,
    ja: String.raw`$\kappa=n_A/n_B$：2群のサンプルサイズ比`,
  },
  [String.raw`$\sigma$ is standard deviation`]: {
    ko: String.raw`$\sigma$: 표준편차`,
    zh: String.raw`$\sigma$：标准差`,
    ja: String.raw`$\sigma$：標準偏差`,
  },
  [String.raw`$\Phi$ is the standard Normal distribution function`]: {
    ko: String.raw`$\Phi$: 표준정규분포의 분포함수`,
    zh: String.raw`$\Phi$：标准正态分布的分布函数`,
    ja: String.raw`$\Phi$：標準正規分布の分布関数`,
  },
  [String.raw`$\Phi^{-1}$ is the standard Normal quantile function`]: {
    ko: String.raw`$\Phi^{-1}$: 표준정규분포의 분위수 함수`,
    zh: String.raw`$\Phi^{-1}$：标准正态分布的分位数函数`,
    ja: String.raw`$\Phi^{-1}$：標準正規分布の分位点関数`,
  },
  [String.raw`$\alpha$ is Type I error`]: {
    ko: String.raw`$\alpha$: 제1종 오류율`,
    zh: String.raw`$\alpha$：I 类错误率`,
    ja: String.raw`$\alpha$：第1種の過誤率`,
  },
  [String.raw`$\beta$ is Type II error, meaning $1-\beta$ is power`]: {
    ko: String.raw`$\beta$: 제2종 오류율. $1-\beta$가 검정력입니다.`,
    zh: String.raw`$\beta$：II 类错误率，$1-\beta$ 即检验效能`,
    ja: String.raw`$\beta$：第2種の過誤率。$1-\beta$ が検出力です。`,
  },
  [String.raw`This calculator is useful when we wish to test whether the means of two groups are equivalent, without concern of which group's mean is larger. Suppose we collect a sample from a group 'A' and a group 'B'; that is we collect two samples, and will conduct a two-sample test. For example, we may wish to test whether a new product is equivalent to an existing, industry standard product. Here, the 'burden of proof', so to speak, falls on the new product; that is, equivalence is actually represented by the alternative, rather than the null hypothesis.`]: {
    ko: String.raw`두 군 가운데 어느 쪽 평균이 더 큰지와 상관없이, 두 평균이 동등한지 검정할 때 쓰는 계산기입니다. A군과 B군에서 표본을 하나씩 모아 두 표본 검정을 합니다. 예를 들어 새 제품이 이미 쓰이는 업계 표준 제품과 동등한지 검정할 수 있습니다. 이때 입증 책임은 새 제품에 있습니다. 그래서 동등하다는 주장은 귀무가설이 아니라 대립가설이 됩니다.`,
    zh: String.raw`本计算器用于检验两组的均值是否等效，而不关心哪一组的均值更大。假设从 A 组和 B 组各抽取一个样本，即共有两个样本，并进行两样本检验。例如，我们可能想检验一种新产品是否与现有的行业标准产品等效。此时举证责任在新产品一方，也就是说，等效由备择假设而不是零假设来表示。`,
    ja: String.raw`どちらの群の平均が大きいかは問わず、2群の平均が同等かを検定するときに使います。A群とB群からそれぞれ標本を集め、2標本検定を行います。たとえば、新しい製品が既存の業界標準の製品と同等かを検定する場合です。このとき立証責任は新しい製品の側にあります。そのため、同等であることは帰無仮説ではなく対立仮説で表します。`,
  },
  [String.raw`where $\delta$ is the superiority or non-inferiority margin and the ratio between the sample sizes of the two groups is`]: {
    ko: String.raw`$\delta$는 우월성 또는 비열등성 한계이고, 두 군의 표본 수 비는 다음과 같습니다.`,
    zh: String.raw`其中 $\delta$ 为优效或非劣效界值，两组样本量之比为：`,
    ja: String.raw`$\delta$ は優越性または非劣性マージンです。2群のサンプルサイズの比は次のとおりです。`,
  },
  [String.raw`where`]: {
    ko: String.raw`여기서`,
    zh: String.raw`其中`,
    ja: String.raw`ここで`,
  },
  [String.raw`$\delta$ is the testing margin`]: {
    ko: String.raw`$\delta$: 검정에 쓰는 한계값`,
    zh: String.raw`$\delta$：检验界值`,
    ja: String.raw`$\delta$：検定に用いるマージン`,
  },
  [String.raw`This calculator is useful for the types of tests known as non-inferiority and superiority tests. Whether the null hypothesis represents 'non-inferiority' or 'superiority' depends on the context and whether the non-inferiority/superiority margin, $\delta$, is positive or negative. In this setting, we wish to test whether the mean in group 'A', $\mu_A$, is non-inferior/superior to the mean in group 'B', $\mu_B$. We collect a sample from both groups, and thus will conduct a two-sample test. The idea is that statistically significant differences between the means may not be of interest unless the difference is greater than a threshold, $\delta$. This is particularly popular in clinical studies, where the margin is chosen based on clinical judgement and subject-domain knowledge. The hypotheses to test are`]: {
    ko: String.raw`비열등성 검정과 우월성 검정에 쓰는 계산기입니다. 비열등성을 검정하는지 우월성을 검정하는지는 상황과 한계값 $\delta$의 부호에 따라 정해집니다. 여기서는 A군의 평균 $\mu_A$가 B군의 평균 $\mu_B$보다 열등하지 않은지, 또는 우월한지 검정합니다. 두 군에서 표본을 모아 두 표본 검정을 합니다. 두 평균이 통계적으로 유의하게 다르더라도 차이가 기준 $\delta$보다 크지 않으면 의미가 없을 수 있다는 생각에서 나온 방법입니다. 임상 연구에서 많이 쓰며, 한계값은 임상적 판단과 해당 분야의 지식에 따라 정합니다. 검정할 가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于非劣效检验和优效检验。零假设表示非劣效还是优效，取决于具体情形以及非劣效/优效界值 $\delta$ 的正负。这里要检验 A 组的均值 $\mu_A$ 是否非劣于或优于 B 组的均值 $\mu_B$。我们从两组各抽取一个样本，并进行两样本检验。其思路是：即使两组均值的差异具有统计学意义，若差异未超过阈值 $\delta$，也可能没有实际意义。这种方法在临床研究中尤为常用，界值根据临床判断和专业知识确定。要检验的假设为：`,
    ja: String.raw`非劣性検定と優越性検定に使います。非劣性と優越性のどちらを検定するかは、状況と、非劣性・優越性マージン $\delta$ の正負によって決まります。ここでは、A群の平均 $\mu_A$ がB群の平均 $\mu_B$ に対して非劣性または優越性を示すかを検定します。2群から標本を集め、2標本検定を行います。平均の差が統計的に有意であっても、しきい値 $\delta$ を超えなければ意味がないことがある、という考え方に基づく方法です。臨床研究で特によく使われ、マージンは臨床的な判断とその分野の知識に基づいて決めます。検定する仮説は次のとおりです。`,
  },
  [String.raw`, where $\delta$ is the superiority or non-inferiority margin and the ratio between the sample sizes of the two groups is`]: {
    ko: String.raw`$\delta$는 우월성 또는 비열등성 한계이고, 두 군의 표본 수 비는 다음과 같습니다.`,
    zh: String.raw`其中 $\delta$ 为优效或非劣效界值，两组样本量之比为：`,
    ja: String.raw`$\delta$ は優越性または非劣性マージンです。2群のサンプルサイズの比は次のとおりです。`,
  },
  [String.raw`This calculator is useful for tests concerning whether the proportions in two groups are different. Suppose the two groups are 'A' and 'B', and we collect a sample from both groups -- i.e. we have two samples. We perform a two-sample test to determine whether the proportion in group A, $p_A$, is different from the proportion in group B, $p_B$. The hypotheses are`]: {
    ko: String.raw`두 군의 비율이 다른지 검정할 때 쓰는 계산기입니다. 두 군을 A군과 B군이라 하고, 각 군에서 표본을 하나씩 모읍니다. 그다음 A군의 비율 $p_A$가 B군의 비율 $p_B$와 다른지 두 표본 검정으로 확인합니다. 가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于检验两组的率是否不同。设两组为 A 组和 B 组，并从两组各抽取一个样本，即共有两个样本。我们用两样本检验判断 A 组的率 $p_A$ 是否不同于 B 组的率 $p_B$。假设为：`,
    ja: String.raw`2群の割合が異なるかを検定するときに使います。2群をA群、B群とし、それぞれの群から標本を集めます。つまり標本は2つです。A群の割合 $p_A$ がB群の割合 $p_B$ と異なるかを2標本検定で調べます。仮説は次のとおりです。`,
  },
  [String.raw`.`]: {
    ko: String.raw``,
    zh: String.raw``,
    ja: String.raw``,
  },
  [String.raw`This calculator is useful when we wish to test whether the proportions in two groups are equivalent, without concern of which group's proportion is larger. Suppose we collect a sample from a group 'A' and a group 'B'; that is we collect two samples, and will conduct a two-sample test. For example, we may wish to test whether a new product is equivalent to an existing, industry standard product. Here, the 'burden of proof', so to speak, falls on the new product; that is, equivalence is actually represented by the alternative, rather than the null hypothesis.`]: {
    ko: String.raw`두 군 가운데 어느 쪽 비율이 더 큰지와 상관없이, 두 비율이 동등한지 검정할 때 쓰는 계산기입니다. A군과 B군에서 표본을 하나씩 모아 두 표본 검정을 합니다. 예를 들어 새 제품이 이미 쓰이는 업계 표준 제품과 동등한지 검정할 수 있습니다. 이때 입증 책임은 새 제품에 있습니다. 그래서 동등하다는 주장은 귀무가설이 아니라 대립가설이 됩니다.`,
    zh: String.raw`本计算器用于检验两组的率是否等效，而不关心哪一组的率更大。假设从 A 组和 B 组各抽取一个样本，即共有两个样本，并进行两样本检验。例如，我们可能想检验一种新产品是否与现有的行业标准产品等效。此时举证责任在新产品一方，也就是说，等效由备择假设而不是零假设来表示。`,
    ja: String.raw`どちらの群の割合が大きいかは問わず、2群の割合が同等かを検定するときに使います。A群とB群からそれぞれ標本を集め、2標本検定を行います。たとえば、新しい製品が既存の業界標準の製品と同等かを検定する場合です。このとき立証責任は新しい製品の側にあります。そのため、同等であることは帰無仮説ではなく対立仮説で表します。`,
  },
  [String.raw`This calculator is useful for the types of tests known as non-inferiority and superiority tests. Whether the null hypothesis represents 'non-inferiority' or 'superiority' depends on the context and whether the non-inferiority/superiority margin, $\delta$, is positive or negative. In this setting, we wish to test whether the proportion in group 'A', $p_A$, is non-inferior/superior to the proportion in group 'B', $p_B$. We collect a sample from both groups, and thus will conduct a two-sample test. The idea is that statistically significant differences between the proportions may not be of interest unless the difference is greater than a threshold, $\delta$. This is particularly popular in clinical studies, where the margin is chosen based on clinical judgement and subject-domain knowledge. The hypotheses to test are`]: {
    ko: String.raw`비열등성 검정과 우월성 검정에 쓰는 계산기입니다. 비열등성을 검정하는지 우월성을 검정하는지는 상황과 한계값 $\delta$의 부호에 따라 정해집니다. 여기서는 A군의 비율 $p_A$가 B군의 비율 $p_B$보다 열등하지 않은지, 또는 우월한지 검정합니다. 두 군에서 표본을 모아 두 표본 검정을 합니다. 두 비율이 통계적으로 유의하게 다르더라도 차이가 기준 $\delta$보다 크지 않으면 의미가 없을 수 있다는 생각에서 나온 방법입니다. 임상 연구에서 많이 쓰며, 한계값은 임상적 판단과 해당 분야의 지식에 따라 정합니다. 검정할 가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于非劣效检验和优效检验。零假设表示非劣效还是优效，取决于具体情形以及非劣效/优效界值 $\delta$ 的正负。这里要检验 A 组的率 $p_A$ 是否非劣于或优于 B 组的率 $p_B$。我们从两组各抽取一个样本，并进行两样本检验。其思路是：即使两组率的差异具有统计学意义，若差异未超过阈值 $\delta$，也可能没有实际意义。这种方法在临床研究中尤为常用，界值根据临床判断和专业知识确定。要检验的假设为：`,
    ja: String.raw`非劣性検定と優越性検定に使います。非劣性と優越性のどちらを検定するかは、状況と、非劣性・優越性マージン $\delta$ の正負によって決まります。ここでは、A群の割合 $p_A$ がB群の割合 $p_B$ に対して非劣性または優越性を示すかを検定します。2群から標本を集め、2標本検定を行います。割合の差が統計的に有意であっても、しきい値 $\delta$ を超えなければ意味がないことがある、という考え方に基づく方法です。臨床研究で特によく使われ、マージンは臨床的な判断とその分野の知識に基づいて決めます。検定する仮説は次のとおりです。`,
  },
  [String.raw`This calculator is useful for testing the means of several groups. The statistical model is called an Analysis of Variance, or ANOVA model. This calculator is for the particular situation where we wish to make pairwise comparisons between groups. That is, we compare two groups at a time, and we make several of these comparisons.`]: {
    ko: String.raw`여러 군의 평균을 검정할 때 쓰는 계산기입니다. 통계 모형은 분산분석(ANOVA) 모형입니다. 이 계산기는 군을 둘씩 짝지어 비교하는 경우에 씁니다. 즉 한 번에 두 군을 비교하고, 이런 비교를 여러 번 합니다.`,
    zh: String.raw`本计算器用于检验多个组的均值。所用统计模型称为方差分析（ANOVA）模型。本计算器适用于对各组进行两两比较的情形，即每次比较两个组，并进行多次这样的比较。`,
    ja: String.raw`複数の群の平均を検定するときに使います。統計モデルは分散分析(ANOVA)モデルです。この計算ツールは、群どうしの対比較を行う場合を対象とします。つまり、一度に2つの群を比較し、その比較を何回か行います。`,
  },
  [String.raw`For example, suppose we want to compare the means of three groups called foo, bar, and ack. These groups may represent groups of people that have been exposed to three different medical procedures, marketing schemes, etc. The complete list of pairwise comparisons are foo vs. bar, foo vs. ack, and bar vs. ack.`]: {
    ko: String.raw`예를 들어 foo, bar, ack라는 세 군의 평균을 비교한다고 합시다. 세 군은 서로 다른 의료 시술이나 마케팅 방식을 경험한 사람들일 수 있습니다. 가능한 짝비교는 foo와 bar, foo와 ack, bar와 ack입니다.`,
    zh: String.raw`例如，假设要比较 foo、bar 和 ack 三个组的均值。这些组可以是接受了三种不同医疗操作、营销方案等的人群。全部两两比较为 foo 与 bar、foo 与 ack、bar 与 ack。`,
    ja: String.raw`たとえば、foo、bar、ackという3つの群の平均を比較するとします。これらの群は、3種類の医療処置やマーケティング施策などを受けた人々の集団と考えられます。対比較の組み合わせは、fooとbar、fooとack、barとackです。`,
  },
  [String.raw`In more general terms, we may have $k$ groups, meaning there are a total of $K\equiv\binom{k}{2}=k(k-1)/2$ possible pairwise comparisons. When we test $\tau\le K$ of these pairwise comparisons, we have $\tau$ hypotheses of the form`]: {
    ko: String.raw`일반적으로 군이 $k$개이면 가능한 짝비교는 모두 $K\equiv\binom{k}{2}=k(k-1)/2$개입니다. 이 가운데 $\tau\le K$개를 검정하면 다음과 같은 가설이 $\tau$개 생깁니다.`,
    zh: String.raw`更一般地，若有 $k$ 个组，则共有 $K\equiv\binom{k}{2}=k(k-1)/2$ 个可能的两两比较。检验其中 $\tau\le K$ 个比较时，有 $\tau$ 个如下形式的假设：`,
    ja: String.raw`一般に、群が $k$ 個あれば、対比較は全部で $K\equiv\binom{k}{2}=k(k-1)/2$ 通りあります。このうち $\tau\le K$ 通りを検定するとき、次の形の仮説が $\tau$ 個できます。`,
  },
  [String.raw`where $\mu_A$ and $\mu_B$ represent the means of two of the $k$ groups, groups 'A' and 'B'. We'll compute the required sample size for each of the $\tau$ comparisons, and total sample size needed is the largest of these.`]: {
    ko: String.raw`$\mu_A$와 $\mu_B$는 $k$개 군 가운데 두 군, A군과 B군의 평균입니다. 비교 $\tau$개마다 필요한 표본 수를 계산하고, 그 가운데 가장 큰 값을 필요한 전체 표본 수로 정합니다.`,
    zh: String.raw`其中 $\mu_A$ 和 $\mu_B$ 为 $k$ 个组中的两个组（A 组和 B 组）的均值。我们为 $\tau$ 个比较分别计算所需的样本量，所需的总样本量取其中的最大值。`,
    ja: String.raw`$\mu_A$ と $\mu_B$ は、$k$ 個の群のうちの2つの群(A群とB群)の平均です。$\tau$ 個の比較ごとに必要なサンプルサイズを計算し、その最大値を必要な全体のサンプルサイズとします。`,
  },
  [String.raw`$\sigma_A$ is standard deviation in Group "A"`]: {
    ko: String.raw`$\sigma_A$: A군의 표준편차`,
    zh: String.raw`$\sigma_A$：A 组的标准差`,
    ja: String.raw`$\sigma_A$：A群の標準偏差`,
  },
  [String.raw`$\sigma_B$ is standard deviation in Group "B"`]: {
    ko: String.raw`$\sigma_B$: B군의 표준편차`,
    zh: String.raw`$\sigma_B$：B 组的标准差`,
    ja: String.raw`$\sigma_B$：B群の標準偏差`,
  },
  [String.raw`$\tau$ is the number of comparisons to be made`]: {
    ko: String.raw`$\tau$: 비교 횟수`,
    zh: String.raw`$\tau$：比较次数`,
    ja: String.raw`$\tau$：比較の数`,
  },
  [String.raw`This calculator is useful for tests concerning whether the means of several groups are equal. The statistical model is called an Analysis of Variance, or ANOVA model. This calculator is for the particular situation where we wish to make pairwise comparisons between groups. That is, we test for equality between two groups at a time, and we make several of these comparisons.`]: {
    ko: String.raw`여러 군의 평균이 같은지 검정할 때 쓰는 계산기입니다. 통계 모형은 분산분석(ANOVA) 모형입니다. 이 계산기는 군을 둘씩 짝지어 비교하는 경우에 씁니다. 즉 한 번에 두 군이 같은지 검정하고, 이런 비교를 여러 번 합니다.`,
    zh: String.raw`本计算器用于检验多个组的均值是否相等。所用统计模型称为方差分析（ANOVA）模型。本计算器适用于对各组进行两两比较的情形，即每次检验两个组是否相等，并进行多次这样的比较。`,
    ja: String.raw`複数の群の平均が等しいかを検定するときに使います。統計モデルは分散分析(ANOVA)モデルです。この計算ツールは、群どうしの対比較を行う場合を対象とします。つまり、一度に2つの群が等しいかを検定し、その比較を何回か行います。`,
  },
  [String.raw`where $\mu_A$ and $\mu_B$ represent the means of two of the $k$ groups, groups 'A' and 'B'. We'll compute the required sample size for each of the $\tau$ comparisons, and total sample size needed is the largest of these. In the formula below, $n$ represents the sample size in any one of these $\tau$ comparisons; that is, there are $n/2$ people in the 'A' group, and $n/2$ people in the 'B' group.`]: {
    ko: String.raw`$\mu_A$와 $\mu_B$는 $k$개 군 가운데 두 군, A군과 B군의 평균입니다. 비교 $\tau$개마다 필요한 표본 수를 계산하고, 그 가운데 가장 큰 값을 필요한 전체 표본 수로 정합니다. 아래 식에서 $n$은 비교 $\tau$개 가운데 하나에 필요한 표본 수입니다. 즉 A군이 $n/2$명, B군이 $n/2$명입니다.`,
    zh: String.raw`其中 $\mu_A$ 和 $\mu_B$ 为 $k$ 个组中的两个组（A 组和 B 组）的均值。我们为 $\tau$ 个比较分别计算所需的样本量，所需的总样本量取其中的最大值。下面公式中的 $n$ 为 $\tau$ 个比较中任一比较的样本量，即 A 组 $n/2$ 人，B 组 $n/2$ 人。`,
    ja: String.raw`$\mu_A$ と $\mu_B$ は、$k$ 個の群のうちの2つの群(A群とB群)の平均です。$\tau$ 個の比較ごとに必要なサンプルサイズを計算し、その最大値を必要な全体のサンプルサイズとします。以下の式の $n$ は、$\tau$ 個の比較のうちの1つに必要なサンプルサイズです。つまり、A群が $n/2$ 人、B群が $n/2$ 人です。`,
  },
  [String.raw`$n$ is sample size`]: {
    ko: String.raw`$n$: 표본 수`,
    zh: String.raw`$n$：样本量`,
    ja: String.raw`$n$：サンプルサイズ`,
  },
  [String.raw`This calculator is useful for tests concerning whether the proportions in several groups are equal. The statistical model is called an Analysis of Variance, or ANOVA model. This calculator is for the particular situation where we wish to make pairwise comparisons between groups. That is, we test for equality between two groups at a time, and we make several of these comparisons.`]: {
    ko: String.raw`여러 군의 비율이 같은지 검정할 때 쓰는 계산기입니다. 통계 모형은 분산분석(ANOVA) 모형입니다. 이 계산기는 군을 둘씩 짝지어 비교하는 경우에 씁니다. 즉 한 번에 두 군이 같은지 검정하고, 이런 비교를 여러 번 합니다.`,
    zh: String.raw`本计算器用于检验多个组的率是否相等。所用统计模型称为方差分析（ANOVA）模型。本计算器适用于对各组进行两两比较的情形，即每次检验两个组是否相等，并进行多次这样的比较。`,
    ja: String.raw`複数の群の割合が等しいかを検定するときに使います。統計モデルは分散分析(ANOVA)モデルです。この計算ツールは、群どうしの対比較を行う場合を対象とします。つまり、一度に2つの群が等しいかを検定し、その比較を何回か行います。`,
  },
  [String.raw`For example, suppose we want to compare the proportions in three groups called foo, bar, and ack. These groups may represent groups of people that have been exposed to three different medical procedures, marketing schemes, etc. The complete list of pairwise comparisons are foo vs. bar, foo vs. ack, and bar vs. ack.`]: {
    ko: String.raw`예를 들어 foo, bar, ack라는 세 군의 비율을 비교한다고 합시다. 세 군은 서로 다른 의료 시술이나 마케팅 방식을 경험한 사람들일 수 있습니다. 가능한 짝비교는 foo와 bar, foo와 ack, bar와 ack입니다.`,
    zh: String.raw`例如，假设要比较 foo、bar 和 ack 三个组的率。这些组可以是接受了三种不同医疗操作、营销方案等的人群。全部两两比较为 foo 与 bar、foo 与 ack、bar 与 ack。`,
    ja: String.raw`たとえば、foo、bar、ackという3つの群の割合を比較するとします。これらの群は、3種類の医療処置やマーケティング施策などを受けた人々の集団と考えられます。対比較の組み合わせは、fooとbar、fooとack、barとackです。`,
  },
  [String.raw`In more general terms, we may have $k$ groups, meaning there are a total of $K \equiv \binom{k}{2}=k(k-1)/2$ possible pairwise comparisons. When we test $\tau \le K$ of these pairwise comparisons, we have $\tau$ hypotheses of the form:`]: {
    ko: String.raw`일반적으로 군이 $k$개이면 가능한 짝비교는 모두 $K \equiv \binom{k}{2}=k(k-1)/2$개입니다. 이 가운데 $\tau \le K$개를 검정하면 다음과 같은 가설이 $\tau$개 생깁니다.`,
    zh: String.raw`更一般地，若有 $k$ 个组，则共有 $K \equiv \binom{k}{2}=k(k-1)/2$ 个可能的两两比较。检验其中 $\tau \le K$ 个比较时，有 $\tau$ 个如下形式的假设：`,
    ja: String.raw`一般に、群が $k$ 個あれば、対比較は全部で $K \equiv \binom{k}{2}=k(k-1)/2$ 通りあります。このうち $\tau \le K$ 通りを検定するとき、次の形の仮説が $\tau$ 個できます。`,
  },
  [String.raw`where $p_A$ and $p_B$ represent the proportions in two of the $k$ groups, groups 'A' and 'B'. We'll compute the required sample size for each of the $\tau$ comparisons, and total sample size needed is the largest of these. In the formula below, $n$ represents the sample size in any one of these $\tau$ comparisons; that is, there are $n/2$ people in the 'A' group, and $n/2$ people in the 'B' group.`]: {
    ko: String.raw`$p_A$와 $p_B$는 $k$개 군 가운데 두 군, A군과 B군의 비율입니다. 비교 $\tau$개마다 필요한 표본 수를 계산하고, 그 가운데 가장 큰 값을 필요한 전체 표본 수로 정합니다. 아래 식에서 $n$은 비교 $\tau$개 가운데 하나에 필요한 표본 수입니다. 즉 A군이 $n/2$명, B군이 $n/2$명입니다.`,
    zh: String.raw`其中 $p_A$ 和 $p_B$ 为 $k$ 个组中的两个组（A 组和 B 组）的率。我们为 $\tau$ 个比较分别计算所需的样本量，所需的总样本量取其中的最大值。下面公式中的 $n$ 为 $\tau$ 个比较中任一比较的样本量，即 A 组 $n/2$ 人，B 组 $n/2$ 人。`,
    ja: String.raw`$p_A$ と $p_B$ は、$k$ 個の群のうちの2つの群(A群とB群)の割合です。$\tau$ 個の比較ごとに必要なサンプルサイズを計算し、その最大値を必要な全体のサンプルサイズとします。以下の式の $n$ は、$\tau$ 個の比較のうちの1つに必要なサンプルサイズです。つまり、A群が $n/2$ 人、B群が $n/2$ 人です。`,
  },
  [String.raw`This calculator is useful for tests comparing paired proportions. Suppose that our sample consists of pairs of subjects, and that each pair contains a subject from group 'A' and a subject from group 'B'. Further suppose that we wish to compare the probability that an event occurs in group 'A' to that in group 'B'. Example study designs include matched case-control studies and cross-over studies. Conceptually, the data can be listed as in the following table.`]: {
    ko: String.raw`대응하는 두 비율을 비교할 때 쓰는 계산기입니다. 표본은 대상자 두 명씩 짝을 이루고, 각 짝에는 A군과 B군의 대상자가 한 명씩 있습니다. A군에서 사건이 일어날 확률을 B군과 비교합니다. 짝지은 환자-대조군 연구와 교차 연구가 이런 설계에 해당합니다. 자료는 다음 표처럼 정리할 수 있습니다.`,
    zh: String.raw`本计算器用于比较配对的率。假设样本由成对的受试者组成，每对包含一名 A 组受试者和一名 B 组受试者，并希望比较某一事件在 A 组与 B 组中发生的概率。这类研究设计包括匹配病例对照研究和交叉研究。数据可以概括为下表：`,
    ja: String.raw`対応のある割合を比較する検定に使います。標本は2人ずつの組からなり、各組にはA群とB群の対象者が1人ずついるとします。そのうえで、A群でイベントが起こる確率をB群と比較します。マッチングした症例対照研究やクロスオーバー研究がこのデザインにあたります。データは次の表のように整理できます。`,
  },
  [String.raw`& & {Group \quad 'B'} \\`]: {
    ko: String.raw`& & \text{B군} \\`,
    zh: String.raw`& & \text{B 组} \\`,
    ja: String.raw`& & \text{B群} \\`,
  },
  [String.raw`& & Success & Failure \\ \hline`]: {
    ko: String.raw`& & \text{성공} & \text{실패} \\ \hline`,
    zh: String.raw`& & \text{成功} & \text{失败} \\ \hline`,
    ja: String.raw`& & \text{成功} & \text{失敗} \\ \hline`,
  },
  [String.raw`Group \quad 'A' & Success & n_{11} & n_{10} \\`]: {
    ko: String.raw`\text{A군} & \text{성공} & n_{11} & n_{10} \\`,
    zh: String.raw`\text{A 组} & \text{成功} & n_{11} & n_{10} \\`,
    ja: String.raw`\text{A群} & \text{成功} & n_{11} & n_{10} \\`,
  },
  [String.raw`& Failure & n_{01} & n_{00}`]: {
    ko: String.raw`& \text{실패} & n_{01} & n_{00}`,
    zh: String.raw`& \text{失败} & n_{01} & n_{00}`,
    ja: String.raw`& \text{失敗} & n_{01} & n_{00}`,
  },
  [String.raw`Here, $n_{ij}$ represents the number of pairs having $i$ successes in Group 'A' and $j$ successes in Group 'B'. The corresponding proportions are denoted $p_{ij}$, with table`]: {
    ko: String.raw`$n_{ij}$는 A군의 성공이 $i$건, B군의 성공이 $j$건인 짝의 수입니다. 각각에 해당하는 비율은 $p_{ij}$로 쓰며, 표는 다음과 같습니다.`,
    zh: String.raw`其中 $n_{ij}$ 表示 A 组有 $i$ 次成功、B 组有 $j$ 次成功的对子数。相应的比例记为 $p_{ij}$，如下表：`,
    ja: String.raw`$n_{ij}$ は、A群の成功が $i$ 件、B群の成功が $j$ 件である組の数です。対応する割合を $p_{ij}$ とすると、表は次のようになります。`,
  },
  [String.raw`Group \quad 'A' & Success & p_{11} & p_{10} \\`]: {
    ko: String.raw`\text{A군} & \text{성공} & p_{11} & p_{10} \\`,
    zh: String.raw`\text{A 组} & \text{成功} & p_{11} & p_{10} \\`,
    ja: String.raw`\text{A群} & \text{成功} & p_{11} & p_{10} \\`,
  },
  [String.raw`& Failure & p_{01} & p_{00}`]: {
    ko: String.raw`& \text{실패} & p_{01} & p_{00}`,
    zh: String.raw`& \text{失败} & p_{01} & p_{00}`,
    ja: String.raw`& \text{失敗} & p_{01} & p_{00}`,
  },
  [String.raw`Interest is in comparing the following hypotheses:`]: {
    ko: String.raw`비교하려는 가설은 다음과 같습니다.`,
    zh: String.raw`需要比较的假设如下：`,
    ja: String.raw`比較したい仮説は次のとおりです。`,
  },
  [String.raw`$H_0$: Both groups have the same success probability`]: {
    ko: String.raw`$H_0$: 두 군의 성공 확률이 같습니다.`,
    zh: String.raw`$H_0$：两组的成功概率相同`,
    ja: String.raw`$H_0$：2群の成功確率は等しい`,
  },
  [String.raw`$H_1$: The success probability is greater for one group than the other`]: {
    ko: String.raw`$H_1$: 한 군의 성공 확률이 다른 군보다 높습니다.`,
    zh: String.raw`$H_1$：其中一组的成功概率高于另一组`,
    ja: String.raw`$H_1$：一方の群の成功確率がもう一方の群より高い`,
  },
  [String.raw`Mathematically, this can be represented as`]: {
    ko: String.raw`식으로 쓰면 다음과 같습니다.`,
    zh: String.raw`用数学式表示为：`,
    ja: String.raw`数式で表すと次のようになります。`,
  },
  [String.raw`In the formulas below, we use the notation that`]: {
    ko: String.raw`아래 식에서는 다음 기호를 씁니다.`,
    zh: String.raw`下面的公式使用以下记号：`,
    ja: String.raw`以下の式では次の記号を使います。`,
  },
  [String.raw`and`]: {
    ko: String.raw`그리고`,
    zh: String.raw`以及`,
    ja: String.raw`および`,
  },
  [String.raw`$H_0: \text{Both groups have the same success probability}$`]: {
    ko: String.raw`$H_0$: 두 군의 성공 확률이 같습니다.`,
    zh: String.raw`$H_0$：两组的成功概率相同`,
    ja: String.raw`$H_0$：2群の成功確率は等しい`,
  },
  [String.raw`$H_1: \text{The success probability is not equal between the Groups}$`]: {
    ko: String.raw`$H_1$: 두 군의 성공 확률이 다릅니다.`,
    zh: String.raw`$H_1$：两组的成功概率不同`,
    ja: String.raw`$H_1$：2群の成功確率は異なる`,
  },
  [String.raw`This calculator is useful for tests concerning whether the odds ratio, $OR$, between two groups is different from the null value of 1. Suppose the two groups are 'A' and 'B', and we collect a sample from both groups -- i.e. we have two samples. We perform a two-sample test to determine whether the odds of the outcome in group A, $p_A(1-p_A)$, is different from the odds of the outcome in group B, $p_B(1-p_B)$, where $p_A$ and $p_B$ are the probabilities of the outcome in the two groups. The hypotheses are`]: {
    ko: String.raw`두 군의 오즈비 $OR$이 귀무가설의 값 1과 다른지 검정할 때 쓰는 계산기입니다. 두 군을 A군과 B군이라 하고, 각 군에서 표본을 하나씩 모읍니다. 그다음 A군에서 결과가 일어날 오즈 $p_A(1-p_A)$가 B군의 오즈 $p_B(1-p_B)$와 다른지 두 표본 검정으로 확인합니다. $p_A$와 $p_B$는 두 군에서 결과가 일어날 확률입니다. 가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于检验两组之间的比值比 $OR$ 是否不同于零假设值 1。设两组为 A 组和 B 组，并从两组各抽取一个样本，即共有两个样本。我们用两样本检验判断 A 组结局的比值 $p_A(1-p_A)$ 是否不同于 B 组结局的比值 $p_B(1-p_B)$，其中 $p_A$ 和 $p_B$ 为两组中结局发生的概率。假设为：`,
    ja: String.raw`2群のオッズ比 $OR$ が帰無仮説の値1と異なるかを検定するときに使います。2群をA群、B群とし、それぞれの群から標本を集めます。つまり標本は2つです。A群のアウトカムのオッズ $p_A(1-p_A)$ がB群のオッズ $p_B(1-p_B)$ と異なるかを2標本検定で調べます。$p_A$ と $p_B$ は、2群でアウトカムが起こる確率です。仮説は次のとおりです。`,
  },
  [String.raw`and $OR=\frac{p_A(1-p_B)}{p_B(1-p_A)}$.`]: {
    ko: String.raw`$OR=\frac{p_A(1-p_B)}{p_B(1-p_A)}$입니다.`,
    zh: String.raw`其中 $OR=\frac{p_A(1-p_B)}{p_B(1-p_A)}$。`,
    ja: String.raw`また、$OR=\frac{p_A(1-p_B)}{p_B(1-p_A)}$ です。`,
  },
  [String.raw`and where`]: {
    ko: String.raw`그리고`,
    zh: String.raw`以及`,
    ja: String.raw`また`,
  },
  [String.raw`This calculator is useful when we wish to test whether the odds of an outcome in two groups are equivalent, without concern of which group's odds is larger. Suppose we collect a sample from a group 'A' and a group 'B'; that is we collect two samples, and will conduct a two-sample test. For example, we may wish to test whether a new product is equivalent to an existing, industry standard product. Here, the 'burden of proof', so to speak, falls on the new product; that is, equivalence is actually represented by the alternative, rather than the null hypothesis.`]: {
    ko: String.raw`두 군 가운데 어느 쪽 오즈가 더 큰지와 상관없이, 두 군에서 결과가 일어날 오즈가 동등한지 검정할 때 쓰는 계산기입니다. A군과 B군에서 표본을 하나씩 모아 두 표본 검정을 합니다. 예를 들어 새 제품이 이미 쓰이는 업계 표준 제품과 동등한지 검정할 수 있습니다. 이때 입증 책임은 새 제품에 있습니다. 그래서 동등하다는 주장은 귀무가설이 아니라 대립가설이 됩니다.`,
    zh: String.raw`本计算器用于检验两组中结局的比值是否等效，而不关心哪一组的比值更大。假设从 A 组和 B 组各抽取一个样本，即共有两个样本，并进行两样本检验。例如，我们可能想检验一种新产品是否与现有的行业标准产品等效。此时举证责任在新产品一方，也就是说，等效由备择假设而不是零假设来表示。`,
    ja: String.raw`どちらの群のオッズが大きいかは問わず、2群のアウトカムのオッズが同等かを検定するときに使います。A群とB群からそれぞれ標本を集め、2標本検定を行います。たとえば、新しい製品が既存の業界標準の製品と同等かを検定する場合です。このとき立証責任は新しい製品の側にあります。そのため、同等であることは帰無仮説ではなく対立仮説で表します。`,
  },
  [String.raw`This calculator is useful for the types of tests known as non-inferiority and superiority tests. Whether the null hypothesis represents 'non-inferiority' or 'superiority' depends on the context and whether the non-inferiority/superiority margin, $\delta$, is positive or negative. In this setting, we wish to test whether the odds of an outcome in group 'A', $p_A(1-p_A)$, is non-inferior/superior to the odds of the outcome in group 'B', $p_B(1-p_B)$, where $p_A$ and $p_B$ are the probabilities of the outcome in the two groups. We collect a sample from both groups, and thus will conduct a two-sample test. The idea is that statistically significant differences between the proportions may not be of interest unless the difference is greater than a threshold. This is particularly popular in clinical studies, where the margin is chosen based on clinical judgement and subject-domain knowledge. The hypotheses to test are`]: {
    ko: String.raw`비열등성 검정과 우월성 검정에 쓰는 계산기입니다. 비열등성을 검정하는지 우월성을 검정하는지는 상황과 한계값 $\delta$의 부호에 따라 정해집니다. 여기서는 A군에서 결과가 일어날 오즈 $p_A(1-p_A)$가 B군의 오즈 $p_B(1-p_B)$보다 열등하지 않은지, 또는 우월한지 검정합니다. $p_A$와 $p_B$는 두 군에서 결과가 일어날 확률입니다. 두 군에서 표본을 모아 두 표본 검정을 합니다. 두 비율이 통계적으로 유의하게 다르더라도 차이가 기준보다 크지 않으면 의미가 없을 수 있다는 생각에서 나온 방법입니다. 임상 연구에서 많이 쓰며, 한계값은 임상적 판단과 해당 분야의 지식에 따라 정합니다. 검정할 가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于非劣效检验和优效检验。零假设表示非劣效还是优效，取决于具体情形以及非劣效/优效界值 $\delta$ 的正负。这里要检验 A 组结局的比值 $p_A(1-p_A)$ 是否非劣于或优于 B 组结局的比值 $p_B(1-p_B)$，其中 $p_A$ 和 $p_B$ 为两组中结局发生的概率。我们从两组各抽取一个样本，并进行两样本检验。其思路是：即使两组率的差异具有统计学意义，若差异未超过阈值，也可能没有实际意义。这种方法在临床研究中尤为常用，界值根据临床判断和专业知识确定。要检验的假设为：`,
    ja: String.raw`非劣性検定と優越性検定に使います。非劣性と優越性のどちらを検定するかは、状況と、非劣性・優越性マージン $\delta$ の正負によって決まります。ここでは、A群のアウトカムのオッズ $p_A(1-p_A)$ がB群のオッズ $p_B(1-p_B)$ に対して非劣性または優越性を示すかを検定します。$p_A$ と $p_B$ は、2群でアウトカムが起こる確率です。2群から標本を集め、2標本検定を行います。割合の差が統計的に有意であっても、しきい値を超えなければ意味がないことがある、という考え方に基づく方法です。臨床研究で特によく使われ、マージンは臨床的な判断とその分野の知識に基づいて決めます。検定する仮説は次のとおりです。`,
  },
  [String.raw`where $\delta$ is the superiority or non-inferiority margin on the log scale, and the ratio between the sample sizes of the two groups is`]: {
    ko: String.raw`$\delta$는 로그 척도의 우월성 또는 비열등성 한계이고, 두 군의 표본 수 비는 다음과 같습니다.`,
    zh: String.raw`其中 $\delta$ 为对数尺度上的优效或非劣效界值，两组样本量之比为：`,
    ja: String.raw`$\delta$ は対数スケールでの優越性または非劣性マージンです。2群のサンプルサイズの比は次のとおりです。`,
  },
  [String.raw`This calculator is useful for tests concerning whether a proportion, $p$, is equal to a reference value, $p_0$. The Null and Alternative hypotheses are`]: {
    ko: String.raw`비율 $p$가 기준값 $p_0$와 같은지 검정할 때 쓰는 계산기입니다. 귀무가설과 대립가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于检验率 $p$ 是否等于参考值 $p_0$。零假设与备择假设为：`,
    ja: String.raw`割合 $p$ が基準値 $p_0$ と等しいかを検定するときに使います。帰無仮説と対立仮説は次のとおりです。`,
  },
  [String.raw`$p_0$ is the comparison value`]: {
    ko: String.raw`$p_0$: 비교 기준값`,
    zh: String.raw`$p_0$：参考值`,
    ja: String.raw`$p_0$：比較の基準値`,
  },
  [String.raw`This calculator is useful for tests concerning whether a mean, $\mu$, is equal to a reference value, $\mu_0$. The Null and Alternative hypotheses are`]: {
    ko: String.raw`평균 $\mu$가 기준값 $\mu_0$와 같은지 검정할 때 쓰는 계산기입니다. 귀무가설과 대립가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于检验均值 $\mu$ 是否等于参考值 $\mu_0$。零假设与备择假设为：`,
    ja: String.raw`平均 $\mu$ が基準値 $\mu_0$ と等しいかを検定するときに使います。帰無仮説と対立仮説は次のとおりです。`,
  },
  [String.raw`The Self-Controlled Case Series (SCCS) method was originally developed by Farrington (1995) to compare relative incidence of adverse events following vaccination. In brief, the method compares incidence in a 'risk' time period shortly following exposure (vaccination) to the remainder of the observation period, the control period. Since it's initial development the SCCS method has been expanded in several ways, and has been used in a wide variety of pharmacoepidemiology studies. A salient feature of the method is that factors that do not vary with time (e.g. sex, race) are inherently accounted for.`]: {
    ko: String.raw`자기대조 환자군(Self-Controlled Case Series, SCCS) 연구 방법은 백신 접종 뒤 이상반응의 상대 발생률을 비교하려고 Farrington(1995)이 처음 개발했습니다. 노출(접종) 직후의 짧은 위험 기간과 나머지 관찰 기간인 대조 기간의 발생률을 비교하는 방법입니다. 그 뒤로 여러 방향으로 확장되어 다양한 약물역학 연구에 쓰였습니다. 성별이나 인종처럼 시간에 따라 변하지 않는 요인이 저절로 보정된다는 점이 큰 특징입니다.`,
    zh: String.raw`自身对照病例系列（Self-Controlled Case Series，SCCS）方法最初由 Farrington（1995）提出，用于比较疫苗接种后不良事件的相对发病率。简言之，该方法将暴露（接种）后较短的风险期内的发病率与其余观察期（即对照期）的发病率进行比较。此后该方法得到多方面扩展，并被用于各种药物流行病学研究。其突出特点是，不随时间变化的因素（如性别、种族）会自动得到控制。`,
    ja: String.raw`自己対照ケースシリーズ(Self-Controlled Case Series、SCCS)法は、ワクチン接種後の有害事象の相対発生率を比較するために、Farrington(1995)が最初に開発した方法です。曝露(接種)直後の短いリスク期間の発生率を、残りの観察期間である対照期間の発生率と比較します。その後さまざまに拡張され、幅広い薬剤疫学研究で使われています。性別や人種のように時間とともに変化しない要因が自動的に調整されることが大きな特徴です。`,
  },
  [String.raw`Suppose each individual spends $ r$ proportion of the observation period in the exposed time period, and let $\rho=e^{\gamma}$ represent the relative incidence; i.e. incidence is increased by a factor of $\rho$ in the exposed period compared to the control period. The hypotheses to be tested are`]: {
    ko: String.raw`각 대상자의 관찰 기간 가운데 노출 기간의 비율을 $ r$이라 하고, 상대 발생률을 $\rho=e^{\gamma}$라 합시다. 즉 노출 기간의 발생률은 대조 기간의 $\rho$배입니다. 검정할 가설은 다음과 같습니다.`,
    zh: String.raw`设每名个体的暴露期占观察期的比例为 $ r$，并以 $\rho=e^{\gamma}$ 表示相对发病率，即暴露期的发病率为对照期的 $\rho$ 倍。要检验的假设为：`,
    ja: String.raw`各対象者の観察期間のうち曝露期間が占める割合を $ r$ とし、相対発生率を $\rho=e^{\gamma}$ とします。つまり、曝露期間の発生率は対照期間の $\rho$ 倍です。検定する仮説は次のとおりです。`,
  },
  [String.raw`This calculator implements the second method (i.e. alternative 2) for computing sample size for SCCS studies presented by Musonda et al. (2006). These computation formulas are based on the sampling distribution of $\gamma=\log(\rho)$.`]: {
    ko: String.raw`이 계산기는 Musonda 등(2006)이 제시한 SCCS 연구의 표본 수 계산법 가운데 두 번째 방법(alternative 2)을 씁니다. 계산식은 $\gamma=\log(\rho)$의 표본분포를 바탕으로 합니다.`,
    zh: String.raw`本计算器采用 Musonda 等（2006）提出的 SCCS 研究样本量计算方法中的第二种方法（即 alternative 2）。这些公式基于 $\gamma=\log(\rho)$ 的抽样分布。`,
    ja: String.raw`この計算ツールは、Musondaら(2006)が示したSCCS研究のサンプルサイズ計算法のうち、2番目の方法(alternative 2)を使います。計算式は $\gamma=\log(\rho)$ の標本分布に基づきます。`,
  },
  [String.raw`Under the null hypothesis $\gamma$ is approximately distributed`]: {
    ko: String.raw`귀무가설에서 $\gamma$는 근사적으로 다음 분포를 따릅니다.`,
    zh: String.raw`在零假设下，$\gamma$ 近似服从以下分布：`,
    ja: String.raw`帰無仮説のもとで、$\gamma$ は近似的に次の分布に従います。`,
  },
  [String.raw`where $ n$ is the number of individuals exposed during the observation period. Under the alternative hypothesis $\gamma$ is approximately distributed`]: {
    ko: String.raw`$ n$은 관찰 기간에 노출된 대상자 수입니다. 대립가설에서 $\gamma$는 근사적으로 다음 분포를 따릅니다.`,
    zh: String.raw`其中 $ n$ 为观察期内暴露的个体数。在备择假设下，$\gamma$ 近似服从以下分布：`,
    ja: String.raw`$ n$ は観察期間中に曝露した対象者の数です。対立仮説のもとで、$\gamma$ は近似的に次の分布に従います。`,
  },
  [String.raw`This leads to the below formulas for power and sample size.`]: {
    ko: String.raw`여기에서 아래의 검정력과 표본 수 계산식을 얻습니다.`,
    zh: String.raw`由此得到下面的检验效能和样本量公式。`,
    ja: String.raw`ここから、以下の検出力とサンプルサイズの式が得られます。`,
  },
  [String.raw`This calculator is useful for tests concerning whether a mean, $\mu$, is equal to a reference value, $\mu_0$. The Null and Alternative hypotheses are either:`]: {
    ko: String.raw`평균 $\mu$가 기준값 $\mu_0$와 같은지 검정할 때 쓰는 계산기입니다. 귀무가설과 대립가설은 다음 두 가지 가운데 하나입니다.`,
    zh: String.raw`本计算器用于检验均值 $\mu$ 是否等于参考值 $\mu_0$。零假设与备择假设为以下两种之一：`,
    ja: String.raw`平均 $\mu$ が基準値 $\mu_0$ と等しいかを検定するときに使います。帰無仮説と対立仮説は、次の2つのうちのどちらかです。`,
  },
  [String.raw`This calculator is useful when we wish to test whether a mean, $\mu$, is different from a gold standard reference value, $\mu_0$. For example, we may wish to test whether a new product is equivalent to an existing, industry standard product. Here, the 'burden of proof', so to speak, falls on the new product; that is, equivalence is actually represented by the alternative, rather than the null hypothesis.`]: {
    ko: String.raw`평균 $\mu$가 표준이 되는 기준값 $\mu_0$와 동등한지 검정할 때 쓰는 계산기입니다. 예를 들어 새 제품이 이미 쓰이는 업계 표준 제품과 동등한지 검정할 수 있습니다. 이때 입증 책임은 새 제품에 있습니다. 그래서 동등하다는 주장은 귀무가설이 아니라 대립가설이 됩니다.`,
    zh: String.raw`本计算器用于检验均值 $\mu$ 与金标准参考值 $\mu_0$ 是否等效。例如，我们可能想检验一种新产品是否与现有的行业标准产品等效。此时举证责任在新产品一方，也就是说，等效由备择假设而不是零假设来表示。`,
    ja: String.raw`平均 $\mu$ が標準となる基準値 $\mu_0$ と同等かを検定するときに使います。たとえば、新しい製品が既存の業界標準の製品と同等かを検定する場合です。このとき立証責任は新しい製品の側にあります。そのため、同等であることは帰無仮説ではなく対立仮説で表します。`,
  },
  [String.raw`This calculator is useful for the types of tests known as non-inferiority and superiority tests. Whether the null hypothesis represents 'non-inferiority' or 'superiority' depends on the context and whether the non-inferiority/superiority margin, $\delta$, is positive or negative. In this setting, we wish to test whether a mean, $\mu$, is non-inferior/superior to a reference value, $\mu_0$. The idea is that statistically significant differences between the mean and the reference value may not be of interest unless the difference is greater than a threshold, $\delta$. This is particularly popular in clinical studies, where the margin is chosen based on clinical judgement and subject-domain knowledge. The hypotheses to test are`]: {
    ko: String.raw`비열등성 검정과 우월성 검정에 쓰는 계산기입니다. 비열등성을 검정하는지 우월성을 검정하는지는 상황과 한계값 $\delta$의 부호에 따라 정해집니다. 여기서는 평균 $\mu$가 기준값 $\mu_0$보다 열등하지 않은지, 또는 우월한지 검정합니다. 평균과 기준값이 통계적으로 유의하게 다르더라도 차이가 기준 $\delta$보다 크지 않으면 의미가 없을 수 있다는 생각에서 나온 방법입니다. 임상 연구에서 많이 쓰며, 한계값은 임상적 판단과 해당 분야의 지식에 따라 정합니다. 검정할 가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于非劣效检验和优效检验。零假设表示非劣效还是优效，取决于具体情形以及非劣效/优效界值 $\delta$ 的正负。这里要检验均值 $\mu$ 是否非劣于或优于参考值 $\mu_0$。其思路是：即使均值与参考值的差异具有统计学意义，若差异未超过阈值 $\delta$，也可能没有实际意义。这种方法在临床研究中尤为常用，界值根据临床判断和专业知识确定。要检验的假设为：`,
    ja: String.raw`非劣性検定と優越性検定に使います。非劣性と優越性のどちらを検定するかは、状況と、非劣性・優越性マージン $\delta$ の正負によって決まります。ここでは、平均 $\mu$ が基準値 $\mu_0$ に対して非劣性または優越性を示すかを検定します。平均と基準値の差が統計的に有意であっても、しきい値 $\delta$ を超えなければ意味がないことがある、という考え方に基づく方法です。臨床研究で特によく使われ、マージンは臨床的な判断とその分野の知識に基づいて決めます。検定する仮説は次のとおりです。`,
  },
  [String.raw`and $\delta$ is the superiority or non-inferiority margin.`]: {
    ko: String.raw`$\delta$는 우월성 또는 비열등성 한계입니다.`,
    zh: String.raw`其中 $\delta$ 为优效或非劣效界值。`,
    ja: String.raw`$\delta$ は優越性または非劣性マージンです。`,
  },
  [String.raw`This calculator is useful when we wish to test whether a proportion, $p$, is different from a gold standard reference value, $p_0$. For example, we may wish to test whether a new product is equivalent to an existing, industry standard product. Here, the 'burden of proof', so to speak, falls on the new product; that is, equivalence is actually represented by the alternative, rather than the null hypothesis.`]: {
    ko: String.raw`비율 $p$가 표준이 되는 기준값 $p_0$와 동등한지 검정할 때 쓰는 계산기입니다. 예를 들어 새 제품이 이미 쓰이는 업계 표준 제품과 동등한지 검정할 수 있습니다. 이때 입증 책임은 새 제품에 있습니다. 그래서 동등하다는 주장은 귀무가설이 아니라 대립가설이 됩니다.`,
    zh: String.raw`本计算器用于检验率 $p$ 与金标准参考值 $p_0$ 是否等效。例如，我们可能想检验一种新产品是否与现有的行业标准产品等效。此时举证责任在新产品一方，也就是说，等效由备择假设而不是零假设来表示。`,
    ja: String.raw`割合 $p$ が標準となる基準値 $p_0$ と同等かを検定するときに使います。たとえば、新しい製品が既存の業界標準の製品と同等かを検定する場合です。このとき立証責任は新しい製品の側にあります。そのため、同等であることは帰無仮説ではなく対立仮説で表します。`,
  },
  [String.raw`This calculator is useful for the types of tests known as non-inferiority and superiority tests. Whether the null hypothesis represents 'non-inferiority' or 'superiority' depends on the context and whether the non-inferiority/superiority margin, $\delta$, is positive or negative. In this setting, we wish to test whether a proportion, $p$, is non-inferior/superior to a reference value, $p_0$. The idea is that statistically significant differences between the proportion and the reference value may not be of interest unless the difference is greater than a threshold, $\delta$. This is particularly popular in clinical studies, where the margin is chosen based on clinical judgement and subject-domain knowledge. The hypotheses to test are`]: {
    ko: String.raw`비열등성 검정과 우월성 검정에 쓰는 계산기입니다. 비열등성을 검정하는지 우월성을 검정하는지는 상황과 한계값 $\delta$의 부호에 따라 정해집니다. 여기서는 비율 $p$가 기준값 $p_0$보다 열등하지 않은지, 또는 우월한지 검정합니다. 비율과 기준값이 통계적으로 유의하게 다르더라도 차이가 기준 $\delta$보다 크지 않으면 의미가 없을 수 있다는 생각에서 나온 방법입니다. 임상 연구에서 많이 쓰며, 한계값은 임상적 판단과 해당 분야의 지식에 따라 정합니다. 검정할 가설은 다음과 같습니다.`,
    zh: String.raw`本计算器用于非劣效检验和优效检验。零假设表示非劣效还是优效，取决于具体情形以及非劣效/优效界值 $\delta$ 的正负。这里要检验率 $p$ 是否非劣于或优于参考值 $p_0$。其思路是：即使率与参考值的差异具有统计学意义，若差异未超过阈值 $\delta$，也可能没有实际意义。这种方法在临床研究中尤为常用，界值根据临床判断和专业知识确定。要检验的假设为：`,
    ja: String.raw`非劣性検定と優越性検定に使います。非劣性と優越性のどちらを検定するかは、状況と、非劣性・優越性マージン $\delta$ の正負によって決まります。ここでは、割合 $p$ が基準値 $p_0$ に対して非劣性または優越性を示すかを検定します。割合と基準値の差が統計的に有意であっても、しきい値 $\delta$ を超えなければ意味がないことがある、という考え方に基づく方法です。臨床研究で特によく使われ、マージンは臨床的な判断とその分野の知識に基づいて決めます。検定する仮説は次のとおりです。`,
  },
  [String.raw`You can use this calculator to perform power and sample size calculations for a time-to-event analysis, sometimes called survival analysis. A two-group time-to-event analysis involves comparing the time it takes for a certain event to occur between two groups.`]: {
    ko: String.raw`생존분석의 검정력과 표본 수를 계산합니다. 생존분석은 사건이 일어날 때까지의 시간을 분석하는 방법입니다. 두 군을 분석할 때는 특정 사건이 일어나기까지 걸린 시간을 두 군 사이에서 비교합니다.`,
    zh: String.raw`本计算器用于计算事件发生时间分析（又称生存分析）的检验效能和样本量。两组的事件发生时间分析比较两组中某一事件发生所需的时间。`,
    ja: String.raw`イベント発生までの時間の解析(生存時間解析)について、検出力とサンプルサイズを計算します。2群の生存時間解析では、特定のイベントが起こるまでの時間を2群の間で比較します。`,
  },
  [String.raw`For example, we may be interested in whether there is a difference in recovery time following two different medical treatments. Or, in a marketing analysis we may be interested in whether there is a difference between two marketing campaigns with regards to the time between impression and action, where the action may be, for example, buying a product.`]: {
    ko: String.raw`예를 들어 서로 다른 두 치료를 받은 뒤 회복까지 걸리는 시간에 차이가 있는지 알아볼 수 있습니다. 마케팅 분석이라면 두 캠페인에서 광고를 본 뒤 상품 구매 같은 행동을 하기까지 걸리는 시간에 차이가 있는지 알아볼 수 있습니다.`,
    zh: String.raw`例如，我们可能想了解接受两种不同治疗后的恢复时间是否存在差异。在营销分析中，则可能想了解两个营销活动从展示到行动（例如购买产品）所需的时间是否存在差异。`,
    ja: String.raw`たとえば、2つの異なる治療の後で、回復までの時間に差があるかを調べる場合に使います。マーケティングの分析であれば、2つのキャンペーンの間で、広告の表示から商品の購入などの行動までの時間に差があるかを調べられます。`,
  },
  [String.raw`Since 'time-to-event' methods were originally developed as 'survival' methods, the primary parameter of interest is called the hazard ratio. The hazard is the probability of the event occurring in the next instant given that it hasn't yet occurred. The hazard ratio is then the ratio of the hazards between two groups Letting $\theta$ represent the hazard ratio, the hypotheses of interest are`]: {
    ko: String.raw`사건이 일어날 때까지의 시간을 분석하는 방법은 원래 생존을 분석하려고 만든 것이어서, 주된 관심 모수를 위험비라고 부릅니다. 위험은 아직 사건이 일어나지 않았을 때 바로 다음 순간에 사건이 일어날 확률이고, 위험비는 두 군의 위험을 나눈 비입니다. 위험비를 $\theta$라 하면 가설은 다음과 같습니다.`,
    zh: String.raw`由于事件发生时间方法最初是作为生存分析方法发展起来的，因此主要关注的参数称为风险比。风险是指在事件尚未发生的条件下，下一瞬间发生该事件的概率；风险比则是两组风险之比。以 $\theta$ 表示风险比，关注的假设为：`,
    ja: String.raw`イベント発生までの時間を扱う手法は、もともと生存を解析する手法として開発されたため、主に関心のあるパラメータはハザード比と呼ばれます。ハザードは、イベントがまだ起きていないという条件のもとで次の瞬間に起こる確率で、ハザード比は2群のハザードの比です。ハザード比を $\theta$ とすると、仮説は次のとおりです。`,
  },
  [String.raw`where $\theta_0$ is the hazard ratio hypothesized under the null hypothesis; $\theta_0$ can also be viewed as the non-inferiority/superiority margin, just like in the other non-inferiority/superiority calculators here. The calculator above and the formulas below use the notation that`]: {
    ko: String.raw`$\theta_0$는 귀무가설에서 가정한 위험비입니다. 이 사이트의 다른 비열등성·우월성 계산기처럼 $\theta_0$를 비열등성 또는 우월성 한계로 볼 수도 있습니다. 위의 계산기와 아래 식에서는 다음 기호를 씁니다.`,
    zh: String.raw`其中 $\theta_0$ 为零假设下设定的风险比；与本站其他非劣效/优效计算器一样，$\theta_0$ 也可以看作非劣效/优效界值。上面的计算器和下面的公式使用以下记号：`,
    ja: String.raw`$\theta_0$ は帰無仮説で仮定したハザード比です。このサイトのほかの非劣性・優越性の計算ツールと同じように、$\theta_0$ を非劣性・優越性マージンとみなすこともできます。上の計算ツールと以下の式では次の記号を使います。`,
  },
  [String.raw`$\theta$	is the hazard ratio`]: {
    ko: String.raw`$\theta$: 위험비`,
    zh: String.raw`$\theta$：风险比`,
    ja: String.raw`$\theta$：ハザード比`,
  },
  [String.raw`$\ln(\theta)$	is the natural logarithm of the hazard ratio, or the log-hazard ratio`]: {
    ko: String.raw`$\ln(\theta)$: 위험비의 자연로그(로그 위험비)`,
    zh: String.raw`$\ln(\theta)$：风险比的自然对数，即对数风险比`,
    ja: String.raw`$\ln(\theta)$：ハザード比の自然対数(対数ハザード比)`,
  },
  [String.raw`$p_E$	is the overall probability of the event occurring within the study period`]: {
    ko: String.raw`$p_E$: 연구 기간에 사건이 일어날 전체 확률`,
    zh: String.raw`$p_E$：研究期间事件发生的总体概率`,
    ja: String.raw`$p_E$：研究期間中にイベントが起こる全体の確率`,
  },
  [String.raw`$p_A$ and $p_B$	are the proportions of the sample size allotted to the two groups, named 'A' and 'B'`]: {
    ko: String.raw`$p_A$, $p_B$: 전체 표본 가운데 A군과 B군에 배정한 비율`,
    zh: String.raw`$p_A$、$p_B$：分配给 A 组和 B 组的样本占总样本的比例`,
    ja: String.raw`$p_A$、$p_B$：全サンプルのうちA群とB群に割り付ける割合`,
  },
  [String.raw`$n$	is the total sample size`]: {
    ko: String.raw`$n$: 전체 표본 수`,
    zh: String.raw`$n$：总样本量`,
    ja: String.raw`$n$：全体のサンプルサイズ`,
  },
  [String.raw`Notice that $p_B=1-p_A$.`]: {
    ko: String.raw`$p_B=1-p_A$입니다.`,
    zh: String.raw`注意 $p_B=1-p_A$。`,
    ja: String.raw`なお、$p_B=1-p_A$ です。`,
  },
  [String.raw`Since 'time-to-event' methods were originally developed as 'survival' methods, the primary parameter of interest is called the hazard ratio. The hazard is the probability of the event occurring in the next instant given that it hasn't yet occurred. The hazard ratio is then the ratio of the hazards between two groups. Letting $\theta$ represent the hazard ratio, the hypotheses of interest are`]: {
    ko: String.raw`사건이 일어날 때까지의 시간을 분석하는 방법은 원래 생존을 분석하려고 만든 것이어서, 주된 관심 모수를 위험비라고 부릅니다. 위험은 아직 사건이 일어나지 않았을 때 바로 다음 순간에 사건이 일어날 확률이고, 위험비는 두 군의 위험을 나눈 비입니다. 위험비를 $\theta$라 하면 가설은 다음과 같습니다.`,
    zh: String.raw`由于事件发生时间方法最初是作为生存分析方法发展起来的，因此主要关注的参数称为风险比。风险是指在事件尚未发生的条件下，下一瞬间发生该事件的概率；风险比则是两组风险之比。以 $\theta$ 表示风险比，关注的假设为：`,
    ja: String.raw`イベント発生までの時間を扱う手法は、もともと生存を解析する手法として開発されたため、主に関心のあるパラメータはハザード比と呼ばれます。ハザードは、イベントがまだ起きていないという条件のもとで次の瞬間に起こる確率で、ハザード比は2群のハザードの比です。ハザード比を $\theta$ とすると、仮説は次のとおりです。`,
  },
  [String.raw`where $\theta_0$ is the hazard ratio hypothesized under the null hypothesis. The calculator above and the formulas below use the notation that`]: {
    ko: String.raw`$\theta_0$는 귀무가설에서 가정한 위험비입니다. 위의 계산기와 아래 식에서는 다음 기호를 씁니다.`,
    zh: String.raw`其中 $\theta_0$ 为零假设下设定的风险比。上面的计算器和下面的公式使用以下记号：`,
    ja: String.raw`$\theta_0$ は帰無仮説で仮定したハザード比です。上の計算ツールと以下の式では次の記号を使います。`,
  },
  [String.raw`where $\delta$ is the equivalence margin, just like in the other equivalence calculators here. The calculator above and the formulas below use the notation that`]: {
    ko: String.raw`$\delta$는 이 사이트의 다른 동등성 계산기와 같은 동등성 한계입니다. 위의 계산기와 아래 식에서는 다음 기호를 씁니다.`,
    zh: String.raw`其中 $\delta$ 为等效性界值，与本站其他等效性计算器相同。上面的计算器和下面的公式使用以下记号：`,
    ja: String.raw`$\delta$ は、このサイトのほかの同等性の計算ツールと同じ同等性マージンです。上の計算ツールと以下の式では次の記号を使います。`,
  },
  [String.raw`Calculate Sample Size for Comparing 2 Means: 1-Sided`]: {
    ko: String.raw`평균 2개 비교: 두 표본, 단측 검정 표본 수 계산`,
    zh: String.raw`两个均值的比较: 两样本，单侧检验的样本量计算`,
    ja: String.raw`2つの平均の比較: 2標本、片側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Compare 2 Means: 2-Sample, 2-Sided Equality`]: {
    ko: String.raw`평균 2개 비교: 두 표본, 양측 검정 표본 수 계산`,
    zh: String.raw`两个均值的比较: 两样本，双侧检验的样本量计算`,
    ja: String.raw`2つの平均の比較: 2標本、両側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Compare 2 Means: 2-Sample Equivalence`]: {
    ko: String.raw`평균 2개 비교: 두 표본, 동등성 표본 수 계산`,
    zh: String.raw`两个均值的比较: 两样本，等效性的样本量计算`,
    ja: String.raw`2つの平均の比較: 2標本、同等性のサンプルサイズ計算`,
  },
  [String.raw`Compare 2 Means: 2-Sample Non-Inferiority or Superiority`]: {
    ko: String.raw`평균 2개 비교: 두 표본, 비열등성 또는 우월성`,
    zh: String.raw`两个均值的比较: 两样本，非劣效或优效`,
    ja: String.raw`2つの平均の比較: 2標本、非劣性または優越性`,
  },
  [String.raw`Calculate Sample Size Needed to Compare 2 Proportions: 2-Sample, 1-Sided`]: {
    ko: String.raw`비율 2개 비교: 두 표본, 단측 검정 표본 수 계산`,
    zh: String.raw`两个率的比较: 两样本，单侧检验的样本量计算`,
    ja: String.raw`2つの割合の比較: 2標本、片側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Compare 2 Proportions: 2-Sample, 2-Sided Equality`]: {
    ko: String.raw`비율 2개 비교: 두 표본, 양측 검정 표본 수 계산`,
    zh: String.raw`两个率的比较: 两样本，双侧检验的样本量计算`,
    ja: String.raw`2つの割合の比較: 2標本、両側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Compare 2 Proportions: 2-Sample Equivalence`]: {
    ko: String.raw`비율 2개 비교: 두 표본, 동등성 표본 수 계산`,
    zh: String.raw`两个率的比较: 两样本，等效性的样本量计算`,
    ja: String.raw`2つの割合の比較: 2標本、同等性のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Compare 2 Proportions: 2-Sample Non-Inferiority or Superiority`]: {
    ko: String.raw`비율 2개 비교: 두 표본, 비열등성 또는 우월성 표본 수 계산`,
    zh: String.raw`两个率的比较: 两样本，非劣效或优效的样本量计算`,
    ja: String.raw`2つの割合の比較: 2標本、非劣性または優越性のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Compare k Means: 1-Way ANOVA Pairwise, 1-Sided`]: {
    ko: String.raw`평균 k개 비교: 일원분산분석 짝비교, 단측 검정 표본 수 계산`,
    zh: String.raw`k 个均值的比较: 单因素方差分析两两比较，单侧检验的样本量计算`,
    ja: String.raw`k個の平均の比較: 一元配置分散分析の対比較、片側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Compare k Means: 1-Way ANOVA Pairwise, 2-Sided Equality`]: {
    ko: String.raw`평균 k개 비교: 일원분산분석 짝비교, 양측 검정 표본 수 계산`,
    zh: String.raw`k 个均值的比较: 单因素方差分析两两比较，双侧检验的样本量计算`,
    ja: String.raw`k個の平均の比較: 一元配置分散分析の対比較、両側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Compare k Proportions: 1-Way ANOVA Pairwise`]: {
    ko: String.raw`비율 k개 비교: 일원분산분석 짝비교 표본 수 계산`,
    zh: String.raw`k 个率的比较: 单因素方差分析两两比较的样本量计算`,
    ja: String.raw`k個の割合の比較: 一元配置分散分析の対比較のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Compare Paired Proportions: McNemar's Z-test, 1-Sided`]: {
    ko: String.raw`대응 비율 비교: McNemar Z 검정, 단측 검정 표본 수 계산`,
    zh: String.raw`配对率的比较: McNemar Z 检验，单侧检验的样本量计算`,
    ja: String.raw`対応のある割合の比較: McNemarのZ検定、片側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Compare Paired Proportions: McNemar's Z-test, 2-Sided Equality`]: {
    ko: String.raw`대응 비율 비교: McNemar Z 검정, 양측 검정 표본 수 계산`,
    zh: String.raw`配对率的比较: McNemar Z 检验，双侧检验的样本量计算`,
    ja: String.raw`対応のある割合の比較: McNemarのZ検定、両側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test Odds Ratio: Equality`]: {
    ko: String.raw`오즈비 검정: 양측 검정 표본 수 계산`,
    zh: String.raw`比值比的检验: 双侧检验的样本量计算`,
    ja: String.raw`オッズ比の検定: 両側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test Odds Ratio: Equivalence`]: {
    ko: String.raw`오즈비 검정: 동등성 표본 수 계산`,
    zh: String.raw`比值比的检验: 等效性的样本量计算`,
    ja: String.raw`オッズ比の検定: 同等性のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test Odds Ratio: Non-Inferiority or Superiority`]: {
    ko: String.raw`오즈비 검정: 비열등성 또는 우월성 표본 수 계산`,
    zh: String.raw`比值比的检验: 非劣效或优效的样本量计算`,
    ja: String.raw`オッズ比の検定: 非劣性または優越性のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Other: 1-Sample Binomial`]: {
    ko: String.raw`단일 표본, 이항분포 표본 수 계산`,
    zh: String.raw`单样本，二项分布的样本量计算`,
    ja: String.raw`1標本、二項分布のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Other: 1-Sample Normal`]: {
    ko: String.raw`단일 표본, 정규분포 표본 수 계산`,
    zh: String.raw`单样本，正态分布的样本量计算`,
    ja: String.raw`1標本、正規分布のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test Relative Incidence in Self Controlled Case Series Studies: SCCS, Alt-2`]: {
    ko: String.raw`자기대조 환자군 연구의 상대 발생률 검정: SCCS, Alt-2 표본 수 계산`,
    zh: String.raw`自身对照病例系列研究的相对发病率检验: SCCS，Alt-2的样本量计算`,
    ja: String.raw`自己対照ケースシリーズ研究の相対発生率の検定: SCCS、Alt-2のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test 1 Mean: 1-Sample, 1-Sided`]: {
    ko: String.raw`평균 1개 검정: 단일 표본, 단측 검정 표본 수 계산`,
    zh: String.raw`单个均值的检验: 单样本，单侧检验的样本量计算`,
    ja: String.raw`1つの平均の検定: 1標本、片側検定のサンプルサイズ計算`,
  },
  [String.raw`Test 1 Mean: 1-Sample, 2-Sided Equality`]: {
    ko: String.raw`평균 1개 검정: 단일 표본, 양측 검정`,
    zh: String.raw`单个均值的检验: 单样本，双侧检验`,
    ja: String.raw`1つの平均の検定: 1標本、両側検定`,
  },
  [String.raw`Calculate Sample Size Needed to Test 1 Mean: 1-Sample Equivalence`]: {
    ko: String.raw`평균 1개 검정: 단일 표본, 동등성 표본 수 계산`,
    zh: String.raw`单个均值的检验: 单样本，等效性的样本量计算`,
    ja: String.raw`1つの平均の検定: 1標本、同等性のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test 1 Mean: 1-Sample Non-Inferiority or Superiority`]: {
    ko: String.raw`평균 1개 검정: 단일 표본, 비열등성 또는 우월성 표본 수 계산`,
    zh: String.raw`单个均值的检验: 单样本，非劣效或优效的样本量计算`,
    ja: String.raw`1つの平均の検定: 1標本、非劣性または優越性のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test 1 Proportion: 1-Sample, 1-Sided`]: {
    ko: String.raw`비율 1개 검정: 단일 표본, 단측 검정 표본 수 계산`,
    zh: String.raw`单个率的检验: 单样本，单侧检验的样本量计算`,
    ja: String.raw`1つの割合の検定: 1標本、片側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test 1 Proportion: 1-Sample, 2-Sided Equality`]: {
    ko: String.raw`비율 1개 검정: 단일 표본, 양측 검정 표본 수 계산`,
    zh: String.raw`单个率的检验: 单样本，双侧检验的样本量计算`,
    ja: String.raw`1つの割合の検定: 1標本、両側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test 1 Proportion: 1-Sample Equivalence`]: {
    ko: String.raw`비율 1개 검정: 단일 표본, 동등성 표본 수 계산`,
    zh: String.raw`单个率的检验: 单样本，等效性的样本量计算`,
    ja: String.raw`1つの割合の検定: 1標本、同等性のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test 1 Proportion: 1-Sample Non-Inferiority or Superiority`]: {
    ko: String.raw`비율 1개 검정: 단일 표본, 비열등성 또는 우월성 표본 수 계산`,
    zh: String.raw`单个率的检验: 单样本，非劣效或优效的样本量计算`,
    ja: String.raw`1つの割合の検定: 1標本、非劣性または優越性のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test Time-To-Event Data: Cox PH 1-Sided, non-inferiority, or superiority`]: {
    ko: String.raw`생존분석: Cox 비례위험, 단측·비열등성·우월성 표본 수 계산`,
    zh: String.raw`生存数据的检验: Cox 比例风险，单侧、非劣效或优效的样本量计算`,
    ja: String.raw`生存時間データの検定: Cox比例ハザード、片側・非劣性・優越性のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test Time-To-Event Data: Cox PH, 2-Sided Equality`]: {
    ko: String.raw`생존분석: Cox 비례위험, 양측 검정 표본 수 계산`,
    zh: String.raw`生存数据的检验: Cox 比例风险，双侧检验的样本量计算`,
    ja: String.raw`生存時間データの検定: Cox比例ハザード、両側検定のサンプルサイズ計算`,
  },
  [String.raw`Calculate Sample Size Needed to Test Time-To-Event Data: Cox PH, Equivalence`]: {
    ko: String.raw`생존분석: Cox 비례위험, 동등성 표본 수 계산`,
    zh: String.raw`生存数据的检验: Cox 比例风险，等效性的样本量计算`,
    ja: String.raw`生存時間データの検定: Cox比例ハザード、同等性のサンプルサイズ計算`,
  },
};
