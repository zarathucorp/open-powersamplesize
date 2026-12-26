import type { Description } from "@/lib/description";

export const description: Description = {
  title: "Calculate Sample Size Needed to Test 1 Proportion: 1-Sample, 1-Sided",
  summary: `This calculator is useful for tests concerning whether a proportion, $p$, is equal to a reference value, $p_0$. The Null and Alternative hypotheses are

$H_0:p=p_0$
$H_1:p\\lt p_0$

or
$H_0:p=p_0$
$H_1:p\\gt p_0$
`,
  formulas: `This calculator uses the following formulas to compute sample size and power, respectively:
                       $n=p_0(1-p_0)\\left(\\frac{z_{1-\\alpha}+z_{1-\\beta}\\sqrt{\\frac{p(1-p)}{p_0(1-p_0)}}}{p-p_0}\\right)^2$
$1-\\beta=\\Phi\\left(\\sqrt{\\frac{p_0(1-p_0)}{p(1-p)}}\\left(\\frac{|p-p_0|\\sqrt{n}}{\\sqrt{p_0(1-p_0)}}-z_{1-\\alpha}\\right)\\right)$
where

$n$ is sample size
$p_0$ is the comparison value
$\\Phi$ is the standard Normal distribution function
$\\Phi^{-1}$ is the standard Normal quantile function
$\\alpha$ is Type I error
$\\beta$ is Type II error, meaning $1-\\beta$ is power`,
  rCode: `p=0.05
p0=0.02
alpha=0.05
beta=0.20
(n=p0*(1-p0)*((qnorm(1-alpha)+qnorm(1-beta)*sqrt(p*(1-p)/p0/(1-p0)))/(p-p0))^2)
ceiling(n) # 191
z=(p-p0)/sqrt(p0*(1-p0)/n)(Power=pnorm(sqrt(p0*(1-p0)/p/(1-p))*(abs(z)-qnorm(1-alpha))))`,
  references: [
    "Chow S, Shao J, Wang H. 2008. Sample Size Calculations in Clinical Research. 2nd Ed. Chapman & Hall/CRC Biostatistics Series. page 85.",
  ],
};
