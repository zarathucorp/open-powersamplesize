"use client";

import { useState, useEffect, useCallback } from "react";
import { jStat } from "jstat";
import { CalculatorInputArea } from "@/components/calculator/CalculatorInputArea";
import { PlotSection } from "@/components/calculator/PlotSection";
import { plotColors } from "@/lib/plot-colors";
import { useLang } from "@/components/lang-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// 계산기에 필요한 파라미터를 정의하세요.
type CalcParams = {
    alpha: number;
    power: string | null;
    sampleSize: number | null;
    pA: number;
    pB: number;
    delta: number;
    kappa: number;
};

type PlotDataPoint = {
    [key: string]: number | null;
};

type ValidationErrors = {
    power?: string;
    pA?: string;
    pB?: string;
    delta?: string;
    kappa?: string;
    general?: string;
};

// 계산기 페이지에 맞게 컴포넌트 이름을 변경하세요.
export default function OddsRatioEquivalenceCalculator({ children }: { children: React.ReactNode }) {
    const { t } = useLang();
    const [solveFor, setSolveFor] = useState<string>("sampleSize");
    // 초기 파라미터 값을 설정하세요.
    const [params, setParams] = useState<CalcParams>({
        power: "0.8000",
        sampleSize: 366,
        alpha: 0.05,
        pA: 0.25,
        pB: 0.25,
        delta: 0.50,
        kappa: 1,
    });
    const [plotData, setPlotData] = useState<PlotDataPoint[]>([]);
    const [xAxisVar, setXAxisVar] = useState<string>("pA"); // 가장 처음 나오는 값을 기본 x축 변수로 설정하세요.
    const [xAxisMin, setXAxisMin] = useState<number>(0); // 고정
    const [xAxisMax, setXAxisMax] = useState<number>(0); // 고정
    const [yAxisVars, setYAxisVars] = useState<string[]>([]);
    const [lineColors, setLineColors] = useState<{ [key: string]: string }>({});
    const [errors, setErrors] = useState<ValidationErrors>({});

    useEffect(() => {
        const { pA, pB, delta, kappa } = params;
        if (xAxisVar === 'delta') {
            const OR = (pA && pB) ? Math.abs(Math.log((pA * (1 - pB)) / (pB * (1 - pA)))) : 0;
            setXAxisMin(Math.max(OR * 1.01, delta * 0.5));
            setXAxisMax(delta * 1.5);
        } else if (xAxisVar === 'pA') {
            setXAxisMin(Math.max(0.01, pA * 0.5));
            setXAxisMax(Math.min(0.99, pA * 1.5));
        } else if (xAxisVar === 'pB') {
            setXAxisMin(Math.max(0.01, pB * 0.5));
            setXAxisMax(Math.min(0.99, pB * 1.5));
        } else if (xAxisVar === 'kappa') {
            setXAxisMin(Math.max(0.1, kappa * 0.5));
            setXAxisMax(kappa * 1.5);
        }
    }, [xAxisVar, params]);

    const validate = () => {
        const newErrors: ValidationErrors = {};
        const { power, pA, pB, delta, kappa } = params;
        if (power) {
            const powerValue = parseFloat(power);
            if (powerValue <= 0 || powerValue >= 1) {
                newErrors.power = "Power must be between 0 and 1.";
            }
        }
        if (pA <= 0 || pA >= 1) {
            newErrors.pA = "p(Outcome in Group A) must be between 0 and 1.";
        }
        if (pB <= 0 || pB >= 1) {
            newErrors.pB = "p(Outcome in Group B) must be between 0 and 1.";
        }
        if (delta <= 0) {
            newErrors.delta = "Equivalence margin (δ) must be greater than 0.";
        }
        if (kappa <= 0) {
            newErrors.kappa = "Sample size ratio (κ) must be greater than 0.";
        }

        if (pA > 0 && pA < 1 && pB > 0 && pB < 1 && delta > 0) {
            const OR = (pA * (1 - pB)) / (pB * (1 - pA));
            if (Math.abs(Math.log(OR)) >= delta) {
                newErrors.general = "Equivalence margin (δ) must be greater than |ln(OR)|.";
            }
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const calculateSampleSize = useCallback((power: number, pA: number, pB: number, delta: number, kappa: number, alpha: number): number | null => {
        if (pA <= 0 || pA >= 1 || pB <= 0 || pB >= 1 || delta <= 0 || kappa <= 0 || power <= 0 || power >= 1 || alpha <= 0 || alpha >= 1) return null;
        const OR = (pA * (1 - pB)) / (pB * (1 - pA));
        if (Math.abs(Math.log(OR)) >= delta) return null;
        const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);
        const beta = 1 - power;
        const z_beta_2 = jStat.normal.inv(1 - beta / 2, 0, 1);
        const term1 = 1 / (kappa * pA * (1 - pA)) + 1 / (pB * (1 - pB));
        const term2 = Math.pow((z_alpha + z_beta_2) / (Math.abs(Math.log(OR)) - delta), 2);
        const nB = term1 * term2;
        return Math.ceil(nB);
    }, []);

    const calculatePower = useCallback((nB: number, pA: number, pB: number, delta: number, kappa: number, alpha: number): number | null => {
        if (nB <= 0 || pA <= 0 || pA >= 1 || pB <= 0 || pB >= 1 || delta <= 0 || kappa <= 0 || alpha <= 0 || alpha >= 1) return null;
        const OR = (pA * (1 - pB)) / (pB * (1 - pA));
        const lnOR = Math.log(OR);
        const term1 = 1 / (kappa * pA * (1 - pA)) + 1 / (pB * (1 - pB));
        if (term1 <= 0) return null;
        const sigma = Math.sqrt(term1 / nB);
        if (sigma === 0) return null;
        const z = (Math.abs(lnOR) - delta) / sigma;
        const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);
        const power = 2 * (jStat.normal.cdf(z - z_alpha, 0, 1) + jStat.normal.cdf(-z - z_alpha, 0, 1)) - 1;
        return power;
    }, []);

    const updatePlotData = useCallback(() => {
        const { alpha, pA, pB, delta, kappa } = params;
        const data = [];

        const powerValue = params.power ? parseFloat(params.power) : null;
        const powerScenarios: { name: string, value: number }[] = [];
        const newColors: { [key: string]: string } = {};

        if (powerValue && powerValue > 0 && powerValue < 1) {
            const powerName = `${(powerValue * 100).toFixed(2)}%`;
            powerScenarios.push({ name: powerName, value: powerValue });
        }

        [0.9, 0.7].forEach(val => {
            if (powerScenarios.length < 3 && !powerScenarios.some(s => s.value === val)) {
                powerScenarios.push({ name: `${(val * 100).toFixed(2)}%`, value: val });
            }
        });

        powerScenarios.forEach((scenario, i) => {
            newColors[scenario.name] = plotColors[i % plotColors.length];
        });

        setYAxisVars(powerScenarios.map(s => s.name));
        setLineColors(newColors);

        for (let i = 0; i < 100; i++) {
            const x = xAxisMin + (xAxisMax - xAxisMin) * (i / 99);
            const point: PlotDataPoint = { [xAxisVar]: x };
            
            powerScenarios.forEach(scenario => {
                let currentPA = pA;
                let currentPB = pB;
                let currentDelta = delta;
                let currentKappa = kappa;

                if (xAxisVar === 'pA') currentPA = x;
                if (xAxisVar === 'pB') currentPB = x;
                if (xAxisVar === 'delta') currentDelta = x;
                if (xAxisVar === 'kappa') currentKappa = x;
                
                const sampleSize = calculateSampleSize(scenario.value, currentPA, currentPB, currentDelta, currentKappa, alpha);
                point[scenario.name] = sampleSize && sampleSize > 0 ? sampleSize : null;
            });
            data.push(point);
        }
        setPlotData(data);
    }, [params, xAxisMin, xAxisMax, xAxisVar, calculateSampleSize]);

    const handleCalculate = () => {
        if (!validate()) return;

        const { alpha, power, sampleSize, pA, pB, delta, kappa } = params;
        
        if (solveFor === 'power') {
            if (sampleSize && sampleSize > 0) {
                const calculatedPower = calculatePower(sampleSize, pA, pB, delta, kappa, alpha);
                if (calculatedPower) {
                    const formattedPower = calculatedPower.toFixed(4);
                    if (params.power !== formattedPower) {
                        setParams(p => ({ ...p, power: formattedPower }));
                    }
                }
            } else {
                setParams(p => ({...p, power: null}));
            }
        } else { // solveFor === 'sampleSize'
            const powerValue = power ? parseFloat(power) : null;
            if (powerValue && powerValue > 0 && powerValue < 1) {
                const calculatedSize = calculateSampleSize(powerValue, pA, pB, delta, kappa, alpha);
                if (calculatedSize && params.sampleSize !== calculatedSize) {
                    setParams(p => ({ ...p, sampleSize: calculatedSize }));
                }
            } else {
                setParams(p => ({...p, sampleSize: null}));
            }
        }
        updatePlotData();
    };

    useEffect(() => {
        updatePlotData();
    }, [updatePlotData]);

    const handleParamsChange = (newParams: { [key: string]: string | number | null }) => {
        setParams(prevParams => ({ ...prevParams, ...newParams }));
    };

    const inputFields = [
        // 필수 입력 필드
        { name: 'power', label: 'Power (1-β)', type: 'text' as const, solve: 'power' as const },
        { name: 'sampleSize', label: 'Sample Size (nB)', type: 'number' as const, solve: 'sampleSize' as const },
        { name: 'alpha', label: 'Alpha (α)', type: 'number' as const },
        { name: 'pA', label: 'p(Outcome in Group A) (pA)', type: 'number' as const },
        { name: 'pB', label: 'p(Outcome in Group B) (pB)', type: 'number' as const },
        { name: 'delta', label: 'Equivalence Margin (δ)', type: 'number' as const },
        { name: 'kappa', label: 'Sample Size Ratio (κ=nA/nB)', type: 'number' as const },
    ];

    const xAxisOptions = inputFields
        .filter(field => !['alpha', 'power', 'sampleSize'].includes(field.name)) // 제외할 필드 고정, 바꾸지 마세요.
        .map(field => ({ value: field.name, label: field.label }));

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 @3xl:grid-cols-[20rem_minmax(0,1fr)]">
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>{t("Inputs")}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CalculatorInputArea
                                params={params}
                                onParamsChange={handleParamsChange}
                                solveFor={solveFor}
                                onSolveForChange={setSolveFor}
                                onCalculate={handleCalculate}
                                errors={errors}
                                inputFields={inputFields}
                            />
                        </CardContent>
                    </Card>
                </div>
                <PlotSection
                    plotData={plotData}
                    xAxisVar={xAxisVar}
                    onXAxisVarChange={setXAxisVar}
                    xAxisMin={xAxisMin}
                    onXAxisMinChange={setXAxisMin}
                    xAxisMax={xAxisMax}
                    onXAxisMaxChange={setXAxisMax}
                    yAxisLabel="Sample Size (nB)"
                    yAxisVars={yAxisVars}
                    lineColors={lineColors}
                    xAxisOptions={xAxisOptions}
                />
            </div>

            <div>
                {children}
            </div>
        </div>
    );
}
