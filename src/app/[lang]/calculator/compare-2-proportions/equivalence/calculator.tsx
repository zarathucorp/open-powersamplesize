"use client";

import { useState, useEffect, useCallback } from "react";
import { jStat } from "jstat";
import { CalculatorInputArea } from "@/components/calculator/CalculatorInputArea";
import { PlotSection } from "@/components/calculator/PlotSection";
import { plotColors } from "@/lib/plot-colors";
import { useLang } from "@/components/lang-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
};

const calculateSampleSize = (power: number, pA: number, pB: number, delta: number, kappa: number, alpha: number): number | null => {
    if (Math.abs(pA - pB) <= delta || pA <= 0 || pA >= 1 || pB <= 0 || pB >= 1 || kappa <= 0 || power <= 0 || power >= 1) return null;
    const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);
    const z_beta_half = jStat.normal.inv(1 - (1 - power) / 2, 0, 1);
    const term1 = (pA * (1 - pA) / kappa) + (pB * (1 - pB));
    const term2_num = z_alpha + z_beta_half;
    const term2_den = Math.abs(pA - pB) - delta;
    if (term2_den === 0) return null;
    const nB = term1 * Math.pow(term2_num / term2_den, 2);
    return Math.ceil(nB);
};

const calculatePower = (nB: number, pA: number, pB: number, delta: number, kappa: number, alpha: number): number | null => {
    if (nB <= 0 || pA <= 0 || pA >= 1 || pB <= 0 || pB >= 1 || kappa <= 0 || Math.abs(pA - pB) <= delta) return null;
    const nA = kappa * nB;
    const z_num = Math.abs(pA - pB) - delta;
    const z_den = Math.sqrt((pA * (1 - pA) / nA) + (pB * (1 - pB) / nB));
    if (z_den === 0) return null;
    const z = z_num / z_den;
    const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);
    const power = 2 * (jStat.normal.cdf(z - z_alpha, 0, 1) + jStat.normal.cdf(-z - z_alpha, 0, 1)) - 1;
    return power;
};

// TODO: 계산기 페이지에 맞게 컴포넌트 이름을 변경하세요.
export default function Compare2ProportionsEquivalence({ children }: { children: React.ReactNode }) {
    const { t } = useLang();
    const [solveFor, setSolveFor] = useState<string>("sampleSize");
    // TODO: 초기 파라미터 값을 설정하세요.
    const [params, setParams] = useState<CalcParams>({
        power: "0.8000", // 고정
        sampleSize: 136,
        alpha: 0.05,
        pA: 0.65,
        pB: 0.85,
        delta: 0.05,
        kappa: 1,
    });
    const [plotData, setPlotData] = useState<PlotDataPoint[]>([]);
    const [xAxisVar, setXAxisVar] = useState<string>("pA"); // TODO: 가장 처음 나오는 값을 기본 x축 변수로 설정하세요.
    const [xAxisMin, setXAxisMin] = useState<number>(0); // 고정
    const [xAxisMax, setXAxisMax] = useState<number>(0); // 고정
    const [yAxisVars, setYAxisVars] = useState<string[]>([]);
    const [lineColors, setLineColors] = useState<{ [key: string]: string }>({});
    const [errors, setErrors] = useState<ValidationErrors>({});

    const validate = useCallback(() => {
        const newErrors: ValidationErrors = {};
        const { power, pA, pB, delta, kappa } = params;
        if (power) {
            const powerValue = parseFloat(power);
            if (powerValue <= 0 || powerValue >= 1) {
                newErrors.power = "Power must be between 0 and 1.";
            }
        }
        if (pA <= 0 || pA >= 1) {
            newErrors.pA = "Proportion A must be between 0 and 1.";
        }
        if (pB <= 0 || pB >= 1) {
            newErrors.pB = "Proportion B must be between 0 and 1.";
        }
        if (delta <= 0) {
            newErrors.delta = "Margin of equivalence must be positive.";
        } else if (Math.abs(pA - pB) <= delta) {
            newErrors.delta = "For this test, |pA - pB| must be > δ.";
        }
        if (kappa <= 0) {
            newErrors.kappa = "Ratio must be positive.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [params]);

    const updatePlotData = useCallback(() => {
        const { alpha, power, pA, pB, delta, kappa } = params;
        if (!validate()) {
            setPlotData([]);
            return;
        };

        const data = [];
        const powerValue = power ? parseFloat(power) : null;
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
                let currentPA = pA, currentPB = pB, currentDelta = delta, currentKappa = kappa;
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
    }, [validate, xAxisMin, xAxisMax, xAxisVar]);

    const handleCalculate = useCallback(() => {
        // if (!validate()) return;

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
        } else {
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
    }, [validate, params, solveFor]);

    useEffect(() => {
        updatePlotData();
    }, [updatePlotData]);

    useEffect(() => {
        const { pA, pB, kappa } = params;
        const diff = Math.abs(pA - pB);
        if (xAxisVar === 'delta') {
            const maxDelta = diff - 0.001;
            if (maxDelta > 0) {
                setXAxisMin(0.001);
                setXAxisMax(maxDelta);
            } else {
                setXAxisMin(0.01);
                setXAxisMax(0.1);
            }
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

    const handleParamsChange = (newParams: { [key: string]: string | number | null }) => {
        setParams(prevParams => ({ ...prevParams, ...newParams }));
    };

    // TODO: 계산기의 입력 필드를 정의하세요.
    const inputFields = [
        // 필수 입력 필드
        { name: 'power', label: 'Power (1-β)', type: 'text' as const, solve: 'power' as const },
        { name: 'sampleSize', label: 'Sample Size (n_B)', type: 'number' as const, solve: 'sampleSize' as const },
        { name: 'alpha', label: 'Type I error rate (α)', type: 'number' as const, step: 0.01 },
        { name: 'pA', label: 'Group A Proportion (p_A)', type: 'number' as const, step: 0.01 },
        { name: 'pB', label: 'Group B Proportion (p_B)', type: 'number' as const, step: 0.01 },
        { name: 'delta', label: 'Non-inferiority or Superiority Margin (δ)', type: 'number' as const, step: 0.01 },
        { name: 'kappa', label: 'Sampling Ratio (κ=n_A/n_B)', type: 'number' as const, step: 0.1 },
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
                    yAxisLabel="Sample Size, Group B (nB)" // TODO: Y축 레이블을 조정하세요.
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