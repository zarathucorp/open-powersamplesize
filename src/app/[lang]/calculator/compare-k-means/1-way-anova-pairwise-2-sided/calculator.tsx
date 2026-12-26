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
    muA: number;
    muB: number;
    stdDev: number;
    tau: number;
};

type PlotDataPoint = {
    [key: string]: number | null;
};

type ValidationErrors = {
    power?: string;
    muB?: string;
    stdDev?: string;
    tau?: string;
};

export default function CompareKMeansAnovaPairwise2SidedEquality({ children }: { children: React.ReactNode }) {
    const { t } = useLang();
    const [solveFor, setSolveFor] = useState<string>("sampleSize");
    const [params, setParams] = useState<CalcParams>({
        power: "0.8000",
        sampleSize: 63,
        alpha: 0.05,
        muA: 5,
        muB: 10,
        stdDev: 10,
        tau: 1,
    });
    const [plotData, setPlotData] = useState<PlotDataPoint[]>([]);
    const [xAxisVar, setXAxisVar] = useState<string>("muA");
    const [xAxisMin, setXAxisMin] = useState<number>(0);
    const [xAxisMax, setXAxisMax] = useState<number>(0);
    const [yAxisVars, setYAxisVars] = useState<string[]>([]);
    const [lineColors, setLineColors] = useState<{ [key: string]: string }>({});
    const [errors, setErrors] = useState<ValidationErrors>({});

    useEffect(() => {
        const { muA, muB, stdDev, tau } = params;
        const delta = Math.abs(muA - muB);

        if (xAxisVar === 'muA') {
            setXAxisMin(Math.max(0.1, muA - 2));
            setXAxisMax(muA + 2);
        } else if (xAxisVar === 'muB') {
            setXAxisMin(Math.max(0.1, muB - 2));
            setXAxisMax(muB + 2);
        } else if (xAxisVar === 'delta') {
            setXAxisMin(Math.max(0.1, delta * 0.5));
            setXAxisMax(delta * 1.5);
        } else if (xAxisVar === 'stdDev') {
            setXAxisMin(Math.max(0.1, stdDev * 0.5));
            setXAxisMax(stdDev * 1.5);
        } else if (xAxisVar === 'tau') {
            setXAxisMin(1);
            setXAxisMax(Math.max(10, tau * 2));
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
            newErrors.stdDev = "Standard deviation must be greater than 0.";
        }
        if (params.tau < 1) {
            newErrors.tau = "Number of comparisons must be at least 1.";
        }
        if (params.muA === params.muB) {
            newErrors.muB = "Means cannot be equal.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const updatePlotData = useCallback(() => {
        const { alpha, power, muA, muB, stdDev, tau } = params;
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

        // Calculate으로 생성된 power는 항상 첫 번째 색상을 사용합니다.
        powerScenarios.forEach((scenario, i) => {
            newColors[scenario.name] = plotColors[i % plotColors.length];
        });

        setYAxisVars(powerScenarios.map(s => s.name));
        setLineColors(newColors);

        for (let i = 0; i < 100; i++) {
            const x = xAxisMin + (xAxisMax - xAxisMin) * (i / 99);
            const point: PlotDataPoint = { [xAxisVar]: x };
            
            powerScenarios.forEach(scenario => {
                let sampleSize: number | null = null;
                const currentPower = scenario.value;
                const z2 = jStat.normal.inv(currentPower, 0, 1);
                let n: number | null = null;

                if (xAxisVar === 'muA') {
                    const muA_x = x;
                    if (muA_x !== muB) {
                        const z1 = jStat.normal.inv(1 - alpha / (2 * tau), 0, 1);
                        n = 2 * Math.pow(stdDev * (z1 + z2) / Math.abs(muA_x - muB), 2);
                    }
                } else if (xAxisVar === 'muB') {
                    const muB_x = x;
                    if (muA !== muB_x) {
                        const z1 = jStat.normal.inv(1 - alpha / (2 * tau), 0, 1);
                        n = 2 * Math.pow(stdDev * (z1 + z2) / Math.abs(muA - muB_x), 2);
                    }
                } else if (xAxisVar === 'delta') {
                    const delta = x;
                    if (delta > 0) {
                        const z1 = jStat.normal.inv(1 - alpha / (2 * tau), 0, 1);
                        n = 2 * Math.pow(stdDev * (z1 + z2) / delta, 2);
                    }
                } else if (xAxisVar === 'stdDev') {
                    const currentStdDev = x;
                    const delta = Math.abs(muA - muB);
                    if (delta > 0 && currentStdDev > 0) {
                        const z1 = jStat.normal.inv(1 - alpha / (2 * tau), 0, 1);
                        n = 2 * Math.pow(currentStdDev * (z1 + z2) / delta, 2);
                    }
                } else if (xAxisVar === 'tau') {
                    const currentTau = Math.max(1, Math.round(x));
                    point[xAxisVar] = currentTau;
                    const delta = Math.abs(muA - muB);
                    if (delta > 0) {
                        const z1 = jStat.normal.inv(1 - alpha / (2 * currentTau), 0, 1);
                        n = 2 * Math.pow(stdDev * (z1 + z2) / delta, 2);
                    }
                }
                
                sampleSize = n ? Math.ceil(n) : null;
                point[scenario.name] = sampleSize && sampleSize > 0 ? sampleSize : null;
            });
            data.push(point);
        }
        setPlotData(data);
    }, [params, xAxisMin, xAxisMax, xAxisVar]);

    const handleCalculate = () => {
        if (!validate()) return;

        const { alpha, power, sampleSize, muA, muB, stdDev, tau } = params;
        
        if (solveFor === 'power') {
            if (sampleSize && sampleSize > 0) {
                const z_alpha_tau = jStat.normal.inv(1 - alpha / (2 * tau), 0, 1);
                const z = (muA - muB) / (stdDev * Math.sqrt(2 / sampleSize));
                const calculatedPower = jStat.normal.cdf(z - z_alpha_tau, 0, 1) + jStat.normal.cdf(-z - z_alpha_tau, 0, 1);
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
                const z1 = jStat.normal.inv(1 - alpha / (2 * tau), 0, 1);
                const z2 = jStat.normal.inv(powerValue, 0, 1);
                const numerator = stdDev * (z1 + z2);
                const denominator = muA - muB;
                const n = 2 * Math.pow(numerator / denominator, 2);
                const calculatedSize = Math.ceil(n);
                if (params.sampleSize !== calculatedSize) {
                    setParams(p => ({ ...p, sampleSize: calculatedSize }));
                }
            } else {
                setParams(p => ({...p, sampleSize: null}));
            }
        }
    };

    useEffect(() => {
        updatePlotData();
    }, [updatePlotData]);

    const handleParamsChange = (newParams: { [key: string]: string | number | null }) => {
        setParams(prevParams => ({ ...prevParams, ...newParams }));
    };

    const inputFields = [
        { name: 'power', label: 'Power (1-β)', type: 'text' as const, solve: 'power' as const },
        { name: 'sampleSize', label: 'Sample Size (n)', type: 'number' as const, solve: 'sampleSize' as const },
        { name: 'alpha', label: 'Type I error rate (α)', type: 'number' as const },
        { name: 'muA', label: 'Group A mean (μ_A)', type: 'number' as const },
        { name: 'muB', label: 'Group B mean (μ_B)', type: 'number' as const },
        { name: 'stdDev', label: 'Standard Deviation (σ)', type: 'number' as const },
        { name: 'tau', label: 'Number of Pairwise Comparisons (τ)', type: 'number' as const },
    ];


    const xAxisOptions = inputFields
        .filter(field => !['alpha', 'power', 'sampleSize'].includes(field.name))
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
