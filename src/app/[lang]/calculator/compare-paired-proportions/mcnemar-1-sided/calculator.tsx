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
    p10: number;
    p01: number;
};

type PlotDataPoint = {
    [key: string]: number | null;
};

type ValidationErrors = {
    power?: string;
    p10?: string;
    p01?: string;
};

export default function McNemar1SidedPage({ children }: { children: React.ReactNode }) {
    const { t } = useLang();
    const [solveFor, setSolveFor] = useState<string>("sampleSize");
    const [params, setParams] = useState<CalcParams>({
        power: "0.8000",
        sampleSize: 18,
        alpha: 0.05,
        p10: 0.05,
        p01: 0.45,
    });
    const [plotData, setPlotData] = useState<PlotDataPoint[]>([]);
    const [xAxisVar, setXAxisVar] = useState<string>("p01");
    const [xAxisMin, setXAxisMin] = useState<number>(0);
    const [xAxisMax, setXAxisMax] = useState<number>(0);
    const [yAxisVars, setYAxisVars] = useState<string[]>([]);
    const [lineColors, setLineColors] = useState<{ [key: string]: string }>({});
    const [errors, setErrors] = useState<ValidationErrors>({});

    useEffect(() => {
        const { p10, p01 } = params;
        if (xAxisVar === 'p10') {
            setXAxisMin(Math.max(0.001, p10 * 0.5));
            setXAxisMax(Math.min(0.999, p10 * 1.5));
        } else if (xAxisVar === 'p01') {
            setXAxisMin(Math.max(0.001, p01 * 0.5));
            setXAxisMax(Math.min(0.999, p01 * 1.5));
        }
    }, [xAxisVar, params.p10, params.p01]);

    const validate = useCallback(() => {
        const newErrors: ValidationErrors = {};
        if (params.power) {
            const powerValue = parseFloat(params.power);
            if (powerValue <= 0 || powerValue >= 1) {
                newErrors.power = "Power must be between 0 and 1.";
            }
        }
        if (params.p10 <= 0 || params.p10 >= 1) {
            newErrors.p10 = "p₁₀ must be between 0 and 1.";
        }
        if (params.p01 <= 0 || params.p01 >= 1) {
            newErrors.p01 = "p₀₁ must be between 0 and 1.";
        }
        if (params.p10 + params.p01 > 1) {
            const errorMsg = t("p₁₀ + p₀₁ must be <= 1.");
            newErrors.p10 = (newErrors.p10 ? t(newErrors.p10) + " " : "") + errorMsg;
            newErrors.p01 = (newErrors.p01 ? t(newErrors.p01) + " " : "") + errorMsg;
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    },[params, t])

    const updatePlotData = useCallback(() => {
        const { alpha, power, p10, p01 } = params;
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

        const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);

        for (let i = 0; i < 100; i++) {
            const x = xAxisMin + (xAxisMax - xAxisMin) * (i / 99);
            const point: PlotDataPoint = { [xAxisVar]: x };
            
            powerScenarios.forEach(scenario => {
                let sampleSize: number | null = null;
                
                let current_p10 = p10;
                let current_p01 = p01;

                if (xAxisVar === 'p10') {
                    current_p10 = x;
                } else if (xAxisVar === 'p01') {
                    current_p01 = x;
                }
                
                if (current_p10 > 0 && current_p10 < 1 && current_p01 > 0 && current_p01 < 1 && current_p10 + current_p01 <= 1) {
                    const p_disc = current_p10 + current_p01;
                    const p_diff = current_p10 - current_p01;

                    if (p_diff !== 0 && (p_disc - p_diff**2) > 0) {
                        const z_beta = jStat.normal.inv(scenario.value, 0, 1);
                        const numerator = z_alpha * Math.sqrt(p_disc) + z_beta * Math.sqrt(p_disc - p_diff**2);
                        const denominator = p_diff;
                        const calculatedN = (numerator / denominator)**2;
                        sampleSize = Math.ceil(calculatedN);
                    }
                }
                
                point[scenario.name] = sampleSize && sampleSize > 0 ? sampleSize : null;
            });
            data.push(point);
        }
        setPlotData(data);
    }, [validate, xAxisMin, xAxisMax, xAxisVar]);

    const handleCalculate = useCallback(() => {
        // if (!validate()) return;

        const { alpha, power, sampleSize, p10, p01 } = params;
        
        if (solveFor === 'power') {
            if (sampleSize && sampleSize > 0) {
                const p_disc = p10 + p01;
                const p_diff = p10 - p01;
                const variance = p_disc - p_diff**2;

                if (variance <= 0) {
                    setParams(p => ({...p, power: null}));
                    return;
                }
                const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);
                const numerator = Math.abs(p_diff) * Math.sqrt(sampleSize) - z_alpha * Math.sqrt(p_disc);
                const denominator = Math.sqrt(variance);
                const z_beta_arg = numerator / denominator;
                const calculatedPower = jStat.normal.cdf(z_beta_arg, 0, 1);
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
                const p_disc = p10 + p01;
                const p_diff = p10 - p01;
                const variance = p_disc - p_diff**2;

                if (p_diff === 0 || variance <= 0) {
                    setParams(p => ({ ...p, sampleSize: null }));
                    return;
                }
                const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);
                const z_beta = jStat.normal.inv(powerValue, 0, 1);
                const numerator = z_alpha * Math.sqrt(p_disc) + z_beta * Math.sqrt(variance);
                const denominator = p_diff;
                const calculatedSize = (numerator / denominator)**2;
                if (params.sampleSize !== Math.ceil(calculatedSize)) {
                    setParams(p => ({ ...p, sampleSize: Math.ceil(calculatedSize) }));
                }
            } else {
                setParams(p => ({...p, sampleSize: null}));
            }
        }
        updatePlotData();
    },[validate, params, solveFor]);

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
        { name: 'p01', label: 'no event-event (p₀₁)', type: 'number' as const },
        { name: 'p10', label: 'event-no event (p₁₀)', type: 'number' as const },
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
                    yAxisLabel="Sample Size (n)"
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