"use client";

import { useState, useEffect, useCallback } from "react";
import { jStat } from "jstat";
import { CalculatorInputArea } from "@/components/calculator/CalculatorInputArea";
import { PlotSection } from "@/components/calculator/PlotSection";
import { plotColors } from "@/lib/plot-colors";
import { useLang } from "@/components/lang-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// TODO: 계산기에 필요한 파라미터를 정의하세요.
type CalcParams = {
    alpha: number;
    power: string | null;
    sampleSize: number | null;
    stdDev: number;
    mean: number;
    mean0: number;
};

type PlotDataPoint = {
    [key: string]: number | null;
};

type ValidationErrors = {
    power?: string;
    stdDev?: string;
    mean?: string;
    mean0?: string;
};

// TODO: 계산기 페이지에 맞게 컴포넌트 이름을 변경하세요.
export default function OneSampleNormalPage({ children }: { children: React.ReactNode }) {
    const { t } = useLang();
    const [solveFor, setSolveFor] = useState<string>("sampleSize");
    // TODO: 초기 파라미터 값을 설정하세요.
    const [params, setParams] = useState<CalcParams>({
        power: "0.8000", // 고정
        sampleSize: 32,
        alpha: 0.05,
        stdDev: 1,
        mean: 2,
        mean0: 1.5,
    });
    const [plotData, setPlotData] = useState<PlotDataPoint[]>([]);
    const [xAxisVar, setXAxisVar] = useState<string>("mean"); // TODO: 가장 처음 나오는 값을 기본 x축 변수로 설정하세요.
    const [xAxisMin, setXAxisMin] = useState<number>(0); // 고정
    const [xAxisMax, setXAxisMax] = useState<number>(0); // 고정
    const [yAxisVars, setYAxisVars] = useState<string[]>([]);
    const [lineColors, setLineColors] = useState<{ [key: string]: string }>({});
    const [errors, setErrors] = useState<ValidationErrors>({});

    useEffect(() => {
        const { stdDev, mean, mean0 } = params;
        if (xAxisVar === 'stdDev') {
            setXAxisMin(Math.max(0.1, stdDev * 0.5));
            setXAxisMax(stdDev * 1.5);
        } else if (xAxisVar === 'mean') {
            const delta = Math.abs(mean - mean0);
            setXAxisMin(mean - delta * 0.5);
            setXAxisMax(mean + delta * 0.5);
        } else if (xAxisVar === 'mean0') {
            const delta = Math.abs(mean - mean0);
            setXAxisMin(mean0 - delta * 0.5);
            setXAxisMax(mean0 + delta * 0.5);
        }
    }, [xAxisVar, params]);

    const validate = () => {
        const newErrors: ValidationErrors = {};
        if (params.power) {
            const powerValue = parseFloat(params.power);
            if (powerValue <= 0 || powerValue >= 1) {
                newErrors.power = "Power must be between 0 and 1.";
            }
        }
        if (params.stdDev <= 0) {
            newErrors.stdDev = "Standard Deviation must be > 0.";
        }
        if (params.mean === params.mean0) {
            newErrors.mean = "Mean and Reference Mean must not be equal.";
            newErrors.mean0 = "Mean and Reference Mean must not be equal.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const updatePlotData = useCallback(() => {
        const { alpha, power } = params;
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

        // sort 하지 말 것

        // Calculate으로 생성된 power는 항상 첫 번째 색상을 사용합니다.
        powerScenarios.forEach((scenario, i) => {
            newColors[scenario.name] = plotColors[i % plotColors.length];
        });

        setYAxisVars(powerScenarios.map(s => s.name));
        setLineColors(newColors);

        const z_alpha_half = jStat.normal.inv(1 - alpha / 2, 0, 1);

        for (let i = 0; i < 100; i++) {
            const x = xAxisMin + (xAxisMax - xAxisMin) * (i / 99);
            const point: PlotDataPoint = { [xAxisVar]: x };
            
            powerScenarios.forEach(scenario => {
                let sampleSize: number | null = null;
                const z_beta = jStat.normal.inv(scenario.value, 0, 1);

                let currentStdDev = params.stdDev;
                let currentMean = params.mean;
                let currentMean0 = params.mean0;

                if (xAxisVar === 'stdDev') {
                    currentStdDev = x;
                } else if (xAxisVar === 'mean') {
                    currentMean = x;
                } else if (xAxisVar === 'mean0') {
                    currentMean0 = x;
                }

                if (currentStdDev > 0 && currentMean !== currentMean0) {
                    const delta = currentMean - currentMean0;
                    const numerator = currentStdDev * (z_alpha_half + z_beta);
                    const calculatedN = Math.pow(numerator / delta, 2);
                    sampleSize = Math.ceil(calculatedN);
                }
                
                point[scenario.name] = sampleSize && sampleSize > 0 ? sampleSize : null;
            });
            data.push(point);
        }
        setPlotData(data);
    }, [params, xAxisMin, xAxisMax, xAxisVar]);

    const handleCalculate = () => {
        if (!validate()) return;

        const { alpha, power, sampleSize, stdDev, mean, mean0 } = params;
        
        if (solveFor === 'power') {
            if (sampleSize && sampleSize > 0) {
                const z_alpha_half = jStat.normal.inv(1 - alpha / 2, 0, 1);
                const delta = mean - mean0;
                const term = (Math.abs(delta) / (stdDev / Math.sqrt(sampleSize)));
                const calculatedPower = jStat.normal.cdf(term - z_alpha_half, 0, 1) + jStat.normal.cdf(-term - z_alpha_half, 0, 1);
                const formattedPower = calculatedPower.toFixed(4);
                if (params.power !== formattedPower) {
                    setParams(p => ({ ...p, power: formattedPower }));
                }
            } else {
                setParams(p => ({...p, power: null}));
            }
        } else { // solveFor === 'sampleSize'
            const powerValue = power ? parseFloat(power) : null;
            if (powerValue && powerValue > 0 && powerValue < 1) {
                const z_alpha_half = jStat.normal.inv(1 - alpha / 2, 0, 1);
                const z_beta = jStat.normal.inv(powerValue, 0, 1);
                const delta = mean - mean0;
                const numerator = stdDev * (z_alpha_half + z_beta);
                const calculatedSize = Math.pow(numerator / delta, 2);
                if (params.sampleSize !== calculatedSize) {
                    setParams(p => ({ ...p, sampleSize: Math.ceil(calculatedSize) }));
                }
            } else {
                setParams(p => ({...p, sampleSize: null}));
            }
        }
        updatePlotData();
    };

    // 바꾸지 말 것
    useEffect(() => {
        updatePlotData();
    }, [updatePlotData]);

    const handleParamsChange = (newParams: { [key: string]: string | number | null }) => {
        setParams(prevParams => ({ ...prevParams, ...newParams }));
    };

    // TODO: 계산기의 입력 필드를 정의하세요.
    const inputFields = [
        // 필수 입력 필드
        { name: 'power', label: 'Power (1-β)', type: 'text' as const, solve: 'power' as const },
        { name: 'sampleSize', label: 'Sample Size (n)', type: 'number' as const, solve: 'sampleSize' as const },
        { name: 'alpha', label: 'Type I error rate (α)', type: 'number' as const },
        { name: 'mean', label: 'True mean (μ)', type: 'number' as const },
        { name: 'mean0', label: 'Null Hypothesis mean (μ_0)', type: 'number' as const },
        { name: 'stdDev', label: 'Standard Deviation (σ)', type: 'number' as const },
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
                    yAxisLabel="Sample Size (n)" // TODO: Y축 레이블을 조정하세요.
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
