import type { ReactElement } from "react";
import type { Hypothesis } from "@/lib/nav";
import { cn } from "@/lib/utils";

/** 수직선 위의 가설. 검은색은 귀무가설, 청록색은 대립가설이 맞는 범위, 세로선은 동등성·비열등성 한계다. 48×32 좌표에 그린다. */
const hypotheses: Record<Hypothesis, ReactElement> = {
  twoSided: (
    <>
      <path className="pic-result" d="M2 8H16V20H2ZM32 8H46V20H32Z" />
      <circle className="pic-ink" cx="24" cy="14" r="5" />
      <path className="pic-thin" d="M2 28H46" />
    </>
  ),
  oneSided: (
    <>
      <path className="pic-soft" d="M2 8H9V20H2Z" />
      <circle className="pic-ink" cx="17" cy="14" r="5" />
      <path className="pic-result" d="M25 8H46V20H25Z" />
      <path className="pic-thin" d="M2 28H46" />
    </>
  ),
  margin: (
    <>
      <path className="pic-ink" d="M2 8H16V20H2Z" />
      <path className="pic-result" d="M22 8H46V20H22Z" />
      <path className="pic-thin" d="M19 2V28M2 28H46" />
    </>
  ),
  equivalence: (
    <>
      <path className="pic-ink" d="M2 8H10V20H2ZM38 8H46V20H38Z" />
      <path className="pic-result" d="M16 8H32V20H16Z" />
      <path className="pic-thin" d="M13 2V28M35 2V28M2 28H46" />
    </>
  ),
};

export function HypothesisPictogram({ hypothesis, className }: { hypothesis: Hypothesis; className?: string }) {
  return (
    <svg className={cn("pic", className)} viewBox="0 0 48 32" aria-hidden="true">
      {hypotheses[hypothesis]}
    </svg>
  );
}

/** openstat 포털 홈에서 이 앱을 나타내는 그림. 두 가설의 분포에서 칠한 넓이가 검정력이다. */
export function PowerPictogram({ className }: { className?: string }) {
  return (
    <svg className={cn("pic", className)} viewBox="0 0 96 64" aria-hidden="true">
      <path className="pic-soft" d="M37 58 37 56.8 39 55.9 41 54.6 43 52.5 45 49.7 47 45.9 49 41.1 51 35.5 V58Z" />
      <path className="pic-ink-line" d="M7 56.8 9 55.9 11 54.6 13 52.5 15 49.7 17 45.9 19 41.1 21 35.5 23 29.3 25 22.9 27 17 29 12.2 31 9.1 33 8 35 9.1 37 12.2 39 17 41 22.9 43 29.3 45 35.5 47 41.1 49 45.9 51 49.7 53 52.5 55 54.6 57 55.9 59 56.8" />
      <path className="pic-result" d="M51 58V35.5L53 29.3 55 22.9 57 17 59 12.2 61 9.1 63 8 65 9.1 67 12.2 69 17 71 22.9 73 29.3 75 35.5 77 41.1 79 45.9 81 49.7 83 52.5 85 54.6 87 55.9 89 56.8 V58Z" />
      <path className="pic-thin" d="M51 4V58M4 59H92" />
    </svg>
  );
}
