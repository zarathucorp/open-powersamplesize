import type { Description } from "@/lib/description";

export const description: Description = {
  title: "Calculate Sample Size Needed to Test 1 Mean: 1-Sample, 1-Sided",
  summary: `This calculator is useful for tests concerning whether a mean, $\\mu$, is equal to a reference value, $\\mu_0$. The Null and Alternative hypotheses are either:
$H_0: \\mu = \\mu_0 \\\\ H_1: \\mu < \\mu_0$
or
$H_0: \\mu = \\mu_0 \\\\ H_1: \\mu > \\mu_0$
`,
  formulas: `This calculator uses the following formulas to compute sample size and power, respectively:
$n = \\left( \\sigma\\frac{z_{1-\\alpha} + z_{1-\\beta}}{\\mu - \\mu_0} \\right)^2$
$1-\\beta = \\Phi\\left( \\frac{|\\mu - \\mu_0|}{\\sigma / \\sqrt{n}} - z_{1-\\alpha} \\right)$
where:
$n$ is sample size
$\\sigma$ is standard deviation
$\\Phi$ is the standard Normal distribution function
$\\Phi^{-1}$ is the standard Normal quantile function
$\\alpha$ is Type I error
$\\beta$ is Type II error, meaning $1-\\beta$ is power`,
  rCode: `mu=115
mu0=120
sd=24
alpha=0.05
beta=0.20
(n=(sd*(qnorm(1-alpha)+qnorm(1-beta))/(mu-mu0))^2)
ceiling(n)# 143
z=(mu-mu0)/sd*sqrt(n)
(Power=pnorm(abs(z)-qnorm(1-alpha)))`,
  references: [
    "Rosner B. 2010. Fundamentals of Biostatistics. 7th Ed. Brooks/Cole. page 224 and 230.",
  ],
};
