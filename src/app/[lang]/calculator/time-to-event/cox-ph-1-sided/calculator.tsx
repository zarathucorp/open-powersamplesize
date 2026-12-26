"use client";

import { useState, useEffect, useCallback } from "react";
import { jStat } from "jstat";
import { CalculatorInputArea } from "@/components/calculator/CalculatorInputArea";
import { PlotSection } from "@/components/calculator/PlotSection";
import { plotColors } from "@/lib/plot-colors";
import { useLang } from "@/components/lang-provider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// 계산기에 필요한 파라미터를 정의
type CalcParams = {
    alpha: number;
    power: string | null;
    sampleSize: number | null;
    hr: number;
    hr0: number;
    pE: number;
    pA: number;
};

type PlotDataPoint = {
    [key: string]: number | null;
};

type ValidationErrors = {
    power?: string;
    hr?: string;
    hr0?: string;
    pE?: string;
    pA?: string;
};

export default function CoxPH1SidedPage({ children }: { children: React.ReactNode }) {
    const { t } = useLang();
    const [solveFor, setSolveFor] = useState<string>("sampleSize");
    const [params, setParams] = useState<CalcParams>({
        power: "0.8000",
        sampleSize: 65,
        alpha: 0.05,
        hr: 2,
        hr0: 1,
        pE: 0.8,
        pA: 0.5,
    });
    const [plotData, setPlotData] = useState<PlotDataPoint[]>([]);
    const [xAxisVar, setXAxisVar] = useState<string>("hr");
    const [xAxisMin, setXAxisMin] = useState<number>(0);
    const [xAxisMax, setXAxisMax] = useState<number>(0);
    const [yAxisVars, setYAxisVars] = useState<string[]>([]);
    const [lineColors, setLineColors] = useState<{ [key: string]: string }>({});
    const [errors, setErrors] = useState<ValidationErrors>({});

    useEffect(() => {
        const { hr, hr0, pE, pA } = params;
        if (xAxisVar === 'hr') {
            setXAxisMin(Math.max(0.1, hr * 0.5));
            setXAxisMax(hr * 1.5);
        } else if (xAxisVar === 'hr0') {
            setXAxisMin(Math.max(0.1, hr0 * 0.5));
            setXAxisMax(hr0 * 1.5);
        } else if (xAxisVar === 'pE') {
            setXAxisMin(Math.max(0.01, pE * 0.5));
            setXAxisMax(Math.min(1, pE * 1.5));
        } else if (xAxisVar === 'pA') {
            setXAxisMin(Math.max(0.01, pA * 0.5));
            setXAxisMax(Math.min(0.99, pA * 1.5));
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
        if (params.hr <= 0) {
            newErrors.hr = "Hazard Ratio (θ) must be > 0.";
        }
        if (params.hr0 <= 0) {
            newErrors.hr0 = "Null Hazard Ratio (θ₀) must be > 0.";
        }
        if (params.hr === params.hr0) {
            newErrors.hr = "Hazard Ratio (θ) cannot be equal to Null Hazard Ratio (θ₀).";
        }
        if (params.pE <= 0 || params.pE > 1) {
            newErrors.pE = "Overall Event Probability must be between 0 and 1.";
        }
        if (params.pA <= 0 || params.pA >= 1) {
            newErrors.pA = "Group A Allocation must be between 0 and 1.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const updatePlotData = useCallback(() => {
        const { alpha, power, hr, hr0, pE, pA } = params;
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
        
        powerScenarios.sort((a, b) => a.value - b.value);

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
                
                let currentHr = hr;
                let currentHr0 = hr0;
                let currentPE = pE;
                let currentPA = pA;

                if (xAxisVar === 'hr') currentHr = x;
                else if (xAxisVar === 'hr0') currentHr0 = x;
                else if (xAxisVar === 'pE') currentPE = x;
                else if (xAxisVar === 'pA') currentPA = x;

                if (currentHr > 0 && currentHr0 > 0 && currentHr !== currentHr0 && currentPE > 0 && currentPE <= 1 && currentPA > 0 && currentPA < 1) {
                    const z_beta = jStat.normal.inv(scenario.value, 0, 1);
                    const numerator = z_alpha + z_beta;
                    const denominator = Math.log(currentHr) - Math.log(currentHr0);
                    if (denominator !== 0) {
                        const term = numerator / denominator;
                        const calculatedN = (1 / (currentPA * (1 - currentPA) * currentPE)) * (term * term);
                        sampleSize = Math.ceil(calculatedN);
                    }
                }
                
                point[scenario.name] = sampleSize && sampleSize > 0 ? sampleSize : null;
            });
            data.push(point);
        }
        setPlotData(data);
    }, [params, xAxisMin, xAxisMax, xAxisVar]);

    const handleCalculate = () => {
        if (!validate()) return;

        const { alpha, power, sampleSize, hr, hr0, pE, pA } = params;
        
        if (solveFor === 'power') {
            if (sampleSize && sampleSize > 0) {
                const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);
                const z = (Math.log(hr) - Math.log(hr0)) * Math.sqrt(sampleSize * pA * (1 - pA) * pE);
                const calculatedPower = jStat.normal.cdf(z - z_alpha, 0, 1);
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
                const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);
                const z_beta = jStat.normal.inv(powerValue, 0, 1);
                const numerator = z_alpha + z_beta;
                const denominator = Math.log(hr) - Math.log(hr0);
                const term = numerator / denominator;
                const calculatedSize = (1 / (pA * (1 - pA) * pE)) * (term * term);
                const finalSize = Math.ceil(calculatedSize);
                if (params.sampleSize !== finalSize) {
                    setParams(p => ({ ...p, sampleSize: finalSize }));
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
        { name: 'power', label: 'Power (1-β)', type: 'text' as const, solve: 'power' as const },
        { name: 'sampleSize', label: 'Sample Size (n)', type: 'number' as const, solve: 'sampleSize' as const },
        { name: 'alpha', label: 'Type I error rate (α)', type: 'number' as const },
        { name: 'hr', label: 'Hazard Ratio (θ)', type: 'number' as const },
        { name: 'hr0', label: 'Null-Hypothesis Hazard Ratio (θ₀)', type: 'number' as const },
        { name: 'pE', label: 'Overall Probability of Event (p_E)', type: 'number' as const },
        { name: 'pA', label: 'Proportion of Sample in Group A (p_A)', type: 'number' as const },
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
