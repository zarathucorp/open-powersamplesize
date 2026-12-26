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
    hr: number;
    delta: number;
    pE: number;
    pA: number;
};

type PlotDataPoint = {
    [key: string]: number | null;
};

type ValidationErrors = {
    power?: string;
    hr?: string;
    delta?: string;
    pE?: string;
    pA?: string;
};

export default function CoxPHEquivalence({ children }: { children: React.ReactNode }) {
    const { t } = useLang();
    const [solveFor, setSolveFor] = useState<string>("sampleSize");
    const [params, setParams] = useState<CalcParams>({
        power: "0.8000",
        sampleSize: 172,
        alpha: 0.05,
        hr: 1,
        delta: 0.5,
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
        const { hr, delta, pE, pA } = params;
        if (xAxisVar === 'delta') {
            setXAxisMin(Math.max(Math.abs(Math.log(hr)) + 0.01, delta * 0.5));
            setXAxisMax(delta * 1.5);
        } else if (xAxisVar === 'hr') {
            setXAxisMin(Math.max(0.1, hr * 0.5));
            setXAxisMax(hr * 1.5);
        } else if (xAxisVar === 'pE') {
            setXAxisMin(Math.max(0.01, pE * 0.5));
            setXAxisMax(Math.min(0.99, pE * 1.5));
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
            newErrors.hr = "Hazard Ratio must be > 0.";
        }
        if (params.delta <= 0) {
            newErrors.delta = "Margin of Equivalence must be > 0.";
        }
        if (params.delta <= Math.abs(Math.log(params.hr))) {
            newErrors.delta = "Margin (δ) must be > |ln(Hazard Ratio)|.";
        }
        if (params.pE <= 0 || params.pE >= 1) {
            newErrors.pE = "Overall Event Probability must be between 0 and 1.";
        }
        if (params.pA <= 0 || params.pA >= 1) {
            newErrors.pA = "Proportion in Group A must be between 0 and 1.";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const updatePlotData = useCallback(() => {
        const { alpha, power, ...otherParams } = params;
        const { hr, delta, pE, pA } = otherParams;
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
                
                let currentHr = hr;
                let currentDelta = delta;
                let currentPE = pE;
                let currentPA = pA;

                if (xAxisVar === 'hr') currentHr = x;
                if (xAxisVar === 'delta') currentDelta = x;
                if (xAxisVar === 'pE') currentPE = x;
                if (xAxisVar === 'pA') currentPA = x;

                if (currentDelta > Math.abs(Math.log(currentHr)) && currentPE > 0 && currentPE < 1 && currentPA > 0 && currentPA < 1) {
                    const z_beta_half = jStat.normal.inv((1 + scenario.value) / 2, 0, 1);
                    const numerator = z_alpha + z_beta_half;
                    const denominator = currentDelta - Math.abs(Math.log(currentHr));
                    const pB = 1 - currentPA;
                    
                    if (denominator > 0) {
                        const calculatedN = (1 / (currentPA * pB * currentPE)) * Math.pow(numerator / denominator, 2);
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
        if (!validate()) {
            if (solveFor === 'sampleSize') {
                setParams(p => ({ ...p, sampleSize: null }));
            } else {
                setParams(p => ({ ...p, power: null }));
            }
            return;
        }

        const { alpha, power, sampleSize, hr, delta, pE, pA } = params;
        
        if (solveFor === 'power') {
            if (sampleSize && sampleSize > 0) {
                const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);
                const pB = 1 - pA;
                const z = (delta - Math.abs(Math.log(hr))) * Math.sqrt(sampleSize * pA * pB * pE);
                const calculatedPower = 2 * jStat.normal.cdf(z - z_alpha, 0, 1) - 1;
                
                if (calculatedPower > 0 && calculatedPower < 1) {
                    const formattedPower = calculatedPower.toFixed(4);
                    setParams(p => ({ ...p, power: formattedPower }));
                } else {
                    setParams(p => ({...p, power: null}));
                }
            } else {
                setParams(p => ({...p, power: null}));
            }
        } else { // solveFor === 'sampleSize'
            const powerValue = power ? parseFloat(power) : null;
            if (powerValue && powerValue > 0 && powerValue < 1) {
                const z_alpha = jStat.normal.inv(1 - alpha, 0, 1);
                const z_beta_half = jStat.normal.inv((1 + powerValue) / 2, 0, 1);
                const numerator = z_alpha + z_beta_half;
                const denominator = delta - Math.abs(Math.log(hr));
                const pB = 1 - pA;

                if (denominator > 0) {
                    const calculatedSize = (1 / (pA * pB * pE)) * Math.pow(numerator / denominator, 2);
                    setParams(p => ({ ...p, sampleSize: Math.ceil(calculatedSize) }));
                } else {
                    setParams(p => ({...p, sampleSize: null}));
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
        { name: 'pE', label: 'Overall Probability of Event (p_E)', type: 'number' as const },
        { name: 'pA', label: 'Proportion of Sample in Group A (p_A)', type: 'number' as const },
        { name: 'delta', label: 'Non-inferiority of Superiority Margin (δ)', type: 'number' as const },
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
