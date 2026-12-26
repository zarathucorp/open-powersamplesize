import type { Description } from "@/lib/description";

export const description: Description = {
  title: "Calculate Sample Size Needed to Test Relative Incidence in Self Controlled Case Series Studies: SCCS, Alt-2",
  summary: `The Self-Controlled Case Series (SCCS) method was originally developed by Farrington (1995) to compare relative incidence of adverse events following vaccination. In brief, the method compares incidence in a 'risk' time period shortly following exposure (vaccination) to the remainder of the observation period, the control period. Since it's initial development the SCCS method has been expanded in several ways, and has been used in a wide variety of pharmacoepidemiology studies. A salient feature of the method is that factors that do not vary with time (e.g. sex, race) are inherently accounted for.

Suppose each individual spends $ r$ proportion of the observation period in the exposed time period, and let $\\rho=e^{\\gamma}$ represent the relative incidence; i.e. incidence is increased by a factor of $\\rho$ in the exposed period compared to the control period. The hypotheses to be tested are

$H_0:\\rho=1$
$H_1:\\rho \\neq 1$

This calculator implements the second method (i.e. alternative 2) for computing sample size for SCCS studies presented by Musonda et al. (2006). These computation formulas are based on the sampling distribution of $\\gamma=\\log(\\rho)$.

Under the null hypothesis $\\gamma$ is approximately distributed

$ N\\left(0\\;,\\;\\frac{1}{n r (1-r)}\\right),$

where $ n$ is the number of individuals exposed during the observation period. Under the alternative hypothesis $\\gamma$ is approximately distributed

$ N\\left(\\gamma\\;,\\;\\frac{(pr+1-r)^2}{npr(1-r)}\\right).$

This leads to the below formulas for power and sample size.`,
  formulas: `This calculator uses the following formulas to compute sample size and power, respectively:

$n=\\left(\\frac{z_{1-\\alpha/2}+z_{1-\\beta}(\\rho r + 1 - r)/\\sqrt{\\rho}}{\\sqrt{r(1-r)}\\log(\\rho)}\\right)^2$
$1-\\beta= \\Phi\\left( \\frac{\\gamma\\sqrt{n\\rho r(1-r)} - z_{1-\\alpha/2}\\sqrt{\\rho}}{\\rho r + 1 - r} \\right)$

where

$n$ is sample size
$\\Phi$ is the standard Normal distribution function
$\\Phi^{-1}$ is the standard Normal quantile function
$\\alpha$ is Type I error
$\\beta$ is Type II error, meaning $1-\\beta$ is power`,
  rCode: `p=3
r=42/365
alpha=0.05
beta=0.20
(n=(qnorm(1-alpha/2)+qnorm(1-beta)*(p*r+1-r)/sqrt(p))^2/(r*(1-r)*log(p)^2))
ceiling(n)# 54
(Power=pnorm((log(p)*sqrt(n*p*r*(1-r))-qnorm(1-alpha/2)*sqrt(p))/(p*r+1-r)))`,
  references: [
    "Musonda, P, CP Farrington, HJ Whitaker. 2006. Sample sizes for self-controlled case series studies. Statistics in Medicine 25:2618-2631. page 2621.",
    "Farrington CP. 1995. Relative incidence estimation from case series for vaccine safety evaluation. Biometrics 51:228-235. page 228.",
  ],
};
